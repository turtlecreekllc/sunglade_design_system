# Sunglade design system

One source for Sunglade foundations, App Care product primitives, and website
compositions.

## Install

Install from a release tag (pin to a tag or an exact commit):

```sh
npm install @sunglade/design-system@github:turtlecreekllc/sunglade_design_system#v1.2.1
```

The package ships TypeScript source. Next.js consumers add
`transpilePackages: ['@sunglade/design-system']` to `next.config`.

Interactive exports own their client boundaries. Keep state and event handlers in
a consumer Client Component; typography and layout can still be imported from a
Server Component. See [the control migration guide](docs/interactive-controls.md)
for the unreleased APIs on this branch and the required dialog/selection changes.

To release: bump `version` in `package.json`, merge to `main`, then tag
`vX.Y.Z` on that commit and push the tag.

## Demo

`demo/` is the component showcase. It links the package from the repo root:

```sh
cd demo && npm install && npm run dev
```

## Entry points

```tsx
import { DSButton, DSCard } from '@sunglade/design-system/core'
import { AppNavigation, AppDataTable } from '@sunglade/design-system/app-care'
import { WebsiteHeader, PageHero, WebsiteFooter } from '@sunglade/design-system/website'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/website/styles.css'
import '@sunglade/design-system/website/fonts.css'
```

`website/fonts.css` loads DM Sans and upright/italic Fraunces from Google Fonts.
Skip it if the app already owns font loading.

- `core` owns tokens and universal primitives.
- `app-care` owns application navigation, tables, menus, validation, loading,
  dialogs, and product patterns.
- `website` owns responsive marketing navigation and footer compositions,
  contextual heroes and visuals, content patterns, and Builders compositions.
- The root entry point exposes the complete API.

Consumers should depend on this package and must not copy component
implementations or token values into an application.

Website and App Care styles are isolated. Marketing consumers must not import
`app-care/styles.css`; App Care consumers need not import website styles.

## Validate changes

The demo builds with its existing locked dependencies:

```sh
npm ci --prefix demo
npm run build --prefix demo
```

The focused control and Next.js smoke checks are documented in
[tests/README.md](tests/README.md). Test tooling is supplied separately; the package
does not gain runtime dependencies from the test harness.
