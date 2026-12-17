import { enlacesExternos, persona, secciones } from '../content'
import { Arrow } from './Arrow'
import s from './Footer.module.css'

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.id}>
          <p className={s.name}>{persona.nombre}</p>
          <p className={s.muted}>{persona.rolCorto} · Sector financiero · {persona.ciudad}</p>
        </div>
        <nav className={s.col} aria-label="Secciones del sitio">
          <p className={`mono ${s.colTitle}`}>Secciones</p>
          {secciones.map((x) => (
            <a key={x.id} href={`#${x.id}`}>{x.nombre}</a>
          ))}
        </nav>
        <div className={s.col}>
          <p className={`mono ${s.colTitle}`}>Enlaces</p>
          {enlacesExternos.map((x) => (
            <a key={x.nombre} href={x.url} target="_blank" rel="noopener">{x.nombre}</a>
          ))}
        </div>
        <div className={s.col}>
          <p className={`mono ${s.colTitle}`}>Contacto</p>
          <a href={`mailto:${persona.correo}`}>{persona.correo}</a>
          <a href={persona.telefono.href}>{persona.telefono.visible}</a>
        </div>
      </div>
      <div className={s.bottom}>
        <p className="mono">© {new Date().getFullYear()} {persona.nombre}</p>
        <a href="#inicio" className={`mono ${s.top}`}>
          Volver arriba <Arrow dir="up" />
        </a>
      </div>
    </footer>
  )
}
