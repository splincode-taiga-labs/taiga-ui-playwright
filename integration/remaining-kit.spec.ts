import {expect, test} from '@playwright/test';
import {
    tuiFiles,
    tuiTree,
    tuiInternationalPhone,
    tuiNotificationMiddle,
    tuiPreview,
    tuiPush,
} from '../src/index.js';

test.beforeEach(async ({page}) => {
    await page.goto('/?fixture=remaining-kit');
    await expect(page.getByTestId('remaining-kit')).toBeVisible();
});

test('Files expands hidden document items from a real TuiFiles template', async ({
    page,
}) => {
    const files = tuiFiles(page.getByTestId('files-widget'));
    await files.expectFile('File alpha.txt');
    await files.expand();
    await files.expectFile('File gamma.txt');

    // Repeated expand() must not collapse an already expanded list.
    await files.expand();
    await files.expectFile('File gamma.txt');
});

test('Files does not accept a partial document name', async ({page}) => {
    const files = tuiFiles(page.getByTestId('files-widget'));
    await files.expectFile('File alpha.txt');
    await expect(files.expectFile('File alpha')).rejects.toThrow();
});

test('Tree updates its rendered root when the bound value changes', async ({page}) => {
    const tree = tuiTree(page.getByTestId('tree-widget'));
    await tree.expectNode('Initial tree node');
    await page.getByRole('button', {name: 'Update tree'}).click();
    await tree.expectNode('Updated tree node');
});

test('Tree rejects a partial node label', async ({page}) => {
    const tree = tuiTree(page.getByTestId('tree-widget'));
    await tree.expectNode('Initial tree node');
    await expect(tree.expectNode('Initial tree')).rejects.toThrow();
});

test('Tree finds a matching node when multiple sibling items exist', async ({page}) => {
    await page.setContent(`
        <tui-tree role="tree">
            <tui-tree-item>Initial tree node</tui-tree-item>
            <tui-tree-item>Updated tree node</tui-tree-item>
        </tui-tree>
    `);

    const tree = tuiTree(page.locator('tui-tree'));
    await tree.expectNode('Updated tree node');
});

test('InternationalPhone accepts formatted input using its actual directive', async ({
    page,
}) => {
    const phone = tuiInternationalPhone(page.getByTestId('international-phone-widget'));
    await phone.fill('+79110330102');
    await expect(page.getByTestId('phone-value')).toHaveText('+79110330102');
});

test('NotificationMiddle is a real closable portal and responds to Escape', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Open middle notification'}).click();
    const notice = tuiNotificationMiddle(page.locator('tui-notification-middle'));
    await notice.expectOpen('Loading account information');
    await notice.dismiss();
    await expect(page.getByTestId('middle-open')).toHaveText('false');
});

test('NotificationMiddle does not dismiss a different notification when its host is absent', async ({
    page,
}) => {
    await page.getByRole('button', {name: 'Open middle notification'}).click();
    const host = page.locator('tui-notification-middle');
    const notice = tuiNotificationMiddle(host);
    await notice.expectOpen('Loading account information');

    const missing = tuiNotificationMiddle(host.filter({hasText: 'Other notification'}));
    await expect(missing.dismiss()).rejects.toThrow();
    await expect(page.getByTestId('middle-open')).toHaveText('true');
    await notice.expectOpen('Loading account information');
});

test('Preview rotates its actual transformed image surface', async ({page}) => {
    await tuiPreview(page.getByTestId('preview-widget')).rotate();
});

test('Push exposes heading and emits the close action', async ({page}) => {
    const push = tuiPush(page.getByTestId('push-widget'));
    await push.expectHeading('Account update');
    await push.close();
    await page.getByRole('button', {name: 'Show push'}).click();
    await push.expectHeading('Account update');
});

test('Push rejects a hidden heading', async ({page}) => {
    const host = page.getByTestId('push-widget');
    const push = tuiPush(host);
    await push.expectHeading('Account update');
    const heading = host.locator('.t-heading');
    await heading.evaluate((element) => {
        (element as HTMLElement).style.display = 'none';
    });
    await expect(heading).toBeHidden();
    await expect(push.expectHeading('Account update')).rejects.toThrow();
});

test('InternationalPhone rejects an international number changed by the selected country mask', async ({
    page,
}) => {
    const phone = tuiInternationalPhone(page.getByTestId('international-phone-widget'));
    await expect(phone.fill('+1 (202) 555-0123')).rejects.toThrow();
    await expect(phone.fill('91103301021234567890')).rejects.toThrow();
    await page.reload();
    await phone.fill('9110330102');
    await expect(page.getByTestId('phone-value')).toHaveText('+79110330102');
    await page.reload();
    await phone.fill('+7 (911) 033-01-02');
    await expect(page.getByTestId('phone-value')).toHaveText('+79110330102');
});
