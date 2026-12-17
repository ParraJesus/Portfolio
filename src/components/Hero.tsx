import { useRef, type CSSProperties, type RefObject } from 'react'
import { etapas, persona } from '../content'
import { useInView } from '../hooks'
import foto480avif from '../assets/foto-480.avif'
import foto697avif from '../assets/foto-697.avif'
import foto480webp from '../assets/foto-480.webp'
import foto697webp from '../assets/foto-697.webp'
import s from './Hero.module.css'

export function Hero({ nameRef }: { nameRef: RefObject<HTMLHeadingElement | null> }) {
  const heroRef = useRef<HTMLElement>(null)
  const playing = useInView(heroRef)

  return (
    <section id="inicio" ref={heroRef} className={s.hero} data-tone="blue" aria-label="Presentación">
      <div className={s.inner}>
        <div className={s.copy}>
          <h1 ref={nameRef} className={s.name} aria-label={persona.nombre}>
            {persona.lineas.map((linea, i) => (
              <span key={linea} className={s.line} aria-hidden="true">
                <span className={`carved ${s.lineInner}`} style={{ '--i': i } as CSSProperties}>
                  {linea}
                </span>
              </span>
            ))}
          </h1>
          <p className={s.role}>{persona.rol}</p>
          <p className={s.summary}>{persona.resumen}</p>
          <div className={s.actions}>
            <a href="#proyectos" className={s.btn} data-tone="blue">Ver proyectos</a>
            <a href="#contacto" className={s.btn} data-tone="orange">Contactarme</a>
          </div>
        </div>

        <div className={s.portrait}>
          <div className={s.arch} aria-hidden="true" />
          <span className={s.sun} aria-hidden="true" />
          <picture>
            <source type="image/avif" srcSet={`${foto480avif} 480w, ${foto697avif} 697w`} sizes="(min-width: 1000px) 440px, 80vw" />
            <img
              className={s.photo}
              src={foto697webp}
              srcSet={`${foto480webp} 480w, ${foto697webp} 697w`}
              sizes="(min-width: 1000px) 440px, 80vw"
              width={697}
              height={708}
              alt={`Retrato de ${persona.nombre}`}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        <ol className={s.pipeline} data-playing={playing} aria-label="Cómo llevo un proyecto, de principio a fin">
          <span className={s.track} aria-hidden="true">
            <span className={s.trackFill} />
            <span className={s.pulse} />
          </span>
          {etapas.map((e, i) => (
            <li key={e.nombre} className={s.stage} data-tone={e.tono} style={{ '--i': i } as CSSProperties}>
              <span className={s.node} aria-hidden="true" />
              <span className={s.label}>{e.nombre}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
