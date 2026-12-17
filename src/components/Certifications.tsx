import type { CSSProperties } from 'react'
import { certificaciones } from '../content'
import { Section } from './Section'
import s from './Certifications.module.css'

export function Certifications() {
  const { destacada, items, idioma } = certificaciones
  return (
    <Section id="certificaciones" title="Certificaciones" meta={`${items.length + 1} certificados`}>
      <article className={s.featured} data-reveal>
        <p className={`mono ${s.tag}`}>La más reciente · automatización</p>
        <h3 className={s.featuredName}>{destacada.nombre}</h3>
        <p className={s.featuredMeta}>
          <span>{destacada.emisor}</span>
          <span className="mono">{destacada.fecha}</span>
          <span className="mono">{destacada.vigencia}</span>
        </p>
      </article>

      <ul className={s.list}>
        {items.map((c, i) => (
          <li key={c.nombre} className={s.item} data-reveal style={{ '--i': i % 4 } as CSSProperties}>
            <span className={s.name}>{c.nombre}</span>
            <span className={s.issuer}>{c.emisor}</span>
            <span className={`mono ${s.date}`}>{c.fecha}</span>
          </li>
        ))}
      </ul>
      <p className={`mono ${s.lang}`}>{idioma}</p>
    </Section>
  )
}
