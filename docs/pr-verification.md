# Interactive-controls PR verification

## Scope and provenance

Prepared from `main` at `3e2f03fd0c91d564cddff7a09c8fd898335108f8`
(v1.2.1). The initial four-file control patch came from the App Care prototype's
v1.1.0 baseline, `a0cc1fd24a5bb58f0376717b7370e640daae4afe`.
The newer website compositions and stylesheet exports were retained. Existing
release tags, package versions, dependencies, lockfiles, and canonical SVG assets
are unchanged. This is an unreleased API migration, not a new package release.

The package previously exposed static anchors, fields, checkbox-like rows, a
static dialog, and fixed progress. The prototype supplied live behavior, but an
upstream migration also needed usable demo call sites and explicit React client
boundaries. New client modules keep the public imports stable while leaving core
typography and layout server-compatible. The migration guide records the required
dialog/selection API changes and the default button type.

## Findings corrected during verification

| Finding | Evidence and correction |
|---|---|
| Incomplete modal/choice call sites | Demo supplied no modal lifecycle or selection handlers. The API now requires these contracts, examples own state, and negative TypeScript checks reject incomplete calls. |
| Next.js SVG import mismatch | Browser check failed with `Broken image: [object Object]`. `SungladeBrand` and website `Wordmark` now use one internal string/metadata URL adapter; canonical image files are unchanged. |
| Test fixture used the old aggregate stylesheet | Unstyled Wordmark images retained their intrinsic 1556px width. The fixture now imports v1.2.1's documented core, App Care, and website styles separately; no package overflow rule conceals this mistake. |
| Decorative skeleton had an invalid accessible label | Its generic wrapper had `aria-label="Loading summary"` despite containing only decorative bars. `aria-hidden="true"` removes the redundant decoration; the adjacent loading status remains available. |
| Existing mobile table-label overflow | The absolute visually hidden Actions label escaped its static scroll container, making a 390px document 714px wide. A containing block keeps that label within the table while preserving its accessible name and table scrolling. |

The first type-contract run also caught an accidental directive in a test
comment. The comment was corrected; the three intended negative API checks
remain enforced. No failed test is counted as a pass.

## Executed checks

Run instructions and tool provisioning are in [tests/README.md](../tests/README.md).
The standalone runners generate JSON, full logs, accessibility findings, and PNGs
under `.tmp-package-tests/` and `.tmp-demo-tests/`. Those artifacts are generated
locally rather than committed as build output.

Verified December 10, 2026. The toolchain is Node 22.22.0, Next.js 16.3.1 with
webpack, React/React DOM 19.2.8 and TypeScript 5.9.3 for the isolated Next consumer,
Playwright 1.66.0, axe 4.14.1, and Microsoft Edge 158.0.4370.61. The existing demo
uses its own unchanged npm lockfile, TypeScript 5.8.3, and Vite 6.4.6.

| Check | Final observed result |
|---|---|
| `npm.cmd run build --prefix demo` | Exit 0; TypeScript and Vite production build; 45 modules transformed |
| `node tests/run-package-tests.mjs --tools-dir <tools/node_modules> --next-tools-dir <next/node_modules>` | Next production build exit 0; 13 checks passed, 0 failed |
| `node tests/run-demo-tests.mjs --tools-dir <tools/node_modules> --url http://127.0.0.1:5180` | 6 checks passed, 0 failed |
| Public Server Component imports and hydrated controls | Server-rendered content present before hydration; no browser exceptions or hydration errors |
| API contracts | Incomplete dialog, inert enabled choice, and ambiguous confirmation rejected by TypeScript; valid native events and dynamic disabled state compile |
| Package responsive/accessibility sweep | 1280, 390, and 320px reflow passed; full fixture and open dialog axe scans reported zero violations; mobile menu and reduced-motion checks passed |
| Full demo responsive/accessibility sweep | Zero axe violations; document/viewport 1280/1280 and 390/390 |
| Wide table regression | Local horizontal scroll remains operable; accessible Actions column header retained |
| Canonical assets | All brand images loaded with nonzero intrinsic dimensions through Next asset handling |
| Visual inspection | Actual desktop choice and mobile form/dialog captures reviewed; no clipping or unresolved defect observed in those captures |
| Source snapshot | All 27 source files matched the final package-run SHA256 snapshot; the only subsequent source edit removed one extra blank line at the end of `app-care/controls.tsx` |
| Git hygiene | `git diff --check` exit 0; manifests, lockfile, and canonical assets unchanged from the PR base |

Final runner output:

```text
next-build.log: exit 0
13 passed; 0 failed.
Demo reference inventory at 1280px: 0 axe rule findings
Demo reference inventory at 390px: 0 axe rule findings
6 passed; 0 failed.
```

The package checks cover real actions, field edits and validation, loading and
disabled behavior, suppressed link navigation, Space selection, disclosure,
modal action/link confirmation, forward/reverse focus containment, Escape/focus
return, valid/invalid/clamped progress, asset loading, and viewport behavior.
No assertion excludes the loading reference or table from the final scans.

## Limits and release handoff

- The Next smoke test exercises an actual App Router production build, Server
  Component imports, hydration, and browser interaction. It does not establish
  compatibility with every Next version or the Turbopack build path.
- Browser checks use Microsoft Edge. Automated accessibility scans and keyboard
  checks are not a complete assistive-technology certification.
- The demo still includes explicitly identified legacy layout references. The
  PR makes the changed control examples functional; it does not implement every
  service workflow suggested by historical demonstration copy.
- Test tooling is supplied from explicit installed tool directories. There is
  no new CI workflow or dependency-install side effect in the package.
- The existing package version remains 1.2.1. Review the breaking dialog/choice
  contracts and choose the release version before publishing. No tag is moved,
  and no merge, deployment, or release is performed by this PR.
