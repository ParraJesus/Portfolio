import type { CSSProperties } from 'react'
import { useLang } from '../i18n'
import { Arrow } from './Arrow'
import { Section } from './Section'
import s from './Production.module.css'

export function Production() {
  const { t } = useLang()
  const produccion = t.produccion
  const enLinea = produccion.items.filter((x) => x.url).length
  return (
    <Section id="produccion" title={produccion.titulo} meta={produccion.meta(enLinea)} intro={produccion.intro} layout="split">
      <ul className={s.list}>
        {produccion.items.map((x, i) => {
          const body = (
            <>
              <span className={s.name}>{x.nombre}</span>
              <span className={s.detail}>{x.detalle}</span>
              <span className={`mono ${s.dest}`}>
                {x.destino}
                {x.url && <Arrow className={s.arrow} />}
              </span>
            </>
          )
          return (
            <li key={x.nombre} className={s.item} data-reveal style={{ '--i': i } as CSSProperties}>
              {x.url ? (
                <a className={s.row} href={x.url} target="_blank" rel="noopener">
                  {body}
                  <span className="sr-only"> {t.ui.newTab}</span>
                </a>
              ) : (
                <div className={s.row}>{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
