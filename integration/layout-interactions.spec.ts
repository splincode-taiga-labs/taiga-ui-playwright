import {expect, test} from '@playwright/test';
import {tuiCell, tuiLabel, tuiTitle, tuiItemsWithMore, tuiTiles} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/');
    await expect(page.getByTestId('layout-interactions')).toBeVisible();
});

test('Cell reflects dynamic Taiga size and height inputs', async ({page}) => {
    const cell = tuiCell(page.getByTestId('cell-widget'));
    await cell.expectLayout('l', 'normal');
    await page.getByRole('button', {name: 'Compact cell'}).click();
    await cell.expectLayout('s', 'compact');
});

test('Label focuses its associated native and Taiga textfield inputs', async ({page}) => {
    const label = tuiLabel(page.getByTestId('plain-label'));
    await label.expectOrientation('horizontal');
    await label.focusInput();
    await page.getByLabel('Contact name').fill('Ada');
    await expect(page.getByLabel('Contact name')).toHaveValue('Ada');

    const floating = tuiLabel(page.getByTestId('floating-label'));
    await floating.expectOrientation('horizontal');
    const associatedInput = await floating.expectAssociatedInput();
    await expect(associatedInput).toHaveAttribute('tuiInput', '');
    await expect(associatedInput).toBeVisible();
});

test('Label rejects a visible target that is not a native labelable control', async ({
    page,
}) => {
    const label = tuiLabel(page.getByTestId('invalid-label'));
    await expect(page.locator('#not-a-control')).toBeVisible();
    expect(
        await label.host.evaluate((node) => (node as HTMLLabelElement).control),
    ).toBeNull();
    await expect(label.expectAssociatedInput()).rejects.toThrow();
});

test('Label resolves the native nested control without a for attribute', async ({
    page,
}) => {
    const label = tuiLabel(page.getByTestId('implicit-label'));
    await expect(label.host).not.toHaveAttribute('for');
    const associated = await label.expectAssociatedInput();
    await expect(associated).toHaveAttribute('aria-label', 'Implicit contact');
    await label.focusInput();
    await expect(associated).toBeFocused();
});

test('Label resolves the control in its own iframe instead of the parent page', async ({
    page,
}) => {
    await page.evaluate(() => {
        const iframe = document.createElement('iframe');
        iframe.title = 'Embedded fixture';
        iframe.src = location.href;
        document.body.prepend(iframe);
    });

    const frame = page.frameLocator('iframe[title="Embedded fixture"]');
    const label = tuiLabel(frame.getByTestId('plain-label'));
    await expect(label.host).toBeVisible();
    const associated = await label.expectAssociatedInput();
    await associated.fill('Embedded');
    await expect(frame.getByLabel('Contact name')).toHaveValue('Embedded');
    await expect(page.getByLabel('Contact name')).toHaveValue('');
});

test('Label ignores a duplicate ID in an unrelated shadow tree', async ({page}) => {
    const label = tuiLabel(page.getByTestId('plain-label'));

    await page.evaluate(() => {
        const shadowHost = document.createElement('div');

        shadowHost.attachShadow({mode: 'open'}).innerHTML =
            '<input id="contact-name" aria-label="Unrelated contact">';
        document.body.prepend(shadowHost);
    });

    expect(
        await label.host.evaluate((node) =>
            (node as HTMLLabelElement).control?.getAttribute('aria-label'),
        ),
    ).toBe('Contact name');
    const associated = await label.expectAssociatedInput();

    await associated.fill('Ada');
    await expect(
        page.getByRole('textbox', {name: 'Contact name', exact: true}),
    ).toHaveValue('Ada');
    await expect(
        page.getByRole('textbox', {name: 'Unrelated contact', exact: true}),
    ).toHaveValue('');
});

test('Label still rejects duplicate IDs in its own document', async ({page}) => {
    const label = tuiLabel(page.getByTestId('plain-label'));

    await page.evaluate(() => {
        const duplicate = document.createElement('input');

        duplicate.id = 'contact-name';
        document.body.append(duplicate);
    });

    await expect(label.expectAssociatedInput()).rejects.toThrow();
});

test('Title changes its Taiga typography variant dynamically', async ({page}) => {
    const title = tuiTitle(page.getByTestId('title-widget'));
    await title.expectSize('l');
    await page.getByRole('button', {name: 'Small title'}).click();
    await title.expectSize('s');
});

test('ItemsWithMore hides excess children and reacts to changed itemsLimit', async ({
    page,
}) => {
    const items = tuiItemsWithMore(page.getByTestId('overflow-widget'));
    await items.expectVisibleItems(['Alpha', 'Beta']);
    await items.expectOverflow(3);
    await page.getByRole('button', {name: 'Show four items'}).click();
    await items.expectVisibleItems(['Alpha', 'Beta', 'Gamma', 'Delta']);
    await items.expectOverflow(1);
    await page.getByRole('button', {name: 'Show all items'}).click();
    await items.expectVisibleItems(['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon']);
    await items.expectOverflow(0);
});

test('Tiles reorder through a drag handle and update the bound order Map', async ({
    page,
}) => {
    const tiles = tuiTiles(page.getByTestId('tiles-widget'));
    await expect(tiles.tiles).toHaveCount(3);
    await expect(page.getByTestId('tile-order')).toHaveText('0,1,2');
    await tiles.drag(0, 1);
    await expect(page.getByTestId('tile-order')).toHaveText('1,0,2');
    await tiles.expectOrder(0, 1);
    await tiles.expectOrder(1, 0);
});

test('Tiles drag targets the inside of a compact 24px tile', async ({page}) => {
    const tiles = tuiTiles(page.getByTestId('tiles-widget'));

    await tiles.host.evaluate((element) => {
        (element as HTMLElement).style.gridAutoRows = '24px';
        for (const tile of Array.from(element.children)) {
            (tile as HTMLElement).style.height = '24px';
        }
    });

    await expect(tiles.tiles.nth(1)).toHaveCSS('height', '24px');
    await tiles.drag(0, 1);
    await expect(page.getByTestId('tile-order')).toHaveText('1,0,2', {timeout: 3000});
});
