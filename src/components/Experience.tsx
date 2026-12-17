import type { CSSProperties } from 'react'
import { experiencia } from '../content'
import { Section } from './Section'
import s from './Experience.module.css'

export function Experience() {
  return (
    <Section id="experiencia" title="Experiencia" meta="2025 — hoy" intro={experiencia.formacion} layout="split">
      <ol className={s.list}>
        {experiencia.items.map((x, i) => (
          <li key={x.cargo + x.fechas} className={s.item} data-reveal style={{ '--i': i } as CSSProperties}>
            <p className={`mono ${s.dates}`}>{x.fechas}</p>
            <div className={s.body}>
              <h3 className={s.role}>{x.cargo}</h3>
              <p className={s.place}>{x.lugar}</p>
              <ul className={s.points}>
                {x.logros.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
