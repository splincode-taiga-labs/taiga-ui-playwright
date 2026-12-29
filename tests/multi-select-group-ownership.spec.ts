import {expect, test} from '@playwright/test';

import {tuiMultiSelect} from '../src/index.js';

test.describe.configure({retries: 0});

test('MultiSelect stops group selection after the first option closes its portal', async ({
    page,
}) => {
    await page.setContent(`
        <tui-textfield><input tuiInputChip aria-expanded="true" aria-controls="original"></tui-textfield>
        <tui-dropdown id="original">
            <tui-data-list>
                <tui-opt-group tuiMultiSelectGroup>
                    <div class="t-label">Countries</div>
                    <button tuiOption aria-selected="false">Estonia</button>
                    <button tuiOption aria-selected="false">Latvia</button>
                </tui-opt-group>
            </tui-data-list>
        </tui-dropdown>
        <output id="model"></output>
    `);

    await page.locator('#original').evaluate((portal) => {
        const input = document.querySelector('input')!;
        const model = document.querySelector('#model')!;

        for (const option of Array.from(portal.querySelectorAll('button'))) {
            option.addEventListener('click', () => {
                option.setAttribute('aria-selected', 'true');
                model.textContent += option.textContent;
                input.setAttribute('aria-expanded', 'false');
            });
        }
    });

    await expect
        .soft(tuiMultiSelect(page.locator('tui-textfield')).selectGroup('Countries'))
        .rejects.toThrow(/ownership changed/);
    await expect(page.locator('#model')).toHaveText('Estonia');
    await expect(page.locator('#original')).toBeVisible();
});
