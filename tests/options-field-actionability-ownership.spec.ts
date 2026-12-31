import {expect, test} from '@playwright/test';

import {tuiComboBox, tuiSelect} from '../src/index.js';

test.describe.configure({retries: 0});

for (const {name, attribute, create} of [
    {name: 'Select', attribute: 'tuiSelect', create: tuiSelect},
    {name: 'ComboBox', attribute: 'tuiComboBox', create: tuiComboBox},
]) {
    for (const scenario of ['closed', 'replacement'] as const) {
        test(`${name} rechecks the owner after scrolling when the popup is ${scenario}`, async ({
            page,
        }) => {
            await page.setContent(`
                <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
                <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
                <tui-dropdown id="replacement"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
                <output></output>
            `);

            const field = create(page.locator('tui-textfield'));

            await field.input.evaluate((input) => {
                for (const button of Array.from(
                    document.querySelectorAll('tui-dropdown button'),
                )) {
                    button.addEventListener('click', () => {
                        document.querySelector('output')!.textContent +=
                            button.closest('tui-dropdown')!.id;
                    });
                }

                input.addEventListener('click', () => (input.dataset.reopened = 'true'));
            });
            const locate = field.option.bind(field);

            // Keep both portals mounted to reproduce an exit animation. Change the
            // real DOM only after Playwright has scrolled the initial option.
            field.option = (label) => {
                const option = locate(label);
                const scroll = option.scrollIntoViewIfNeeded.bind(option);

                option.scrollIntoViewIfNeeded = async (options) => {
                    await scroll(options);
                    await field.input.evaluate((input, next) => {
                        if (input.getAttribute('aria-controls') === 'original') {
                            if (next === 'closed') {
                                input.setAttribute('aria-expanded', 'false');
                            } else {
                                input.setAttribute('aria-controls', 'replacement');
                            }
                        }
                    }, scenario);
                };

                return option;
            };

            if (scenario === 'closed') {
                await expect
                    .soft(field.selectOption('Oslo'))
                    .rejects.toThrow(/ownership changed/);
                await expect(page.locator('output')).toBeEmpty();
            } else {
                await field.selectOption('Oslo');
                await expect(page.locator('output')).toHaveText('replacement');
            }

            await expect(page.locator('#original')).toBeVisible();
            await expect(field.input).not.toHaveAttribute('data-reopened', 'true');
        });
    }
}
