import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { getWhatsAppHref } from '../../utils/whatsapp'
import { Button } from '../ui/Button'
import { IconWhatsApp } from '../ui/Icons'

export function CtaBand() {
  const { t } = useLanguage()
  const href = getWhatsAppHref(t('common.whatsappFabMessage'))

  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="cta-band__media">
        <img src={asset('/images/sections/cta-jars.jpg')} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="cta-band__veil" aria-hidden="true" />
      <div className="honeycomb-decor cta-band__decor" aria-hidden="true" />

      <div className="container cta-band__inner">
        <div className="cta-band__content">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t('home.cta.eyebrow')}
          </span>
          <h2 className="cta-band__title" id="cta-title">
            {t('home.cta.title')}
          </h2>
          <p className="cta-band__text">{t('home.cta.text')}</p>
        </div>
        <div className="cta-band__actions">
          <Button
            href={href}
            size="lg"
            variant="whatsapp"
            icon={<IconWhatsApp />}
            iconPosition="start"
          >
            {t('home.cta.primary')}
          </Button>
          <Button to="/boutique" size="lg" variant="light">
            {t('home.cta.secondary')}
          </Button>
        </div>
      </div>
    </section>
  )
}
