import {expect, test} from '@playwright/test';

import {tuiInputDate, tuiInputDateMulti, TuiInputDateMultiHarness} from '../src/index.js';

test.describe.configure({retries: 0});

const day =
    '<tui-calendar-sheet><button automation-id="tui-calendar-sheet__cell">17</button></tui-calendar-sheet>';

for (const scenario of [
    {
        name: 'InputDate',
        attr: 'tuiInputDate',
        select: tuiInputDate,
        markup: '<tui-calendar>' + day + '</tui-calendar>',
    },
    {
        name: 'InputDateMulti',
        attr: 'tuiInputDateMulti',
        select: tuiInputDateMulti,
        markup: day,
    },
] as const) {
    test(`${scenario.name} does not reopen a dropdown whose ownership was cleared during a click`, async ({
        page,
    }) => {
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

            original.querySelector('button')!.addEventListener(
                'pointerover',
                () => {
                    original.remove();
                    input.removeAttribute('aria-controls');
                    input.setAttribute('aria-expanded', 'false');
                },
                {once: true},
            );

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
        const operation =
            'selectDay' in harness ? harness.selectDay(17) : harness.toggleDay(17);

        await expect(operation).rejects.toThrow(/locator\.click/);
        await expect(page.locator('#result')).toHaveText('untouched');
        await expect(field.locator('input')).toHaveAttribute('aria-expanded', 'false');
        await expect(page.locator('#reopened')).toHaveCount(0);
    });
}

test('InputDateMulti never reopens a replacement that closes after its ownership was observed', async ({
    page,
}) => {
    await page.setContent(`
        <tui-textfield>
            <input tuiInputDateMulti aria-expanded="true" aria-controls="original">
        </tui-textfield>
        <tui-dropdown id="original">${day}</tui-dropdown>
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
            },
            {once: true},
        );

        element.addEventListener('click', () => {
            element.dataset.reopened = 'true';
        });
    });

    const read = input.getAttribute.bind(input);

    // Input ownership changes between two Playwright calls. Observe a real
    // attribute first, then close the replacement before returning its value.
    input.getAttribute = async (name, options) => {
        const value = await read(name, options);

        if (
            name === 'aria-expanded' &&
            value === 'true' &&
            (await read('aria-controls')) === 'replacement'
        ) {
            await input.evaluate((element) => {
                document.querySelector('#replacement')!.remove();
                element.setAttribute('aria-expanded', 'false');
                element.removeAttribute('aria-controls');
            });
        }

        return value;
    };

    class FixtureHarness extends TuiInputDateMultiHarness {
        public override get input() {
            return input;
        }
    }

    await expect(
        new FixtureHarness(page.locator('tui-textfield')).toggleDay(17),
    ).rejects.toThrow();
    await expect(input).not.toHaveAttribute('data-reopened', 'true');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
});

for (const reassigned of [true, false]) {
    test(`InputDateMulti rejects a visible stale dropdown after ownership is ${reassigned ? 'reassigned' : 'cleared'} while waiting`, async ({
        page,
    }) => {
        await page.setContent(`
            <tui-textfield>
                <input tuiInputDateMulti aria-expanded="true" aria-controls="original">
            </tui-textfield>
            <tui-dropdown id="original" class="tui-enter">${day}</tui-dropdown>
            <output id="result">untouched</output>
        `);

        const input = page.locator('tui-textfield input');

        await page.locator('#original button').evaluate((button) => {
            button.addEventListener('click', () => {
                document.querySelector('#result')!.textContent = 'stale click';
            });
        });

        const read = input.getAttribute.bind(input);
        let changed = false;

        input.getAttribute = async (name, options) => {
            const value = await read(name, options);

            if (name === 'aria-controls' && value === 'original' && !changed) {
                changed = true;
                await input.evaluate((element, replace) => {
                    const original = document.querySelector('#original')!;

                    if (replace) {
                        const replacement = original.cloneNode(true) as HTMLElement;
                        replacement.id = 'replacement';
                        replacement.classList.remove('tui-enter');
                        document.body.append(replacement);
                        element.setAttribute('aria-controls', 'replacement');
                    } else {
                        element.removeAttribute('aria-controls');
                        element.setAttribute('aria-expanded', 'false');
                    }

                    original.classList.remove('tui-enter');
                }, reassigned);
            }

            return value;
        };

        class FixtureHarness extends TuiInputDateMultiHarness {
            public override get input() {
                return input;
            }
        }

        const operation = new FixtureHarness(page.locator('tui-textfield')).toggleDay(17);

        await expect.soft(operation).rejects.toThrow(/ownership changed while waiting/);
        await expect(page.locator('#result')).toHaveText('untouched');
        await expect(page.locator('#original')).toBeVisible();
    });
}

test('InputDateMulti rejects a closed portal that retains its owner ID while waiting', async ({
    page,
}) => {
    await page.setContent(`
        <tui-textfield>
            <input tuiInputDateMulti aria-expanded="true" aria-controls="original">
        </tui-textfield>
        <tui-dropdown id="original" class="tui-enter">${day}</tui-dropdown>
        <output id="result">untouched</output>
    `);

    const input = page.locator('tui-textfield input');

    await input.evaluate((element) => {
        document.querySelector('#original button')!.addEventListener('click', () => {
            document.querySelector('#result')!.textContent = 'stale click';
        });
        element.addEventListener('click', () => {
            element.setAttribute('data-reopened', 'true');
        });
    });

    const read = input.getAttribute.bind(input);
    let changed = false;

    input.getAttribute = async (name, options) => {
        const value = await read(name, options);

        if (name === 'aria-controls' && !changed) {
            changed = true;
            await input.evaluate((element) => {
                element.setAttribute('aria-expanded', 'false');
                document.querySelector('#original')!.classList.remove('tui-enter');
            });
        }

        return value;
    };

    class FixtureHarness extends TuiInputDateMultiHarness {
        public override get input() {
            return input;
        }
    }

    const operation = new FixtureHarness(page.locator('tui-textfield')).toggleDay(17);

    await expect.soft(operation).rejects.toThrow(/closed while waiting/);
    await expect(page.locator('#result')).toHaveText('untouched');
    await expect(input).not.toHaveAttribute('data-reopened', 'true');
});

test('InputDateMulti does not click a stale portal after opening', async ({page}) => {
    await page.setContent(`
        <tui-textfield>
            <input tuiInputDateMulti aria-expanded="true" aria-controls="original">
        </tui-textfield>
        <tui-dropdown id="original">${day}</tui-dropdown>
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

        // Close after openOwnedDropdown has observed the expanded input.
        if (name === 'aria-expanded' && ++reads === 2) {
            await input.evaluate((element) => {
                element.removeAttribute('aria-controls');
                element.setAttribute('aria-expanded', 'false');
            });
        }

        return value;
    };

    class FixtureHarness extends TuiInputDateMultiHarness {
        public override get input() {
            return input;
        }
    }

    await expect
        .soft(new FixtureHarness(page.locator('tui-textfield')).toggleDay(17))
        .rejects.toThrow(/ownership changed/);
    await expect(page.locator('#result')).toHaveText('untouched');
    await expect(page.locator('#original')).toBeVisible();
});
