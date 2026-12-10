# Website layer

The website entry point mirrors the current Sunglade marketing-site patterns
without importing App Care styles.

## Required imports

```tsx
import {
  WebsiteShell,
  WebsiteHeader,
  PageHero,
  WebsiteFooter,
} from '@sunglade/design-system/website'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/website/styles.css'
```

Font loading is consumer-owned. Import
`@sunglade/design-system/website/fonts.css` when the site does not already load
DM Sans and upright/italic Fraunces.

## Public groups

- Brand and actions: `Wordmark`, `Icon`, `Action`, `AuditLink`
- Marketing structure: `WebsiteShell`, `WebsiteHeader`, `WebsiteFooter`
- Page content: `PageHero`, `Requirement`, `ContextVisual`, `FaqList`,
  `ProblemCards`, `Closing`
- Builders: `BuildersHeader`, `BuildersHero`, `BuildersNotebook`,
  `BuildersLearningStages`, `BuildersRhythm`, `BuildersPrompt`, `BuildersFit`,
  `BuildersMission`, `BuildersFooter`

Routing, metadata, analytics consent, business copy, and content collections
remain consumer responsibilities.
