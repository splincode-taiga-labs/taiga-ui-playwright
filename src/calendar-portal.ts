import {expect, type Locator} from '@playwright/test';

import {getReplacementDropdown, openOwnedDropdown} from './owned-dropdown';

export function ownedCalendarPortal(
    input: Locator,
    field: string,
): ReturnType<typeof openOwnedDropdown> {
    return openOwnedDropdown(
        input,
        `${field} requires a single aria-controls ID to identify its calendar portal.`,
    );
}

export async function clickOwnedCalendarCell(
    input: Locator,
    field: string,
    findCell: (portal: Locator) => Locator,
): Promise<void> {
    let owned = await ownedCalendarPortal(input, field);

    for (let attempt = 0; attempt < 3; attempt++) {
        const {id, portal} = owned;
        const cell = findCell(portal);

        try {
            await expect(cell).toHaveCount(1);
            await expect(cell).toBeVisible();
            await expect(cell).not.toHaveClass(/t-cell_disabled/);
            await cell.scrollIntoViewIfNeeded({timeout: 3000});
            // Scroll events are dispatched before the next animation frame.
            // Recheck ownership after those handlers, not before they run.
            const {currentId, expanded} = await input.evaluate(async (node) => {
                await new Promise<void>((resolve) =>
                    node.ownerDocument.defaultView!.requestAnimationFrame(() =>
                        resolve(),
                    ),
                );

                return {
                    currentId: node.getAttribute('aria-controls')?.trim(),
                    expanded: node.getAttribute('aria-expanded'),
                };
            });

            if (currentId !== id || expanded === 'false') {
                throw new Error('Calendar ownership changed while waiting for a cell.');
            }

            await cell.click({timeout: 3000});

            return;
        } catch (error) {
            const replacement =
                attempt === 2 ? null : await getReplacementDropdown(input, id);

            if (!replacement) {
                throw error;
            }

            owned = replacement;
        }
    }
}
