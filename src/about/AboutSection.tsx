import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Check, Compass, Flame, Heart, Layers3, Palette, Quote, UserRound, type LucideIcon } from 'lucide-react'
import { Waves } from '../Visuals'
import { publicName } from '../identity'
import { favoriteColors, interests, traits } from './data'
import './about.css'

const asset = (file: string) => import.meta.env.BASE_URL + 'about/' + file

function AboutPanelHeading({ icon: Icon, title, description }: { icon: LucideIcon; title: ReactNode; description: string }) {
  return <header className="about-panel-heading"><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></header>
}

function AboutIntroduction() {
  return <article className="about-panel about-introduction">
    <div className="about-desk"><img src={asset('escritorio.webp')} alt="" width="700" height="875" loading="lazy" decoding="async" /></div>
    <div className="about-intro-copy">
      <h3>Hola, soy <em>{publicName}</em></h3>
      <p>Soy una persona <strong>curiosa por naturaleza</strong>. Me gusta aprender sobre múltiples áreas, analizar situaciones, resolver problemas y explorar nuevas ideas.</p>
      <p>Disfruto mucho del mundo de la <strong>tecnología</strong>, los <strong>negocios</strong>, el <strong>trading</strong>, el <strong>anime</strong> y todo aquello que me permita crecer y ver las cosas desde <strong>nuevas perspectivas</strong>.</p>
      <p>Valoro profundamente a mi <strong>familia</strong>, que siempre ha sido un pilar importante en mi vida. Sobre todo, me gusta mantenerme en <strong>constante aprendizaje</strong>, porque creo que siempre hay algo nuevo por descubrir.</p>
    </div>
  </article>
}

function PersonalPhilosophy() {
  return <figure className="about-panel about-philosophy">
    <div className="about-quote-wave"><Waves /></div>
    <blockquote><p><Quote className="about-quote-open" aria-hidden="true" />Yo, el creador de <em>mi propio destino<Quote className="about-quote-close" aria-hidden="true" /></em></p></blockquote>
    <figcaption>Filosofía personal</figcaption>
  </figure>
}

function InterestArtwork({ item }: { item: typeof interests[number] }) {
  if (item.id === 'anime') return <img src={asset('anime.webp')} alt="" width="160" height="160" loading="lazy" decoding="async" />
  if (item.id === 'trading') return <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M8 57V11M20 57V11M32 57V11M44 57V11M56 57V11M5 17h54M5 29h54M5 41h54M5 53h54" stroke="#1b6583" opacity=".42" />
    <g className="about-candle about-candle--green"><path d="M12 27v24M49 8v28" stroke="currentColor" strokeWidth="1.7" /><path d="M8 33h8v15H8zm37-18h8v15h-8z" fill="currentColor" /></g>
    <g className="about-candle about-candle--red"><path d="M25 13v36M37 24v28" stroke="currentColor" strokeWidth="1.7" /><path d="M21 20h8v15h-8zm12 12h8v13h-8z" fill="currentColor" /></g>
  </svg>
  const Icon = item.icon
  return <>{Icon && <Icon aria-hidden="true" />}{item.id === 'familia' && <Heart className="about-family-heart" aria-hidden="true" />}</>
}

function PersonalInterests() {
  return <section className="about-panel about-interests">
    <AboutPanelHeading icon={Flame} title={<>Mis <em>intereses</em></>} description="Temas que me motivan, me inspiran y siempre quiero explorar más." />
    <ul className="about-interest-grid">{interests.map(item => <li key={item.id} className={'about-interest about-interest--' + item.id}>
      <div className="about-interest-art"><InterestArtwork item={item} /></div><div><h4>{item.name}</h4><p>{item.description}</p></div>
    </li>)}</ul>
  </section>
}

function PersonalTraits() {
  const [selected, setSelected] = useState<typeof traits[number] | null>(null)
  return <section className="about-panel about-traits">
    <AboutPanelHeading icon={Layers3} title={<>¿Cómo <em>soy?</em></>} description="Algunas características que me definen." />
    <div className="about-trait-grid">{traits.map(trait => <button type="button" key={trait.name} aria-expanded={selected === trait}
      aria-controls="about-trait-description" onClick={() => setSelected(selected === trait ? null : trait)}>
      <trait.icon aria-hidden="true" />{trait.name}
    </button>)}</div>
    <p id="about-trait-description" role="status" hidden={!selected}>{selected && <><strong>{selected.name}. </strong>{selected.description}</>}</p>
  </section>
}

function FavoriteColors() {
  const [selected, setSelected] = useState(favoriteColors[0])
  return <section className="about-panel about-colors" style={{ '--panel-color': selected.glow } as CSSProperties}>
    <AboutPanelHeading icon={Palette} title={<>Mis colores <em>favoritos</em></>} description="Una paleta que me representa." />
    <div className="about-color-grid" role="group" aria-label="Colores favoritos">{favoriteColors.map(color => <button type="button" key={color.name}
      aria-pressed={selected === color} onClick={() => setSelected(color)}
      style={{ '--sphere-base': color.base, '--sphere-highlight': color.highlight, '--sphere-glow': color.glow } as CSSProperties}>
      <span className="about-sphere" aria-hidden="true" />
      <span className="about-color-name">{color.name}{selected === color && <Check aria-hidden="true" />}</span>
    </button>)}</div>
  </section>
}

function PersonalDirection() {
  return <section className="about-panel about-direction">
    <div className="about-direction-art"><img src={asset('rumbo.webp')} alt="" width="1200" height="400" loading="lazy" decoding="async" /></div>
    <header><Compass aria-hidden="true" /><h3>Mi <em>rumbo</em></h3></header>
    <p>Me gusta <strong>entender diferentes áreas</strong>, <strong>crecer constantemente</strong> y <strong>crear mi propio camino</strong>, combinando lo que me apasiona, lo que aprendo y las ideas que quiero llevar a la realidad.</p>
  </section>
}

export function AboutSection() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!section.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('about-revealed')
      observer.unobserve(entry.target)
    }), { threshold: .15 })
    section.current.querySelectorAll('.about-panel').forEach(panel => observer.observe(panel))
    return () => observer.disconnect()
  }, [])

  return <section className="about-section" id="sobre-mi" aria-labelledby="about-heading" ref={section}>
    <div className="about-wave"><Waves /></div>
    <div className="about-shell">
      <header className="about-heading">
        <span><UserRound aria-hidden="true" /></span>
        <div><h2 id="about-heading" tabIndex={-1}>Conóceme <em>un poco más</em></h2><p>La persona detrás de cada <em>proyecto</em>.</p></div>
      </header>
      <div className="about-top"><AboutIntroduction /><div className="about-side"><PersonalPhilosophy /><PersonalInterests /></div></div>
      <div className="about-middle"><PersonalTraits /><FavoriteColors /></div>
      <PersonalDirection />
    </div>
  </section>
}
