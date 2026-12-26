import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {copyFile, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {promisify} from 'node:util';

const exec = promisify(execFile);
const packageName = '@taiga-ui-labs/playwright';
const registry = 'https://registry.npmjs.org/';
const [version, playwright, distTag] = process.argv.slice(2);
const exactVersion = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

assert.match(version ?? '', exactVersion, 'Pass an exact published library version');
assert.match(playwright ?? '', exactVersion, 'Pass an exact Playwright version');
assert.ok(distTag === undefined || ['latest', 'next'].includes(distTag), 'Invalid release dist-tag');

// npm publish can succeed before registry metadata becomes visible to consumers.
const deadline = Date.now() + 5 * 60_000;

async function registryView(spec, field) {
    try {
        const {stdout} = await exec(
            'npm',
            ['view', spec, field, '--json', '--registry', registry, '--prefer-online', '--fetch-retries=0'],
            {timeout: Math.max(1, Math.min(10_000, deadline - Date.now()))},
        );

        return stdout.trim() ? JSON.parse(stdout) : undefined;
    } catch (error) {
        if (/\b(?:E404|ETARGET)\b/.test(error.stderr ?? '')) {
            return undefined;
        }

        throw error;
    }
}

while (true) {
    const published = await registryView(packageName + '@' + version, 'version');

    if (published === version) {
        if (!distTag) {
            break;
        }

        const tags = await registryView(packageName, 'dist-tags');
        const attestations = await registryView(packageName + '@' + version, 'dist.attestations');

        if (
            tags?.[distTag] === version &&
            attestations?.provenance?.predicateType === 'https://slsa.dev/provenance/v1'
        ) {
            break;
        }
    }

    const remaining = deadline - Date.now();

    if (remaining <= 0) {
        throw new Error(
            'Registry metadata did not become available for ' + packageName + '@' + version + ' within 5 minutes',
        );
    }

    console.log('Waiting for npm registry metadata for ' + packageName + '@' + version);
    await delay(Math.min(10_000, remaining));
}

const cwd = await mkdtemp(join(tmpdir(), 'taiga-registry-consumer-'));

try {
    await writeFile(join(cwd, 'package.json'), JSON.stringify({private: true, type: 'module'}));
    await exec(
        'npm',
        [
            'install',
            '--registry',
            registry,
            '--prefer-online',
            '--save-exact',
            '--no-audit',
            '--no-fund',
            '--ignore-scripts',
            packageName + '@' + version,
            '@playwright/test@' + playwright,
        ],
        {cwd},
    );

    const lock = JSON.parse(await readFile(join(cwd, 'package-lock.json'), 'utf8'));
    const installed = lock.packages['node_modules/' + packageName];

    assert.equal(installed.version, version);
    assert.ok(installed.resolved?.startsWith(registry), 'Expected the npm registry tarball');
    assert.match(installed.integrity ?? '', /^sha512-/);

    if (distTag) {
        const {stdout: tags} = await exec('npm', [
            'view',
            packageName,
            'dist-tags',
            '--json',
            '--registry',
            registry,
            '--prefer-online',
        ]);
        const {stdout: attestations} = await exec('npm', [
            'view',
            packageName + '@' + version,
            'dist.attestations',
            '--json',
            '--registry',
            registry,
            '--prefer-online',
        ]);

        assert.equal(JSON.parse(tags)[distTag], version, 'Expected release on npm dist-tag ' + distTag);
        assert.equal(JSON.parse(attestations).provenance?.predicateType, 'https://slsa.dev/provenance/v1');
        // Validate the downloaded package's registry signature and provenance.
        await exec('npm', ['audit', 'signatures', '--registry', registry], {cwd});
    }

    const manifest = JSON.parse(await readFile(join(cwd, 'node_modules', packageName, 'package.json'), 'utf8'));

    for (const entrypoint of ['.', './v4']) {
        for (const field of ['types', 'default']) {
            const target = manifest.exports?.[entrypoint]?.[field];

            assert.ok(target?.startsWith('./'), `Missing ${field} for ${entrypoint}`);
            await readFile(join(cwd, 'node_modules', packageName, target));
        }
    }

    await copyFile(
        fileURLToPath(new URL('./registry-consumer.spec.mjs', import.meta.url)),
        join(cwd, 'consumer.spec.mjs'),
    );
    const cli = join(cwd, 'node_modules', '@playwright', 'test', 'cli.js');

    await exec(process.execPath, [cli, 'install', 'chromium'], {cwd});
    const {stdout} = await exec(process.execPath, [cli, 'test', 'consumer.spec.mjs', '--reporter=list'], {cwd});
    process.stdout.write(stdout);
} finally {
    await rm(cwd, {force: true, recursive: true});
}
