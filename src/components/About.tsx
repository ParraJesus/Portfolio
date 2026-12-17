import { useEffect, useRef, type CSSProperties } from 'react'
import { Section } from './Section'
import s from './About.module.css'

// Texto de "Sobre mí". Los tramos marcados son las etapas del flujo del hero.
const tramos: [string, boolean][] = [
  ['Ingeniero de sistemas de la Universidad del Cauca, trabajando en el sector financiero desde 2025. Me reúno con usuarios y clientes para', false],
  ['entender qué necesitan,', true],
  ['convierto eso en propuestas técnicas y', false],
  ['diseño servicios e integraciones', true],
  ['seguras y confiables.', false],
  ['Construyo, pruebo y despliego', true],
  ['esas soluciones, automatizo los despliegues y', false],
  ['vigilo que funcionen en producción.', true],
  ['Hoy coordino un equipo de desarrollo sin dejar de programar.', false],
]

const palabras = tramos.flatMap(([t, clave]) => t.split(' ').map((w) => ({ w, clave })))

/** El texto se va entintando palabra por palabra a medida que se recorre. */
export function About() {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh * 0.82 - r.top) / (r.height + vh * 0.25)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <Section id="sobre" title="Sobre mí">
      <p ref={ref} className={s.text} style={{ '--n': palabras.length } as CSSProperties}>
        {palabras.map(({ w, clave }, i) => (
          <span key={i} className={clave ? `${s.word} ${s.key}` : s.word} style={{ '--i': i } as CSSProperties}>
            {w}{' '}
          </span>
        ))}
      </p>
    </Section>
  )
}
