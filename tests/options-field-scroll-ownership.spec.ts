import {expect, test} from '@playwright/test';

import {tuiComboBox, tuiSelect} from '../src/index.js';

for (const {name, attribute, create} of [
    {name: 'Select', attribute: 'tuiSelect', create: tuiSelect},
    {name: 'ComboBox', attribute: 'tuiComboBox', create: tuiComboBox},
]) {
    for (const scenario of ['closed', 'replacement'] as const) {
        test(`${name} does not click an outgoing option after scrolling: ${scenario}`, async ({
            page,
        }) => {
            await page.setContent(`
                <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
                <tui-dropdown id="original" style="display:block;height:140px;overflow:auto">
                    <tui-data-list><div style="height:500px"></div><button tuiOption>Oslo</button></tui-data-list>
                </tui-dropdown>
                <tui-dropdown id="replacement"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
                <output></output>
            `);
            const field = create(page.locator('tui-textfield'));
            await field.input.evaluate((input, scenario) => {
                for (const button of Array.from(
                    document.querySelectorAll('tui-dropdown button'),
                )) {
                    button.addEventListener('click', () => {
                        document.querySelector('output')!.textContent +=
                            button.closest('tui-dropdown')!.id;
                    });
                }
                document.querySelector('#original')!.addEventListener(
                    'scroll',
                    () => {
                        if (scenario === 'closed') {
                            input.setAttribute('aria-expanded', 'false');
                        } else {
                            input.setAttribute('aria-controls', 'replacement');
                        }
                    },
                    {once: true},
                );
            }, scenario);
            if (scenario === 'closed') {
                await expect
                    .soft(field.selectOption('Oslo'))
                    .rejects.toThrow(/ownership changed/);
                await expect(page.locator('output')).toBeEmpty({timeout: 1000});
            } else {
                await field.selectOption('Oslo');
                await expect(page.locator('output')).toHaveText('replacement', {
                    timeout: 1000,
                });
            }
            await expect(page.locator('#original')).toBeVisible();
        });
    }
}
