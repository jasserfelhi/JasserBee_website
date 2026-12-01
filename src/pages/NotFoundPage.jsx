import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { Button } from '../components/ui/Button'
import { IconArrow, IconCart } from '../components/ui/Icons'

export default function NotFoundPage() {
  const { t } = useLanguage()

  usePageMeta({
    title: t('notFound.seoTitle'),
    description: t('notFound.text'),
    path: '/404',
    noindex: true,
  })

  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      <div className="honeycomb-decor not-found__decor" aria-hidden="true" />
      <div className="container not-found__inner">
        <span className="not-found__code" aria-hidden="true">
          404
        </span>
        <span className="not-found__bee" aria-hidden="true">
          🐝
        </span>
        <h1 className="not-found__title" id="not-found-title">
          {t('notFound.title')}
        </h1>
        <p className="not-found__text">{t('notFound.text')}</p>
        <div className="not-found__actions">
          <Button to="/" size="lg" icon={<IconArrow />}>
            {t('notFound.cta')}
          </Button>
          <Button to="/boutique" size="lg" variant="secondary" icon={<IconCart />} iconPosition="start">
            {t('notFound.secondary')}
          </Button>
        </div>
      </div>
    </section>
  )
}
