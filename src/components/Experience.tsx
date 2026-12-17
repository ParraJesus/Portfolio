import type { CSSProperties } from 'react'
import { useLang } from '../i18n'
import { Section } from './Section'
import s from './Experience.module.css'

export function Experience() {
  const { t } = useLang()
  const experiencia = t.experiencia
  return (
    <Section id="experiencia" title={experiencia.titulo} meta={experiencia.meta} intro={experiencia.formacion} layout="split">
      <ol className={s.list}>
        {experiencia.items.map((x, i) => (
          <li key={i} className={s.item} data-reveal style={{ '--i': i } as CSSProperties}>
            <p className={`mono ${s.dates}`}>{x.fechas}</p>
            <div className={s.body}>
              <h3 className={s.role}>{x.cargo}</h3>
              <p className={s.place}>{x.lugar}</p>
              <ul className={s.points}>
                {x.logros.map((l, j) => (
                  <li key={j}>{l}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
