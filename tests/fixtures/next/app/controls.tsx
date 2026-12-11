'use client'

import { useState } from 'react'
import { DSButton, DSDisclosure, DSField, DSHeading, DSSelect, DSStack, DSTextarea } from '@sunglade/design-system/core'
import { AppChoiceRow, AppDialog, AppJourneySteps, AppLoadingStates, AppProgress } from '@sunglade/design-system/app-care'

export default function Controls() {
  const [count, setCount] = useState(0)
  const [pending, setPending] = useState(false)
  const [url, setUrl] = useState('')
  const [notes, setNotes] = useState('')
  const [environment, setEnvironment] = useState('test')
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(false)
  const [open, setOpen] = useState(false)
  const [linkOpen, setLinkOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(0)
  const [progress, setProgress] = useState(1)
  return <section id="controls" aria-label="Interactive controls"><DSStack>
    <DSHeading level={2} size="task">Hydrated controls</DSHeading>
    <form onSubmit={(event) => { event.preventDefault(); setError(url.startsWith('https://') ? '' : 'Use a full https link.') }}>
      <DSStack>
        <DSButton onClick={() => setCount(value => value + 1)}>Count action</DSButton>
        <output aria-label="Action count">{count}</output>
        <DSButton disabled onClick={() => setCount(value => value + 1)}>Disabled action</DSButton>
        <DSButton loading={pending} loadingLabel="Saving sample…" onClick={() => { setPending(true); setTimeout(() => { setPending(false); setCount(value => value + 1) }, 600) }}>Save sample</DSButton>
        <DSButton href="#disabled-target" disabled onClick={() => setCount(value => value + 1)}>Disabled link</DSButton>
        <DSButton href="#loading-target" loading loadingLabel="Waiting for sample link">Sample link</DSButton>
        <DSField label="App link" hint="Use your test app." value={url} onChange={event => { setUrl(event.target.value); setError('') }} error={error} />
        <DSTextarea label="Review note" hint="Sample text stays in this page." value={notes} onChange={event => setNotes(event.target.value)} />
        <DSSelect label="Environment" value={environment} onChange={event => setEnvironment(event.target.value)}><option value="test">Test version</option><option value="report">Report only</option></DSSelect>
        <DSButton type="submit">Validate fields</DSButton>
      </DSStack>
    </form>
    <AppChoiceRow title="Include the sample check" body="A controlled choice." selected={selected} onChange={setSelected} />
    <AppChoiceRow title="Unavailable sample check" body="This option is disabled." disabled />
    <output aria-label="Selected state">{selected ? 'Included' : 'Not included'}</output>
    <DSDisclosure summary="Extra evidence"><p>Only disclosed evidence.</p></DSDisclosure>
    <DSButton onClick={() => setOpen(true)}>Open review dialog</DSButton>
    <output aria-label="Confirmed reviews">{confirmed}</output>
    <AppDialog open={open} onClose={() => setOpen(false)} title="Review sample change" description="This is an isolated package test." cancelLabel="Cancel review" confirmLabel="Confirm review" onConfirm={() => { setConfirmed(value => value + 1); setOpen(false) }}>
      <DSField label="Dialog note" defaultValue="Saved sample" />
      <DSButton disabled>Disabled dialog action</DSButton>
      <DSDisclosure summary="Hidden dialog details"><DSButton>Hidden action</DSButton></DSDisclosure>
    </AppDialog>
    <DSButton onClick={() => setLinkOpen(true)}>Open link confirmation</DSButton>
    <AppDialog open={linkOpen} onClose={() => setLinkOpen(false)} title="Confirm sample navigation" description="This link stays on the test page." confirmLabel="Visit sample destination" confirmHref="#link-done" />
    <AppProgress title="Sample progress" completed={progress} total={4} rows={[{ label: 'Sample step', status: 'Running', tone: 'brand' }]} />
    <DSButton onClick={() => setProgress(value => value + 1)}>Advance progress</DSButton>
    <AppProgress title="Unknown progress" rows={[]} />
    <AppProgress title="Invalid progress" completed={Number.NaN} total={Number.POSITIVE_INFINITY} rows={[]} />
    <AppProgress title="Negative progress" completed={-2} total={4} rows={[]} />
    <AppProgress title="Over-complete progress" completed={9} total={4} rows={[]} />
    <AppJourneySteps steps={['Check', 'Plan', 'Review']} current={1} />
    <AppLoadingStates title="Sample loading" description="No external request." />
  </DSStack></section>
}
