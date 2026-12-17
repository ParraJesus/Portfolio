import type { ReactNode } from 'react'
import type { Tone } from '../content'
import s from './Section.module.css'

type Props = {
  id: string
  tone: Tone
  title: string
  intro?: string
  pattern?: boolean
  layout?: 'stack' | 'split'
  children: ReactNode
}

/** Sección con título tallado y, si se pide, el patrón de líneas en el color del título. */
export function Section({ id, tone, title, intro, pattern = false, layout = 'stack', children }: Props) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={`${s.section} ${pattern ? s.pattern : ''}`}
      aria-labelledby={`${id}-titulo`}
    >
      <div className={`${s.inner} ${layout === 'split' ? s.split : ''}`}>
        <header className={s.head}>
          <h2 id={`${id}-titulo`} className={`carved ${s.title}`}>{title}</h2>
          {intro && <p className={s.intro}>{intro}</p>}
        </header>
        <div className={s.body}>{children}</div>
      </div>
    </section>
  )
}
