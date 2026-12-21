import {expect, type Locator} from '@playwright/test';

interface OwnedDropdown {
    readonly id: string;
    readonly portal: Locator;
}

async function getOwnerId(input: Locator): Promise<string | null> {
    const id = (await input.getAttribute('aria-controls'))?.trim();

    return id && !/\s/.test(id) ? id : null;
}

export async function openOwnedDropdown(input: Locator, ownershipError: string): Promise<OwnedDropdown> {
    if ((await input.getAttribute('aria-expanded')) !== 'true') {
        await input.click();
    }

    const id = await getOwnerId(input);

    if (!id) {
        throw new Error(ownershipError);
    }

    const page = input.page();
    // Exit animations can briefly leave two portals under the same ID.
    const portal = page.locator('tui-dropdown:visible:not(.tui-leave)')
        .and(page.locator('[id=' + JSON.stringify(id) + ']'));

    await expect(portal).toHaveCount(1);
    await expect(portal).toBeVisible();
    await expect(portal).not.toHaveClass(/(?:^|\s)tui-enter(?:\s|$)/);

    return {id, portal};
}

export async function hasReplacementDropdown(input: Locator, previousId: string): Promise<boolean> {
    const id = await getOwnerId(input);

    // Losing the association does not identify a replacement: the field may
    // have closed. Do not silently open it again after a failing click.
    return Boolean(id && id !== previousId && await input.getAttribute('aria-expanded') === 'true');
}
