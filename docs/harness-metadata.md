# Harness metadata for tools

Build the package with Node.js 24 and `npm run build`. The built package
exports `@taiga-ui-labs/playwright/harness-metadata.json`, generated from its
own declarations and the existing catalogs and fixture manifests. The
documentation deployment serves a copy of the same file. The published file
may be missing in older npm versions; if so, use the installed declarations,
not metadata from a different release.

Resolve the JSON from the **selected app's** directory, even in a monorepo:

```sh
node -p "require.resolve('@taiga-ui-labs/playwright/harness-metadata.json')"
```

Check `schemaVersion` (currently `1`) and match `packageVersion` to the installed
Playwright helper version before using the file. Select the root entrypoint for
Taiga UI v5 and `/v4` for v4. A `verifiedFixtureVersion` describes a tested
baseline, not a guarantee about every version of that major. Examples marked
`fixture` target the repository demos; examples marked `template` need selectors
and assertions from the application.

## Use with an existing JetBrains MCP connection

1. Call `taiga_ui_inspect_project` with the project-relative Angular source file
   as `source`. Use the selected app's installed Taiga UI version, not a
   repository-wide assumption. If the app or major cannot be identified, stop
   rather than guessing an import.
2. Read the actual template with the IDE's tools. If available and permitted,
   call `taiga_ui_api_at` on the component tag or directive (same `source`, with
   one-based `line` and UTF-16 `column`). Check the result's `name`,
   `installedVersion` and `apiOrigin`; a docs-only result does not verify installed
   bindings. Follow the tool's approval and network settings.
3. Match the component and entrypoint in the installed JSON. For a `tuiSelect`
   directive, look up `kit/select` for that entrypoint. Confirm the
   `tuiSelect` export and `selectOption` method against the installed declarations;
   use the enclosing `tui-textfield` as the host locator and assert the
   application's real resulting value. Do not copy fixture selectors into
   application specs.
4. Save the generated spec in a disposable or explicitly authorized workspace
   and run it using that app's existing Playwright setup. Report the exact
   Taiga UI, harness and Playwright versions, the asserted state and the
   browser result. If tools, dependencies or a browser are unavailable,
   report that distinctly; do not install them implicitly or claim a pass.

`npm run test:examples` resolves this package export and runs its generated
Select and ComboBox specs against real v4 and v5 Angular fixtures. That proves
the examples work through both package entrypoints, not that they were
generated in an installed IDE. A live WebStorm acceptance run must exercise
the MCP calls and then run the resulting app test; record the IDE and plugin
versions and MCP transport as well.
