import { createElement, type ComponentPropsWithRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
export * from './controls'

export function DSPage({ children }: { children: ReactNode }) {
  return <div className="ds-page">{children}</div>
}
export function DSHeader({ children }: { children: ReactNode }) {
  return <header className="ds-header"><div className="ds-header-inner">{children}</div></header>
}
export function DSMain({ children }: { children: ReactNode }) {
  return <main className="ds-main">{children}</main>
}
export function DSSection({ children, label }: { children: ReactNode; label: string }) {
  return <section className="ds-section" aria-label={label}>{children}</section>
}
export function DSStack({ children, gap = '1rem' }: { children: ReactNode; gap?: string }) {
  return <div className="ds-stack" style={{ '--ds-stack-gap': gap } as CSSProperties}>{children}</div>
}
export function DSCluster({ children, gap = '0.75rem' }: { children: ReactNode; gap?: string }) {
  return <div className="ds-cluster" style={{ '--ds-cluster-gap': gap } as CSSProperties}>{children}</div>
}
export function DSGrid({ children }: { children: ReactNode }) {
  return <div className="ds-grid">{children}</div>
}
export interface DSHeadingProps extends ComponentPropsWithRef<'h1'> {
  level: 1 | 2 | 3
  visualLevel?: 1 | 2 | 3
  size?: 'display' | 'task'
}
export function DSHeading({ level, visualLevel = level, size = 'display', children, className = '', ...props }: DSHeadingProps) {
  return createElement(`h${level}`, { ...props, className: `ds-heading ds-heading-${visualLevel} ${size === 'task' ? 'ds-heading-task' : ''} ${className}` }, children)
}
export function DSText({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return <p className={`ds-text ${lead ? 'ds-text-lead' : ''}`}>{children}</p>
}
export function DSKicker({ children }: { children: ReactNode }) {
  return <p className="ds-kicker">{children}</p>
}
export function DSBadge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'accent' }) {
  return <span className={`ds-badge ds-badge-${tone}`}>{children}</span>
}
export function DSCard({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'accent' }) {
  return <article className={`ds-card ds-card-${tone}`}>{children}</article>
}
export interface DSNoticeProps extends HTMLAttributes<HTMLDivElement> { tone?: 'info' | 'danger' | 'success' }
export function DSNotice({ children, tone = 'info', className = '', ...props }: DSNoticeProps) {
  return <div {...props} className={`ds-notice ds-notice-${tone} ${className}`}><span className="ds-notice-mark" aria-hidden="true">{tone === 'danger' ? '!' : tone === 'success' ? '✓' : 'i'}</span><div>{children}</div></div>
}
export type DSDisclosureProps = Omit<ComponentPropsWithRef<'details'>, 'children'> & { summary: ReactNode; children: ReactNode }
export function DSDisclosure({ summary, children, className = '', ...props }: DSDisclosureProps) {
  return <details {...props} className={`ds-disclosure ${className}`}><summary>{summary}</summary><div className="ds-disclosure-content">{children}</div></details>
}
export function DSSwatch({ name, value, variable }: { name: string; value: string; variable: string }) {
  return <div className="ds-swatch"><div className="ds-swatch-color" style={{ '--ds-swatch-color': value } as CSSProperties}/><div className="ds-swatch-copy"><strong>{name}</strong><code>{variable} · {value}</code></div></div>
}
export function DSLogo() {
  return <img className="ds-logo" src="/sunglade-color.svg" alt="Sunglade"/>
}
export function DSRule() {
  return <hr className="ds-rule"/>
}
