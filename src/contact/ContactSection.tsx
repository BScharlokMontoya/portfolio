import { useEffect, useRef, useState } from 'react'
import { CodeXml, ExternalLink, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Waves } from '../Visuals'
import { contactLinks } from './channels'
import { ContactForm } from './ContactForm'
import './contact.css'

const channels = [
  { id: 'email', name: 'Correo electrónico', detail: contactLinks.email.slice(7), icon: <Mail />, href: contactLinks.email },
  { id: 'linkedin', name: 'LinkedIn', detail: 'Conectemos profesionalmente', icon: <strong>in</strong>, href: contactLinks.linkedin },
  { id: 'github', name: 'GitHub', detail: 'BScharlokMontoya', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1.01 1.71 2.64 1.22 3.28.93.1-.72.39-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.55 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08.1a10.74 10.74 0 0 1 5.61 0c2.13-1.44 3.08-1.14 3.08-1.14.61 1.55.23 2.7.11 2.98.72.8 1.16 1.8 1.16 3.03 0 4.31-2.63 5.26-5.14 5.54.4.35.76 1.04.76 2.08v3.32c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>, href: contactLinks.github },
  { id: 'whatsapp', name: 'WhatsApp', detail: '+57 304 668 0511', icon: <MessageCircle />, href: contactLinks.whatsapp },
  { id: 'location', name: 'Ubicación', detail: 'Medellín, Colombia', icon: <MapPin /> },
]

function linkTarget(href: string) {
  return href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

export function ContactSocialLinks() {
  return <div className="contact-socials">
    {[channels[1], channels[2], channels[3], channels[0]].map(({ id, name, icon, href }) =>
      href && <a key={id} href={href} aria-label={id === 'linkedin' ? 'in, LinkedIn' : name} {...linkTarget(href)}><span aria-hidden="true">{icon}</span></a>)}
  </div>
}

export function ContactSection() {
  const [active, setActive] = useState<string | null>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const keyboard = useRef(true)
  const restoringFocus = useRef(false)
  const list = useRef<HTMLUListElement>(null)
  function cancelClose() { window.clearTimeout(closeTimer.current) }
  function open(id: string) {
    cancelClose()
    setActive(id)
  }
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return <section id="contacto" className="contact-section" aria-labelledby="contact-heading">
    <Waves />
    <header className="contact-heading">
      <h2 id="contact-heading" tabIndex={-1}>Hablemos y construyamos algo <em>increíble</em></h2>
      <p>Estoy abierto a nuevas oportunidades profesionales, colaboraciones y proyectos de software.</p>
      <div className="contact-divider" aria-hidden="true"><CodeXml /></div>
    </header>
    <div className="contact-layout" data-expanded={active !== null}>
      <ul ref={list} className="contact-channels" aria-label="Canales de contacto"
        onPointerDown={() => { keyboard.current = false }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            keyboard.current = true
            cancelClose()
            setActive(null)
          }
        }}
        onKeyDown={event => {
          keyboard.current = true
          if (event.key !== 'Escape' || !active) return
          cancelClose()
          restoringFocus.current = true
          list.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus()
          restoringFocus.current = false
          setActive(null)
          event.stopPropagation()
        }}>
        {channels.map(({ id, name, detail, icon, href }) => {
          const expanded = active === id
          return <li key={id} onPointerEnter={event => { if (event.pointerType === 'mouse') open(id) }}
            onPointerLeave={event => {
              if (event.pointerType !== 'mouse' || event.currentTarget.querySelector(':focus-visible')) return
              cancelClose()
              closeTimer.current = window.setTimeout(() => setActive(current => current === id ? null : current), 150)
            }}>
            <button type="button" className="contact-bubble" aria-label={id === 'linkedin' ? 'in, LinkedIn' : name} aria-controls={'channel-' + id}
              aria-expanded={expanded} onFocus={event => {
                if (!restoringFocus.current && (keyboard.current || event.currentTarget.matches(':focus-visible'))) open(id)
              }}
              onClick={event => {
                cancelClose()
                setActive(current => event.detail === 0 ? id : current === id && event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType !== 'mouse' ? null : id)
              }}>
              <span aria-hidden="true">{icon}</span>
            </button>
            <div className="contact-detail" id={'channel-' + id} aria-hidden={!expanded} inert={!expanded}>
              <svg className="contact-neck" viewBox="0 0 28 60" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 17 C15 17 10 1 27 1 H28 V59 H27 C10 59 15 43 0 43 Z" fill="#10364c" />
                <path d="M0 17 C15 17 10 1 27 1 H28 M0 43 C15 43 10 59 27 59 H28" fill="none" stroke="#42e3ff" vectorEffect="non-scaling-stroke" />
              </svg>
              {href ? <a href={href} {...linkTarget(href)}><strong>{name}</strong><span>{detail}</span><ExternalLink aria-hidden="true" /></a>
                : <p><strong>{name}</strong><span>{detail}</span></p>}
            </div>
          </li>
        })}
      </ul>
      <ContactForm />
    </div>
  </section>
}
