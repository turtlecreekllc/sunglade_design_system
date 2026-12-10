import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppCareLibrary from './AppCareLibrary'
import './design-system/tokens.css'
import './design-system/components.css'
import './app-care.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppCareLibrary />
  </StrictMode>,
)
