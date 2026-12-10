import type { ReactNode } from 'react'
import { DSButton, DSCluster, DSHeading, DSKicker, DSText } from '../core'
import { SungladeBrand, type SungladeBrandProps } from '../brand'

export interface WebsiteNavigationItem {
  label: string
  href: string
}

export interface WebsiteHeaderProps {
  navigation: WebsiteNavigationItem[]
  productName?: string
}

export function WebsiteHeader({ navigation, productName }: WebsiteHeaderProps) {
  return (
    <nav className="app-topbar" aria-label="Primary navigation">
      <SungladeBrand productName={productName} />
      <DSCluster>
        {navigation.map((item) => (
          <DSButton href={item.href} variant="secondary" key={item.label}>{item.label}</DSButton>
        ))}
      </DSCluster>
    </nav>
  )
}

export interface WebsiteHeroProps extends WebsiteHeaderProps {
  eyebrow: string
  heading: ReactNode
  body: ReactNode
  noteLabel?: string
  note?: ReactNode
}

export function WebsiteHero({
  navigation,
  productName,
  eyebrow,
  heading,
  body,
  noteLabel,
  note,
}: WebsiteHeroProps) {
  return (
    <header className="app-hero">
      <div className="app-hero-inner">
        <WebsiteHeader navigation={navigation} productName={productName} />
        <div className="app-hero-copy">
          <DSKicker>{eyebrow}</DSKicker>
          <DSHeading level={1}>{heading}</DSHeading>
          <DSText lead>{body}</DSText>
        </div>
        {note && (
          <div className="app-hero-note">
            {noteLabel && <span>{noteLabel}</span>}
            <strong>{note}</strong>
          </div>
        )}
      </div>
    </header>
  )
}

export interface WebsiteFooterProps extends Pick<SungladeBrandProps, 'productName'> {
  message?: ReactNode
  meta?: ReactNode
}

export function WebsiteFooter({
  productName,
  message,
  meta,
}: WebsiteFooterProps) {
  return (
    <footer className="app-footer">
      <SungladeBrand compact monochrome productName={productName} />
      {message && <p>{message}</p>}
      {meta && <p>{meta}</p>}
    </footer>
  )
}
