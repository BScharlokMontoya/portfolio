import { publicIdentity, publicName } from '../identity'
import { Waves } from '../Visuals'
import { ContactSocialLinks } from './ContactSection'

const links = [
  ['inicio', 'Inicio'], ['proyectos', 'Proyectos'], ['tecnologias', 'Tecnologías'],
  ['experiencia', 'Experiencia'], ['formacion', 'Formación'], ['sobre-mi', 'Sobre mí'],
  ['contacto', 'Contacto'],
]

export function Footer({ onContactClick }: { onContactClick: () => void }) {
  return <footer className="portfolio-footer">
    <Waves />
    <div className="footer-brand">
      <img src={import.meta.env.BASE_URL + 'images/bs.svg'} alt="" width="110" height="58" />
      <strong>{publicIdentity.firstName} <em>{publicIdentity.lastName}</em></strong>
      <small>Software Developer</small>
    </div>
    <p>Curiosidad, creatividad y aprendizaje continuo.</p>
    <nav aria-label="Navegación del pie de página">
      {links.map(([id, label]) => <a href={'#' + id} key={id} onClick={id === 'contacto' ? onContactClick : undefined}>{label}</a>)}
    </nav>
    <ContactSocialLinks />
    <blockquote className="footer-quote">«Yo, el creador de mi propio destino»</blockquote>
    <p>© {new Date().getFullYear()} {publicName}. Diseñado y desarrollado por mí · Colombia.</p>
  </footer>
}
