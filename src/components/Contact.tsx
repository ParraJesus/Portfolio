import { useState, type FormEvent } from 'react'
import { persona } from '../content'
import { Arrow } from './Arrow'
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
    <Section id="contacto" title="Hablemos" meta={persona.ciudad}>
      <a className={s.mail} href={`mailto:${persona.correo}`} data-reveal>
        <span className={s.mailText}>{persona.correo}</span>
        <Arrow className={s.mailArrow} />
      </a>

      <div className={s.grid}>
        <div className={s.direct} data-reveal>
          <button type="button" className={s.copy} onClick={copiar} aria-live="polite">
            <span className={s.copyDot} data-on={copiado} aria-hidden="true" />
            {copiado ? 'Correo copiado' : 'Copiar correo'}
          </button>
          <dl className={s.channels}>
            <div><dt className="mono">Teléfono</dt><dd><a href={persona.telefono.href}>{persona.telefono.visible}</a></dd></div>
            <div><dt className="mono">LinkedIn</dt><dd><a href={persona.linkedin} target="_blank" rel="noopener">gabriel-parra-dugarte</a></dd></div>
            <div><dt className="mono">GitHub</dt><dd><a href={persona.github} target="_blank" rel="noopener">ParraJesus</a></dd></div>
          </dl>
        </div>

        <form className={s.form} onSubmit={enviar} noValidate data-reveal>
          <label className={s.field}>
            <span className="mono">Nombre</span>
            <input name="nombre" type="text" autoComplete="name" required />
          </label>
          <label className={s.field}>
            <span className="mono">Correo</span>
            <input name="correo" type="email" autoComplete="email" required />
          </label>
          <label className={`${s.field} ${s.wide}`}>
            <span className="mono">Mensaje</span>
            <textarea name="mensaje" rows={4} required />
          </label>
          <div className={s.submitRow}>
            <p className={s.status} role="status">
              {estado === 'error' && 'Completa nombre, un correo válido y el mensaje.'}
              {estado === 'abriendo' && `Si no se abrió tu correo, escríbeme a ${persona.correo}.`}
            </p>
            <button type="submit" className={s.send}>
              {estado === 'abriendo' ? 'Abriendo tu correo…' : 'Enviar mensaje'}
              <Arrow className={s.sendArrow} />
            </button>
          </div>
        </form>
      </div>
    </Section>
  )
}
