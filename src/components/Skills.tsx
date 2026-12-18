import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react'
import { useLang } from '../i18n'
import { Section } from './Section'
import s from './Skills.module.css'

const COLORS = ['#1170cf', '#0a58a8', '#9cc6f0', '#5aa2e6']

/**
 * Fuegos artificiales con el motivo de destellos del sitio: rayos y puntos que salen
 * del centro de la etiqueta, frenan y caen un poco. Cada partícula es un nodo con una
 * animación de transform y opacidad (solo composición) que se borra al terminar.
 */
function burst(host: HTMLElement, x: number, y: number) {
  // Un anillo que se abre marca el origen.
  const ring = document.createElement('span')
  ring.className = s.ring
  ring.style.left = `${x}px`
  ring.style.top = `${y}px`
  host.appendChild(ring)
  ring.animate(
    [
      { transform: 'translate(-50%, -50%) scale(0.2)', opacity: 0.9 },
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
    ],
    { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  ).onfinish = () => ring.remove()

  const n = 28
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span')
    const spoke = i % 3 !== 0
    p.className = spoke ? s.spark : s.dot
    p.style.left = `${x}px`
    p.style.top = `${y}px`
    p.style.background = COLORS[i % COLORS.length]
    host.appendChild(p)
    const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.5
    const d = 60 + Math.random() * 70
    const dx = Math.cos(a) * d
    const dy = Math.sin(a) * d
    const rot = (a * 180) / Math.PI
    const anim = p.animate(
      [
        // Sale disparada y frena; luego cae un poco mientras se apaga.
        { transform: `translate(-50%, -50%) rotate(${rot}deg) scale(0.2)`, opacity: 1, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        { transform: `translate(calc(-50% + ${dx * 0.85}px), calc(-50% + ${dy * 0.85}px)) rotate(${rot}deg) scale(1)`, opacity: 1, offset: 0.4, easing: 'ease-in' },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 22}px)) rotate(${rot}deg) scale(0.4)`, opacity: 0 },
      ],
      { duration: 850 + Math.random() * 300, easing: 'linear' },
    )
    anim.onfinish = () => p.remove()
  }
}

export function Skills() {
  const { t } = useLang()
  const habilidades = t.habilidades.grupos
  const total = habilidades.reduce((n, g) => n + g.items.length, 0)
  const ref = useRef<HTMLUListElement>(null)
  const reduce = useRef(false)
  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const fire = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget
    btn.dataset.pop = 'false'
    void btn.offsetWidth
    btn.dataset.pop = 'true'
    if (reduce.current || !ref.current) return
    const host = ref.current.getBoundingClientRect()
    const r = btn.getBoundingClientRect()
    // Con teclado no hay coordenadas: sale del centro de la etiqueta.
    const x = e.clientX ? e.clientX : r.left + r.width / 2
    const y = e.clientY ? e.clientY : r.top + r.height / 2
    burst(ref.current, x - host.left, y - host.top)
  }

  let k = 0
  return (
    <Section id="habilidades" title={t.habilidades.titulo} meta={t.habilidades.meta(total)} intro={t.habilidades.intro}>
      <ul ref={ref} className={s.grid}>
        {habilidades.map((g, i) => (
          <li key={i} className={s.cell} data-reveal style={{ '--i': i } as CSSProperties}>
            <h3 className={s.area}>{g.area}</h3>
            <ul className={s.tags} aria-label={t.habilidades.grupoLabel(g.area)}>
              {g.items.map((item, j) => (
                <li key={j} style={{ '--j': j, '--k': k++ } as CSSProperties}>
                  <button type="button" className={s.tag} onClick={fire} onAnimationEnd={(e) => { e.currentTarget.dataset.pop = 'false' }}>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
