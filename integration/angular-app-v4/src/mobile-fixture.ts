import {Component, signal} from '@angular/core';
import {TuiPullToRefresh, TuiSearchBar, TuiTabBar} from '@taiga-ui/addon-mobile';
import {TuiScrollRef} from '@taiga-ui/core';

@Component({
    selector: 'app-v4-mobile-fixture',
    imports: [TuiPullToRefresh, TuiSearchBar, TuiTabBar, TuiScrollRef],
    template: `
        <section>
            <h2>SearchBar</h2>
            <h2>TabBar</h2>
            <h2>PullToRefresh</h2>
            <button type="button" (click)="mounted.set(true)">Mount v4 mobile fixtures</button>
            @if (mounted()) {
                <search tuiSearchBar data-testid="v4-mobile-search" [appearance]="appearance()">
                    <input type="search" aria-label="Mobile search" #query
                        (input)="search.set(query.value)" />
                </search>
                <output data-testid="v4-mobile-search-model">{{ search() }}</output>
                <button type="button" (click)="appearance.set('floating')">Floating v4 search</button>

                <nav tuiTabBar data-testid="v4-tab-bar"
                    [quantity]="quantity()" [(activeItemIndex)]="activeTab">
                    <button tuiTabBarItem type="button" icon="@tui.house">Home</button>
                    <button tuiTabBarItem type="button" icon="@tui.user">Profile</button>
                </nav>
                <output data-testid="v4-active-tab">{{ activeTab() }}</output>
                <button type="button" (click)="quantity.set(2)">Use two v4 tabs</button>

                <div tuiScrollRef data-testid="v4-pull-scroll" style="height:130px;overflow:auto">
                    <tui-pull-to-refresh data-testid="v4-pull-to-refresh">
                        <div style="height:250px">Pullable scrolling content</div>
                    </tui-pull-to-refresh>
                </div>
            }
        </section>
    `,
})
export class V4MobileFixture {
    protected readonly mounted = signal(false);
    protected readonly appearance = signal<'neutral' | 'floating'>('neutral');
    protected readonly search = signal('');
    protected readonly quantity = signal(4);
    protected readonly activeTab = signal(0);
}
