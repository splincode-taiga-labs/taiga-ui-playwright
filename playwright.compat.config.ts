import {defineConfig, devices} from '@playwright/test';

const target = process.env.TAIGA_COMPAT_PROJECT;
const scenarios = [
    {name: 'taiga-v4', version: 'v4', url: 'http://127.0.0.1:4204'},
    {name: 'taiga-v5', version: 'v5', url: 'http://127.0.0.1:4201'},
].filter(({name}) => !target || name === target);

if (!scenarios.length) {
    throw new Error('Unknown compatibility project: ' + target);
}

export default defineConfig({
    testDir: './compatibility',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: 0,
    reporter: 'list',
    use: {
        ...devices['Desktop Chrome'],
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
    },
    projects: scenarios.map(({name, version, url}) => ({
        name,
        testMatch: '**/' + version + '.spec.ts',
        use: {baseURL: url},
    })),
    webServer: scenarios.map(({version, url}) => ({
        command: 'npm run start -w @taiga-ui-labs/demo-' + version,
        url,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    })),
});
