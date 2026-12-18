import { persona } from '../content'
import { useLang } from '../i18n'
import { Arrow } from './Arrow'
import s from './Footer.module.css'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.id}>
          <p className={s.name} translate="no">{persona.nombre}</p>
          <p className={s.muted}>{t.rolCorto} · {t.footer.sector} · {t.ciudad}</p>
        </div>
        <nav className={s.col} aria-label={t.ui.siteSections}>
          <p className={`mono ${s.colTitle}`}>{t.ui.nav}</p>
          {t.secciones.map((x) => (
            <a key={x.id} href={`#${x.id}`}>{x.nombre}</a>
          ))}
        </nav>
      </div>
      <div className={s.bottom}>
        <p className="mono">© {new Date().getFullYear()} {persona.nombre}</p>
        <a href="#inicio" className={`mono ${s.top}`}>
          <span>{t.ui.backTop}</span> <Arrow dir="up" />
        </a>
      </div>
    </footer>
  )
}
