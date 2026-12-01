import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { IconHeart, IconHive, IconLeaf, IconShield } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const icons = [IconLeaf, IconHive, IconHeart, IconShield]

export function WhySection() {
  const { t } = useLanguage()
  const items = t('home.why.items')

  return (
    <section className="section why-section" aria-labelledby="why-title">
      <div className="container why-section__grid">
        <Reveal className="why-section__media">
          <div className="why-section__media-inner">
            <img
              src={asset('/images/real/inspection-cadre.jpg')}
              alt={t('home.why.imageAlt')}
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="why-section__badge">
            <span aria-hidden="true">🐝</span>
            {t('home.why.badge')}
          </span>
          <span className="why-section__ring" aria-hidden="true" />
        </Reveal>

        <div className="why-section__content">
          <SectionHeading
            eyebrow={t('home.why.eyebrow')}
            title={t('home.why.title')}
            subtitle={t('home.why.subtitle')}
            id="why-title"
          />
          <ul className="why-list">
            {Array.isArray(items)
              ? items.map((item, index) => {
                  const Icon = icons[index] ?? IconLeaf
                  return (
                    <Reveal as="li" key={item.title} delay={index * 80} className="why-item">
                      <span className="why-item__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <div>
                        <h3 className="why-item__title">{item.title}</h3>
                        <p className="why-item__text">{item.text}</p>
                      </div>
                    </Reveal>
                  )
                })
              : null}
          </ul>
        </div>
      </div>
    </section>
  )
}
