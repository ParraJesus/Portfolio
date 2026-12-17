import type { Icono } from '../content'
import s from './Seal.module.css'

// Borde dentado: 36 puntas alternando dos radios.
const TEETH = 36
const EDGE = Array.from({ length: TEETH * 2 }, (_, k) => {
  const a = (k / (TEETH * 2)) * Math.PI * 2
  const r = k % 2 === 0 ? 47 : 44
  return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`
}).join(' ')

// Íconos de línea en una caja de 24 unidades centrada en el origen.
const ICONS: Record<Icono, string> = {
  auto: 'M7.5,-6 A9,9 0 1 0 9,1.5 M7.5,-11 V-6 H2.5',
  cloud: 'M-8,6 H7 A5,5 0 0 0 7.5,-4 A7,7 0 0 0 -5.5,-5 A5.5,5.5 0 0 0 -8,6 Z',
  data: 'M-9,8 H9 M-6,8 V1 M-2,8 V-5 M2,8 V-1 M6,8 V-8',
  code: 'M-4,-7 L-10,0 L-4,7 M4,-7 L10,0 L4,7 M2,-9 L-2,9',
  net: 'M0,-5 L-6,5 M0,-5 L6,5 M-6,5 H6 M0,-9 m-2.5,0 a2.5,2.5 0 1 0 5,0 a2.5,2.5 0 1 0 -5,0 M-6,8.5 m-2.5,0 a2.5,2.5 0 1 0 5,0 a2.5,2.5 0 1 0 -5,0 M6,8.5 m-2.5,0 a2.5,2.5 0 1 0 5,0 a2.5,2.5 0 1 0 -5,0',
  compass: 'M0,-9 A9,9 0 1 1 0,9 A9,9 0 1 1 0,-9 M0,-5 L3,3 L0,1 L-3,3 Z',
}

/** Sello circular de línea fina: borde dentado, doble anillo, área en arco e ícono. */
export function Seal({ id, label, sub, icon }: { id: string; label: string; sub: string; icon: Icono }) {
  const arc = `${id}-arc`
  const low = `${id}-low`
  return (
    <svg className={s.seal} viewBox="-50 -50 100 100" aria-hidden="true">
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
      <path className={s.icon} d={ICONS[icon]} pathLength={1} />
    </svg>
  )
}
