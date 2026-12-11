import { DSButton, DSCard, DSHeading, DSMain, DSPage, DSSection, DSText } from '@sunglade/design-system/core'
import { AppCareBrand, AppStatusRow } from '@sunglade/design-system/app-care'
import { WebsiteHeader, WebsiteFooter } from '@sunglade/design-system/website'
import Controls from './controls'

const navigation = [{ label: 'Package controls', href: '#controls' }]

// This stays a Server Component. Moving the whole fixture behind a client
// directive would conceal the package-boundary regression this test protects.
export default function Page() {
  return <DSPage>
    <WebsiteHeader primary={navigation} auditHref="#controls" />
    <div id="main"><DSMain>
      <DSSection label="Package integration">
        <AppCareBrand />
        <DSHeading level={1} size="task">Server-rendered package exports</DSHeading>
        <DSCard><DSText>Core content is rendered before hydration.</DSText></DSCard>
        <AppStatusRow label="Server output" status="Ready" tone="accent" />
        <DSButton href="#controls">Open controls</DSButton>
      </DSSection>
      <Controls />
    </DSMain></div>
    <WebsiteFooter primary={navigation} secondary={[]} auditHref="#controls" message="Package integration fixture." />
  </DSPage>
}
