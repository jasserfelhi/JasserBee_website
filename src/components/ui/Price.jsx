import { useLanguage } from '../../i18n/LanguageContext'

/** Affiche un prix en DT, ou « Prix sur demande » si le prix n'est pas renseigné. */
export function Price({ value, className = '', size = 'md' }) {
  const { t, formatPrice } = useLanguage()
  const formatted = formatPrice(value)

  return (
    <span
      className={`price price--${size} ${formatted ? '' : 'price--request'} ${className}`.trim()}
    >
      {formatted ?? t('common.priceOnRequest')}
    </span>
  )
}
