import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Entry from './Entry.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/work.css'
import './styles/effects.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Entry />
  </StrictMode>,
)
