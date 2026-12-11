import type { ReactNode } from 'react'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/app-care/styles.css'
import '@sunglade/design-system/website/styles.css'

export const metadata = { title: 'Sunglade package integration test' }

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
