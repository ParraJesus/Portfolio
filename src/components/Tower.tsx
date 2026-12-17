import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { tareas } from '../content'
import { Section } from './Section'
import s from './Tower.module.css'

/*
  Un edificio isométrico de planos limpios y luz dura, en un solo tinte. Cada piso es
  una tarea en la que me he desempeñado; los pisos se colocan de abajo arriba a medida
  que se recorre la sección, y una grúa baja el siguiente. Con "reducir movimiento" el
  edificio aparece completo.
*/

const N = tareas.length
const H = 30 // alto de cada piso
const C = Math.cos(Math.PI / 6)
const S = 0.5

// Planta de cada piso: el edificio se escalona hacia arriba.
const planta = (i: number): [number, number] =>
  i < 4 ? [220, 140] : i < 7 ? [184, 118] : i < 9 ? [148, 96] : [110, 72]

type V = [number, number, number]
const iso = ([x, y, z]: V) => `${((x - z) * C).toFixed(1)},${((x + z) * S - y).toFixed(1)}`
const poly = (pts: V[]) => pts.map(iso).join(' ')

function Floor({ i, built, latest }: { i: number; built: boolean; latest: boolean }) {
  const [w, d] = planta(i)
  const x0 = -w / 2
  const x1 = w / 2
  const z0 = -d / 2
  const z1 = d / 2
  const y0 = i * H
  const y1 = y0 + H - 2 // ranura entre pisos
  const wy0 = y0 + H * 0.34
  const wy1 = y0 + H * 0.7
  const inset = 10

  return (
    <g className={s.floor} data-built={built} data-latest={latest} style={{ '--i': i } as CSSProperties}>
      <polygon className={s.left} points={poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon className={s.right} points={poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]])} />
      <polygon className={s.top} points={poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
      {/* Franja de ventanas en cada cara visible. */}
      <polygon className={s.bandLeft} points={poly([[x0 + inset, wy0, z1], [x1 - inset, wy0, z1], [x1 - inset, wy1, z1], [x0 + inset, wy1, z1]])} />
      <polygon className={s.bandRight} points={poly([[x1, wy0, z0 + inset], [x1, wy0, z1 - inset], [x1, wy1, z1 - inset], [x1, wy1, z0 + inset]])} />
    </g>
  )
}

export function Tower() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [built, setBuilt] = useState(N)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = track.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)))
      // El primer piso aparece al entrar; el último antes de soltar la sección.
      setBuilt(Math.min(N, Math.max(1, Math.floor(p * N * 1.08) + 1)))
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

  const actual = tareas[built - 1]
  const done = built >= N
  // La grúa baja el gancho hasta donde va el siguiente piso.
  const top = N * H + 70
  const hookY = done ? top - 24 : built * H + 34
  const mast: V = [160, 0, -110]
  const jibEnd: V = [-150, top, -110]

  return (
    <Section id="tareas" title="Lo que hago" meta={`${N} niveles`}>
      <div ref={trackRef} className={s.track} style={{ '--n': N } as CSSProperties}>
        <div className={s.sticky}>
          <figure className={s.figure}>
            <svg className={s.svg} viewBox="-330 -500 660 650" role="img" aria-label={`Edificio de ${N} pisos; cada piso es una tarea`}>
              {/* Plano del suelo */}
              <polygon className={s.ground} points={poly([[-300, 0, -220], [300, 0, -220], [300, 0, 220], [-300, 0, 220]])} />
              {[-200, -100, 0, 100, 200].map((x) => (
                <polyline key={`gx${x}`} className={s.grid} points={poly([[x, 0, -220], [x, 0, 220]])} />
              ))}
              {[-120, 0, 120].map((z) => (
                <polyline key={`gz${z}`} className={s.grid} points={poly([[-300, 0, z], [300, 0, z]])} />
              ))}

              {/* Sombra dura proyectada hacia la derecha */}
              <polygon
                className={s.shadow}
                points={poly([
                  [-110, 0, 70],
                  [110, 0, 70],
                  [110 + built * H * 0.55, 0, 70 - built * H * 0.15],
                  [110 + built * H * 0.55, 0, -70 - built * H * 0.15],
                  [110, 0, -70],
                ])}
              />

              {/* Grúa */}
              <g className={s.crane}>
                <polyline points={poly([mast, [mast[0], top + 20, mast[2]]])} />
                <polyline points={poly([[mast[0] + 14, 0, mast[2]], [mast[0] + 14, top + 20, mast[2]]])} />
                {Array.from({ length: Math.floor(top / 40) }, (_, k) => (
                  <polyline key={k} points={poly([[mast[0], k * 40, mast[2]], [mast[0] + 14, k * 40 + 40, mast[2]]])} />
                ))}
                <polyline points={poly([[mast[0] + 40, top + 20, mast[2]], jibEnd.map((v, j) => (j === 1 ? top + 20 : v)) as V])} />
                <polyline points={poly([[mast[0], top, mast[2]], jibEnd])} />
                <polyline
                  className={s.cable}
                  points={poly([[0, top + 20, -110], [0, 0, -110]])}
                  style={{ '--k': ((top + 20 - hookY) / (top + 20)).toFixed(3) } as CSSProperties}
                />
                <g className={s.hook} style={{ '--hook': `${-hookY}px` } as CSSProperties}>
                  <rect x={(110 * C - 5).toFixed(1)} y={(-110 * S - 2).toFixed(1)} width="10" height="7" />
                </g>
              </g>

              {tareas.map((_, i) => (
                <Floor key={i} i={i} built={i < built} latest={i === built - 1} />
              ))}
            </svg>
          </figure>

          <div className={s.legend}>
            <p className={`mono ${s.counter}`} aria-hidden="true">
              <span>{String(built).padStart(2, '0')}</span> / {String(N).padStart(2, '0')}
            </p>
            <p className={s.current} aria-hidden="true" key={built}>
              <span className={s.currentName}>{actual.nombre}</span>
              <span className={s.currentDetail}>{actual.detalle}</span>
            </p>
            <ol className={s.list} reversed>
              {[...tareas].reverse().map((t, k) => {
                const i = N - 1 - k
                return (
                  <li key={t.nombre} data-built={i < built} data-latest={i === built - 1}>
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className={s.name}>{t.nombre}</span>
                    <span className="sr-only">: {t.detalle}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  )
}
