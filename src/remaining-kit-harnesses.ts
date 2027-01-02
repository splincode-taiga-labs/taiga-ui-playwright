import {expect, type Locator} from '@playwright/test';

export class TuiFilesHarness {
    public constructor(public readonly host: Locator) {}
    public async expand(): Promise<void> {
        const panel = this.host.locator('tui-expand');

        // The expand button can become a collapse action after the first click.
        if (await panel.evaluate((node) => node.classList.contains('_expanded'))) {
            return;
        }

        await this.host.locator('.t-bottom button').click();
        await expect(panel).toHaveClass(/(?:^|\s)_expanded(?:\s|$)/);
    }
    public async expectFile(name: string): Promise<void> {
        await expect(
            this.host.getByText(name, {exact: true}).filter({visible: true}).first(),
        ).toBeVisible();
    }
}

export class TuiTreeHarness {
    public constructor(public readonly host: Locator) {}
    public async expectNode(text: string): Promise<void> {
        await expect(this.host).toHaveRole('tree');
        await expect(
            this.host
                .locator('tui-tree-item')
                .getByText(text, {exact: true})
                .filter({visible: true})
                .first(),
        ).toBeVisible();
    }
}

export class TuiInternationalPhoneHarness {
    public constructor(public readonly host: Locator) {}
    public get input(): Locator {
        return this.host.locator(
            'input[tuiInputPhoneInternational], tui-textfield input[tuiTextfield]',
        );
    }
    public async fill(value: string): Promise<void> {
        const digits = value.replace(/\D/g, '');

        if (!digits) {
            throw new Error('Expected at least one phone digit');
        }

        await this.input.fill(value);
        await expect
            .poll(async () => {
                const actual = (await this.input.inputValue()).replace(/\D/g, '');

                return value.trimStart().startsWith('+')
                    ? actual === digits
                    : actual.endsWith(digits);
            })
            .toBe(true);
    }
}

export class TuiNotificationMiddleHarness {
    public constructor(public readonly host: Locator) {}
    public async expectOpen(message: string): Promise<void> {
        await expect(this.host).toBeVisible();
        await expect(this.host).toContainText(message);
        await expect(this.host.locator('tui-loader')).toBeVisible();
    }
    public async dismiss(): Promise<void> {
        await expect(this.host).toBeVisible();
        await this.host.page().keyboard.press('Escape');
        await expect(this.host).toBeHidden();
    }
}

export class TuiPreviewHarness {
    public constructor(public readonly host: Locator) {}
    public get viewport(): Locator {
        return this.host.locator('.t-wrapper');
    }
    public async rotate(): Promise<void> {
        const initial = await this.viewport.evaluate(
            (node) => getComputedStyle(node).transform,
        );
        await this.host.locator('button.t-rotate-button').click();
        await expect
            .poll(() =>
                this.viewport.evaluate((node) => getComputedStyle(node).transform),
            )
            .not.toBe(initial);
    }
}

export class TuiPushHarness {
    public constructor(public readonly host: Locator) {}
    public async expectHeading(text: string): Promise<void> {
        const heading = this.host.locator('.t-heading');
        await expect(heading).toBeVisible();
        await expect(heading).toHaveText(text);
    }
    public async close(): Promise<void> {
        await this.host.locator('.t-close').click();
        await expect(this.host).toHaveCount(0);
    }
}
export const tuiFiles = (host: Locator): TuiFilesHarness => new TuiFilesHarness(host);
export const tuiTree = (host: Locator): TuiTreeHarness => new TuiTreeHarness(host);
export const tuiInternationalPhone = (host: Locator): TuiInternationalPhoneHarness =>
    new TuiInternationalPhoneHarness(host);
export const tuiNotificationMiddle = (host: Locator): TuiNotificationMiddleHarness =>
    new TuiNotificationMiddleHarness(host);
export const tuiPreview = (host: Locator): TuiPreviewHarness =>
    new TuiPreviewHarness(host);
export const tuiPush = (host: Locator): TuiPushHarness => new TuiPushHarness(host);
