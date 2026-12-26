# Publish a release to npm

## Automatic stable releases

[Publish to npm](../.github/workflows/publish.yml) checks `main` Monday through Friday at
06:00 Moscow (03:00 UTC), with weekday retries at 06:37 and 09:37 Moscow.
The external release clock uses the same weekday window; candidate selection
checks the actual Moscow execution time, so a delayed automatic run on a
weekend skips publication. It skips if there are no commits after the latest stable release or
if the exact candidate has not passed the push CI on `main`. GitHub Releases
and the npm `latest` tag must agree before it can select a new version.
The workflow increments the minor version and resets patch (for example
`1.4.0` → `1.5.0`). It sets that version in the build workspace without
committing it to `main`.

To check what would be released, run **Publish to npm** on `main` with
**Publish the candidate** unchecked. This runs candidate selection without
publishing. Checking that box runs the same release path immediately. Leave the daily
window input unchecked for manual release or planning on a weekend.
The automatic path builds and validates the package, publishes to npm with
Trusted Publishing (OIDC), verifies the registry artifact, and only then
creates the Git tag and GitHub Release.

## Release from a tag

1. Commit the intended version in `package.json` and `package-lock.json` using
   `npm version <version> --no-git-tag-version --ignore-scripts --workspaces=false`.
   Update the changelog.
2. Merge through a reviewed PR and confirm the candidate has a green push CI
   run on `main`.
3. Publish a [GitHub Release](https://github.com/splincode-taiga-labs/taiga-ui-playwright/releases/new)
   with a new tag matching that commit's version (for example `v1.5.0`
   for `1.5.0`). The npm publish job requires the tagged commit to be on
   `main` and the tag to match the package version.
4. Stable releases use npm `latest`; prereleases use `next`.

## Verify the published package

The **Verify the npm release** job installs the exact published version in a
temporary project. It checks the expected dist-tag, validates npm signatures
and provenance, and exercises the root and `/v4` imports in Chromium. To recheck
an older version without requiring it to own a dist-tag, run CI manually with
the exact version in its `npm_version` input.

npm versions are immutable. If npm accepted an upload but a later step failed,
inspect the exact published version, its provenance and target commit before
reconciling the GitHub tag or release. Do not retry by publishing another
version to conceal the mismatch.
