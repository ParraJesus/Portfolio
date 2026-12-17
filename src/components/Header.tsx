import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { persona, type Lang } from '../content'
import { useActiveSection } from '../hooks'
import { useLang } from '../i18n'
import { GitHubIcon, LinkedInIcon } from './Social'
import s from './Header.module.css'

const ids = ['sobre', 'tareas', 'produccion', 'habilidades', 'proyectos', 'experiencia']

/** Barra flotante en forma de píldora; un resalte se desliza hasta la sección activa. */
export function Header() {
  const { t, lang, setLang } = useLang()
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
  }, [active, lang])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const otro: Lang = lang === 'en' ? 'es' : 'en'

  return (
    <header className={s.wrap}>
      <a href="#inicio" className={s.brand} translate="no">{persona.nombreCorto}</a>
      <nav className={s.pill} aria-label={t.ui.nav}>
        <ul ref={listRef} className={s.links} id="menu-secciones" data-open={open}>
          <li
            className={s.mark}
            aria-hidden="true"
            data-show={mark !== null}
            style={mark ? ({ '--x': `${mark.x}px`, '--w': `${mark.w}px` } as CSSProperties) : undefined}
          />
          {t.secciones.map((x) => (
            <li key={x.id}>
              <a href={`#${x.id}`} aria-current={active === x.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                {x.nombre}
              </a>
            </li>
          ))}
          <li className={s.onlyPhone}>
            <a href="#contacto" onClick={() => setOpen(false)}>{t.ui.cta}</a>
          </li>
        </ul>
        <button
          type="button"
          className={s.menu}
          aria-expanded={open}
          aria-controls="menu-secciones"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={s.burger} data-open={open} aria-hidden="true" />
          <span className={s.menuLabel}>{open ? t.ui.close : t.ui.menu}</span>
        </button>
        <button
          type="button"
          className={s.lang}
          onClick={() => setLang(otro)}
          aria-label={`${t.ui.langLabel}: ${lang === 'en' ? 'English' : 'Español'}. ${otro === 'es' ? 'Cambiar a español' : 'Switch to English'}`}
          translate="no"
        >
          <span data-on={lang === 'en'}>EN</span>
          <span data-on={lang === 'es'}>ES</span>
        </button>
        <a className={s.icon} href={persona.github} target="_blank" rel="noopener" aria-label={t.ui.githubLabel}>
          <GitHubIcon />
        </a>
        <a className={s.icon} href={persona.linkedin} target="_blank" rel="noopener" aria-label={t.ui.linkedinLabel}>
          <LinkedInIcon />
        </a>
        <a href="#contacto" className={s.cta}>{t.ui.cta}</a>
      </nav>
    </header>
  )
}
