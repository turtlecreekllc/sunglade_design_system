# Sunglade design system

One source for Sunglade foundations, App Care product primitives, and website
compositions.

## Entry points

```tsx
import { DSButton, DSCard } from '@sunglade/design-system/core'
import { AppNavigation, AppDataTable } from '@sunglade/design-system/app-care'
import { WebsiteHero, WebsiteFooter } from '@sunglade/design-system/website'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/styles.css'
```

- `core` owns tokens and universal primitives.
- `app-care` owns application navigation, tables, menus, validation, loading,
  dialogs, and product patterns.
- `website` owns marketing navigation, hero, and footer compositions.
- The root entry point exposes the complete API.

Consumers should depend on this workspace package and must not copy component
implementations or token values into an application.
