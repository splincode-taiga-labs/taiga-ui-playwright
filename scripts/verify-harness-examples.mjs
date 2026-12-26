import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';

const root = process.cwd();
const cwd = mkdtempSync(join(tmpdir(), 'taiga-examples-'));

try {
    for (const scope of ['@taiga-ui-labs', '@playwright']) {
        mkdirSync(join(cwd, 'node_modules', scope), {recursive: true});
    }

    symlinkSync(resolve('dist/package'), join(cwd, 'node_modules', '@taiga-ui-labs', 'playwright'), 'junction');
    symlinkSync(resolve('node_modules/@playwright/test'), join(cwd, 'node_modules', '@playwright', 'test'), 'junction');

    const workspaceRequire = createRequire(join(cwd, 'package.json'));
    const metadataPath = workspaceRequire.resolve('@taiga-ui-labs/playwright/harness-metadata.json');
    const metadata = JSON.parse(readFileSync(metadataPath, 'utf8'));
    const examples = metadata.harnesses.filter(({exampleScope}) => exampleScope === 'fixture');

    for (const entrypoint of ['@taiga-ui-labs/playwright', '@taiga-ui-labs/playwright/v4']) {
        assert.ok(
            examples.some((example) => example.entrypoint === entrypoint),
            'No fixture examples were generated for ' + entrypoint,
        );
    }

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

    writeFileSync(
        join(cwd, 'playwright.config.mjs'),
        'export default ' +
            JSON.stringify({
                projects,
                webServer,
                retries: 0,
                workers: 2,
                reporter: 'list',
            }),
    );

    const test = spawnSync(process.execPath, [resolve('node_modules/@playwright/test/cli.js'), 'test'], {
        cwd,
        stdio: 'inherit',
    });

    if (test.error) {
        throw test.error;
    }

    assert.equal(test.status, 0, 'One or more generated fixture examples failed');
} finally {
    rmSync(cwd, {force: true, recursive: true});
}
