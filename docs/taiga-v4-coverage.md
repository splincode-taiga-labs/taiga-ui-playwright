# Taiga UI 4.x coverage

The npm secondary entrypoint `@taiga-ui-labs/playwright/v4` exports the **same 266 named symbols** as the package root. It does not automatically make every v5 DOM locator work on every version of Taiga UI v4.

## Browser-verified on Taiga UI 4.106.0

The local v4 Angular fixture runs real Taiga UI v4 controls in CI, and `compatibility/v4.spec.ts` imports the **built APF /v4 entrypoint**. Each test exercises a live component and checks DOM state or its Angular model.

| Component               | Export                      | Verification                                                                                                                                                                   |
| ----------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ActionBar               | `tuiActionBar`              | Expand/collapse the v4 action bar and execute its projected button (PR #119)                                                                                                   |
| Drawer                  | `tuiDrawer`                 | Change left/right direction and overlay state, then close the drawer (PR #121)                                                                                                 |
| InputPassword           | `tuiTextfield`              | Toggle password masking without clearing the reactive form (PR #123)                                                                                                           |
| InputPhoneInternational | `tuiInternationalPhone`     | Enter a US number through the real Maskito mask and assert FormControl (PR #122)                                                                                               |
| ItemsWithMore           | `tuiItemsWithMore`          | Limit projected items, show overflow, then expand to all items (PR #120)                                                                                                       |
| Push                    | `tuiPush`                   | Render notification content and dismiss it through close output (PR #121)                                                                                                      |
| Alert                   | `tuiAlert`                  | Open a live v4 alert portal through `TuiAlertService`, verify label/text, then dismiss via close button (PR #125)                                                              |
| Fullscreen              | `tuiFullscreen`             | Mount a real v4 nested root, enter the browser Fullscreen API and exit while checking the Angular signal (PR #127)                                                             |
| Tiles                   | `tuiTiles`                  | Drag the first tile to the last slot, verify CSS order and the Angular order map (PR #128)                                                                                     |
| TablePagination         | `tuiTablePagination`        | Navigate 1–10 → 11–20 → 21–25, update page signal, disable next button at the end, and return (PR #130)                                                                        |
| Reorder                 | `tuiReorder`                | Toggle enabled items, drag a v4 row via `tuiTileHandle`, and verify emitted item order (PR #131)                                                                               |
| Table                   | `tuiTable`                  | Check real v4 table size and rows, resize the table, and reactively remove a row (PR #132)                                                                                     |
| Confirm                 | `tuiConfirm`                | Open a real v4 confirmation, reject through Cancel, reopen and accept through Proceed, assert both Angular results (PR #134)                                                   |
| Toast                   | `tuiToast`                  | Open a real v4 toast, verify status role, positive appearance and message, dismiss via close action (PR #134)                                                                  |
| NotificationMiddle      | `tuiNotificationMiddle`     | Open the real v4 loading overlay, verify spinner/content, close with Escape and check completion (PR #135)                                                                     |
| PdfViewer               | `tuiPdfViewer`              | Open the real v4 PDF viewer portal with an isolated iframe; verify title, close button and Escape dismissal, and Angular completion state (PR #141; PDF contents not rendered) |
| BlockStatus             | `tuiBlockStatus`            | Verify projected image, heading and action; click action and update size/card state in the real v4 layout (PR #143)                                                            |
| Card                    | `tuiCard`                   | Verify real v4 large card spacing, collapsed CSS state, and restoration through Angular inputs (PR #143)                                                                       |
| Cell                    | `tuiCell`                   | Verify real v4 cell size and height transitions, restoration, and projected content (PR #145)                                                                                  |
| Header                  | `tuiHeader`                 | Verify real v4 header size transitions and restoration while retaining its projected heading (PR #145)                                                                         |
| AppBar                  | `tuiAppBar`                 | Verify real v4 left/right slot projection, action and size (PR #147)                                                                                                           |
| BlockDetails            | `tuiBlockDetails`           | Verify real v4 projected content updates and computed layout (PR #147)                                                                                                         |
| Form                    | `tuiForm`                   | Verify real v4 size, inherited button defaults and submit events (PR #147)                                                                                                     |
| ItemGroup               | `tuiItemGroup`              | Verify real v4 autoscroll and orientation (PR #147)                                                                                                                            |
| ProgressiveBlur         | `tuiProgressiveBlur`        | Verify twenty real v4 gradient steps (PR #147)                                                                                                                                 |
| SearchBar               | `tuiSearchBar`              | Verify real v4 search input, appearance transition and retained query (PR #150)                                                                                                |
| TabBar                  | `tuiTabBar`                 | Verify real v4 tab selection and skeleton count changes (PR #150)                                                                                                              |
| PullToRefresh           | `tuiPullToRefresh`          | Verify real v4 projected content and scroll reference integration, not touch gesture triggering (PR #150)                                                                      |
| BottomSheet             | `tuiBottomSheet`            | Verify snap stop changes and projected content (PR #153)                                                                                                                       |
| MobileCalendar          | `tuiMobileCalendar`         | Verify initialization and day selection (PR #152)                                                                                                                              |
| MobileCalendarDropdown  | `tuiMobileCalendarDropdown` | Verify real popup confirmation, dismissal and date model (PR #152)                                                                                                             |
| MobileCalendarSheet     | `tuiMobileCalendarSheet`    | Verify days and selected day update (PR #152)                                                                                                                                  |
| MobileDialog            | `tuiDialog`                 | Verify action indices and portal dismissal (PR #153)                                                                                                                           |
| SheetDialog             | `tuiSheetDialog`            | Verify real service portal opening and completion (PR #152)                                                                                                                    |
| SwipeAction             | `tuiSwipeActions`           | Verify projected action via programmatic scroll in touch context, not physical swipe (PR #153)                                                                                 |
| InputCard               | `tuiInputCard`              | Card mask and reactive model (PR #155)                                                                                                                                         |
| InputCardGroup          | `tuiInputCardGroup`         | Card number model and compact layout (PR #155)                                                                                                                                 |
| InputCvc                | `tuiTextfield`              | Three- and four-digit masks and reactive model (PR #155)                                                                                                                       |
| InputExpire             | `tuiTextfield`              | MM/YY formatting and reactive model (PR #155)                                                                                                                                  |
| ThumbnailCard           | `tuiThumbnailCard`          | Size changes and projected content (PR #155)                                                                                                                                   |
| DynamicHeader           | `tuiDynamicHeader`          | Verify real v4 projected content and scroll direction (PR #149)                                                                                                                |
| InputSearch             | `tuiInputSearch`            | Verify real v4 popup lifecycle, input value, Escape and result selection (PR #149)                                                                                             |
| Navigation              | `tuiNavigation`             | Verify real v4 aside expansion, restoration and projected navigation (PR #149)                                                                                                 |
| Search                  | `tuiSearch`                 | Verify real v4 native search input and query submission (PR #149)                                                                                                              |
| Preview                 | `tuiPreview`                | Mount a real v4 Preview with projected content and rotate it using the built-in action, checking computed transform (PR #137)                                                  |
| RoutableDialog          | `tuiRoutableDialog`         | Open a routed v4 dialog using real Angular Router and TuiDialogService; dismiss with Escape and verify return URL (PR #139)                                                    |
| Root                    | `tuiRoot`                   | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| Comment                 | `tuiComment`                | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| Compass                 | `tuiCompass`                | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| ElasticContainer        | `tuiElasticContainer`       | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| FloatingContainer       | `tuiFloatingContainer`      | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| Message                 | `tuiMessage`                | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| Pin                     | `tuiPin`                    | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| ShrinkWrap              | `tuiShrinkWrap`             | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| Slides                  | `tuiSlides`                 | Real v4 Angular fixture and Chromium browser behavior in PR #117                                                                                                               |
| Button                  | `tuiButton`                 | Click increments signal                                                                                                                                                        |
| Select                  | `tuiSelect`                 | Select option updates FormControl                                                                                                                                              |
| ComboBox                | `tuiComboBox`               | Fill and select update FormControl; one filtered option uses the native v4 Enter handler to avoid strict-mode blur clearing                                                    |
| Checkbox                | `tuiCheckbox`               | Check/uncheck update FormControl                                                                                                                                               |
| Radio                   | `tuiRadio`                  | Check updates FormControl                                                                                                                                                      |
| Switch                  | `tuiSwitch`                 | Toggle updates FormControl                                                                                                                                                     |
| Tabs                    | `tuiTabs`                   | Click activates the requested tab                                                                                                                                              |
| Segmented               | `tuiSegmented`              | Click switches active option                                                                                                                                                   |
| Textarea                | `tuiTextarea`               | Fill updates FormControl                                                                                                                                                       |
| Pagination              | `tuiPagination`             | Change page updates Angular index                                                                                                                                              |
| Stepper                 | `tuiStepper`                | Activate step updates Angular index                                                                                                                                            |
| InputNumber             | `tuiInputNumber`            | Fill updates numeric FormControl                                                                                                                                               |
| Link                    | `tuiLink`                   | Follow native anchor                                                                                                                                                           |
| Badge                   | `tuiBadge`                  | Check appearance and size                                                                                                                                                      |
| Chip                    | `tuiChip`                   | Check appearance                                                                                                                                                               |
| BadgeNotification       | `tuiBadgeNotification`      | Check count and size                                                                                                                                                           |
| Like                    | `tuiLike`                   | Toggle FormControl                                                                                                                                                             |
| Progress                | `tuiProgress`               | Check native progress and Angular state                                                                                                                                        |
| Loader                  | `tuiLoader`                 | Loading and idle states                                                                                                                                                        |
| Expand                  | `tuiExpand`                 | Open/close content                                                                                                                                                             |
| Avatar                  | `tuiAvatar`                 | v4-specific round class, size and content fallback                                                                                                                             |
| Textfield               | `tuiTextfield`              | Focus native v4 input                                                                                                                                                          |
| Calendar                | `tuiCalendar`               | Select a day in a real v4 calendar                                                                                                                                             |
| InputDate               | `tuiInputDate`              | Select a date from the owned v4 dropdown                                                                                                                                       |
| MultiSelect             | `tuiMultiSelect`            | Select multiple items through a real v4 portal                                                                                                                                 |
| Dialog                  | `tuiDialog`                 | Confirm and close a real v4 dialog via version-specific locators                                                                                                               |
| Accordion               | `tuiAccordion`              | Expand/collapse real v4 panels using its version-specific header and open state                                                                                                |
| Rating                  | `tuiRating`                 | Keyboard rating updates a FormControl                                                                                                                                          |
| Breadcrumbs             | `tuiBreadcrumbs`            | Render and follow projected links; check size                                                                                                                                  |
| InputTime               | `tuiInputTime`              | Enter HH:MM and validate the TuiTime FormControl                                                                                                                               |
| InputPhone              | `tuiInputPhone`             | Enter a masked phone number and check the normalized FormControl                                                                                                               |
| InputSlider             | `tuiInputSlider`            | Synchronize the typed number, slider and FormControl                                                                                                                           |
| InputDateRange          | `tuiInputDateRange`         | Select start/end days and assert the TuiDayRange FormControl                                                                                                                   |
| InputDateMulti          | `tuiInputDateMulti`         | Toggle a day and assert the TuiDay array FormControl                                                                                                                           |
| InputMonth              | `tuiInputMonth`             | Select a month and assert the TuiMonth FormControl                                                                                                                             |
| InputMonthRange         | `tuiInputMonthRange`        | Select the start/end months and assert the TuiMonthRange FormControl                                                                                                           |
| InputDateTime           | `tuiInputDateTime`          | Change the date and preserve the existing TuiTime in the FormControl                                                                                                           |
| InputYear               | `tuiInputYear`              | Fill a four-digit year and assert the numeric FormControl                                                                                                                      |
| InputRange              | `tuiInputRange`             | Update two numeric textfields and assert the tuple FormControl                                                                                                                 |
| InputChip               | `tuiInputChip`              | Add and remove a chip and assert the string[] FormControl                                                                                                                      |
| InputPin                | `tuiInputPin`               | Fill a four-digit PIN and assert the form value and four filled visual slots                                                                                                   |
| InputColor              | `tuiInputColor`             | Enter a HEX color and assert the Angular FormControl                                                                                                                           |
| InputInline             | `tuiInputInline`            | Enter text and assert the FormControl and DOM mirror                                                                                                                           |
| CalendarMonth           | `tuiCalendarMonth`          | Select a month and assert monthClick, rendered selection and Angular signal                                                                                                    |
| Counter                 | `tuiCounter`                | Increase, enforce max and decrease a real numeric FormControl                                                                                                                  |
| RadioList               | `tuiRadioList`              | Select a radio option and assert the string FormControl                                                                                                                        |
| Slider                  | `tuiSlider`                 | Use keyboard arrows to change a real numeric FormControl                                                                                                                       |
| Range                   | `tuiRange`                  | Adjust both thumbs by keyboard and assert the tuple FormControl                                                                                                                |
| CalendarRange           | `tuiCalendarRange`          | Select two dates in the standalone range and assert valueChange and DOM selection                                                                                              |
| SpinButton              | `tuiSpinButton`             | Navigate by arrows and buttons; assert disabled bounds and Angular signal                                                                                                      |
| Pager                   | `tuiPager`                  | Update the active page index and assert the DOM marker                                                                                                                         |
| DataListWrapper         | `tuiDataListWrapper`        | Select an option and verify loading with no options                                                                                                                            |
| DataList                | `tuiDataList`               | Focus and select a real option; verify disabled option and Angular signal                                                                                                      |
| Scrollbar               | `tuiScrollbar`              | Scroll real host to bottom/top and verify scroll position and visibility                                                                                                       |
| Carousel                | `tuiCarousel`               | Navigate real v4 horizontal wheel and assert Angular index and enabled slide                                                                                                   |
| LineClamp               | `tuiLineClamp`              | Change line count and assert CSS clamp and host max-height with content retained                                                                                               |
| Error                   | `tuiError`                  | Show and clear a validation message with the real v4 Angular signal                                                                                                            |
| Filter                  | `tuiFilter`                 | Toggle checkboxes, verify the FormControl array and disabled item                                                                                                              |
| Block                   | `tuiBlock`                  | Toggle a checkbox, assert Angular FormControl, size and disabled state                                                                                                         |
| Pulse                   | `tuiPulse`                  | Toggle playing state and assert the real v4 CSS class and signal                                                                                                               |
| Notification            | `tuiNotification`           | Change appearance and size on a real notification element                                                                                                                      |
| BadgedContent           | `tuiBadgedContent`          | Update top and remove bottom badge through Angular signals                                                                                                                     |
| ButtonLoading           | `tuiButtonLoading`          | Prevent click while loading and accept click after loading ends                                                                                                                |
| Status                  | `tuiStatus`                 | Update the status custom CSS property from an Angular signal                                                                                                                   |
| Icon                    | `tuiIcon`                   | Resolve v4 SVG icon URL and switch icons via Angular signal                                                                                                                    |
| Label                   | `tuiLabel`                  | Focus a linked native input and assert FormControl changes                                                                                                                     |
| Files                   | `tuiFiles`                  | Expand a collapsed group to show three projected file components                                                                                                               |
| Tree                    | `tuiTree`                   | Find nested tree nodes and verify a removed Angular node disappears                                                                                                            |

**Tested stack:** Angular 20.3.0, Taiga UI 4.106.0, Playwright 1.64.1, Node 24, Chromium. All 123 inventory components have a browser-verified scenario on this stack. Other behaviors and earlier/later Taiga UI 4.x releases require separate browser verification. Some v5-only components may not exist in v4; the 133-item website catalog inventories **v5**, not v4.

## v4 component inventory

The [v4 source inventory](taiga-v4-inventory.md) lists 123 real Taiga UI v4 component directories (not directives or legacy controls). The [public documentation](https://splincode-taiga-labs.github.io/taiga-ui-playwright/) includes a separate v4 coverage matrix for this inventory. **A mapped helper does not mean its v4 behavior was verified.**

## Consumer usage

```ts
import {tuiSelect, tuiCheckbox, tuiTabs} from '@taiga-ui-labs/playwright/v4';

const country = tuiSelect(page.getByTestId('country-field'));
await country.selectOption('Estonia');

await tuiCheckbox(page.getByTestId('terms')).check();
await tuiTabs(page.getByTestId('tabs')).select('Details');
```

## Verify changes

```sh
npm ci
npm run build
npm run test:pack
npm run test:compat
npm run build:docs:pages
```

When implementing another v4 harness, first add its **actual v4 component** to `integration/angular-app-v4/src/app.ts`, then a `compatibility/v4.spec.ts` test asserting the resulting Angular state or DOM. Run that same workspace in the v4 Playwright CI project; only then add the helper to this table. Do not deploy the fixture HTML to GitHub Pages. Do not infer compatibility solely from an exported TypeScript symbol or a passing v5 test.

The v5 entrypoint `@taiga-ui-labs/playwright` is unchanged. This library is independent of Taiga UI and not an officially supported Taiga UI package.
