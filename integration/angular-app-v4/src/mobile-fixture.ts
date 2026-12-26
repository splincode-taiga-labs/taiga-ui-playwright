import {Component, inject, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {
    TuiMobileCalendarDropdownNew,
    TuiPullToRefresh,
    TuiSearchBar,
    TuiSheetDialogService,
    TuiTabBar,
} from '@taiga-ui/addon-mobile';
import {TUI_IS_MOBILE, TuiDay} from '@taiga-ui/cdk';
import {
    TuiCalendar,
    TuiScrollRef,
    TuiTextfield,
    TuiTextfieldDropdownDirective,
} from '@taiga-ui/core';
import {TuiInputDate} from '@taiga-ui/kit';

@Component({
    selector: 'app-v4-mobile-fixture',
    imports: [
        ReactiveFormsModule,
        TuiCalendar,
        TuiInputDate,
        TuiMobileCalendarDropdownNew,
        TuiPullToRefresh,
        TuiSearchBar,
        TuiTabBar,
        TuiScrollRef,
        TuiTextfield,
        TuiTextfieldDropdownDirective,
    ],
    providers: [{provide: TUI_IS_MOBILE, useValue: true}],
    template: `
        <section>
            <h2>SearchBar</h2>
            <h2>TabBar</h2>
            <h2>PullToRefresh</h2>
            <h2>MobileCalendar</h2>
            <h2>MobileCalendarDropdown</h2>
            <h2>MobileCalendarSheet</h2>
            <h2>SheetDialog</h2>
            <button
                type="button"
                (click)="mounted.set(true)"
            >
                Mount v4 mobile fixtures
            </button>
            @if (mounted()) {
                <search
                    tuiSearchBar
                    data-testid="v4-mobile-search"
                    [appearance]="appearance()"
                >
                    <input
                        type="search"
                        aria-label="Mobile search"
                        #query
                        (input)="search.set(query.value)"
                    />
                </search>
                <output data-testid="v4-mobile-search-model">{{ search() }}</output>
                <button
                    type="button"
                    (click)="appearance.set('floating')"
                >
                    Floating v4 search
                </button>

                <nav
                    tuiTabBar
                    data-testid="v4-tab-bar"
                    [quantity]="quantity()"
                    [(activeItemIndex)]="activeTab"
                >
                    <button
                        tuiTabBarItem
                        type="button"
                        icon="@tui.house"
                    >
                        Home
                    </button>
                    <button
                        tuiTabBarItem
                        type="button"
                        icon="@tui.user"
                    >
                        Profile
                    </button>
                </nav>
                <output data-testid="v4-active-tab">{{ activeTab() }}</output>
                <button
                    type="button"
                    (click)="quantity.set(2)"
                >
                    Use two v4 tabs
                </button>

                <div
                    tuiScrollRef
                    data-testid="v4-pull-scroll"
                    style="height:130px;overflow:auto"
                >
                    <tui-pull-to-refresh data-testid="v4-pull-to-refresh">
                        <div style="height:250px">Pullable scrolling content</div>
                    </tui-pull-to-refresh>
                </div>

                <tui-textfield
                    tuiMobileCalendar
                    data-testid="v4-mobile-date-field"
                    [(open)]="calendarOpen"
                >
                    <input
                        tuiInputDate
                        aria-label="Mobile appointment date"
                        [formControl]="date"
                        [min]="minDate"
                        [max]="maxDate"
                    />
                    <tui-calendar *tuiTextfieldDropdown />
                </tui-textfield>
                <button
                    type="button"
                    (click)="calendarOpen.set(true)"
                >
                    Open v4 mobile calendar
                </button>
                <output data-testid="v4-mobile-date-model">
                    {{ date.value?.year }}-{{ date.value?.month }}-{{ date.value?.day }}
                </output>

                <button
                    type="button"
                    (click)="openSheet()"
                >
                    Open v4 sheet dialog
                </button>
                <output data-testid="v4-sheet-status">{{ sheetStatus() }}</output>
            }
        </section>
    `,
})
export class V4MobileFixture {
    private readonly sheets = inject(TuiSheetDialogService);

    protected readonly mounted = signal(false);
    protected readonly appearance = signal<'neutral' | 'floating'>('neutral');
    protected readonly search = signal('');
    protected readonly quantity = signal(4);
    protected readonly activeTab = signal(0);
    protected readonly calendarOpen = signal(false);
    protected readonly minDate = new TuiDay(2026, 9, 1);
    protected readonly maxDate = new TuiDay(2026, 9, 31);
    protected readonly date = new FormControl<TuiDay | null>(new TuiDay(2026, 9, 18));
    protected readonly sheetStatus = signal('closed');

    protected openSheet(): void {
        this.sheetStatus.set('open');
        this.sheets
            .open('Mobile sheet content', {
                label: 'Mobile sheet',
                data: {button: 'Close sheet'},
            })
            .subscribe({
                complete: () => this.sheetStatus.set('closed'),
            });
    }
}
