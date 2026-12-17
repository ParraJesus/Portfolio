import type { CSSProperties } from 'react'
import { useLang } from '../i18n'
import { Seal } from './Seal'
import { Section } from './Section'
import s from './Certifications.module.css'

/** Certificados agrupados por área en un mosaico; cada tarjeta lleva su cuenta. */
export function Certifications() {
  const { t } = useLang()
  const { grupos, idioma, titulo, meta } = t.certificaciones
  const total = grupos.reduce((n, g) => n + g.items.length, 0)

  return (
    <Section id="certificaciones" title={titulo} meta={meta(total)}>
      <ul className={s.grid}>
        {grupos.map((g, i) => (
          <li
            key={i}
            className={`${s.card} seal-host`}
            data-size={g.items.length}
            data-reveal
            style={{ '--i': i % 3 } as CSSProperties}
          >
            <div className={s.head}>
              <h3 className={s.area}>{g.area}</h3>
              <Seal id={`seal-${i}`} label={g.area} sub={t.certificaciones.unidad(g.items.length)} icon={g.icono} />
            </div>
            <ul className={s.items}>
              {g.items.map((c, j) => (
                <li key={j} className={s.item}>
                  <span className={s.name}>{c.nombre}</span>
                  <span className={`mono ${s.meta}`}>{c.emisor} · {c.anio}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li className={`${s.card} ${s.lang}`} data-reveal style={{ '--i': 2 } as CSSProperties}>
          <span className={s.langBig} aria-hidden="true">C1</span>
          <span className={`mono ${s.meta}`}>{idioma}</span>
        </li>
      </ul>
    </Section>
  )
}
