import type { CSSProperties } from 'react'
import { proyectos } from '../content'
import { Section } from './Section'
import s from './Projects.module.css'

export function Projects() {
  return (
    <Section id="proyectos" tone="purple" title="Proyectos" intro={proyectos.nota} pattern>
      <ul className={s.list}>
        {proyectos.items.map((p, i) => (
          <li key={p.titulo} data-tone={p.tono} data-reveal style={{ '--i': i % 4 } as CSSProperties}>
            <article className={s.item}>
              <div className={s.lead}>
                <p className={s.context}>{p.contexto}</p>
                <h3 className={s.title}>{p.titulo}</h3>
              </div>
              <div className={s.detail}>
                <p className={s.text}>{p.texto}</p>
                <p className={s.stack}>{p.stack}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}
