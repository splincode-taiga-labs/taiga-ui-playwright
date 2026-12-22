import {expect, test} from '@playwright/test';

import {tuiComboBox, tuiSelect} from '../src/index.js';

test.describe.configure({retries: 0});

for (const {name, attribute, create} of [
    {name: 'Select', attribute: 'tuiSelect', create: tuiSelect},
    {name: 'ComboBox', attribute: 'tuiComboBox', create: tuiComboBox},
]) {
    test(`${name} never selects from an unrelated portal after losing aria-controls`, async ({page}) => {
        await page.setContent(`
            <tui-textfield>
                <input ${attribute} aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
            <tui-dropdown id="decoy"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const input = page.locator('tui-textfield input');

        await input.evaluate((element) => {
            const original = document.querySelector('#original')!;

            original.querySelector('button')!.addEventListener('pointerover', () => {
                original.remove();
                element.removeAttribute('aria-controls');
                element.setAttribute('aria-expanded', 'false');
            }, {once: true});

            document.querySelector('#decoy button')!.addEventListener('click', () => {
                document.body.dataset.decoyClicked = 'true';
            });

            element.addEventListener('click', () => {
                document.body.dataset.reopened = 'true';
            });
        });

        await input.focus();
        await expect(input).toBeFocused();
        await expect.soft(create(page.locator('tui-textfield')).selectOption('Oslo')).rejects.toThrow(/lost its aria-controls association/);
        await expect(page.locator('body')).not.toHaveAttribute('data-decoy-clicked', 'true');
        await expect(page.locator('body')).not.toHaveAttribute('data-reopened', 'true');
        await expect(input).toHaveAttribute('aria-expanded', 'false');
    });

    test(`${name} recovers from a replacement portal with a new owner ID`, async ({page}) => {
        await page.setContent(`
            <tui-textfield>
                <input ${attribute} aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const input = page.locator('tui-textfield input');

        await input.evaluate((element) => {
            const original = document.querySelector('#original')!;

            original.querySelector('button')!.addEventListener('pointerover', () => {
                const replacement = original.cloneNode(true) as HTMLElement;

                original.remove();
                replacement.id = 'replacement';
                document.body.append(replacement);
                element.setAttribute('aria-controls', 'replacement');
                replacement.querySelector('button')!.addEventListener('click', () => {
                    (element as HTMLInputElement).value = 'Oslo';
                });
            }, {once: true});
        });

        await create(page.locator('tui-textfield')).selectOption('Oslo');
        await expect(input).toHaveValue('Oslo');
    });
}
