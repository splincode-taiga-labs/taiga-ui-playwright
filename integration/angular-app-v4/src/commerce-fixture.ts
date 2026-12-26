import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {
    TuiInputCard,
    TuiInputCardGroup,
    TuiInputCVC,
    TuiInputExpire,
    TuiThumbnailCard,
    type TuiCard,
} from '@taiga-ui/addon-commerce';
import {TuiTextfield} from '@taiga-ui/core';

@Component({
    selector: 'app-v4-commerce-fixture',
    imports: [
        ReactiveFormsModule,
        TuiTextfield,
        TuiInputCard,
        TuiInputCardGroup,
        TuiInputCVC,
        TuiInputExpire,
        TuiThumbnailCard,
    ],
    template: `
        <section>
            <h2>InputCard</h2>
            <h2>InputCardGroup</h2>
            <h2>InputCvc</h2>
            <h2>InputExpire</h2>
            <h2>ThumbnailCard</h2>
            <button
                type="button"
                (click)="mounted.set(true)"
            >
                Mount v4 commerce fixtures
            </button>
            @if (mounted()) {
                <tui-textfield data-testid="v4-input-card">
                    <input
                        tuiInputCard
                        aria-label="Card number"
                        [formControl]="cardNumber"
                    />
                </tui-textfield>
                <output data-testid="v4-card-number-model">{{ cardNumber.value }}</output>

                <tui-input-card-group
                    data-testid="v4-card-group"
                    [formControl]="cardGroup"
                    [compact]="compact()"
                />
                <output data-testid="v4-card-group-model">
                    {{ cardGroup.value?.card }}
                </output>
                <button
                    type="button"
                    (click)="compact.set(true)"
                >
                    Compact v4 payment input
                </button>

                <tui-textfield data-testid="v4-input-cvc">
                    <input
                        tuiInputCVC
                        aria-label="Card security code"
                        [formControl]="cvc"
                        [length]="cvcLength()"
                        [hidden]="false"
                    />
                </tui-textfield>
                <output data-testid="v4-cvc-model">{{ cvc.value }}</output>
                <button
                    type="button"
                    (click)="cvcLength.set(4)"
                >
                    Four digit v4 CVC
                </button>

                <tui-textfield data-testid="v4-input-expire">
                    <input
                        tuiInputExpire
                        aria-label="Card expiration"
                        [formControl]="expire"
                    />
                </tui-textfield>
                <output data-testid="v4-expire-model">{{ expire.value }}</output>

                <tui-thumbnail-card
                    data-testid="v4-thumbnail-card"
                    [size]="thumbnailSize()"
                    paymentSystem="visa"
                >
                    Card thumbnail
                </tui-thumbnail-card>
                <button
                    type="button"
                    (click)="thumbnailSize.set('l')"
                >
                    Large v4 thumbnail
                </button>
            }
        </section>
    `,
})
export class V4CommerceFixture {
    protected readonly mounted = signal(false);
    protected readonly cardNumber = new FormControl('', {nonNullable: true});
    protected readonly cardGroup = new FormControl<TuiCard | null>(null);
    protected readonly compact = signal(false);
    protected readonly cvc = new FormControl('', {nonNullable: true});
    protected readonly cvcLength = signal<3 | 4>(3);
    protected readonly expire = new FormControl('', {nonNullable: true});
    protected readonly thumbnailSize = signal<'s' | 'l'>('s');
}
