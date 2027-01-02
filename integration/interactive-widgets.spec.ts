import {expect, test} from '@playwright/test';
import {tuiCopy, tuiInputChip, tuiLike, tuiProgress, tuiRating} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/');
    await expect(page.getByTestId('interactive-widgets')).toBeVisible();
});

test('Rating changes real Angular FormControl using native keyboard interaction', async ({
    page,
}) => {
    const rating = tuiRating(page.getByTestId('rating-widget'));
    await rating.rate(4);
    await expect(page.getByTestId('rating-model')).toHaveText('4');
    expect(await rating.value()).toBe(4);
    await rating.rate(2);
    await expect(page.getByTestId('rating-model')).toHaveText('2');
    await expect(rating.rate(6)).rejects.toThrow(/from 1 to 5/);
});

test('Like checkbox toggles the real Angular boolean model', async ({page}) => {
    const like = tuiLike(page.getByTestId('like-widget'));
    await like.setLiked(true);
    await expect(page.getByTestId('like-model')).toHaveText('true');
    await like.setLiked(false);
    await expect(page.getByTestId('like-model')).toHaveText('false');
});

test('Copy puts the exact Taiga UI content into the browser clipboard', async ({
    page,
    context,
}) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const copy = tuiCopy(page.getByTestId('copy-widget'));
    await expect(copy.content).toHaveText('Copy this exact value: 42');
    await copy.copy();
    await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe('Copy this exact value: 42');
});

test('InputChip adds and removes tags in a real Angular array FormControl', async ({
    page,
}) => {
    const chips = tuiInputChip(page.getByTestId('chip-widget'));
    await chips.add('Alpha');
    await expect(page.getByTestId('chip-model')).toContainText('"Alpha"');
    await chips.add('Beta');
    await expect(page.getByTestId('chip-model')).toContainText('"Beta"');
    await chips.remove('Alpha');
    await expect(page.getByTestId('chip-model')).not.toContainText('"Alpha"');
    await expect(page.getByTestId('chip-model')).toContainText('"Beta"');
});

test('InputChip matches exact labels when tags overlap or contain regexp characters', async ({
    page,
}) => {
    const chips = tuiInputChip(page.getByTestId('chip-widget'));

    await chips.add('Alphabet');
    await chips.add('Alpha');
    await chips.add('C++');

    await expect(chips.chip('Alpha')).toHaveCount(1);
    await expect(chips.chip('C++')).toHaveCount(1);
    await chips.remove('Alpha');

    await expect(chips.chip('Alpha')).toHaveCount(0);
    await expect(chips.chip('Alphabet')).toHaveCount(1);
    await expect(page.getByTestId('chip-model')).not.toContainText('"Alpha"');
    await expect(page.getByTestId('chip-model')).toContainText('"Alphabet"');
    await expect(page.getByTestId('chip-model')).toContainText('"C++"');

    await chips.remove('C++');
    await expect(chips.chip('C++')).toHaveCount(0);
    await expect(page.getByTestId('chip-model')).not.toContainText('"C++"');
});

test('Progress reads the native value and reacts to Angular updates', async ({page}) => {
    const progress = tuiProgress(page.getByTestId('progress-widget'));
    await progress.expectValue(25);
    expect(await progress.max()).toBe(100);
    await page.getByRole('button', {name: 'Advance progress'}).click();
    await progress.expectValue(75);
    await expect(page.getByTestId('progress-model')).toHaveText('75');
});

test('Rating chooses the desired value in RTL', async ({page}) => {
    await page
        .getByTestId('rating-widget')
        .evaluate((node) => node.setAttribute('dir', 'rtl'));
    await tuiRating(page.getByTestId('rating-widget')).rate(4);
    await expect(page.getByTestId('rating-model')).toHaveText('4');
});

test('InputChip cannot remove a disabled tag or the focused neighboring tag', async ({
    page,
}) => {
    const chips = tuiInputChip(page.getByTestId('chip-widget'));
    await page.getByRole('button', {name: 'Load locked tag'}).click();
    await expect(chips.chip('Locked')).toHaveCount(1);
    await expect(chips.chip('Editable')).toHaveCount(1);
    await chips.chip('Editable').focus();
    await expect(chips.chip('Editable')).toBeFocused();
    await expect(chips.remove('Locked')).rejects.toThrow();
    await expect(chips.chip('Locked')).toHaveCount(1);
    await expect(chips.chip('Editable')).toHaveCount(1);
    await expect(page.getByTestId('chip-model')).toHaveText('[ "Locked", "Editable" ]');
    await chips.remove('Editable');
    await expect(chips.chip('Editable')).toHaveCount(0);
    await expect(chips.chip('Locked')).toHaveCount(1);
});
