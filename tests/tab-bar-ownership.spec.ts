import {expect, test} from '@playwright/test';
import {tuiTabBar} from '../src/index.js';

test.use({actionTimeout: 1000});

test('selectTab ignores projected controls that are not tab items', async ({page}) => {
    await page.setContent(`
        <nav tuiTabBar>
            <button onclick="document.body.dataset.action='clicked'">Home</button>
            <a tuiTabBarItem href="#home">Home</a>
            <button onclick="document.body.dataset.action='clicked'">Help</button>
        </nav>
    `);
    const bar = tuiTabBar(page.locator('nav'));

    await bar.selectTab('Home');
    await expect(page).toHaveURL(/#home$/);
    await expect(page.locator('body')).not.toHaveAttribute('data-action', 'clicked');
    await expect(bar.selectTab('Help')).rejects.toThrow();
    await expect(page.locator('body')).not.toHaveAttribute('data-action', 'clicked');
});
