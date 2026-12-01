import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import { Portfolio } from './Portfolio'
import { routeForLegacyHash } from './navigation/routes'
import './styles.css'
import './portfolio-integration.css'
import './responsive/hero.css'
import './responsive/sections.css'
import './responsive/contact.css'
import './portfolio-typography.css'

if (window.location.hash) {
  const legacyHash = window.location.hash
  const route = routeForLegacyHash(legacyHash)
  const section = legacyHash.slice(1)
  if (!legacyHash.startsWith('#/proyectos') && ['inicio', 'proyectos', 'tecnologias', 'experiencia', 'formacion', 'sobre-mi', 'contacto'].includes(section)) {
    sessionStorage.setItem('portfolio-section-target', section)
  }
  window.history.replaceState(null, '', route + window.location.search)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><Portfolio /></StrictMode>,
)
