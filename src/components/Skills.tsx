import type { CSSProperties } from 'react'
import { habilidades } from '../content'
import { Section } from './Section'
import s from './Skills.module.css'

export function Skills() {
  return (
    <Section id="habilidades" tone="red" title="Habilidades y herramientas" layout="split">
      <ul className={s.list}>
        {habilidades.map((g, i) => (
          <li key={g.area} className={s.item} data-tone={g.tono} data-reveal style={{ '--i': i } as CSSProperties}>
            <h3 className={s.area}>{g.area}</h3>
            <ul className={s.tags} aria-label={`Herramientas de ${g.area}`}>
              {g.items.map((t) => (
                <li key={t} className={t.length > 28 ? s.long : undefined}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
