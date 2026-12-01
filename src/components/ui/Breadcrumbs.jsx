import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

/** Fil d'Ariane : [{ label, to }]. Le dernier élément est la page courante. */
export function Breadcrumbs({ items = [], className = '' }) {
  const { t } = useLanguage()

  return (
    <nav className={`breadcrumbs ${className}`.trim()} aria-label={t('about.breadcrumbAria')}>
      <ol className="breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li className="breadcrumbs__item" key={`${item.label}-${index}`}>
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
