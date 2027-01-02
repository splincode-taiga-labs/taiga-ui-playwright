import {expect, test} from '@playwright/test';
import {
    tuiConfirm,
    tuiToast,
    tuiForm,
    tuiItemGroup,
    tuiShrinkWrap,
} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/');
    await expect(page.getByTestId('portal-layout')).toBeVisible();
});

test('Confirm rejects and accepts through its real Taiga UI dialog', async ({page}) => {
    const confirm = tuiConfirm(page.locator('tui-dialog'));
    await page.getByRole('button', {name: 'Request confirmation'}).click();
    await confirm.expectContent('Are you sure?');
    await confirm.decide(false);
    await expect(page.getByTestId('confirm-result')).toHaveText('no');

    await page.getByRole('button', {name: 'Request confirmation'}).click();
    await confirm.expectContent('Are you sure?');
    await confirm.decide(true);
    await expect(page.getByTestId('confirm-result')).toHaveText('yes');
});

test('Confirm uses its own dialog when another visible dialog has the same action', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Request confirmation'}).click();
    const confirm = tuiConfirm(
        page.locator('tui-dialog').filter({hasText: 'Are you sure?'}),
    );

    await page.evaluate(() => {
        const unrelated = document.createElement('tui-dialog');
        unrelated.setAttribute('data-testid', 'unrelated-confirm-dialog');
        unrelated.style.cssText =
            'position:fixed;right:0;bottom:0;z-index:0;display:block';
        unrelated.innerHTML =
            '<div class="t-content">Unrelated confirmation</div><button type="button">Proceed</button>';
        unrelated.querySelector('button')?.addEventListener('click', () => {
            unrelated.setAttribute('data-selected', 'true');
        });
        document.body.append(unrelated);
    });

    const unrelated = page.getByTestId('unrelated-confirm-dialog');
    await expect(unrelated).toBeVisible();

    await confirm.expectContent('Are you sure?');
    await confirm.decide(true);

    await expect(page.getByTestId('confirm-result')).toHaveText('yes');
    await expect(unrelated).toBeVisible();
    await expect(unrelated).not.toHaveAttribute('data-selected', 'true');
});

test('Confirm resolves immediately when there are no unsaved changes', async ({page}) => {
    await page.getByRole('button', {name: 'Confirm pristine'}).click();
    await expect(page.getByTestId('confirm-result')).toHaveText('yes');
    await expect(page.locator('tui-dialog:visible')).toHaveCount(0);
});

test('Toast opens with an appearance and closes through its real button', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Show toast'}).click();
    const toast = tuiToast(page.locator('tui-toast'));
    await toast.expectState('Changes saved', 'positive');
    await expect(page.getByTestId('toast-result')).toHaveText('open');
    await toast.close();
    await expect(page.getByTestId('toast-result')).toHaveText('closed');
});

test('Form updates host size, preserves injected child defaults, and submits', async ({
    page,
}) => {
    const form = tuiForm(page.getByTestId('form-widget'));
    await form.expectSize('l');
    await form.expectInheritedButtonSize('l');
    await form.submit();
    await expect(page.getByTestId('form-result')).toHaveText('1');
    await page.getByRole('button', {name: 'Compact form'}).click();
    await form.expectSize('s');
    // Size is injected at creation time, not reactively propagated to existing children.
    await form.expectInheritedButtonSize('l');
    await form.submit();
    await expect(page.getByTestId('form-result')).toHaveText('2');
});

test('ItemGroup scrolls a horizontal list to the clicked last item', async ({page}) => {
    const group = tuiItemGroup(page.getByTestId('item-group-widget'));
    await group.expectOrientation(true);
    await group.clickLastAndExpectScroll();
    await expect(page.getByTestId('item-group-result')).toHaveText('true');
    await page.getByRole('button', {name: 'Vertical item group'}).click();
    await group.expectOrientation(false);
});

test('ShrinkWrap updates computed maximum width from its Angular input', async ({
    page,
}) => {
    const shrink = tuiShrinkWrap(page.getByTestId('shrink-wrap-widget'));
    await shrink.expectMaxInlineSize(180);
    await page.getByRole('button', {name: 'Narrow shrink wrap'}).click();
    await shrink.expectMaxInlineSize(100);
});

test('ItemGroup scrolls a horizontal RTL list to the clicked last item', async ({
    page,
}) => {
    const host = page.getByTestId('item-group-widget');
    await host.evaluate((element) => element.setAttribute('dir', 'rtl'));
    const group = tuiItemGroup(host);
    await group.clickLastAndExpectScroll();
    await expect(page.getByTestId('item-group-result')).toHaveText('true');
    expect(await host.evaluate((element) => element.scrollLeft)).toBeLessThan(0);
});

for (const disabled of ['native', 'aria'] as const) {
    test(`ItemGroup rejects a ${disabled}-disabled last item before changing scroll`, async ({
        page,
    }) => {
        const host = page.getByTestId('item-group-widget');
        const group = tuiItemGroup(host);
        await host.evaluate((element) =>
            element.scrollTo({left: element.scrollWidth, behavior: 'instant'}),
        );
        const before = await host.evaluate((element) => element.scrollLeft);
        expect(before).toBeGreaterThan(0);
        await host.locator('button:last-child').evaluate((element, mode) => {
            if (mode === 'native') {
                (element as HTMLButtonElement).disabled = true;
            } else {
                element.setAttribute('aria-disabled', 'true');
            }
        }, disabled);
        await expect(group.clickLastAndExpectScroll()).rejects.toThrow(
            'ItemGroup final button is disabled',
        );
        expect(await host.evaluate((element) => element.scrollLeft)).toBe(before);
        await expect(page.getByTestId('item-group-result')).toHaveText('false');
    });
}

test('Toast close must not activate a custom icon action when no close button exists', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Show action toast'}).click();
    const host = page.locator('tui-toast').filter({hasText: 'Custom toast'});
    await expect(host).toBeVisible();
    const toast = tuiToast(host);
    await expect(toast.close()).rejects.toThrow();
    await expect(page.getByTestId('toast-action-result')).toHaveText('false');
    await expect(host).toBeVisible();
    await host.getByRole('button', {name: 'Inspect details'}).click();
    await expect(page.getByTestId('toast-action-result')).toHaveText('true');
});

test('Toast closes with a custom icon action and a native close button', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Show closable action toast'}).click();
    const host = page.locator('tui-toast').filter({hasText: 'Custom toast'});
    await expect(host.getByRole('button', {name: 'Inspect details'})).toBeVisible();
    await tuiToast(host).close();
    await expect(host).toBeHidden();
    await expect(page.getByTestId('toast-action-result')).toHaveText('false');
});

test('Confirm rejects hidden confirmation content', async ({page}) => {
    await page.getByRole('button', {name: 'Request confirmation'}).click();
    const host = page.locator('tui-dialog');
    const confirm = tuiConfirm(host);
    await confirm.expectContent('Are you sure?');
    const content = host.locator('.t-content');
    await content.evaluate((element) => {
        (element as HTMLElement).style.display = 'none';
    });
    await expect(content).toBeHidden();
    await expect(confirm.expectContent('Are you sure?')).rejects.toThrow();
});
