# Sunglade design-system contract

`@sunglade/design-system` is the only design-system source for this workspace.

## Import boundaries

- Use `@sunglade/design-system/core` for universal foundations and primitives.
- Use `@sunglade/design-system/app-care` for application components and product patterns.
- Use `@sunglade/design-system/website` for website compositions.
- Import `@sunglade/design-system/tokens.css` and
  `@sunglade/design-system/core/styles.css` once at the application entry point.
- Marketing sites add `@sunglade/design-system/website/styles.css` and may add
  `@sunglade/design-system/website/fonts.css`.
- App Care adds `@sunglade/design-system/app-care/styles.css`.
- Never import App Care styles into a marketing-site entry point.

## Change rules

- Do not copy package components or token values into an application.
- Promote behavior shared by website and application surfaces into `core`.
- Keep product workflows in `app-care` and marketing compositions in `website`.
- Keep all marketing selectors under `website-*`; do not couple them to
  App Care's `app-*` classes.
- Add or change the package API before migrating consuming screens.
- Make the component-library page render public exports rather than parallel examples.
- Put stateful controls behind explicit client boundaries; retain server-safe
  typography and layout exports. A consumer's `transpilePackages` setting does
  not establish a React client boundary.
- Use native action and field semantics. Controlled selection and dialog APIs
  must require the handlers needed to operate them; examples must supply them.
- Keep progress tied to supplied values. Omit a percentage when progress is unknown.
- Version API changes in `package.json` and tag the release `vX.Y.Z`.

## Agent instruction

Before redesigning or implementing a screen, inspect the relevant package entry
point and its exported prop types. Use existing components first. If a required
capability is missing, add the smallest reusable extension to the package rather
than creating an application-local substitute.
