import {expect, test} from '@playwright/test';

import {TuiMobileDateCalendarHarness} from '../src/index.js';

for (const phase of ['scroll', 'confirm'] as const) {
    for (const closed of [true, false]) {
        test(`Mobile calendar checks ownership before ${phase}: ${closed ? 'closed' : 'reassigned'}`, async ({
            page,
        }) => {
            await page.setContent(`
                <tui-textfield><input tuiInputDate aria-expanded="true" aria-controls="original"></tui-textfield>
                <tui-mobile-calendar-dropdown id="original" style="display:block;height:140px;overflow:auto">
                    <tui-mobile-calendar class="_initialized">
                        <section class="t-month-wrapper">
                            <tui-mobile-calendar-sheet>
                                <button class="t-cell" data-range="active">16</button>
                                ${phase === 'scroll' ? '<div style="height:500px"></div>' : ''}
                                <button automation-id="tui-primitive-calendar-mobile__cell">17</button>
                            </tui-mobile-calendar-sheet>
                        </section>
                        <button automation-id="tui-mobile-calendar__confirm">Confirm</button>
                    </tui-mobile-calendar>
                </tui-mobile-calendar-dropdown>
                <output>untouched</output>
            `);
            await page.locator('#original').evaluate(
                (portal, {phase, closed}) => {
                    const input = document.querySelector('input')!;
                    const output = document.querySelector('output')!;
                    const moveOwner = () => {
                        if (closed) {
                            input.setAttribute('aria-expanded', 'false');
                        } else {
                            input.setAttribute('aria-controls', 'replacement');
                            const next = document.createElement(
                                'tui-mobile-calendar-dropdown',
                            );
                            next.id = 'replacement';
                            next.textContent = 'Other calendar';
                            document.body.append(next);
                        }
                    };
                    if (phase === 'scroll') {
                        portal.addEventListener('scroll', moveOwner, {once: true});
                    }
                    portal
                        .querySelector(
                            '[automation-id="tui-primitive-calendar-mobile__cell"]',
                        )!
                        .addEventListener('click', () => {
                            output.textContent = 'selected';
                            if (phase === 'confirm') {
                                moveOwner();
                            }
                        });
                    portal
                        .querySelector('[automation-id="tui-mobile-calendar__confirm"]')!
                        .addEventListener('click', () => {
                            input.value = '17';
                            output.textContent = 'confirmed';
                            portal.remove();
                        });
                },
                {phase, closed},
            );
            const harness = new TuiMobileDateCalendarHarness(
                page.locator('tui-textfield'),
            );
            await expect
                .soft(harness.selectDay(17))
                .rejects.toThrow(/Mobile calendar ownership changed/);
            await expect(page.locator('output')).toHaveText(
                phase === 'scroll' ? 'untouched' : 'selected',
                {timeout: 1000},
            );
            await expect(harness.input).toHaveValue('');
            await expect(page.locator('#original')).toBeVisible();
        });
    }
}
