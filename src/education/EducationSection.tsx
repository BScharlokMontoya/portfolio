import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CalendarDays, Clapperboard, CodeXml, ExternalLink, GraduationCap, Layers3, MapPin, Rocket, SquareCode, Users, Wrench, type LucideIcon } from 'lucide-react'
import { Waves } from '../Visuals'
import { projects } from '../projects/data'
import { projectPath } from '../navigation/routes'
import { academicReferences } from '../technologies/data'
import { academicAreas, academicProjects, bootcamp, otherAcademicProjects, university } from './data'
import './education.css'

const projectBySlug = new Map(projects.map(project => [project.slug, project]))
const projectIcons: Record<string, LucideIcon> = { bytefix: Wrench, 'gestion-profesoral': Layers3, 'plataforma-peliculas': Clapperboard }
const asset = (id: string) => import.meta.env.BASE_URL + 'education/' + id + '/logo.webp'

function EducationHeading({ icon: Icon, title, text }: { icon: LucideIcon; title: ReactNode; text?: string }) {
  return <header className="education-panel-heading"><Icon aria-hidden="true" /><div><h3>{title}</h3>{text && <p>{text}</p>}</div></header>
}

function InstitutionCard({ institution }: { institution: typeof university }) {
  const isUniversity = institution.id === 'itm'
  const Icon = isUniversity ? GraduationCap : CodeXml
  return <article className={'education-panel institution-card institution-card--' + institution.id}>
    {isUniversity
      ? <div className="education-campus-photo" aria-hidden="true"><img src={import.meta.env.BASE_URL + 'education/itm/campus.webp'} alt="" loading="lazy" decoding="async" /></div>
      : <div className="education-code-art" aria-hidden="true"><div /><pre>{'export function App() {\n  return (\n    <main>\n      <ProjectsSection />\n    </main>\n  )\n}'}</pre></div>}
    <a className="institution-identity" href={institution.website} target="_blank" rel="noopener noreferrer" aria-label={'Visitar sitio oficial de ' + institution.name}>
      <img src={asset(institution.id)} {...institution.logoSize} alt={'Logotipo de ' + institution.name} loading="lazy" decoding="async" />
      <strong>{institution.name}</strong>
    </a>
    <div className="institution-content">
      <div className="institution-badge"><Icon aria-hidden="true" />{institution.type}</div>
      <h3>{institution.program}</h3>
      <p className="institution-meta">
        {institution.location && <span><MapPin aria-hidden="true" />{institution.location}</span>}
        {institution.period && <span><CalendarDays aria-hidden="true" />{institution.period}</span>}
        {institution.status && <strong>{institution.status}</strong>}
      </p>
      <p>{institution.description}</p>
      {isUniversity && <small className="education-photo-credit">
        <a href="https://commons.wikimedia.org/wiki/File:ITM1.jpg" target="_blank" rel="noopener noreferrer">Foto del campus Robledo por Camilomed</a>
        {' · '}<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>
      </small>}
      {institution.collaboration && <div className="institution-staff">
        <div className="institution-badge"><Users aria-hidden="true" />{institution.collaboration.type}</div>
        <h4>{institution.collaboration.role}</h4>
        <p>{institution.collaboration.description}</p>
        <details><summary>Competencias de la colaboración</summary><ul>{institution.collaboration.competencies.map(item => <li key={item}>{item}</li>)}</ul></details>
      </div>}
    </div>
  </article>
}

function EducationAreas() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = academicAreas.find(area => area.id === selectedId)
  return <section className="education-panel education-areas">
    <EducationHeading icon={Layers3} title={<>Áreas de <em>Formación</em></>} text="Principales áreas de conocimiento adquiridas durante mi formación académica y práctica." />
    <div className="education-area-grid">{academicAreas.map(({ id, name, icon: Icon, summary }) => <button className="education-area"
      key={id} type="button" aria-expanded={selectedId === id} aria-controls="education-area-topics"
      onClick={() => setSelectedId(selectedId === id ? null : id)}>
      <Icon aria-hidden="true" /><strong>{name}</strong><span>{summary}</span>
    </button>)}</div>
    <div id="education-area-topics" className="education-area-topics" hidden={!selected} aria-live="polite">
      {selected && <><h4>{selected.name}</h4><ul>{selected.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></>}
    </div>
  </section>
}

function AcademicProjectCard({ slug, institution }: { slug: string; institution: string }) {
  const project = projectBySlug.get(slug)
  const source = project ?? academicReferences[slug]
  if (!source) return null
  const Icon = projectIcons[slug] ?? SquareCode
  const content = <><Icon aria-hidden="true" /><div><strong>{source.name}</strong><span>{source.title}</span><small>{institution}{!project && ' · Sin ficha individual'}</small></div></>
  return project
    ? <a className="education-project" href={projectPath(slug)}>{content}<ExternalLink aria-hidden="true" /></a>
    : <div className="education-project">{content}</div>
}

function AcademicProjects() {
  return <section className="education-panel education-projects">
    <EducationHeading icon={SquareCode} title={<>Proyectos <em>Académicos</em></>} text="Desarrollos realizados durante mi proceso de formación." />
    <div className="education-project-grid">{academicProjects.map(item => <AcademicProjectCard key={item.slug} {...item} />)}</div>
    <details className="education-project-more"><summary>Más proyectos académicos</summary>
      <div className="education-project-grid">{otherAcademicProjects.map(item => <AcademicProjectCard key={item.slug} {...item} />)}</div>
    </details>
  </section>
}

function ContinuousLearning() {
  return <section className="education-panel education-continuous">
    <div className="education-continuous-wave"><Waves /></div>
    <EducationHeading icon={Rocket} title={<>Aprendizaje <em>Continuo</em></>} />
    <p>Mantengo una formación constante, explorando nuevas tecnologías, mejorando mis habilidades de desarrollo y aplicando buenas prácticas en proyectos reales y académicos.</p>
  </section>
}

export function EducationSection() {
  const shell = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!shell.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('education-revealed')
      observer.unobserve(entry.target)
    }), { threshold: .12 })
    shell.current.querySelectorAll('.education-panel').forEach(panel => observer.observe(panel))
    return () => observer.disconnect()
  }, [])

  return <section className="education-section" id="formacion" aria-labelledby="education-heading">
    <div className="education-wave education-wave--top"><Waves /></div>
    <div className="education-wave education-wave--bottom"><Waves /></div>
    <div className="education-shell" ref={shell}>
      <header className="education-heading">
        <span><GraduationCap aria-hidden="true" /></span>
        <div><h2 id="education-heading" tabIndex={-1}>Mi Formación <em>Académica</em></h2>
          <p>Mi trayectoria de aprendizaje combina la formación universitaria, el desarrollo práctico de software y la actualización continua de conocimientos tecnológicos.</p></div>
      </header>
      <div className="education-institutions"><InstitutionCard institution={university} /><InstitutionCard institution={bootcamp} /></div>
      <EducationAreas />
      <div className="education-bottom"><AcademicProjects /><ContinuousLearning /></div>
    </div>
  </section>
}
