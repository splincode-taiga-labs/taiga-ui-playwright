import {expect, test} from '@playwright/test';

import {TuiInputDateHarness} from '../src/index.js';

test('InputDate does not click a calendar after its input closes while waiting for a day', async ({
    page,
}) => {
    await page.setContent(`
        <tui-textfield><input tuiInputDate aria-expanded="true" aria-controls="calendar"></tui-textfield>
        <tui-dropdown id="calendar" style="display:block;min-height:20px"><tui-calendar><tui-calendar-sheet></tui-calendar-sheet></tui-calendar></tui-dropdown>
        <output>untouched</output>
    `);

    const input = page.locator('input');
    const read = input.getAttribute.bind(input);
    let reads = 0;
    let ownerValidated!: () => void;
    const validated = new Promise<void>((resolve) => {
        ownerValidated = resolve;
    });

    input.getAttribute = async (name, options) => {
        const value = await read(name, options);

        if (name === 'aria-expanded' && ++reads === 2) {
            ownerValidated();
        }

        return value;
    };

    class FixtureHarness extends TuiInputDateHarness {
        public override get input() {
            return input;
        }
    }

    const operation = new FixtureHarness(page.locator('tui-textfield')).selectDay(17);

    await validated;
    await page.locator('input').evaluate((input) => {
        input.setAttribute('aria-expanded', 'false');

        const button = document.createElement('button');
        button.setAttribute('automation-id', 'tui-calendar-sheet__cell');
        button.textContent = '17';
        button.addEventListener('click', () => {
            document.querySelector('output')!.textContent = 'stale click';
            (input as HTMLInputElement).value = '17';
        });
        document.querySelector('tui-calendar-sheet')!.append(button);
    });

    await expect.soft(operation).rejects.toThrow(/Calendar ownership changed/);
    await expect(page.locator('output')).toHaveText('untouched');
});
