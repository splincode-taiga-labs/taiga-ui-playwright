import {expect, test} from '@playwright/test';

import {TuiMultiSelectHarness} from '../src/index.js';

test.describe.configure({retries: 0});

for (const reassign of [true, false]) {
    test(`MultiSelect selectAll ignores a visible stale popup after it is ${reassign ? 'reassigned' : 'closed'}`, async ({
        page,
    }) => {
        await page.setContent(`
        <tui-textfield>
            <input tuiInputChip aria-controls="original" aria-expanded="true">
        </tui-textfield>
        <tui-dropdown id="original">
            <tui-opt-group tuiMultiSelectGroup>
                <button tuiOption aria-checked="false">Select all</button>
            </tui-opt-group>
        </tui-dropdown>
        <output id="result">untouched</output>
    `);

        const input = page.locator('tui-textfield input');

        await page.locator('#original button').evaluate((button) => {
            button.addEventListener('click', () => {
                document.querySelector('#result')!.textContent = 'stale click';
            });
        });

        const read = input.getAttribute.bind(input);
        let reads = 0;

        input.getAttribute = async (name, options) => {
            const value = await read(name, options);

            // Move ownership after openOwnedDropdown has observed the original ID.
            if (
                name === (reassign ? 'aria-controls' : 'aria-expanded') &&
                ++reads === 2
            ) {
                await input.evaluate((element, reassign) => {
                    if (!reassign) {
                        element.setAttribute('aria-expanded', 'false');
                        return;
                    }

                    const replacement = document
                        .querySelector('#original')!
                        .cloneNode(true) as HTMLElement;

                    replacement.id = 'replacement';
                    document.body.append(replacement);
                    element.setAttribute('aria-controls', 'replacement');
                }, reassign);
            }

            return value;
        };

        class FixtureHarness extends TuiMultiSelectHarness {
            public override get input() {
                return input;
            }
        }

        const harness = new FixtureHarness(page.locator('tui-textfield'));

        await expect.soft(harness.selectAll()).rejects.toThrow(/ownership changed/);
        await expect(page.locator('#original button')).toBeVisible();
        await expect(page.locator('#result')).toHaveText('untouched');
        if (reassign) {
            await expect(input).toHaveAttribute('aria-controls', 'replacement');
        } else {
            await expect(input).toHaveAttribute('aria-expanded', 'false');
        }
    });
}
