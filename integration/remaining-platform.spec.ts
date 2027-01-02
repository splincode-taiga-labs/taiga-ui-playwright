import {expect, test} from '@playwright/test';
import {
    tuiFullscreen,
    tuiDialog,
    tuiRoot,
    tuiRoutableDialog,
    tuiDynamicHeader,
    tuiNavigation,
    tuiPdfViewer,
} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/?fixture=remaining-platform');
    await expect(page.getByTestId('remaining-platform')).toBeVisible();
});

test('Fullscreen hosts an independent nested Taiga root', async ({page}) => {
    const fullscreen = tuiFullscreen(page.getByTestId('fullscreen-widget'));
    await fullscreen.expectRoot();
    await expect(
        fullscreen.host.getByText('Fullscreen dashboard', {exact: true}),
    ).toBeVisible();
});

test('Root does not count the nested fullscreen popup system as its own', async ({
    page,
}) => {
    const outer = page.locator('tui-root').first();
    const inner = page.getByTestId('fullscreen-widget').locator('tui-root');
    await tuiRoot(outer).expectBootstrapped();
    await inner.getByRole('button', {name: 'Enter fullscreen'}).click();
    await expect
        .poll(() => page.evaluate(() => document.fullscreenElement?.tagName))
        .toBe('TUI-ROOT');
    await expect(outer.locator(':scope > tui-popups')).toHaveCount(0);
    await tuiRoot(inner).expectBootstrapped();
    await expect(tuiRoot(outer).expectBootstrapped()).rejects.toThrow();
    await inner.getByRole('button', {name: 'Exit fullscreen'}).click();
    await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull();
    await tuiRoot(outer).expectBootstrapped();
});

test('Fullscreen rejects a host without a nested Taiga root', async ({page}) => {
    const host = page.getByRole('button', {name: 'Open routable dialog'});
    await expect(tuiFullscreen(host).expectRoot()).rejects.toThrow();
});

test('RoutableDialog opens from an Angular Router route', async ({page}) => {
    await page.getByRole('button', {name: 'Open routable dialog'}).click();
    const dialog = tuiRoutableDialog(page.locator('tui-dialog'));
    await dialog.expectRouted('Routed dialog fixture');
    await dialog.close();
});

test('RoutableDialog does not dismiss an unrelated dialog when its host is absent', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Open PDF viewer'}).click();
    const pdf = page.getByTestId('pdf-viewer-widget');
    await expect(pdf).toBeVisible();

    const routed = tuiRoutableDialog(
        page
            .locator('tui-dialog')
            .filter({has: page.getByTestId('routable-dialog-content')}),
    );

    await expect(routed.close()).rejects.toThrow();
    await expect(pdf).toBeVisible();
});

test('DynamicHeader projects content inside its scroll container', async ({page}) => {
    await tuiDynamicHeader(page.getByTestId('dynamic-header-widget')).expectTitle(
        'Dynamic header content',
    );
    const container = page.getByTestId('dynamic-header-container');
    const scrollTo = (top: number): Promise<void> =>
        container.evaluate(
            (element, next) =>
                new Promise<void>((resolve) => {
                    element.addEventListener('scroll', () => resolve(), {once: true});
                    (element as HTMLElement).scrollTop = next;
                }),
            top,
        );

    await scrollTo(20);
    await scrollTo(70);
    const header = tuiDynamicHeader(page.getByTestId('dynamic-header-widget'));
    await header.expectDirection('-1');
    await scrollTo(20);
    await header.expectDirection('1');
});

test('Navigation aside updates expanded presentation on input changes', async ({
    page,
}) => {
    const nav = tuiNavigation(page.getByTestId('navigation-widget'));
    await nav.expectExpanded(false);
    await page.getByRole('button', {name: 'Expand aside navigation'}).click();
    await nav.expectExpanded(true);
    await expect(nav.host.getByRole('link', {name: 'Navigation home'})).toBeVisible();
});

test('PdfViewer renders a fullscreen dialog with projected title and actions', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Open PDF viewer'}).click();
    const pdf = tuiPdfViewer(page.getByTestId('pdf-viewer-widget'));
    await pdf.expectPdf('Sample.pdf');
    await page.getByRole('button', {name: 'Close PDF viewer'}).click();
    await expect(pdf.host).toBeHidden();
});

test('Dialog close never clicks a projected X button in a locked dialog', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Open locked content dialog'}).click();
    const dialog = tuiDialog(page.locator('tui-dialog'));
    await expect(dialog.button('Remove preview')).toBeVisible();
    await expect(dialog.close()).rejects.toThrow(/closable: false/);
    await expect(page.getByTestId('content-dialog-actions')).toHaveText('0');
    await expect(dialog.host).toBeVisible();
});

test('Dialog close chooses its own button when a projected X button is also present', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Open closable content dialog'}).click();
    const dialog = tuiDialog(page.locator('tui-dialog'));
    await expect(dialog.button('Remove preview')).toBeVisible();
    await dialog.close();
    await expect(page.getByTestId('content-dialog-total')).toHaveText('0');
});
