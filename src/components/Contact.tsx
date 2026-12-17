import { useState, type FormEvent } from 'react'
import { persona } from '../content'
import { Section } from './Section'
import s from './Contact.module.css'

type Estado = 'idle' | 'abriendo' | 'error'

export function Contact() {
  const [estado, setEstado] = useState<Estado>('idle')
  const [copiado, setCopiado] = useState(false)

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      setEstado('error')
      form.reportValidity()
      return
    }
    const datos = new FormData(form)
    const nombre = String(datos.get('nombre') ?? '').trim()
    const correo = String(datos.get('correo') ?? '').trim()
    const mensaje = String(datos.get('mensaje') ?? '').trim()
    const asunto = `Contacto desde el portafolio: ${nombre}`
    const cuerpo = `${mensaje}\n\n${nombre}\n${correo}`
    setEstado('abriendo')
    window.location.href = `mailto:${persona.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(persona.correo)
      setCopiado(true)
      window.setTimeout(() => setCopiado(false), 1800)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <Section id="contacto" tone="blue" title="Hablemos" pattern>
      <div className={s.grid}>
        <div className={s.direct}>
          <a className={s.mail} href={`mailto:${persona.correo}`}>{persona.correo}</a>
          <button type="button" className={s.copy} onClick={copiar} aria-live="polite">
            {copiado ? 'Correo copiado' : 'Copiar correo'}
          </button>
          <p className={s.social}>
            <a href={persona.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <span aria-hidden="true"> · </span>
            <a href={persona.github} target="_blank" rel="noopener">GitHub</a>
          </p>
        </div>

        <form className={s.form} onSubmit={enviar} noValidate>
          <label className={s.field}>
            Nombre
            <input name="nombre" type="text" autoComplete="name" required />
          </label>
          <label className={s.field}>
            Correo
            <input name="correo" type="email" autoComplete="email" required />
          </label>
          <label className={s.field}>
            Mensaje
            <textarea name="mensaje" rows={5} required />
          </label>
          <button type="submit" className={s.send}>
            {estado === 'abriendo' ? 'Abriendo tu correo…' : 'Enviar mensaje'}
          </button>
          <p className={s.status} role="status">
            {estado === 'error' && 'Completa nombre, un correo válido y el mensaje.'}
            {estado === 'abriendo' && `Si no se abrió tu programa de correo, escríbeme a ${persona.correo}.`}
          </p>
        </form>
      </div>
    </Section>
  )
}
