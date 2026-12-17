import type { CSSProperties } from 'react'
import { useLang } from '../i18n'
import { Section } from './Section'
import s from './Projects.module.css'

export function Projects() {
  const { t } = useLang()
  const proyectos = t.proyectos
  return (
    <Section id="proyectos" title={proyectos.titulo} meta={proyectos.meta(proyectos.items.length)} intro={proyectos.nota}>
      <ul className={s.list}>
        {proyectos.items.map((p, i) => (
          <li key={i} data-reveal style={{ '--i': i % 4 } as CSSProperties}>
            <article className={s.item}>
              <p className={`mono ${s.context}`}>{p.contexto}</p>
              <h3 className={s.title}>{p.titulo}</h3>
              <p className={s.text}>{p.texto}</p>
              <p className={`mono ${s.stack}`}>{p.stack}</p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}
