import { enlacesExternos, persona, secciones } from '../content'
import s from './Footer.module.css'

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.id}>
          <p className={s.name}>{persona.nombre}</p>
          <p className={s.muted}>Ingeniero de software full stack · Sector financiero · {persona.ciudad}</p>
          <p><a href={`mailto:${persona.correo}`}>{persona.correo}</a></p>
          <p><a href={persona.telefono.href}>{persona.telefono.visible}</a></p>
        </div>
        <nav className={s.col} aria-label="Secciones del sitio">
          <p className={s.colTitle}>Secciones</p>
          {secciones.map((x) => (
            <a key={x.id} href={`#${x.id}`}>{x.nombre}</a>
          ))}
        </nav>
        <div className={s.col}>
          <p className={s.colTitle}>Enlaces</p>
          {enlacesExternos.map((x) => (
            <a key={x.nombre} href={x.url} target="_blank" rel="noopener">{x.nombre}</a>
          ))}
        </div>
      </div>
      <p className={s.legal}>© {new Date().getFullYear()} {persona.nombre}</p>
    </footer>
  )
}
