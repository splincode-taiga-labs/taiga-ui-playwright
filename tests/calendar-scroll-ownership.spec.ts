import {expect, test} from '@playwright/test';

import {TuiInputDateHarness} from '../src/index.js';

for (const scenario of ['closed', 'replacement'] as const) {
    test(`InputDate rechecks calendar ownership after scrolling: ${scenario}`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input tuiInputDate aria-expanded="true" aria-controls="calendar"></tui-textfield>
            <output>untouched</output>
            <tui-dropdown id="calendar" style="display:block;height:100px;overflow:auto">
                <tui-calendar><tui-calendar-sheet>
                    <div style="height:500px"></div>
                    <button automation-id="tui-calendar-sheet__cell">17</button>
                </tui-calendar-sheet></tui-calendar>
            </tui-dropdown>
            <tui-dropdown id="replacement" style="display:block">
                <tui-calendar><tui-calendar-sheet>
                    <button automation-id="tui-calendar-sheet__cell">17</button>
                </tui-calendar-sheet></tui-calendar>
            </tui-dropdown>
        `);

        await page.locator('#calendar').evaluate((portal, scenario) => {
            const input = document.querySelector('input')!;
            const output = document.querySelector('output')!;

            // Keep the outgoing portal mounted during its actual scroll event.
            portal.addEventListener(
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

            for (const button of Array.from(
                document.querySelectorAll('tui-dropdown button'),
            )) {
                button.addEventListener('click', () => {
                    output.textContent = button.closest('tui-dropdown')!.id;
                    input.value = '17';
                });
            }
        }, scenario);

        const harness = new TuiInputDateHarness(page.locator('tui-textfield'));

        if (scenario === 'closed') {
            await expect
                .soft(harness.selectDay(17))
                .rejects.toThrow(/Calendar ownership changed/);
            await expect(harness.input).toHaveValue('');
            await expect(page.locator('output')).toHaveText('untouched');
        } else {
            await harness.selectDay(17);
            await expect(page.locator('output')).toHaveText('replacement');
        }

        await expect(page.locator('#calendar')).toBeVisible();
    });
}
