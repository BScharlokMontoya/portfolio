import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import { Portfolio } from './Portfolio'
import './styles.css'
import './portfolio-integration.css'
import './responsive/hero.css'
import './responsive/sections.css'
import './responsive/contact.css'
import './portfolio-typography.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><Portfolio /></StrictMode>,
)
