import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'

/**
 * Emplacement du logo officiel JasserBee (fichier fourni, non modifié).
 * Le logo est posé sur une plaque blanche pour rester lisible partout.
 */
export function Logo({ className = '', variant = 'default', onClick }) {
  const { t } = useLanguage()

  return (
    <Link
      to="/"
      className={`brand brand--${variant} ${className}`.trim()}
      aria-label={`JasserBee — ${t('nav.home')}`}
      onClick={onClick}
    >
      <span className="brand__plate">
        <img
          src={asset(site.logo)}
          alt="JasserBee"
          width="1408"
          height="768"
          decoding="async"
          className="brand__img"
        />
      </span>
    </Link>
  )
}
