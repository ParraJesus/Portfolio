import { useEffect, useState } from 'react'
import { persona, secciones, type Tone } from '../content'
import { useActiveSection } from '../hooks'
import s from './Header.module.css'

const tonos: Record<string, Tone> = {
  sobre: 'orange',
  produccion: 'green',
  habilidades: 'red',
  proyectos: 'purple',
  experiencia: 'yellow',
}
const ids = secciones.map((x) => x.id)

export function Header({ showName }: { showName: boolean }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={s.bar}>
      <div className={s.inner}>
        <a href="#inicio" className={s.mark} data-show={showName} aria-hidden={!showName} tabIndex={showName ? 0 : -1}>
          <span className={s.long}>{persona.nombre}</span>
          <span className={s.short}>Gabriel Parra</span>
        </a>

        <nav aria-label="Secciones" className={s.nav}>
          <ul className={s.links} id="menu-secciones" data-open={open}>
            {secciones.map((x) => (
              <li key={x.id}>
                <a
                  href={`#${x.id}`}
                  data-tone={tonos[x.id]}
                  aria-current={active === x.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {x.nombre}
                </a>
              </li>
            ))}
          </ul>
          <span className={s.lang}>
            <span aria-current="true">ES</span>
            <span aria-hidden="true"> · </span>
            <span className={s.soon} title="Versión en inglés en preparación">EN</span>
          </span>
          <button
            type="button"
            className={s.menu}
            aria-expanded={open}
            aria-controls="menu-secciones"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Cerrar' : 'Menú'}
          </button>
          <a href="#contacto" className={s.cta}>Hablemos</a>
        </nav>
      </div>
    </header>
  )
}
