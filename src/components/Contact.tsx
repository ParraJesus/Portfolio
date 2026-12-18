import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as RPointerEvent } from 'react'
import { persona } from '../content'
import { useLang } from '../i18n'
import { Arrow } from './Arrow'
import { Section } from './Section'
import s from './Contact.module.css'

type Estado = 'idle' | 'error' | 'enviando' | 'listo'

/** Ícono de dos hojas que se convierte en un check trazado al copiar. */
function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg className={s.copyIcon} data-done={done} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <g className={s.sheets}>
        <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
        <path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5a1.5 1.5 0 0 0 1.5 1.5h.5" />
      </g>
      <path className={s.tick} pathLength={1} d="M3.5 8.5l3 3 6-7" />
    </svg>
  )
}

export function Contact() {
  const { t } = useLang()
  const c = t.contacto
  const [estado, setEstado] = useState<Estado>('idle')
  const [copiado, setCopiado] = useState(false)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), [])
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (estado === 'enviando') return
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
    const asunto = c.asunto(nombre)
    const cuerpo = `${mensaje}\n\n${nombre}\n${correo}`
    // Un instante de "preparando" para que el cambio se lea, luego se abre el correo y se marca listo.
    setEstado('enviando')
    later(() => {
      window.location.href = `mailto:${persona.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
      setEstado('listo')
    }, 650)
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(persona.correo)
      setCopiado(true)
      later(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }

  // La flecha del correo grande sigue un poco al puntero, como atraída por él.
  const arrow = useRef<HTMLSpanElement>(null)
  const onMove = (e: RPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || !arrow.current) return
    const r = arrow.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    const k = Math.min(1, 260 / Math.max(1, Math.hypot(dx, dy)))
    arrow.current.style.setProperty('--mx', `${(dx * 0.18 * k).toFixed(1)}px`)
    arrow.current.style.setProperty('--my', `${(dy * 0.18 * k).toFixed(1)}px`)
  }
  const onLeave = () => {
    arrow.current?.style.setProperty('--mx', '0px')
    arrow.current?.style.setProperty('--my', '0px')
  }

  const arroba = persona.correo.indexOf('@')
  const partes = [
    { texto: persona.correo.slice(0, arroba), desde: 0 },
    { texto: persona.correo.slice(arroba), desde: arroba },
  ]

  const enviando = estado === 'enviando'
  const listo = estado === 'listo'

  return (
    <Section id="contacto" title={c.titulo} meta={t.ciudad} intro={c.intro}>
      <div className={s.stage}>
        <div className={s.pattern} aria-hidden="true" />

        <a
          className={s.mail}
          href={`mailto:${persona.correo}`}
          aria-label={persona.correo}
          data-reveal
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {/* El correo se revela letra por letra al entrar; al pasar el cursor, las letras hacen una ola. */}
          <span className={s.mailText} aria-hidden="true" translate="no">
            {/* Solo se parte antes de la arroba, nunca a media palabra. */}
            {partes.map(({ texto, desde }) => (
              <span key={desde} className={s.chunk}>
                {[...texto].map((ch, i) => (
                  <span key={i} className={s.ch} style={{ '--c': desde + i } as CSSProperties}>
                    <span>{ch}</span>
                  </span>
                ))}
              </span>
            ))}
          </span>
          <span ref={arrow} className={s.mailArrowWrap}>
            <Arrow className={s.mailArrow} />
          </span>
        </a>

        <div className={s.grid}>
          <div className={s.direct}>
            <button type="button" className={s.copy} data-on={copiado} onClick={copiar} data-reveal>
              <CopyIcon done={copiado} />
              <span className={s.roll} aria-live="polite">
                <span key={String(copiado)} className={s.rollText}>{copiado ? c.copiado : c.copiar}</span>
              </span>
            </button>
            <dl className={s.channels}>
              {[
                { dt: c.telefono, href: persona.telefono.href, text: persona.telefono.visible, ext: false },
                { dt: 'LinkedIn', href: persona.linkedin, text: 'gabriel-parra-dugarte', ext: true },
                { dt: 'GitHub', href: persona.github, text: 'ParraJesus', ext: true },
              ].map((x, i) => (
                <div key={x.dt} data-reveal style={{ '--i': i + 1 } as CSSProperties}>
                  <dt className="mono">{x.dt}</dt>
                  <dd>
                    <a className={s.channel} href={x.href} {...(x.ext ? { target: '_blank', rel: 'noopener' } : {})}>
                      <span translate="no">{x.text}</span>
                      <Arrow className={s.channelArrow} />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <form className={s.form} onSubmit={enviar} noValidate data-reveal style={{ '--i': 1 } as CSSProperties}>
            <label className={s.field}>
              <input name="nombre" type="text" autoComplete="name" required placeholder=" " />
              <span className={`mono ${s.label}`}>{c.nombre}</span>
            </label>
            <label className={s.field}>
              <input name="correo" type="email" autoComplete="email" required placeholder=" " />
              <span className={`mono ${s.label}`}>{c.correo}</span>
            </label>
            <label className={`${s.field} ${s.wide}`}>
              <textarea name="mensaje" rows={4} required placeholder=" " />
              <span className={`mono ${s.label}`}>{c.mensaje}</span>
            </label>
            <div className={s.submitRow}>
              <p className={s.status} role="status">
                {estado === 'error' && <span key="e" className={s.statusText}>{c.error}</span>}
                {listo && <span key="l" className={s.statusText}>{c.fallback(persona.correo)}</span>}
              </p>
              <button type="submit" className={s.send} data-state={estado} aria-busy={enviando}>
                <span className={s.sendIcon} aria-hidden="true">
                  {enviando ? (
                    <span className={s.spinner} />
                  ) : listo ? (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path className={s.sendTick} pathLength={1} d="M2.5 7.5l3 3 6-7" />
                    </svg>
                  ) : (
                    <Arrow className={s.sendArrow} />
                  )}
                </span>
                <span key={estado === 'error' ? 'idle' : estado} className={s.sendText}>
                  {enviando ? c.abriendo : listo ? c.listo : c.enviar}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  )
}
