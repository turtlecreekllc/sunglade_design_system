# Sunglade design system

One source for Sunglade foundations, App Care product primitives, and website
compositions.

## Install

Install from a release tag (pin to a tag or an exact commit):

```sh
npm install @sunglade/design-system@github:turtlecreekllc/sunglade_design_system#v1.1.0
```

The package ships TypeScript source. Next.js consumers add
`transpilePackages: ['@sunglade/design-system']` to `next.config`.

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
import { WebsiteHero, WebsiteFooter } from '@sunglade/design-system/website'
import '@sunglade/design-system/fonts.css'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/styles.css'
```

`fonts.css` loads DM Sans and Fraunces from Google Fonts. Import it first: an `@import url()` must come before every other rule, so it lives outside `styles.css`. Skip it if the app already loads these fonts itself.

- `core` owns tokens and universal primitives.
- `app-care` owns application navigation, tables, menus, validation, loading,
  dialogs, and product patterns.
- `website` owns marketing navigation, hero, and footer compositions.
- The root entry point exposes the complete API.

Consumers should depend on this package and must not copy component
implementations or token values into an application.
