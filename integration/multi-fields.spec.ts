import {expect, test} from '@playwright/test';
import {
    tuiDialog,
    tuiInputDateMulti,
    tuiInputRange,
    tuiMultiSelect,
} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/');
    await expect(page.getByTestId('multi-fields')).toBeVisible();
});

test('MultiSelect chooses two values through its owned portal and updates Angular FormControl', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-field'));
    await multi.selectOption('Estonia');
    await expect(page.getByTestId('multi-select-model')).toHaveText('Estonia');
    await multi.selectOption('Latvia');
    await expect(page.getByTestId('multi-select-model')).toHaveText('Estonia,Latvia');
    await expect(multi.chips).toHaveCount(2);
    expect((await multi.selectedLabels()).map((s) => s.trim())).toEqual([
        'Estonia',
        'Latvia',
    ]);
});

test('MultiSelect rejects non-existent options without changing the model', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-field'));
    await multi.selectOption('Austria');
    await expect(page.getByTestId('multi-select-model')).toHaveText('Austria');
    await expect(multi.selectOption('Unknown country')).rejects.toThrow();
    await expect(page.getByTestId('multi-select-model')).toHaveText('Austria');
});

test('InputDateMulti selects several distinct calendar days into its Angular array model', async ({
    page,
}) => {
    const dates = tuiInputDateMulti(page.getByTestId('date-multi-field'));
    await expect(page.getByTestId('date-multi-model')).toHaveText('15');
    await dates.toggleDay(17);
    await expect(page.getByTestId('date-multi-model')).toHaveText('15,17');
    await dates.toggleDay(18);
    await expect(page.getByTestId('date-multi-model')).toHaveText('15,17,18');
    await expect(dates.chips).toHaveCount(3);
    await expect(dates.toggleDay(0)).rejects.toThrow(/from 1 through 31/);
});

test('MultiSelect keeps its already-open dropdown separate from an unrelated matching portal', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-field'));

    await multi.input.click();
    await expect(multi.input).toHaveAttribute('aria-expanded', 'true');
    const id = await multi.input.getAttribute('aria-controls');
    expect(id).toBeTruthy();
    const owned = page
        .locator('tui-dropdown:visible')
        .and(page.locator('[id=' + JSON.stringify(id) + ']'));
    await expect(owned).toBeVisible();

    await page.evaluate(() => {
        const decoy = document.createElement('tui-dropdown');
        decoy.dataset.testid = 'unrelated-multi-dropdown';
        decoy.style.cssText = 'position:fixed;right:0;bottom:0;z-index:0;display:block';
        decoy.innerHTML =
            '<tui-data-list><button tuiOption type="button">Estonia</button></tui-data-list>';
        decoy.querySelector('button')?.addEventListener('click', () => {
            decoy.dataset.selected = 'true';
        });
        document.body.appendChild(decoy);
    });

    const unrelated = page.getByTestId('unrelated-multi-dropdown');
    await expect(unrelated).toBeVisible();
    await multi.selectOption('Estonia');
    await expect(page.getByTestId('multi-select-model')).toHaveText('Estonia');
    await expect(unrelated).not.toHaveAttribute('data-selected', 'true');

    await multi.input.press('Escape');
    await expect(multi.input).toHaveAttribute('aria-expanded', 'false');
    await multi.selectOption('Latvia');

    await expect(page.getByTestId('multi-select-model')).toHaveText('Estonia,Latvia');
    await expect(multi.chips).toHaveCount(2);
    await expect(unrelated).toBeVisible();
    await expect(unrelated).not.toHaveAttribute('data-selected', 'true');
});

test('InputDateMulti reopens its calendar while an unrelated matching day stays untouched', async ({
    page,
}) => {
    const dates = tuiInputDateMulti(page.getByTestId('date-multi-field'));

    await dates.input.click();
    await expect(dates.input).toHaveAttribute('aria-expanded', 'true');
    const id = await dates.input.getAttribute('aria-controls');
    expect(id).toBeTruthy();
    const owned = page
        .locator('tui-dropdown:visible')
        .and(page.locator('[id=' + JSON.stringify(id) + ']'));
    await expect(owned).toBeVisible();

    await page.evaluate(() => {
        const decoy = document.createElement('tui-dropdown');
        decoy.dataset.testid = 'unrelated-date-dropdown';
        decoy.style.cssText = 'position:fixed;right:0;bottom:0;z-index:0;display:block';
        decoy.innerHTML =
            '<tui-calendar-sheet><button automation-id="tui-calendar-sheet__cell" type="button">17</button></tui-calendar-sheet>';
        decoy.querySelector('button')?.addEventListener('click', () => {
            decoy.dataset.selected = 'true';
        });
        document.body.appendChild(decoy);
    });

    const unrelated = page.getByTestId('unrelated-date-dropdown');
    await expect(unrelated).toBeVisible();
    await dates.toggleDay(17);
    await expect(page.getByTestId('date-multi-model')).toHaveText('15,17');
    await expect(unrelated).not.toHaveAttribute('data-selected', 'true');

    await dates.input.press('Escape');
    await expect(dates.input).toHaveAttribute('aria-expanded', 'false');
    await dates.toggleDay(18);

    await expect(page.getByTestId('date-multi-model')).toHaveText('15,17,18');
    await expect(dates.chips).toHaveCount(3);
    await expect(unrelated).toBeVisible();
    await expect(unrelated).not.toHaveAttribute('data-selected', 'true');
});

test('InputRange edits both numeric bounds and synchronizes its slider', async ({
    page,
}) => {
    const range = tuiInputRange(page.getByTestId('input-range-field'));
    await expect(page.getByTestId('input-range-model')).toHaveText('20,60');
    await range.setStart(30);
    await expect(page.getByTestId('input-range-model')).toHaveText('30,60');
    await range.setEnd(70);
    await expect(page.getByTestId('input-range-model')).toHaveText('30,70');
    await expect(range.range).toBeVisible();
    await expect(range.setStart(Number.NaN)).rejects.toThrow(/finite number/);
});

test('MultiSelect selects all from a mixed group and preserves an already selected group', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-all-field'));
    const model = page.getByTestId('multi-select-all-model');

    await expect(await multi.getSelectAllOption()).toHaveAttribute(
        'aria-checked',
        'false',
    );
    await multi.selectOption('Estonia');
    await expect(model).toHaveText('Estonia');
    await expect(await multi.getSelectAllOption()).toHaveAttribute(
        'aria-checked',
        'mixed',
    );

    await page.evaluate(() => {
        const decoy = document.createElement('tui-dropdown');
        decoy.dataset.testid = 'unrelated-select-all';
        decoy.style.cssText = 'position:fixed;right:0;bottom:0;z-index:0;display:block';
        decoy.innerHTML =
            '<tui-opt-group tuiMultiSelectGroup><button tuiOption aria-checked="mixed">Select all</button></tui-opt-group>';
        decoy.querySelector('button')?.addEventListener('click', () => {
            decoy.dataset.selected = 'true';
        });
        document.body.appendChild(decoy);
    });
    const unrelated = page.getByTestId('unrelated-select-all');
    await expect(unrelated).toBeVisible();

    await multi.selectAll();
    await expect(unrelated).not.toHaveAttribute('data-selected', 'true');
    await expect(multi.chips).toHaveCount(3);
    expect((await multi.selectedLabels()).map((label) => label.trim()).sort()).toEqual([
        'Austria',
        'Estonia',
        'Latvia',
    ]);
    await expect(await multi.getSelectAllOption()).toHaveAttribute(
        'aria-checked',
        'true',
    );

    await multi.selectAll();
    await expect(multi.chips).toHaveCount(3);
    await expect(await multi.getSelectAllOption()).toHaveAttribute(
        'aria-checked',
        'true',
    );

    await (await multi.getSelectAllOption()).click();
    await expect(model).toHaveText('');
    await expect(multi.chips).toHaveCount(0);
    await expect(await multi.getSelectAllOption()).toHaveAttribute(
        'aria-checked',
        'false',
    );

    await multi.selectAll();
    await expect(model).toHaveText('Austria,Estonia,Latvia');
});

test('MultiSelect can add several values, remove one and clear after the portal remounts', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-field'));
    const model = page.getByTestId('multi-select-model');

    await multi.selectOptions(['Austria', 'Estonia', 'Austria']);
    await expect(model).toHaveText('Austria,Estonia');

    await multi.input.press('Escape');
    await expect(multi.input).toBeFocused();
    await expect(multi.input).toHaveAttribute('aria-expanded', 'false');

    await multi.deselectOption('Estonia');
    await multi.deselectOption('Estonia');
    await expect(model).toHaveText('Austria');
    await multi.clear();
    await expect(model).toBeEmpty();
});

test('MultiSelect selects one named group and skips its disabled options', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-named-field'));
    const model = page.getByTestId('multi-select-named-model');

    await multi.selectOption('Latvia');
    await multi.selectGroup('Other EU states');
    await expect(model).toHaveText('Latvia,Austria');
    await multi.selectGroup('Other EU states');
    await expect(model).toHaveText('Latvia,Austria');
    await multi.selectGroup('Baltic states');
    await expect(model).toHaveText('Latvia,Austria,Estonia');

    await expect(multi.selectOption('Italy')).rejects.toThrow();
    await expect(model).toHaveText('Latvia,Austria,Estonia');
});

test('MultiSelect rejects equivalent group labels before changing the Angular model', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-named-field'));
    const model = page.getByTestId('multi-select-named-model');

    await multi.selectOption('Latvia');
    await expect(model).toHaveText('Latvia');

    const failure = await multi
        .selectGroup('Ambiguous labels')
        .catch((error: unknown) => error);

    await expect(model).toHaveText('Latvia', {timeout: 1000});
    await expect(multi.chips).toHaveCount(1);
    expect(failure).toBeInstanceOf(Error);
    expect(String(failure)).toContain('contains duplicate option labels');
});

test('MultiSelect waits for asynchronously loaded options from its own dropdown', async ({
    page,
}) => {
    const multi = tuiMultiSelect(page.getByTestId('multi-select-async-field'));

    await multi.selectOptions(['Estonia', 'Latvia']);
    await expect(page.getByTestId('multi-select-async-model')).toHaveText(
        'Estonia,Latvia',
    );
});

test('MultiSelect in a nested dialog preserves the parent dialog and restores focus', async ({
    page,
}) => {
    const trigger = page.getByRole('button', {name: 'Open countries dialog'});
    const nestedTrigger = page.getByRole('button', {name: 'Open nested dialog'});
    await trigger.click();
    await nestedTrigger.click();

    const child = tuiDialog(
        page
            .locator('tui-dialog')
            .filter({has: page.getByTestId('multi-select-dialog-field')}),
    );
    const multi = tuiMultiSelect(child.host.getByTestId('multi-select-dialog-field'));
    await expect(child.title).toHaveText('Edit countries');
    await multi.selectOption('Latvia');
    await expect(page.getByTestId('multi-select-dialog-model')).toHaveText('Latvia');

    await multi.input.press('Escape');
    await expect(multi.input).toHaveAttribute('aria-expanded', 'false');
    await expect(child.host).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(child.host).toBeHidden();
    await expect(nestedTrigger).toBeFocused();
    await expect(nestedTrigger).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(page.getByTestId('multi-select-dialog-model')).toHaveText('Latvia');
});
