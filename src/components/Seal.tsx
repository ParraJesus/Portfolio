import { useEffect, useRef, type ReactNode } from 'react'
import type { Icono } from '../content'
import s from './Seal.module.css'

// Borde dentado: 36 puntas alternando dos radios.
const TEETH = 36
const EDGE = Array.from({ length: TEETH * 2 }, (_, k) => {
  const a = (k / (TEETH * 2)) * Math.PI * 2
  const r = k % 2 === 0 ? 47 : 44
  return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`
}).join(' ')

const dot = (x: number, y: number, r = 2.5) => `M${x - r},${y} a${r},${r} 0 1 0 ${r * 2},0 a${r},${r} 0 1 0 ${-r * 2},0`

/*
  Íconos de línea en una caja de 24 unidades centrada en el origen. Cada uno está
  partido en piezas para tener su propia animación:
  ciclo que gira, nube que flota y sube datos, barras que crecen, código que parpadea,
  red cuyos nodos laten y brújula cuya aguja oscila.
*/
const ICONS: Record<Icono, ReactNode> = {
  auto: (
    <g className={s.cycle}>
      <path pathLength={1} className={s.draw} d="M7.5,-6 A9,9 0 1 0 9,1.5" />
      <path d="M7.5,-11 V-6 H2.5" />
    </g>
  ),
  cloud: (
    <g className={s.cloud}>
      <path d="M-8,6 H7 A5,5 0 0 0 7.5,-4 A7,7 0 0 0 -5.5,-5 A5.5,5.5 0 0 0 -8,6 Z" />
      <path className={s.up} d="M0,3.5 V-2.5 M-2.5,0 L0,-2.5 L2.5,0" />
    </g>
  ),
  data: (
    <g>
      <path d="M-9,8 H9" />
      <path className={s.bar} style={{ ['--d' as string]: 0 }} d="M-6,8 V1" />
      <path className={s.bar} style={{ ['--d' as string]: 1 }} d="M-2,8 V-5" />
      <path className={s.bar} style={{ ['--d' as string]: 2 }} d="M2,8 V-1" />
      <path className={s.bar} style={{ ['--d' as string]: 3 }} d="M6,8 V-8" />
    </g>
  ),
  code: (
    <g>
      <path className={s.left} d="M-4,-7 L-10,0 L-4,7" />
      <path className={s.right} d="M4,-7 L10,0 L4,7" />
      <path className={s.slash} d="M2,-9 L-2,9" />
    </g>
  ),
  net: (
    <g>
      <path pathLength={1} className={`${s.draw} ${s.links}`} d="M0,-5 L-6,5 M0,-5 L6,5 M-6,5 H6" />
      <path className={s.node} style={{ ['--d' as string]: 0 }} d={dot(0, -9)} />
      <path className={s.node} style={{ ['--d' as string]: 1 }} d={dot(-6, 8.5)} />
      <path className={s.node} style={{ ['--d' as string]: 2 }} d={dot(6, 8.5)} />
    </g>
  ),
  compass: (
    <g>
      <path d="M0,-9 A9,9 0 1 1 0,9 A9,9 0 1 1 0,-9" />
      <path className={s.needle} d="M0,-5 L3,3 L0,1 L-3,3 Z" />
    </g>
  ),
}

const PLAY_MS = 1600

/**
 * Sello circular de línea fina: borde dentado, doble anillo, área en arco e ícono.
 * La animación se dispara una vez al entrar en pantalla, al pasar el cursor por la
 * tarjeta y al tocarla (en el teléfono no hay hover).
 */
export function Seal({ id, label, sub, icon }: { id: string; label: string; sub: string; icon: Icono }) {
  const arc = `${id}-arc`
  const low = `${id}-low`
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const host = svg.closest('.seal-host') ?? svg
    let timer = 0
    const play = () => {
      if (svg.dataset.play === 'true') return
      svg.dataset.play = 'true'
      timer = window.setTimeout(() => { svg.dataset.play = 'false' }, PLAY_MS)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        // Un respiro para que la tarjeta termine de aparecer antes del gesto.
        timer = window.setTimeout(play, 450)
        io.disconnect()
      }
    }, { threshold: 0.6 })
    io.observe(svg)
    host.addEventListener('pointerenter', play)
    host.addEventListener('pointerdown', play)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
      host.removeEventListener('pointerenter', play)
      host.removeEventListener('pointerdown', play)
    }
  }, [])

  return (
    <svg ref={ref} className={s.seal} viewBox="-50 -50 100 100" aria-hidden="true" data-play="false">
      <g className={s.spin}>
        <polygon className={s.edge} points={EDGE} />
        <circle className={s.ring} r="39" />
        <path id={arc} d="M-31,0 A31,31 0 0 1 31,0" fill="none" />
        <text className={s.text} textAnchor="middle">
          <textPath href={`#${arc}`} startOffset="50%">{label.toUpperCase()}</textPath>
        </text>
        <path id={low} d="M-36,0 A36,36 0 0 0 36,0" fill="none" />
        <text className={s.text} textAnchor="middle">
          <textPath href={`#${low}`} startOffset="50%">{sub.toUpperCase()}</textPath>
        </text>
      </g>
      <circle className={s.inner} r="23" />
      <g className={s.icon}>{ICONS[icon]}</g>
    </svg>
  )
}
