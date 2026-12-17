import type { ReactNode } from 'react'
import s from './Section.module.css'

type Props = {
  id: string
  title: string
  meta?: string
  intro?: string
  layout?: 'stack' | 'split'
  children: ReactNode
}

/** Sección con una regla que se traza, el título a la izquierda y un dato breve a la derecha. */
export function Section({ id, title, meta, intro, layout = 'stack', children }: Props) {
  return (
    <section id={id} className={s.section} aria-labelledby={`${id}-titulo`}>
      <div className={s.inner}>
        <header className={s.head} data-reveal>
          <h2 id={`${id}-titulo`} className={s.title}>{title}</h2>
          {meta && <p className={`mono ${s.meta}`}>{meta}</p>}
        </header>
        <div className={`${s.body} ${layout === 'split' ? s.split : ''}`}>
          {intro && <p className={s.intro} data-reveal>{intro}</p>}
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </section>
  )
}
