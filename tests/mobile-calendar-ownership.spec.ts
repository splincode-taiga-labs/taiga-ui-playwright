import {expect, test} from '@playwright/test';

import {TuiMobileDateCalendarHarness} from '../src/index.js';

for (const closed of [true, false]) {
    test(`Mobile calendar refuses a ${closed ? 'closed' : 'reassigned'} portal after initialization`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input tuiInputDate aria-expanded="true" aria-controls="original"></tui-textfield>
            <tui-mobile-calendar-dropdown id="original">
                <tui-mobile-calendar>
                    <section class="t-month-wrapper">
                        <tui-mobile-calendar-sheet>
                            <button class="t-cell" data-range="active">16</button>
                            <button automation-id="tui-primitive-calendar-mobile__cell">17</button>
                        </tui-mobile-calendar-sheet>
                    </section>
                    <button automation-id="tui-mobile-calendar__confirm">Confirm</button>
                </tui-mobile-calendar>
            </tui-mobile-calendar-dropdown>
            <output>untouched</output>
        `);

        const input = page.locator('input');

        await page.locator('#original').evaluate((portal) => {
            portal
                .querySelector('tui-mobile-calendar-sheet button:nth-child(2)')!
                .addEventListener('click', () => {
                    document.querySelector('output')!.textContent = 'stale click';
                });
            portal
                .querySelector('[automation-id="tui-mobile-calendar__confirm"]')!
                .addEventListener('click', () => {
                    document.querySelector('input')!.value = '17';
                    portal.remove();
                });
        });

        const read = input.getAttribute.bind(input);
        let changed = false;
        input.getAttribute = async (name, options) => {
            const value = await read(name, options);

            if (name === 'aria-controls' && !changed) {
                changed = true;
                await input.evaluate((element, close) => {
                    element.setAttribute(
                        close ? 'aria-expanded' : 'aria-controls',
                        close ? 'false' : 'replacement',
                    );
                    document
                        .querySelector('tui-mobile-calendar')!
                        .classList.add('_initialized');
                }, closed);
            }

            return value;
        };

        class FixtureHarness extends TuiMobileDateCalendarHarness {
            public override get input() {
                return input;
            }
        }

        const operation = new FixtureHarness(page.locator('tui-textfield')).selectDay(17);

        await expect.soft(operation).rejects.toThrow(/Mobile calendar ownership changed/);
        await expect(page.locator('output')).toHaveText('untouched');
    });
}
