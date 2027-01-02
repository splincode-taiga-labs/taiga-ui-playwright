import {expect, type Locator} from '@playwright/test';

export interface OwnedDropdown {
    readonly id: string;
    readonly portal: Locator;
}

/** Scroll events can close or reassign a portal before the next animation frame. */
export async function readOwnershipAfterScroll(
    input: Locator,
): Promise<{currentId: string | undefined; expanded: string | null}> {
    return input.evaluate(async (node) => {
        await new Promise<void>((resolve) =>
            node.ownerDocument.defaultView!.requestAnimationFrame(() => resolve()),
        );

        return {
            currentId: node.getAttribute('aria-controls')?.trim(),
            expanded: node.getAttribute('aria-expanded'),
        };
    });
}

async function getOwnerId(input: Locator): Promise<string | null> {
    const id = (await input.getAttribute('aria-controls'))?.trim();

    return id && !/\s/.test(id) ? id : null;
}

export async function openOwnedDropdown(
    input: Locator,
    ownershipError: string,
): Promise<OwnedDropdown> {
    if ((await input.getAttribute('aria-expanded')) !== 'true') {
        await input.click();
    }

    const id = await getOwnerId(input);

    if (!id) {
        throw new Error(ownershipError);
    }

    return waitForOwnedDropdown(input, id);
}

async function waitForOwnedDropdown(input: Locator, id: string): Promise<OwnedDropdown> {
    const inMainFrame = await input.evaluate(
        (node) => node.ownerDocument.defaultView === node.ownerDocument.defaultView?.top,
    );
    const root = inMainFrame ? input.page() : input.locator('xpath=ancestor::html');
    // Exit animations can briefly leave two portals under the same ID.
    const portal = root
        .locator('tui-dropdown:visible:not(.tui-leave)')
        .and(root.locator('[id=' + JSON.stringify(id) + ']'));

    await expect(portal).toHaveCount(1);
    await expect(portal).toBeVisible();
    await expect(portal).not.toHaveClass(/(?:^|\s)tui-enter(?:\s|$)/);

    if ((await getOwnerId(input)) !== id) {
        throw new Error(
            'Taiga UI dropdown ownership changed while waiting for the portal.',
        );
    }

    if ((await input.getAttribute('aria-expanded')) === 'false') {
        throw new Error('Taiga UI dropdown closed while waiting for the portal.');
    }

    return {id, portal};
}

export async function getReplacementDropdown(
    input: Locator,
    previousId: string,
): Promise<OwnedDropdown | null> {
    const id = await getOwnerId(input);

    if (
        !id ||
        id === previousId ||
        (await input.getAttribute('aria-expanded')) !== 'true'
    ) {
        return null;
    }

    // Recovery may wait for a new owner, but must never click the input again.
    return waitForOwnedDropdown(input, id);
}
