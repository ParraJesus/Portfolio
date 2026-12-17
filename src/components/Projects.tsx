import type { CSSProperties } from 'react'
import { proyectos } from '../content'
import { Section } from './Section'
import s from './Projects.module.css'

export function Projects() {
  return (
    <Section id="proyectos" title="Proyectos" meta={`${proyectos.items.length} proyectos`} intro={proyectos.nota}>
      <ul className={s.list}>
        {proyectos.items.map((p, i) => (
          <li key={p.titulo} data-reveal style={{ '--i': i % 4 } as CSSProperties}>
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
