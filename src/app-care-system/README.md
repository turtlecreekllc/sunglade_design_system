# App Care system

`app-care-system` is the reusable application layer built on the preserved
Sunglade foundations in `src/design-system`.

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
} from './app-care-system'
```

The barrel also re-exports the Sunglade foundation components and loads the
system stylesheet. Product code should consume this entry point instead of
copying component implementations or token values.

Every application component exports its props interface and accepts content
overrides. The component-library page imports this same API, making it an
executable usage reference rather than a separate visual mock.
