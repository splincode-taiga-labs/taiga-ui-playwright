import {expect, type Locator} from '@playwright/test';

const SELECT_ALL_SELECTOR = 'tui-opt-group[tuiMultiSelectGroup] > button[tuiOption][aria-checked]';
const OPTION_SELECTOR = `tui-data-list [tuiOption]:not(${SELECT_ALL_SELECTOR})`;
const DAY_SELECTOR = 'tui-calendar-sheet [automation-id="tui-calendar-sheet__cell"]:not(.t-cell_unavailable):not(.t-cell_disabled)';

function exactText(label: string): RegExp {
    return new RegExp('^\\s*' + label.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&') + '\\s*$');
}

async function ownedPortal(input: Locator): Promise<{readonly id: string; readonly portal: Locator}> {
    if ((await input.getAttribute('aria-expanded')) !== 'true') {
        await input.click();
    }
    const id = (await input.getAttribute('aria-controls'))?.trim();
    if (!id || id.trim().split(/\s+/).length !== 1) {
        throw new Error('Input has no unambiguous aria-controls relationship with its popup.');
    }
    const page = input.page();
    // The outgoing portal can retain the same id while Taiga UI animates the replacement.
    // Only interact with the new portal once its enter animation has completed.
    const portal = page.locator('tui-dropdown:visible:not(.tui-leave)')
        .and(page.locator('[id=' + JSON.stringify(id) + ']'));

    await expect(portal).toHaveCount(1);
    await expect(portal).toBeVisible();
    await expect(portal).not.toHaveClass(/(?:^|\s)tui-enter(?:\s|$)/);
    return {id, portal};
}

/** Recover only when the owning input points to a newly mounted portal. */
async function clickOwnedOption(input: Locator, selector: string, label: string): Promise<void> {
    for (let attempt = 0; attempt < 3; attempt++) {
        const {id, portal} = await ownedPortal(input);
        const option = portal.locator(selector)
            .filter({hasText: exactText(label)})
            .filter({visible: true});

        try {
            await expect(option).toHaveCount(1);
            await expect(option).toBeEnabled();
            await option.click({timeout: 3000});
            return;
        } catch (error) {
            const currentId = (await input.getAttribute('aria-controls'))?.trim();

            if (currentId === id || attempt === 2) {
                throw error;
            }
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
        await clickOwnedOption(this.input, OPTION_SELECTOR, label);
        await expect(this.chips.filter({hasText: exactText(label)})).toHaveCount(1);
    }

    /** The unlabeled group's select-all checkbox (Taiga UI 5.36+). */
    public async getSelectAllOption(): Promise<Locator> {
        const {portal} = await ownedPortal(this.input);
        const option = portal.locator(SELECT_ALL_SELECTOR).filter({visible: true});

        await expect(option, 'Expected exactly one select-all option in the owned dropdown').toHaveCount(1);
        await expect(option).toBeVisible();
        return option;
    }

    /** Select all options without clearing an already fully selected group. */
    public async selectAll(): Promise<void> {
        const option = await this.getSelectAllOption();

        if (await option.getAttribute('aria-checked') !== 'true') {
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

export const tuiMultiSelect = (host: Locator): TuiMultiSelectHarness => new TuiMultiSelectHarness(host);
export const tuiInputDateMulti = (host: Locator): TuiInputDateMultiHarness => new TuiInputDateMultiHarness(host);
export const tuiInputRange = (host: Locator): TuiInputRangeHarness => new TuiInputRangeHarness(host);
