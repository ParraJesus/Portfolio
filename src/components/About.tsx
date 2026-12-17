import { useEffect, useRef } from 'react'
import { useLang } from '../i18n'
import { Section } from './Section'
import s from './About.module.css'

/*
  El párrafo se entinta en orden de lectura a medida que se recorre. Cada tramo es un
  solo <span> con un degradado recortado al texto: un inline con fondo se pinta como si
  sus líneas fueran una sola, así que el degradado avanza palabra a palabra sin partir
  el texto en pedazos (y el traductor del navegador lo puede traducir entero).
*/
export function About() {
  const { t } = useLang()
  const ref = useRef<HTMLParagraphElement>(null)
  const tramos = t.sobreMi

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    const spans = [...el.querySelectorAll<HTMLElement>('[data-tramo]')]
    const total = tramos.reduce((n, [x]) => n + x.length, 0)
    const rangos = tramos.reduce<[number, number][]>((acc, [x]) => {
      const a = acc.length ? acc[acc.length - 1][1] : 0
      acc.push([a, a + x.length / total])
      return acc
    }, [])
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.2)))
      spans.forEach((sp, i) => {
        const [a, b] = rangos[i]
        sp.style.setProperty('--q', Math.min(1, Math.max(0, (p - a) / (b - a))).toFixed(4))
      })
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
  }, [tramos])

  return (
    <Section id="sobre" title={t.sobreTitulo}>
      <p ref={ref} className={s.text}>
        {tramos.map(([texto, clave], i) => (
          <span key={i} data-tramo className={clave ? `${s.ink} ${s.key}` : s.ink}>{texto}</span>
        ))}
      </p>
    </Section>
  )
}
