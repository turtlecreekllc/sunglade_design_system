# Package validation

The tests use public exports and an isolated Next.js App Router consumer. They do not change this repository's package manifests, lockfiles, version, or installed dependency set. The runner copies the current package source into a temporary fixture, links an explicitly supplied installed toolchain, builds the consumer, then tests its production server in a real browser. Failed fixtures are retained for diagnosis; successful fixtures are removed.

## Prerequisites

Use Node compatible with the supplied Next installation. Provide two existing `node_modules` directories:

- `--tools-dir`: `@playwright/test` and `@axe-core/playwright`.
- `--next-tools-dir`: Next.js, React, React DOM, TypeScript, and their normal installed dependencies/types.

The default browser channel is `msedge`. Pass `--browser chrome` for installed Chrome or another supported Playwright channel. These tools are explicit local validation inputs, not package runtime dependencies. An upstream CI setup must provision equivalent tools separately.

PowerShell example, with paths adjusted to installed tools:

```powershell
node tests/run-package-tests.mjs --tools-dir C:\path\to\tools\node_modules --next-tools-dir C:\path\to\next-consumer\node_modules --output .tmp-package-tests
```

The fixture uses `transpilePackages: ['@sunglade/design-system']` and `next build --webpack`. The production HTML must contain server-rendered core, App Care, and website content before hydration. Browser tests verify button semantics, loading/disabled actions, inactive link destinations, field naming and validation, controlled checkbox keyboard behavior, disclosure, dialog focus/escape/return, real progress values, SVG assets, mobile website navigation, 320/390/1280 reflow, reduced motion, axe, and hydration errors. TypeScript checks require invalid/incomplete dialog and choice usage to fail and verify native button/link event inference.

The results JSON records exact tool versions, each test result, source hashes, and repository manifest/lock hashes. Full Next build output, axe findings, and screenshots are saved beside it. A failing test returns exit code 1; an absent tool is a failure, not a skip. This validates the supplied Next version and webpack path, not every Next version or bundler.

## Existing Vite demo

From `demo/`, use the unchanged lockfile:

```powershell
npm.cmd ci --no-audit --no-fund
npm.cmd run build
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5180 --strictPort
```

In another shell at the repository root:

```powershell
node tests/run-demo-tests.mjs --tools-dir C:\path\to\tools\node_modules --url http://127.0.0.1:5180 --output .tmp-demo-tests
```

The demo runner exercises the changed controls and records full-page and targeted desktop/mobile screenshots. It asserts full-page reflow, preserves local scrolling and the accessible Actions heading in the wide data table, and saves the full-page axe inventory. Accessibility findings or document overflow fail the run. The earlier showcase compositions remain references; successful checks do not turn their demonstration content into product policy.
