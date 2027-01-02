import {expect, test} from '@playwright/test';
import {
    tuiInputCard,
    tuiInputCardGroup,
    tuiThumbnailCard,
    tuiReorder,
    tuiTable,
    tuiTablePagination,
} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/?fixture=commerce-table');
    await expect(page.getByTestId('commerce-table')).toBeVisible();
});

test('InputCard masks a typed payment card and updates the FormControl', async ({
    page,
}) => {
    const input = tuiInputCard(page.getByTestId('input-card-widget'));
    await input.fillCard('4111111111111111');
    await expect(page.getByTestId('card-number-model')).toContainText('4111');
});

test('InputCardGroup accepts a masked card number and switches layout', async ({
    page,
}) => {
    const group = tuiInputCardGroup(page.getByTestId('card-group-widget'));
    await group.fillNumber('4111111111111111');
    await page.getByRole('button', {name: 'Compact payment input'}).click();
    await expect(group.host).toHaveClass(/(?:^|\s)_compact(?:\s|$)/);
});

test('ThumbnailCard changes size and projects contents', async ({page}) => {
    const card = tuiThumbnailCard(page.getByTestId('thumbnail-widget'));
    await card.expectSize('s');
    await expect(card.host).toContainText('Card thumbnail');
    await page.getByRole('button', {name: 'Large thumbnail'}).click();
    await card.expectSize('l');
});

test('ThumbnailCard checks size without projected text', async ({page}) => {
    const card = tuiThumbnailCard(page.getByTestId('thumbnail-icon-only'));
    await expect(card.host.locator('.t-content')).toHaveText('');
    await card.expectSize('s');
    await page.getByRole('button', {name: 'Large thumbnail'}).click();
    await card.expectSize('l');
    await expect(card.expectSize('s')).rejects.toThrow();
});

test('Reorder projects three columns and toggles the first visibility', async ({
    page,
}) => {
    const reorder = tuiReorder(page.getByTestId('reorder-widget'));
    await reorder.expectItems(3);
    await reorder.toggleFirst();
    await expect(page.getByTestId('reorder-enabled')).not.toContainText('Name');
});

test('Table updates its size and projected native rows', async ({page}) => {
    const table = tuiTable(page.getByTestId('table-widget'));
    await table.expectSize('l');
    await expect(table.rows).toHaveCount(3);
    await page.getByRole('button', {name: 'Compact data table'}).click();
    await table.expectSize('s');
    await page.getByRole('button', {name: 'Add data row'}).click();
    await expect(table.rows).toHaveCount(4);
});

test('TablePagination follows a real click into the next page', async ({page}) => {
    const pagination = tuiTablePagination(page.getByTestId('pagination-widget'));
    await pagination.expectRange(1, 5);
    await pagination.nextPage();
    await expect(page.getByTestId('pagination-page')).toHaveText('1');
    await pagination.expectRange(6, 10);
});

test('TablePagination rejects a partial displayed range', async ({page}) => {
    const pagination = tuiTablePagination(page.getByTestId('pagination-widget'));
    await pagination.nextPage();
    await pagination.nextPage();
    await expect(page.getByTestId('pagination-page')).toHaveText('2');
    await pagination.expectRange(11, 15);
    await expect(pagination.expectRange(1, 15)).rejects.toThrow();
});

test('InputCard rejects a truncated number rather than reporting any digit as success', async ({
    page,
}) => {
    const card = tuiInputCard(page.getByTestId('input-card-widget'));
    const number = '411111111111111111111111111111';
    await expect(card.fillCard(number)).rejects.toThrow();
    expect((await card.input.inputValue()).replace(/\D/g, '')).not.toBe(number);
    await card.fillCard('4111 1111 1111 1111');
    expect((await card.input.inputValue()).replace(/\D/g, '')).toBe('4111111111111111');
});

test('InputCardGroup rejects a truncated number but accepts formatting spaces', async ({
    page,
}) => {
    const group = tuiInputCardGroup(page.getByTestId('card-group-widget'));
    const number = '411111111111111111111111111111';
    await expect(group.fillNumber(number)).rejects.toThrow();
    expect((await group.number.inputValue()).replace(/\D/g, '')).not.toBe(number);
    await group.fillNumber('4111 1111 1111 1111');
    expect((await group.number.inputValue()).replace(/\D/g, '')).toBe('4111111111111111');
});
