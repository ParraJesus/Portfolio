import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { persona } from '../content'
import { useInView } from '../hooks'
import { useLang } from '../i18n'
import { Arrow } from './Arrow'
import { Field } from './Field'
import s from './Hero.module.css'

function horaBogota() {
  return new Intl.DateTimeFormat('es-CO', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Bogota' }).format(new Date())
}

/** Divide una línea en letras para la entrada escalonada; el lector de pantalla lee el h1 entero. */
function Letters({ text, from }: { text: string; from: number }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span key={i} className={s.char} style={{ '--c': from + i } as CSSProperties}>
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </>
  )
}

export function Hero({ nameRef }: { nameRef: RefObject<HTMLHeadingElement | null> }) {
  const { t } = useLang()
  const [hora, setHora] = useState(horaBogota)
  useEffect(() => {
    const id = window.setInterval(() => setHora(horaBogota()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const [l1, l2] = persona.lineas
  const heroRef = useRef<HTMLElement>(null)
  const playing = useInView(heroRef)

  return (
    <section id="inicio" ref={heroRef} className={s.hero} aria-label={t.heroLabel}>
      <Field />

      <div className={s.top}>
        <p className={`mono ${s.clock}`} translate="no">
          <span>{t.reloj}</span> <span className={s.dot} aria-hidden="true" /> <time>{hora}</time>
        </p>
      </div>

      <div className={s.inner}>
        {/* Un nombre propio no se traduce; además va partido en letras. */}
        <h1 ref={nameRef} className={s.name} aria-label={persona.nombre} translate="no">
          <span className={s.line} aria-hidden="true"><Letters text={l1} from={0} /></span>
          <span className={`${s.line} ${s.tinted}`} aria-hidden="true"><Letters text={l2} from={l1.length} /></span>
        </h1>

        <div className={s.side}>
          <p className={s.role}>{t.rol}</p>
          <p className={s.summary}>{t.resumen}</p>
          <div className={s.actions}>
            <a href="#proyectos" className={s.primary}>
              <span>{t.verResultados}</span>
              <Arrow dir="down" className={s.arrow} />
            </a>
            <a href="#contacto" className={s.secondary}>{t.ui.cta}</a>
          </div>
        </div>
      </div>

      <ol className={`mono ${s.steps}`} data-playing={playing} aria-label={t.etapasLabel}>
        {t.etapas.map((e, i) => (
          <li key={i} style={{ '--i': i } as CSSProperties}>{e}</li>
        ))}
      </ol>
    </section>
  )
}
