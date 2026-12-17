import type { CSSProperties } from 'react'
import { habilidades } from '../content'
import { Section } from './Section'
import s from './Skills.module.css'

export function Skills() {
  const total = habilidades.reduce((n, g) => n + g.items.length, 0)
  return (
    <Section id="habilidades" title="Habilidades y herramientas" meta={`${total} herramientas`}>
      <ul className={s.grid}>
        {habilidades.map((g, i) => (
          <li key={g.area} className={s.cell} data-reveal style={{ '--i': i } as CSSProperties}>
            <h3 className={s.area}>{g.area}</h3>
            <ul className={s.tags} aria-label={`Herramientas de ${g.area}`}>
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
