import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BarChart3, BriefcaseBusiness, CalendarDays, ChevronDown, ChevronRight, CodeXml, ExternalLink, Layers3, MapPin, Puzzle, Target } from 'lucide-react'
import { Waves } from '../Visuals'
import { projects } from '../projects/data'
import { projectPath } from '../navigation/routes'
import { experiences, journey, metrics, process, skills } from './data'
import './experience.css'

const monthFormatter = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric', timeZone: 'UTC' })

function month(value: string) {
  const [name, year] = monthFormatter.formatToParts(new Date(value + '-01T00:00:00Z'))
    .filter(part => part.type === 'month' || part.type === 'year')
    .map(part => part.value)
  return <time dateTime={value}>{name.charAt(0).toLocaleUpperCase('es-CO') + name.slice(1)} {year}</time>
}

function PanelHeading({ icon: Icon, title, description, badge }: { icon: typeof Layers3; title: ReactNode; description?: string; badge?: string }) {
  return <header className="experience-panel-heading">
    <Icon aria-hidden="true" />
    <div><h3>{title}{badge && <span>{badge}</span>}</h3>{description && <p>{description}</p>}</div>
  </header>
}

function CompanyLogo({ job }: { job: typeof experiences[number] }) {
  return <div className="experience-company-logo">{job.logo
    ? <img src={import.meta.env.BASE_URL + 'experience/' + job.logo} alt={'Logotipo de ' + job.company} loading="lazy" decoding="async" />
    : <strong>{job.company}</strong>}
  </div>
}

function ExperienceCard({ job }: { job: typeof experiences[number] }) {
  return <article className="experience-job">
    <CompanyLogo job={job} />
    <div className="experience-job-content">
      <div className="experience-job-top">
        <span className="experience-period"><CalendarDays aria-hidden="true" />{month(job.start)} <span>—</span> {job.end ? month(job.end) : <em>Actualidad</em>}</span>
        {job.website && <a className="experience-company-link" href={job.website} target="_blank" rel="noopener noreferrer" aria-label={'Visitar sitio de ' + job.company}><ExternalLink aria-hidden="true" /></a>}
      </div>
      <h4>{job.role}</h4>
      <p className="experience-location"><MapPin aria-hidden="true" />{job.company} · {job.location}</p>
      <p className="experience-job-summary">{job.summary}</p>
      <ul className="experience-tags" aria-label="Competencias destacadas">{job.competencies.map(({ name, icon: Icon }) => <li key={name}><Icon aria-hidden="true" />{name}</li>)}</ul>
      <details className="experience-responsibilities">
        <summary>Responsabilidades <ChevronDown aria-hidden="true" /></summary>
        <ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        {job.project && <a href={projectPath(job.project)}>Ver proyecto tecnológico de {job.company}<ChevronRight aria-hidden="true" /></a>}
      </details>
    </div>
  </article>
}

function ExperienceTimeline() {
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    if (!list.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('experience-revealed')
      observer.unobserve(entry.target)
    }), { threshold: .13 })
    list.current.querySelectorAll(':scope > li').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return <section className="experience-panel experience-history">
    <PanelHeading icon={Layers3} title="Experiencia Laboral" badge="Trayectoria en el ámbito empresarial" />
    <ol className="experience-timeline" ref={list}>{experiences.map(job => <li key={job.id}><ExperienceCard job={job} /></li>)}</ol>
  </section>
}

function DeveloperJourney() {
  return <section className="experience-panel">
    <PanelHeading icon={CodeXml} title={<>Mi evolución como <em>Desarrollador</em></>} description="Mi proceso de formación y crecimiento en el desarrollo de software." />
    <ol className="experience-journey">{journey.map(({ period, icon: Icon, description }, index) => <li key={period}>
      <Icon aria-hidden="true" /><strong>{period}</strong><p>{description}</p>
      {index < journey.length - 1 && <ChevronRight className="experience-connector" aria-hidden="true" />}
    </li>)}</ol>
  </section>
}

function ProfessionalSkills() {
  const [selected, setSelected] = useState<number | null>(null)
  return <section className="experience-panel">
    <PanelHeading icon={Target} title={<>Competencias <em>Clave</em></>} description="Habilidades que integran mi experiencia empresarial y mi formación técnica." />
    <div className="experience-skills">{skills.map(({ name, icon: Icon }, index) => <button key={name} type="button"
      aria-expanded={selected === index} aria-controls="experience-skill-description"
      onClick={() => setSelected(selected === index ? null : index)}
    ><Icon aria-hidden="true" /><span>{name}</span></button>)}</div>
    <p id="experience-skill-description" className="experience-skill-description" role="status" hidden={selected === null}>
      {selected !== null && <><strong>{skills[selected].name}. </strong>{skills[selected].description}</>}
    </p>
  </section>
}

function ProfileMetrics() {
  return <section className="experience-panel">
    <PanelHeading icon={BarChart3} title="Mi perfil en cifras" />
    <dl className="experience-metrics">{metrics(projects.length).map(({ value, description, icon: Icon }) => <div key={description}>
      <Icon aria-hidden="true" /><dt>{description}</dt><dd>{value}</dd>
    </div>)}</dl>
  </section>
}

function BusinessTechnologyBridge() {
  return <section className="experience-panel experience-bridge">
    <div className="experience-heading experience-bridge-heading">
      <div className="experience-heading-icon"><Puzzle aria-hidden="true" /></div>
      <div><h3>La conexión entre <em>Negocio y Tecnología</em></h3>
        <p>Mi experiencia en gestión comercial y formación de equipos me permite entender las necesidades del negocio, analizar procesos y traducirlos en soluciones tecnológicas que generen valor real.</p></div>
    </div>
    <ol className="experience-process">{process.map(({ title, icon: Icon }, index) => <li key={title}>
      <Icon aria-hidden="true" /><span>{title}</span>
      {index < process.length - 1 && <ChevronRight className="experience-connector" aria-hidden="true" />}
    </li>)}</ol>
  </section>
}

export function ExperienceSection() {
  return <section id="experiencia" className="experience-section" aria-labelledby="experience-heading">
    <div className="experience-wave experience-wave--top"><Waves /></div>
    <div className="experience-wave experience-wave--bottom"><Waves /></div>
    <div className="experience-shell">
      <header className="experience-heading">
        <div className="experience-heading-icon"><BriefcaseBusiness aria-hidden="true" /></div>
        <div><h2 id="experience-heading" tabIndex={-1}>Mi Trayectoria <em>Profesional</em></h2>
          <p>Mi experiencia profesional combina la gestión comercial, la formación de equipos, el análisis de procesos y el desarrollo de soluciones tecnológicas orientadas a las necesidades empresariales.</p></div>
      </header>
      <div className="experience-columns">
        <ExperienceTimeline />
        <div className="experience-side"><DeveloperJourney /><ProfessionalSkills /><ProfileMetrics /></div>
      </div>
      <BusinessTechnologyBridge />
    </div>
  </section>
}
