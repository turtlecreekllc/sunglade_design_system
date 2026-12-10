import { DSBadge, DSButton, DSCard, DSCluster, DSField, DSGrid, DSHeader, DSHeading, DSKicker, DSLogo, DSMain, DSNotice, DSPage, DSRule, DSSection, DSStack, DSSwatch, DSText } from './components'

const colors = [
  ['Ink', '#1F2124', '--ds-color-ink'],
  ['Sunrise', '#E69024', '--ds-color-brand'],
  ['Deep purple', '#675083', '--ds-color-accent'],
  ['Warm paper', '#FFFCF6', '--ds-color-paper'],
  ['Soft ivory', '#FAF5ED', '--ds-color-surface'],
  ['Soft lavender', '#EEE8F4', '--ds-color-accent-soft'],
] as const

export default function DesignSystemPage() {
  return <DSPage>
    <DSHeader><DSStack gap="1.5rem"><DSLogo/><DSKicker>Solar modern design system</DSKicker><DSHeading level={1}>Warm, capable, and <em>clear.</em></DSHeading><DSText lead>This reference pulls Sunglade’s visual language into reusable foundations and interface components. Use the semantic tokens first, then choose the component that matches the job.</DSText><DSCluster><DSButton href="/">View the marketing site</DSButton><DSButton href="/builders" variant="secondary">View Builders</DSButton></DSCluster></DSStack></DSHeader>
    <DSMain><DSStack gap="4.5rem">
      <DSSection label="Color foundations"><DSStack gap="1.5rem"><div><DSKicker>Foundations</DSKicker><DSHeading level={2}>Color</DSHeading></div><DSText>Warm neutrals carry most of the page. Amber marks action and optimism. Deep purple adds editorial emphasis and focus.</DSText><DSGrid>{colors.map(([name, value, variable]) => <DSSwatch key={name} name={name} value={value} variable={variable}/>)}</DSGrid></DSStack></DSSection>
      <DSRule/>
      <DSSection label="Typography"><DSStack gap="1.5rem"><div><DSKicker>Typography</DSKicker><DSHeading level={2}>Expressive hierarchy</DSHeading></div><DSCard><DSStack><DSHeading level={2} visualLevel={1}>Take your app <em>further.</em></DSHeading><DSHeading level={2}>From stuck to <em>working.</em></DSHeading><DSHeading level={3}>A clear next step</DSHeading><DSText lead>DM Sans keeps paragraphs and controls easy to read. Fraunces gives headlines warmth, distinction, and a human voice.</DSText></DSStack></DSCard></DSStack></DSSection>
      <DSRule/>
      <DSSection label="Actions and labels"><DSStack gap="1.5rem"><div><DSKicker>Components</DSKicker><DSHeading level={2}>Actions and labels</DSHeading></div><DSCluster><DSButton href="#buttons">Primary action</DSButton><DSButton href="#buttons" variant="secondary">Secondary action</DSButton><DSButton href="#buttons" variant="dark">Dark action</DSButton></DSCluster><DSCluster><DSBadge>Neutral label</DSBadge><DSBadge tone="brand">Founding pilot</DSBadge><DSBadge tone="accent">Free app audit</DSBadge></DSCluster></DSStack></DSSection>
      <DSRule/>
      <DSSection label="Surfaces and notices"><DSStack gap="1.5rem"><div><DSKicker>Composition</DSKicker><DSHeading level={2}>Surfaces and notices</DSHeading></div><DSGrid><DSCard><DSStack><DSBadge>Standard</DSBadge><DSHeading level={3}>Clear information</DSHeading><DSText>Use a neutral card for useful details that need structure without extra emphasis.</DSText></DSStack></DSCard><DSCard tone="brand"><DSStack><DSBadge tone="brand">Action</DSBadge><DSHeading level={3}>A warm next step</DSHeading><DSText>Use amber surfaces for a focused offer or invitation.</DSText></DSStack></DSCard><DSCard tone="accent"><DSStack><DSBadge tone="accent">Guidance</DSBadge><DSHeading level={3}>Helpful context</DSHeading><DSText>Use lavender surfaces for process notes, education, and supporting information.</DSText></DSStack></DSCard></DSGrid><DSNotice>Use notices for requirements or facts someone should understand before taking the next step.</DSNotice></DSStack></DSSection>
      <DSRule/>
      <DSSection label="Form controls"><DSStack gap="1.5rem"><div><DSKicker>Forms</DSKicker><DSHeading level={2}>Clear, human inputs</DSHeading></div><DSGrid><DSField label="Your name" placeholder="Alex Morgan"/><DSField label="Email" type="email" placeholder="alex@example.com" hint="We’ll only use this for the request you make."/></DSGrid></DSStack></DSSection>
      <DSRule/>
      <DSSection label="Usage principles"><DSStack gap="1.5rem"><div><DSKicker>Principles</DSKicker><DSHeading level={2}>How it should feel</DSHeading></div><DSGrid>{[['Lead with the outcome','Name what someone can do or understand next.'],['Show the path','Use examples, checks, and small steps instead of broad promises.'],['Keep control visible','Make requirements, prices, review, and approval easy to find.'],['Use warmth with restraint','Let whitespace, typography, and a few sunlit accents carry the identity.']].map(([title,text]) => <DSCard key={title}><DSStack><DSHeading level={3}>{title}</DSHeading><DSText>{text}</DSText></DSStack></DSCard>)}</DSGrid></DSStack></DSSection>
    </DSStack></DSMain>
  </DSPage>
}
