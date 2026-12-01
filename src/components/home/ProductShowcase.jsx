import { getFeaturedProducts } from '../../data/products'
import { useLanguage } from '../../i18n/LanguageContext'
import { Button } from '../ui/Button'
import { IconArrow } from '../ui/Icons'
import { ProductGrid } from '../product/ProductGrid'
import { SectionHeading } from '../ui/SectionHeading'

export function ProductShowcase() {
  const { t } = useLanguage()
  const products = getFeaturedProducts()

  return (
    <section className="section products-section" id="produits" aria-labelledby="products-title">
      <div className="container">
        <SectionHeading
          eyebrow={t('home.products.eyebrow')}
          title={t('home.products.title')}
          subtitle={t('home.products.subtitle')}
          id="products-title"
          action={
            <Button to="/boutique" variant="ghost" icon={<IconArrow />}>
              {t('home.products.cta')}
            </Button>
          }
        />
        <ProductGrid products={products} />
        <p className="section-note">{t('shop.priceNotice')}</p>
      </div>
    </section>
  )
}
