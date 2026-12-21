import {expect, test} from '@playwright/test';

import {tuiInputDate, tuiInputDateMulti} from '../src/index.js';

test.describe.configure({retries: 0});

const day = '<tui-calendar-sheet><button automation-id="tui-calendar-sheet__cell">17</button></tui-calendar-sheet>';

for (const scenario of [
    {name: 'InputDate', attr: 'tuiInputDate', select: tuiInputDate, markup: '<tui-calendar>' + day + '</tui-calendar>'},
    {name: 'InputDateMulti', attr: 'tuiInputDateMulti', select: tuiInputDateMulti, markup: day},
] as const) {
    test(`${scenario.name} does not reopen a dropdown whose ownership was cleared during a click`, async ({page}) => {
        await page.setContent(`
            <tui-textfield>
                <input ${scenario.attr} aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original">${scenario.markup}</tui-dropdown>
            <output id="result">untouched</output>
        `);

        await page.locator('tui-textfield').evaluate((field, markup) => {
            const input = field.querySelector('input')!;
            const original = document.querySelector('#original')!;
            const result = document.querySelector('#result')!;

            original.querySelector('button')!.addEventListener('pointerover', () => {
                original.remove();
                input.removeAttribute('aria-controls');
                input.setAttribute('aria-expanded', 'false');
            }, {once: true});

            input.addEventListener('click', () => {
                input.setAttribute('aria-controls', 'reopened');
                input.setAttribute('aria-expanded', 'true');
                const popup = document.createElement('tui-dropdown');
                popup.id = 'reopened';
                popup.innerHTML = markup;
                document.body.append(popup);
                popup.querySelector('button')!.addEventListener('click', () => {
                    input.value = '17';
                    result.textContent = 'unexpected selection';
                });
            });
        }, scenario.markup);

        const field = page.locator('tui-textfield');
        const harness = scenario.select(field);
        const operation = 'selectDay' in harness ? harness.selectDay(17) : harness.toggleDay(17);

        await expect(operation).rejects.toThrow(/locator\.click/);
        await expect(page.locator('#result')).toHaveText('untouched');
        await expect(field.locator('input')).toHaveAttribute('aria-expanded', 'false');
        await expect(page.locator('#reopened')).toHaveCount(0);
    });
}
