import {Component} from '@angular/core';
import {TuiDocCode, TuiDocPage} from '@taiga-ui/addon-doc';
import {TuiLink} from '@taiga-ui/core';
import {DocsCopyButton} from './copy-button';
import {V4_CATALOG} from './v4-catalog';
import {HARNESS_CATALOG} from './harness-catalog';
import {TAIGA_V4} from './taiga-versions';

@Component({
    selector: 'getting-started',
    imports: [TuiDocCode, TuiDocPage, TuiLink, DocsCopyButton],
    template: `
        <tui-doc-page
            header="Getting started"
            [tags]="['Playwright', 'TypeScript']"
        >
            <article class="guide-page">
                <p>
                    Install @taiga-ui-labs/playwright from npm to test Taiga UI with
                    Playwright. This independent, community-maintained library has a
                    stable 1.x API.
                </p>
                <h2>Current harnesses</h2>
                <div class="copyable-code">
                    <div class="copyable-code__toolbar">
                        <docs-copy-button
                            label="example"
                            [code]="example"
                        />
                    </div>
                    <tui-doc-code
                        filename="test.pw.spec.ts"
                        [code]="example"
                        [lineNumbers]="false"
                    />
                </div>
                <h2>Taiga UI 4 projects</h2>
                <p>
                    Taiga UI 4 uses
                    <code>@taiga-ui-labs/playwright/v4</code>
                    . The v4 Angular workspace is used only for Playwright tests in CI.
                    Select v4 on any harness reference page for the version-specific
                    import and usage example. The v4 browser suite covers
                    {{ v4Verified }} controls on {{ v4Baseline }}. All API symbols can be
                    imported, but other behaviors and earlier 4.x versions are not yet
                    verified. See the
                    <a
                        tuiLink
                        href="https://github.com/splincode-taiga-labs/taiga-ui-playwright/blob/main/docs/taiga-v4-coverage.md"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        v4 compatibility matrix ↗
                    </a>
                    and the
                    <a
                        tuiLink
                        href="https://github.com/splincode-taiga-labs/taiga-ui-playwright/blob/main/docs/taiga-v4-inventory.md"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        v4 source inventory ↗
                    </a>
                    .
                </p>
                <h2>Browse individual harnesses</h2>
                <p>
                    Open the Harnesses section on the left to find a component, copy a
                    version-specific Playwright example or follow the GitHub link to
                    inspect its source.
                </p>
                <h2>How coverage is tracked</h2>
                <p>
                    <strong>Done</strong>
                    means an exported helper exists with Playwright tests.
                    <strong>TODO</strong>
                    means no verified helper or behavior for the selected version. The v5
                    catalog has {{ v5Total }} entries; the independent v4 source inventory
                    has {{ v4Total }}, of which {{ v4Verified }} are browser-verified and
                    {{ v4Total - v4Verified }} remain TODO.
                </p>
                <p>
                    Use the
                    <a
                        tuiLink
                        href="https://github.com/splincode-taiga-labs/taiga-ui-playwright/issues/159"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        roadmap ↗
                    </a>
                    to follow work, or request another harness from the matrix.
                </p>
            </article>
        </tui-doc-page>
    `,
})
export class GettingStartedPage {
    protected readonly v4Baseline = TAIGA_V4;
    protected readonly v5Total = HARNESS_CATALOG.length;
    protected readonly v4Total = V4_CATALOG.length;
    protected readonly v4Verified = V4_CATALOG.filter((item) => item.status === 'done')
        .length;

    protected readonly example =
        "import {tuiSelect, tuiComboBox, tuiDialog} from '@taiga-ui-labs/playwright';\n\nconst country = tuiSelect(page.getByTestId('country-field'));\nawait country.selectOption('Estonia');\nawait expect(country.input).toHaveValue('Estonia');\n\nconst city = tuiComboBox(page.getByTestId('city-field'));\nawait city.fill('Tall');\nawait city.selectOption('Tallinn');\n\nconst dialog = tuiDialog(page.locator('tui-dialog'));\nawait dialog.clickButton('Confirm');";
}
