import { useLanguage } from '../../i18n/LanguageContext'
import { getWhatsAppHref } from '../../utils/whatsapp'
import { IconWhatsApp } from '../ui/Icons'

export function WhatsAppFab() {
  const { t } = useLanguage()
  const href = getWhatsAppHref(t('common.whatsappFabMessage'))

  return (
    <a
      className="whatsapp-fab"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('common.whatsappFabLabel')}
    >
      <span className="whatsapp-fab__icon" aria-hidden="true">
        <IconWhatsApp />
      </span>
      <span className="whatsapp-fab__label">{t('common.whatsappFabLabel')}</span>
    </a>
  )
}
