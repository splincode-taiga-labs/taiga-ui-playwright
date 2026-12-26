import {Component, inject, signal} from '@angular/core';
import {
    TuiBottomSheet,
    TuiMobileDialogService,
    TuiSwipeActions,
} from '@taiga-ui/addon-mobile';

@Component({
    selector: 'app-v4-remaining-mobile-fixture',
    imports: [TuiBottomSheet, TuiSwipeActions],
    template: `
        <section>
            <h2>BottomSheet</h2>
            <h2>MobileDialog</h2>
            <h2>SwipeAction</h2>
            <button
                type="button"
                (click)="mounted.set(true)"
            >
                Mount remaining v4 mobile fixtures
            </button>
            @if (mounted()) {
                <div style="position:relative;height:280px;overflow:hidden">
                    <tui-bottom-sheet
                        data-testid="v4-bottom-sheet"
                        [stops]="stops()"
                    >
                        <p>Bottom sheet content</p>
                    </tui-bottom-sheet>
                </div>
                <button
                    type="button"
                    (click)="stops.set(['120px', '180px', '240px'])"
                >
                    Expand v4 sheet stops
                </button>

                <button
                    type="button"
                    (click)="openDialog()"
                >
                    Open v4 mobile dialog
                </button>
                <output data-testid="v4-mobile-dialog-result">
                    {{ dialogResult() }}
                </output>

                <tui-swipe-actions data-testid="v4-swipe-actions">
                    <div>Swipeable message</div>
                    <button
                        tuiSwipeAction
                        type="button"
                        (click)="archive()"
                    >
                        Archive
                    </button>
                </tui-swipe-actions>
                <output data-testid="v4-archive-count">{{ archiveCount() }}</output>
            }
        </section>
    `,
})
export class V4RemainingMobileFixture {
    private readonly dialogs = inject(TuiMobileDialogService);
    protected readonly mounted = signal(false);
    protected readonly stops = signal<readonly string[]>(['80px', '160px']);
    protected readonly dialogResult = signal(-1);
    protected readonly archiveCount = signal(0);

    protected openDialog(): void {
        this.dialogs
            .open('Choose an action', {
                label: 'Mobile confirmation',
                actions: ['Cancel', 'Continue'],
            })
            .subscribe((index) => this.dialogResult.set(index));
    }

    protected archive(): void {
        this.archiveCount.update((count) => count + 1);
    }
}
