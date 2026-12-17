import type { CSSProperties } from 'react'
import { useLang } from '../i18n'
import { Section } from './Section'
import s from './Skills.module.css'

export function Skills() {
  const { t } = useLang()
  const habilidades = t.habilidades.grupos
  const total = habilidades.reduce((n, g) => n + g.items.length, 0)
  return (
    <Section id="habilidades" title={t.habilidades.titulo} meta={t.habilidades.meta(total)} intro={t.habilidades.intro}>
      <ul className={s.grid}>
        {habilidades.map((g, i) => (
          <li key={i} className={s.cell} data-reveal style={{ '--i': i } as CSSProperties}>
            <h3 className={s.area}>{g.area}</h3>
            <ul className={s.tags} aria-label={t.habilidades.grupoLabel(g.area)}>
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
