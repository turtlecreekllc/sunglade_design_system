import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppCareLibrary from './AppCareLibrary'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/core/styles.css'
import '@sunglade/design-system/app-care/styles.css'
import '@sunglade/design-system/website/styles.css'
import '@sunglade/design-system/website/fonts.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppCareLibrary />
  </StrictMode>,
)
