import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { Button } from '../ui/Button'
import { IconArrow } from '../ui/Icons'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          src={asset('/images/sections/hero-honey.jpg')}
          alt={t('hero.imageAlt')}
          width="2000"
          height="1333"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <div className="honeycomb-decor hero__decor" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t('hero.eyebrow')}
          </span>
          <h1 className="hero__title" id="hero-title">
            {t('hero.title')}
          </h1>
          <p className="hero__subtitle">{t('hero.subtitle')}</p>
          <div className="hero__actions">
            <Button to="/boutique" size="lg" icon={<IconArrow />}>
              {t('hero.primary')}
            </Button>
            <Button to="/a-propos" size="lg" variant="light">
              {t('hero.secondary')}
            </Button>
          </div>
          <p className="hero__note">{t('hero.note')}</p>
        </div>

        <div className="hero__seal" aria-hidden="true">
          <span className="hero__seal-bee">🐝</span>
          <span className="hero__seal-top">{t('hero.sealTop')}</span>
          <strong className="hero__seal-value">{t('hero.sealValue')}</strong>
          <span className="hero__seal-bottom">{t('hero.sealBottom')}</span>
        </div>
      </div>

      <Link to="/#categories" className="hero__scroll" aria-label={t('hero.scroll')}>
        <span>{t('hero.scroll')}</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </Link>
    </section>
  )
}
