import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { useLang } from '../i18n'
import s from './Steps.module.css'

const STEP_MS = 2200

/**
 * Las etapas del hero como una cadena: una línea las une y un pulso de energía corre
 * de una a otra, encendiendo cada nodo al llegar. Cada etapa es un botón: al pulsarla
 * se fija y su descripción aparece en la línea de arriba; pulsarla otra vez la suelta.
 * Con "reducir movimiento" no hay pulso: solo la selección.
 */
export function Steps({ playing }: { playing: boolean }) {
  const { t } = useLang()
  const n = t.etapas.length
  const [auto, setAuto] = useState(0)
  // Cada vuelta completa vuelve a montar el pulso en el primer nodo, sin que cruce hacia atrás.
  const [lap, setLap] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [reduce, setReduce] = useState(false)
  const [xs, setXs] = useState<number[]>([])
  const rail = useRef<HTMLOListElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduce(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // El pulso avanza solo mientras el hero se ve y nadie ha fijado una etapa.
  const running = playing && !reduce && picked === null
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setAuto((a) => (a + 1) % n)
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [running, n])

  // Centro de cada nodo, para que el pulso viaje exactamente entre ellos.
  const measure = useCallback(() => {
    const ol = rail.current
    if (!ol) return
    const base = ol.getBoundingClientRect().left
    setXs([...ol.querySelectorAll<HTMLElement>('[data-node]')].map((d) => {
      const r = d.getBoundingClientRect()
      return r.left + r.width / 2 - base
    }))
  }, [])
  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (rail.current) ro.observe(rail.current)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [measure, t])

  const active = picked ?? (reduce ? null : auto)

  // Al volver del último nodo al primero, se reinicia la estela en vez de cruzar la fila.
  const prev = useRef(auto)
  useLayoutEffect(() => {
    if (picked === null && auto < prev.current) setLap((l) => l + 1)
    prev.current = auto
  }, [auto, picked])

  // En el teléfono la fila se desplaza: la etapa fijada se trae a la vista dentro de ella.
  const pick = (i: number) => {
    const next = picked === i ? null : i
    setPicked(next)
    if (next !== null) setAuto(next)
    const sc = scroller.current
    const x = xs[i]
    if (sc && x !== undefined && sc.scrollWidth > sc.clientWidth) {
      sc.scrollTo({ left: Math.max(0, x - sc.clientWidth / 2), behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  const ax = active !== null ? xs[active] : undefined
  const style = {
    '--x': ax !== undefined ? `${ax}px` : '0px',
    '--x0': xs[0] !== undefined ? `${xs[0]}px` : '0px',
  } as CSSProperties

  return (
    <div className={s.wrap} data-running={running} data-reduce={reduce}>
      <p className={s.caption} aria-live="polite">
        {active !== null && (
          <span key={`${active}-${t.etapas[0]}`} className={s.captionText}>
            <span className={`mono ${s.num}`} translate="no">0{active + 1}</span>
            <span className={s.capName}>{t.etapas[active]}</span>
            <span className={s.capSep} aria-hidden="true">·</span>
            <span>{t.etapasDetalle[active]}</span>
          </span>
        )}
      </p>
      <div className={s.scroller} ref={scroller}>
        <ol ref={rail} className={`mono ${s.rail}`} aria-label={t.etapasLabel} style={style} data-has={active !== null}>
          <span className={s.line} aria-hidden="true" />
          <span key={`f${lap}`} className={s.fill} aria-hidden="true" />
          <span key={`p${lap}`} className={s.pulse} aria-hidden="true" />
          {t.etapas.map((e, i) => (
            <li key={i} style={{ '--i': i } as CSSProperties}>
              <button
                type="button"
                className={s.step}
                aria-pressed={picked === i}
                data-lit={active === i}
                data-past={active !== null && i < active}
                onClick={() => pick(i)}
              >
                <span className={s.node} data-node aria-hidden="true" />
                <span>{e}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
