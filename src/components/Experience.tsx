import type { CSSProperties } from 'react'
import { experiencia } from '../content'
import { Section } from './Section'
import s from './Experience.module.css'

export function Experience() {
  return (
    <Section id="experiencia" tone="yellow" title="Experiencia" layout="split">
      <ol className={s.timeline}>
        <span className={s.rail} aria-hidden="true" />
        {experiencia.items.map((x, i) => (
          <li key={x.cargo + x.fechas} className={s.item} data-tone={x.tono} data-reveal style={{ '--i': i } as CSSProperties}>
            <span className={s.node} aria-hidden="true" />
            <p className={s.dates}>{x.fechas}</p>
            <h3 className={s.role}>{x.cargo}</h3>
            <p className={s.place}>{x.lugar}</p>
            <ul className={s.points}>
              {x.logros.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className={s.education} data-reveal>{experiencia.formacion}</p>
    </Section>
  )
}
