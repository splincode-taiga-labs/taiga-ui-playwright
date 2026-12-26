import {Component, inject, signal} from '@angular/core';
import phoneMetadata from 'libphonenumber-js/metadata.min.json';
import {of} from 'rxjs';

import {V4_COMPONENTS} from './component-inventory';
import {V4TilesFixture} from './tiles-fixture';
import {V4TablePaginationFixture} from './table-pagination-fixture';
import {V4ReorderFixture} from './reorder-fixture';
import {V4TableFixture} from './table-fixture';
import {V4ConfirmFixture} from './confirm-fixture';
import {V4ToastFixture} from './toast-fixture';
import {V4NotificationMiddleFixture} from './notification-middle-fixture';
import {V4PreviewFixture} from './preview-fixture';
import {V4RoutableDialogFixture} from './routable-dialog-fixture';
import {V4PdfViewerFixture} from './pdf-viewer-fixture';
import {V4LayoutFixture} from './layout-fixture';
import {V4MobileFixture} from './mobile-fixture';
import {V4RemainingMobileFixture} from './remaining-mobile-fixture';
import {V4CommerceFixture} from './commerce-fixture';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {
    TuiDay,
    TuiDayRange,
    TuiItem,
    TuiMonth,
    TuiMonthRange,
    TuiTime,
    TuiYear,
} from '@taiga-ui/cdk';
import {
    TuiButton,
    TuiCalendar,
    TuiDataList,
    TuiScrollbar,
    TuiSpinButton,
    TuiDialogService,
    TuiAlertService,
    TuiFullscreen,
    TuiError,
    TuiExpandComponent,
    TuiIcon,
    TuiLabel,
    TuiLink,
    TuiLoader,
    TuiNotification,
    TuiRoot,
    TuiSelectLike,
    TuiTextfield,
    TuiTextfieldDropdownDirective,
} from '@taiga-ui/core';
import {
    TuiAccordion,
    TuiAvatar,
    TuiBadge,
    TuiBlock,
    TuiFilter,
    TuiPulse,
    TuiBreadcrumbs,
    TuiBadgeNotification,
    TuiBadgedContent,
    TuiButtonLoading,
    TuiStatus,
    TuiFiles,
    TuiTree,
    TuiCalendarMonth,
    TuiCarousel,
    TuiLineClamp,
    TuiCalendarRange,
    TuiCheckbox,
    TuiChip,
    TuiChevron,
    TuiComboBox,
    TuiCounter,
    TuiComment,
    TuiMessage,
    TuiCompass,
    TuiPin,
    TuiSlides,
    TuiShrinkWrap,
    TuiElasticContainer,
    TuiFloatingContainer,
    TuiInputPhoneInternational,
    tuiInputPhoneInternationalOptionsProvider,
    TuiDrawer,
    TuiPush,
    TuiInputPassword,
    TuiItemsWithMore,
    TuiActionBar,
    TuiPager,
    TuiRadioList,
    TuiRange,
    TuiSliderComponent,
    TuiInputChip,
    TuiInputColor,
    TuiInputInline,
    TuiInputPin,
    TuiInputRange,
    TuiInputDate,
    TuiInputDateMulti,
    TuiInputDateRange,
    TuiInputDateTime,
    TuiInputMonth,
    TuiInputMonthRange,
    TuiInputYear,
    TuiMultiSelect,
    TuiDataListWrapper,
    TuiFilterByInputPipe,
    TuiInputNumberDirective,
    TuiInputPhone,
    TuiInputSlider,
    TuiInputTime,
    TuiLike,
    TuiPagination,
    TuiProgressBar,
    TuiRating,
    TuiRadioComponent,
    TuiSegmented,
    TuiSelect,
    TuiStep,
    TuiStepperComponent,
    TuiSwitch,
    TuiTab,
    TuiTabsHorizontal,
    TuiTextarea,
} from '@taiga-ui/kit';

@Component({
    selector: 'app-demo-v4',
    imports: [
        ReactiveFormsModule,
        V4TilesFixture,
        V4TablePaginationFixture,
        V4ReorderFixture,
        V4TableFixture,
        V4ConfirmFixture,
        V4ToastFixture,
        V4NotificationMiddleFixture,
        V4PreviewFixture,
        V4RoutableDialogFixture,
        V4PdfViewerFixture,
        V4LayoutFixture,
        V4MobileFixture,
        V4RemainingMobileFixture,
        V4CommerceFixture,
        TuiRoot,
        TuiFullscreen,
        TuiTextfield,
        TuiTextfieldDropdownDirective,
        TuiButton,
        TuiError,
        TuiIcon,
        TuiLabel,
        TuiCalendar,
        TuiDataList,
        TuiScrollbar,
        TuiSpinButton,
        TuiSelectLike,
        TuiInputDate,
        TuiInputDateMulti,
        TuiInputDateRange,
        TuiInputDateTime,
        TuiInputMonth,
        TuiInputMonthRange,
        TuiInputYear,
        TuiCounter,
        TuiComment,
        TuiMessage,
        TuiCompass,
        TuiPin,
        TuiSlides,
        TuiShrinkWrap,
        TuiElasticContainer,
        TuiFloatingContainer,
        TuiInputPhoneInternational,
        TuiDrawer,
        TuiPush,
        TuiInputPassword,
        TuiItemsWithMore,
        TuiActionBar,
        TuiPager,
        TuiRadioList,
        TuiRange,
        TuiSliderComponent,
        TuiInputChip,
        TuiInputColor,
        TuiInputInline,
        TuiInputPin,
        TuiInputRange,
        TuiMultiSelect,
        TuiLink,
        TuiLoader,
        TuiNotification,
        TuiExpandComponent,
        TuiAccordion,
        TuiAvatar,
        TuiBadge,
        TuiBlock,
        TuiFilter,
        TuiPulse,
        TuiFiles,
        TuiTree,
        TuiBreadcrumbs,
        TuiBadgeNotification,
        TuiBadgedContent,
        TuiButtonLoading,
        TuiStatus,
        TuiChip,
        TuiItem,
        TuiLike,
        TuiProgressBar,
        TuiChevron,
        TuiSelect,
        TuiDataListWrapper,
        TuiComboBox,
        TuiFilterByInputPipe,
        TuiCheckbox,
        TuiCalendarMonth,
        TuiCarousel,
        TuiLineClamp,
        TuiCalendarRange,
        TuiRating,
        TuiRadioComponent,
        TuiSwitch,
        TuiTab,
        TuiTabsHorizontal,
        TuiSegmented,
        TuiTextarea,
        TuiPagination,
        TuiStepperComponent,
        TuiStep,
        TuiInputNumberDirective,
        TuiInputPhone,
        TuiInputSlider,
        TuiInputTime,
    ],
    providers: [
        tuiInputPhoneInternationalOptionsProvider({
            countries: ['US', 'GB'],
            countryIsoCode: 'US',
            metadata: of(phoneMetadata),
        }),
    ],
    template: `
        <tui-root>
            <header class="demo-header">
                <a href="../">← Back to Taiga UI 5 docs</a>
                <span>Taiga UI 4.106.0 · Angular 20.3.0</span>
            </header>
            <main>
                <p class="eyebrow">INTERACTIVE COMPATIBILITY</p>
                <h1>Taiga UI 4 demo</h1>
                <p class="intro">
                    Real Taiga UI 4 components. Use these controls to explore the same
                    Angular application that our Playwright tests run against.
                </p>
                <p class="notice">
                    <strong>Tested controls, not blanket v4 compatibility.</strong>
                    This demo exercises {{ verifiedCount }} real Taiga UI controls with
                    the packaged /v4 API in Chromium on 4.106.0. Other components and
                    earlier 4.x versions still need their own integration tests.
                </p>
                <details class="component-inventory">
                    <summary>
                        Browse the Taiga UI 4 component inventory ({{
                            componentInventory.length
                        }}
                        directories; {{ verifiedCount }} browser-verified)
                    </summary>
                    <p>
                        Actual upstream v4.x component directories from Core, Kit, Mobile,
                        Layout, Table and Commerce. Directives, pipes, legacy and
                        experimental packages are excluded. An exported helper alone does
                        not mean verified behavior.
                    </p>
                    <div class="inventory-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>Package</th>
                                    <th>Component</th>
                                    <th>Harness</th>
                                    <th>Browser test</th>
                                </tr>
                            </thead>
                            <tbody>
                                @for (item of componentInventory; track item.path) {
                                    <tr
                                        [attr.data-v4-component]="
                                            item.group + '/' + item.name
                                        "
                                        [attr.data-verified]="item.verified"
                                    >
                                        <td>{{ item.group }}</td>
                                        <td>
                                            <a
                                                [href]="
                                                    'https://github.com/taiga-family/taiga-ui/tree/v4.x/' +
                                                    item.path
                                                "
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {{ item.name }}
                                            </a>
                                        </td>
                                        <td>
                                            @if (item.helper) {
                                                <code>{{ item.helper }}</code>
                                            } @else {
                                                —
                                            }
                                        </td>
                                        <td>
                                            {{
                                                item.verified
                                                    ? 'Verified'
                                                    : 'Not verified'
                                            }}
                                        </td>
                                    </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </details>
                <h2>Playwright import</h2>
                <pre><code [textContent]="importCode"></code></pre>
                <h2>Button</h2>
                <button
                    tuiButton
                    type="button"
                    data-testid="save-button"
                    (click)="save()"
                >
                    Save
                </button>
                <output data-testid="save-model">{{ saved() }}</output>

                <section>
                    <h2>Select</h2>
                    <tui-textfield
                        data-testid="country-field"
                        tuiChevron
                    >
                        <input
                            aria-label="Country"
                            tuiSelect
                            [formControl]="country"
                        />
                        <tui-data-list-wrapper
                            new
                            *tuiTextfieldDropdown
                            [items]="countries"
                        />
                    </tui-textfield>
                    <output data-testid="country-model">
                        {{ country.value ?? 'null' }}
                    </output>
                </section>
                <section>
                    <h2>ComboBox</h2>
                    <tui-textfield
                        data-testid="city-field"
                        tuiChevron
                    >
                        <input
                            aria-label="City"
                            tuiComboBox
                            [formControl]="city"
                        />
                        <tui-data-list-wrapper
                            new
                            *tuiTextfieldDropdown
                            [items]="cities | tuiFilterByInput"
                        />
                    </tui-textfield>
                    <output data-testid="city-model">{{ city.value ?? 'null' }}</output>
                </section>

                <section>
                    <h2>Checkbox</h2>
                    <label>
                        <input
                            tuiCheckbox
                            type="checkbox"
                            data-testid="checkbox"
                            [formControl]="accepted"
                        />
                        Accept terms
                    </label>
                    <output data-testid="checkbox-model">{{ accepted.value }}</output>
                </section>
                <section>
                    <h2>Radio</h2>
                    <label>
                        <input
                            tuiRadio
                            type="radio"
                            name="plan"
                            value="basic"
                            data-testid="radio-basic"
                            [formControl]="plan"
                        />
                        Basic
                    </label>
                    <label>
                        <input
                            tuiRadio
                            type="radio"
                            name="plan"
                            value="pro"
                            data-testid="radio-pro"
                            [formControl]="plan"
                        />
                        Pro
                    </label>
                    <output data-testid="radio-model">{{ plan.value }}</output>
                </section>
                <section>
                    <h2>Switch</h2>
                    <label>
                        <input
                            tuiSwitch
                            type="checkbox"
                            data-testid="switch"
                            [formControl]="enabled"
                        />
                        Notifications
                    </label>
                    <output data-testid="switch-model">{{ enabled.value }}</output>
                </section>
                <section>
                    <h2>Tabs</h2>
                    <nav
                        tuiTabs
                        data-testid="tabs"
                        [(activeItemIndex)]="activeTab"
                    >
                        <button
                            tuiTab
                            type="button"
                        >
                            Overview
                        </button>
                        <button
                            tuiTab
                            type="button"
                        >
                            Details
                        </button>
                    </nav>
                    <output data-testid="tabs-model">{{ activeTab }}</output>
                </section>
                <section>
                    <h2>Segmented</h2>
                    <tui-segmented
                        data-testid="segmented"
                        [(activeItemIndex)]="activeSegment"
                    >
                        <button type="button">List</button>
                        <button type="button">Cards</button>
                    </tui-segmented>
                    <output data-testid="segmented-model">{{ activeSegment }}</output>
                </section>
                <section>
                    <h2>Textarea</h2>
                    <tui-textfield data-testid="notes-field">
                        <textarea
                            tuiTextarea
                            aria-label="Notes"
                            [formControl]="notes"
                        ></textarea>
                    </tui-textfield>
                    <output data-testid="notes-model">{{ notes.value }}</output>
                </section>
                <section>
                    <h2>Pagination</h2>
                    <tui-pagination
                        data-testid="pagination"
                        [length]="4"
                        [(index)]="pageIndex"
                    />
                    <output data-testid="pagination-model">{{ pageIndex }}</output>
                </section>
                <section>
                    <h2>Stepper</h2>
                    <tui-stepper
                        data-testid="stepper"
                        [(activeItemIndex)]="stepIndex"
                    >
                        <button
                            tuiStep
                            type="button"
                        >
                            Plan
                        </button>
                        <button
                            tuiStep
                            type="button"
                        >
                            Review
                        </button>
                        <button
                            tuiStep
                            type="button"
                        >
                            Done
                        </button>
                    </tui-stepper>
                    <output data-testid="stepper-model">{{ stepIndex }}</output>
                </section>
                <section>
                    <h2>InputNumber</h2>
                    <tui-textfield data-testid="number-field">
                        <input
                            tuiInputNumber
                            aria-label="Amount"
                            [formControl]="amount"
                        />
                    </tui-textfield>
                    <output data-testid="number-model">{{ amount.value }}</output>
                </section>

                <section>
                    <h2>Link</h2>
                    <a
                        tuiLink
                        href="#v4-link-target"
                        data-testid="link"
                    >
                        Go to target
                    </a>
                    <p id="v4-link-target">V4 link target</p>
                </section>
                <section>
                    <h2>Badge</h2>
                    <span
                        tuiBadge
                        appearance="primary"
                        size="m"
                        data-testid="badge"
                    >
                        Active
                    </span>
                </section>
                <section>
                    <h2>Chip</h2>
                    <span
                        tuiChip
                        appearance="neutral"
                        size="s"
                        data-testid="chip"
                    >
                        Angular
                    </span>
                </section>
                <section>
                    <h2>BadgeNotification</h2>
                    <tui-badge-notification
                        size="l"
                        data-testid="notification-badge"
                    >
                        7
                    </tui-badge-notification>
                </section>
                <section>
                    <h2>Like</h2>
                    <label>
                        <input
                            tuiLike
                            type="checkbox"
                            data-testid="like"
                            [formControl]="liked"
                        />
                        Like
                    </label>
                    <output data-testid="like-model">{{ liked.value }}</output>
                </section>
                <section>
                    <h2>Progress</h2>
                    <progress
                        tuiProgressBar
                        data-testid="progress"
                        [value]="progress()"
                        max="100"
                    ></progress>
                    <button
                        tuiButton
                        type="button"
                        (click)="progress.set(75)"
                    >
                        Set progress to 75
                    </button>
                    <output data-testid="progress-model">{{ progress() }}</output>
                </section>
                <section>
                    <h2>Loader</h2>
                    <tui-loader
                        data-testid="loader"
                        [showLoader]="loading()"
                    >
                        Loading content
                    </tui-loader>
                    <button
                        tuiButton
                        type="button"
                        (click)="loading.set(!loading())"
                    >
                        Toggle loading
                    </button>
                </section>
                <section>
                    <h2>Expand</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="expanded.set(!expanded())"
                    >
                        Toggle section
                    </button>
                    <tui-expand
                        data-testid="expand"
                        [expanded]="expanded()"
                    >
                        Expandable content
                    </tui-expand>
                </section>
                <section>
                    <h2>Avatar</h2>
                    <tui-avatar
                        data-testid="avatar"
                        [round]="false"
                        size="m"
                    >
                        AB
                    </tui-avatar>
                    <tui-avatar
                        data-testid="avatar-round"
                        size="s"
                    >
                        CD
                    </tui-avatar>
                </section>
                <section>
                    <h2>Textfield</h2>
                    <p>The existing numeric input uses the real Taiga UI 4 textfield.</p>
                    <button
                        tuiButton
                        type="button"
                        (click)="amount.setValue(12)"
                    >
                        Set amount
                    </button>
                </section>

                <section>
                    <h2>Calendar</h2>
                    <tui-calendar
                        data-testid="v4-calendar"
                        [value]="calendarValue()"
                        (dayClick)="calendarValue.set($event)"
                    />
                    <output data-testid="v4-calendar-model">
                        {{ calendarValue()?.year }}-{{ calendarValue()?.month }}-{{
                            calendarValue()?.day
                        }}
                    </output>
                </section>
                <section>
                    <h2>InputDate</h2>
                    <tui-textfield data-testid="v4-date-field">
                        <input
                            tuiInputDate
                            aria-label="Appointment date"
                            [formControl]="appointmentDate"
                        />
                        <tui-calendar *tuiTextfieldDropdown />
                    </tui-textfield>
                    <output data-testid="v4-date-model">
                        {{ appointmentDate.value?.year }}-{{
                            appointmentDate.value?.month
                        }}-{{ appointmentDate.value?.day }}
                    </output>
                </section>
                <section>
                    <h2>InputDateRange</h2>
                    <tui-textfield data-testid="v4-date-range-field">
                        <input
                            tuiInputDateRange
                            aria-label="Travel dates"
                            [formControl]="travelDates"
                        />
                        <tui-calendar-range *tuiTextfieldDropdown />
                    </tui-textfield>
                    <output data-testid="v4-date-range-model">
                        {{ travelDates.value?.from?.day }}-{{
                            travelDates.value?.to?.day
                        }}
                    </output>
                </section>
                <section>
                    <h2>InputDateMulti</h2>
                    <tui-textfield
                        multi
                        data-testid="v4-date-multi-field"
                    >
                        <input
                            tuiInputDateMulti
                            aria-label="Available days"
                            [formControl]="availableDays"
                        />
                        <tui-calendar *tuiTextfieldDropdown />
                    </tui-textfield>
                    <output data-testid="v4-date-multi-model">
                        {{ availableDayNumbers }}
                    </output>
                </section>
                <section>
                    <h2>InputMonth</h2>
                    <tui-textfield data-testid="v4-month-field">
                        <input
                            tuiInputMonth
                            aria-label="Vacation month"
                            [formControl]="vacationMonth"
                        />
                        <tui-calendar-month
                            *tuiTextfieldDropdown
                            [year]="monthYear"
                        />
                    </tui-textfield>
                    <output data-testid="v4-month-model">
                        {{ vacationMonth.value?.year }}-{{ vacationMonth.value?.month }}
                    </output>
                </section>
                <section>
                    <h2>InputMonthRange</h2>
                    <tui-textfield data-testid="v4-month-range-field">
                        <input
                            tuiInputMonthRange
                            aria-label="Vacation months"
                            [formControl]="vacationMonths"
                        />
                        <tui-calendar-month
                            *tuiTextfieldDropdown
                            [year]="monthYear"
                        />
                    </tui-textfield>
                    <output data-testid="v4-month-range-model">
                        {{ vacationMonths.value?.from?.month }}-{{
                            vacationMonths.value?.to?.month
                        }}
                    </output>
                </section>
                <section>
                    <h2>InputDateTime</h2>
                    <tui-textfield data-testid="v4-date-time-field">
                        <input
                            tuiInputDateTime
                            aria-label="Appointment date and time"
                            [formControl]="appointmentDateTime"
                        />
                        <tui-calendar *tuiTextfieldDropdown />
                    </tui-textfield>
                    <output data-testid="v4-date-time-model">
                        {{ appointmentDateTime.value?.[0]?.year }}-{{
                            appointmentDateTime.value?.[0]?.month
                        }}-{{ appointmentDateTime.value?.[0]?.day }}
                        {{ appointmentDateTime.value?.[1]?.toString() ?? 'null' }}
                    </output>
                </section>
                <section>
                    <h2>InputYear</h2>
                    <tui-textfield data-testid="v4-year-field">
                        <input
                            tuiInputYear
                            aria-label="Fiscal year"
                            [formControl]="fiscalYear"
                        />
                        <tui-calendar-year *tuiTextfieldDropdown />
                    </tui-textfield>
                    <output data-testid="v4-year-model">
                        {{ fiscalYear.value ?? 'null' }}
                    </output>
                </section>
                <section>
                    <h2>InputRange</h2>
                    <tui-input-range
                        data-testid="v4-input-range"
                        [min]="0"
                        [max]="100"
                        [formControl]="priceRange"
                    >
                        <label tuiLabel>Price range</label>
                    </tui-input-range>
                    <output data-testid="v4-input-range-model">
                        {{ priceRange.value[0] }}-{{ priceRange.value[1] }}
                    </output>
                </section>
                <section>
                    <h2>InputChip</h2>
                    <tui-textfield
                        multi
                        data-testid="v4-input-chip-field"
                    >
                        <input
                            tuiInputChip
                            aria-label="Tags"
                            [formControl]="tags"
                        />
                        <tui-input-chip *tuiItem />
                    </tui-textfield>
                    <output data-testid="v4-input-chip-model">
                        {{ tags.value.join(',') }}
                    </output>
                </section>
                <section>
                    <h2>InputPin</h2>
                    <tui-textfield data-testid="v4-input-pin-field">
                        <input
                            tuiInputPin
                            maxlength="4"
                            placeholder="••••"
                            aria-label="Access PIN"
                            [formControl]="pin"
                        />
                    </tui-textfield>
                    <output data-testid="v4-input-pin-model">{{ pin.value }}</output>
                </section>
                <section>
                    <h2>CalendarMonth</h2>
                    <tui-calendar-month
                        data-testid="v4-calendar-month"
                        [year]="monthYear"
                        [value]="selectedCalendarMonth()"
                        (monthClick)="selectedCalendarMonth.set($event)"
                    />
                    <output data-testid="v4-calendar-month-model">
                        {{ selectedCalendarMonth()?.year }}-{{
                            selectedCalendarMonth()?.month
                        }}
                    </output>
                </section>
                <section>
                    <h2>InputColor</h2>
                    <tui-textfield
                        data-testid="v4-color-field"
                        iconStart=" "
                    >
                        <input
                            tuiInputColor
                            aria-label="Theme color"
                            [formControl]="themeColor"
                        />
                    </tui-textfield>
                    <output data-testid="v4-color-model">{{ themeColor.value }}</output>
                </section>
                <section>
                    <h2>InputInline</h2>
                    <tui-input-inline data-testid="v4-inline-field">
                        <input
                            aria-label="Inline title"
                            [formControl]="inlineTitle"
                        />
                    </tui-input-inline>
                    <output data-testid="v4-inline-model">{{ inlineTitle.value }}</output>
                </section>
                <section>
                    <h2>Counter</h2>
                    <tui-counter
                        data-testid="v4-counter"
                        [min]="0"
                        [max]="3"
                        [formControl]="counterValue"
                    />
                    <output data-testid="v4-counter-model">
                        {{ counterValue.value }}
                    </output>
                </section>
                <section>
                    <h2>RadioList</h2>
                    <tui-radio-list
                        data-testid="v4-radio-list"
                        [items]="deliveryOptions"
                        [formControl]="deliveryOption"
                    />
                    <output data-testid="v4-radio-list-model">
                        {{ deliveryOption.value }}
                    </output>
                </section>
                <section>
                    <h2>Slider</h2>
                    <input
                        tuiSlider
                        data-testid="v4-slider"
                        type="range"
                        min="0"
                        max="10"
                        step="1"
                        aria-label="Volume slider"
                        [formControl]="volume"
                    />
                    <output data-testid="v4-native-slider-model">
                        {{ volume.value }}
                    </output>
                </section>
                <section>
                    <h2>Range</h2>
                    <tui-range
                        data-testid="v4-range"
                        [min]="0"
                        [max]="10"
                        [step]="1"
                        [formControl]="rangeValues"
                    />
                    <output data-testid="v4-range-model">
                        {{ rangeValues.value[0] }}-{{ rangeValues.value[1] }}
                    </output>
                </section>
                <section>
                    <h2>CalendarRange</h2>
                    <tui-calendar-range
                        data-testid="v4-standalone-calendar-range"
                        [defaultViewedMonth]="monthYearForRange"
                        [value]="standaloneRange()"
                        (valueChange)="standaloneRange.set($event)"
                    />
                    <output data-testid="v4-standalone-calendar-range-model">
                        {{ standaloneRange()?.from?.day }}-{{
                            standaloneRange()?.to?.day
                        }}
                    </output>
                </section>
                <section>
                    <h2>SpinButton</h2>
                    <tui-spin-button
                        data-testid="v4-spin-button"
                        [leftDisabled]="spinIndex() === 0"
                        [rightDisabled]="spinIndex() === 2"
                        (leftClick)="spinIndex.set(spinIndex() - 1)"
                        (rightClick)="spinIndex.set(spinIndex() + 1)"
                    >
                        Step {{ spinIndex() }}
                    </tui-spin-button>
                    <output data-testid="v4-spin-button-model">{{ spinIndex() }}</output>
                </section>
                <section>
                    <h2>Pager</h2>
                    <tui-pager
                        data-testid="v4-pager"
                        [count]="5"
                        [index]="pagerIndex()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="pagerIndex.set(pagerIndex() + 1)"
                    >
                        Next v4 pager page
                    </button>
                    <button
                        tuiButton
                        type="button"
                        (click)="pagerIndex.set(pagerIndex() - 1)"
                    >
                        Previous v4 pager page
                    </button>
                    <output data-testid="v4-pager-model">{{ pagerIndex() }}</output>
                </section>
                <section>
                    <h2>DataListWrapper</h2>
                    <tui-data-list-wrapper
                        new
                        data-testid="v4-data-list-wrapper"
                        [items]="wrapperItems()"
                        (itemClick)="chosenWrapperItem.set($event)"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="wrapperItems.set(null)"
                    >
                        Show v4 wrapper loading
                    </button>
                    <output data-testid="v4-data-list-wrapper-model">
                        {{ chosenWrapperItem() }}
                    </output>
                </section>
                <section>
                    <h2>DataList</h2>
                    <tui-data-list
                        data-testid="v4-data-list"
                        size="s"
                    >
                        <button
                            tuiOption
                            type="button"
                            (click)="chosenDataListItem.set('Alpha')"
                        >
                            Alpha
                        </button>
                        <button
                            tuiOption
                            type="button"
                            (click)="chosenDataListItem.set('Beta')"
                        >
                            Beta
                        </button>
                        <button
                            tuiOption
                            type="button"
                            [disabled]="true"
                        >
                            Disabled
                        </button>
                        <button
                            tuiOption
                            type="button"
                            (click)="chosenDataListItem.set('Gamma')"
                        >
                            Gamma
                        </button>
                    </tui-data-list>
                    <output data-testid="v4-data-list-model">
                        {{ chosenDataListItem() }}
                    </output>
                </section>
                <section>
                    <h2>Scrollbar</h2>
                    <tui-scrollbar
                        data-testid="v4-scrollbar"
                        style="display:flex;height:120px;width:280px;border:1px solid #ccc"
                    >
                        <div style="min-height:540px">
                            <p>Scrollable beginning</p>
                            <div style="height:430px"></div>
                            <p data-testid="v4-scrollbar-bottom">Scrollable end</p>
                        </div>
                    </tui-scrollbar>
                </section>
                <section>
                    <h2>Carousel</h2>
                    <div style="width:280px">
                        <tui-carousel
                            data-testid="v4-carousel"
                            [duration]="100000"
                            [index]="carouselSlide()"
                            (indexChange)="carouselSlide.set($event)"
                        >
                            <div
                                *tuiItem
                                style="height:110px"
                            >
                                Alpha slide
                            </div>
                            <div
                                *tuiItem
                                style="height:110px"
                            >
                                Beta slide
                            </div>
                            <div
                                *tuiItem
                                style="height:110px"
                            >
                                Gamma slide
                            </div>
                        </tui-carousel>
                    </div>
                    <output data-testid="v4-carousel-model">{{ carouselSlide() }}</output>
                </section>
                <section>
                    <h2>LineClamp</h2>
                    <tui-line-clamp
                        data-testid="v4-line-clamp"
                        [content]="clampedText"
                        [lineHeight]="20"
                        [linesLimit]="clampLines()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="clampLines.set(3)"
                    >
                        Expand v4 line clamp to 3 lines
                    </button>
                    <output data-testid="v4-line-clamp-model">{{ clampLines() }}</output>
                </section>
                <section>
                    <h2>Error</h2>
                    <tui-error
                        data-testid="v4-error"
                        [error]="errorMessage()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="errorMessage.set('Required field')"
                    >
                        Show v4 error
                    </button>
                    <button
                        tuiButton
                        type="button"
                        (click)="errorMessage.set(null)"
                    >
                        Clear v4 error
                    </button>
                    <output data-testid="v4-error-model">
                        {{ errorMessage() ?? 'none' }}
                    </output>
                </section>
                <section>
                    <h2>Filter</h2>
                    <tui-filter
                        data-testid="v4-filter"
                        size="s"
                        [items]="filterOptions"
                        [disabledItemHandler]="filterDisabled"
                        [formControl]="activeFilters"
                    />
                    <output data-testid="v4-filter-model">
                        {{ activeFilters.value.join(',') }}
                    </output>
                </section>
                <section>
                    <h2>Block</h2>
                    <label
                        tuiBlock="m"
                        data-testid="v4-block"
                    >
                        <input
                            tuiCheckbox
                            type="checkbox"
                            [formControl]="blockChecked"
                        />
                        Receive updates
                    </label>
                    <button
                        tuiButton
                        type="button"
                        (click)="blockChecked.disable()"
                    >
                        Disable v4 block
                    </button>
                    <output data-testid="v4-block-model">{{ blockChecked.value }}</output>
                </section>
                <section>
                    <h2>Pulse</h2>
                    <tui-pulse
                        data-testid="v4-pulse"
                        [playing]="pulsePlaying()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="pulsePlaying.set(!pulsePlaying())"
                    >
                        Toggle v4 pulse
                    </button>
                    <output data-testid="v4-pulse-model">{{ pulsePlaying() }}</output>
                </section>
                <section>
                    <h2>Notification</h2>
                    <tui-notification
                        data-testid="v4-notification"
                        [appearance]="notificationAppearance()"
                        [size]="notificationSize()"
                    >
                        Updates are available
                    </tui-notification>
                    <button
                        tuiButton
                        type="button"
                        (click)="
                            notificationAppearance.set('warning');
                            notificationSize.set('l')
                        "
                    >
                        Change v4 notification
                    </button>
                </section>
                <section>
                    <h2>BadgedContent</h2>
                    <tui-badged-content data-testid="v4-badged-content">
                        <tui-badge-notification tuiSlot="top">
                            {{ topBadgeCount() }}
                        </tui-badge-notification>
                        <tui-avatar
                            size="s"
                            src="AB"
                        />
                        @if (bottomBadgeVisible()) {
                            <tui-badge-notification tuiSlot="bottom">
                                5
                            </tui-badge-notification>
                        }
                    </tui-badged-content>
                    <button
                        tuiButton
                        type="button"
                        (click)="topBadgeCount.set(7)"
                    >
                        Update v4 top badge
                    </button>
                    <button
                        tuiButton
                        type="button"
                        (click)="bottomBadgeVisible.set(false)"
                    >
                        Hide v4 bottom badge
                    </button>
                </section>
                <section>
                    <h2>ButtonLoading</h2>
                    <button
                        tuiButton
                        type="button"
                        data-testid="v4-button-loading"
                        [loading]="buttonLoading()"
                        (click)="buttonClicked.set(buttonClicked() + 1)"
                    >
                        Save changes
                    </button>
                    <button
                        tuiButton
                        type="button"
                        (click)="buttonLoading.set(false)"
                    >
                        Finish v4 loading
                    </button>
                    <output data-testid="v4-button-loading-model">
                        {{ buttonClicked() }}
                    </output>
                </section>
                <section>
                    <h2>Status</h2>
                    <span
                        tuiStatus
                        data-testid="v4-status"
                        [tuiStatus]="statusColor()"
                    >
                        Healthy service
                    </span>
                    <button
                        tuiButton
                        type="button"
                        (click)="statusColor.set('#aa0000')"
                    >
                        Set v4 status red
                    </button>
                    <output data-testid="v4-status-model">{{ statusColor() }}</output>
                </section>
                <section>
                    <h2>Icon</h2>
                    <tui-icon
                        data-testid="v4-icon"
                        [icon]="v4Icon()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="v4Icon.set('@tui.check')"
                    >
                        Change v4 icon
                    </button>
                    <output data-testid="v4-icon-model">{{ v4Icon() }}</output>
                </section>
                <section>
                    <h2>Label</h2>
                    <label
                        tuiLabel
                        for="v4-label-input"
                        data-testid="v4-label"
                    >
                        Display name
                    </label>
                    <input
                        id="v4-label-input"
                        aria-label="Display name"
                        [formControl]="v4LabelValue"
                    />
                    <output data-testid="v4-label-model">{{ v4LabelValue.value }}</output>
                </section>
                <section>
                    <h2>Alert</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="showV4Alert()"
                    >
                        Show v4 alert
                    </button>
                </section>
                <section>
                    <h2>Fullscreen</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4FullscreenMounted.set(true)"
                    >
                        Mount v4 fullscreen
                    </button>
                    @if (v4FullscreenMounted()) {
                        <div
                            data-testid="v4-fullscreen"
                            [tuiFullscreen]="v4FullscreenOpen()"
                            (tuiFullscreenChange)="v4FullscreenOpen.set($event)"
                        >
                            <p>Fullscreen sample</p>
                            <button
                                tuiButton
                                type="button"
                                (click)="v4FullscreenOpen.set(true)"
                            >
                                Enter v4 fullscreen
                            </button>
                            <button
                                tuiButton
                                type="button"
                                (click)="v4FullscreenOpen.set(false)"
                            >
                                Leave v4 fullscreen
                            </button>
                        </div>
                    }
                    <output data-testid="v4-fullscreen-model">
                        {{ v4FullscreenOpen() }}
                    </output>
                </section>
                <app-v4-tiles-fixture />
                <app-v4-table-pagination-fixture />
                <app-v4-reorder-fixture />
                <app-v4-table-fixture />
                <app-v4-confirm-fixture />
                <app-v4-toast-fixture />
                <app-v4-notification-middle-fixture />
                <app-v4-preview-fixture />
                <app-v4-routable-dialog-fixture />
                <app-v4-pdf-viewer-fixture />
                <app-v4-layout-fixture />
                <app-v4-mobile-fixture />
                <app-v4-remaining-mobile-fixture />
                <app-v4-commerce-fixture />
                <section>
                    <h2>Comment</h2>
                    <div
                        tuiComment="top"
                        data-testid="v4-comment"
                    >
                        A note from the author
                    </div>
                </section>
                <section>
                    <h2>ActionBar</h2>
                    <tui-action-bar
                        data-testid="v4-action-bar"
                        [expanded]="v4ActionBarExpanded()"
                        size="m"
                    >
                        <span>Selection actions</span>
                        <button
                            tuiButton
                            type="button"
                            (click)="
                                v4ActionBarClickCount.set(v4ActionBarClickCount() + 1)
                            "
                        >
                            Approve v4 selection
                        </button>
                    </tui-action-bar>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4ActionBarExpanded.set(!v4ActionBarExpanded())"
                    >
                        Toggle v4 action bar
                    </button>
                    <output data-testid="v4-action-bar-model">
                        {{ v4ActionBarClickCount() }}
                    </output>
                </section>
                <section>
                    <h2>ItemsWithMore</h2>
                    <tui-items-with-more
                        data-testid="v4-items-with-more"
                        style="width: 800px; flex: none"
                        [itemsLimit]="v4ItemsLimit()"
                    >
                        <ng-template tuiItem><span>Alpha</span></ng-template>
                        <ng-template tuiItem><span>Beta</span></ng-template>
                        <ng-template tuiItem><span>Gamma</span></ng-template>
                        <ng-template tuiItem><span>Delta</span></ng-template>
                        <ng-template
                            tuiMore
                            let-lastIndex
                        >
                            <span>More items</span>
                        </ng-template>
                    </tui-items-with-more>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4ItemsLimit.set(5)"
                    >
                        Expand v4 items with more
                    </button>
                    <output data-testid="v4-items-limit-model">
                        {{ v4ItemsLimit() }}
                    </output>
                </section>
                <section>
                    <h2>InputPassword</h2>
                    <tui-textfield data-testid="v4-password-field">
                        <input
                            tuiInputPassword
                            aria-label="Private password"
                            [formControl]="v4Password"
                        />
                    </tui-textfield>
                    <output data-testid="v4-password-model">
                        {{ v4Password.value }}
                    </output>
                </section>
                <section>
                    <h2>Drawer</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4DrawerVisible.set(true)"
                    >
                        Open v4 drawer
                    </button>
                    @if (v4DrawerVisible()) {
                        <tui-drawer
                            data-testid="v4-drawer"
                            [direction]="v4DrawerDirection()"
                            [overlay]="v4DrawerOverlay()"
                        >
                            <header>Drawer header</header>
                            <p>Drawer body</p>
                            <button
                                tuiButton
                                type="button"
                                (click)="
                                    v4DrawerDirection.set('left');
                                    v4DrawerOverlay.set(true)
                                "
                            >
                                Move v4 drawer left
                            </button>
                            <button
                                tuiButton
                                type="button"
                                (click)="v4DrawerVisible.set(false)"
                            >
                                Close v4 drawer
                            </button>
                        </tui-drawer>
                    }
                    <output data-testid="v4-drawer-model">
                        {{ v4DrawerDirection() }} / {{ v4DrawerOverlay() }}
                    </output>
                </section>
                <section>
                    <h2>Push</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4PushShown.set(true)"
                    >
                        Open v4 push
                    </button>
                    @if (v4PushShown()) {
                        <tui-push
                            data-testid="v4-push"
                            heading="Build completed"
                            type="Info"
                            (close)="v4PushShown.set(false)"
                        >
                            Changes are ready for review
                        </tui-push>
                    }
                    <output data-testid="v4-push-model">{{ v4PushShown() }}</output>
                </section>
                <section>
                    <h2>InputPhoneInternational</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4InternationalPhoneShown.set(true)"
                    >
                        Mount v4 international phone
                    </button>
                    @if (v4InternationalPhoneShown()) {
                        <tui-input-phone-international
                            countryIsoCode="US"
                            data-testid="v4-international-phone"
                            [formControl]="v4InternationalPhone"
                        >
                            International contact
                        </tui-input-phone-international>
                    }
                    <output data-testid="v4-international-phone-model">
                        {{ v4InternationalPhone.value }}
                    </output>
                </section>
                <section>
                    <h2>ElasticContainer</h2>
                    <tui-elastic-container data-testid="v4-elastic-container">
                        <div
                            [style.height.px]="v4ElasticHeight()"
                            style="width: 100%"
                        >
                            Resizable content
                        </div>
                    </tui-elastic-container>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4ElasticHeight.set(120)"
                    >
                        Grow v4 elastic container
                    </button>
                    <output data-testid="v4-elastic-model">
                        {{ v4ElasticHeight() }}
                    </output>
                </section>
                <section>
                    <h2>FloatingContainer</h2>
                    <div
                        data-testid="v4-floating-container"
                        [tuiFloatingContainer]="v4FloatingBackground()"
                    >
                        Floating content
                    </div>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4FloatingBackground.set('rgb(0, 128, 0)')"
                    >
                        Change v4 floating background
                    </button>
                    <output data-testid="v4-floating-model">
                        {{ v4FloatingBackground() }}
                    </output>
                </section>
                <section>
                    <h2>ShrinkWrap</h2>
                    <div [style.width.px]="v4WrapWidth()">
                        <div
                            [tuiShrinkWrap]="v4WrapWidth() + 'px'"
                            data-testid="v4-shrink-wrap"
                        >
                            Constrained content
                        </div>
                    </div>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4WrapWidth.set(300)"
                    >
                        Expand v4 shrink wrap parent
                    </button>
                    <output data-testid="v4-shrink-wrap-model">
                        {{ v4WrapWidth() }}
                    </output>
                </section>
                <section>
                    <h2>Pin</h2>
                    <tui-pin
                        data-testid="v4-pin"
                        [open]="v4PinOpen()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="v4PinOpen.set(!v4PinOpen())"
                    >
                        Toggle v4 pin
                    </button>
                    <output data-testid="v4-pin-model">{{ v4PinOpen() }}</output>
                </section>
                <section>
                    <h2>Slides</h2>
                    <div
                        data-testid="v4-slides"
                        [tuiSlides]="v4SlideDirection()"
                    >
                        <span>{{ v4SlideTitle() }}</span>
                    </div>
                    <button
                        tuiButton
                        type="button"
                        (click)="nextV4Slide()"
                    >
                        Next v4 slide
                    </button>
                    <output data-testid="v4-slides-model">{{ v4SlideTitle() }}</output>
                </section>
                <section>
                    <h2>Compass</h2>
                    <tui-compass
                        data-testid="v4-compass"
                        [degrees]="v4CompassDegrees()"
                    />
                    <button
                        tuiButton
                        type="button"
                        (click)="v4CompassDegrees.set(180)"
                    >
                        Rotate v4 compass
                    </button>
                    <output data-testid="v4-compass-model">
                        {{ v4CompassDegrees() }}
                    </output>
                </section>
                <section>
                    <h2>Message</h2>
                    <div
                        tuiMessage
                        data-testid="v4-message"
                    >
                        {{ v4Message() }}
                    </div>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4Message.set('Updated message')"
                    >
                        Update v4 message
                    </button>
                </section>
                <section>
                    <h2>Files</h2>
                    <tui-files
                        data-testid="v4-files"
                        [max]="1"
                    >
                        <tui-file
                            *tuiItem
                            [file]="fileAlpha"
                        />
                        <tui-file
                            *tuiItem
                            [file]="fileBeta"
                        />
                        <tui-file
                            *tuiItem
                            [file]="fileGamma"
                        />
                    </tui-files>
                </section>
                <section>
                    <h2>Tree</h2>
                    <div
                        role="tree"
                        data-testid="v4-tree"
                        [tuiTreeController]="true"
                    >
                        <tui-tree-item>
                            Workspace
                            <tui-tree-item>
                                src
                                <tui-tree-item>main.ts</tui-tree-item>
                            </tui-tree-item>
                            @if (v4TreeShowDocs()) {
                                <tui-tree-item>README.md</tui-tree-item>
                            }
                        </tui-tree-item>
                    </div>
                    <button
                        tuiButton
                        type="button"
                        (click)="v4TreeShowDocs.set(false)"
                    >
                        Remove v4 tree README
                    </button>
                </section>
                <section>
                    <h2>MultiSelect</h2>
                    <tui-textfield
                        multi
                        tuiChevron
                        data-testid="v4-multi-field"
                    >
                        <input
                            tuiInputChip
                            tuiSelectLike
                            aria-label="Countries"
                            [formControl]="selectedCountries"
                        />
                        <tui-data-list-wrapper
                            new
                            tuiMultiSelectGroup
                            *tuiTextfieldDropdown
                            [items]="multiCountriesOptions"
                        />
                    </tui-textfield>
                    <output data-testid="v4-multi-model">
                        {{ selectedCountries.value.join(',') }}
                    </output>
                </section>
                <section>
                    <h2>Dialog</h2>
                    <button
                        tuiButton
                        type="button"
                        (click)="showConfirmation()"
                    >
                        Open v4 dialog
                    </button>
                    <output data-testid="v4-dialog-model">{{ dialogResult() }}</output>
                </section>
                <section>
                    <h2>Accordion</h2>
                    <tui-accordion data-testid="v4-accordion">
                        <tui-accordion-item [(open)]="deliveryOpen">
                            Delivery
                            <ng-template tuiAccordionItemContent>
                                Delivery details
                            </ng-template>
                        </tui-accordion-item>
                        <tui-accordion-item [(open)]="paymentOpen">
                            Payment
                            <ng-template tuiAccordionItemContent>
                                Payment details
                            </ng-template>
                        </tui-accordion-item>
                    </tui-accordion>
                    <output data-testid="v4-accordion-model">
                        {{ deliveryOpen }} / {{ paymentOpen }}
                    </output>
                </section>
                <section>
                    <h2>Rating</h2>
                    <tui-rating
                        aria-label="Service rating"
                        data-testid="v4-rating"
                        [formControl]="rating"
                    />
                    <output data-testid="v4-rating-model">{{ rating.value }}</output>
                </section>
                <section>
                    <h2>Breadcrumbs</h2>
                    <tui-breadcrumbs
                        size="m"
                        data-testid="v4-breadcrumbs"
                    >
                        <ng-container *tuiItem>
                            <a
                                tuiLink
                                href="#v4-breadcrumb-start"
                            >
                                Home
                            </a>
                        </ng-container>
                        <ng-container *tuiItem>
                            <a
                                tuiLink
                                href="#v4-breadcrumb-target"
                            >
                                Preferences
                            </a>
                        </ng-container>
                    </tui-breadcrumbs>
                    <p id="v4-breadcrumb-target">Preferences target</p>
                </section>
                <section>
                    <h2>InputTime</h2>
                    <tui-textfield data-testid="v4-time-field">
                        <input
                            tuiInputTime
                            aria-label="Meeting time"
                            [formControl]="meetingTime"
                        />
                    </tui-textfield>
                    <output data-testid="v4-time-model">
                        {{ meetingTime.value?.toString() ?? 'null' }}
                    </output>
                </section>
                <section>
                    <h2>InputPhone</h2>
                    <tui-textfield data-testid="v4-phone-field">
                        <input
                            tuiInputPhone
                            aria-label="Contact phone"
                            [formControl]="contactPhone"
                        />
                    </tui-textfield>
                    <output data-testid="v4-phone-model">
                        {{ contactPhone.value ?? 'null' }}
                    </output>
                </section>
                <section>
                    <h2>InputSlider</h2>
                    <tui-textfield data-testid="v4-slider-field">
                        <input
                            tuiInputSlider
                            aria-label="Budget"
                            [formControl]="budget"
                            [min]="0"
                            [max]="100"
                        />
                        <input
                            tuiSlider
                            type="range"
                            aria-label="Budget slider"
                        />
                    </tui-textfield>
                    <output data-testid="v4-slider-model">{{ budget.value }}</output>
                </section>
                <p class="footnote">
                    Open source ·
                    <a
                        href="https://github.com/splincode-taiga-labs/taiga-ui-playwright/blob/main/compatibility/v4.spec.ts"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Playwright tests ↗
                    </a>
                    ·
                    <a
                        href="https://github.com/splincode-taiga-labs/taiga-ui-playwright/tree/main/integration/angular-app-v4"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Demo source ↗
                    </a>
                </p>
            </main>
        </tui-root>
    `,
})
export class DemoV4 {
    private readonly dialog = inject(TuiDialogService);
    private readonly alerts = inject(TuiAlertService);
    protected readonly importCode =
        "import {tuiButton, tuiSelect, tuiComboBox, tuiCheckbox, tuiRadio, tuiSwitch, tuiTabs, tuiSegmented, tuiTextarea, tuiPagination, tuiStepper, tuiInputNumber, tuiLink, tuiBadge, tuiChip, tuiBadgeNotification, tuiLike, tuiProgress, tuiLoader, tuiExpand, tuiAvatar, tuiTextfield, tuiCalendar, tuiInputDate, tuiMultiSelect, tuiDialog, tuiAccordion, tuiRating, tuiBreadcrumbs, tuiInputTime, tuiInputPhone, tuiInputSlider, tuiInputDateRange, tuiInputDateMulti, tuiInputMonth, tuiInputMonthRange, tuiInputDateTime, tuiInputYear, tuiInputRange, tuiInputChip, tuiInputPin, tuiInputColor, tuiInputInline, tuiCalendarMonth, tuiCounter, tuiRadioList, tuiSlider, tuiRange, tuiCalendarRange, tuiSpinButton, tuiPager, tuiDataListWrapper, tuiDataList, tuiScrollbar, tuiCarousel, tuiLineClamp, tuiError, tuiFilter, tuiBlock, tuiPulse, tuiNotification, tuiBadgedContent, tuiButtonLoading, tuiStatus, tuiIcon, tuiLabel, tuiFiles, tuiTree} from '@taiga-ui-labs/playwright/v4';";
    protected readonly componentInventory = V4_COMPONENTS;
    protected readonly verifiedCount = V4_COMPONENTS.filter(
        (component) => component.verified,
    ).length;
    protected readonly countries = ['Austria', 'Estonia'];
    protected readonly cities = ['Tallinn', 'Vienna'];
    protected readonly country = new FormControl<string | null>(null);
    protected readonly city = new FormControl<string | null>(null);
    protected readonly saved = signal(0);
    protected readonly accepted = new FormControl(false, {nonNullable: true});
    protected readonly plan = new FormControl('basic', {nonNullable: true});
    protected readonly enabled = new FormControl(false, {nonNullable: true});
    protected readonly notes = new FormControl('', {nonNullable: true});
    protected readonly amount = new FormControl<number | null>(null);
    protected readonly liked = new FormControl(false, {nonNullable: true});
    protected readonly progress = signal(25);
    protected readonly loading = signal(true);
    protected readonly expanded = signal(false);
    protected readonly calendarValue = signal<TuiDay | null>(new TuiDay(2026, 0, 15));
    protected readonly appointmentDate = new FormControl<TuiDay | null>(
        new TuiDay(2026, 0, 15),
    );
    protected readonly travelDates = new FormControl<TuiDayRange | null>(
        new TuiDayRange(new TuiDay(2026, 0, 10), new TuiDay(2026, 0, 12)),
    );
    protected readonly availableDays = new FormControl<TuiDay[]>(
        [new TuiDay(2026, 0, 15)],
        {nonNullable: true},
    );
    protected readonly vacationMonth = new FormControl<TuiMonth | null>(
        new TuiMonth(2026, 0),
    );
    protected readonly monthYear = new TuiYear(2026);
    protected readonly vacationMonths = new FormControl<TuiMonthRange | null>(null);
    protected readonly appointmentDateTime = new FormControl<
        readonly [TuiDay, TuiTime | null] | null
    >([new TuiDay(2026, 0, 15), new TuiTime(13, 45)]);
    protected readonly fiscalYear = new FormControl<number | null>(null);
    protected readonly priceRange = new FormControl<readonly [number, number]>([10, 90], {
        nonNullable: true,
    });
    protected readonly tags = new FormControl<string[]>(['Angular'], {nonNullable: true});
    protected readonly pin = new FormControl('', {nonNullable: true});
    protected readonly themeColor = new FormControl('', {nonNullable: true});
    protected readonly inlineTitle = new FormControl('Before', {nonNullable: true});
    protected readonly selectedCalendarMonth = signal<TuiMonth | null>(null);
    protected readonly counterValue = new FormControl(2, {nonNullable: true});
    protected readonly deliveryOptions = ['Standard', 'Express'];
    protected readonly deliveryOption = new FormControl('Standard', {nonNullable: true});
    protected readonly volume = new FormControl(4, {nonNullable: true});
    protected readonly rangeValues = new FormControl<[number, number]>([2, 8], {
        nonNullable: true,
    });
    protected readonly monthYearForRange = new TuiMonth(2026, 0);
    protected readonly standaloneRange = signal<TuiDayRange | null>(null);
    protected readonly spinIndex = signal(0);
    protected readonly pagerIndex = signal(0);
    protected readonly wrapperItems = signal<readonly string[] | null>([
        'Red',
        'Blue',
        'Green',
    ]);
    protected readonly chosenWrapperItem = signal('none');
    protected readonly chosenDataListItem = signal('none');
    protected readonly carouselSlide = signal(0);
    protected readonly clampLines = signal(1);
    protected readonly clampedText =
        'The full text remains present even when it is visually clamped. '.repeat(8);
    protected readonly errorMessage = signal<string | null>(null);
    protected readonly filterOptions = ['News', 'Tech', 'Furniture'];
    protected readonly filterDisabled = (item: string): boolean => item === 'Furniture';
    protected readonly activeFilters = new FormControl<string[]>(['News'], {
        nonNullable: true,
    });
    protected readonly blockChecked = new FormControl(false, {nonNullable: true});
    protected readonly pulsePlaying = signal(true);
    protected readonly notificationAppearance = signal('info');
    protected readonly notificationSize = signal<'s' | 'm' | 'l'>('s');
    protected readonly topBadgeCount = signal(2);
    protected readonly bottomBadgeVisible = signal(true);
    protected readonly buttonLoading = signal(true);
    protected readonly buttonClicked = signal(0);
    protected readonly statusColor = signal('#007a00');
    protected readonly v4Icon = signal('@tui.search');
    protected readonly v4LabelValue = new FormControl('', {nonNullable: true});
    protected readonly fileAlpha = {name: 'Alpha'};
    protected readonly fileBeta = {name: 'Beta'};
    protected readonly fileGamma = {name: 'Gamma'};
    protected readonly v4TreeShowDocs = signal(true);
    protected readonly v4Message = signal('First message');
    protected readonly v4CompassDegrees = signal(45);
    protected readonly v4PinOpen = signal(false);
    protected readonly v4SlideDirection = signal(0);
    protected readonly v4SlideTitle = signal('First slide');
    protected readonly v4WrapWidth = signal(200);
    protected readonly v4ActionBarExpanded = signal(false);
    protected readonly v4ActionBarClickCount = signal(0);
    protected readonly v4ElasticHeight = signal(40);
    protected readonly v4InternationalPhone = new FormControl('', {nonNullable: true});
    protected readonly v4InternationalPhoneShown = signal(false);
    protected readonly v4FullscreenMounted = signal(false);
    protected readonly v4FullscreenOpen = signal(false);
    protected readonly v4DrawerVisible = signal(false);
    protected readonly v4DrawerDirection = signal<'left' | 'right'>('right');
    protected readonly v4DrawerOverlay = signal(false);
    protected readonly v4PushShown = signal(false);
    protected readonly v4Password = new FormControl('', {nonNullable: true});
    protected readonly v4ItemsLimit = signal(2);
    protected readonly v4FloatingBackground = signal('rgb(128, 0, 0)');

    protected get availableDayNumbers(): string {
        return this.availableDays.value.map(({day}) => day).join(',');
    }
    protected readonly multiCountriesOptions = ['Austria', 'Estonia', 'Latvia'];
    protected readonly selectedCountries = new FormControl<string[]>([], {
        nonNullable: true,
    });
    protected readonly dialogResult = signal('pending');
    protected readonly rating = new FormControl(0, {nonNullable: true});
    protected readonly meetingTime = new FormControl<TuiTime | null>(null);
    protected readonly contactPhone = new FormControl<string | null>(null);
    protected readonly budget = new FormControl(20, {nonNullable: true});
    protected deliveryOpen = false;
    protected paymentOpen = false;
    protected activeTab = 0;
    protected activeSegment = 0;
    protected pageIndex = 0;
    protected stepIndex = 0;

    protected showV4Alert(): void {
        this.alerts
            .open('Saved successfully', {
                label: 'Browser alert',
                appearance: 'positive',
                autoClose: 0,
            })
            .subscribe();
    }

    protected showConfirmation(): void {
        this.dialogResult.set('pending');
        this.dialog
            .open('Confirm the operation?', {
                label: 'V4 confirmation',
                data: {button: 'Confirm'},
            })
            .subscribe({complete: () => this.dialogResult.set('closed')});
    }

    protected nextV4Slide(): void {
        this.v4SlideTitle.set('Second slide');
        this.v4SlideDirection.set(1);
    }

    protected save(): void {
        this.saved.update((value) => value + 1);
    }
}
