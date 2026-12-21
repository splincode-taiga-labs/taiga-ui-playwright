import {expect, type Locator} from '@playwright/test';

import {hasReplacementDropdown, openOwnedDropdown} from './owned-dropdown';

export function ownedCalendarPortal(input: Locator, field: string): ReturnType<typeof openOwnedDropdown> {
    return openOwnedDropdown(input, `${field} requires a single aria-controls ID to identify its calendar portal.`);
}

export async function clickOwnedCalendarCell(
    input: Locator,
    field: string,
    findCell: (portal: Locator) => Locator,
): Promise<void> {
    for (let attempt = 0; attempt < 3; attempt++) {
        const {id, portal} = await ownedCalendarPortal(input, field);
        const cell = findCell(portal);

        try {
            await expect(cell).toHaveCount(1);
            await expect(cell).toBeVisible();
            await expect(cell).not.toHaveClass(/t-cell_disabled/);
            await cell.click({timeout: 3000});

            return;
        } catch (error) {
            if (attempt === 2 || !(await hasReplacementDropdown(input, id))) {
                throw error;
            }
        }
    }
}
