import { useState } from 'react'
import { gallery } from '../../data/gallery'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { Lightbox } from '../ui/Lightbox'
import { IconPlus } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function GallerySection({ compact = false }) {
  const { t, tv } = useLanguage()
  const [active, setActive] = useState(null)
  const items = compact ? gallery.slice(0, 6) : gallery

  return (
    <section className="section gallery-section" id="galerie" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading
          eyebrow={t('home.gallery.eyebrow')}
          title={t('home.gallery.title')}
          subtitle={t('home.gallery.subtitle')}
          id="gallery-title"
          action={<span className="section-hint">{t('home.gallery.hint')}</span>}
        />

        <div className="gallery-grid">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min(index, 5) * 60}
              className={`gallery-grid__item gallery-grid__item--${item.span}`}
            >
              <button
                type="button"
                className="gallery-item"
                onClick={() => setActive(index)}
                aria-label={`${t('common.openImage')} — ${tv(item.caption)}`}
              >
                <img src={asset(item.image)} alt={tv(item.alt)} loading="lazy" decoding="async" />
                <span className="gallery-item__overlay" aria-hidden="true">
                  <span className="gallery-item__caption">{tv(item.caption)}</span>
                  <span className="gallery-item__plus">
                    <IconPlus />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null ? (
        <Lightbox
          items={items}
          index={active}
          onClose={() => setActive(null)}
          onNavigate={(delta) =>
            setActive((current) => (current + delta + items.length) % items.length)
          }
        />
      ) : null}
    </section>
  )
}
