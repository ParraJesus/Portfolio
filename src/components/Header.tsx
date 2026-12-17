import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { persona, secciones } from '../content'
import { useActiveSection } from '../hooks'
import { GitHubIcon, LinkedInIcon } from './Social'
import s from './Header.module.css'

const ids = secciones.map((x) => x.id)

/** Barra flotante en forma de píldora; un resalte se desliza hasta la sección activa. */
export function Header() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const [mark, setMark] = useState<{ x: number; w: number } | null>(null)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const a = active ? list.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`) : null
      setMark(a ? { x: a.offsetLeft, w: a.offsetWidth } : null)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={s.wrap}>
      <a href="#inicio" className={s.brand}>{persona.nombreCorto}</a>
      <nav className={s.pill} aria-label="Secciones">
        <ul ref={listRef} className={s.links} id="menu-secciones" data-open={open}>
          <li
            className={s.mark}
            aria-hidden="true"
            data-show={mark !== null}
            style={mark ? ({ '--x': `${mark.x}px`, '--w': `${mark.w}px` } as CSSProperties) : undefined}
          />
          {secciones.map((x) => (
            <li key={x.id}>
              <a href={`#${x.id}`} aria-current={active === x.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                {x.nombre}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={s.menu}
          aria-expanded={open}
          aria-controls="menu-secciones"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={s.burger} data-open={open} aria-hidden="true" />
          <span className={s.menuLabel}>{open ? 'Cerrar' : 'Menú'}</span>
        </button>
        <a className={s.icon} href={persona.github} target="_blank" rel="noopener" aria-label="GitHub de Gabriel Parra (abre en otra pestaña)">
          <GitHubIcon />
        </a>
        <a className={s.icon} href={persona.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn de Gabriel Parra (abre en otra pestaña)">
          <LinkedInIcon />
        </a>
        <a href="#contacto" className={s.cta}>Hablemos</a>
      </nav>
    </header>
  )
}
