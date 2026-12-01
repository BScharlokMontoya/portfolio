import './section-dots.css'
import type { MouseEvent } from 'react'

const sections = [
  ['inicio', 'Inicio'],
  ['proyectos', 'Proyectos'],
  ['tecnologias', 'Tecnologías'],
  ['experiencia', 'Experiencia'],
  ['formacion', 'Formación'],
  ['sobre-mi', 'Sobre mí'],
  ['contacto', 'Contacto'],
] as const

export type SectionId = typeof sections[number][0]

export function SectionDotNavigation({ active, onNavigate }: { active: SectionId; onNavigate: (id: SectionId, event: MouseEvent<HTMLAnchorElement>) => void }) {
  return <nav className="section-dots" aria-label="Navegación lateral por secciones">
    {sections.map(([id, label]) => <a key={id} href={import.meta.env.BASE_URL} onClick={event => onNavigate(id, event)}
      aria-label={label} aria-current={active === id ? 'location' : undefined}>
      <span className="section-dot" aria-hidden="true" />
      <span className="section-dot-label" aria-hidden="true">{label}</span>
    </a>)}
  </nav>
}
