import { useEffect, useState, type RefObject } from 'react'

/**
 * Marca con .is-in cada [data-reveal] la primera vez que entra en pantalla.
 * También vigila los nodos que React crea después (por ejemplo al cambiar de idioma,
 * cuando una fila cambia de clave): sin esto quedaban en opacidad 0 para siempre.
 * Si un nodo ya está por encima de la ventana, se muestra sin esperar.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const show = (n: Element) => n.classList.add('is-in')
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach(show)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Entra en pantalla, o ya quedó atrás por un salto de scroll.
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            show(e.target)
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: [0, 0.12] },
    )
    const watch = (root: ParentNode) => {
      root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((n) => io.observe(n))
    }
    watch(document)
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return
          if (n.matches('[data-reveal]:not(.is-in)')) io.observe(n)
          watch(n)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

/** true mientras el elemento esté visible. */
export function useInView(ref: RefObject<Element | null>, rootMargin = '0px') {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return inView
}

/** id de la sección que ocupa el centro de la ventana. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}
