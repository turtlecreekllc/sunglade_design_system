# Interactive controls — unreleased migration

This branch carries the App Care prototype's shared controls forward from the
recorded v1.1.0 baseline onto v1.2.1. It preserves v1.2.1's website components and
separate stylesheet exports. These additions are not available in the existing
release tags. No package version, dependency, lockfile, or tag changes are part of
this PR. Choose the release version after reviewing the API migrations below;
do not describe this as an unchanged, drop-in patch release.

## What changes

| Public API | New behavior | Consumer responsibility |
|---|---|---|
| `DSButton` | Native button without `href`; anchor with `href`; loading/disabled behavior; quiet variant | Explicitly set `type="submit"` for form submission; own the action and server idempotency |
| `DSField`, `DSTextarea`, `DSSelect` | Native props/refs, controlled state, unique labels, errors and descriptions | Own values, validation and persistence |
| `DSDisclosure` | Native keyboard-operable optional details | Supply meaningful summary and content |
| `DSHeading` | Optional task-sized hierarchy and native heading props/ref | Keep semantic heading levels independent of visual size |
| `DSNotice` | Information, danger and success tones; native div attributes | Opt into alert/status announcements when needed |
| `AppChoiceRow` | Controlled native checkbox or explicitly disabled presentation | Provide selection state and change handler for enabled rows |
| `AppDialog` | Controlled native modal, focus lifecycle, Escape, scroll restoration | Provide open/close state and a real confirmation action or destination |
| `AppProgress` | Progress from supplied numbers; status-only when unknown | Supply actual progress, not a cosmetic percentage |
| `AppJourneySteps` | Full desktop steps, compact mobile current-step text | Retain essential navigation separately |

Shared CSS also supplies control focus/disabled states, input font inheritance,
field errors, notice tones, task typography, wrapping, natural badge width, and
component-layer reduced-motion behavior. `DSStack` owns spacing between its
children and removes their default block margins. Existing compositions should
be checked for reliance on those margins. The demo exercises the current App Care
and website compositions together.

## Dialog migration

Previously `AppDialog` rendered a permanently visible static example. It now
opens only when its owner sets `open`. Do not replace a static example with an
always-open modal that cannot close.

```tsx
'use client'

import { useState } from 'react'
import { DSButton } from '@sunglade/design-system/core'
import { AppDialog } from '@sunglade/design-system/app-care'

export function ExampleDialog() {
  const [open, setOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  return <>
    <DSButton onClick={() => setOpen(true)}>Review example</DSButton>
    <AppDialog
      open={open}
      onClose={() => setOpen(false)}
      title="Use this example?"
      description="This demonstrates a local confirmation."
      confirmLabel="Use example"
      onConfirm={() => { setConfirmed(true); setOpen(false) }}
    />
    {confirmed && <p role="status">Example selected.</p>}
  </>
}
```

Use `confirmHref` instead of `onConfirm` when confirmation navigates. Opening a
modal does not perform a service action. Its loading state does not implement
backend deduplication or payment safety. The modal intentionally does not dismiss
on backdrop click and does not support nesting.

## Selection migration

```tsx
const [selected, setSelected] = useState(false)

<AppChoiceRow
  title="Example selection"
  body="A selectable example, not a service quote."
  selected={selected}
  onChange={setSelected}
/>
```

For a read-only sample, pass `disabled` explicitly. Legacy static product patterns
are examples rather than authoritative prices, permissions, or service promises.
This PR does not turn every historical composite into a complete product flow.

## Next.js boundaries

Keep the documented configuration:

```ts
const nextConfig = {
  transpilePackages: ['@sunglade/design-system'],
}
export default nextConfig
```

Core controls and the App Care checkbox/modal own explicit client boundaries.
Static core typography, layout, cards, notices, and disclosures remain usable from
Server Components. Pass callbacks from a consumer Client Component; ordinary
functions cannot be serialized from a Server Component into client controls.

The existing website module contains responsive menu state. It is marked as a
client module without changing its public APIs or stylesheet isolation. Splitting
all existing website compositions is outside this control migration.

The real Next.js browser check also exposed a canonical-logo import mismatch:
Next returns static image metadata where Vite returns a URL string. An internal
adapter now accepts either shape in `SungladeBrand` and `Wordmark`. The SVG files
and public brand props are unchanged; no consumer asset-loader override is needed.

This follows [Next.js's client-boundary guidance](https://nextjs.org/docs/app/getting-started/server-and-client-components).
Source directives alone are not validation; the standalone smoke fixture checks
the public imports with an actual App Router build and browser interaction.

## Styles and fonts

Keep imports at the app entry point. App Care consumers use:

```tsx
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/app-care/styles.css'
import '@sunglade/design-system/fonts.css' // omit when the app owns font loading
```

Marketing consumers continue to use the existing website stylesheet/font exports.
Do not reintroduce App Care styles into marketing entry points. Public import
paths, assets, palette tokens, and React peer requirements are preserved.

## Verification

See [the standalone test instructions](../tests/README.md) and the
[PR verification record](pr-verification.md). The App Care prototype previously
verified these controls in its own journeys; the upstream checks exercise the
package's current demo and consumer boundaries independently.
