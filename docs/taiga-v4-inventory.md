# Taiga UI v4.x component inventory

Derived from the [upstream `v4.x` branch](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects), not from the current v5 catalog. This is a snapshot of **123 component directories** in Core, Kit, Mobile, Layout, Table and Commerce. It excludes standalone directives, pipes, legacy and experimental packages. Source directory availability may differ between early and late 4.x releases.

Only **118 components are browser-verified** on **Taiga UI 4.106.0**, Angular 20.3.0 and Chromium. The other **5** source directories are not verified by this v4 browser suite. See [tested behaviors](taiga-v4-coverage.md) and the [versioned documentation matrix](https://splincode-taiga-labs.github.io/taiga-ui-playwright/). The real v4 fixture remains in CI only.

A mapped harness indicates a name-based link to the package's public API, **not** that the corresponding v4 DOM contract works. A dash means no unambiguous direct mapping was found.

| Package | v4 component | Mapped harness | v4 browser result |
| --- | --- | --- | --- |
| Core | [`alert`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/alert) | `tuiAlert` | Verified on 4.106 |
| Core | [`button`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/button) | `tuiButton` | Verified on 4.106 |
| Core | [`calendar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/calendar) | `tuiCalendar` | Verified on 4.106 |
| Core | [`data-list`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/data-list) | `tuiDataList` | Verified on 4.106 |
| Core | [`dialog`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/dialog) | `tuiDialog` | Verified on 4.106 |
| Core | [`error`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/error) | `tuiError` | Verified on 4.106 |
| Core | [`expand`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/expand) | `tuiExpand` | Verified on 4.106 |
| Core | [`fullscreen`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/fullscreen) | `tuiFullscreen` | Verified on 4.106 |
| Core | [`icon`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/icon) | `tuiIcon` | Verified on 4.106 |
| Core | [`label`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/label) | `tuiLabel` | Verified on 4.106 |
| Core | [`link`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/link) | `tuiLink` | Verified on 4.106 |
| Core | [`loader`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/loader) | `tuiLoader` | Verified on 4.106 |
| Core | [`notification`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/notification) | `tuiNotification` | Verified on 4.106 |
| Core | [`root`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/root) | `tuiRoot` | Verified on 4.106 |
| Core | [`scrollbar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/scrollbar) | `tuiScrollbar` | Verified on 4.106 |
| Core | [`spin-button`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/spin-button) | `tuiSpinButton` | Verified on 4.106 |
| Core | [`textfield`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/core/components/textfield) | `tuiTextfield` | Verified on 4.106 |
| Kit | [`accordion`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/accordion) | `tuiAccordion` | Verified on 4.106 |
| Kit | [`action-bar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/action-bar) | `tuiActionBar` | Verified on 4.106 |
| Kit | [`avatar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/avatar) | `tuiAvatar` | Verified on 4.106 |
| Kit | [`badge`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/badge) | `tuiBadge` | Verified on 4.106 |
| Kit | [`badge-notification`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/badge-notification) | `tuiBadgeNotification` | Verified on 4.106 |
| Kit | [`badged-content`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/badged-content) | `tuiBadgedContent` | Verified on 4.106 |
| Kit | [`block`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/block) | `tuiBlock` | Verified on 4.106 |
| Kit | [`breadcrumbs`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/breadcrumbs) | `tuiBreadcrumbs` | Verified on 4.106 |
| Kit | [`button-loading`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/button-loading) | `tuiButtonLoading` | Verified on 4.106 |
| Kit | [`calendar-month`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/calendar-month) | `tuiCalendarMonth` | Verified on 4.106 |
| Kit | [`calendar-range`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/calendar-range) | `tuiCalendarRange` | Verified on 4.106 |
| Kit | [`carousel`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/carousel) | `tuiCarousel` | Verified on 4.106 |
| Kit | [`checkbox`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/checkbox) | `tuiCheckbox` | Verified on 4.106 |
| Kit | [`chip`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/chip) | `tuiChip` | Verified on 4.106 |
| Kit | [`combo-box`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/combo-box) | `tuiComboBox` | Verified on 4.106 |
| Kit | [`comment`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/comment) | `tuiComment` | Verified on 4.106 |
| Kit | [`compass`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/compass) | `tuiCompass` | Verified on 4.106 |
| Kit | [`confirm`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/confirm) | `tuiConfirm` | Verified on 4.106 |
| Kit | [`counter`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/counter) | `tuiCounter` | Verified on 4.106 |
| Kit | [`data-list-wrapper`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/data-list-wrapper) | `tuiDataListWrapper` | Verified on 4.106 |
| Kit | [`drawer`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/drawer) | `tuiDrawer` | Verified on 4.106 |
| Kit | [`elastic-container`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/elastic-container) | `tuiElasticContainer` | Verified on 4.106 |
| Kit | [`files`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/files) | `tuiFiles` | Verified on 4.106 |
| Kit | [`filter`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/filter) | `tuiFilter` | Verified on 4.106 |
| Kit | [`floating-container`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/floating-container) | `tuiFloatingContainer` | Verified on 4.106 |
| Kit | [`input-chip`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-chip) | `tuiInputChip` | Verified on 4.106 |
| Kit | [`input-color`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-color) | `tuiInputColor` | Verified on 4.106 |
| Kit | [`input-date`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-date) | `tuiInputDate` | Verified on 4.106 |
| Kit | [`input-date-multi`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-date-multi) | `tuiInputDateMulti` | Verified on 4.106 |
| Kit | [`input-date-range`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-date-range) | `tuiInputDateRange` | Verified on 4.106 |
| Kit | [`input-date-time`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-date-time) | `tuiInputDateTime` | Verified on 4.106 |
| Kit | [`input-inline`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-inline) | `tuiInputInline` | Verified on 4.106 |
| Kit | [`input-month`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-month) | `tuiInputMonth` | Verified on 4.106 |
| Kit | [`input-month-range`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-month-range) | `tuiInputMonthRange` | Verified on 4.106 |
| Kit | [`input-number`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-number) | `tuiInputNumber` | Verified on 4.106 |
| Kit | [`input-password`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-password) | — | Verified on 4.106 |
| Kit | [`input-phone`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-phone) | `tuiInputPhone` | Verified on 4.106 |
| Kit | [`input-phone-international`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-phone-international) | `tuiInternationalPhone` | Verified on 4.106 |
| Kit | [`input-pin`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-pin) | `tuiInputPin` | Verified on 4.106 |
| Kit | [`input-range`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-range) | `tuiInputRange` | Verified on 4.106 |
| Kit | [`input-slider`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-slider) | `tuiInputSlider` | Verified on 4.106 |
| Kit | [`input-time`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-time) | `tuiInputTime` | Verified on 4.106 |
| Kit | [`input-year`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/input-year) | `tuiInputYear` | Verified on 4.106 |
| Kit | [`items-with-more`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/items-with-more) | `tuiItemsWithMore` | Verified on 4.106 |
| Kit | [`like`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/like) | `tuiLike` | Verified on 4.106 |
| Kit | [`line-clamp`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/line-clamp) | `tuiLineClamp` | Verified on 4.106 |
| Kit | [`message`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/message) | `tuiMessage` | Verified on 4.106 |
| Kit | [`multi-select`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/multi-select) | `tuiMultiSelect` | Verified on 4.106 |
| Kit | [`notification-middle`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/notification-middle) | `tuiNotificationMiddle` | Verified on 4.106 |
| Kit | [`pager`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/pager) | `tuiPager` | Verified on 4.106 |
| Kit | [`pagination`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/pagination) | `tuiPagination` | Verified on 4.106 |
| Kit | [`pdf-viewer`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/pdf-viewer) | `tuiPdfViewer` | Verified on 4.106 |
| Kit | [`pin`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/pin) | `tuiPin` | Verified on 4.106 |
| Kit | [`preview`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/preview) | `tuiPreview` | Verified on 4.106 |
| Kit | [`progress`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/progress) | `tuiProgress` | Verified on 4.106 |
| Kit | [`pulse`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/pulse) | `tuiPulse` | Verified on 4.106 |
| Kit | [`push`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/push) | `tuiPush` | Verified on 4.106 |
| Kit | [`radio`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/radio) | `tuiRadio` | Verified on 4.106 |
| Kit | [`radio-list`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/radio-list) | `tuiRadioList` | Verified on 4.106 |
| Kit | [`range`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/range) | `tuiRange` | Verified on 4.106 |
| Kit | [`rating`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/rating) | `tuiRating` | Verified on 4.106 |
| Kit | [`routable-dialog`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/routable-dialog) | `tuiRoutableDialog` | Verified on 4.106 |
| Kit | [`segmented`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/segmented) | `tuiSegmented` | Verified on 4.106 |
| Kit | [`select`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/select) | `tuiSelect` | Verified on 4.106 |
| Kit | [`shrink-wrap`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/shrink-wrap) | `tuiShrinkWrap` | Verified on 4.106 |
| Kit | [`slider`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/slider) | `tuiSlider` | Verified on 4.106 |
| Kit | [`slides`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/slides) | `tuiSlides` | Verified on 4.106 |
| Kit | [`status`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/status) | `tuiStatus` | Verified on 4.106 |
| Kit | [`stepper`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/stepper) | `tuiStepper` | Verified on 4.106 |
| Kit | [`switch`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/switch) | `tuiSwitch` | Verified on 4.106 |
| Kit | [`tabs`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/tabs) | `tuiTabs` | Verified on 4.106 |
| Kit | [`textarea`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/textarea) | `tuiTextarea` | Verified on 4.106 |
| Kit | [`tiles`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/tiles) | `tuiTiles` | Verified on 4.106 |
| Kit | [`toast`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/toast) | `tuiToast` | Verified on 4.106 |
| Kit | [`tree`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/kit/components/tree) | `tuiTree` | Verified on 4.106 |
| Mobile | [`bottom-sheet`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/bottom-sheet) | `tuiBottomSheet` | Verified on 4.106 |
| Mobile | [`mobile-calendar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/mobile-calendar) | `tuiMobileCalendar` | Verified on 4.106 |
| Mobile | [`mobile-calendar-dropdown`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/mobile-calendar-dropdown) | `tuiMobileCalendarDropdown` | Verified on 4.106 |
| Mobile | [`mobile-calendar-sheet`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/mobile-calendar-sheet) | `tuiMobileCalendarSheet` | Verified on 4.106 |
| Mobile | [`mobile-dialog`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/mobile-dialog) | `tuiDialog` | Verified on 4.106 |
| Mobile | [`pull-to-refresh`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/pull-to-refresh) | `tuiPullToRefresh` | Verified on 4.106 |
| Mobile | [`search-bar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/search-bar) | `tuiSearchBar` | Verified on 4.106 |
| Mobile | [`sheet-dialog`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/sheet-dialog) | `tuiSheetDialog` | Verified on 4.106 |
| Mobile | [`swipe-action`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/swipe-action) | `tuiSwipeActions` | Verified on 4.106 |
| Mobile | [`tab-bar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-mobile/components/tab-bar) | `tuiTabBar` | Verified on 4.106 |
| Layout | [`app-bar`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/app-bar) | `tuiAppBar` | Verified on 4.106 |
| Layout | [`block-details`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/block-details) | `tuiBlockDetails` | Verified on 4.106 |
| Layout | [`block-status`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/block-status) | `tuiBlockStatus` | Verified on 4.106 |
| Layout | [`card`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/card) | `tuiCard` | Verified on 4.106 |
| Layout | [`cell`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/cell) | `tuiCell` | Verified on 4.106 |
| Layout | [`dynamic-header`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/dynamic-header) | `tuiDynamicHeader` | Verified on 4.106 |
| Layout | [`form`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/form) | `tuiForm` | Verified on 4.106 |
| Layout | [`header`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/header) | `tuiHeader` | Verified on 4.106 |
| Layout | [`input-search`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/input-search) | `tuiInputSearch` | Verified on 4.106 |
| Layout | [`item-group`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/item-group) | `tuiItemGroup` | Verified on 4.106 |
| Layout | [`navigation`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/navigation) | `tuiNavigation` | Verified on 4.106 |
| Layout | [`progressive-blur`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/progressive-blur) | `tuiProgressiveBlur` | Verified on 4.106 |
| Layout | [`search`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/layout/components/search) | `tuiSearch` | Verified on 4.106 |
| Table | [`reorder`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-table/components/reorder) | `tuiReorder` | Verified on 4.106 |
| Table | [`table`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-table/components/table) | `tuiTable` | Verified on 4.106 |
| Table | [`table-pagination`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-table/components/table-pagination) | `tuiTablePagination` | Verified on 4.106 |
| Commerce | [`input-card`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-commerce/components/input-card) | `tuiInputCard` | Not verified |
| Commerce | [`input-card-group`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-commerce/components/input-card-group) | `tuiInputCardGroup` | Not verified |
| Commerce | [`input-cvc`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-commerce/components/input-cvc) | — | Not verified |
| Commerce | [`input-expire`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-commerce/components/input-expire) | — | Not verified |
| Commerce | [`thumbnail-card`](https://github.com/taiga-family/taiga-ui/tree/v4.x/projects/addon-commerce/components/thumbnail-card) | `tuiThumbnailCard` | Not verified |

The separate 133-item website matrix represents Taiga UI **v5**, not this v4 source inventory.
