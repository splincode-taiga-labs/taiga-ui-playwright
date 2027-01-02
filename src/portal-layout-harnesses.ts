import {expect, type Locator} from '@playwright/test';

export class TuiConfirmHarness {
    public constructor(public readonly host: Locator) {}

    public get dialog(): Locator {
        return this.host;
    }

    public async decide(
        accept: boolean,
        label = accept ? 'Proceed' : 'Cancel',
    ): Promise<void> {
        await expect(this.dialog).toBeVisible();
        const button = this.dialog.getByRole('button', {name: label, exact: true});
        await expect(button).toBeEnabled();
        await button.click();
        await expect(this.dialog).toBeHidden();
    }

    public async expectContent(content: string): Promise<void> {
        const body = this.dialog.locator('.t-content');
        await expect(body).toBeVisible();
        await expect(body).toContainText(content);
    }
}

export class TuiToastHarness {
    public constructor(public readonly host: Locator) {}

    public get closeButton(): Locator {
        // v4 uses a plain icon button labeled Close; v5 has a dedicated close directive.
        return this.host
            .locator('button[tuiButtonX]')
            .or(
                this.host
                    .locator('button[tuiIconButton][tuiIconButtonV^="4."]')
                    .and(this.host.getByRole('button', {name: 'Close', exact: true})),
            );
    }

    public async expectState(message: string, appearance: string): Promise<void> {
        await expect(this.host).toBeVisible();
        await expect(this.host).toHaveAttribute('role', 'status');
        await expect(this.host).toHaveAttribute('data-appearance', appearance);
        await expect(this.host).toContainText(message);
    }

    public async close(): Promise<void> {
        await expect(this.closeButton).toBeEnabled();
        await this.closeButton.click();
        await expect(this.host).toBeHidden();
    }
}

export class TuiFormHarness {
    public constructor(public readonly host: Locator) {}

    public get submitButton(): Locator {
        return this.host.getByRole('button', {name: 'Save form', exact: true});
    }

    public async expectSize(size: string): Promise<void> {
        await expect(this.host).toHaveAttribute('tuiForm', '');
        await expect(this.host).toHaveAttribute('data-size', size);
    }

    /** Form child options are injected on creation; they do not change with later inputs. */
    public async expectInheritedButtonSize(size: string): Promise<void> {
        await expect(this.submitButton).toHaveAttribute('data-size', size);
    }

    public async submit(): Promise<void> {
        await expect(this.submitButton).toBeEnabled();
        await this.submitButton.click();
    }
}

export class TuiItemGroupHarness {
    public constructor(public readonly host: Locator) {}

    public async expectOrientation(horizontal: boolean): Promise<void> {
        await expect(this.host).toBeVisible();
        await expect(this.host).toHaveAttribute('tuiItemGroup', '');
        if (horizontal) {
            await expect(this.host).toHaveClass(/(?:^|\s)_horizontal(?:\s|$)/);
        } else {
            await expect(this.host).not.toHaveClass(/(?:^|\s)_horizontal(?:\s|$)/);
        }
    }

    public async clickLastAndExpectScroll(): Promise<void> {
        await this.expectOrientation(true);
        await this.host.evaluate((element) => {
            const item = element.querySelector('button:last-child');
            if (!(item instanceof HTMLButtonElement)) {
                throw new Error('ItemGroup has no final button');
            }
            if (item.matches(':disabled') || item.closest('[aria-disabled="true" i]')) {
                throw new Error('ItemGroup final button is disabled');
            }
            element.scrollLeft = 0;
            item.click();
        });
        await expect
            .poll(() => this.host.evaluate((element) => Math.abs(element.scrollLeft)))
            .toBeGreaterThan(0);
    }
}

export class TuiShrinkWrapHarness {
    public constructor(public readonly host: Locator) {}

    public async expectMaxInlineSize(pixels: number): Promise<void> {
        if (!Number.isFinite(pixels) || pixels < 0) {
            throw new RangeError('Expected a nonnegative finite width');
        }
        await expect(this.host).toHaveAttribute('tuiShrinkWrap', '');
        await expect
            .poll(() =>
                this.host.evaluate((element) =>
                    Number.parseFloat(getComputedStyle(element).maxInlineSize),
                ),
            )
            .toBe(pixels);
    }
}

export const tuiConfirm = (host: Locator): TuiConfirmHarness =>
    new TuiConfirmHarness(host);
export const tuiToast = (host: Locator): TuiToastHarness => new TuiToastHarness(host);
export const tuiForm = (host: Locator): TuiFormHarness => new TuiFormHarness(host);
export const tuiItemGroup = (host: Locator): TuiItemGroupHarness =>
    new TuiItemGroupHarness(host);
export const tuiShrinkWrap = (host: Locator): TuiShrinkWrapHarness =>
    new TuiShrinkWrapHarness(host);
