import { useLang } from '../i18n'
import { Section } from './Section'
import s from './Closing.module.css'

/** Cierre sin datos de contacto (versión para Upwork): un mensaje breve sobre el patrón del hero. */
export function Closing() {
  const { t } = useLang()
  const c = t.cierre
  return (
    <Section id="cierre" title={c.titulo} meta={t.ciudad} intro={c.intro}>
      <div className={s.stage} aria-hidden="true">
        <div className={s.pattern} />
      </div>
    </Section>
  )
}
