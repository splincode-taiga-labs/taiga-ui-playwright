# Portal and locator reliability audit

Review for [roadmap #159](https://github.com/splincode-taiga-labs/taiga-ui-playwright/issues/159).
This audit changes no public imports, signatures or supported-version claims.

- **Ownership:** Desktop calendar and multi-value fields now share the same exact, single-ID
  `aria-controls` resolution and exclude leaving portals. Mobile calendar must be opened by the
  application and waits for its own initialized element; Select/ComboBox also support explicit
  overlays and an unlinked, focused-field fallback. Those are different contracts, not interchangeable
  implementations.
- **Retries and timeouts:** Calendar and multi-value clicks recover only when the still-expanded
  input names a different, unambiguous owner. Clearing ownership or closing the input no longer
  causes a new click on the input; recovery can wait for a replacement but never opens it.
  Preserve the existing three-attempt maximum and 3-second
  failed-action budget for the remount path. Select/ComboBox keep their separate 2.5-second
  assertion and action budgets. A focused async field with no visible popup may reopen
  (required by the WebKit ComboBox fixture), but once linked, it must reacquire an owner ID
  before selecting an option. It cannot fall back to an unrelated visible portal.
  Both opening and selecting revalidate ownership. An expanded input without a link cannot use an unrelated portal when focus is elsewhere; if the link disappears while opening, the operation must reacquire it. Explicit overlays and the initially unlinked, focused-field fallback remain supported. The v4 carousel wheel
  throttle stays unchanged.
- **Labels:** Numeric calendar cells reuse the existing full-label matching helper. Overlay actions
  use displayed text, while the Dropdown assertion uses the accessible option name; these only
  happen to agree for simple labels. MultiSelect group labels retain their distinct header locator.
- **Selectors:** Calendar dates still use Taiga's cell automation attributes and enabled/current-month
  filters. The remaining positional selectors in the interaction helpers range from intentionally
  ordered inputs/calendars to legacy styling-dependent controls. Don't broaden those selectors or
  replace a known semantic locator with a page-wide fallback without a real fixture that distinguishes
  the correct target. Native Playwright Locators remain the escape hatch for app-specific markup.

The targeted DOM cases exercise both desktop helper families against a portal that disappears
during pointer movement. The previous behavior reopened the dropdown and selected the date;
the regressions check both the propagated click failure and unchanged application state. A third
case closes the replacement immediately after ownership is observed. Existing
remount cases cover a positive, uniquely identified replacement and a neighboring distractor.
