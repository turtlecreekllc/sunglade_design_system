import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppCareLibrary from './AppCareLibrary'
import '@sunglade/design-system/tokens.css'
import '@sunglade/design-system/styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppCareLibrary />
  </StrictMode>,
)
