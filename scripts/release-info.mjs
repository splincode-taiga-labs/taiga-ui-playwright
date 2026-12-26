import assert from 'node:assert/strict';
import {appendFileSync, readFileSync} from 'node:fs';

const readManifest = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const manifest = readManifest('../package.json');
const lock = readManifest('../package-lock.json');
const version = manifest.version;
const tag = process.env.RELEASE_TAG;

assert.match(
    version,
    /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-(?:0|[1-9]\d*|[0-9]*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|[0-9]*[A-Za-z-][0-9A-Za-z-]*))*)?$/,
);
assert.equal(lock.version, version, 'package-lock.json version must match package.json');
assert.equal(lock.packages[''].version, version, 'Root lockfile package version must match package.json');

if (tag !== undefined) {
    assert.equal(tag, 'v' + version, 'Release tag must match the committed package version');
}

if (process.argv.includes('--built')) {
    assert.equal(readManifest('../dist/package/package.json').version, version, 'Packed version differs from source');
}

const result = `version=${version}\ndist_tag=${version.includes('-') ? 'next' : 'latest'}\n`;

if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, result);
} else {
    process.stdout.write(result);
}
