import { useRef, useState, type MouseEventHandler } from 'react'
import { ArrowUpRight, Blocks, BrainCircuit, ChartCandlestick, Check, ChevronRight, CodeXml, Database, FlaskConical, Layers3, LayoutGrid, Monitor, Network, Server, Settings, ShieldCheck, Wrench, X } from 'lucide-react'
import { Waves } from '../Visuals'
import { projects } from '../projects/data'
import { projectPath } from '../navigation/routes'
import { academicReferences, ecosystems, engineering, filters, primary, technologies, type Filter, type Technology } from './data'
import './technologies.css'

const byId = new Map(technologies.map(item => [item.id, item]))
const projectById = new Map(projects.map(project => [project.slug, project]))
const filterIcons = {
  'Vista general': LayoutGrid, Frontend: Monitor, Backend: Server, Datos: Database,
  'Microsoft / .NET': Blocks, Python: CodeXml, Herramientas: Wrench, Testing: FlaskConical, Arquitectura: Layers3,
}
const conceptIcons: Record<string, typeof Layers3> = {
  architecture: Blocks, design: Layers3, method: Network, security: ShieldCheck,
  testing: FlaskConical, quality: CodeXml, tools: Settings, ai: BrainCircuit,
}
const ecosystemIcons = { microsoft: Blocks, python: CodeXml, trading: ChartCandlestick, code: CodeXml, cms: Layers3, database: Database }
const asset = (file: string) => import.meta.env.BASE_URL + 'technologies/' + file + '.svg'

function TechnologyLogo({ item }: { item: Technology }) {
  const Icon = conceptIcons[item.id] ?? filterIcons[item.filters[0]]
  return item.logo
    ? <img className={'technology-logo technology-logo--' + item.logo} src={asset(item.logo)} alt="" width="48" height="48" loading="lazy" />
    : <Icon className="technology-logo" aria-hidden="true" />
}

function TechnologyCard({ item, summary, active, onSelect }: { item: Technology; summary?: string; active: boolean; onSelect: MouseEventHandler<HTMLButtonElement> }) {
  return <button type="button" className="technology-tile" aria-pressed={active} onClick={onSelect}>
    <TechnologyLogo item={item} />
    <strong>{item.name}</strong>
    <span>{summary ?? item.kind}</span>
  </button>
}

function TechnologyDetailPanel({ item }: { item: Technology }) {
  const CategoryIcon = filterIcons[item.filters[0]]
  return <>
    <header className="tech-detail-heading">
      <div className="tech-detail-logo"><TechnologyLogo item={item} /></div>
      <div>
        <div className="tech-detail-title"><h3>{item.name}</h3><span><CategoryIcon aria-hidden="true" />{item.filters[0]}</span></div>
        <p>{item.description}</p>
        <small>{item.context.join(' · ')}{item.verification === 'Configuración verificada' && ' · Configuración verificada'}</small>
      </div>
    </header>
    <div className="tech-detail-block">
      <h4><Settings aria-hidden="true" />Aplicación en mis proyectos</h4>
      <ul className="tech-applications">{item.applications.map(application => <li key={application}><Check aria-hidden="true" />{application}</li>)}</ul>
    </div>
    <div className="tech-detail-block">
      <h4><Layers3 aria-hidden="true" />Proyectos donde la utilizo</h4>
      <ul className="tech-projects">{item.projects.map(id => {
        const project = projectById.get(id)
        const reference = project ?? academicReferences[id]
        if (!reference) return null
        const content = <><CodeXml aria-hidden="true" /><span><strong>{reference.name}</strong><small>{reference.title}</small></span></>
        return <li key={id}>{project
          ? <a href={projectPath(project.slug)}>{content}<ArrowUpRight aria-hidden="true" /></a>
          : <div>{content}</div>}</li>
      })}</ul>
    </div>
  </>
}

export function TechnologySection() {
  const [filter, setFilter] = useState<Filter>('Vista general')
  const [selected, setSelected] = useState(byId.get('next')!)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const overview = filter === 'Vista general'
  const filtered = technologies.filter(item => !overview && item.filters.includes(filter))
  const FilterIcon = filterIcons[filter]

  function select(item: Technology, button: HTMLButtonElement) {
    setSelected(item)
    if (window.matchMedia('(max-width: 900px)').matches) {
      trigger.current = button
      setMobileOpen(true)
      dialog.current?.showModal()
    }
  }

  function changeFilter(value: Filter) {
    setFilter(value)
    if (value === 'Vista general') {
      setSelected(byId.get('next')!)
    } else if (!selected.filters.includes(value)) {
      const first = technologies.find(item => item.filters.includes(value))
      if (first) setSelected(first)
    }
  }

  function tile(id: string, summary?: string) {
    const item = byId.get(id)!
    return <TechnologyCard key={id} item={item} summary={summary} active={selected.id === id}
      onSelect={event => select(item, event.currentTarget)} />
  }

  return <section id="tecnologias" className="tech-section" aria-labelledby="tech-heading">
    <div className="tech-wave tech-wave--top"><Waves /></div>
    <div className="tech-wave tech-wave--bottom"><Waves /></div>
    <div className="tech-shell">
      <header className="tech-heading">
        <div><Layers3 aria-hidden="true" /></div>
        <section><h2 id="tech-heading" tabIndex={-1}>Mi Stack <em>Tecnológico</em></h2>
          <p>Tecnologías, herramientas y conocimientos que utilizo para construir aplicaciones, diseñar soluciones escalables y automatizar procesos.</p>
        </section>
      </header>
      <div className="tech-filters" role="group" aria-label="Filtrar tecnologías">
        {filters.map(value => {
          const Icon = filterIcons[value]
          return <button key={value} type="button" aria-pressed={filter === value} onClick={() => changeFilter(value)}><Icon aria-hidden="true" />{value}</button>
        })}
      </div>
      <div className="tech-columns">
        <div className="tech-groups">
          {overview ? <>
            <section className="tech-group">
              <header className="tech-group-heading"><Layers3 aria-hidden="true" /><div><h3>Stack Principal <span>Desarrollo Full Stack</span></h3><p>Mi ecosistema principal para el desarrollo de aplicaciones web y servicios, utilizado en la mayoría de mis proyectos.</p></div></header>
              <div className="tech-primary">
                {primary.map(([id, summary], index) => <div key={id}>
                  {tile(id, summary)}
                  {index < primary.length - 1 && <ChevronRight className="tech-connector" aria-hidden="true" />}
                </div>)}
              </div>
            </section>
            <section className="tech-group">
              <header className="tech-group-heading"><LayoutGrid aria-hidden="true" /><div><h3>Ecosistemas Complementarios</h3><p>Otros stacks y tecnologías de mis proyectos académicos, personales y formativos.</p></div></header>
              <div className="tech-ecosystems">
                {ecosystems.map(ecosystem => {
                  const Icon = ecosystemIcons[ecosystem.icon as keyof typeof ecosystemIcons]
                  return <article key={ecosystem.name} className={'tech-ecosystem tech-ecosystem--' + ecosystem.icon}>
                    <div className="tech-ecosystem-heading">
                      {ecosystem.icon === 'python' ? <img src={asset('python')} alt="" width="38" height="38" loading="lazy" /> : <Icon aria-hidden="true" />}
                      <div><h4>{ecosystem.name}</h4>
                        <div className="tech-chips">{ecosystem.ids.map(id => {
                          const item = byId.get(id)!
                          return <button type="button" key={id} aria-pressed={selected.id === id} onClick={event => select(item, event.currentTarget)}>{item.name}</button>
                        })}</div>
                      </div>
                    </div>
                    <p>{ecosystem.summary}</p>
                  </article>
                })}
              </div>
            </section>
            <section className="tech-group">
              <header className="tech-group-heading"><CodeXml aria-hidden="true" /><div><h3>Ingeniería de Software y Herramientas Transversales</h3><p>Prácticas, metodologías y herramientas para desarrollar software seguro y mantenible.</p></div></header>
              <div className="tech-engineering">{engineering.map(([id, summary]) => tile(id, summary))}</div>
            </section>
          </> : <section className="tech-group">
            <header className="tech-group-heading"><FilterIcon aria-hidden="true" /><div><h3>{filter}</h3><p>Selecciona una tecnología para ver cómo la apliqué.</p></div></header>
            <div className="tech-filtered">{filtered.map(item => tile(item.id))}</div>
          </section>}
        </div>
        <aside className="tech-detail" aria-label="Detalle tecnológico" aria-live="polite"><TechnologyDetailPanel item={selected} /></aside>
      </div>
    </div>
    <dialog className="tech-mobile-dialog" ref={dialog} aria-label={'Detalle de ' + selected.name}
      onClick={event => { if (event.currentTarget === event.target) event.currentTarget.close() }}
      onClose={() => { setMobileOpen(false); trigger.current?.focus({ preventScroll: true }) }}>
      <div className="tech-mobile-content">
        <button className="tech-close" type="button" aria-label="Cerrar detalle" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        {mobileOpen && <TechnologyDetailPanel item={selected} />}
      </div>
    </dialog>
  </section>
}
