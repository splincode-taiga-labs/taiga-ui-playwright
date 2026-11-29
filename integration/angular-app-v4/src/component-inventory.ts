/** Source snapshot: Taiga UI v4.x component directories; not a browser support claim. */
export interface V4Component {
    readonly group: 'Core' | 'Kit' | 'Mobile' | 'Layout' | 'Table' | 'Commerce';
    readonly name: string;
    readonly path: string;
    readonly helper: string | null;
    readonly verified: boolean;
}

export const V4_COMPONENTS: readonly V4Component[] = [
    {
        "group": "Core",
        "name": "alert",
        "path": "projects/core/components/alert",
        "helper": "tuiAlert",
        "verified": true
    },
    {
        "group": "Core",
        "name": "button",
        "path": "projects/core/components/button",
        "helper": "tuiButton",
        "verified": true
    },
    {
        "group": "Core",
        "name": "calendar",
        "path": "projects/core/components/calendar",
        "helper": "tuiCalendar",
        "verified": true
    },
    {
        "group": "Core",
        "name": "data-list",
        "path": "projects/core/components/data-list",
        "helper": "tuiDataList",
        "verified": true
    },
    {
        "group": "Core",
        "name": "dialog",
        "path": "projects/core/components/dialog",
        "helper": "tuiDialog",
        "verified": true
    },
    {
        "group": "Core",
        "name": "error",
        "path": "projects/core/components/error",
        "helper": "tuiError",
        "verified": true
    },
    {
        "group": "Core",
        "name": "expand",
        "path": "projects/core/components/expand",
        "helper": "tuiExpand",
        "verified": true
    },
    {
        "group": "Core",
        "name": "fullscreen",
        "path": "projects/core/components/fullscreen",
        "helper": "tuiFullscreen",
        "verified": true
    },
    {
        "group": "Core",
        "name": "icon",
        "path": "projects/core/components/icon",
        "helper": "tuiIcon",
        "verified": true
    },
    {
        "group": "Core",
        "name": "label",
        "path": "projects/core/components/label",
        "helper": "tuiLabel",
        "verified": true
    },
    {
        "group": "Core",
        "name": "link",
        "path": "projects/core/components/link",
        "helper": "tuiLink",
        "verified": true
    },
    {
        "group": "Core",
        "name": "loader",
        "path": "projects/core/components/loader",
        "helper": "tuiLoader",
        "verified": true
    },
    {
        "group": "Core",
        "name": "notification",
        "path": "projects/core/components/notification",
        "helper": "tuiNotification",
        "verified": true
    },
    {
        "group": "Core",
        "name": "root",
        "path": "projects/core/components/root",
        "helper": "tuiRoot",
        "verified": true
    },
    {
        "group": "Core",
        "name": "scrollbar",
        "path": "projects/core/components/scrollbar",
        "helper": "tuiScrollbar",
        "verified": true
    },
    {
        "group": "Core",
        "name": "spin-button",
        "path": "projects/core/components/spin-button",
        "helper": "tuiSpinButton",
        "verified": true
    },
    {
        "group": "Core",
        "name": "textfield",
        "path": "projects/core/components/textfield",
        "helper": "tuiTextfield",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "accordion",
        "path": "projects/kit/components/accordion",
        "helper": "tuiAccordion",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "action-bar",
        "path": "projects/kit/components/action-bar",
        "helper": "tuiActionBar",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "avatar",
        "path": "projects/kit/components/avatar",
        "helper": "tuiAvatar",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "badge",
        "path": "projects/kit/components/badge",
        "helper": "tuiBadge",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "badge-notification",
        "path": "projects/kit/components/badge-notification",
        "helper": "tuiBadgeNotification",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "badged-content",
        "path": "projects/kit/components/badged-content",
        "helper": "tuiBadgedContent",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "block",
        "path": "projects/kit/components/block",
        "helper": "tuiBlock",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "breadcrumbs",
        "path": "projects/kit/components/breadcrumbs",
        "helper": "tuiBreadcrumbs",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "button-loading",
        "path": "projects/kit/components/button-loading",
        "helper": "tuiButtonLoading",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "calendar-month",
        "path": "projects/kit/components/calendar-month",
        "helper": "tuiCalendarMonth",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "calendar-range",
        "path": "projects/kit/components/calendar-range",
        "helper": "tuiCalendarRange",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "carousel",
        "path": "projects/kit/components/carousel",
        "helper": "tuiCarousel",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "checkbox",
        "path": "projects/kit/components/checkbox",
        "helper": "tuiCheckbox",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "chip",
        "path": "projects/kit/components/chip",
        "helper": "tuiChip",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "combo-box",
        "path": "projects/kit/components/combo-box",
        "helper": "tuiComboBox",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "comment",
        "path": "projects/kit/components/comment",
        "helper": "tuiComment",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "compass",
        "path": "projects/kit/components/compass",
        "helper": "tuiCompass",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "confirm",
        "path": "projects/kit/components/confirm",
        "helper": "tuiConfirm",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "counter",
        "path": "projects/kit/components/counter",
        "helper": "tuiCounter",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "data-list-wrapper",
        "path": "projects/kit/components/data-list-wrapper",
        "helper": "tuiDataListWrapper",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "drawer",
        "path": "projects/kit/components/drawer",
        "helper": "tuiDrawer",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "elastic-container",
        "path": "projects/kit/components/elastic-container",
        "helper": "tuiElasticContainer",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "files",
        "path": "projects/kit/components/files",
        "helper": "tuiFiles",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "filter",
        "path": "projects/kit/components/filter",
        "helper": "tuiFilter",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "floating-container",
        "path": "projects/kit/components/floating-container",
        "helper": "tuiFloatingContainer",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-chip",
        "path": "projects/kit/components/input-chip",
        "helper": "tuiInputChip",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-color",
        "path": "projects/kit/components/input-color",
        "helper": "tuiInputColor",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-date",
        "path": "projects/kit/components/input-date",
        "helper": "tuiInputDate",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-date-multi",
        "path": "projects/kit/components/input-date-multi",
        "helper": "tuiInputDateMulti",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-date-range",
        "path": "projects/kit/components/input-date-range",
        "helper": "tuiInputDateRange",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-date-time",
        "path": "projects/kit/components/input-date-time",
        "helper": "tuiInputDateTime",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-inline",
        "path": "projects/kit/components/input-inline",
        "helper": "tuiInputInline",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-month",
        "path": "projects/kit/components/input-month",
        "helper": "tuiInputMonth",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-month-range",
        "path": "projects/kit/components/input-month-range",
        "helper": "tuiInputMonthRange",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-number",
        "path": "projects/kit/components/input-number",
        "helper": "tuiInputNumber",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-password",
        "path": "projects/kit/components/input-password",
        "helper": "tuiTextfield",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-phone",
        "path": "projects/kit/components/input-phone",
        "helper": "tuiInputPhone",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-phone-international",
        "path": "projects/kit/components/input-phone-international",
        "helper": "tuiInternationalPhone",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-pin",
        "path": "projects/kit/components/input-pin",
        "helper": "tuiInputPin",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-range",
        "path": "projects/kit/components/input-range",
        "helper": "tuiInputRange",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-slider",
        "path": "projects/kit/components/input-slider",
        "helper": "tuiInputSlider",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-time",
        "path": "projects/kit/components/input-time",
        "helper": "tuiInputTime",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "input-year",
        "path": "projects/kit/components/input-year",
        "helper": "tuiInputYear",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "items-with-more",
        "path": "projects/kit/components/items-with-more",
        "helper": "tuiItemsWithMore",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "like",
        "path": "projects/kit/components/like",
        "helper": "tuiLike",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "line-clamp",
        "path": "projects/kit/components/line-clamp",
        "helper": "tuiLineClamp",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "message",
        "path": "projects/kit/components/message",
        "helper": "tuiMessage",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "multi-select",
        "path": "projects/kit/components/multi-select",
        "helper": "tuiMultiSelect",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "notification-middle",
        "path": "projects/kit/components/notification-middle",
        "helper": "tuiNotificationMiddle",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "pager",
        "path": "projects/kit/components/pager",
        "helper": "tuiPager",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "pagination",
        "path": "projects/kit/components/pagination",
        "helper": "tuiPagination",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "pdf-viewer",
        "path": "projects/kit/components/pdf-viewer",
        "helper": "tuiPdfViewer",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "pin",
        "path": "projects/kit/components/pin",
        "helper": "tuiPin",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "preview",
        "path": "projects/kit/components/preview",
        "helper": "tuiPreview",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "progress",
        "path": "projects/kit/components/progress",
        "helper": "tuiProgress",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "pulse",
        "path": "projects/kit/components/pulse",
        "helper": "tuiPulse",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "push",
        "path": "projects/kit/components/push",
        "helper": "tuiPush",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "radio",
        "path": "projects/kit/components/radio",
        "helper": "tuiRadio",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "radio-list",
        "path": "projects/kit/components/radio-list",
        "helper": "tuiRadioList",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "range",
        "path": "projects/kit/components/range",
        "helper": "tuiRange",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "rating",
        "path": "projects/kit/components/rating",
        "helper": "tuiRating",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "routable-dialog",
        "path": "projects/kit/components/routable-dialog",
        "helper": "tuiRoutableDialog",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "segmented",
        "path": "projects/kit/components/segmented",
        "helper": "tuiSegmented",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "select",
        "path": "projects/kit/components/select",
        "helper": "tuiSelect",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "shrink-wrap",
        "path": "projects/kit/components/shrink-wrap",
        "helper": "tuiShrinkWrap",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "slider",
        "path": "projects/kit/components/slider",
        "helper": "tuiSlider",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "slides",
        "path": "projects/kit/components/slides",
        "helper": "tuiSlides",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "status",
        "path": "projects/kit/components/status",
        "helper": "tuiStatus",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "stepper",
        "path": "projects/kit/components/stepper",
        "helper": "tuiStepper",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "switch",
        "path": "projects/kit/components/switch",
        "helper": "tuiSwitch",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "tabs",
        "path": "projects/kit/components/tabs",
        "helper": "tuiTabs",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "textarea",
        "path": "projects/kit/components/textarea",
        "helper": "tuiTextarea",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "tiles",
        "path": "projects/kit/components/tiles",
        "helper": "tuiTiles",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "toast",
        "path": "projects/kit/components/toast",
        "helper": "tuiToast",
        "verified": true
    },
    {
        "group": "Kit",
        "name": "tree",
        "path": "projects/kit/components/tree",
        "helper": "tuiTree",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "bottom-sheet",
        "path": "projects/addon-mobile/components/bottom-sheet",
        "helper": "tuiBottomSheet",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "mobile-calendar",
        "path": "projects/addon-mobile/components/mobile-calendar",
        "helper": "tuiMobileCalendar",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "mobile-calendar-dropdown",
        "path": "projects/addon-mobile/components/mobile-calendar-dropdown",
        "helper": "tuiMobileCalendarDropdown",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "mobile-calendar-sheet",
        "path": "projects/addon-mobile/components/mobile-calendar-sheet",
        "helper": "tuiMobileCalendarSheet",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "mobile-dialog",
        "path": "projects/addon-mobile/components/mobile-dialog",
        "helper": "tuiDialog",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "pull-to-refresh",
        "path": "projects/addon-mobile/components/pull-to-refresh",
        "helper": "tuiPullToRefresh",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "search-bar",
        "path": "projects/addon-mobile/components/search-bar",
        "helper": "tuiSearchBar",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "sheet-dialog",
        "path": "projects/addon-mobile/components/sheet-dialog",
        "helper": "tuiSheetDialog",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "swipe-action",
        "path": "projects/addon-mobile/components/swipe-action",
        "helper": "tuiSwipeActions",
        "verified": true
    },
    {
        "group": "Mobile",
        "name": "tab-bar",
        "path": "projects/addon-mobile/components/tab-bar",
        "helper": "tuiTabBar",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "app-bar",
        "path": "projects/layout/components/app-bar",
        "helper": "tuiAppBar",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "block-details",
        "path": "projects/layout/components/block-details",
        "helper": "tuiBlockDetails",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "block-status",
        "path": "projects/layout/components/block-status",
        "helper": "tuiBlockStatus",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "card",
        "path": "projects/layout/components/card",
        "helper": "tuiCard",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "cell",
        "path": "projects/layout/components/cell",
        "helper": "tuiCell",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "dynamic-header",
        "path": "projects/layout/components/dynamic-header",
        "helper": "tuiDynamicHeader",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "form",
        "path": "projects/layout/components/form",
        "helper": "tuiForm",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "header",
        "path": "projects/layout/components/header",
        "helper": "tuiHeader",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "input-search",
        "path": "projects/layout/components/input-search",
        "helper": "tuiInputSearch",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "item-group",
        "path": "projects/layout/components/item-group",
        "helper": "tuiItemGroup",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "navigation",
        "path": "projects/layout/components/navigation",
        "helper": "tuiNavigation",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "progressive-blur",
        "path": "projects/layout/components/progressive-blur",
        "helper": "tuiProgressiveBlur",
        "verified": true
    },
    {
        "group": "Layout",
        "name": "search",
        "path": "projects/layout/components/search",
        "helper": "tuiSearch",
        "verified": true
    },
    {
        "group": "Table",
        "name": "reorder",
        "path": "projects/addon-table/components/reorder",
        "helper": "tuiReorder",
        "verified": true
    },
    {
        "group": "Table",
        "name": "table",
        "path": "projects/addon-table/components/table",
        "helper": "tuiTable",
        "verified": true
    },
    {
        "group": "Table",
        "name": "table-pagination",
        "path": "projects/addon-table/components/table-pagination",
        "helper": "tuiTablePagination",
        "verified": true
    },
    {
        "group": "Commerce",
        "name": "input-card",
        "path": "projects/addon-commerce/components/input-card",
        "helper": "tuiInputCard",
        "verified": true
    },
    {
        "group": "Commerce",
        "name": "input-card-group",
        "path": "projects/addon-commerce/components/input-card-group",
        "helper": "tuiInputCardGroup",
        "verified": true
    },
    {
        "group": "Commerce",
        "name": "input-cvc",
        "path": "projects/addon-commerce/components/input-cvc",
        "helper": "tuiTextfield",
        "verified": true
    },
    {
        "group": "Commerce",
        "name": "input-expire",
        "path": "projects/addon-commerce/components/input-expire",
        "helper": "tuiTextfield",
        "verified": true
    },
    {
        "group": "Commerce",
        "name": "thumbnail-card",
        "path": "projects/addon-commerce/components/thumbnail-card",
        "helper": "tuiThumbnailCard",
        "verified": true
    }
];
