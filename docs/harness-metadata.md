# Harness metadata for tools

Run `npm run build && npm run build:metadata` to generate
`dist/harness-metadata.json`. The documentation deployment serves
`harness-metadata.json` alongside the site. The JSON is derived from the
existing catalogs, fixture manifests, and generated package declarations.
Use its package version and entrypoint to check applicability against the
project's installed package. The fixture version describes the tested baseline.
Examples marked `fixture` target the repository demos. Examples marked
`template` require application selectors and assertions.

The JetBrains plugin's existing MCP can provide project and template context
for this metadata. Use `taiga_ui_inspect_project` with the selected source to
identify installed Taiga versions. When available, `taiga_ui_api_at` resolves
the installed component at a template location using a project-relative path,
one-based line and UTF-16 column. Match that component to the local JSON, then
confirm the harness against the installed Playwright declarations and run the test.
The plugin source exposes the inspection calls today. Generating and running
tests inside the IDE still requires an end-to-end plugin check.
