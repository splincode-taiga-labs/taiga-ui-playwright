import {expect, type Locator} from '@playwright/test';

import {exactText, normalizeLabel} from './locator-text';
import {
    getReplacementDropdown,
    openOwnedDropdown,
    type OwnedDropdown,
} from './owned-dropdown';

const GROUP_SELECTOR = 'tui-opt-group[tuiMultiSelectGroup]';
const SELECT_ALL_SELECTOR = `${GROUP_SELECTOR} > button[tuiOption][aria-checked]`;
const ITEM_SELECTOR = `[tuiOption]:not(.t-empty, ${SELECT_ALL_SELECTOR})`;
const OPTION_SELECTOR = `tui-data-list ${ITEM_SELECTOR}`;
const DAY_SELECTOR =
    'tui-calendar-sheet [automation-id="tui-calendar-sheet__cell"]:not(.t-cell_unavailable):not(.t-cell_disabled)';

function ownedPortal(input: Locator) {
    return openOwnedDropdown(
        input,
        'Input has no unambiguous aria-controls relationship with its popup.',
    );
}

async function assertOwnedAfterScroll(
    input: Locator,
    option: Locator,
    id: string,
    message: string,
): Promise<void> {
    await option.scrollIntoViewIfNeeded({timeout: 3000});
    // Scroll handlers can close or reassign an outgoing portal before the click.
    const {currentId, expanded} = await input.evaluate(async (node) => {
        await new Promise<void>((resolve) =>
            node.ownerDocument.defaultView!.requestAnimationFrame(() => resolve()),
        );

        return {
            currentId: node.getAttribute('aria-controls')?.trim(),
            expanded: node.getAttribute('aria-expanded'),
        };
    });

    if (currentId !== id || expanded === 'false') {
        throw new Error(message);
    }
}

/** Recover only when the owning input points to a newly mounted portal. */
async function clickOwnedOption(
    input: Locator,
    selector: string,
    label: string,
    alreadyApplied?: () => Promise<boolean>,
): Promise<void> {
    let owned: OwnedDropdown | undefined;

    for (let attempt = 0; attempt < 3; attempt++) {
        if (await alreadyApplied?.()) {
            return;
        }

        const {id, portal} = owned ?? (await ownedPortal(input));
        const option = portal
            .locator(selector)
            .filter({hasText: exactText(label)})
            .filter({visible: true});

        try {
            await expect(option).toHaveCount(1);
            await expect(option).toBeEnabled();

            await assertOwnedAfterScroll(
                input,
                option,
                id,
                'Dropdown ownership changed while waiting for an option.',
            );

            await option.click({timeout: 3000});
            return;
        } catch (error) {
            const replacement =
                attempt === 2 ? null : await getReplacementDropdown(input, id);

            if (!replacement) {
                throw error;
            }

            owned = replacement;
        }
    }
}

export class TuiMultiSelectHarness {
    public constructor(public readonly host: Locator) {}

    public get input(): Locator {
        return this.host.locator('input[tuiInputChip]');
    }

    public get chips(): Locator {
        return this.host.locator('tui-textfield-item');
    }

    public async selectOption(label: string): Promise<void> {
        await this.setOptionSelected(label, true);
    }

    /** Select options in order, waiting for each selection to reach the field. */
    public async selectOptions(labels: readonly string[]): Promise<void> {
        for (const label of labels) {
            await this.selectOption(label);
        }
    }

    public async deselectOption(label: string): Promise<void> {
        await this.setOptionSelected(label, false);
    }

    /** Deselect the current selections using the options in this field's dropdown. */
    public async clear(): Promise<void> {
        for (const label of await this.selectedLabels()) {
            await this.deselectOption(label.trim());
        }
    }

    /** Select the enabled options in an exact, uniquely named group (Taiga UI 5.36+). */
    public async selectGroup(label: string): Promise<void> {
        const {id, portal} = await ownedPortal(this.input);
        const header = '.t-label:text-is(' + JSON.stringify(label) + ')';
        const group = portal
            .locator(GROUP_SELECTOR)
            .filter({has: this.host.page().locator(header)});
        const options = group.locator(ITEM_SELECTOR).filter({visible: true});

        await expect(
            group,
            `Expected exactly one MultiSelect group named "${label}"`,
        ).toHaveCount(1);
        await expect(options.first()).toBeVisible();

        const names = (await options.allInnerTexts()).map(normalizeLabel);

        if (new Set(names).size !== names.length) {
            throw new Error(
                `MultiSelect group "${label}" contains duplicate option labels. Use scoped Locators.`,
            );
        }

        for (const name of names) {
            const option = options.filter({hasText: exactText(name)});
            await expect(option).toHaveCount(1);

            if (
                (await option.isEnabled()) &&
                (await option.getAttribute('aria-selected')) !== 'true'
            ) {
                await assertOwnedAfterScroll(
                    this.input,
                    option,
                    id,
                    'MultiSelect group ownership changed during selection.',
                );

                await option.click();
                await expect(option).toHaveAttribute('aria-selected', 'true');
            }
        }
    }

    private async setOptionSelected(label: string, selected: boolean): Promise<void> {
        const chip = this.chips.filter({hasText: exactText(label)});
        const count = selected ? 1 : 0;

        await clickOwnedOption(
            this.input,
            OPTION_SELECTOR,
            label,
            async () => (await chip.count()) === count,
        );
        await expect(chip).toHaveCount(count);
    }

    /** The unlabeled group's select-all checkbox (Taiga UI 5.36+). */
    public async getSelectAllOption(): Promise<Locator> {
        return (await this.getOwnedSelectAllOption()).option;
    }

    private async getOwnedSelectAllOption(): Promise<{id: string; option: Locator}> {
        const {id, portal} = await ownedPortal(this.input);
        const option = portal.locator(SELECT_ALL_SELECTOR).filter({visible: true});

        await expect(
            option,
            'Expected exactly one select-all option in the owned dropdown',
        ).toHaveCount(1);
        await expect(option).toBeVisible();
        return {id, option};
    }

    /** Select all options without clearing an already fully selected group. */
    public async selectAll(): Promise<void> {
        const {id, option} = await this.getOwnedSelectAllOption();

        if ((await option.getAttribute('aria-checked')) !== 'true') {
            await assertOwnedAfterScroll(
                this.input,
                option,
                id,
                'MultiSelect select-all ownership changed before clicking.',
            );

            await option.click();
        }
    }

    public async selectedLabels(): Promise<string[]> {
        return this.chips.allInnerTexts();
    }
}

export class TuiInputDateMultiHarness {
    public constructor(public readonly host: Locator) {}

    public get input(): Locator {
        return this.host.locator('input[tuiInputDateMulti]');
    }

    public get chips(): Locator {
        return this.host.locator('tui-textfield-item');
    }

    public async toggleDay(day: number): Promise<void> {
        if (!Number.isInteger(day) || day < 1 || day > 31) {
            throw new RangeError('DateMulti day must be an integer from 1 through 31.');
        }
        await clickOwnedOption(this.input, DAY_SELECTOR, String(day));
    }
}

export class TuiInputRangeHarness {
    public constructor(public readonly host: Locator) {}

    public get start(): Locator {
        return this.host.locator('input[tuiInputNumber]').first();
    }

    public get end(): Locator {
        return this.host.locator('input[tuiInputNumber]').last();
    }

    public get range(): Locator {
        return this.host.locator('tui-range');
    }

    public async setStart(value: number): Promise<void> {
        if (!Number.isFinite(value)) {
            throw new RangeError('Start must be a finite number.');
        }
        await expect(this.start).toBeEnabled();
        await this.start.fill(String(value));
        await this.start.press('Tab');
        await expect(this.start).toHaveValue(String(value));
    }

    public async setEnd(value: number): Promise<void> {
        if (!Number.isFinite(value)) {
            throw new RangeError('End must be a finite number.');
        }
        await expect(this.end).toBeEnabled();
        await this.end.fill(String(value));
        await this.end.press('Tab');
        await expect(this.end).toHaveValue(String(value));
    }
}

export const tuiMultiSelect = (host: Locator): TuiMultiSelectHarness =>
    new TuiMultiSelectHarness(host);
export const tuiInputDateMulti = (host: Locator): TuiInputDateMultiHarness =>
    new TuiInputDateMultiHarness(host);
export const tuiInputRange = (host: Locator): TuiInputRangeHarness =>
    new TuiInputRangeHarness(host);
