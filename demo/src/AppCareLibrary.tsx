import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  AppActionMenu as ActionMenu,
  AppChoiceRow as ChoiceRow,
  AppDataTable as DataTable,
  AppDecisionPattern as DecisionPattern,
  AppDialog,
  AppJourneySteps,
  AppLoadingStates as LoadingStates,
  AppNavigation as ApplicationNavigation,
  AppProductBar as AppBar,
  AppProgress,
  AppValidationPatterns as ValidationPatterns,
} from '@sunglade/design-system/app-care'
import {
  DSBadge,
  DSButton,
  DSCard,
  DSCluster,
  DSDisclosure,
  DSField,
  DSGrid,
  DSHeading,
  DSKicker,
  DSMain,
  DSNotice,
  DSPage,
  DSRule,
  DSSection,
  DSSelect,
  DSStack,
  DSSwatch,
  DSText,
  DSTextarea,
} from '@sunglade/design-system/core'
import {
  Action,
  AuditLink,
  BuildersHero,
  BuildersLearningStages,
  BuildersNotebook,
  BuildersPrompt,
  Closing,
  ContextVisual,
  FaqList,
  PageHero,
  ProblemCards,
  Requirement,
  WebsiteFooter,
  WebsiteHeader,
  WebsiteShell,
  Wordmark,
} from '@sunglade/design-system/website'

const colors = [
  ['Ink', '#1F2124', '--ds-color-ink'],
  ['Sunrise', '#E69024', '--ds-color-brand'],
  ['Deep purple', '#675083', '--ds-color-accent'],
  ['Warm paper', '#FFFCF6', '--ds-color-paper'],
  ['Soft ivory', '#FAF5ED', '--ds-color-surface'],
  ['Soft lavender', '#EEE8F4', '--ds-color-accent-soft'],
] as const


function BoardHeading({
  number,
  title,
  description,
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="app-board-heading">
      <DSKicker>{number} · Component library</DSKicker>
      <DSHeading level={2}>{title}</DSHeading>
      <DSText lead>{description}</DSText>
    </div>
  )
}

function Example({ label, children, wide = false }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={`app-example ${wide ? 'app-example-wide' : ''}`}>
      <p className="app-example-label">{label}</p>
      <div className="app-example-content">{children}</div>
    </div>
  )
}

function Foundations() {
  return (
    <DSSection label="Foundations">
      <DSStack>
        <BoardHeading
          number="01"
          title="Foundations"
          description="A warm, capable foundation for every App Care screen. Sunglade’s amber signals action, deep purple adds emphasis, and soft neutrals keep technical decisions calm and readable."
        />
        <DSGrid>
          {colors.map(([name, value, variable]) => (
            <DSSwatch key={name} name={name} value={value} variable={variable} />
          ))}
        </DSGrid>
        <div className="app-foundation-grid">
          <DSCard>
            <DSStack>
              <DSKicker>Type roles</DSKicker>
              <DSHeading level={3} visualLevel={2}>Pick what to <em>fix.</em></DSHeading>
              <DSHeading level={3}>How you’ll know it’s fixed</DSHeading>
              <DSText lead>We check a copy of your app, never the live one.</DSText>
              <DSText>Most important first. Pick as many as you like.</DSText>
              <p className="app-microcopy">Step 2 of 4 · Review</p>
            </DSStack>
          </DSCard>
          <DSCard tone="accent">
            <DSStack>
              <DSKicker>Shape and elevation</DSKicker>
              <div className="app-shape-row">
                <span className="app-shape app-shape-small">Small</span>
                <span className="app-shape app-shape-medium">Control</span>
                <span className="app-shape app-shape-large">Card</span>
              </div>
              <DSNotice>Soft corners and restrained shadows keep the product approachable without losing precision.</DSNotice>
            </DSStack>
          </DSCard>
        </div>
      </DSStack>
    </DSSection>
  )
}

function ButtonExample() {
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const timer = useRef<number | null>(null)
  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  function runSample() {
    if (timer.current !== null) return
    setRunning(true)
    setFinished(false)
    timer.current = window.setTimeout(() => {
      timer.current = null
      setRunning(false)
      setFinished(true)
    }, 700)
  }

  return (
    <DSStack>
      <DSCluster>
        <DSButton onClick={runSample} loading={running} loadingLabel="Running sample…">Run sample action</DSButton>
        <DSButton variant="secondary" disabled>Unavailable sample action</DSButton>
        <DSButton href="#patterns" variant="quiet">View pattern references</DSButton>
      </DSCluster>
      <DSText>The first control is a native button. The last is a link. The unavailable action is deliberately disabled in this example.</DSText>
      {finished && <DSNotice tone="success" role="status">Sample action finished. No data was sent.</DSNotice>}
    </DSStack>
  )
}

function FormExample() {
  const [link, setLink] = useState('')
  const [result, setResult] = useState('A new customer gets the welcome email within one minute.')
  const [environment, setEnvironment] = useState('test-copy')
  const [error, setError] = useState('')
  const [checked, setChecked] = useState(false)
  const linkRef = useRef<HTMLInputElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const parsed = new URL(link)
      if (!['https:', 'http:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) throw new Error('Invalid link')
    } catch {
      setError('Add a full app link, like https://example.test.')
      setChecked(false)
      linkRef.current?.focus()
      return
    }
    setError('')
    setChecked(true)
  }

  return (
    <form onSubmit={submit} noValidate>
      <DSStack>
        <DSField
          label="Sample app link"
          type="url"
          ref={linkRef}
          value={link}
          onChange={event => { setLink(event.target.value); setChecked(false) }}
          placeholder="https://example.test"
          hint="This form checks the link format only. It does not visit the app."
          error={error}
          required
        />
        <DSTextarea label="Sample result" value={result} onChange={event => { setResult(event.target.value); setChecked(false) }} />
        <DSSelect label="Sample environment" value={environment} onChange={event => { setEnvironment(event.target.value); setChecked(false) }}>
          <option value="test-copy">Test copy</option>
          <option value="check-report">Check report</option>
        </DSSelect>
        <div><DSButton type="submit">Check sample form</DSButton></div>
        {checked && <DSNotice tone="success" role="status">The sample link format is valid. Your {environment === 'test-copy' ? 'test-copy' : 'check-report'} example stays on this page; no data was sent.</DSNotice>}
        <DSDisclosure summary="How this example works">
          <DSText>The input, text area, and select are controlled by this page. Submit an empty or incomplete link to see its associated error and focus return. Changing a value clears the previous success message.</DSText>
        </DSDisclosure>
      </DSStack>
    </form>
  )
}

function ChoiceExample() {
  const [pinned, setPinned] = useState(true)
  const [updated, setUpdated] = useState(false)
  return (
    <DSStack>
      <div className="app-choice-group">
        <ChoiceRow title="Pin sample tool versions" body="A controlled checkbox. Click the row or press Space to change it." selected={pinned} onChange={setPinned} badge={pinned ? 'Selected' : undefined} />
        <ChoiceRow title="Update sample dependencies" body="A second independent selection, using the same public export." selected={updated} onChange={setUpdated} badge={updated ? 'Selected' : undefined} />
        <ChoiceRow title="Unavailable sample option" body="Disabled for this demonstration. No work is ordered by these choices." disabled />
      </div>
      <DSText>{Number(pinned) + Number(updated)} of 2 available sample options selected.</DSText>
    </DSStack>
  )
}

function ProgressExample() {
  const [completed, setCompleted] = useState(2)
  const labels = ['Open the sample page', 'Read the sample settings', 'Check the sample result', 'Prepare the sample report']
  return (
    <DSStack>
      <AppProgress
        title="Sample check progress"
        completed={completed}
        total={labels.length}
        rows={labels.map((label, index) => ({
          label,
          status: index < completed ? 'Done' : index === completed ? 'Next' : 'Waiting',
          tone: index < completed ? 'accent' : 'neutral',
        }))}
      />
      <DSCluster>
        <DSButton onClick={() => setCompleted(value => Math.min(value + 1, labels.length))} disabled={completed === labels.length}>Complete next sample step</DSButton>
        <DSButton variant="secondary" onClick={() => setCompleted(0)} disabled={completed === 0}>Reset sample progress</DSButton>
      </DSCluster>
      <DSText>The count controls the progress value. No external check runs in this example.</DSText>
    </DSStack>
  )
}

function JourneyExample() {
  const [current, setCurrent] = useState(0)
  const steps = ['Your app', 'Findings', 'The plan', 'The work', 'Payment & change']
  return (
    <DSStack>
      <AppJourneySteps steps={steps} current={current} />
      <DSCluster>
        <DSButton onClick={() => setCurrent(value => Math.min(value + 1, steps.length - 1))} disabled={current === steps.length - 1}>Next sample destination</DSButton>
        <DSButton variant="secondary" onClick={() => setCurrent(0)} disabled={current === 0}>Reset sample journey</DSButton>
      </DSCluster>
      <DSText>This is a progress indicator, not navigation. Narrow screens show the current destination and its position.</DSText>
    </DSStack>
  )
}

function DialogExample() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('Review the welcome-email check.')
  const [confirmedNote, setConfirmedNote] = useState('')
  return (
    <DSStack>
      <div><DSButton onClick={() => setOpen(true)}>Open sample dialog</DSButton></div>
      <DSText>Try Tab, Shift+Tab, and Escape. Closing returns focus to the opening button. The note is demonstration data kept only on this page.</DSText>
      {confirmedNote && <DSNotice role="status">Sample note kept in this page: {confirmedNote}</DSNotice>}
      <AppDialog
        open={open}
        onClose={() => setOpen(false)}
        title="A sample review"
        description="Edit this local sample note. Nothing is sent to GitHub or another service."
        cancelLabel="Cancel sample"
        confirmLabel="Keep sample note"
        confirmDisabled={!note.trim()}
        onConfirm={() => { setConfirmedNote(note.trim()); setOpen(false) }}
      >
        <DSField label="Sample review note" value={note} onChange={event => setNote(event.target.value)} hint="Add a note to enable Keep sample note." />
      </AppDialog>
    </DSStack>
  )
}

function Components() {
  return (
    <DSSection label="Components and states">
      <DSStack>
        <BoardHeading
          number="02"
          title="Components and states"
          description="The interactive control examples use local demonstration data and do not contact an app, GitHub, or a payment service. Larger legacy compositions remain layout references."
        />
        <div className="app-component-grid">
          <Example label="Application navigation" wide>
            <ApplicationNavigation />
          </Example>
          <Example label="Data table" wide>
            <DataTable />
          </Example>
          <Example label="Button">
            <ButtonExample />
          </Example>
          <Example label="Pill and badge">
            <DSCluster>
              <DSBadge tone="brand">2 we can fix now</DSBadge>
              <DSBadge tone="accent">Read-only</DSBadge>
              <DSBadge>Draft</DSBadge>
            </DSCluster>
          </Example>
          <Example label="Controlled form, errors, and disclosure" wide>
            <FormExample />
          </Example>
          <Example label="Choice row" wide>
            <ChoiceExample />
          </Example>
          <Example label="Segmented toggle">
            <div className="app-segment" role="group" aria-label="Fix timing">
              <span className="is-active">All at once</span>
              <span>One at a time</span>
            </div>
          </Example>
          <Example label="Callouts">
            <DSStack>
              <DSNotice>Connected. We can only read.</DSNotice>
              <div className="app-callout-danger">We couldn’t open that link. Check it and try again.</div>
            </DSStack>
          </Example>
          <Example label="Action menu">
            <ActionMenu />
          </Example>
          <Example label="Loading states">
            <LoadingStates />
          </Example>
          <Example label="Validation patterns" wide>
            <ValidationPatterns />
          </Example>
          <Example label="Cards" wide>
            <DSGrid>
              <DSCard>
                <DSStack>
                  <DSBadge>What could happen</DSBadge>
                  <DSHeading level={3}>A tool changes overnight</DSHeading>
                  <DSText>Your app may break without anyone touching it.</DSText>
                </DSStack>
              </DSCard>
              <DSCard tone="brand">
                <DSStack>
                  <DSBadge tone="brand">Your review</DSBadge>
                  <DSHeading level={3}>Fixes you picked: 2</DSHeading>
                  <DSText>$148 · Pay after you check</DSText>
                </DSStack>
              </DSCard>
            </DSGrid>
          </Example>
          <Example label="Progress" wide>
            <ProgressExample />
          </Example>
          <Example label="Responsive journey progress" wide>
            <JourneyExample />
          </Example>
          <Example label="Dialog" wide>
            <DialogExample />
          </Example>
        </div>
      </DSStack>
    </DSSection>
  )
}
function Patterns() {
  return (
    <DSSection label="App patterns">
      <DSStack>
        <BoardHeading
          number="03"
          title="App patterns"
          description="Sunglade primitives composed into the high-trust moments App Care needs: orientation, decisions, proof, and recovery."
        />
        <div className="app-pattern-stack">
          <div>
            <p className="app-example-label">App bar</p>
            <AppBar />
          </div>
          <div>
            <p className="app-example-label">Decision split</p>
            <DecisionPattern />
          </div>
          <div className="app-state-grid">
            <DSCard>
              <DSStack>
                <DSBadge>Nothing came up</DSBadge>
                <DSHeading level={3}>We didn’t find anything from the outside.</DSHeading>
                <DSText>Connecting GitHub lets us look closer. We can only read.</DSText>
                <DSButton href="#patterns" variant="secondary">Connect GitHub</DSButton>
              </DSStack>
            </DSCard>
            <DSCard tone="accent">
              <DSStack>
                <DSBadge tone="accent">Couldn’t open link</DSBadge>
                <DSHeading level={3}>We couldn’t open that link.</DSHeading>
                <DSText>Check the address, then try it again.</DSText>
                <DSButton href="#patterns">Retry</DSButton>
              </DSStack>
            </DSCard>
          </div>
        </div>
      </DSStack>
    </DSSection>
  )
}

function WebsiteComponents() {
  const marketingNavigation = [
    { label: 'What we fix', href: '#website-problems' },
    { label: 'How it works', href: '#website-context' },
    { label: 'Pricing', href: '#website-actions' },
    { label: 'FAQ', href: '#website-faq' },
    { label: 'Builders', href: '#website-builders' },
  ]
  const secondaryNavigation = [
    { label: 'App Care', href: '#patterns' },
    { label: 'About', href: '#website' },
    { label: 'Contact', href: '#website-actions' },
  ]
  const builderSteps = [
    { label: 'The idea', text: 'Make booking a class easier.', icon: 'sparkle' as const },
    { label: 'One requirement', text: 'People can tell if their place is confirmed.', icon: 'form' as const },
    { label: 'One check', text: 'Book a class. Look for the confirmation.', icon: 'check' as const },
  ]
  return (
    <DSSection label="Website components">
      <DSStack>
        <BoardHeading
          number="04"
          title="Website"
          description="The current Sunglade marketing system in use: responsive navigation, audit actions, contextual page heroes, content patterns, and Builders compositions."
        />
        <div className="app-component-grid">
          <Example label="Responsive site header" wide>
            <div id="website-demo-main">
              <WebsiteHeader
                primary={marketingNavigation}
                secondary={secondaryNavigation}
                currentPath="#website-problems"
                mainId="website-demo-main"
                menuId="website-demo-mobile-navigation"
              />
            </div>
          </Example>
          <Example label="Brand and actions" wide>
            <DSStack>
              <DSCluster>
                <Wordmark />
                <Action href="#website-context">See how it works</Action>
                <AuditLink />
                <Action href="#website-builders" style="dark">Explore Builders</Action>
              </DSCluster>
              <Requirement iconAlignment="center">Code is in GitHub and permission can be granted.</Requirement>
            </DSStack>
          </Example>
          <Example label="Contextual page hero" wide>
            <PageHero
              label="How it works"
              title={<>A clear path from stuck to <em>working.</em></>}
              intro="Start with a free audit, agree on the result and price, then approve what goes live."
              actions={<><AuditLink /><Action href="#website-faq">Read common questions</Action></>}
              art={<ContextVisual variant="process" />}
            />
          </Example>
          <Example label="Context visuals" wide>
            <div id="website-context" className="app-state-grid">
              <ContextVisual variant="pricing" />
              <ContextVisual variant="care" />
              <ContextVisual variant="requirements" />
              <ContextVisual variant="audit" />
            </div>
          </Example>
          <Example label="Problem cards" wide>
            <div id="website-problems">
              <ProblemCards
                items={[
                  { slug: 'sign-in', name: 'Sign-in', title: 'People cannot get back into the app.', icon: 'lock', tone: 'lavender' },
                  { slug: 'payments', name: 'Payments', title: 'A purchase stops before confirmation.', icon: 'card', tone: 'gold' },
                  { slug: 'saving', name: 'Saving', title: 'Work disappears or returns out of date.', icon: 'data', tone: 'neutral' },
                  { slug: 'mobile', name: 'Mobile', title: 'Important actions break on smaller screens.', icon: 'phone', tone: 'lavender' },
                ]}
              />
            </div>
          </Example>
          <Example label="FAQ" wide>
            <div id="website-faq">
              <FaqList
                items={[
                  { title: 'What’s included in the free audit?', text: 'A clear look at what may be wrong and the best place to start.' },
                  { title: 'When do I pay?', text: 'Only after the result, price, and proof are clear.' },
                  { title: 'Do I approve changes?', text: 'Yes. You choose what goes live after reviewing the working copy.' },
                ]}
              />
            </div>
          </Example>
          <Example label="Builders hero" wide>
            <div id="website-builders">
              <BuildersHero
                tag="Founding pilot in the works"
                title={<>Make your idea real, <em>one useful step</em> at a time.</>}
                promise="Bring an idea. Learn how to build it. Make progress each week."
                body="Work on your own project, make a small plan, test what you build, and use feedback to choose what comes next."
                actionHref="#website-builders"
                status="Share your idea and we’ll send the dates and details when they’re ready."
                visual={<BuildersNotebook steps={builderSteps} />}
              />
            </div>
          </Example>
          <Example label="Builders learning stages" wide>
            <BuildersLearningStages
              stages={[
                { title: 'Find the need', detail: 'Start with a real person and a real problem.', work: 'A useful problem statement' },
                { title: 'Write the result', detail: 'Describe what should happen in plain language.', work: 'One clear requirement' },
                { title: 'Build one step', detail: 'Make the smallest useful version you can test.', work: 'A working increment' },
                { title: 'Learn from it', detail: 'Use what happened to choose the next step.', work: 'Evidence and a decision' },
              ]}
            />
          </Example>
          <Example label="Builders prompt">
            <BuildersPrompt eyebrow="Try this on your idea" title="Ask what happened last time.">
              Choose one person you want to help. Where did they get stuck, and what should happen instead?
            </BuildersPrompt>
          </Example>
          <Example label="Closing call to action">
            <Closing
              title={<>Let’s take the <em>next step.</em></>}
              body="Tell us what’s stuck. We’ll help you see what to do next."
            />
          </Example>
          <Example label="Responsive site footer" wide>
            <WebsiteFooter
              primary={marketingNavigation}
              secondary={secondaryNavigation}
              message="From AI-built app to a product people can use."
            />
          </Example>
        </div>
      </DSStack>
    </DSSection>
  )
}

export default function AppCareLibrary() {
  const libraryNavigation = [
    { label: '01 Foundations', href: '#foundations' },
    { label: '02 Components', href: '#components' },
    { label: '03 Patterns', href: '#patterns' },
    { label: '04 Website', href: '#website' },
  ]
  return (
    <WebsiteShell>
      <DSPage>
        <WebsiteHeader
          primary={libraryNavigation}
          productName="App Care"
          mainId="library-main"
          menuId="library-mobile-navigation"
        />
        <PageHero
          label="App care · Product design system"
          title={<>Your app, cared for with <em>clarity.</em></>}
          intro="A practical component library for turning technical findings into calm decisions, visible proof, and a clear next step."
        />
        <div id="library-main">
          <DSMain>
            <div className="app-library">
              <div id="foundations"><Foundations /></div>
              <DSRule />
              <div id="components"><Components /></div>
              <DSRule />
              <div id="patterns"><Patterns /></div>
              <DSRule />
              <div id="website"><WebsiteComponents /></div>
            </div>
          </DSMain>
        </div>
        <WebsiteFooter
          primary={libraryNavigation}
          productName="App Care"
          message="Warm, capable, and clear."
        />
      </DSPage>
    </WebsiteShell>
  )
}
