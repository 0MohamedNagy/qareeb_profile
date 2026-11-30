import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Root from './Root.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/hero.css'
import './styles/sections.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
