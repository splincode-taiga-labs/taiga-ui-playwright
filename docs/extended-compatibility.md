# Extended compatibility checks

The [extended compatibility workflow](../.github/workflows/extended-compatibility.yml)
runs weekly and on demand. The Angular 20 locked workspaces continue to run on
every PR. The extended matrix smoke-tests Angular 21.2.27 with Taiga UI 4.106.0
(Select, ComboBox and MultiSelect) and Angular 22.2.7 with Taiga UI 5.36.0
(Select, ComboBox and Dialog). Other Angular and Taiga UI combinations have
their own validation needs.

Separate npm consumer jobs exercise Node 20.19.0 with Playwright 1.51.0 and
Node 24 with Playwright 1.64.1 against the current stable package from npm.
The scheduled upstream report compares component directories against the
repository catalogs and links known helpers to upstream directory changes.
A changed directory calls for review of the affected harness and relevant
browser tests.
