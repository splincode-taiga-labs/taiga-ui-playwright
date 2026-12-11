# Changelog

This is an independently maintained Taiga UI v4 and v5 Playwright library. The `1.x` public API follows the [documented compatibility contract](docs/public-api.md) and SemVer.

## 1.3.0

- Add `selectOptions()`, `deselectOption()` and `clear()` for MultiSelect. Repeating a selection or deselection leaves the selected values intact.
- Add `selectGroup()` for named groups and `selectAll()` / `getSelectAllOption()` for the unlabeled checkbox on Taiga UI 5.36+. Named-group selection skips disabled options.
- Check both declaration entrypoints against npm 1.2.0 and verify the exact published package in an isolated browser consumer.
- Expand compatibility checks with Angular 21.2.27 / Taiga UI 4.106.0 and Angular 22.2.7 / Taiga UI 5.36.0 smoke cases. The full fixtures remain on Angular 20.3.0.
- Expose harness metadata in the documentation and run generated Select and ComboBox examples against both Angular fixtures through the built package entrypoints.

[Compare v1.2.0 with v1.3.0](https://github.com/splincode-taiga-labs/taiga-ui-playwright/compare/v1.2.0...v1.3.0).

## 1.2.0 — 2026-11-29

- Complete browser scenario coverage for all 123 inventoried component directories on Taiga UI 4.106.0, including Core, Kit, Layout, Table, Mobile and Commerce.
- Keep the root entrypoint for Taiga UI 5.28.0 and the `/v4` entrypoint for Taiga UI 4.106.0, with all 266 named exports preserved.
- Add and refine version-aware locators for the real v4 components, including InputSearch and BottomSheet, without breaking existing v5 calls.
- Synchronize the public documentation matrix with the CI fixture inventory and remove stale TODO counts.
- Tested baseline: Angular 20.3.0, Playwright 1.64.1 and Node 24. Full v4 integration runs in Chromium; cross-browser smoke coverage is targeted. This release does not claim exhaustive behavior coverage or compatibility with every 4.x/5.x version.

[Compare v1.1.0 with v1.2.0](https://github.com/splincode-taiga-labs/taiga-ui-playwright/compare/v1.1.0...v1.2.0).

## 1.0.0 — stable API

- Graduate the existing Locator-first public API to SemVer 1.x without runtime behavior, selector, or exported-name changes from `1.0.0-rc.2`.
- Preserve all 266 named root exports, including the type-only options contract, and document overlay ownership, ambiguous options and error semantics.
- Keep compatibility claims to the verified baseline: Angular 20.3.0, Taiga UI 5.28.0, Playwright 1.51.0 and 1.64.1, Node 20.19.0 for the minimal consumer and Node 24 for browser integration.
- Publish through the existing protected GitHub Actions / npm OIDC workflow using the `latest` dist-tag. Do not claim broader browser or Taiga UI version coverage without tests.

## 1.0.0-rc.2 — release candidate

- Retry the 1.0 release candidate using the **same runtime API and behavior as rc.1**. The first tagged attempt passed all five verification jobs but stopped at `npm publish --dry-run` before any registry write because npm requires `--tag` for prereleases, including dry-runs.
- Fix the publishing workflow to pass the **same explicit dist-tag** to both the dry-run and actual publish (`next` for prereleases, `latest` for stable versions).
- Add an npm dry-run smoke check to PR/main CI, so prerelease publishing issues are caught **before** tagging.
- After a reviewed merge and green main CI, publish `v1.0.0-rc.2` to npm `next`, then independently test the published registry package.

## 1.0.0-rc.1 — tagged 2026-10-30; npm publication failed

- The [release workflow](https://github.com/splincode-taiga-labs/taiga-ui-playwright/actions/runs/41076966713) passed all package/browser/consumer checks, but publishing failed before the npm registry write due to the missing prerelease `--tag` on the dry-run. `v1.0.0-rc.1` remains an immutable historical tag; do **not** move or reuse it.

- Propose the first **1.0 public API contract**: retain all 266 named package-root exports from `0.1.2` without removals, document core Locator-first behavior, portal ownership, errors, and a narrow tested compatibility baseline.
- Verify all runtime exports from the packed ESM entrypoint in a clean consumer, in addition to the source-level export inventory and expanded NodeNext TypeScript method contracts.
- Keep the runtime and supported selectors unchanged from `0.1.2`. This release candidate is **not** a claim that all 133 mapped component harnesses have exhaustive browser coverage.
- The intended release path is now `v1.0.0-rc.2` via protected npm OIDC to dist-tag `next`, followed by a registry consumer test before any final `1.0.0`.

## 0.1.2 — 2026-10-30

- Published a runtime-only npm archive through [GitHub Actions OIDC](https://github.com/splincode-taiga-labs/taiga-ui-playwright/actions/runs/41048920224) with signed provenance: **123 files, 47,760 packed bytes**, excluding generated Angular fixture/docs output. The immutable `0.1.1` npm archive contained 9,188 files.
- Included independent Angular registry-consumer checks, public export inventory/type-contract checks, and WebKit asynchronous ComboBox portal recovery browser regressions.
- Verified `0.1.2` from the public npm registry in an isolated Angular 20 / Taiga UI 5.28 browser consumer through [PR #90 CI](https://github.com/splincode-taiga-labs/taiga-ui-playwright/actions/runs/41050281269).

## 0.1.1 — 2026-10-27

- Released `@taiga-ui-labs/playwright@0.1.1` publicly on npm through GitHub Actions Trusted Publishing (OIDC), with signed provenance.
- Published the Locator-first helper library and its ESM declarations, with real Angular/Playwright consumer verification and targeted browser smoke tests.
- Protected publishing behind a GitHub Environment.

## 0.1.0 — initial experimental release

- Prepared the package for public installation, with typed ESM exports and standalone packed-consumer checks.
- Added documentation of tested Angular, Taiga UI, Playwright and Node.js combinations.

See [GitHub Actions](https://github.com/splincode-taiga-labs/taiga-ui-playwright/actions/workflows/publish.yml), the [1.0 API contract](docs/public-api.md), and [issue #86](https://github.com/splincode-taiga-labs/taiga-ui-playwright/issues/86) for release gates.
