import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

import {HARNESS_CATALOG, IMPLEMENTATIONS} from '../docs/site/src/harness-catalog.ts';
import {V4_COMPONENTS} from '../integration/angular-app-v4/src/component-inventory.ts';

const upstream = 'https://github.com/taiga-family/taiga-ui.git';
const manifest = (path) => JSON.parse(readFileSync(path, 'utf8'));
const v4 = manifest('integration/angular-app-v4/package.json').dependencies['@taiga-ui/core'];
const v5 = manifest('package.json').devDependencies['@taiga-ui/core'];
const catalogs = [
    {baseline: v4, helpers: new Map(V4_COMPONENTS.map(({path, helper}) => [path, helper]))},
    {baseline: v5, helpers: new Map(HARNESS_CATALOG.map(({path, id}) => [path, IMPLEMENTATIONS[id]]))},
];

const directory = mkdtempSync(join(tmpdir(), 'taiga-inventory-'));
const run = (binary, ...args) => execFileSync(binary, args, {cwd: directory, encoding: 'utf8'});

function componentTrees(tag, helpers) {
    run('git', 'fetch', '--depth=1', '--filter=blob:none', upstream, 'refs/tags/' + tag);
    const parents = new Set([...helpers.keys()].map((path) => path.slice(0, path.lastIndexOf('/'))));
    const list = run('git', 'ls-tree', '-d', '-r', 'FETCH_HEAD', '--', ...parents);

    return new Map(
        list
            .trim()
            .split('\n')
            .flatMap((line) => {
                const [header, path] = line.split('\t');

                return path && parents.has(path.slice(0, path.lastIndexOf('/'))) ? [[path, header.split(' ')[2]]] : [];
            }),
    );
}

try {
    run('git', 'init', '--quiet');
    console.log('## Taiga UI component inventory');

    for (const {baseline, helpers} of catalogs) {
        const major = baseline.split('.')[0];
        const versions = JSON.parse(run('npm', 'view', '@taiga-ui/core@' + major, 'version', '--json'));
        const latest = Array.isArray(versions) ? versions.at(-1) : versions;
        assert.match(latest, /^\d+\.\d+\.\d+$/);

        const previous = componentTrees('v' + baseline, helpers);
        const current = latest === baseline ? previous : componentTrees('v' + latest, helpers);

        console.log(`\n### ${baseline} → ${latest}\n`);

        const added = [...current.keys()].filter((path) => !helpers.has(path));
        const removed = [...previous.keys()].filter((path) => !current.has(path));
        const modified = [...current.keys()].filter(
            (path) => helpers.get(path) && previous.has(path) && previous.get(path) !== current.get(path),
        );

        for (const [label, paths] of [
            ['Unmapped components', added],
            ['Removed directories', removed],
            ['Changed directories with harnesses', modified],
        ]) {
            console.log(`- ${label}: ${paths.length}`);

            for (const path of paths) {
                const helper = helpers.get(path);

                console.log('  - `' + path + '`' + (helper ? ' (`' + helper + '`)' : ''));
            }
        }
    }
} finally {
    rmSync(directory, {force: true, recursive: true});
}
