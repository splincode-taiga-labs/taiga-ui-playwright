import {HARNESS_CATALOG, IMPLEMENTATIONS} from './harness-catalog';

const SOURCES: Readonly<Record<string, string>> = {
    'kit/fullscreen': 'remaining-platform-harnesses.ts',
    'kit/routable-dialog': 'remaining-platform-harnesses.ts',
    'layout/dynamic-header': 'remaining-platform-harnesses.ts',
    'layout/navigation': 'remaining-platform-harnesses.ts',
    'layout/pdf-viewer': 'remaining-platform-harnesses.ts',
    'mobile/mobile-calendar-dropdown': 'remaining-platform-harnesses.ts',
    'mobile/pull-to-refresh': 'remaining-platform-harnesses.ts',
    'mobile/sheet-dialog': 'remaining-platform-harnesses.ts',
    'portals/alert': 'remaining-portals-harnesses.ts',
    'portals/dropdown': 'remaining-portals-harnesses.ts',
    'portals/hint': 'remaining-portals-harnesses.ts',
    'portals/modal': 'remaining-portals-harnesses.ts',
    'portals/popup': 'remaining-portals-harnesses.ts',
    'kit/files': 'remaining-kit-harnesses.ts',
    'kit/tree': 'remaining-kit-harnesses.ts',
    'kit/input-phone-international': 'remaining-kit-harnesses.ts',
    'kit/notification-middle': 'remaining-kit-harnesses.ts',
    'kit/preview': 'remaining-kit-harnesses.ts',
    'kit/push': 'remaining-kit-harnesses.ts',
    'commerce/input-card': 'commerce-table-harnesses.ts',
    'commerce/input-card-group': 'commerce-table-harnesses.ts',
    'commerce/thumbnail-card': 'commerce-table-harnesses.ts',
    'table/reorder': 'commerce-table-harnesses.ts',
    'table/table': 'commerce-table-harnesses.ts',
    'table/table-pagination': 'commerce-table-harnesses.ts',
    'mobile/bottom-sheet': 'remaining-mobile-harnesses.ts',
    'mobile/keypad': 'remaining-mobile-harnesses.ts',
    'mobile/mobile-calendar': 'remaining-mobile-harnesses.ts',
    'mobile/mobile-calendar-sheet': 'remaining-mobile-harnesses.ts',
    'mobile/search-bar': 'remaining-mobile-harnesses.ts',
    'mobile/swipe-actions': 'remaining-mobile-harnesses.ts',
    'mobile/tab-bar': 'remaining-mobile-harnesses.ts',
    'core/root': 'remaining-layout-harnesses.ts',
    'kit/comment': 'remaining-layout-harnesses.ts',
    'kit/message': 'remaining-layout-harnesses.ts',
    'kit/drawer': 'remaining-layout-harnesses.ts',
    'layout/header': 'remaining-layout-harnesses.ts',
    'layout/block-details': 'remaining-layout-harnesses.ts',
    'layout/surface': 'remaining-layout-harnesses.ts',
    'layout/search': 'remaining-layout-harnesses.ts',
    'layout/app-bar': 'remaining-layout-harnesses.ts',
    'layout/progressive-blur': 'remaining-layout-harnesses.ts',
    'layout/list': 'layout-transitions-harnesses.ts',
    'layout/slides': 'layout-transitions-harnesses.ts',
    'layout/elastic-container': 'layout-transitions-harnesses.ts',
    'layout/floating-container': 'layout-transitions-harnesses.ts',
    'portals/close': 'layout-transitions-harnesses.ts',
    'kit/confirm': 'portal-layout-harnesses.ts',
    'kit/toast': 'portal-layout-harnesses.ts',
    'layout/form': 'portal-layout-harnesses.ts',
    'layout/item-group': 'portal-layout-harnesses.ts',
    'kit/shrink-wrap': 'portal-layout-harnesses.ts',
    'core/notification': 'notification-layout-harnesses.ts',
    'kit/badged-content': 'notification-layout-harnesses.ts',
    'layout/block-status': 'notification-layout-harnesses.ts',
    'layout/card': 'notification-layout-harnesses.ts',
    'layout/input-search': 'notification-layout-harnesses.ts',
    'core/cell': 'layout-interaction-harnesses.ts',
    'core/label': 'layout-interaction-harnesses.ts',
    'core/title': 'layout-interaction-harnesses.ts',
    'kit/items-with-more': 'layout-interaction-harnesses.ts',
    'kit/tiles': 'layout-interaction-harnesses.ts',
    'core/icon': 'visual-action-harnesses.ts',
    'kit/filter': 'visual-action-harnesses.ts',
    'kit/action-bar': 'visual-action-harnesses.ts',
    'kit/pulse': 'visual-action-harnesses.ts',
    'kit/compass': 'visual-action-harnesses.ts',
    'kit/data-list-wrapper': 'kit-interaction-harnesses.ts',
    'kit/line-clamp': 'kit-interaction-harnesses.ts',
    'kit/block': 'kit-interaction-harnesses.ts',
    'kit/timeline': 'kit-interaction-harnesses.ts',
    'kit/input-month-range': 'kit-interaction-harnesses.ts',
    'core/error': 'core-behavior-harnesses.ts',
    'core/data-list': 'core-behavior-harnesses.ts',
    'core/textfield': 'core-behavior-harnesses.ts',
    'core/scrollbar': 'core-behavior-harnesses.ts',
    'core/carousel': 'core-behavior-harnesses.ts',
    'core/loader': 'visual-harnesses.ts',
    'kit/avatar': 'visual-harnesses.ts',
    'kit/badge-notification': 'visual-harnesses.ts',
    'kit/status': 'visual-harnesses.ts',
    'kit/breadcrumbs': 'visual-harnesses.ts',
    'kit/select': 'select.ts',
    'kit/combo-box': 'combo-box.ts',
    'portals/dialog': 'dialog.ts',
    'core/button': 'basic-harnesses.ts',
    'core/checkbox': 'basic-harnesses.ts',
    'core/radio': 'basic-harnesses.ts',
    'core/input': 'basic-harnesses.ts',
    'kit/switch': 'basic-harnesses.ts',
    'kit/textarea': 'basic-harnesses.ts',
    'kit/tabs': 'basic-harnesses.ts',
    'kit/segmented': 'basic-harnesses.ts',
    'kit/accordion': 'basic-harnesses.ts',
    'kit/pagination': 'basic-harnesses.ts',
    'kit/stepper': 'basic-harnesses.ts',
    'kit/input-number': 'specialized-inputs.ts',
    'kit/input-phone': 'specialized-inputs.ts',
    'kit/input-pin': 'specialized-inputs.ts',
    'kit/input-color': 'specialized-inputs.ts',
    'kit/input-slider': 'specialized-inputs.ts',
    'core/slider': 'specialized-inputs.ts',
    'core/calendar': 'date-harnesses.ts',
    'kit/calendar-month': 'date-harnesses.ts',
    'kit/input-date': 'date-harnesses.ts',
    'kit/input-year': 'date-harnesses.ts',
    'kit/input-time': 'date-harnesses.ts',
    'kit/calendar-range': 'date-range-harnesses.ts',
    'kit/input-date-range': 'date-range-harnesses.ts',
    'kit/input-date-time': 'date-range-harnesses.ts',
    'kit/input-month': 'date-range-harnesses.ts',
    'kit/rating': 'interactive-widgets.ts',
    'kit/like': 'interactive-widgets.ts',
    'kit/copy': 'interactive-widgets.ts',
    'kit/input-chip': 'interactive-widgets.ts',
    'kit/progress': 'interactive-widgets.ts',
    'kit/counter': 'form-navigation.ts',
    'kit/radio-list': 'form-navigation.ts',
    'kit/input-inline': 'form-navigation.ts',
    'kit/range': 'form-navigation.ts',
    'core/expand': 'form-navigation.ts',
    'kit/multi-select': 'multi-fields.ts',
    'kit/input-date-multi': 'multi-fields.ts',
    'kit/input-range': 'multi-fields.ts',
    'core/spin-button': 'semantic-harnesses.ts',
    'kit/pincode': 'semantic-harnesses.ts',
    'kit/button-loading': 'semantic-harnesses.ts',
    'kit/pager': 'semantic-harnesses.ts',
    'core/link': 'semantic-harnesses.ts',
    'kit/chip': 'semantic-harnesses.ts',
    'kit/badge': 'semantic-harnesses.ts',
    'kit/pin': 'semantic-harnesses.ts',
    'kit/meter': 'semantic-harnesses.ts',
};

const ACTIONS: Readonly<Record<string, string>> = {
    'kit/fullscreen': 'await harness.expectRoot();',
    'kit/routable-dialog': "await harness.expectRouted('Routed dialog fixture');",
    'layout/dynamic-header': "await harness.expectTitle('Dynamic header content');",
    'layout/navigation': 'await harness.expectExpanded(true);',
    'layout/pdf-viewer': "await harness.expectPdf('Sample.pdf');",
    'mobile/mobile-calendar-dropdown': 'await harness.expectCalendar();',
    'mobile/pull-to-refresh':
        "await harness.expectContent('Pullable scrolling content');",
    'mobile/sheet-dialog': "await harness.expectSheet('Mobile sheet content');",
    'portals/alert': "await harness.expectAlert('Portal alert content');",
    'portals/dropdown': "await harness.expectMenuOption('Portal option');",
    'portals/hint': "await harness.expectHint('Manual hint text');",
    'portals/modal': "await harness.expectDialog('Modal panel');",
    'portals/popup': "await harness.expectPortalContent('popup');",
    'kit/files': 'await harness.expand();',
    'kit/tree': "await harness.expectNode('Initial tree node');",
    'kit/input-phone-international': "await harness.fill('+123456789');",
    'kit/notification-middle': 'await harness.dismiss();',
    'kit/preview': 'await harness.rotate();',
    'kit/push': 'await harness.close();',
    'commerce/input-card': "await harness.fillCard('4111111111111111');",
    'commerce/input-card-group': "await harness.fillNumber('4111111111111111');",
    'commerce/thumbnail-card': "await harness.expectSize('l');",
    'table/reorder': 'await harness.toggleFirst();',
    'table/table': "await harness.expectSize('s');",
    'table/table-pagination': 'await harness.nextPage();',
    'mobile/bottom-sheet': 'await harness.expectStops(2, true);',
    'mobile/keypad': "await harness.press('1');",
    'mobile/mobile-calendar': 'await harness.expectInitialized();',
    'mobile/mobile-calendar-sheet': 'await harness.expectDays();',
    'mobile/search-bar': "await harness.fill('needle');",
    'mobile/swipe-actions': "await harness.expectProjectedAction('Archive');",
    'mobile/tab-bar': "await harness.selectTab('Profile');",
    'core/root': "await tuiRoot(page.getByTestId('widget')).host.isVisible();",
    'kit/comment': "await tuiComment(page.getByTestId('widget')).host.isVisible();",
    'kit/message': "await tuiMessage(page.getByTestId('widget')).host.isVisible();",
    'kit/drawer': "await tuiDrawer(page.getByTestId('widget')).host.isVisible();",
    'layout/header': "await tuiHeader(page.getByTestId('widget')).host.isVisible();",
    'layout/block-details':
        "await tuiBlockDetails(page.getByTestId('widget')).host.isVisible();",
    'layout/surface': "await tuiSurface(page.getByTestId('widget')).host.isVisible();",
    'layout/search': "await tuiSearch(page.getByTestId('widget')).search('text');",
    'layout/app-bar': "await tuiAppBar(page.getByTestId('widget')).expectSize('l');",
    'layout/progressive-blur':
        "await tuiProgressiveBlur(page.getByTestId('widget')).host.isVisible();",
    'layout/list': "await harness.expectSize('s');",
    'layout/slides': "await harness.expectSlide('Slide beta');",
    'layout/elastic-container': 'await harness.expectHeightGreaterThan(100);',
    'layout/floating-container': "await harness.expectBackground('rgb(20, 40, 60)');",
    'portals/close': 'await harness.dismissByEscape();',
    'kit/confirm': 'await harness.decide(true);',
    'kit/toast': 'await harness.close();',
    'layout/form': 'await harness.submit();',
    'layout/item-group': 'await harness.clickLastAndExpectScroll();',
    'kit/shrink-wrap': 'await harness.expectMaxInlineSize(180);',
    'core/notification': "await harness.expectState('info', 's');",
    'kit/badged-content': "await harness.expectBadge('top', '2');",
    'layout/block-status': "await harness.clickAction('Restore results');",
    'layout/card': 'await harness.expectCollapsed(true);',
    'layout/input-search': "await harness.fill('Alpha');",
    'core/cell': "await harness.expectLayout('s', 'compact');",
    'core/label': 'await harness.focusInput();',
    'core/title': "await harness.expectSize('s');",
    'kit/items-with-more': "await harness.expectVisibleItems(['Alpha', 'Beta']);",
    'kit/tiles': 'await harness.drag(0, 1);',
    'core/icon': "await harness.expectIcon('search');",
    'kit/filter': "await harness.setChecked('Beta', true);",
    'kit/action-bar': "await harness.clickAction('Apply changes');",
    'kit/pulse': 'await harness.expectPlaying(true);',
    'kit/compass': 'await harness.expectDegrees(45);',
    'kit/data-list-wrapper': "await harness.selectOption('Beta');",
    'kit/line-clamp': 'await harness.expectLines(3);',
    'kit/block': 'await harness.setChecked(true);',
    'kit/timeline': 'await harness.moveStartOneStepRight();',
    'kit/input-month-range': 'await harness.selectRange(2, 4);',
    'core/error': "await harness.expectError('Invalid value');",
    'core/data-list': "await harness.select('Gamma');",
    'core/textfield': 'await harness.clear();',
    'core/scrollbar': 'await harness.scrollToBottom();',
    'core/carousel': 'await harness.moveNext();',
    'core/loader': 'await harness.expectLoading();',
    'kit/avatar': "await harness.expectShape('round');",
    'kit/badge-notification': 'await harness.expectCount(3);',
    'kit/status': "await harness.expectColor('lime');",
    'kit/breadcrumbs': "await harness.follow('Products');",
    'kit/select':
        "await harness.selectOption('Estonia');\nawait expect(harness.input).toHaveValue('Estonia');",
    'kit/combo-box':
        "await harness.fill('Tall');\nawait harness.selectOption('Tallinn');",
    'portals/dialog':
        'await expect(harness.title).toBeVisible();\nawait harness.close();',
    'core/button': 'await harness.click();',
    'core/checkbox': 'await harness.check();\nawait expect(harness.host).toBeChecked();',
    'core/radio': 'await harness.check();\nawait expect(harness.host).toBeChecked();',
    'core/input':
        "await harness.fill('Hello');\nawait expect(harness.input).toHaveValue('Hello');",
    'core/slider':
        'await harness.stepRight();\nexpect(await harness.value()).toBeGreaterThan(0);',
    'core/calendar': 'await harness.selectDay(15);',
    'core/expand': 'await harness.expectExpanded();',
    'kit/multi-select': "await harness.selectOption('Estonia');",
    'kit/input-date-multi': 'await harness.toggleDay(17);',
    'kit/input-range': 'await harness.setStart(30);\nawait harness.setEnd(70);',
    'core/spin-button': 'await harness.increase();',
    'kit/pincode': "await harness.enter('1234');",
    'kit/button-loading': 'await harness.expectLoading();',
    'kit/pager': 'await harness.expectIndex(0);',
    'core/link': 'await harness.follow();',
    'kit/chip': "await harness.expectAppearance('positive');",
    'kit/badge': "await harness.expectAppearanceAndSize('positive', 'm');",
    'kit/pin': 'await harness.expectOpen(true);',
    'kit/meter': 'await harness.expectValue(25);',
    'kit/calendar-month': 'await harness.selectMonth(0);',
    'kit/input-date': 'await harness.selectDay(15);',
    'kit/input-year': "await harness.fillYear('2026');",
    'kit/input-time': "await harness.fillTime('11:30');",
    'kit/calendar-range': 'await harness.selectRange(15, 17);',
    'kit/input-date-range': 'await harness.selectRange(15, 17);',
    'kit/input-date-time': 'await harness.selectDay(15);',
    'kit/input-month': 'await harness.selectMonth(0);',
    'kit/input-number': "await harness.fill('42');",
    'kit/input-phone': "await harness.fill('9991234567');",
    'kit/input-pin': "await harness.fill('1234');",
    'kit/input-color': "await harness.fill('#112233');",
    'kit/input-slider': "await harness.fill('65');",
    'kit/switch': 'await harness.setChecked(true);',
    'kit/textarea': "await harness.fill('A useful note');",
    'kit/tabs': "await harness.select('Details');",
    'kit/segmented': "await harness.select('Week');",
    'kit/accordion': "await harness.expand('Shipping');",
    'kit/pagination': 'await harness.goTo(2);',
    'kit/stepper': "await harness.activate('Shipping');",
    'kit/rating': 'await harness.rate(4);',
    'kit/like': 'await harness.setLiked(true);',
    'kit/copy': 'await harness.copy();',
    'kit/input-chip': "await harness.add('Alpha');",
    'kit/progress': 'await harness.expectValue(25);',
    'kit/counter': 'await harness.increase();',
    'kit/radio-list': "await harness.select('Medium');",
    'kit/input-inline': "await harness.fill('Edited inline');",
    'kit/range': 'await harness.stepStartRight();',
};

export interface HarnessReference {
    readonly id: string;
    readonly name: string;
    readonly category: string;
    readonly api: string;
    readonly sourceFile: string;
    readonly route: string;
}

export const HARNESS_REFERENCES: readonly HarnessReference[] = HARNESS_CATALOG.filter(
    (entry) => entry.status === 'done',
).map((entry) => ({
    id: entry.id,
    name: entry.name,
    category: entry.category,
    api: IMPLEMENTATIONS[entry.id] ?? '',
    sourceFile: SOURCES[entry.id] ?? '',
    route: '/harness/' + entry.id,
}));

export function getHarnessSourceFile(id: string): string {
    return SOURCES[id] ?? '';
}

export function makeExample(
    entry: HarnessReference,
    version: 'v5' | 'v4' = 'v5',
): string {
    const form =
        entry.api === 'tuiSelect'
            ? {
                  host: 'country-field',
                  actions: [
                      "await harness.selectOption('Estonia');",
                      "await expect(page.getByTestId('country-model')).toHaveText('Estonia');",
                  ],
              }
            : entry.api === 'tuiComboBox'
              ? {
                    host: 'city-field',
                    actions: [
                        "await harness.fill('Tall');",
                        "await harness.selectOption('Tallinn');",
                        "await expect(page.getByTestId('city-model')).toHaveText('Tallinn');",
                    ],
                }
              : undefined;
    const action = form
        ? form.actions.join('\n')
        : version === 'v4' && entry.api === 'tuiDialog'
          ? "await expect(harness.title).toHaveText('V4 confirmation');\nawait harness.close();"
          : version === 'v4' && entry.id === 'mobile/bottom-sheet'
            ? 'await harness.expectStops(2);'
            : (ACTIONS[entry.id] ?? 'await expect(harness.host).toBeVisible();');
    const fixture = form
        ? "page.getByTestId('" + form.host + "')"
        : entry.id === 'portals/dialog'
          ? "page.locator('tui-dialog')"
          : version === 'v4' && entry.api === 'tuiAvatar'
            ? "page.getByTestId('avatar-round')"
            : "page.getByTestId('" + entry.name + "-field')";
    return [
        "import {expect, test} from '@playwright/test';",
        'import {' +
            entry.api +
            "} from '@taiga-ui-labs/playwright" +
            (version === 'v4' ? '/v4' : '') +
            "';",
        '',
        "test('" + entry.name + "', async ({page}) => {",
        "    await page.goto('/');",
        '    const harness = ' + entry.api + '(' + fixture + ');',
        ...action.split('\n').map((line) => '    ' + line),
        '});',
    ].join('\n');
}

export const HARNESS_NAVIGATION = [
    {section: 'Documentation', title: 'Coverage matrix', route: '/matrix'},
    {section: 'Documentation', title: 'Getting started', route: '/guide'},
    ...(['Core', 'Kit', 'Portals', 'Mobile', 'Layout', 'Table', 'Commerce'] as const)
        .map((category) => ({
            section: 'Harnesses',
            title: category,
            subPages: HARNESS_REFERENCES.filter((item) => item.category === category)
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((item) => ({
                    title: item.api,
                    route: item.route,
                    keywords: item.name + ' ' + item.category,
                })),
        }))
        .filter((group) => group.subPages.length > 0),
];
