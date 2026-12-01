import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import { getProductsByCategory } from '../../data/products'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { IconArrow } from '../ui/Icons'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function CategoryGrid() {
  const { t, tv } = useLanguage()

  return (
    <section className="section category-section" id="categories" aria-labelledby="categories-title">
      <div className="container">
        <SectionHeading
          eyebrow={t('home.categories.eyebrow')}
          title={t('home.categories.title')}
          subtitle={t('home.categories.subtitle')}
          id="categories-title"
          action={
            <Button to="/boutique" variant="ghost" icon={<IconArrow />}>
              {t('shop.allProducts')}
            </Button>
          }
        />

        <div className="category-grid">
          {categories.map((category, index) => {
            const count = getProductsByCategory(category.id).length
            return (
              <Reveal key={category.id} delay={index * 90} className="category-grid__item">
                <Link
                  to={`/boutique?cat=${category.id}`}
                  className={`category-card category-card--${index + 1}`}
                >
                  <img
                    src={asset(category.image)}
                    alt={tv(category.alt)}
                    loading="lazy"
                    decoding="async"
                    className="category-card__image"
                  />
                  <span className="category-card__veil" aria-hidden="true" />
                  <span className="category-card__content">
                    <span className="category-card__count">
                      {t('home.categories.count', { count })}
                    </span>
                    <span className="category-card__title">{tv(category.title)}</span>
                    <span className="category-card__description">{tv(category.description)}</span>
                    <span className="category-card__cta">
                      {t('home.categories.cta', { category: tv(category.shortTitle) })}
                      <IconArrow />
                    </span>
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
