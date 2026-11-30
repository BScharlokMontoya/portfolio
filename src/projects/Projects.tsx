import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Braces, CodeXml, Database, ExternalLink, Heart, Layers3, LayoutGrid, Monitor, Plane, Play, Search, TrendingUp, Users, Wrench, X, Zap } from 'lucide-react'
import { Waves } from '../Visuals'
import { projects, areas, type Project, type ProjectMedia, type Technology } from './data'
import './projects.css'

const categories = {
  empresarial: { label: 'Proyecto empresarial', icon: CodeXml },
  universitario: { label: 'Proyecto universitario', icon: Wrench },
  comercial: { label: 'Proyecto comercial', icon: Heart },
  personal: { label: 'Proyecto personal', icon: TrendingUp },
  académico: { label: 'Proyecto académico', icon: Users },
}
const statuses = { production: 'En producción', completed: 'Finalizado', development: 'En desarrollo' }
const icons = { code: Braces, data: Database, layers: Layers3, screen: Monitor, speed: Zap }
const asset = (path: string) => import.meta.env.BASE_URL + 'projects/' + path
const featured = projects.filter(project => project.featured)
const detailHref = (project: Project) => '#/proyectos/' + project.slug

function SectionHeading({ title, accent, description, level = 2 }: { title: string; accent?: string; description?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return <div className="projects-heading">
    <span className="projects-heading-icon"><CodeXml aria-hidden="true" /></span>
    <div>
      <Heading id="project-heading" tabIndex={-1}>{title} {accent && <em>{accent}</em>}</Heading>
      {description && <p>{description}</p>}
    </div>
  </div>
}

function ProjectCategory({ project }: { project: Project }) {
  const category = categories[project.category]
  const Icon = project.slug === 'livingmax' ? Plane : category.icon
  return <span className="project-category"><Icon aria-hidden="true" />{category.label}</span>
}

function ProjectStatus({ status }: { status: Project['status'] }) {
  return status && <span className={'project-state project-state--' + status}>{statuses[status]}</span>
}

function TechnologyBadge({ technology }: { technology: Technology }) {
  const Icon = icons[technology.icon ?? 'code']
  return <span className="technology-badge"><Icon aria-hidden="true" />{technology.name}</span>
}

function ProjectMockup({ project }: { project: Project }) {
  return <div className="project-mockup">
    <div className="laptop-screen">
      {project.mainImage
        ? <img src={asset(project.mainImage.src)} alt={project.mainImage.alt} loading="lazy" decoding="async" />
        : <div className="laptop-placeholder"><Monitor aria-hidden="true" />Captura pendiente</div>}
    </div>
    <div className="laptop-base" aria-hidden="true">
      <div className="laptop-deck"><span className="laptop-keyboard" /><span className="laptop-trackpad" /></div>
      <div className="laptop-front" />
    </div>
  </div>
}

function ProjectActions({ project, detail = false }: { project: Project; detail?: boolean }) {
  return <div className="project-actions">
    {!detail && <a className="project-button project-button--primary" href={detailHref(project)} aria-label={'Ver proyecto: ' + project.name}><CodeXml aria-hidden="true" />Ver proyecto</a>}
    {project.links?.filter(({ kind }) => detail || kind !== 'source').map(({ url, kind }) => {
      const Icon = kind === 'demo' ? Play : kind === 'source' ? CodeXml : ExternalLink
      const label = kind === 'demo' ? 'Ver demostración' : kind === 'source' ? 'Ver repositorio' : 'Visitar sitio'
      return <a className="project-button" key={url} href={url} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" />{label}</a>
    })}
  </div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card" data-project={project.slug}>
    <header className="project-card-heading">
      <h3><span className="project-number" aria-hidden="true">{String(project.order).padStart(2, '0')}</span>{project.name}</h3>
      <ProjectCategory project={project} />
    </header>
    <div className="project-card-body">
      <ProjectMockup project={project} />
      <div><h4>{project.title}</h4><p>{project.summary}</p></div>
    </div>
    <ul className="project-technologies" aria-label="Tecnologías y conocimientos">
      {project.technologies.filter(technology => technology.featured).map(technology => <li key={technology.name}><TechnologyBadge technology={technology} /></li>)}
    </ul>
    <footer className="project-card-footer">
      <ProjectActions project={project} />
      <ProjectStatus status={project.status} />
    </footer>
  </article>
}

function ProjectGrid({ entries }: { entries: Project[] }) {
  const grid = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!grid.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(items => items.forEach(item => {
      if (!item.isIntersecting) return
      item.target.classList.add('project-card-enter')
      observer.unobserve(item.target)
    }), { threshold: .1 })
    grid.current.querySelectorAll('.project-card').forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [entries])
  return <div className="project-grid" ref={grid}>{entries.map(project => <ProjectCard key={project.id} project={project} />)}</div>
}

export function ProjectsSection() {
  return <section className="projects-section" id="proyectos" aria-labelledby="project-heading">
    <div className="projects-wave projects-wave--top"><Waves /></div>
    <div className="projects-wave projects-wave--bottom"><Waves /></div>
    <div className="projects-shell">
      <SectionHeading title="Proyectos" accent="Destacados" description="Una selección de proyectos empresariales, académicos y personales que reflejan mi capacidad para desarrollar soluciones tecnológicas, diseñar sistemas de información y resolver problemas reales mediante software." />
      <ProjectGrid entries={featured} />
      <a className="project-catalog-button" href="#/proyectos"><LayoutGrid aria-hidden="true" />Ver todos los proyectos<ArrowRight aria-hidden="true" /></a>
    </div>
  </section>
}

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es')

export function ProjectCatalog() {
  const [area, setArea] = useState<(typeof areas)[number] | 'Todos'>('Todos')
  const [query, setQuery] = useState('')
  const words = normalize(query).trim().split(/\s+/).filter(Boolean)
  const matching = projects.filter(project => {
    const text = normalize([project.name, project.title, project.category, categories[project.category].label, ...project.areas, ...project.technologies.map(technology => technology.name)].join(' '))
    return (area === 'Todos' || project.areas.includes(area)) && words.every(word => text.includes(word))
  })
  return <section className="project-page">
    <div className="projects-shell">
      <a className="project-back" href="#proyectos"><ArrowLeft aria-hidden="true" />Proyectos destacados</a>
      <SectionHeading title="Catálogo de" accent="proyectos" level={1} />
      <div className="catalog-controls">
        <div className="catalog-filters" role="group" aria-label="Área técnica">
          {(['Todos', ...areas] as const).map(option => <button type="button" key={option} aria-pressed={area === option} onClick={() => setArea(option)}>{option}</button>)}
        </div>
        <label className="catalog-search"><Search aria-hidden="true" /><span className="sr-only">Buscar proyectos</span><input type="search" value={query} onChange={event => setQuery(event.currentTarget.value)} placeholder="Nombre, tecnología o categoría" /></label>
      </div>
      <p className="catalog-count" role="status">{matching.length === 1 ? '1 proyecto' : matching.length + ' proyectos'}</p>
      {matching.length ? <ProjectGrid entries={matching} /> : <p>Prueba otra búsqueda o selecciona otra área técnica.</p>}
    </div>
  </section>
}

function ProjectGallery({ entries }: { entries: ProjectMedia[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<ProjectMedia>()
  function open(image: ProjectMedia) {
    setSelected(image)
    dialog.current?.showModal()
  }
  return <section className="detail-block">
    <h2>Galería</h2>
    {entries.length ? <ul className="detail-gallery">{entries.map(image => <li key={image.src}><button type="button" onClick={() => open(image)} aria-label={'Ampliar: ' + image.alt}><img src={asset(image.src)} alt={image.alt} loading="lazy" /><span>{image.alt}</span></button></li>)}</ul> : <p>Capturas pendientes.</p>}
    <dialog className="gallery-dialog" ref={dialog} aria-label={selected?.alt ?? 'Captura ampliada'}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Cerrar captura"><X aria-hidden="true" /></button>
      {selected && <img src={asset(selected.src)} alt={selected.alt} />}
    </dialog>
  </section>
}

export function ProjectDetail({ slug }: { slug: string }) {
  const index = projects.findIndex(project => project.slug === slug)
  const project = projects[index]
  if (!project) return <section className="project-page"><div className="projects-shell"><SectionHeading title="Proyecto no encontrado" level={1} /><a className="project-back" href="#/proyectos"><ArrowLeft aria-hidden="true" />Volver al catálogo</a></div></section>
  const blocks = [
    ['Problemática', project.problem],
    ['Solución', project.solution],
    ['Mi participación', project.participation],
    ['Funcionalidades', project.features],
    ['Arquitectura y decisiones técnicas', project.architecture],
    ['Aprendizajes y desafíos', project.learnings],
    ['Resultados', project.results],
  ] as const
  const stacks = new Map<string, Technology[]>()
  for (const technology of project.technologies) {
    const group = stacks.get(technology.group) ?? []
    group.push(technology)
    stacks.set(technology.group, group)
  }
  return <article className="project-page">
    <div className="projects-shell detail-shell">
      <a className="project-back" href="#/proyectos"><ArrowLeft aria-hidden="true" />Volver al catálogo</a>
      <SectionHeading title={project.name} description={project.title} level={1} />
      <div className="detail-intro">
        <ProjectMockup project={project} />
        <div>
          <div className="detail-meta"><ProjectCategory project={project} /><ProjectStatus status={project.status} />{project.period && <span>{project.period}</span>}</div>
          <p>{project.description ?? project.summary}</p>
          <ProjectActions project={project} detail />
        </div>
      </div>
      <div className="detail-blocks">
        {blocks.map(([title, text]) => text && <section className="detail-block" key={title}><h2>{title}</h2>{typeof text === 'string' ? <p>{text}</p> : <ul>{text.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}
        {!!project.technologies.length && <section className="detail-block"><h2>Stack tecnológico</h2>{Array.from(stacks).map(([group, entries]) => <div className="detail-stack" key={group}><h3>{group}</h3><ul className="project-technologies">{entries?.map(technology => <li key={technology.name}><TechnologyBadge technology={technology} /></li>)}</ul></div>)}</section>}
      </div>
      <ProjectGallery key={slug} entries={[...(project.mainImage ? [project.mainImage] : []), ...(project.gallery ?? [])]} />
      <nav className="detail-navigation" aria-label="Navegación entre proyectos">
        {projects[index - 1] && <a className="project-button" href={detailHref(projects[index - 1])}><ArrowLeft aria-hidden="true" />{projects[index - 1].name}</a>}
        <a className="project-button" href="#/proyectos"><LayoutGrid aria-hidden="true" />Volver a proyectos</a>
        {projects[index + 1] && <a className="project-button" href={detailHref(projects[index + 1])}>{projects[index + 1].name}<ArrowRight aria-hidden="true" /></a>}
      </nav>
    </div>
  </article>
}
