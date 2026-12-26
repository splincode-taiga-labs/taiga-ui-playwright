import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiDay} from '@taiga-ui/cdk';
import {
    TuiDialog,
    TuiSelectLike,
    TuiTextfield,
    tuiItemsHandlersProvider,
} from '@taiga-ui/core';
import {
    TuiChevron,
    TuiDataListWrapper,
    TuiInputChip,
    TuiInputDateMulti,
    TuiInputRange,
    TuiMultiSelect,
} from '@taiga-ui/kit';

@Component({
    selector: 'app-multi-fields',
    imports: [
        ReactiveFormsModule,
        TuiTextfield,
        TuiDialog,
        TuiChevron,
        TuiSelectLike,
        TuiDataListWrapper,
        TuiInputChip,
        TuiInputDateMulti,
        TuiInputRange,
        TuiMultiSelect,
    ],
    providers: [
        tuiItemsHandlersProvider({
            disabledItemHandler: signal((value: unknown) => value === 'Italy'),
        }),
    ],
    template: `
        <section data-testid="multi-fields">
            <h2>Real Taiga UI multi-value controls</h2>
            <tui-textfield
                multi
                tuiChevron
                data-testid="multi-select-field"
            >
                <input
                    tuiInputChip
                    tuiSelectLike
                    aria-label="MultiSelect country"
                    placeholder="Choose countries"
                    [formControl]="countries"
                />
                <tui-data-list-wrapper
                    *tuiDropdown
                    tuiMultiSelectGroup
                    [items]="countryOptions"
                />
            </tui-textfield>
            <output data-testid="multi-select-model">
                {{ countries.value.join(',') }}
            </output>

            <tui-textfield
                multi
                tuiChevron
                data-testid="multi-select-all-field"
            >
                <input
                    tuiInputChip
                    tuiSelectLike
                    aria-label="Grouped MultiSelect country"
                    [formControl]="groupedCountries"
                />
                <tui-data-list-wrapper
                    *tuiDropdown
                    tuiMultiSelectGroup
                    [items]="countryGroups"
                    [labels]="[]"
                />
            </tui-textfield>
            <output data-testid="multi-select-all-model">
                {{ groupedCountries.value.join(',') }}
            </output>

            <tui-textfield
                multi
                tuiChevron
                data-testid="multi-select-named-field"
            >
                <input
                    tuiInputChip
                    tuiSelectLike
                    aria-label="Named MultiSelect group"
                    [formControl]="namedCountries"
                />
                <tui-data-list-wrapper
                    *tuiDropdown
                    tuiMultiSelectGroup
                    [items]="namedCountryGroups"
                    [labels]="['Baltic states', 'Other EU states', 'Ambiguous labels']"
                />
            </tui-textfield>
            <output data-testid="multi-select-named-model">
                {{ namedCountries.value.join(',') }}
            </output>

            <tui-textfield
                multi
                tuiChevron
                data-testid="multi-select-async-field"
            >
                <input
                    tuiInputChip
                    tuiSelectLike
                    aria-label="Async MultiSelect"
                    [formControl]="asyncCountries"
                    (focus)="loadCountries()"
                />
                <tui-data-list-wrapper
                    *tuiDropdown
                    tuiMultiSelectGroup
                    [items]="asyncOptions()"
                />
            </tui-textfield>
            <output data-testid="multi-select-async-model">
                {{ asyncCountries.value.join(',') }}
            </output>

            <button
                type="button"
                (click)="dialogOpen.set(true)"
            >
                Open countries dialog
            </button>
            <ng-template
                [(tuiDialog)]="dialogOpen"
                [tuiDialogOptions]="{label: 'Countries'}"
            >
                <button
                    type="button"
                    (click)="nestedOpen.set(true)"
                >
                    Open nested dialog
                </button>
                <ng-template
                    [(tuiDialog)]="nestedOpen"
                    [tuiDialogOptions]="{label: 'Edit countries'}"
                >
                    <tui-textfield
                        multi
                        tuiChevron
                        data-testid="multi-select-dialog-field"
                    >
                        <input
                            tuiInputChip
                            tuiSelectLike
                            aria-label="Countries in dialog"
                            [formControl]="dialogCountries"
                        />
                        <tui-data-list-wrapper
                            *tuiDropdown
                            tuiMultiSelectGroup
                            [items]="countryOptions"
                        />
                    </tui-textfield>
                </ng-template>
            </ng-template>
            <output data-testid="multi-select-dialog-model">
                {{ dialogCountries.value.join(',') }}
            </output>

            <tui-textfield
                multi
                data-testid="date-multi-field"
            >
                <input
                    tuiInputDateMulti
                    aria-label="Multi date"
                    [formControl]="dates"
                />
                <tui-calendar *tuiDropdown />
            </tui-textfield>
            <output data-testid="date-multi-model">{{ dateLabels }}</output>

            <tui-input-range
                data-testid="input-range-field"
                [min]="0"
                [max]="100"
                [step]="1"
                [formControl]="range"
            >
                Budget range
            </tui-input-range>
            <output data-testid="input-range-model">{{ range.value.join(',') }}</output>
        </section>
    `,
})
export class MultiFields {
    protected readonly countryOptions = ['Austria', 'Estonia', 'Latvia'];
    protected readonly countryGroups = [this.countryOptions];
    protected readonly namedCountryGroups = [
        ['Estonia', 'Latvia'],
        ['Austria', 'Italy'],
        ['Portugal', 'United Kingdom', 'United\u00a0Kingdom'],
    ];
    protected readonly namedCountries = new FormControl<string[]>([], {
        nonNullable: true,
    });
    protected readonly asyncOptions = signal<string[] | null>(null);
    protected readonly asyncCountries = new FormControl<string[]>([], {
        nonNullable: true,
    });
    protected readonly dialogOpen = signal(false);
    protected readonly nestedOpen = signal(false);
    protected readonly dialogCountries = new FormControl<string[]>([], {
        nonNullable: true,
    });
    protected readonly countries = new FormControl<string[]>([], {nonNullable: true});
    protected readonly groupedCountries = new FormControl<string[]>([], {
        nonNullable: true,
    });
    protected readonly dates = new FormControl<TuiDay[]>([new TuiDay(2026, 0, 15)], {
        nonNullable: true,
    });
    protected readonly range = new FormControl<[number, number]>([20, 60], {
        nonNullable: true,
    });

    protected loadCountries(): void {
        setTimeout(() => this.asyncOptions.set(this.countryOptions), 300);
    }

    protected get dateLabels(): string {
        return this.dates.value.map((date) => date.day).join(',');
    }
}
