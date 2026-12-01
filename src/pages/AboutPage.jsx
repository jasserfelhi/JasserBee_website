import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { asset } from '../utils/asset'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { SocialLinks } from '../components/ui/SocialLinks'
import { GallerySection } from '../components/home/GallerySection'
import { CtaBand } from '../components/home/CtaBand'
import { IconArrow, IconHive, IconHeart, IconLeaf, IconQuote, IconShield, IconSparkle } from '../components/ui/Icons'

const valueIcons = [IconSparkle, IconLeaf, IconShield, IconHeart, IconHive, IconArrow]

export default function AboutPage() {
  const { t, tv } = useLanguage()

  usePageMeta({
    title: t('seo.aboutTitle'),
    description: t('seo.aboutDescription'),
    image: '/images/real/rucher-jasser.jpg',
    path: '/a-propos',
  })

  return (
    <>
      <PageHero
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        subtitle={t('about.subtitle')}
        image="/images/real/rucher-jasser.jpg"
        imageAlt={t('about.heroAlt')}
        breadcrumb={[
          { label: t('nav.home'), to: '/' },
          { label: t('about.breadcrumb') },
        ]}
      />

      <section className="section about-intro" aria-labelledby="about-intro-title">
        <div className="container about-intro__grid">
          <Reveal className="about-intro__media">
            <div className="about-intro__photo">
              <img src={asset('/images/real/atelier-jasser.jpg')} alt={t('about.atelierAlt')} loading="lazy" decoding="async" />
            </div>
            <div className="about-intro__badge">
              <span aria-hidden="true">🐝</span>
              {tv(site.slogan)}
            </div>
          </Reveal>

          <div className="about-intro__content">
            <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.introTitle')} id="about-intro-title" />
            <p className="about-intro__lead">{t('about.p1')}</p>
            <p>{t('about.p2')}</p>

            <blockquote className="about-intro__quote">
              <IconQuote className="about-intro__quote-icon" aria-hidden="true" />
              <p>{t('about.quote')}</p>
            </blockquote>

            <div className="about-intro__footer">
              <div className="signature">
                <span className="signature__name">{t('about.signature')}</span>
                <span className="signature__role">{t('about.role')}</span>
              </div>
              <Button to="/contact" variant="secondary" icon={<IconArrow />}>
                {t('about.ctaButton')}
              </Button>
            </div>
            <SocialLinks className="about-intro__socials" size="sm" />
          </div>
        </div>
      </section>

      <section className="section values-section" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            eyebrow={t('about.eyebrow')}
            title={t('about.valuesTitle')}
            subtitle={t('about.valuesSubtitle')}
            align="center"
            id="values-title"
          />
          <div className="values-grid">
            {t('about.values').map((value, index) => {
              const Icon = valueIcons[index] ?? IconLeaf
              return (
                <Reveal as="article" className="value-card" key={value.title} delay={index * 70}>
                  <span className="value-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__text">{value.text}</p>
                  <span className="value-card__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section journey-section" aria-labelledby="journey-title">
        <div className="container">
          <SectionHeading
            eyebrow={t('about.eyebrow')}
            title={t('about.journeyTitle')}
            subtitle={t('about.journeySubtitle')}
            id="journey-title"
          />
          <ol className="journey">
            {t('about.journey').map((step, index) => (
              <Reveal as="li" className="journey__step" key={step.title} delay={index * 90}>
                <span className="journey__dot" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="journey__title">{step.title}</h3>
                <p className="journey__text">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <GallerySection compact />
      <CtaBand />
    </>
  )
}
