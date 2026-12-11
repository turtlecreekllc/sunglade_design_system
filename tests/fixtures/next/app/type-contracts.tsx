import { DSButton } from '@sunglade/design-system/core'
import { AppChoiceRow, AppDialog } from '@sunglade/design-system/app-care'

// These files are checked by Next's real TypeScript build. An unused
// directive fails the build if an unsafe optional API is reintroduced.
// @ts-expect-error A modal needs an explicit lifecycle and confirmation action.
const incompleteDialog = <AppDialog title="Review" description="Example" confirmLabel="Confirm" />
// @ts-expect-error Enabled choices cannot silently omit the state callback.
const inertChoice = <AppChoiceRow title="Choice" body="Example" selected />
// @ts-expect-error Confirmation navigation and action are mutually exclusive.
const ambiguousDialog = <AppDialog open onClose={() => {}} title="Review" description="Example" confirmLabel="Confirm" confirmHref="#done" onConfirm={() => {}} />

export function ValidContracts({ disabled }: { disabled: boolean }) {
  return <>
    <AppChoiceRow title="Choice" body="Example" selected={false} onChange={() => {}} disabled={disabled} />
    <AppChoiceRow title="Disabled reference" body="Example" disabled />
    <DSButton onClick={event => { const button: HTMLButtonElement = event.currentTarget; button.focus() }}>Action</DSButton>
    <DSButton href="#done" onClick={event => { const anchor: HTMLAnchorElement = event.currentTarget; anchor.focus() }}>Link</DSButton>
  </>
}
