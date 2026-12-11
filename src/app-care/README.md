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
  AppChoiceRow,
  AppJourneySteps,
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

## Controlled APIs (unreleased)

`AppDialog` is a controlled native modal. Supply `open`, `onClose`, and either an
`onConfirm` action or a `confirmHref` navigation destination. A trigger belongs in
the consuming component. Cancel and Escape request closure; the consumer updates
`open`. The modal manages initial focus, Tab containment, background inertness,
scroll restoration, and focus return. `children`, `confirmDisabled`, and
`confirmLoading` support forms and asynchronous actions. Long content scrolls
inside the viewport. Nested modals are not supported by this API.

`AppChoiceRow` uses a native checkbox. A controlled selectable row needs `selected`
and `onChange`. A fixed presentation must be explicitly disabled so it cannot
appear actionable while ignoring input. The legacy `AppDecisionPattern` remains
a static composition example; its sample selections are disabled.

`AppProgress` accepts `completed` and `total` for a real progress value, with
optional `position` text. Without valid numeric progress it displays status rows
without a fabricated bar. `AppJourneySteps` takes `steps: string[]` and a
zero-based `current` index. Its compact mobile presentation is a progress
indicator, not navigation; retain separate destination controls.

Import these controls through the existing public entry point. Their client
boundaries do not require making all application content a Client Component.
See [migration examples and compatibility notes](../../docs/interactive-controls.md).
