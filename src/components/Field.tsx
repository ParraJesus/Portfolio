import { useEffect, useRef } from 'react'
import s from './Field.module.css'

/*
  Campo de destellos: el motivo de líneas del patrón repetido en una retícula.
  Cerca del puntero las líneas crecen, giran y toman el azul; un clic lanza una onda.
  Se detiene fuera de pantalla y con "reducir movimiento" queda como un patrón fijo.
*/

const GAP = 56
const SPOKES = 8
const RADIUS = 210
const TINT = '17, 112, 207'

type Ripple = { x: number; y: number; t0: number }

export function Field() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, k: 0, tk: 0 }
    const ripples: Ripple[] = []

    const resize = () => {
      const r = host.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      if (reduce.matches) draw(0)
    }

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      ctx.lineWidth = 1.25
      const still = reduce.matches
      const cols = Math.ceil(w / GAP) + 1
      const rows = Math.ceil(h / GAP) + 1

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * GAP + (row % 2 ? GAP / 2 : 0)
          const y = row * GAP
          const wave = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.0007 - (x + y) * 0.006)

          let k = 0
          if (!still) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            k = pointer.k * Math.exp(-(dx * dx + dy * dy) / (RADIUS * RADIUS))
            for (const rp of ripples) {
              const age = (t - rp.t0) / 1400
              if (age > 1) continue
              const d = Math.hypot(x - rp.x, y - rp.y)
              const ring = age * 720
              k += (1 - age) * Math.exp(-((d - ring) * (d - ring)) / 2400)
            }
            k = Math.min(k, 1)
          }

          const inner = 3 + 2 * k
          const outer = 6 + 2.5 * wave + 13 * k
          const rot = wave * 0.35 + k * 0.9
          const alpha = 0.1 + 0.07 * wave + 0.75 * k

          ctx.strokeStyle = `rgba(${TINT}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          for (let i = 0; i < SPOKES; i++) {
            const a = rot + (i * Math.PI * 2) / SPOKES
            const c = Math.cos(a)
            const sn = Math.sin(a)
            ctx.moveTo(x + c * inner, y + sn * inner)
            ctx.lineTo(x + c * outer, y + sn * outer)
          }
          ctx.stroke()
        }
      }
    }

    const loop = (t: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.14
      pointer.y += (pointer.ty - pointer.y) * 0.14
      pointer.k += (pointer.tk - pointer.k) * 0.08
      while (ripples.length && t - ripples[0].t0 > 1400) ripples.shift()
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (reduce.matches || !visible || document.hidden) {
        draw(0)
        return
      }
      raf = requestAnimationFrame(loop)
    }

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onMove = (e: PointerEvent) => {
      const p = local(e)
      if (pointer.k < 0.02) {
        pointer.x = p.x
        pointer.y = p.y
      }
      pointer.tx = p.x
      pointer.ty = p.y
      pointer.tk = e.pointerType === 'mouse' ? 1 : 0.7
    }
    const onLeave = () => { pointer.tk = 0 }
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('a, button')) return
      const p = local(e)
      ripples.push({ x: p.x, y: p.y, t0: performance.now() })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      start()
    })
    io.observe(host)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)
    document.addEventListener('visibilitychange', start)
    reduce.addEventListener('change', start)
    resize()
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', start)
      reduce.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={canvasRef} className={s.field} aria-hidden="true" />
}
