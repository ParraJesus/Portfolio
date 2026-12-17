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

    // Celdas precalculadas: posición, fase de la onda y desvanecido hacia los bordes
    // (antes era una máscara CSS, que obligaba a recomponer todo el lienzo cada cuadro).
    let cx = new Float32Array(0)
    let cy = new Float32Array(0)
    let phase = new Float32Array(0)
    let fade = new Float32Array(0)
    let count = 0
    let last = 0
    let lastMove = -1e9

    const resize = () => {
      const r = host.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      const cols = Math.ceil(w / GAP) + 1
      const rows = Math.ceil(h / GAP) + 1
      count = cols * rows
      cx = new Float32Array(count)
      cy = new Float32Array(count)
      phase = new Float32Array(count)
      fade = new Float32Array(count)
      let n = 0
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * GAP + (row % 2 ? GAP / 2 : 0)
          const y = row * GAP
          // Elipse centrada en (70 %, 35 %), como la máscara anterior.
          const ex = (x - w * 0.7) / (w * 1.2)
          const ey = (y - h * 0.35) / (h * 0.9)
          const d = Math.sqrt(ex * ex + ey * ey)
          const f = Math.min(1, Math.max(0, (0.85 - d) / 0.55))
          cx[n] = x
          cy[n] = y
          phase[n] = (x + y) * 0.006
          fade[n] = f
          n++
        }
      }
      buildSheet()
      draw(performance.now())
    }

    // Cada destello depende solo de la ola (w) y de la cercanía al puntero (k). Se
    // pre-dibujan como imágenes pequeñas, cuantizadas, y cada cuadro solo las copia:
    // copiar imágenes es mucho más barato que trazar cientos de líneas.
    const QW = 24
    const QK = 24
    const R = 23 // medio lado de cada destello, en px CSS (el rayo más largo mide 21.5)
    // Una sola hoja con los QW × QK destellos, convertida en ImageBitmap para que
    // la GPU la tenga lista: cada cuadro solo recorta y copia.
    let sheet: CanvasImageSource | null = null
    let cell = 0
    const buildSheet = () => {
      cell = Math.ceil(R * 2 * dpr)
      const c = document.createElement('canvas')
      c.width = cell * QW
      c.height = cell * QK
      const g = c.getContext('2d')!
      g.lineCap = 'round'
      g.lineWidth = 1.25 * dpr
      for (let qw = 0; qw < QW; qw++) {
        for (let qk = 0; qk < QK; qk++) {
          const wave = qw / (QW - 1)
          const k = qk / (QK - 1)
          const ox = qw * cell + cell / 2
          const oy = qk * cell + cell / 2
          const inner = (3 + 2 * k) * dpr
          const outer = (6 + 2.5 * wave + 13 * k) * dpr
          const rot = wave * 0.35 + k * 0.9
          g.strokeStyle = `rgba(${TINT}, ${(0.1 + 0.07 * wave + 0.75 * k).toFixed(3)})`
          g.beginPath()
          for (let i = 0; i < SPOKES; i++) {
            const ang = rot + (i * Math.PI * 2) / SPOKES
            g.moveTo(ox + Math.cos(ang) * inner, oy + Math.sin(ang) * inner)
            g.lineTo(ox + Math.cos(ang) * outer, oy + Math.sin(ang) * outer)
          }
          g.stroke()
        }
      }
      sheet = c
      if ('createImageBitmap' in window) {
        createImageBitmap(c).then((bmp) => {
          if (cell === Math.ceil(R * 2 * dpr)) sheet = bmp
        }).catch(() => {})
      }
    }

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const still = reduce.matches
      const pk = pointer.k
      const near = RADIUS * 2.6
      const active = !still && (pk > 0.01 || ripples.length > 0)

      for (let n = 0; n < count; n++) {
        const f = fade[n]
        if (f <= 0.01) continue
        const x = cx[n]
        const y = cy[n]
        const wave = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.0007 - phase[n])

        let k = 0
        if (active) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          if (pk > 0.01 && dx > -near && dx < near && dy > -near && dy < near) {
            k = pk * Math.exp(-(dx * dx + dy * dy) / (RADIUS * RADIUS))
          }
          for (const rp of ripples) {
            const age = (t - rp.t0) / 1400
            if (age > 1) continue
            const d = Math.hypot(x - rp.x, y - rp.y)
            const g = d - age * 720
            if (g > 120 || g < -120) continue
            k += (1 - age) * Math.exp(-(g * g) / 2400)
          }
          if (k > 1) k = 1
        }

        ctx.globalAlpha = f
        ctx.drawImage(sheet!, Math.round(wave * (QW - 1)) * cell, Math.round(k * (QK - 1)) * cell, cell, cell, x - R, y - R, R * 2, R * 2)
      }
      ctx.globalAlpha = 1
    }

    let timer = 0
    const loop = (t: number) => {
      raf = 0
      pointer.x += (pointer.tx - pointer.x) * 0.14
      pointer.y += (pointer.ty - pointer.y) * 0.14
      pointer.k += (pointer.tk - pointer.k) * 0.08
      while (ripples.length && t - ripples[0].t0 > 1400) ripples.shift()
      // Mientras el puntero se mueve, el puntero se asienta o hay ondas: hasta 60 cuadros
      // por segundo (también en pantallas de 120/144 Hz). En reposo la ola de fondo es
      // lenta y basta con ~30.
      const settling = Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.5 || Math.abs(pointer.tk - pointer.k) > 0.01
      const busy = t - lastMove < 250 || settling || ripples.length > 0
      if (t - last >= (busy ? 15 : 32)) {
        last = t
        draw(t)
      }
      // En reposo no se pide cada cuadro de la pantalla: un temporizador despierta el
      // bucle unas 30 veces por segundo y el navegador descansa entre medias.
      if (busy) raf = requestAnimationFrame(loop)
      else timer = window.setTimeout(() => { timer = 0; raf = requestAnimationFrame(loop) }, 30)
    }
    const wake = () => {
      if (timer) { window.clearTimeout(timer); timer = 0 }
      if (!raf && visible && !document.hidden && !reduce.matches) raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      raf = 0
      window.clearTimeout(timer)
      timer = 0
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
      lastMove = performance.now()
      wake()
    }
    const onLeave = () => { pointer.tk = 0 }
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('a, button')) return
      const p = local(e)
      ripples.push({ x: p.x, y: p.y, t0: performance.now() })
      wake()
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
      window.clearTimeout(timer)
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
