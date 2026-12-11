import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';

const [angular, cdk, packagr, typescript] = process.argv.slice(2);

for (const version of [angular, cdk, packagr, typescript]) {
    assert.match(version ?? '', /^\d+\.\d+\.\d+$/, 'Use exact Angular, ng-packagr, and TypeScript versions');
}

const {packages} = JSON.parse(readFileSync('package-lock.json', 'utf8'));

for (const path of ['package.json', 'integration/angular-app-v4/package.json']) {
    const manifest = JSON.parse(readFileSync(path, 'utf8'));

    for (const dependencies of [manifest.dependencies, manifest.devDependencies].filter(Boolean)) {
        for (const name of Object.keys(dependencies)) {
            if (name.startsWith('@angular/')) {
                dependencies[name] = name === '@angular/cdk' ? cdk : angular;
            }
        }

        dependencies.typescript = typescript;

        if ('ng-packagr' in dependencies) {
            dependencies['ng-packagr'] = packagr;
        }
    }

    if (path === 'package.json') {
        // Keep the coupled Taiga peer families on the working baseline while
        // regenerating the Angular dependency tree for the compatibility job.
        for (const [location, {version}] of Object.entries(packages)) {
            if (/^node_modules\/@(?:ng-web-apis|maskito)\/[^/]+$/.test(location)) {
                manifest.devDependencies[location.slice('node_modules/'.length)] = version;
            }
        }
        manifest.devDependencies['@playwright/test'] = packages['node_modules/@playwright/test'].version;
    }

    writeFileSync(path, JSON.stringify(manifest, null, 2) + '\n');
}
