import { site } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { Button } from '../ui/Button'
import { IconArrow, IconQuote } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function StorySection() {
  const { t } = useLanguage()

  return (
    <section className="section story-section" id="histoire" aria-labelledby="story-title">
      <div className="container story-section__grid">
        <Reveal className="story-section__media">
          <div className="story-section__photo">
            <img
              src={asset(site.founderPhoto)}
              alt={t('about.founderAlt')}
              loading="lazy"
              decoding="async"
            />
            <span className="story-section__caption">{t('home.story.caption')}</span>
          </div>
          <div className="story-section__accent" aria-hidden="true">
            <img src={asset('/images/real/story-atelier.jpg')} alt={t('home.story.accentAlt')} loading="lazy" decoding="async" />
          </div>
          <span className="story-section__stamp" aria-hidden="true">
            🐝
          </span>
        </Reveal>

        <div className="story-section__content">
          <SectionHeading
            eyebrow={t('home.story.eyebrow')}
            title={t('home.story.title')}
            id="story-title"
          />
          <p className="story-section__lead">{t('home.story.lead')}</p>
          <p>{t('home.story.p1')}</p>
          <p>{t('home.story.p2')}</p>

          <blockquote className="story-section__quote">
            <IconQuote className="story-section__quote-icon" aria-hidden="true" />
            <p>{t('home.story.quote')}</p>
          </blockquote>

          <div className="story-section__footer">
            <div className="signature">
              <span className="signature__name">{site.founder}</span>
              <span className="signature__role">{t('home.story.founderRole')}</span>
            </div>
            <Button to="/a-propos" variant="secondary" icon={<IconArrow />}>
              {t('home.story.cta')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
