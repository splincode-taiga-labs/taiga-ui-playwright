import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';

const publish = readFileSync('.github/workflows/publish.yml', 'utf8');
const clock = readFileSync('.github/workflows/release-clock.yml', 'utf8');

function script(workflow, step) {
    const block = workflow.split(`      - name: ${step}\n`)[1].split('        run: |\n')[1];

    return block
        .split(/\n(?=  \w)/)[0]
        .split('\n')
        .map((line) => line.replace(/^ {10}/, ''))
        .join('\n');
}

function execute(body, now, options = {}) {
    const dir = mkdtempSync(join(tmpdir(), 'release-weekday-'));
    const output = join(dir, 'output');
    const log = join(dir, 'calls');
    writeFileSync(output, '');
    writeFileSync(log, '');
    const command = (name, body) => writeFileSync(join(dir, name), `#!/bin/bash\n${body}\n`, {mode: 0o755});
    command('date', 'if [[ "$1" == -d ]]; then exec /bin/date "$@"; fi; exec /bin/date -d "$TEST_NOW" "$@"');
    command(
        'gh',
        `echo "$*" >> "$CALLS"
case "$*" in
  *contents/.github/release-date*) printf '%s' "$CLOCK_DATE" | base64 ;;
  *'workflow run'*) ;;
  *.published_at*) echo "$PUBLISHED_AT" ;;
  *.tag_name*) echo v1.4.0 ;;
  *actions/workflows/ci.yml/runs*) echo success ;;
  *) exit 99 ;;
esac`,
    );
    command(
        'git',
        `case "$1" in
  merge-base) exit 0 ;;
  rev-parse) echo old-commit ;;
  show-ref) exit 1 ;;
  *) exit 99 ;;
esac`,
    );
    command(
        'npm',
        `case "$*" in
  *@latest*) echo 1.4.0 ;;
  *versions*) echo '["1.4.0"]' ;;
  *) exit 99 ;;
esac`,
    );

    try {
        const result = spawnSync('bash', ['-c', body], {
            encoding: 'utf8',
            env: {
                ...process.env,
                PATH: `${dir}:${process.env.PATH}`,
                TEST_NOW: now,
                TZ: 'Europe/Moscow',
                GITHUB_REPOSITORY: 'owner/repo',
                GITHUB_EVENT_NAME: 'schedule',
                GITHUB_REF: 'refs/heads/main',
                GITHUB_SHA: 'new-commit',
                GITHUB_OUTPUT: output,
                CALLS: log,
                CLOCK_DATE: '2026-12-28',
                PUBLISHED_AT: '2026-12-25T05:00:00Z',
                DAILY: 'true',
                MANUAL_TAG: 'v1.4.2',
                ...options,
            },
        });

        assert.equal(result.status, 0, result.stderr);
        return {
            output: readFileSync(output, 'utf8'),
            calls: readFileSync(log, 'utf8'),
        };
    } finally {
        rmSync(dir, {recursive: true, force: true});
    }
}

const plan = script(publish, 'Select and validate the candidate');
const dispatch = script(clock, 'Dispatch the daily release on main only');

test('cron starts and retries only Monday through Friday', () => {
    assert.deepEqual(
        [...publish.matchAll(/cron: '([^']+)'/g)].map((match) => match[1]),
        ['0 3 * * 1-5', '37 3,6 * * 1-5'],
    );
});

test('both scheduled and externally dispatched runs skip on Moscow weekends before API access', () => {
    // Friday 21:00 UTC is already Saturday in Moscow.
    for (const now of ['2026-12-27T09:00:00Z', '2026-12-25T21:00:00Z']) {
        for (const event of ['schedule', 'workflow_dispatch']) {
            assert.deepEqual(execute(plan, now, {GITHUB_EVENT_NAME: event}), {
                output: '',
                calls: '',
            });
        }
    }
});

test('clock refuses weekend ticks, including a date valid for that day', () => {
    for (const [now, day] of [
        ['2026-12-26T06:00:00Z', '2026-12-26'],
        ['2026-12-27T09:00:00Z', '2026-12-27'],
    ]) {
        assert.deepEqual(execute(dispatch, now, {CLOCK_DATE: day}), {
            output: '',
            calls: '',
        });
    }
});

test('weekday schedule and retry select next minor only after 06 Moscow', () => {
    assert.equal(execute(plan, '2026-12-28T02:59:59Z').calls, '');
    for (const now of ['2026-12-28T03:00:00Z', '2026-12-28T06:37:00Z', '2027-01-01T03:00:00Z']) {
        assert.match(execute(plan, now).output, /^tag=v1\.5\.0$/m);
    }
    assert.match(execute(dispatch, '2026-12-28T03:00:00Z').calls, /workflow run publish.yml/);
    assert.equal(
        execute(plan, '2026-12-28T06:37:00Z', {
            PUBLISHED_AT: '2026-12-28T03:20:00Z',
        }).output,
        '',
    );
});

test('manual dispatch and published tag are still eligible on weekends', () => {
    assert.match(
        execute(plan, '2026-12-26T06:00:00Z', {
            GITHUB_EVENT_NAME: 'workflow_dispatch',
            DAILY: 'false',
        }).output,
        /^tag=v1\.5\.0$/m,
    );
    assert.deepEqual(execute(plan, '2026-12-26T06:00:00Z', {GITHUB_EVENT_NAME: 'release'}), {
        output: 'tag=v1.4.2\nref=refs/tags/v1.4.2\nautomatic=false\n',
        calls: '',
    });
});
