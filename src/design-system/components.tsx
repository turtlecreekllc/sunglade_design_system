import { createElement, type CSSProperties, type HTMLInputTypeAttribute, type ReactNode } from 'react'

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
export function DSHeading({ level, visualLevel = level, children }: { level: 1 | 2 | 3; visualLevel?: 1 | 2 | 3; children: ReactNode }) {
  return createElement(`h${level}`, { className: `ds-heading ds-heading-${visualLevel}` }, children)
}
export function DSText({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return <p className={`ds-text ${lead ? 'ds-text-lead' : ''}`}>{children}</p>
}
export function DSKicker({ children }: { children: ReactNode }) {
  return <p className="ds-kicker">{children}</p>
}
export function DSButton({ href, children, variant = 'primary' }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'dark' }) {
  return <a className={`ds-button ds-button-${variant}`} href={href}>{children}</a>
}
export function DSBadge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'accent' }) {
  return <span className={`ds-badge ds-badge-${tone}`}>{children}</span>
}
export function DSCard({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'accent' }) {
  return <article className={`ds-card ds-card-${tone}`}>{children}</article>
}
export function DSNotice({ children }: { children: ReactNode }) {
  return <div className="ds-notice"><span className="ds-notice-mark" aria-hidden="true">i</span><div>{children}</div></div>
}
export function DSField({ label, hint, placeholder, type = 'text' }: { label: string; hint?: string; placeholder?: string; type?: HTMLInputTypeAttribute }) {
  const id = `ds-${label.toLowerCase().replace(/\W+/g, '-')}`
  return <label className="ds-field" htmlFor={id}>{label}<input className="ds-field-control" id={id} type={type} placeholder={placeholder}/>{hint && <span className="ds-field-hint">{hint}</span>}</label>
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
