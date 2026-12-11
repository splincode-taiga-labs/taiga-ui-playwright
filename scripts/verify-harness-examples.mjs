import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';

const root = process.cwd();
const metadata = JSON.parse(readFileSync('dist/harness-metadata.json', 'utf8'));
const examples = metadata.harnesses.filter(({exampleScope}) => exampleScope === 'fixture');
const cwd = mkdtempSync(join(tmpdir(), 'taiga-examples-'));

assert.ok(examples.length > 0, 'No fixture examples were generated');

try {
    for (const scope of ['@taiga-ui-labs', '@playwright']) {
        mkdirSync(join(cwd, 'node_modules', scope), {recursive: true});
    }

    symlinkSync(resolve('dist/package'), join(cwd, 'node_modules', '@taiga-ui-labs', 'playwright'), 'junction');
    symlinkSync(resolve('node_modules/@playwright/test'), join(cwd, 'node_modules', '@playwright', 'test'), 'junction');

    for (const {entrypoint, factory, example} of examples) {
        const version = entrypoint.endsWith('/v4') ? 'v4' : 'v5';

        writeFileSync(join(cwd, `${factory}-${version}.spec.mjs`), example);
    }

    const fixtures = [
        {version: 'v4', port: 4204},
        {version: 'v5', port: 4201},
    ];
    const projects = fixtures.map(({version, port}) => ({
        name: version,
        testMatch: '**/*-' + version + '.spec.mjs',
        use: {baseURL: 'http://127.0.0.1:' + port},
    }));
    const webServer = fixtures.map(({version, port}) => ({
        command: 'npm run start -w @taiga-ui-labs/demo-' + version,
        cwd: root,
        url: 'http://127.0.0.1:' + port,
        timeout: 120_000,
        reuseExistingServer: !process.env.CI,
    }));

    writeFileSync(join(cwd, 'playwright.config.mjs'), 'export default ' + JSON.stringify({
        projects, webServer, retries: 0, workers: 2, reporter: 'list',
    }));

    const test = spawnSync(process.execPath, [
        resolve('node_modules/@playwright/test/cli.js'), 'test',
    ], {cwd, stdio: 'inherit'});

    if (test.error) {
        throw test.error;
    }

    assert.equal(test.status, 0, 'One or more generated fixture examples failed');
} finally {
    rmSync(cwd, {force: true, recursive: true});
}
