import {expect, test} from '@playwright/test';
import {tuiInput} from '@taiga-ui-labs/playwright';
import {tuiComboBox} from '@taiga-ui-labs/playwright/v4';

test('root and v4 entrypoints operate on browser Locators', async ({page}) => {
    await page.setContent(`
        <tui-textfield id="root"><input tuiInput /></tui-textfield>
        <tui-combo-box id="v4"><input tuiComboBox /></tui-combo-box>
    `);

    const input = tuiInput(page.locator('#root'));
    const comboBox = tuiComboBox(page.locator('#v4'));

    await input.fill('root');
    await comboBox.fill('v4');
    await expect(input.input).toHaveValue('root');
    await expect(comboBox.input).toHaveValue('v4');
});
