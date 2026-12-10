# Sunglade design system

One source for Sunglade foundations, App Care product primitives, and website
compositions.

## Entry points

```tsx
import { DSButton, DSCard } from '@sunglade/design-system/core'
import { AppNavigation, AppDataTable } from '@sunglade/design-system/app-care'
import { WebsiteHeader, PageHero, WebsiteFooter } from '@sunglade/design-system/website'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/website/styles.css'
```

- `core` owns tokens and universal primitives.
- `app-care` owns application navigation, tables, menus, validation, loading,
  dialogs, and product patterns.
- `website` owns responsive marketing navigation and footer compositions,
  page heroes, contextual visuals, content primitives, and Builders patterns.
- The root entry point exposes the complete API.

Consumers should depend on this workspace package and must not copy component
implementations or token values into an application.

## Isolated styles

Import only the styles for the surface being built:

```tsx
// Marketing site
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/website/styles.css'
import '@sunglade/design-system/website/fonts.css'

// App Care
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/app-care/styles.css'
```

`website/styles.css` never imports App Care CSS. The legacy aggregate
`styles.css` now contains core styles only.
