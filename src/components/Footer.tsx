import { enlacesExternos, persona } from '../content'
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
        <div className={s.col}>
          <p className={`mono ${s.colTitle}`}>{t.ui.links}</p>
          {enlacesExternos.map((x) => (
            <a key={x.nombre} href={x.url} target="_blank" rel="noopener">{x.nombre}</a>
          ))}
        </div>
        <div className={s.col}>
          <p className={`mono ${s.colTitle}`}>{t.ui.contact}</p>
          <a href={`mailto:${persona.correo}`}>{persona.correo}</a>
          <a href={persona.telefono.href}>{persona.telefono.visible}</a>
        </div>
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
