import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CodeXml, Download, Globe, Mail, Menu, Rocket, X } from 'lucide-react'
import { Portrait, Waves } from './Visuals'
import { ProjectCatalog, ProjectDetail, ProjectsSection } from './projects/Projects'
import { TechnologySection } from './technologies/TechnologySection'
import { ExperienceSection } from './experience/ExperienceSection'
import { EducationSection } from './education/EducationSection'
import { AboutSection } from './about/AboutSection'
import { publicIdentity, publicName } from './identity'
import { ContactSection } from './contact/ContactSection'
import { Footer } from './contact/Footer'
import { contactLinks } from './contact/channels'
import { SectionDotNavigation, type SectionId } from './navigation/SectionDotNavigation'
import type { MouseEvent } from 'react'
import { projectCatalogPath, routeFromPath, siteRoot } from './navigation/routes'

const asset = (path: string) => import.meta.env.BASE_URL + path
const headingIds: Partial<Record<SectionId, string>> = {
  proyectos: 'project-heading', tecnologias: 'tech-heading', experiencia: 'experience-heading',
  formacion: 'education-heading', 'sobre-mi': 'about-heading', contacto: 'contact-heading',
}

function CvLink({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? 'cv-link cv-link--compact' : 'cv-link'} href={asset('documents/Brahyam_Scharlok_CV.pdf?v=20261130')} download="Brahyam_Scharlok_CV.pdf">
      <Download aria-hidden="true" />
      {compact ? 'Mi CV' : 'Descargar CV'}
    </a>
  )
}

function Header({ active, projectPage, onSectionClick }: { active: SectionId; projectPage: boolean; onSectionClick: (id: SectionId, event: MouseEvent<HTMLAnchorElement>) => void }) {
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
        <a className="brand" href={siteRoot} onClick={event => { setOpen(false); onSectionClick('inicio', event) }}>
          <img src={asset('images/bs.svg')} alt="" width="110" height="58" />
          <span><strong>{publicName}</strong><small>Software Developer</small></span>
        </a>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Navegación principal">
          <a className={active === 'inicio' ? 'current' : undefined} href={siteRoot} aria-current={active === 'inicio' ? 'location' : undefined} onClick={event => { setOpen(false); onSectionClick('inicio', event) }}>Inicio</a>
          <a className={active === 'proyectos' ? 'current' : undefined} href={projectPage ? projectCatalogPath : siteRoot} aria-current={active === 'proyectos' ? 'location' : undefined} onClick={event => { setOpen(false); if (!projectPage) onSectionClick('proyectos', event) }}>Proyectos</a>
          <a className={active === 'tecnologias' ? 'current' : undefined} href={siteRoot} aria-current={active === 'tecnologias' ? 'location' : undefined} onClick={event => { setOpen(false); onSectionClick('tecnologias', event) }}>Tecnologías</a>
          <a className={active === 'experiencia' ? 'current' : undefined} href={siteRoot} aria-current={active === 'experiencia' ? 'location' : undefined} onClick={event => { setOpen(false); onSectionClick('experiencia', event) }}>Experiencia</a>
          <a className={active === 'formacion' ? 'current' : undefined} href={siteRoot} aria-current={active === 'formacion' ? 'location' : undefined} onClick={event => { setOpen(false); onSectionClick('formacion', event) }}>Formación</a>
          <a className={active === 'sobre-mi' ? 'current' : undefined} href={siteRoot} aria-current={active === 'sobre-mi' ? 'location' : undefined} onClick={event => { setOpen(false); onSectionClick('sobre-mi', event) }}>Sobre mí</a>
          <a className={active === 'contacto' ? 'current' : undefined} href={siteRoot} aria-current={active === 'contacto' ? 'location' : undefined} onClick={event => { setOpen(false); onSectionClick('contacto', event) }}>Contacto</a>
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
      <a href={contactLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .17 1.66 1.4 3.27.72.1-.73.39-1.23.71-1.51-2.5-.29-5.12-1.25-5.12-5.55 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.74 10.74 0 0 1 5.61 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.31-2.63 5.26-5.14 5.54.4.35.76 1.04.76 2.08v3.32c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>
      </a>
      <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="in, LinkedIn"><span className="linkedin" aria-hidden="true">in</span></a>
      <a href={contactLinks.email} aria-label="Correo electrónico"><Mail aria-hidden="true" /></a>
      <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><Globe aria-hidden="true" /></a>
    </div>
  )
}

export function Portfolio() {
  const [route, setRoute] = useState(() => routeFromPath(window.location.pathname))
  const [activeSection, setActiveSection] = useState<SectionId>('inicio')
  const projectPage = route.kind !== 'home'

  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (route.kind !== 'home') return
    const pendingSection = sessionStorage.getItem('portfolio-section-target') as SectionId | null
    if (!pendingSection) return
    sessionStorage.removeItem('portfolio-section-target')
    const scrollToSection = () => {
      if (pendingSection === 'inicio') window.scrollTo({ top: 0, behavior: 'instant' })
      else document.getElementById(pendingSection)?.scrollIntoView({ behavior: 'instant' })
      document.getElementById(headingIds[pendingSection] ?? 'hero-title')?.focus({ preventScroll: true })
      setActiveSection(pendingSection)
    }
    if (document.fonts.status === 'loading') void document.fonts.ready.then(scrollToSection)
    else requestAnimationFrame(scrollToSection)
  }, [route])

  const onSectionClick = (id: SectionId, event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (projectPage) {
      sessionStorage.setItem('portfolio-section-target', id)
      return
    }
    event.preventDefault()
    setActiveSection(id)
    if (id === 'inicio') window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    else document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    document.getElementById(headingIds[id] ?? 'hero-title')?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (projectPage) return
    const observeScroll = () => {
      const headerHeight = document.querySelector('.site-header')?.clientHeight ?? 0
      const threshold = headerHeight + 48
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        setActiveSection('contacto')
        return
      }
      const sections = ['contacto', 'sobre-mi', 'formacion', 'experiencia', 'tecnologias', 'proyectos'] as const
      const visible = sections.find(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold)
      setActiveSection(visible ?? 'inicio')
    }
    const main = document.getElementById('inicio')
    const resizeObserver = new ResizeObserver(observeScroll)
    if (main) resizeObserver.observe(main)
    observeScroll()
    window.addEventListener('scroll', observeScroll, { passive: true })
    window.addEventListener('resize', observeScroll)
    return () => {
      window.removeEventListener('scroll', observeScroll)
      window.removeEventListener('resize', observeScroll)
      resizeObserver.disconnect()
    }
  }, [projectPage])

  return (
    <>
      <a className="skip-link" href={siteRoot} onClick={event => {
        if (!projectPage) {
          event.preventDefault()
          document.getElementById('inicio')?.focus()
        }
      }}>Saltar al contenido</a>
      <Header active={projectPage ? 'proyectos' : activeSection} projectPage={projectPage} onSectionClick={onSectionClick} />
      {!projectPage && <SectionDotNavigation active={activeSection} onNavigate={onSectionClick} />}
      <main id="inicio" tabIndex={-1}>
        {route.kind === 'catalog' ? <ProjectCatalog /> : route.kind === 'project' ? <ProjectDetail slug={route.slug} /> : <>
        <section className="hero" aria-labelledby="hero-title">
          <Waves />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><CodeXml aria-hidden="true" /> Desarrollador de software</p>
              <h1 id="hero-title">{publicIdentity.firstName} <em>{publicIdentity.lastName}</em></h1>
              <p className="role">Software Developer <span aria-hidden="true">/</span> <em>Full Stack</em></p>
              <p className="description">Desarrollo soluciones tecnológicas que optimizan procesos, conectan personas y generan valor real en los negocios.</p>
              <div className="actions">
                <a className="projects-button" href={siteRoot} onClick={event => onSectionClick('proyectos', event)}>
                  <Rocket aria-hidden="true" /> Ver mis proyectos <ArrowRight aria-hidden="true" />
                </a>
                <CvLink />
              </div>
              <SocialLinks />
              <p className="project-status" aria-hidden="true" />
            </div>
            <Portrait />
          </div>
        </section>
        <ProjectsSection />
        <TechnologySection />
        <ExperienceSection />
        <EducationSection />
        <AboutSection />
        <ContactSection />
        </>}
      </main>
      {!projectPage && <Footer onSectionClick={onSectionClick} />}
    </>
  )
}
