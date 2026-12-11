'use client'

import { useRef, useState, type ReactNode } from 'react'
import sungladeColor from '../assets/sunglade-color.svg'
import { assetUrl } from '../asset-url'

const iconPaths = {
  sun: 'M3 17h18M5 21h14M7 17a5 5 0 0 1 10 0M12 3v3M4 8l2 2m14-2-2 2M2 13l3 1m17-1-3 1',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  lock: 'M7 10h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm1 0V7a4 4 0 0 1 8 0v3m-4 5v2',
  card: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M7 15h3',
  data: 'M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3ZM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  phone: 'M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2 16h2',
  speed: 'M4 18a9 9 0 1 1 16 0H4Zm8-5 4-5',
  form: 'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  check: 'm5 12 4 4L19 6',
  alert: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5m0 4h.01',
  sparkle: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  plus: 'M12 5v14M5 12h14',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
} as const

export type WebsiteIconName = keyof typeof iconPaths

export interface IconProps {
  name: WebsiteIconName
  size?: number
}

export function Icon({ name, size = 20 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="website-icon"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

export interface WordmarkProps {
  href?: string
  productName?: string
  compact?: boolean
}

export function Wordmark({ href = '/', productName, compact = false }: WordmarkProps) {
  return (
    <a
      href={href}
      aria-label={productName ? `Sunglade ${productName} home` : 'Sunglade home'}
      className={`website-wordmark ${compact ? 'website-wordmark-compact' : ''}`}
    >
      <img src={assetUrl(sungladeColor)} alt="" width="1556" height="361" />
      {productName && <span>{productName}</span>}
    </a>
  )
}

export type WebsiteActionStyle = 'outline' | 'gold' | 'dark'

export interface ActionProps {
  href: string
  children: ReactNode
  style?: WebsiteActionStyle
  showArrow?: boolean
}

export function Action({ href, children, style = 'outline', showArrow = true }: ActionProps) {
  return (
    <a className={`website-action website-action-${style}`} href={href}>
      {children}
      {showArrow && <Icon name="arrow" size={18} />}
    </a>
  )
}

export interface AuditLinkProps {
  href?: string
  label?: string
  style?: WebsiteActionStyle
}

export function AuditLink({
  href = '/request-audit',
  label = 'Audit my app free',
  style = 'gold',
}: AuditLinkProps) {
  return <Action href={href} style={style}>{label}</Action>
}

export interface RequirementProps {
  children: ReactNode
  questionHref?: string
  questionLabel?: string
  centered?: boolean
  iconAlignment?: 'start' | 'center'
}

export function Requirement({
  children,
  questionHref = '/contact?topic=github',
  questionLabel = 'Not sure? Ask us.',
  centered = false,
  iconAlignment = 'start',
}: RequirementProps) {
  return (
    <div className={`website-requirement ${centered ? 'website-requirement-centered' : ''} ${iconAlignment === 'center' ? 'website-requirement-icon-center' : ''}`}>
      <Icon name="lock" size={18} />
      <p>{children} <a href={questionHref}>{questionLabel}</a></p>
    </div>
  )
}

export interface PageHeroProps {
  label: ReactNode
  title: ReactNode
  intro: ReactNode
  actions?: ReactNode
  art?: ReactNode
}

export function PageHero({ label, title, intro, actions, art }: PageHeroProps) {
  return (
    <section className="website-page-hero">
      <div className={`website-wrap website-page-hero-inner ${art ? 'website-page-hero-split' : ''}`}>
        <div>
          <div className="website-eyebrow">{label}</div>
          <h1>{title}</h1>
          <p className="website-page-hero-lead">{intro}</p>
          {actions && <div className="website-page-hero-actions">{actions}</div>}
        </div>
        {art}
      </div>
    </section>
  )
}

export type ContextVisualVariant =
  | 'process'
  | 'pricing'
  | 'care'
  | 'problems'
  | 'requirements'
  | 'about'
  | 'faq'
  | 'contact'
  | 'audit'

const contextLabels: Record<ContextVisualVariant, string> = {
  process: 'A simple path from free audit to an approved fix',
  pricing: 'A clear price summary showing a free audit and one-time fixes',
  care: 'An app care list with future issues and updates organized',
  problems: 'Common app problems organized into a clear starting point',
  requirements: 'A checklist for GitHub code access and app fit',
  about: 'A useful idea moving toward a dependable product',
  faq: 'Common questions answered in plain language',
  contact: 'A short inquiry prepared for Sunglade',
  audit: 'An app audit request with the important details ready',
}

function ContextPanel({ variant }: { variant: ContextVisualVariant }) {
  if (variant === 'process') {
    return (
      <div className="website-context-panel">
        <p className="website-context-kicker">Your path</p>
        {[
          ['01', 'Free audit', 'See what’s stuck'],
          ['02', 'Agreed fix', 'Know the result and price'],
          ['03', 'Your approval', 'Choose what goes live'],
        ].map(([number, title, text]) => (
          <div className="website-context-row" key={number}>
            <span>{number}</span><div><strong>{title}</strong><small>{text}</small></div><Icon name="check" size={17} />
          </div>
        ))}
      </div>
    )
  }
  if (variant === 'pricing') {
    return (
      <div className="website-context-panel">
        <p className="website-context-kicker">Clear pricing</p>
        <div className="website-price-line"><span>App audit</span><strong>Free</strong></div>
        <div className="website-price-line"><span>One-time fixes</span><strong>From $99</strong></div>
        <div className="website-context-note"><Icon name="check" size={17} />Result and price agreed before payment</div>
      </div>
    )
  }
  if (variant === 'care') {
    return (
      <div className="website-context-panel">
        <div className="website-context-title"><span><Icon name="layers" /></span><div><strong>App Care</strong><small>Choose what needs attention</small></div></div>
        <ul className="website-care-list">
          <li><i className="website-care-dot website-care-dot-gold" />New issue to review <span>Next</span></li>
          <li><i className="website-care-dot" />Small update to discuss <span>Later</span></li>
          <li><Icon name="check" size={17} />Last change approved <span>Done</span></li>
        </ul>
      </div>
    )
  }
  if (variant === 'problems') {
    return (
      <div className="website-context-panel">
        <p className="website-context-kicker">Where are people getting stuck?</p>
        <div className="website-problem-pills">
          <span><Icon name="lock" size={17} />Sign-in</span><span><Icon name="card" size={17} />Payments</span>
          <span><Icon name="data" size={17} />Saving</span><span><Icon name="phone" size={17} />Mobile</span>
        </div>
        <div className="website-context-note"><Icon name="arrow" size={17} />Start with what you can see</div>
      </div>
    )
  }
  if (variant === 'requirements') {
    return (
      <div className="website-context-panel">
        <div className="website-context-title"><span><Icon name="lock" /></span><div><strong>Can we access the code?</strong><small>App fit check</small></div></div>
        {['Code is in GitHub', 'Permission to grant access', 'Setup can be reviewed'].map((text, index) => (
          <div className="website-requirement-line" key={text}><Icon name={index < 2 ? 'check' : 'arrow'} size={17} /><span>{text}</span></div>
        ))}
      </div>
    )
  }
  if (variant === 'about') {
    return (
      <div className="website-mission-path">
        <div><span><Icon name="sparkle" /></span><strong>A useful idea</strong></div>
        <i />
        <div><span className="is-gold"><Icon name="check" /></span><strong>A dependable product</strong></div>
        <p>Use technology to better humanity.</p>
      </div>
    )
  }
  if (variant === 'faq') {
    return (
      <div className="website-context-panel website-faq-preview">
        <p className="website-context-kicker">Good to know</p>
        <div><strong>What’s in the free audit?</strong><span>A clear look at what may be wrong.</span></div>
        <div><strong>When do I pay?</strong><span>+</span></div>
        <div><strong>Do I approve changes?</strong><span>+</span></div>
      </div>
    )
  }
  if (variant === 'contact') {
    return (
      <div className="website-context-panel">
        <p className="website-context-kicker">Your question</p>
        <div className="website-preview-field">What can we help with?</div>
        <div className="website-preview-message">Tell us what you use and what you’d like to know.</div>
        <div className="website-context-note"><Icon name="arrow" size={17} />Ready to review</div>
      </div>
    )
  }
  return (
    <div className="website-context-panel website-audit-preview">
      <p className="website-context-kicker">Free app audit</p>
      {[
        ['form', 'What went wrong'],
        ['layers', 'Builder and setup'],
        ['lock', 'Code in GitHub?'],
      ].map(([icon, label], index) => (
        <div className="website-audit-summary" key={label}>
          <span><Icon name={icon as WebsiteIconName} size={18} />{label}</span>
          {index < 2 ? <Icon name="check" size={18} /> : <small>Choose one</small>}
        </div>
      ))}
    </div>
  )
}

export function ContextVisual({ variant }: { variant: ContextVisualVariant }) {
  return (
    <figure className={`website-context-visual website-context-${variant}`} aria-label={contextLabels[variant]}>
      <div className="website-context-sun" aria-hidden="true" />
      <div className="website-context-content" aria-hidden="true"><ContextPanel variant={variant} /></div>
    </figure>
  )
}

export interface FaqItem {
  title: string
  text: ReactNode
}

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="website-faq-list">
      {items.map((item) => (
        <details key={item.title}>
          <summary>{item.title}<Icon name="plus" size={19} /></summary>
          <p>{item.text}</p>
        </details>
      ))}
    </div>
  )
}

export interface ProblemCardItem {
  slug: string
  name: string
  title: ReactNode
  icon: WebsiteIconName
  tone?: 'gold' | 'lavender' | 'neutral'
  href?: string
}

export function ProblemCards({ items }: { items: readonly ProblemCardItem[] }) {
  return (
    <div className="website-problem-grid">
      {items.map((problem) => (
        <article className="website-problem-card" key={problem.slug}>
          <div className={`website-problem-icon website-problem-icon-${problem.tone ?? 'neutral'}`}><Icon name={problem.icon} size={23} /></div>
          <h3><a href={problem.href ?? `/problems/${problem.slug}`}>{problem.name}<Icon name="arrow" size={17} /></a></h3>
          <p>{problem.title}</p>
        </article>
      ))}
    </div>
  )
}

export interface WebsiteNavigationItem {
  label: string
  href: string
  activeWhen?: (path: string) => boolean
}

const isActive = (item: WebsiteNavigationItem, path: string) =>
  item.activeWhen?.(path) ?? path === item.href

export function WebsiteShell({ children }: { children: ReactNode }) {
  return <div className="website-shell">{children}</div>
}

export interface WebsiteHeaderProps {
  primary: readonly WebsiteNavigationItem[]
  secondary?: readonly WebsiteNavigationItem[]
  currentPath?: string
  auditHref?: string
  productName?: string
  mainId?: string
  menuId?: string
}

export function WebsiteHeader({
  primary,
  secondary = [],
  currentPath = '',
  auditHref = '/request-audit',
  productName,
  mainId = 'main',
  menuId = 'website-mobile-navigation',
}: WebsiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const links = (items: readonly WebsiteNavigationItem[]) => items.map((item) => (
    <a href={item.href} aria-current={isActive(item, currentPath) ? 'page' : undefined} key={item.href}>{item.label}</a>
  ))
  return (
    <header className="website-site-header" onKeyDown={(event) => {
      if (menuOpen && event.key === 'Escape') {
        setMenuOpen(false)
        menu.current?.focus()
      }
    }}>
      <a className="website-skip-link" href={`#${mainId}`}>Skip to content</a>
      <div className="website-wrap website-header-bar">
        <Wordmark productName={productName} />
        <nav className="website-desktop-nav" aria-label="Main navigation">{links(primary)}</nav>
        <div className="website-header-action"><AuditLink href={auditHref} style="outline" /></div>
        <button
          ref={menu}
          className="website-icon-button website-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
      <nav
        id={menuId}
        hidden={!menuOpen}
        className="website-wrap website-mobile-nav"
        aria-label="Mobile navigation"
      >
        {links([...primary, ...secondary])}
        <div><AuditLink href={auditHref} /></div>
      </nav>
    </header>
  )
}

export interface WebsiteFooterProps {
  primary: readonly WebsiteNavigationItem[]
  secondary?: readonly WebsiteNavigationItem[]
  currentPath?: string
  message?: ReactNode
  auditHref?: string
  productName?: string
  extraLinks?: ReactNode
}

export function WebsiteFooter({
  primary,
  secondary = [],
  currentPath = '',
  message = 'From AI-built app to a product people can use.',
  auditHref = '/request-audit',
  productName,
  extraLinks,
}: WebsiteFooterProps) {
  const links = (items: readonly WebsiteNavigationItem[]) => items.map((item) => (
    <a href={item.href} aria-current={isActive(item, currentPath) ? 'page' : undefined} key={item.href}>{item.label}</a>
  ))
  return (
    <footer className="website-site-footer">
      <div className="website-wrap website-footer-grid">
        <div><Wordmark productName={productName} /><p>{message}</p></div>
        <nav className="website-footer-links" aria-label="Explore Sunglade">{links(primary)}</nav>
        <nav className="website-footer-links" aria-label="More about Sunglade">{links(secondary)}{extraLinks}</nav>
        <div className="website-footer-action"><AuditLink href={auditHref} style="outline" /></div>
      </div>
    </footer>
  )
}

export interface ClosingProps {
  title: ReactNode
  body: ReactNode
  actionHref?: string
  actionLabel?: string
}

export function Closing({
  title,
  body,
  actionHref = '/request-audit',
  actionLabel = 'Audit my app free',
}: ClosingProps) {
  return (
    <section className="website-closing">
      <div className="website-closing-orbit" aria-hidden="true" />
      <div className="website-wrap website-closing-content">
        <Icon name="sun" size={42} />
        <h2>{title}</h2>
        <p>{body}</p>
        <Action href={actionHref} style="dark">{actionLabel}</Action>
      </div>
    </section>
  )
}

export interface BuildersHeaderProps {
  navigation: readonly WebsiteNavigationItem[]
  actionHref: string
  actionLabel?: string
}

export function BuildersHeader({ navigation, actionHref, actionLabel = 'Share your idea' }: BuildersHeaderProps) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  return (
    <header className="website-builders-header" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }}>
      <div className="website-wrap website-builders-bar">
        <Wordmark href="/builders#top" productName="Builders" compact />
        <nav className="website-builders-nav website-builders-desktop" aria-label="Main navigation">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <div className="website-builders-desktop"><Action href={actionHref} style="outline">{actionLabel}</Action></div>
        <button
          ref={menu}
          className="website-icon-button website-builders-menu-button"
          type="button"
          aria-controls="website-builders-mobile"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      <nav id="website-builders-mobile" hidden={!open} className="website-wrap website-builders-mobile" aria-label="Mobile navigation">
        {navigation.map((item) => <a href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
        <div><Action href={actionHref} style="gold">{actionLabel}</Action></div>
      </nav>
    </header>
  )
}

export interface BuildersExampleStep {
  label: string
  text: string
  icon: WebsiteIconName
}

export function BuildersNotebook({
  steps,
  caption = 'A small step you can test.',
}: {
  steps: readonly BuildersExampleStep[]
  caption?: ReactNode
}) {
  return (
    <figure className="website-builder-visual" aria-label="A project idea turned into a requirement and a check">
      <div className="website-builder-sun" aria-hidden="true" />
      <div className="website-notebook">
        <div className="website-notebook-header"><span><Icon name="form" size={16} />Project notebook</span><span>Teaching example</span></div>
        <ol>
          {steps.map((step) => (
            <li key={step.label}>
              <span className="website-notebook-icon"><Icon name={step.icon} size={21} /></span>
              <div><p>{step.label}</p><strong>{step.text}</strong></div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption><Icon name="sun" size={19} />{caption}</figcaption>
    </figure>
  )
}

export interface BuildersHeroProps {
  title: ReactNode
  promise: ReactNode
  body: ReactNode
  actionHref: string
  status?: ReactNode
  visual: ReactNode
  tag?: ReactNode
}

export function BuildersHero({ title, promise, body, actionHref, status, visual, tag }: BuildersHeroProps) {
  return (
    <section className="website-builders-hero">
      <div className="website-wrap website-builders-hero-grid">
        <div>
          {tag && <p className="website-pilot-tag"><span />{tag}</p>}
          <h1>{title}</h1>
          <p className="website-builders-promise">{promise}</p>
          <p className="website-builders-lead">{body}</p>
          <Action href={actionHref} style="gold">Share your idea</Action>
          {status && <p className="website-builders-status">{status}</p>}
        </div>
        {visual}
      </div>
    </section>
  )
}

export interface BuildersLearningStage {
  title: string
  detail: ReactNode
  work: ReactNode
}

export function BuildersLearningStages({ stages }: { stages: readonly BuildersLearningStage[] }) {
  return (
    <ol className="website-learning-grid">
      {stages.map((stage, index) => (
        <li key={stage.title}>
          <span className="website-learning-index">Stage {String(index + 1).padStart(2, '0')}</span>
          <h3>{stage.title}</h3>
          <p>{stage.detail}</p>
          <strong><Icon name="check" size={18} />{stage.work}</strong>
        </li>
      ))}
    </ol>
  )
}

export interface BuildersRhythmItem {
  title: string
  text: ReactNode
}

export function BuildersRhythm({ items }: { items: readonly BuildersRhythmItem[] }) {
  return (
    <ol className="website-builders-rhythm">
      {items.map((item, index) => (
        <li key={item.title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div><h3>{item.title}</h3><p>{item.text}</p></div>
        </li>
      ))}
    </ol>
  )
}

export interface BuildersPromptProps {
  eyebrow?: ReactNode
  title: ReactNode
  children: ReactNode
}

export function BuildersPrompt({ eyebrow, title, children }: BuildersPromptProps) {
  return (
    <aside className="website-builders-prompt">
      <Icon name="sparkle" size={28} />
      {eyebrow && <p className="website-eyebrow">{eyebrow}</p>}
      <h3>{title}</h3>
      <p>{children}</p>
    </aside>
  )
}

export function BuildersFit({ title, items }: { title: ReactNode; items: readonly ReactNode[] }) {
  return (
    <div className="website-builders-fit">
      <h3>{title}</h3>
      <ul>{items.map((item, index) => <li key={index}><Icon name="check" size={19} />{item}</li>)}</ul>
    </div>
  )
}

export function BuildersMission({ children, label = 'The Sunglade mission' }: { children: ReactNode; label?: ReactNode }) {
  return (
    <div className="website-builders-mission">
      <Icon name="sun" size={40} />
      <p>{children}</p>
      <span>{label}</span>
    </div>
  )
}

export interface BuildersFooterProps {
  navigation: readonly WebsiteNavigationItem[]
  actionHref: string
  message?: ReactNode
  extraLinks?: ReactNode
}

export function BuildersFooter({ navigation, actionHref, message, extraLinks }: BuildersFooterProps) {
  return (
    <footer className="website-builders-footer">
      <div className="website-wrap website-builders-footer-grid">
        <div><Wordmark href="/builders#top" productName="Builders" compact />{message && <p>{message}</p>}</div>
        <nav className="website-builders-nav" aria-label="Footer navigation">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}{extraLinks}
        </nav>
        <Action href={actionHref} style="outline">Share your idea</Action>
      </div>
    </footer>
  )
}
