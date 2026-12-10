import type { ReactNode } from 'react'
import {
  AppActionMenu as ActionMenu,
  AppCareBrand as BrandMark,
  AppChoiceRow as ChoiceRow,
  AppDataTable as DataTable,
  AppDecisionPattern as DecisionPattern,
  AppDialog,
  AppLoadingStates as LoadingStates,
  AppNavigation as ApplicationNavigation,
  AppProductBar as AppBar,
  AppProgress,
  AppValidationPatterns as ValidationPatterns,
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
} from './app-care-system'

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

function Components() {
  return (
    <DSSection label="Components and states">
      <DSStack>
        <BoardHeading
          number="02"
          title="Components and states"
          description="Reusable controls and application primitives for migration-ready App Care screens. Every exported component inherits Sunglade’s semantic tokens and visual rhythm."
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
            <AppProgress
              rows={[
                { label: 'Opened your link', status: 'done', tone: 'accent' },
                { label: 'Read what it says about itself', status: 'done', tone: 'accent' },
                { label: 'Looking at the tools it uses', status: 'running', tone: 'brand' },
                { label: 'Writing up what we found', status: 'next' },
              ]}
            />
          </Example>
          <Example label="Dialog" wide>
            <AppDialog
              eyebrow="Before we continue"
              title="Before we open GitHub"
              description="GitHub will ask which app to share. We can only read it; we never change your code without asking."
              confirmLabel="Continue to GitHub"
              confirmHref="#patterns"
            />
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
