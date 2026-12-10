# App Care system

`app-care` is the reusable application layer built on the Sunglade foundations
in the package `core` entry point.

## Public API

Import components from the barrel:

```tsx
import {
  AppCareBrand,
  AppNavigation,
  AppDataTable,
  AppActionMenu,
  AppDialog,
  AppProgress,
  AppLoadingStates,
  AppValidationSummary,
  AppValidatedField,
} from '@sunglade/design-system/app-care'
```

The barrel also re-exports the Sunglade foundation components. Product code
should consume this entry point and the package stylesheet instead of copying
component implementations or token values.

Every application component exports its props interface and accepts content
overrides. The component-library page imports this same API, making it an
executable usage reference rather than a separate visual mock.
