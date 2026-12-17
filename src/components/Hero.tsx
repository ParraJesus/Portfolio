import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { etapas, persona } from '../content'
import { useInView } from '../hooks'
import { Arrow } from './Arrow'
import { Field } from './Field'
import s from './Hero.module.css'

function horaPopayan() {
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
  const [hora, setHora] = useState(horaPopayan)
  useEffect(() => {
    const id = window.setInterval(() => setHora(horaPopayan()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const [l1, l2] = persona.lineas
  const heroRef = useRef<HTMLElement>(null)
  const playing = useInView(heroRef)

  return (
    <section id="inicio" ref={heroRef} className={s.hero} aria-label="Presentación">
      <Field />

      <div className={s.top}>
        <a href="#inicio" className={s.signature}>
          {l1}
          <br />
          {l2}
        </a>
        <p className={`mono ${s.clock}`}>
          Popayán, CO <span className={s.dot} aria-hidden="true" /> <time>{hora}</time>
        </p>
      </div>

      <div className={s.inner}>
        <h1 ref={nameRef} className={s.name} aria-label={persona.nombre}>
          <span className={s.line} aria-hidden="true"><Letters text={l1} from={0} /></span>
          <span className={`${s.line} ${s.tinted}`} aria-hidden="true"><Letters text={l2} from={l1.length} /></span>
        </h1>

        <div className={s.side}>
          <p className={s.role}>{persona.rol}</p>
          <p className={s.summary}>{persona.resumen}</p>
          <div className={s.actions}>
            <a href="#proyectos" className={s.primary}>
              Ver proyectos
              <Arrow dir="down" className={s.arrow} />
            </a>
            <a href="#contacto" className={s.secondary}>Contactarme</a>
          </div>
        </div>
      </div>

      <ol className={`mono ${s.steps}`} data-playing={playing} aria-label="Cómo llevo un proyecto, de principio a fin">
        {etapas.map((e, i) => (
          <li key={e} style={{ '--i': i } as CSSProperties}>{e}</li>
        ))}
      </ol>
    </section>
  )
}
