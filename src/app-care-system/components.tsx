import type { ReactNode } from 'react'
import {
  DSBadge,
  DSButton,
  DSCard,
  DSCluster,
  DSHeading,
  DSKicker,
  DSStack,
  DSText,
} from '../design-system'
import sungladeBlack from './assets/sunglade-black.svg'
import sungladeColor from './assets/sunglade-color.svg'

export interface AppCareBrandProps {
  compact?: boolean
  monochrome?: boolean
  productName?: string
}

export function AppCareBrand({
  compact = false,
  monochrome = false,
  productName = 'App Care',
}: AppCareBrandProps) {
  return (
    <div className={`app-brand ${compact ? 'app-brand-compact' : ''}`}>
      <img
        className="app-brand-logo"
        src={monochrome ? sungladeBlack : sungladeColor}
        alt="Sunglade"
      />
      <span className="app-brand-product">{productName}</span>
    </div>
  )
}

export interface AppChoiceRowProps {
  title: string
  body: string
  badge?: string
  selected?: boolean
}

export function AppChoiceRow({ title, body, badge, selected = false }: AppChoiceRowProps) {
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

export type AppStatusTone = 'neutral' | 'brand' | 'accent' | 'danger'

export interface AppStatusRowProps {
  label: string
  status: string
  tone?: AppStatusTone
}

export function AppStatusRow({ label, status, tone = 'neutral' }: AppStatusRowProps) {
  return (
    <div className="app-status-row">
      <span className={`app-status-dot app-status-${tone}`} aria-hidden="true" />
      <span>{label}</span>
      <span className="app-status-name">{status}</span>
    </div>
  )
}

export interface AppNavigationItem {
  label: string
  href: string
  count?: string | number
  active?: boolean
}

export interface AppNavigationGroup {
  label: string
  items: AppNavigationItem[]
}

export interface AppNavigationProps {
  groups?: AppNavigationGroup[]
  accountName?: string
  accountRole?: string
  accountInitials?: string
  eyebrow?: string
  heading?: string
  actionLabel?: string
  actionHref?: string
  tabs?: string[]
  activeTab?: string
}

const defaultNavigationGroups: AppNavigationGroup[] = [
  {
    label: 'Workspace',
    items: [
      { label: 'Overview', href: '#components', count: 4, active: true },
      { label: 'Checks', href: '#patterns', count: 12 },
      { label: 'Fixes', href: '#patterns', count: 3 },
      { label: 'Activity', href: '#patterns' },
    ],
  },
  {
    label: 'Manage',
    items: [
      { label: 'Team', href: '#patterns' },
      { label: 'Settings', href: '#patterns' },
    ],
  },
]

export function AppNavigation({
  groups = defaultNavigationGroups,
  accountName = 'Alex Rivera',
  accountRole = 'Owner',
  accountInitials = 'AR',
  eyebrow = 'Dashboard',
  heading = 'Good morning, Alex',
  actionLabel = 'Run a check',
  actionHref = '#components',
  tabs = ['Summary', 'Open findings', 'History'],
  activeTab = 'Summary',
}: AppNavigationProps) {
  return (
    <div className="app-navigation-shell">
      <nav className="app-sidebar" aria-label="Application">
        <div className="app-sidebar-brand"><AppCareBrand compact /></div>
        {groups.map((group) => (
          <div className="app-nav-group" key={group.label}>
            <p className="app-nav-label">{group.label}</p>
            {group.items.map((item) => (
              <a
                className={item.active ? 'is-active' : undefined}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                key={item.label}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  item.active
                    ? <DSBadge tone="brand">{item.count}</DSBadge>
                    : <span className="app-nav-count">{item.count}</span>
                )}
              </a>
            ))}
          </div>
        ))}
        <div className="app-sidebar-account">
          <span className="app-avatar" aria-hidden="true">{accountInitials}</span>
          <span><strong>{accountName}</strong><small>{accountRole}</small></span>
        </div>
      </nav>
      <div className="app-navigation-content">
        <div className="app-page-toolbar">
          <div>
            <p className="app-microcopy">{eyebrow}</p>
            <strong>{heading}</strong>
          </div>
          <DSButton href={actionHref}>{actionLabel}</DSButton>
        </div>
        <div className="app-tab-list" role="tablist" aria-label="Overview sections">
          {tabs.map((tab) => (
            <button
              className={tab === activeTab ? 'is-active' : undefined}
              type="button"
              role="tab"
              aria-selected={tab === activeTab}
              key={tab}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="app-navigation-placeholder" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

export type AppBadgeTone = 'neutral' | 'brand' | 'accent'

export interface AppDataTableRow {
  name: string
  detail: string
  status: string
  statusTone?: AppBadgeTone
  owner: string
  updated: string
}

export interface AppDataTableProps {
  title?: string
  resultLabel?: string
  filterLabel?: string
  rows?: AppDataTableRow[]
  paginationLabel?: string
}

const defaultTableRows: AppDataTableRow[] = [
  { name: 'Customer portal', detail: 'portal.acme.co', status: 'Ready to review', statusTone: 'brand', owner: 'Alex Rivera', updated: '2 minutes ago' },
  { name: 'Docs site', detail: 'docs.acme.co', status: 'Checking', statusTone: 'accent', owner: 'Mina Park', updated: 'Today, 09:42' },
  { name: 'Marketing site', detail: 'acme.co', status: 'Healthy', owner: 'Jordan Lee', updated: 'Yesterday' },
]

export function AppDataTable({
  title = 'App checks',
  resultLabel = '4 results',
  filterLabel = 'All statuses',
  rows = defaultTableRows,
  paginationLabel = 'Showing 1–3 of 4',
}: AppDataTableProps) {
  return (
    <div className="app-table-frame">
      <div className="app-table-toolbar">
        <div><strong>{title}</strong><span>{resultLabel}</span></div>
        <button className="app-filter-button" type="button">{filterLabel}</button>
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
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row"><strong>{row.name}</strong><small>{row.detail}</small></th>
                <td><DSBadge tone={row.statusTone}>{row.status}</DSBadge></td>
                <td>{row.owner}</td>
                <td>{row.updated}</td>
                <td><button className="app-row-action" type="button" aria-label={`Open actions for ${row.name}`}>More</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="app-table-footer"><span>{paginationLabel}</span><button type="button">Next</button></div>
    </div>
  )
}

export interface AppMenuItem {
  label: string
  description?: string
  danger?: boolean
}

export interface AppActionMenuProps {
  triggerLabel?: string
  groupLabel?: string
  items?: AppMenuItem[]
}

const defaultMenuItems: AppMenuItem[] = [
  { label: 'Open details', description: 'Review findings and proof' },
  { label: 'Run again', description: 'Start a fresh read-only check' },
  { label: 'Share report', description: 'Copy a private review link' },
  { label: 'Archive check', danger: true },
]

export function AppActionMenu({
  triggerLabel = 'Manage check',
  groupLabel = 'Actions',
  items = defaultMenuItems,
}: AppActionMenuProps) {
  return (
    <div className="app-menu-stage">
      <button className="app-menu-trigger" type="button" aria-haspopup="menu" aria-expanded="true">
        {triggerLabel} <span aria-hidden="true">⌄</span>
      </button>
      <div className="app-menu" role="menu" aria-label={triggerLabel}>
        <p>{groupLabel}</p>
        {items.map((item, index) => (
          <div key={item.label}>
            {item.danger && index > 0 && <div className="app-menu-rule" />}
            <button className={item.danger ? 'is-danger' : undefined} type="button" role="menuitem">
              <strong>{item.label}</strong>
              {item.description && <span>{item.description}</span>}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export interface AppLoadingStatesProps {
  title?: string
  description?: string
  buttonLabel?: string
}

export function AppLoadingStates({
  title = 'Checking your app',
  description = 'This usually takes under a minute.',
  buttonLabel = 'Saving changes',
}: AppLoadingStatesProps) {
  return (
    <div className="app-loading-grid">
      <div className="app-loading-state" role="status">
        <span className="app-spinner" aria-hidden="true" />
        <span><strong>{title}</strong><small>{description}</small></span>
      </div>
      <div className="app-skeleton-card" aria-label="Loading summary">
        <span className="app-skeleton app-skeleton-kicker" />
        <span className="app-skeleton app-skeleton-title" />
        <span className="app-skeleton" />
        <span className="app-skeleton app-skeleton-short" />
      </div>
      <button className="app-loading-button" type="button" disabled>
        <span className="app-spinner app-spinner-small" aria-hidden="true" /> {buttonLabel}
      </button>
    </div>
  )
}

export interface AppValidationError {
  fieldId: string
  message: string
}

export interface AppValidationSummaryProps {
  title?: string
  errors: AppValidationError[]
}

export function AppValidationSummary({
  title = 'Check the fields before continuing',
  errors,
}: AppValidationSummaryProps) {
  return (
    <div className="app-error-summary" role="alert">
      <strong>{title}</strong>
      {errors.map((error) => <a href={`#${error.fieldId}`} key={error.fieldId}>{error.message}</a>)}
    </div>
  )
}

export interface AppValidatedFieldProps {
  id: string
  label: string
  type?: 'text' | 'url' | 'email'
  defaultValue?: string
  message: string
  status: 'error' | 'success'
}

export function AppValidatedField({
  id,
  label,
  type = 'text',
  defaultValue,
  message,
  status,
}: AppValidatedFieldProps) {
  const messageId = `${id}-${status}`
  return (
    <label className={`app-validated-field is-${status}`} htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        defaultValue={defaultValue}
        aria-invalid={status === 'error'}
        aria-describedby={messageId}
      />
      <span id={messageId}>{message}</span>
    </label>
  )
}

export interface AppValidationPatternsProps {
  errors?: AppValidationError[]
}

const defaultValidationErrors: AppValidationError[] = [
  { fieldId: 'app-url', message: 'Enter a complete application URL' },
  { fieldId: 'team-email', message: 'Use a work email address' },
]

export function AppValidationPatterns({
  errors = defaultValidationErrors,
}: AppValidationPatternsProps) {
  return (
    <div className="app-validation-layout">
      <AppValidationSummary title={`Check ${errors.length} fields before continuing`} errors={errors} />
      <div className="app-validation-fields">
        <AppValidatedField
          id="app-url"
          label="Application URL"
          type="url"
          defaultValue="acme"
          status="error"
          message="Enter the full address, including https://"
        />
        <AppValidatedField
          id="team-email"
          label="Work email"
          type="email"
          defaultValue="alex@acme.co"
          status="success"
          message="Email looks good"
        />
      </div>
    </div>
  )
}

export interface AppDialogProps {
  eyebrow?: string
  title: string
  description: string
  cancelLabel?: string
  confirmLabel: string
  confirmHref?: string
  labelledBy?: string
}

export function AppDialog({
  eyebrow,
  title,
  description,
  cancelLabel = 'Cancel',
  confirmLabel,
  confirmHref = '#',
  labelledBy = 'app-dialog-title',
}: AppDialogProps) {
  const descriptionId = `${labelledBy}-description`
  return (
    <div className="app-dialog-stage">
      <div className="app-dialog" role="dialog" aria-modal="true" aria-labelledby={labelledBy} aria-describedby={descriptionId}>
        <DSStack>
          {eyebrow && <DSKicker>{eyebrow}</DSKicker>}
          <div id={labelledBy}><DSHeading level={3}>{title}</DSHeading></div>
          <div id={descriptionId}><DSText>{description}</DSText></div>
          <DSCluster>
            <DSButton href="#" variant="secondary">{cancelLabel}</DSButton>
            <DSButton href={confirmHref}>{confirmLabel}</DSButton>
          </DSCluster>
        </DSStack>
      </div>
    </div>
  )
}

export interface AppProgressProps {
  title?: string
  position?: string
  rows: AppStatusRowProps[]
}

export function AppProgress({
  title = 'Checking your app',
  position = '2 of 4',
  rows,
}: AppProgressProps) {
  return (
    <div className="app-progress-panel">
      <div className="app-progress-head"><strong>{title}</strong><span>{position}</span></div>
      <div className="app-progress-track"><span /></div>
      <div className="app-status-list">
        {rows.map((row) => <AppStatusRow {...row} key={row.label} />)}
      </div>
    </div>
  )
}

export interface AppProductBarProps {
  steps?: string[]
  currentStep?: string
  assurance?: string
}

export function AppProductBar({
  steps = ['Review', 'Verify', 'Confirm', 'Fix'],
  currentStep = 'Verify',
  assurance = 'If it doesn’t work, you don’t pay.',
}: AppProductBarProps) {
  const currentIndex = steps.indexOf(currentStep)
  return (
    <div className="app-product-bar">
      <AppCareBrand compact />
      <ol className="app-steps">
        {steps.map((step, index) => (
          <li
            className={index < currentIndex ? 'is-done' : index === currentIndex ? 'is-current' : undefined}
            aria-current={index === currentIndex ? 'step' : undefined}
            key={step}
          >
            {step}
          </li>
        ))}
      </ol>
      <DSBadge tone="accent">{assurance}</DSBadge>
    </div>
  )
}

export interface AppDecisionPatternProps {
  heading?: ReactNode
  description?: string
}

export function AppDecisionPattern({
  heading = <>Pick what to <em>fix.</em></>,
  description = 'Choose the improvements you want us to prove on a safe copy first.',
}: AppDecisionPatternProps) {
  return (
    <div className="app-decision">
      <div className="app-decision-main">
        <DSStack>
          <DSKicker>Here’s what we found.</DSKicker>
          <DSHeading level={3} visualLevel={2}>{heading}</DSHeading>
          <DSText lead>{description}</DSText>
          <div className="app-choice-group">
            <AppChoiceRow title="Fix first" body="Outside tools can change without warning." badge="$99" selected />
            <AppChoiceRow title="Out-of-date parts" body="Dependencies can fall behind known fixes." badge="$49" selected />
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
