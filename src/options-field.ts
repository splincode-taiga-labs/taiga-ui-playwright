import {expect, type Locator} from '@playwright/test';

import {exactText} from './locator-text';

/**
 * Taiga UI renders dropdowns in a portal, outside the field's DOM subtree.
 * Prefer the real input's aria-controls association over a page-wide search.
 */
export interface TuiOptionsFieldOptions {
    /** Explicit overlay Locator for custom/unsupported dropdown implementations. */
    readonly overlay?: Locator;
    /** Override when an app renders custom option content. */
    readonly optionSelector?: string;
}

// During v4 enter/leave animations, the outgoing and incoming portals can
// temporarily share aria-controls IDs. Only the entering/stable portal owns input.
const OVERLAY_SELECTOR =
    'tui-dropdown:not(.tui-leave):visible, tui-dropdown-mobile:not(.tui-leave):visible, tui-sheet-dialog:not(.tui-leave):visible';
// Taiga adds a decorative .t-empty element with tuiOption when no results match.
// Its own keyboard selector explicitly ignores .t-empty as a non-interactive placeholder.
const DEFAULT_OPTION_SELECTOR = 'tui-data-list [tuiOption]:not(.t-empty)';
const AMBIGUOUS_OVERLAY =
    "Cannot identify this field's Taiga UI dropdown: multiple overlays are visible. " +
    'Use an input with aria-controls or pass {overlay: page.locator(...)}.';
const UNOWNED_OVERLAY =
    'Cannot associate the visible Taiga UI dropdown with this field (missing aria-controls). ' +
    'Pass {overlay: page.locator(...)} to scope the interaction.';
const LOST_OVERLAY =
    'Taiga UI dropdown lost its aria-controls association during open or selection. Pass {overlay} explicitly.';

/** Restrict id lookups to exact attribute matches, not CSS id parsing. */
function idSelector(id: string): string {
    return `[id=${JSON.stringify(id)}]`;
}

export abstract class TuiOptionsField {
    private linkedOverlayId: string | null = null;
    private hasLinkedOverlay = false;
    private overlayRoot: Locator | null = null;

    protected constructor(
        public readonly host: Locator,
        private readonly inputSelector: string,
        private readonly config: TuiOptionsFieldOptions = {},
    ) {}

    public get input(): Locator {
        return this.host.locator(this.inputSelector);
    }

    /**
     * Lazy Locator for the last resolved overlay. Call open() or getOverlay()
     * before accessing it when multiple portals can be visible.
     */
    public get overlay(): Locator {
        if (this.config.overlay) {
            return this.config.overlay;
        }

        const root = this.overlayRoot ?? this.host.page();
        const portals = root.locator(OVERLAY_SELECTOR);

        return this.linkedOverlayId
            ? portals.and(root.locator(idSelector(this.linkedOverlayId)))
            : portals;
    }

    public get options(): Locator {
        return this.overlay.locator(
            this.config.optionSelector ?? DEFAULT_OPTION_SELECTOR,
        );
    }

    /** Find a visible option by its full, case-sensitive label, ignoring whitespace differences. */
    public option(label: string): Locator {
        return this.options.filter({hasText: exactText(label)}).filter({visible: true});
    }

    /** Re-read aria-controls on every operation; the overlay may be recreated. */
    public async getOverlay(): Promise<Locator> {
        if (this.config.overlay) {
            return this.config.overlay;
        }

        const inMainFrame = await this.input.evaluate(
            (node) =>
                node.ownerDocument.defaultView === node.ownerDocument.defaultView?.top,
        );
        this.overlayRoot = inMainFrame
            ? null
            : this.input.locator('xpath=ancestor::html');
        const ids = (await this.input.getAttribute('aria-controls'))?.trim().split(/\s+/);

        if (ids && ids.length > 1) {
            throw new Error(
                'Taiga UI input references multiple overlays in aria-controls. Pass {overlay} explicitly.',
            );
        }

        this.linkedOverlayId = ids?.[0] || null;
        this.hasLinkedOverlay ||= Boolean(this.linkedOverlayId);

        return this.overlay;
    }

    private async isInputFocused(): Promise<boolean> {
        return this.input.evaluate(
            (element) => element === element.ownerDocument.activeElement,
        );
    }

    private async visibleOwnedOverlay(
        overlay: Locator,
        hadLinkedOverlay: boolean,
    ): Promise<boolean> {
        if (this.config.overlay || this.linkedOverlayId) {
            return overlay.isVisible();
        }

        const count = await overlay.count();

        // A missing association may be temporary during a remount. A visible
        // page-wide portal is not evidence that the formerly linked field owns it.
        if (
            (this.hasLinkedOverlay && count > 0) ||
            (hadLinkedOverlay && !(await this.isInputFocused()))
        ) {
            throw new Error(LOST_OVERLAY);
        }

        if (count > 1) {
            throw new Error(AMBIGUOUS_OVERLAY);
        }

        if (count === 1 && !(await this.isInputFocused())) {
            throw new Error(UNOWNED_OVERLAY);
        }

        return count === 1;
    }

    /** Waits for a portal to mount. Never toggles an already expanded field closed. */
    public async open(): Promise<void> {
        const overlay = await this.getOverlay();
        const expanded = await this.input.getAttribute('aria-expanded');
        let hadLinkedOverlay = Boolean(this.linkedOverlayId);
        const refresh = async () => {
            const current = await this.getOverlay();

            hadLinkedOverlay ||= Boolean(this.linkedOverlayId);

            return this.visibleOwnedOverlay(current, hadLinkedOverlay);
        };

        if (expanded === 'true') {
            // Async option updates can detach an expanded Taiga dropdown.
            // Revalidate ownership before and after the keyboard recovery.
            await expect
                .poll(
                    async () => {
                        if (await refresh()) {
                            return true;
                        }

                        await this.input.press('ArrowDown');
                        return refresh();
                    },
                    {message: 'Expected the field-owned Taiga UI dropdown to reopen'},
                )
                .toBe(true);
            return;
        }

        if (
            (this.config.overlay || !this.linkedOverlayId) &&
            (await this.visibleOwnedOverlay(overlay, hadLinkedOverlay))
        ) {
            return;
        }

        await this.input.click();
        await expect
            .poll(refresh, {
                message: 'Expected the field-owned Taiga UI dropdown to open',
            })
            .toBe(true);
    }

    public async close(): Promise<void> {
        const overlay = await this.getOverlay();

        if (!this.config.overlay && !this.linkedOverlayId) {
            const visibleCount = await overlay.count();

            if (visibleCount > 0 && this.hasLinkedOverlay) {
                throw new Error(LOST_OVERLAY);
            }

            if (visibleCount > 1) {
                throw new Error(AMBIGUOUS_OVERLAY);
            }

            if (visibleCount > 0 && !(await this.isInputFocused())) {
                throw new Error(UNOWNED_OVERLAY);
            }
        }

        if (!(await overlay.isVisible())) {
            return;
        }

        await this.input.press('Escape');
        await expect(overlay).toBeHidden();
    }

    /**
     * Choose exactly one visible and enabled item by its full displayed label.
     * Playwright retries while asynchronous items arrive, without fixed sleeps.
     * Duplicate labels fail instead of silently selecting an arbitrary item.
     */
    public async selectOption(label: string): Promise<void> {
        await this.open();

        let hadLinkedOverlay = Boolean(this.linkedOverlayId);
        const refreshSelectionOverlay = async () => {
            const overlay = await this.getOverlay();

            if (!this.config.overlay && !this.linkedOverlayId) {
                await this.visibleOwnedOverlay(overlay, hadLinkedOverlay);
            }

            hadLinkedOverlay ||= Boolean(this.linkedOverlayId);

            return overlay;
        };

        // Before attempting a click, an async dropdown may need reopening.
        // After a failed click, recovery requires a positively linked replacement.
        let recoveringClick = false;

        for (let attempt = 0; attempt < 3; attempt++) {
            await expect
                .poll(
                    async () => {
                        const overlay = await refreshSelectionOverlay();

                        if (!(await overlay.isVisible())) {
                            if (recoveringClick) {
                                return 0;
                            }

                            await this.open();
                            await refreshSelectionOverlay();
                        }

                        if (
                            recoveringClick &&
                            (!this.linkedOverlayId ||
                                (await this.input.getAttribute('aria-expanded')) !==
                                    'true')
                        ) {
                            return 0;
                        }

                        return hadLinkedOverlay && !this.linkedOverlayId
                            ? 0
                            : this.option(label).count();
                    },
                    {
                        message: `Expected a visible option named "${label}" in the current dropdown`,
                    },
                )
                .toBeGreaterThan(0);

            await refreshSelectionOverlay();

            if (
                (hadLinkedOverlay && !this.linkedOverlayId) ||
                (recoveringClick &&
                    (await this.input.getAttribute('aria-expanded')) !== 'true')
            ) {
                continue;
            }

            const option = this.option(label);
            const matches = await option.count();

            if (matches > 1) {
                throw new Error(
                    `Multiple visible Taiga UI options match "${label}" (${matches}). Scope the option or use its Locator directly.`,
                );
            }

            if (!matches) {
                continue;
            }

            const previousId = this.linkedOverlayId;
            let clickAttempted = false;
            let checkingOwnership = false;

            try {
                await expect(
                    option,
                    `Taiga UI option "${label}" must be enabled`,
                ).toBeEnabled({timeout: 2500});
                // An async dropdown can detach during actionability checks, before
                // Playwright dispatches any pointer input. Retry that phase safely.
                await option.scrollIntoViewIfNeeded({timeout: 2500});

                // A visible portal may outlive its input's association during an
                // animation. Recheck after actionability, before sending a click.
                if (!this.config.overlay && previousId) {
                    checkingOwnership = true;
                    const {currentId, expanded} = await this.input.evaluate(
                        async (node) => {
                            // The scroll event can run after scrollIntoViewIfNeeded resolves.
                            await new Promise<void>((resolve) =>
                                node.ownerDocument.defaultView!.requestAnimationFrame(
                                    () => resolve(),
                                ),
                            );

                            return {
                                currentId: node.getAttribute('aria-controls')?.trim(),
                                expanded: node.getAttribute('aria-expanded'),
                            };
                        },
                    );

                    if (currentId !== previousId || expanded === 'false') {
                        if (
                            currentId &&
                            !/\s/.test(currentId) &&
                            currentId !== previousId &&
                            expanded === 'true'
                        ) {
                            recoveringClick = true;
                            continue;
                        }

                        throw new Error(
                            'Taiga UI dropdown ownership changed before clicking.',
                        );
                    }

                    checkingOwnership = false;
                }

                clickAttempted = true;
                await option.click({timeout: 2500});
                return;
            } catch (error) {
                if (checkingOwnership) {
                    throw error;
                }

                await refreshSelectionOverlay();

                if (clickAttempted) {
                    if (
                        this.config.overlay ||
                        !previousId ||
                        !this.linkedOverlayId ||
                        previousId === this.linkedOverlayId ||
                        (await this.input.getAttribute('aria-expanded')) !== 'true'
                    ) {
                        throw error;
                    }

                    recoveringClick = true;
                }

                if (hadLinkedOverlay && !this.linkedOverlayId) {
                    if (attempt === 2) {
                        throw error;
                    }

                    continue;
                }

                const current = this.option(label);
                const currentCount = await current.count();

                if (currentCount > 1) {
                    throw new Error(
                        `Multiple visible Taiga UI options match "${label}" (${currentCount}). Scope the option or use its Locator directly.`,
                    );
                }

                if (currentCount === 1 && !(await current.isEnabled())) {
                    throw error;
                }

                if (attempt === 2) {
                    throw error;
                }
            }
        }

        throw new Error(`Expected a single visible option named "${label}"`);
    }

    /** List visible, mounted option labels, including disabled options. */
    public async getOptionLabels(): Promise<string[]> {
        await this.open();
        return (await this.options.filter({visible: true}).allInnerTexts()).map((label) =>
            label.trim(),
        );
    }

    public async getValue(): Promise<string> {
        return this.input.inputValue();
    }
}
