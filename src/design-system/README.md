# Sunglade design system

This module captures the shared “solar modern” language used by the Sunglade marketing site and Sunglade Builders.

## Foundations

`tokens.css` is the source of truth for:

- Brand and semantic colors
- Display and body typefaces
- Border radii
- Card elevation
- Focus treatment

Use semantic variables such as `--ds-color-brand` and `--ds-color-accent` instead of copying color values into feature code.

## Components

Import reusable primitives from `src/design-system`:

- Layout: `DSPage`, `DSHeader`, `DSMain`, `DSSection`, `DSStack`, `DSCluster`, `DSGrid`
- Typography: `DSHeading`, `DSText`, `DSKicker`
- Actions and labels: `DSButton`, `DSBadge`
- Surfaces: `DSCard`, `DSNotice`
- Forms: `DSField`
- Brand and documentation: `DSLogo`, `DSSwatch`, `DSRule`

## Principles

1. Lead with a real outcome.
2. Show a clear path and concrete checks.
3. Keep requirements, price, review, and approval visible.
4. Use amber for action, deep purple for emphasis, and warm neutrals for most surfaces.
5. Preserve visible focus, readable contrast, and reduced-motion preferences.

## Reference

Run the site and open `/design-system` to review the foundations and components together.
