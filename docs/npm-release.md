# Publish a release to npm

1. Commit the intended version in `package.json` and `package-lock.json` using
   `npm version <version> --no-git-tag-version --ignore-scripts`. Update the changelog and
   the previous stable npm baseline in the CI and publishing workflows for the release.
2. Merge through a reviewed PR and confirm the candidate commit has a green CI run on `main`.
   CI builds the committed version, compares both declaration entrypoints against the
   previous stable npm package and checks the packed contents and npm publish dry-run.
3. Open [GitHub Releases](https://github.com/splincode-taiga-labs/taiga-ui-playwright/releases/new)
   and publish a release with a new tag matching that commit's version (for example
   `v1.3.0` for `1.3.0`).
4. [Publish to npm](../.github/workflows/publish.yml) checks that the tag points to a commit on
   `main` and matches the committed version. It builds and validates the package before
   publishing via npm Trusted Publishing (OIDC). Stable releases use `latest` and
   prereleases use `next`.
5. Check the workflow's **Verify the npm release** job. It installs the exact published
   version in a temporary project, verifies the expected dist-tag and provenance, and
   exercises root and `/v4` imports in Chromium. To recheck an existing npm version
   without expecting it to own a dist-tag, use CI's manual `npm_version` input.

npm versions are immutable. Publish a GitHub Release to trigger the workflow.
