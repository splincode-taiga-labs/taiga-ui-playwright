import {expect, test} from '@playwright/test';

import {tuiComboBox, tuiSelect} from '../src/index.js';

test.describe.configure({retries: 0});

for (const {name, attribute, create} of [
    {name: 'Select', attribute: 'tuiSelect', create: tuiSelect},
    {name: 'ComboBox', attribute: 'tuiComboBox', create: tuiComboBox},
]) {
    test(`${name} rejects an expanded unlinked field when focus belongs elsewhere`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true"></tui-textfield>
            <input id="other-field">
            <tui-dropdown id="decoy"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);
        await page.locator('#decoy button').evaluate((button) => {
            button.addEventListener(
                'click',
                () => (document.body.dataset.decoyClicked = 'true'),
            );
        });
        await page.locator('#other-field').focus();
        await expect
            .soft(create(page.locator('tui-textfield')).selectOption('Oslo'))
            .rejects.toThrow(/Cannot associate/);
        await expect(page.locator('body')).not.toHaveAttribute(
            'data-decoy-clicked',
            'true',
        );
        await expect(page.locator('#other-field')).toBeFocused();
    });

    test(`${name} does not fall back to another portal when the owner disappears during open`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
            <tui-dropdown id="decoy"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);
        const input = page.locator('tui-textfield input');
        await input.evaluate((element) => {
            element.addEventListener('keydown', (event) => {
                if ((event as KeyboardEvent).key === 'ArrowDown') {
                    element.removeAttribute('aria-controls');
                }
            });
            document.querySelector('#decoy button')!.addEventListener('click', () => {
                document.body.dataset.decoyClicked = 'true';
            });
        });
        await input.focus();
        await expect
            .soft(create(page.locator('tui-textfield')).selectOption('Oslo'))
            .rejects.toThrow(/lost its aria-controls association/);
        await expect(page.locator('body')).not.toHaveAttribute(
            'data-decoy-clicked',
            'true',
        );
    });

    test(`${name} preserves the focused single-portal fallback without a prior link`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true"></tui-textfield>
            <tui-dropdown><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);
        const input = page.locator('tui-textfield input');
        await page.locator('tui-dropdown button').evaluate((button) => {
            button.addEventListener('click', () => {
                (document.querySelector('input') as HTMLInputElement).value = 'Oslo';
            });
        });
        await input.focus();
        await create(page.locator('tui-textfield')).selectOption('Oslo');
        await expect(input).toHaveValue('Oslo');
    });

    test(`${name} does not close an unrelated portal after losing its known owner`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
            <tui-dropdown id="decoy"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const field = create(page.locator('tui-textfield'));
        await field.open();
        await field.input.focus();
        await field.input.evaluate((element) => {
            document.querySelector('#original')!.remove();
            element.removeAttribute('aria-controls');
            element.addEventListener('keydown', (event) => {
                if ((event as KeyboardEvent).key === 'Escape') {
                    document.body.dataset.escapeSent = 'true';
                    document.querySelector('#decoy')!.remove();
                }
            });
        });

        await expect
            .soft(field.close())
            .rejects.toThrow(/lost its aria-controls association/);
        await field.getOverlay();
        await expect(field.close()).rejects.toThrow(/lost its aria-controls association/);
        await expect(page.locator('#decoy')).toBeVisible();
        await expect(page.locator('body')).not.toHaveAttribute(
            'data-escape-sent',
            'true',
        );
    });

    test(`${name} does not select from an unrelated portal on a later operation`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
            <tui-dropdown id="decoy"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const field = create(page.locator('tui-textfield'));
        await field.open();
        await field.input.focus();
        await field.input.evaluate((input) => {
            document.querySelector('#original')!.remove();
            input.removeAttribute('aria-controls');
            document.querySelector('#decoy button')!.addEventListener('click', () => {
                document.body.dataset.decoyClicked = 'true';
            });
        });

        await expect
            .soft(field.selectOption('Oslo'))
            .rejects.toThrow(/lost its aria-controls association/);
        await expect(page.locator('body')).not.toHaveAttribute(
            'data-decoy-clicked',
            'true',
        );
    });

    test(`${name} can reopen after its known portal closes normally`, async ({page}) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
            <input id="other">
        `);

        const field = create(page.locator('tui-textfield'));
        await field.open();
        await field.input.evaluate((input) => {
            const portal = document.querySelector('#original')!;
            portal.remove();
            input.removeAttribute('aria-controls');
            input.setAttribute('aria-expanded', 'false');
            input.addEventListener('click', () => {
                portal.id = 'replacement';
                document.body.append(portal);
                input.setAttribute('aria-controls', 'replacement');
                input.setAttribute('aria-expanded', 'true');
                portal.querySelector('button')!.addEventListener('click', () => {
                    (input as HTMLInputElement).value = 'Oslo';
                });
            });
        });
        await page.locator('#other').focus();
        await field.selectOption('Oslo');
        await expect(field.input).toHaveValue('Oslo');
    });

    test(`${name} close is a no-op when its known portal has already disappeared`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield><input ${attribute} aria-expanded="true" aria-controls="original"></tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
            <input id="other">
        `);

        const field = create(page.locator('tui-textfield'));
        await field.open();
        await field.input.evaluate((element) => {
            document.querySelector('#original')!.remove();
            element.removeAttribute('aria-controls');
            element.setAttribute('aria-expanded', 'false');
        });
        await page.locator('#other').focus();
        await field.close();
        await expect(page.locator('#other')).toBeFocused();
    });

    test(`${name} never selects from an unrelated portal after losing aria-controls`, async ({
        page,
    }) => {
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

            original.querySelector('button')!.addEventListener(
                'pointerover',
                () => {
                    original.remove();
                    element.removeAttribute('aria-controls');
                    element.setAttribute('aria-expanded', 'false');
                },
                {once: true},
            );

            document.querySelector('#decoy button')!.addEventListener('click', () => {
                document.body.dataset.decoyClicked = 'true';
            });

            element.addEventListener('click', () => {
                document.body.dataset.reopened = 'true';
            });
        });

        await input.focus();
        await expect(input).toBeFocused();
        await expect
            .soft(create(page.locator('tui-textfield')).selectOption('Oslo'))
            .rejects.toThrow(/lost its aria-controls association/);
        await expect(page.locator('body')).not.toHaveAttribute(
            'data-decoy-clicked',
            'true',
        );
        await expect(page.locator('body')).not.toHaveAttribute('data-reopened', 'true');
        await expect(input).toHaveAttribute('aria-expanded', 'false');
    });

    test(`${name} recovers when the option detaches before pointer input`, async ({
        page,
    }) => {
        await page.setContent(`
            <style>
                @keyframes moving { to { transform: translateX(1000px); } }
                #original button { animation: moving 5s linear; }
            </style>
            <tui-textfield>
                <input ${attribute} aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const input = page.locator('tui-textfield input');

        await input.evaluate((element) => {
            const original = document.querySelector('#original')!;

            original.querySelector('button')!.addEventListener('pointerdown', () => {
                document.body.dataset.originalPressed = 'true';
            });

            element.addEventListener('click', () => {
                if (element.getAttribute('aria-expanded') === 'true') {
                    return;
                }

                const replacement = original.cloneNode(true) as HTMLElement;

                replacement.id = 'replacement';
                document.body.append(replacement);
                element.setAttribute('aria-controls', 'replacement');
                element.setAttribute('aria-expanded', 'true');
                replacement.querySelector('button')!.addEventListener('click', () => {
                    (element as HTMLInputElement).value = 'Oslo';
                });
            });

            element.focus();
            setTimeout(() => {
                original.remove();
                element.removeAttribute('aria-controls');
                element.setAttribute('aria-expanded', 'false');
            }, 1000);
        });

        await create(page.locator('tui-textfield')).selectOption('Oslo');
        await expect(input).toHaveValue('Oslo');
        await expect(page.locator('body')).not.toHaveAttribute(
            'data-original-pressed',
            'true',
        );
    });

    test(`${name} never reopens a closed portal after the option click fails`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield>
                <input ${attribute} aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const input = page.locator('tui-textfield input');

        await input.evaluate((element) => {
            const original = document.querySelector('#original')!;

            original.querySelector('button')!.addEventListener(
                'pointerover',
                () => {
                    original.remove();
                    element.removeAttribute('aria-controls');
                    element.setAttribute('aria-expanded', 'false');
                },
                {once: true},
            );

            element.addEventListener('click', () => {
                document.body.dataset.reopened = 'true';
                const replacement = original.cloneNode(true) as HTMLElement;

                replacement.id = 'reopened';
                document.body.append(replacement);
                element.setAttribute('aria-controls', 'reopened');
                element.setAttribute('aria-expanded', 'true');
                replacement.querySelector('button')!.addEventListener('click', () => {
                    (element as HTMLInputElement).value = 'Oslo';
                });
            });
        });

        await input.focus();
        await expect(
            create(page.locator('tui-textfield')).selectOption('Oslo'),
        ).rejects.toThrow();
        await expect(input).toHaveValue('');
        await expect(input).toHaveAttribute('aria-expanded', 'false');
        await expect(page.locator('body')).not.toHaveAttribute('data-reopened', 'true');
    });

    test(`${name} recovers from a replacement portal with a new owner ID`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield>
                <input ${attribute} aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original"><tui-data-list><button tuiOption>Oslo</button></tui-data-list></tui-dropdown>
        `);

        const input = page.locator('tui-textfield input');

        await input.evaluate((element) => {
            const original = document.querySelector('#original')!;

            original.querySelector('button')!.addEventListener(
                'pointerover',
                () => {
                    const replacement = original.cloneNode(true) as HTMLElement;

                    original.remove();
                    replacement.id = 'replacement';
                    document.body.append(replacement);
                    element.setAttribute('aria-controls', 'replacement');
                    replacement.querySelector('button')!.addEventListener('click', () => {
                        (element as HTMLInputElement).value = 'Oslo';
                    });
                },
                {once: true},
            );
        });

        await create(page.locator('tui-textfield')).selectOption('Oslo');
        await expect(input).toHaveValue('Oslo');
    });
}
