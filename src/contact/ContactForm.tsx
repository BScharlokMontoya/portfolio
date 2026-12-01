import { useRef, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { contactLinks } from './channels'

const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() ?? ''
const configured = /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint)
const reasons = ['Oportunidad laboral', 'Proyecto de desarrollo de software', 'Colaboración profesional', 'Propuesta de negocio', 'Consulta general', 'Otro']

export function ContactForm() {
  const sending = useRef(false)
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!configured || sending.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    for (const field of ['name', 'email', 'message']) {
      data.set(field, String(data.get(field) ?? '').trim())
    }
    if (!data.get('name') || !data.get('message') || !reasons.includes(String(data.get('subject')))) {
      setState('error')
      setFeedback('Completa tu nombre, el motivo y el mensaje antes de enviar.')
      return
    }
    sending.current = true
    setState('sending')
    setFeedback('')
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { Accept: 'application/json' }, body: data,
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json().catch(() => null)
      if (response.ok && result?.ok === true) {
        form.reset()
        setState('success')
        setFeedback('Tu mensaje fue recibido. Gracias por escribir.')
      } else {
        setState('error')
        const details = Array.isArray(result?.errors)
          ? result.errors.flatMap((error: { message?: unknown } | null) => typeof error?.message === 'string' ? [error.message] : []).join(' ')
          : ''
        setFeedback(response.status === 429 ? 'Espera un momento antes de volver a enviar.' : details || 'El servicio no confirmó el envío. Revisa tus datos o vuelve a intentarlo.')
      }
    } catch {
      setState('error')
      setFeedback('No se pudo confirmar el envío. Revisa tu conexión o usa los canales de contacto directo.')
    } finally {
      sending.current = false
    }
  }

  return <form className="contact-form" aria-label="Formulario de contacto" onSubmit={submit}>
    <fieldset disabled={state === 'sending'}>
      <div className="contact-fields">
        <label>Nombre<input name="name" autoComplete="name" placeholder="Tu nombre" required maxLength={100} /></label>
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" placeholder="Tu correo electrónico" required maxLength={254} /></label>
      </div>
      <label>Motivo del contacto<select name="subject" defaultValue="" required>
        <option value="" disabled>Selecciona una opción</option>
        {reasons.map(reason => <option key={reason}>{reason}</option>)}
      </select></label>
      <label>Mensaje<textarea name="message" placeholder="Cuéntame qué tienes en mente..." required maxLength={3000} rows={4} /></label>
      <input hidden name="_gotcha" tabIndex={-1} autoComplete="off" />
      <button className="contact-submit" type="submit" disabled={!configured} aria-describedby={!configured ? 'contact-setup' : undefined}>
        <Send aria-hidden="true" />{state === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </fieldset>
    {!configured && <p id="contact-setup">El formulario aún no está configurado. Puedes escribirme por <a href={contactLinks.email}>correo</a> o <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>}
    <div role="status">{state === 'sending' ? 'Enviando tu mensaje…' : state === 'success' ? feedback : null}</div>
    {state === 'error' && <p role="alert">{feedback}</p>}
    <p className="contact-availability">Abierto a nuevas oportunidades profesionales.</p>
  </form>
}
