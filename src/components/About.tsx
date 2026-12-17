import type { CSSProperties } from 'react'
import type { Tone } from '../content'
import { Section } from './Section'
import s from './About.module.css'

// El párrafo de "Sobre mí" con cada etapa del flujo del hero subrayada en su color.
const tramos: (string | { t: string; tono: Tone })[] = [
  'Ingeniero de sistemas de la Universidad del Cauca, trabajando en el sector financiero desde 2025. Me reúno con usuarios y clientes para ',
  { t: 'entender qué necesitan', tono: 'yellow' },
  ', convierto eso en propuestas técnicas y ',
  { t: 'diseño servicios e integraciones', tono: 'purple' },
  ' seguras y confiables. ',
  { t: 'Construyo', tono: 'blue' },
  ', ',
  { t: 'pruebo', tono: 'orange' },
  ' y ',
  { t: 'despliego', tono: 'red' },
  ' esas soluciones, automatizo los despliegues y ',
  { t: 'vigilo que funcionen en producción', tono: 'green' },
  '. Hoy coordino un equipo de desarrollo sin dejar de programar.',
]

export function About() {
  let n = 0
  return (
    <Section id="sobre" tone="orange" title="Sobre mí" layout="split">
      <p className={s.text} data-reveal>
        {tramos.map((x, i) =>
          typeof x === 'string' ? (
            x
          ) : (
            <mark key={i} className={s.mark} data-tone={x.tono} style={{ '--n': n++ } as CSSProperties}>
              {x.t}
            </mark>
          ),
        )}
      </p>
    </Section>
  )
}
