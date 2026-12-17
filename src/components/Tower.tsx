import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { Section } from './Section'
import s from './Tower.module.css'

/*
  Un edificio isométrico en un parque, con planos limpios y luz dura en un solo tinte.
  Cada piso es algo que aporto a un equipo. Al recorrer la sección, la grúa baja el
  piso siguiente y lo coloca; los pisos que faltan se ven como un plano punteado, y el
  parque crece alrededor. Con "reducir movimiento" el edificio aparece terminado.
*/

type V = [number, number, number]
const C = Math.cos(Math.PI / 6)
const S = 0.5
const pt = ([x, y, z]: V): [number, number] => [(x - z) * C, (x + z) * S - y]
const iso = (v: V) => pt(v).map((n) => n.toFixed(1)).join(',')
const poly = (pts: V[]) => pts.map(iso).join(' ')

const H = 30 // alto de cada piso
const LIFT = 64 // altura a la que cuelga el piso siguiente
// Dirección de la sombra por unidad de altura (luz desde la izquierda, al frente).
const SH: [number, number] = [0.5, -0.45]
// Tramo del recorrido fijo en que se construye: pausa inicial y cierre antes de soltar.
const START = 0.08
const END = 0.92

// Planta de cada piso: el edificio se escalona hacia arriba.
const planta = (i: number): [number, number] => (i < 4 ? [220, 140] : i < 7 ? [184, 118] : i < 9 ? [148, 96] : [110, 72])

/** Envolvente convexa en el plano del suelo (x, z). */
function hull(points: [number, number][]) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower: [number, number][] = []
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop()
    lower.push(q)
  }
  const upper: [number, number][] = []
  for (const q of p.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop()
    upper.push(q)
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1))
}
const groundPoly = (pts: [number, number][]) => poly(pts.map(([x, z]) => [x, 0, z] as V))

/** Sombra de un prisma de base rectangular entre las alturas y0 y y1. */
function shadowOf(x0: number, x1: number, z0: number, z1: number, y0: number, y1: number) {
  const corners: [number, number][] = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
  const at = (y: number) => corners.map(([x, z]) => [x + SH[0] * y, z + SH[1] * y] as [number, number])
  return groundPoly(hull([...at(y0), ...at(y1)]))
}

/* ---------------- Parque ---------------- */

type Tree = { x: number; z: number; r: number; h: number; kind: 'cone' | 'ball'; at: number }
// "at" es el piso a partir del cual aparece el árbol; los de 0 están desde el principio.
const TREES: Tree[] = [
  { x: -250, z: 175, r: 15, h: 46, kind: 'cone', at: 0 },
  { x: -170, z: 200, r: 13, h: 0, kind: 'ball', at: 2 },
  { x: -95, z: 165, r: 16, h: 50, kind: 'cone', at: 0 },
  { x: -10, z: 200, r: 14, h: 0, kind: 'ball', at: 5 },
  { x: 80, z: 170, r: 15, h: 44, kind: 'cone', at: 3 },
  { x: 165, z: 200, r: 13, h: 0, kind: 'ball', at: 0 },
  { x: 250, z: 165, r: 16, h: 52, kind: 'cone', at: 7 },
  { x: -255, z: 80, r: 14, h: 0, kind: 'ball', at: 0 },
  { x: -200, z: 25, r: 16, h: 48, kind: 'cone', at: 4 },
  { x: -265, z: -20, r: 12, h: 38, kind: 'cone', at: 8 },
  { x: 215, z: 70, r: 14, h: 0, kind: 'ball', at: 1 },
  { x: 265, z: -10, r: 16, h: 50, kind: 'cone', at: 6 },
  { x: 205, z: -120, r: 13, h: 0, kind: 'ball', at: 9 },
  { x: 260, z: -185, r: 15, h: 44, kind: 'cone', at: 0 },
]

function TreeShape({ t, shown }: { t: Tree; shown: boolean }) {
  const trunk = 10
  const shadow = groundPoly(
    hull([
      [t.x - t.r * 0.8, t.z - t.r * 0.8],
      [t.x + t.r * 0.8, t.z + t.r * 0.8],
      [t.x - t.r * 0.8, t.z + t.r * 0.8],
      [t.x + t.r * 0.8, t.z - t.r * 0.8],
      [t.x + SH[0] * (trunk + (t.h || t.r * 2)), t.z + SH[1] * (trunk + (t.h || t.r * 2))],
    ]),
  )
  let crown: ReactNode
  if (t.kind === 'cone') {
    const b = trunk
    const apex: V = [t.x, b + t.h, t.z]
    crown = (
      <>
        <polygon className={s.coneL} points={poly([[t.x - t.r, b, t.z + t.r], [t.x + t.r, b, t.z + t.r], apex])} />
        <polygon className={s.coneR} points={poly([[t.x + t.r, b, t.z - t.r], [t.x + t.r, b, t.z + t.r], apex])} />
      </>
    )
  } else {
    const [cx, cy] = pt([t.x, trunk + t.r, t.z])
    const r = t.r * 1.15
    const k = r * Math.SQRT1_2
    crown = (
      <>
        <circle className={s.ballL} cx={cx.toFixed(1)} cy={cy.toFixed(1)} r={r.toFixed(1)} />
        <path className={s.ballR} d={`M${(cx + k).toFixed(1)},${(cy - k).toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(cx - k).toFixed(1)},${(cy + k).toFixed(1)} Z`} />
      </>
    )
  }
  const [bx, by] = pt([t.x, 0, t.z])
  return (
    <g className={s.tree} data-shown={shown} style={{ transformOrigin: `${bx.toFixed(1)}px ${by.toFixed(1)}px` }}>
      <polygon className={s.treeShadow} points={shadow} />
      <polyline className={s.trunk} points={poly([[t.x, 0, t.z], [t.x, trunk + 2, t.z]])} />
      {crown}
    </g>
  )
}

/* ---------------- Edificio ---------------- */

function floorBox(i: number) {
  const [w, d] = planta(i)
  return { x0: -w / 2, x1: w / 2, z0: -d / 2, z1: d / 2, y0: i * H, y1: i * H + H - 2 }
}

function Floor({ i, state, last }: { i: number; state: 'built' | 'latest' | 'hanging' | 'future'; last: boolean }) {
  const { x0, x1, z0, z1, y0, y1 } = floorBox(i)
  const wy0 = y0 + H * 0.3
  const wy1 = y0 + H * 0.74
  const inset = 8
  // Parteluces de la fachada.
  const mullL: ReactNode[] = []
  for (let x = x0 + inset + 18; x < x1 - inset - 4; x += 18)
    mullL.push(<polyline key={`l${x}`} className={s.mullion} points={poly([[x, wy0, z1], [x, wy1, z1]])} />)
  const mullR: ReactNode[] = []
  for (let z = z0 + inset + 18; z < z1 - inset - 4; z += 18)
    mullR.push(<polyline key={`r${z}`} className={s.mullion} points={poly([[x1, wy0, z], [x1, wy1, z]])} />)

  const top = y1 + LIFT + 26 // punto del gancho sobre el piso que cuelga
  return (
    <g className={s.floor} data-state={state} style={{ '--i': i } as CSSProperties}>
      {/* Eslingas del gancho a las esquinas: solo se ven mientras cuelga. */}
      <g className={s.sling}>
        {([[x0, z0], [x1, z0], [x1, z1], [x0, z1]] as [number, number][]).map(([x, z], k) => (
          <polyline key={k} points={poly([[0, top - LIFT, 0], [x, y1, z]])} />
        ))}
      </g>
      <polygon className={s.left} points={poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon className={s.right} points={poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]])} />
      <polygon className={s.top} points={poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon className={s.bandL} points={poly([[x0 + inset, wy0, z1], [x1 - inset, wy0, z1], [x1 - inset, wy1, z1], [x0 + inset, wy1, z1]])} />
      <polygon className={s.bandR} points={poly([[x1, wy0, z0 + inset], [x1, wy0, z1 - inset], [x1, wy1, z1 - inset], [x1, wy1, z0 + inset]])} />
      {mullL}
      {mullR}
      {last && (
        <g className={s.roof}>
          <polygon className={s.left} points={poly([[-24, y1, 14], [10, y1, 14], [10, y1 + 14, 14], [-24, y1 + 14, 14]])} />
          <polygon className={s.right} points={poly([[10, y1, -10], [10, y1, 14], [10, y1 + 14, 14], [10, y1 + 14, -10]])} />
          <polygon className={s.top} points={poly([[-24, y1 + 14, -10], [10, y1 + 14, -10], [10, y1 + 14, 14], [-24, y1 + 14, 14]])} />
          <polyline className={s.antenna} points={poly([[30, y1, -20], [30, y1 + 46, -20]])} />
          <circle className={s.beacon} cx={pt([30, y1 + 46, -20])[0].toFixed(1)} cy={pt([30, y1 + 46, -20])[1].toFixed(1)} r="2.6" />
        </g>
      )}
    </g>
  )
}

/** Contorno punteado de un piso que falta: el plano del edificio. */
function Ghost({ i, shown }: { i: number; shown: boolean }) {
  const { x0, x1, z0, z1, y0, y1 } = floorBox(i)
  return (
    <g className={s.ghost} data-shown={shown}>
      <polygon points={poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon points={poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]])} />
      <polygon points={poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
    </g>
  )
}

/* ---------------- Grúa ---------------- */

function Crane({ top, hookY }: { top: number; hookY: number }) {
  const mz = -150 // posición del mástil, detrás del edificio
  const T = top
  const lines: ReactNode[] = []
  const L = (a: V, b: V, k: string, cls = s.steel) => lines.push(<polyline key={k} className={cls} points={poly([a, b])} />)
  // Mástil de celosía (se ven tres aristas y dos caras).
  L([-7, 0, mz + 7], [-7, T, mz + 7], 'm1')
  L([7, 0, mz + 7], [7, T, mz + 7], 'm2')
  L([7, 0, mz - 7], [7, T, mz - 7], 'm3')
  for (let y = 0, k = 0; y < T - 14; y += 14, k++) {
    const a = k % 2 === 0
    L([a ? -7 : 7, y, mz + 7], [a ? 7 : -7, y + 14, mz + 7], `f${k}`, s.lattice)
    L([7, y, a ? mz + 7 : mz - 7], [7, y + 14, a ? mz - 7 : mz + 7], `s${k}`, s.lattice)
  }
  // Pluma y contrapluma, de celosía.
  const zEnd = 96
  const zBack = -236
  L([5, T, zBack], [5, T, zEnd], 'j1')
  L([-5, T, zBack], [-5, T, zEnd], 'j2')
  L([0, T + 12, zBack], [0, T + 12, zEnd], 'j3')
  for (let z = zBack, k = 0; z < zEnd - 12; z += 16, k++) L([5, T, z], [0, T + 12, z + 16], `jd${k}`, s.lattice)
  // Torre de cabeza y tirantes.
  L([0, T, mz], [0, T + 52, mz], 'h1')
  L([0, T + 52, mz], [0, T + 12, zEnd - 10], 't1', s.tie)
  L([0, T + 52, mz], [0, T + 12, zBack + 6], 't2', s.tie)

  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, cls: string, key: string) => (
    <g key={key} className={cls}>
      <polygon className={s.cLeft} points={poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon className={s.cRight} points={poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]])} />
      <polygon className={s.cTop} points={poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
    </g>
  )

  const [hx, hy] = pt([0, hookY, 0])
  const cableLen = T - hookY
  return (
    <g className={s.crane}>
      {/* Base de concreto */}
      {box(-14, 14, 0, 6, mz - 14, mz + 14, s.cBase, 'base')}
      {lines}
      {box(-12, 12, T - 4, T + 14, zBack, zBack + 26, s.cWeight, 'weight')}
      {box(-6, 14, T - 20, T, mz + 8, mz + 24, s.cCab, 'cab')}
      {box(-5, 5, T - 5, T, -6, 6, s.cWeight, 'trolley')}
      {/* Cable: una línea fija que se acorta con scaleY desde arriba. */}
      <polyline
        className={s.cable}
        points={poly([[0, T - 5, 0], [0, T - 5 - 400, 0]])}
        style={{ transform: `scaleY(${Math.max(0.02, cableLen / 400).toFixed(4)})` }}
      />
      <g className={s.hook} style={{ transform: `translate(${hx.toFixed(1)}px, ${hy.toFixed(1)}px)` }}>
        <rect x="-4" y="-2" width="8" height="7" rx="1" />
        <path d="M0,5 v4 a3,3 0 1 1 -3,3" fill="none" />
      </g>
    </g>
  )
}

/* ---------------- Sección ---------------- */

export function Tower() {
  const { t } = useLang()
  const pisos = t.torre.pisos
  const N = pisos.length
  const trackRef = useRef<HTMLDivElement>(null)
  // Avance continuo en pisos (0 → N); se redondea a vigésimos para no renderizar de más.
  const [prog, setProg] = useState(N)
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setReduce(true)
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = track.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      // Una pausa al fijarse la sección, un tramo por piso, y el último cierra
      // justo antes de soltar el pin.
      const q = Math.min(1, Math.max(0, (p - START) / (END - START))) * N
      setProg(Math.round(q * 20) / 20)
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
  }, [N])

  /** Lleva el scroll al punto en que el piso i queda recién colocado. */
  function goTo(i: number) {
    const track = trackRef.current
    if (!track) return
    const top = track.getBoundingClientRect().top + window.scrollY
    const span = track.offsetHeight - window.innerHeight
    const p = START + ((i + 1) / N) * (END - START)
    window.scrollTo({ top: top + span * Math.min(p, END), behavior: reduce ? 'auto' : 'smooth' })
  }

  const built = Math.min(N, Math.floor(prog + 1e-6))
  const done = built >= N
  // El piso siguiente baja colgado solo en la segunda parte de su tramo.
  const lowering = !done && prog - built >= 0.3
  const actual = built > 0 ? pisos[built - 1] : null
  const craneTop = N * H + 84
  const hookY = lowering ? built * H + H - 2 + LIFT + 26 : craneTop - 40
  const stateOf = (i: number) => (i < built - 1 ? 'built' : i === built - 1 ? 'latest' : i === built && lowering ? 'hanging' : 'future')

  // Árboles: los del fondo se pintan antes que el edificio.
  const behind = TREES.filter((tr) => tr.x + tr.z < 0)
  const front = TREES.filter((tr) => tr.x + tr.z >= 0)
  const treeShown = (tr: Tree) => reduce || tr.at === 0 || built >= tr.at

  return (
    <Section id="tareas" title={t.torre.titulo} meta={`${N} ${t.torre.meta}`}>
      <div ref={trackRef} className={s.track} data-static={reduce} style={{ '--n': N } as CSSProperties}>
        <div className={s.sticky}>
          <figure className={s.figure}>
            <svg className={s.svg} viewBox="-470 -560 940 840" role="img" aria-label={t.torre.figura}>
              {/* Suelo, plaza, prados, estanque y caminos */}
              <polygon className={s.ground} points={groundPoly([[-300, -220], [300, -220], [300, 220], [-300, 220]])} />
              <polygon className={s.lawn} points={groundPoly([[-296, 126], [296, 126], [296, 216], [-296, 216]])} />
              <polygon className={s.lawn} points={groundPoly([[-296, -216], [-160, -216], [-160, 114], [-296, 114]])} />
              <polygon className={s.lawn} points={groundPoly([[160, -216], [296, -216], [296, 114], [160, 114]])} />
              <polygon className={s.pool} points={groundPoly([[-280, -196], [-186, -196], [-186, -84], [-280, -84]])} />
              <polyline className={s.poolLine} points={groundPoly([[-270, -186], [-196, -186]])} />
              <polygon className={s.plaza} points={groundPoly([[-150, -110], [150, -110], [150, 110], [-150, 110]])} />
              {[-110, -55, 0, 55, 110].map((x) => (
                <polyline key={`px${x}`} className={s.paving} points={groundPoly([[x, -110], [x, 110]])} />
              ))}
              {[-55, 0, 55].map((z) => (
                <polyline key={`pz${z}`} className={s.paving} points={groundPoly([[-150, z], [150, z]])} />
              ))}

              {/* Sombras duras de los pisos colocados */}
              {pisos.map((_, i) => {
                const b = floorBox(i)
                return (
                  <polygon
                    key={`sh${i}`}
                    className={s.shadow}
                    data-shown={i < built}
                    points={shadowOf(b.x0, b.x1, b.z0, b.z1, b.y0, b.y1 + 2)}
                  />
                )
              })}

              {behind.map((tr, k) => <TreeShape key={`b${k}`} t={tr} shown={treeShown(tr)} />)}

              <Crane top={craneTop} hookY={hookY} />

              {pisos.map((_, i) => <Ghost key={`g${i}`} i={i} shown={i > built} />)}
              {pisos.map((_, i) => <Floor key={i} i={i} state={stateOf(i)} last={i === N - 1} />)}

              {front.map((tr, k) => <TreeShape key={`f${k}`} t={tr} shown={treeShown(tr)} />)}
            </svg>
          </figure>

          <div className={s.legend}>
            <div className={s.progressRow}>
              <p className={`mono ${s.counter}`} translate="no" aria-hidden="true">
                <span>{String(built).padStart(2, '0')}</span> / {String(N).padStart(2, '0')}
              </p>
              <div className={s.bar} aria-hidden="true">
                {pisos.map((_, i) => (
                  <span key={i} data-on={i < built} data-latest={i === built - 1} />
                ))}
              </div>
            </div>

            <div className={s.current} aria-live="polite" key={built}>
              {actual && (
                <>
                  <p className={s.currentName}>{actual.nombre}</p>
                  <p className={s.currentDetail}>{actual.detalle}</p>
                </>
              )}
            </div>

            <ol className={s.list}>
              {pisos.map((p, i) => (
                <li key={i} data-built={i < built} data-latest={i === built - 1}>
                  <button type="button" onClick={() => goTo(i)} aria-label={`${t.torre.irA} ${i + 1}: ${p.nombre}`}>
                    <span className="mono" translate="no">{String(i + 1).padStart(2, '0')}</span>
                    <span className={s.name}>{p.nombre}</span>
                  </button>
                  <span className="sr-only">{p.detalle}</span>
                </li>
              ))}
            </ol>

            {/* Pista sin texto: un ratón con la rueda en movimiento, mientras falten pisos. */}
            <span className={s.hint} data-done={done} aria-hidden="true">
              <span className={s.mouse} />
            </span>
          </div>
        </div>
      </div>
    </Section>
  )
}
