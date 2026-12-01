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

const asset = (path: string) => import.meta.env.BASE_URL + path
const animatedAnchors = { experiencia: 'experience-heading', formacion: 'education-heading', 'sobre-mi': 'about-heading', contacto: 'contact-heading' } as const
type AnimatedAnchor = keyof typeof animatedAnchors

function animatedAnchor(hash: string): AnimatedAnchor | undefined {
  if (hash === '#experiencia') return 'experiencia'
  if (hash === '#formacion') return 'formacion'
  if (hash === '#sobre-mi') return 'sobre-mi'
  if (hash === '#contacto') return 'contacto'
}

function CvLink({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? 'cv-link cv-link--compact' : 'cv-link'} href={asset('documents/Brahyam_Scharlok_CV.pdf')} download="Brahyam_Scharlok_CV.pdf">
      <Download aria-hidden="true" />
      {compact ? 'Mi CV' : 'Descargar CV'}
    </a>
  )
}

function Header({ active, onAnchorClick }: { active: SectionId; onAnchorClick: (id: AnimatedAnchor) => void }) {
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
        <a className="brand" href="#inicio" aria-label={publicName + ', inicio'} onClick={() => setOpen(false)}>
          <img src={asset('images/bs.svg')} alt="" width="110" height="58" />
          <span><strong>{publicName}</strong><small>Software Developer</small></span>
        </a>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Navegación principal">
          <a className={active === 'inicio' ? 'current' : undefined} href="#inicio" aria-current={active === 'inicio' ? 'location' : undefined} onClick={() => setOpen(false)}>Inicio</a>
          <a className={active === 'proyectos' ? 'current' : undefined} href="#proyectos" aria-current={active === 'proyectos' ? 'location' : undefined} onClick={() => setOpen(false)}>Proyectos</a>
          <a className={active === 'tecnologias' ? 'current' : undefined} href="#tecnologias" aria-current={active === 'tecnologias' ? 'location' : undefined} onClick={() => setOpen(false)}>Tecnologías</a>
          <a className={active === 'experiencia' ? 'current' : undefined} href="#experiencia" aria-current={active === 'experiencia' ? 'location' : undefined} onClick={() => { setOpen(false); onAnchorClick('experiencia') }}>Experiencia</a>
          <a className={active === 'formacion' ? 'current' : undefined} href="#formacion" aria-current={active === 'formacion' ? 'location' : undefined} onClick={() => { setOpen(false); onAnchorClick('formacion') }}>Formación</a>
          <a className={active === 'sobre-mi' ? 'current' : undefined} href="#sobre-mi" aria-current={active === 'sobre-mi' ? 'location' : undefined} onClick={() => { setOpen(false); onAnchorClick('sobre-mi') }}>Sobre mí</a>
          <a className={active === 'contacto' ? 'current' : undefined} href="#contacto" aria-current={active === 'contacto' ? 'location' : undefined} onClick={() => { setOpen(false); onAnchorClick('contacto') }}>Contacto</a>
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
      <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span className="linkedin" aria-hidden="true">in</span></a>
      <a href={contactLinks.email} aria-label="Correo electrónico"><Mail aria-hidden="true" /></a>
      <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><Globe aria-hidden="true" /></a>
    </div>
  )
}

export function Portfolio() {
  const [hash, setHash] = useState(() => window.location.hash)
  const [activeSection, setActiveSection] = useState<SectionId>(() => animatedAnchor(window.location.hash) ?? 'inicio')
  const enteringAnchor = useRef(animatedAnchor(window.location.hash))
  const hasNavigated = useRef(false)
  const anchor = animatedAnchor(hash)
  const projectPage = hash === '#/proyectos' || hash.startsWith('#/proyectos/')
  const slug = hash.startsWith('#/proyectos/') ? hash.slice('#/proyectos/'.length) : undefined

  useEffect(() => {
    const onHashChange = () => {
      hasNavigated.current = true
      enteringAnchor.current = animatedAnchor(window.location.hash)
      if (enteringAnchor.current) setActiveSection(enteringAnchor.current)
      else if (window.location.hash === '#inicio') setActiveSection('inicio')
      setHash(window.location.hash)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const scrollBehavior = !hasNavigated.current || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    if (projectPage) {
      window.scrollTo(0, 0)
      document.getElementById('project-heading')?.focus({ preventScroll: true })
    } else if (hash === '#proyectos') {
      document.getElementById('proyectos')?.scrollIntoView({ behavior: scrollBehavior })
      document.getElementById('project-heading')?.focus({ preventScroll: true })
    } else if (hash === '#tecnologias') {
      document.getElementById('tecnologias')?.scrollIntoView({ behavior: scrollBehavior })
      document.getElementById('tech-heading')?.focus({ preventScroll: true })
    } else if (anchor) {
      const scrollToAnchor = () => {
        const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
        const directSectionLink = !hasNavigated.current
        document.getElementById(anchor)?.scrollIntoView({ behavior: reduceMotion || directSectionLink ? 'instant' : 'smooth' })
        document.getElementById(animatedAnchors[anchor])?.focus({ preventScroll: true })
      }
      if (document.fonts.status === 'loading') {
        let cancelled = false
        void document.fonts.ready.then(() => { if (!cancelled) scrollToAnchor() })
        return () => { cancelled = true }
      }
      scrollToAnchor()
    } else if (hash === '#inicio') {
      window.scrollTo({ top: 0, behavior: scrollBehavior })
    }
  }, [hash, anchor, projectPage])

  useEffect(() => {
    if (projectPage) return
    const observeScroll = () => {
      const headerHeight = document.querySelector('.site-header')?.clientHeight ?? 0
      const threshold = headerHeight + 48
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        enteringAnchor.current = undefined
        setActiveSection('contacto')
        return
      }
      const entering = enteringAnchor.current
      if (entering && (document.getElementById(entering)?.getBoundingClientRect().top ?? Infinity) > threshold) return
      enteringAnchor.current = undefined
      const linkedAnchor = animatedAnchor(window.location.hash)
      const linkedThreshold = headerHeight + Math.min(320, (window.innerHeight - headerHeight) / 2)
      const sections = ['contacto', 'sobre-mi', 'formacion', 'experiencia', 'tecnologias', 'proyectos'] as const
      const visible = sections.find(id => {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
        return top <= (id === linkedAnchor ? linkedThreshold : threshold)
      })
      setActiveSection(visible ?? 'inicio')
    }
    const onManualScroll = () => { enteringAnchor.current = undefined }
    const main = document.getElementById('inicio')
    const resizeObserver = new ResizeObserver(observeScroll)
    if (main) resizeObserver.observe(main)
    observeScroll()
    window.addEventListener('wheel', onManualScroll, { passive: true })
    window.addEventListener('touchmove', onManualScroll, { passive: true })
    window.addEventListener('keydown', onManualScroll)
    window.addEventListener('scroll', observeScroll, { passive: true })
    window.addEventListener('resize', observeScroll)
    return () => {
      window.removeEventListener('scroll', observeScroll)
      window.removeEventListener('resize', observeScroll)
      window.removeEventListener('wheel', onManualScroll)
      window.removeEventListener('touchmove', onManualScroll)
      window.removeEventListener('keydown', onManualScroll)
      resizeObserver.disconnect()
    }
  }, [projectPage])
  return (
    <>
      <a className="skip-link" href={projectPage ? hash : '#inicio'} onClick={event => { if (projectPage) { event.preventDefault(); document.getElementById('inicio')?.focus() } }}>Saltar al contenido</a>
      <Header active={projectPage ? 'proyectos' : activeSection} onAnchorClick={id => {
        enteringAnchor.current = id
        setActiveSection(id)
        if (anchor === id) document.getElementById(animatedAnchors[id])?.focus({ preventScroll: true })
      }} />
      {!projectPage && <SectionDotNavigation active={activeSection} />}
      <main id="inicio" tabIndex={-1}>
        {projectPage ? (slug === undefined ? <ProjectCatalog /> : <ProjectDetail slug={slug} />) : <>
        <section className="hero" aria-labelledby="hero-title">
          <Waves />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><CodeXml aria-hidden="true" /> Desarrollador de software</p>
              <h1 id="hero-title">{publicIdentity.firstName} <em>{publicIdentity.lastName}</em></h1>
              <p className="role">Software Developer <span aria-hidden="true">/</span> <em>Full Stack</em></p>
              <p className="description">Desarrollo soluciones tecnológicas que optimizan procesos, conectan personas y generan valor real en los negocios.</p>
              <div className="actions">
                <a className="projects-button" href="#proyectos">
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
      {!projectPage && <Footer onContactClick={() => {
        setActiveSection('contacto')
        if (anchor === 'contacto') {
          document.getElementById('contacto')?.scrollIntoView()
          document.getElementById('contact-heading')?.focus({ preventScroll: true })
        }
      }} />}
    </>
  )
}
