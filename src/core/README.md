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

Import reusable primitives from `@sunglade/design-system/core`:

- Layout: `DSPage`, `DSHeader`, `DSMain`, `DSSection`, `DSStack`, `DSCluster`, `DSGrid`
- Typography: `DSHeading`, `DSText`, `DSKicker`
- Actions and labels: `DSButton`, `DSBadge`
- Surfaces: `DSCard`, `DSNotice`
- Forms: `DSField`, `DSTextarea`, `DSSelect`
- Optional detail: `DSDisclosure`
- Brand and documentation: `DSLogo`, `DSSwatch`, `DSRule`

## Principles

1. Lead with a real outcome.
2. Show a clear path and concrete checks.
3. Keep requirements, price, review, and approval visible.
4. Use amber for action, deep purple for emphasis, and warm neutrals for most surfaces.
5. Preserve visible focus, readable contrast, and reduced-motion preferences.

## Reference

Run the root `demo/` showcase to review the public exports together.

## Interactive controls (unreleased)

`DSButton` renders an anchor when `href` is provided and a native button otherwise.
Native buttons default to `type="button"`; use `type="submit"` for form submission.
Both forms accept matching native attributes and support `disabled`, `loading`,
and `loadingLabel`. Disabled/loading links do not retain a navigable destination.
`quiet` joins the existing `primary`, `secondary`, and `dark` variants.

`DSField`, `DSTextarea`, and `DSSelect` accept their native element props, including
controlled values, change handlers, disabled state, and React 19 refs. `label` is
required; `hint` and `error` are associated descriptions. Errors set
`aria-invalid` without changing the accessible field name. IDs are unique when
the caller does not provide one. Supply native `option` children to `DSSelect`.

`DSDisclosure` uses native `details` and `summary`, accepts a `summary` React node,
and forwards native details props. `DSHeading size="task"` provides a smaller
task hierarchy without changing the default display sizing. `DSNotice` supports
`info`, `danger`, and `success` tones; choose an announcement role explicitly
when the content needs one.

Interactive controls live in a client module behind the existing public exports.
Do not import that implementation file directly. Static primitives retain their
server-safe implementation. See the [migration guide](../../docs/interactive-controls.md)
for consumer examples and compatibility notes.
