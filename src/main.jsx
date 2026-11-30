import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Entry from './Entry.jsx'
import '@fontsource-variable/manrope'
import '@fontsource-variable/alexandria'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import '@fontsource/ibm-plex-sans-arabic/700.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/work.css'
import './styles/effects.css'
import './styles/contact.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <Entry />
    </ErrorBoundary>
  </StrictMode>,
)
