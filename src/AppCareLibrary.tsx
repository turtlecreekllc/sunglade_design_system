import type { ReactNode } from 'react'
import {
  DSBadge,
  DSButton,
  DSCard,
  DSCluster,
  DSField,
  DSGrid,
  DSHeading,
  DSKicker,
  DSMain,
  DSNotice,
  DSPage,
  DSRule,
  DSSection,
  DSStack,
  DSSwatch,
  DSText,
} from './design-system'

const colors = [
  ['Ink', '#1F2124', '--ds-color-ink'],
  ['Sunrise', '#E69024', '--ds-color-brand'],
  ['Deep purple', '#675083', '--ds-color-accent'],
  ['Warm paper', '#FFFCF6', '--ds-color-paper'],
  ['Soft ivory', '#FAF5ED', '--ds-color-surface'],
  ['Soft lavender', '#EEE8F4', '--ds-color-accent-soft'],
] as const

function BrandMark({
  compact = false,
  monochrome = false,
}: {
  compact?: boolean
  monochrome?: boolean
}) {
  return (
    <div className={`app-brand ${compact ? 'app-brand-compact' : ''}`}>
      <img
        className="app-brand-logo"
        src={monochrome ? '/brand/sunglade-black.svg' : '/brand/sunglade-color.svg'}
        alt="Sunglade"
      />
      <span className="app-brand-product">App Care</span>
    </div>
  )
}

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

function ChoiceRow({
  title,
  body,
  badge,
  selected = false,
}: {
  title: string
  body: string
  badge?: string
  selected?: boolean
}) {
  return (
    <div className={`app-choice ${selected ? 'is-selected' : ''}`} role="checkbox" aria-checked={selected}>
      <span className="app-choice-check" aria-hidden="true">{selected ? '✓' : ''}</span>
      <span className="app-choice-copy">
        <strong>{title}</strong>
        <span>{body}</span>
      </span>
      {badge && <DSBadge tone={selected ? 'brand' : 'neutral'}>{badge}</DSBadge>}
    </div>
  )
}

function StatusRow({
  label,
  status,
  tone = 'neutral',
}: {
  label: string
  status: string
  tone?: 'neutral' | 'brand' | 'accent' | 'danger'
}) {
  return (
    <div className="app-status-row">
      <span className={`app-status-dot app-status-${tone}`} aria-hidden="true" />
      <span>{label}</span>
      <span className="app-status-name">{status}</span>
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

function Components() {
  return (
    <DSSection label="Components and states">
      <DSStack>
        <BoardHeading
          number="02"
          title="Components and states"
          description="The controls App Care uses to turn technical findings into clear, reviewable choices. Every component inherits Sunglade’s semantic tokens and visual rhythm."
        />
        <div className="app-component-grid">
          <Example label="Button">
            <DSCluster>
              <DSButton href="#patterns">Start free check</DSButton>
              <DSButton href="#patterns" variant="secondary">See an example</DSButton>
              <DSButton href="#patterns" variant="dark">Connect GitHub</DSButton>
            </DSCluster>
          </Example>
          <Example label="Pill and badge">
            <DSCluster>
              <DSBadge tone="brand">2 we can fix now</DSBadge>
              <DSBadge tone="accent">Read-only</DSBadge>
              <DSBadge>Draft</DSBadge>
            </DSCluster>
          </Example>
          <Example label="Text field" wide>
            <div className="app-field-row">
              <DSField label="Your app’s link" placeholder="https://your-app.com" hint="We only look from the outside." />
              <DSButton href="#patterns">Check it</DSButton>
            </div>
          </Example>
          <Example label="Choice row" wide>
            <div className="app-choice-group">
              <ChoiceRow
                title="Fix first"
                body="May run outside tools that can change without warning."
                badge="Start here"
                selected
              />
              <ChoiceRow
                title="Out-of-date parts"
                body="May fall behind on fixes to the parts it’s built on."
                badge="1"
              />
              <ChoiceRow
                title="Unclear ownership"
                body="May not say who looks after each part."
              />
            </div>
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
            <div className="app-progress-panel">
              <div className="app-progress-head">
                <strong>Checking your app</strong>
                <span>2 of 4</span>
              </div>
              <div className="app-progress-track"><span /></div>
              <div className="app-status-list">
                <StatusRow label="Opened your link" status="done" tone="accent" />
                <StatusRow label="Read what it says about itself" status="done" tone="accent" />
                <StatusRow label="Looking at the tools it uses" status="running" tone="brand" />
                <StatusRow label="Writing up what we found" status="next" />
              </div>
            </div>
          </Example>
          <Example label="Dialog" wide>
            <div className="app-dialog-stage">
              <div className="app-dialog">
                <DSStack>
                  <DSKicker>Before we continue</DSKicker>
                  <DSHeading level={3}>Before we open GitHub</DSHeading>
                  <DSText>GitHub will ask which app to share. We can only read it; we never change your code without asking.</DSText>
                  <DSCluster>
                    <DSButton href="#components" variant="secondary">Cancel</DSButton>
                    <DSButton href="#patterns">Continue to GitHub</DSButton>
                  </DSCluster>
                </DSStack>
              </div>
            </div>
          </Example>
        </div>
      </DSStack>
    </DSSection>
  )
}

function AppBar() {
  return (
    <div className="app-product-bar">
      <BrandMark compact />
      <ol className="app-steps">
        <li className="is-done">Review</li>
        <li className="is-current" aria-current="step">Verify</li>
        <li>Confirm</li>
        <li>Fix</li>
      </ol>
      <DSBadge tone="accent">If it doesn’t work, you don’t pay.</DSBadge>
    </div>
  )
}

function DecisionPattern() {
  return (
    <div className="app-decision">
      <div className="app-decision-main">
        <DSStack>
          <DSKicker>Here’s what we found.</DSKicker>
          <DSHeading level={3} visualLevel={2}>Pick what to <em>fix.</em></DSHeading>
          <DSText lead>Choose the improvements you want us to prove on a safe copy first.</DSText>
          <div className="app-choice-group">
            <ChoiceRow title="Fix first" body="Outside tools can change without warning." badge="$99" selected />
            <ChoiceRow title="Out-of-date parts" body="Dependencies can fall behind known fixes." badge="$49" selected />
          </div>
          <div className="app-total">
            <span><strong>Fixes you picked: 2</strong><small>Pay after you check</small></span>
            <strong>$148</strong>
          </div>
          <DSButton href="#patterns">Fix these 2</DSButton>
        </DSStack>
      </div>
      <div className="app-decision-detail">
        <DSCard tone="accent">
          <DSStack>
            <DSBadge tone="accent">What we saw</DSBadge>
            <DSHeading level={3}>Your app pulls in 3 outside tools by name only</DSHeading>
            <DSText>If one changes, your app gets the new version without a check.</DSText>
          </DSStack>
        </DSCard>
        <DSCard tone="brand">
          <DSStack>
            <DSBadge tone="brand">What we’d do</DSBadge>
            <DSHeading level={3}>Pin each one to a version that works today</DSHeading>
            <DSText>You see it pass on a copy of your app before anything goes live.</DSText>
          </DSStack>
        </DSCard>
      </div>
    </div>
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

export default function AppCareLibrary() {
  return (
    <DSPage>
      <header className="app-hero">
        <div className="app-hero-inner">
          <nav className="app-topbar" aria-label="Component library sections">
            <BrandMark />
            <DSCluster>
              <DSButton href="#foundations" variant="secondary">01 Foundations</DSButton>
              <DSButton href="#components" variant="secondary">02 Components</DSButton>
              <DSButton href="#patterns" variant="secondary">03 Patterns</DSButton>
            </DSCluster>
          </nav>
          <div className="app-hero-copy">
            <DSKicker>App care · Product design system</DSKicker>
            <DSHeading level={1}>Your app, cared for with <em>clarity.</em></DSHeading>
            <DSText lead>
              A practical component library for turning technical findings into calm decisions, visible proof, and a clear next step.
            </DSText>
          </div>
          <div className="app-hero-note">
            <span>Built on</span>
            <strong>Sunglade’s solar modern system</strong>
          </div>
        </div>
      </header>
      <DSMain>
        <div className="app-library">
          <div id="foundations"><Foundations /></div>
          <DSRule />
          <div id="components"><Components /></div>
          <DSRule />
          <div id="patterns"><Patterns /></div>
        </div>
      </DSMain>
      <footer className="app-footer">
        <BrandMark compact monochrome />
        <p>Warm, capable, and clear.</p>
        <p>App Care component library · 2026</p>
      </footer>
    </DSPage>
  )
}
