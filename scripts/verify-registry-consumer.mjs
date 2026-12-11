import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {copyFile, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';

const exec = promisify(execFile);
const packageName = '@taiga-ui-labs/playwright';
const registry = 'https://registry.npmjs.org/';
const [version, playwright, distTag] = process.argv.slice(2);
const exactVersion = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

assert.match(version ?? '', exactVersion, 'Pass an exact published library version');
assert.match(playwright ?? '', exactVersion, 'Pass an exact Playwright version');
assert.ok(distTag === undefined || ['latest', 'next'].includes(distTag), 'Invalid release dist-tag');

const cwd = await mkdtemp(join(tmpdir(), 'taiga-registry-consumer-'));

try {
    await writeFile(join(cwd, 'package.json'), JSON.stringify({private: true, type: 'module'}));
    await exec('npm', [
        'install', '--registry', registry, '--save-exact', '--no-audit', '--no-fund', '--ignore-scripts',
        packageName + '@' + version, '@playwright/test@' + playwright,
    ], {cwd});

    const lock = JSON.parse(await readFile(join(cwd, 'package-lock.json'), 'utf8'));
    const installed = lock.packages['node_modules/' + packageName];

    assert.equal(installed.version, version);
    assert.ok(installed.resolved?.startsWith(registry), 'Expected the npm registry tarball');
    assert.match(installed.integrity ?? '', /^sha512-/);

    if (distTag) {
        const {stdout: tags} = await exec('npm', ['view', packageName, 'dist-tags', '--json', '--registry', registry]);
        const {stdout: attestations} = await exec('npm', [
            'view', packageName + '@' + version, 'dist.attestations', '--json', '--registry', registry,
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

    await copyFile(fileURLToPath(new URL('./registry-consumer.spec.mjs', import.meta.url)), join(cwd, 'consumer.spec.mjs'));
    const cli = join(cwd, 'node_modules', '@playwright', 'test', 'cli.js');

    await exec(process.execPath, [cli, 'install', 'chromium'], {cwd});
    const {stdout} = await exec(process.execPath, [cli, 'test', 'consumer.spec.mjs', '--reporter=list'], {cwd});
    process.stdout.write(stdout);
} finally {
    await rm(cwd, {force: true, recursive: true});
}
