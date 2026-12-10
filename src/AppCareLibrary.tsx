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

function ApplicationNavigation() {
  return (
    <div className="app-navigation-shell">
      <nav className="app-sidebar" aria-label="Application">
        <div className="app-sidebar-brand"><BrandMark compact /></div>
        <p className="app-nav-label">Workspace</p>
        <a className="is-active" href="#components" aria-current="page">
          <span>Overview</span><DSBadge tone="brand">4</DSBadge>
        </a>
        <a href="#patterns"><span>Checks</span><span className="app-nav-count">12</span></a>
        <a href="#patterns"><span>Fixes</span><span className="app-nav-count">3</span></a>
        <a href="#patterns"><span>Activity</span></a>
        <p className="app-nav-label">Manage</p>
        <a href="#patterns"><span>Team</span></a>
        <a href="#patterns"><span>Settings</span></a>
        <div className="app-sidebar-account">
          <span className="app-avatar" aria-hidden="true">AR</span>
          <span><strong>Alex Rivera</strong><small>Owner</small></span>
        </div>
      </nav>
      <div className="app-navigation-content">
        <div className="app-page-toolbar">
          <div>
            <p className="app-microcopy">Dashboard</p>
            <strong>Good morning, Alex</strong>
          </div>
          <DSButton href="#components">Run a check</DSButton>
        </div>
        <div className="app-tab-list" role="tablist" aria-label="Overview sections">
          <button className="is-active" type="button" role="tab" aria-selected="true">Summary</button>
          <button type="button" role="tab" aria-selected="false">Open findings</button>
          <button type="button" role="tab" aria-selected="false">History</button>
        </div>
        <div className="app-navigation-placeholder">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

function DataTable() {
  return (
    <div className="app-table-frame">
      <div className="app-table-toolbar">
        <div>
          <strong>App checks</strong>
          <span>4 results</span>
        </div>
        <button className="app-filter-button" type="button">All statuses</button>
      </div>
      <div className="app-table-scroll">
        <table className="app-data-table">
          <thead>
            <tr>
              <th scope="col">Application</th>
              <th scope="col">Status</th>
              <th scope="col">Owner</th>
              <th scope="col">Last checked</th>
              <th scope="col"><span className="app-visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><strong>Customer portal</strong><small>portal.acme.co</small></th>
              <td><DSBadge tone="brand">Ready to review</DSBadge></td>
              <td>Alex Rivera</td>
              <td>2 minutes ago</td>
              <td><button className="app-row-action" type="button" aria-label="Open actions for Customer portal">More</button></td>
            </tr>
            <tr>
              <th scope="row"><strong>Docs site</strong><small>docs.acme.co</small></th>
              <td><DSBadge tone="accent">Checking</DSBadge></td>
              <td>Mina Park</td>
              <td>Today, 09:42</td>
              <td><button className="app-row-action" type="button" aria-label="Open actions for Docs site">More</button></td>
            </tr>
            <tr>
              <th scope="row"><strong>Marketing site</strong><small>acme.co</small></th>
              <td><DSBadge>Healthy</DSBadge></td>
              <td>Jordan Lee</td>
              <td>Yesterday</td>
              <td><button className="app-row-action" type="button" aria-label="Open actions for Marketing site">More</button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="app-table-footer"><span>Showing 1–3 of 4</span><button type="button">Next</button></div>
    </div>
  )
}

function ActionMenu() {
  return (
    <div className="app-menu-stage">
      <button className="app-menu-trigger" type="button" aria-haspopup="menu" aria-expanded="true">
        Manage check <span aria-hidden="true">⌄</span>
      </button>
      <div className="app-menu" role="menu" aria-label="Manage check">
        <p>Actions</p>
        <button type="button" role="menuitem"><strong>Open details</strong><span>Review findings and proof</span></button>
        <button type="button" role="menuitem"><strong>Run again</strong><span>Start a fresh read-only check</span></button>
        <button type="button" role="menuitem"><strong>Share report</strong><span>Copy a private review link</span></button>
        <div className="app-menu-rule" />
        <button className="is-danger" type="button" role="menuitem"><strong>Archive check</strong></button>
      </div>
    </div>
  )
}

function LoadingStates() {
  return (
    <div className="app-loading-grid">
      <div className="app-loading-state" role="status">
        <span className="app-spinner" aria-hidden="true" />
        <span><strong>Checking your app</strong><small>This usually takes under a minute.</small></span>
      </div>
      <div className="app-skeleton-card" aria-label="Loading summary">
        <span className="app-skeleton app-skeleton-kicker" />
        <span className="app-skeleton app-skeleton-title" />
        <span className="app-skeleton" />
        <span className="app-skeleton app-skeleton-short" />
      </div>
      <button className="app-loading-button" type="button" disabled>
        <span className="app-spinner app-spinner-small" aria-hidden="true" /> Saving changes
      </button>
    </div>
  )
}

function ValidationPatterns() {
  return (
    <div className="app-validation-layout">
      <div className="app-error-summary" role="alert">
        <strong>Check 2 fields before continuing</strong>
        <a href="#app-url">Enter a complete application URL</a>
        <a href="#team-email">Use a work email address</a>
      </div>
      <div className="app-validation-fields">
        <label className="app-validated-field is-error" htmlFor="app-url">
          Application URL
          <input id="app-url" type="url" defaultValue="acme" aria-invalid="true" aria-describedby="app-url-error" />
          <span id="app-url-error">Enter the full address, including https://</span>
        </label>
        <label className="app-validated-field is-success" htmlFor="team-email">
          Work email
          <input id="team-email" type="email" defaultValue="alex@acme.co" aria-describedby="team-email-success" />
          <span id="team-email-success">Email looks good</span>
        </label>
      </div>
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
          <Example label="Application navigation" wide>
            <ApplicationNavigation />
          </Example>
          <Example label="Data table" wide>
            <DataTable />
          </Example>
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
              <div
                className="app-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="dialog-title"
                aria-describedby="dialog-description"
              >
                <DSStack>
                  <DSKicker>Before we continue</DSKicker>
                  <div id="dialog-title"><DSHeading level={3}>Before we open GitHub</DSHeading></div>
                  <div id="dialog-description"><DSText>GitHub will ask which app to share. We can only read it; we never change your code without asking.</DSText></div>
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
