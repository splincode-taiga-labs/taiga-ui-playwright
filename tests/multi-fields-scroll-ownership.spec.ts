import {expect, test} from '@playwright/test';

import {tuiInputDateMulti, tuiMultiSelect} from '../src/index.js';

for (const scenario of ['option', 'day', 'group', 'all'] as const) {
    for (const replacement of [false, true]) {
        test(`${scenario} checks ownership after scrolling: ${replacement ? 'replacement' : 'closed'}`, async ({
            page,
        }) => {
            const markup =
                scenario === 'day'
                    ? '<tui-calendar-sheet><button automation-id="tui-calendar-sheet__cell">17</button></tui-calendar-sheet>'
                    : `<tui-data-list><tui-opt-group tuiMultiSelectGroup><div class="t-label">Countries</div><button tuiOption ${scenario === 'all' ? 'aria-checked="false"' : 'aria-selected="false"'}>Estonia</button></tui-opt-group></tui-data-list>`;
            await page.setContent(`
                <tui-textfield><input ${scenario === 'day' ? 'tuiInputDateMulti' : 'tuiInputChip'} aria-controls="original" aria-expanded="true"></tui-textfield>
                <output>untouched</output>
                <tui-dropdown id="original" style="display:block;height:100px;overflow:auto"><div style="height:500px"></div>${markup}</tui-dropdown>
                <tui-dropdown id="replacement" style="display:block">${markup}</tui-dropdown>
            `);
            await page.locator('#original').evaluate((portal, replacement) => {
                const input = document.querySelector('input')!;
                portal.addEventListener(
                    'scroll',
                    () => {
                        if (replacement) {
                            input.setAttribute('aria-controls', 'replacement');
                        } else {
                            input.setAttribute('aria-expanded', 'false');
                        }
                    },
                    {once: true},
                );
                for (const button of Array.from(
                    document.querySelectorAll('tui-dropdown button'),
                )) {
                    button.addEventListener('click', () => {
                        document.querySelector('output')!.textContent =
                            button.closest('tui-dropdown')!.id;
                        button.setAttribute('aria-selected', 'true');
                        const chip = document.createElement('tui-textfield-item');
                        chip.textContent = button.textContent;
                        input.parentElement!.append(chip);
                    });
                }
            }, replacement);
            const host = page.locator('tui-textfield');
            const multi = tuiMultiSelect(host);
            const action =
                scenario === 'day'
                    ? tuiInputDateMulti(host).toggleDay(17)
                    : scenario === 'group'
                      ? multi.selectGroup('Countries')
                      : scenario === 'all'
                        ? multi.selectAll()
                        : multi.selectOption('Estonia');
            if (replacement && (scenario === 'option' || scenario === 'day')) {
                await action;
                await expect(page.locator('output')).toHaveText('replacement');
            } else {
                await expect.soft(action).rejects.toThrow(/ownership changed/);
                await expect(page.locator('output')).toHaveText('untouched');
            }
            await expect(page.locator('#original')).toBeVisible();
        });
    }
}
