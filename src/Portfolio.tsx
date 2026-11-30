import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CodeXml, Download, Globe, Mail, Menu, Rocket, X } from 'lucide-react'
import { Portrait, Waves } from './Visuals'

const asset = (path: string) => import.meta.env.BASE_URL + path
const futureSections = ['Proyectos', 'Tecnologías', 'Experiencia', 'Formación', 'Sobre mí', 'Contacto']
const pendingProjects = 'Los proyectos se publicarán en una próxima fase.'

function CvLink({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? 'cv-link cv-link--compact' : 'cv-link'} href={asset('documents/Brahyam_Scharlok_CV.pdf')} download="Brahyam_Scharlok_CV.pdf">
      <Download aria-hidden="true" />
      {compact ? 'Mi CV' : 'Descargar CV'}
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="Brahyam Scharlok, inicio" onClick={() => setOpen(false)}>
          <img src={asset('images/bs.svg')} alt="" width="110" height="58" />
          <span><strong>Brahyam Scharlok</strong><small>Software Developer</small></span>
        </a>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Navegación principal">
          <a className="current" href="#inicio" aria-current="location" onClick={() => setOpen(false)}>Inicio</a>
          {futureSections.map((label) => <span key={label} aria-disabled="true" title="Disponible en una próxima fase">{label}</span>)}
        </nav>
        <CvLink compact />
        <button className="menu-toggle" ref={button} type="button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function SocialLinks() {
  return (
    <div className="socials" aria-label="Perfiles y contacto">
      <a href="https://github.com/BScharlokMontoya" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .17 1.66 1.4 3.27.72.1-.73.39-1.23.71-1.51-2.5-.29-5.12-1.25-5.12-5.55 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.74 10.74 0 0 1 5.61 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.31-2.63 5.26-5.14 5.54.4.35.76 1.04.76 2.08v3.32c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>
      </a>
      <a href="https://www.linkedin.com/in/brahyam-montoya-14340452/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span className="linkedin" aria-hidden="true">in</span></a>
      <a href="mailto:brahyammontoya@hotmail.com" aria-label="Correo electrónico"><Mail aria-hidden="true" /></a>
      <a href="https://wa.me/573012283289" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><Globe aria-hidden="true" /></a>
    </div>
  )
}

export function Portfolio() {
  const [projectsMessage, setProjectsMessage] = useState('')
  return (
    <>
      <a className="skip-link" href="#inicio">Saltar al contenido</a>
      <Header />
      <main id="inicio" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <Waves />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><CodeXml aria-hidden="true" /> Desarrollador de software</p>
              <h1 id="hero-title">Brahyam<br />Scharlok <em>Montoya</em></h1>
              <p className="role">Software Developer <span aria-hidden="true">/</span> <em>Full Stack</em></p>
              <p className="description">Desarrollo soluciones tecnológicas que optimizan procesos, conectan personas y generan valor real en los negocios.</p>
              <div className="actions">
                <button type="button" className="projects-button" onClick={() => setProjectsMessage(projectsMessage ? '' : pendingProjects)} aria-expanded={Boolean(projectsMessage)} aria-controls="project-status">
                  <Rocket aria-hidden="true" /> Ver mis proyectos <ArrowRight aria-hidden="true" />
                </button>
                <CvLink />
              </div>
              <SocialLinks />
              <p id="project-status" className="project-status" role="status">{projectsMessage}</p>
            </div>
            <Portrait />
          </div>
        </section>
      </main>
    </>
  )
}
