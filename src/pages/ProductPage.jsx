import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories } from '../data/categories'
import { getProductBySlug, getProductsByCategory } from '../data/products'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { asset } from '../utils/asset'
import { getWhatsAppHref } from '../utils/whatsapp'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { Button } from '../components/ui/Button'
import { IconArrow, IconCheck, IconHive, IconHoneyPot, IconLeaf, IconShield, IconWhatsApp } from '../components/ui/Icons'
import { Price } from '../components/ui/Price'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Reveal } from '../components/ui/Reveal'
import { ProductGrid } from '../components/product/ProductGrid'
import { SectionHeading } from '../components/ui/SectionHeading'
import NotFoundPage from './NotFoundPage'

const benefitIcons = [IconLeaf, IconHive, IconShield]

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const { t, tv, formatPrice } = useLanguage()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    setQuantity(1)
  }, [slug])

  const description = product ? tv(product.longDescription) : ''
  const productTitle = product ? `${tv(product.name)} — ${tv(product.weight)}` : ''

  usePageMeta({
    title: product ? productTitle : t('notFound.seoTitle'),
    description,
    image: product?.image,
    type: 'product',
    path: `/produit/${slug}`,
    noindex: !product,
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: tv(product.name),
          description,
          image: `https://jasserbeee.tn${product.image}`,
          brand: { '@type': 'Brand', name: 'JasserBee' },
          category: tv(categories.find((item) => item.id === product.category)?.title ?? ''),
        }
      : null,
  })

  if (!product) return <NotFoundPage />

  const category = categories.find((item) => item.id === product.category)
  const unavailable = product.stock === 'outOfStock'
  const related = getProductsByCategory(product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, 3)

  const orderMessage = t('product.whatsappProductMessage', {
    name: tv(product.name),
    weight: tv(product.weight),
    quantity,
  })

  const stockLabel =
    product.stock === 'inStock'
      ? t('common.stockIn')
      : product.stock === 'outOfStock'
        ? t('common.stockOut')
        : t('common.stockOnRequest')

  const lineTotal = product.price != null ? formatPrice(product.price * quantity) : null

  return (
    <>
      <section className="section product-page" aria-labelledby="product-title">
        <div className="container">
          <Breadcrumbs
            className="product-page__breadcrumb"
            items={[
              { label: t('nav.home'), to: '/' },
              { label: t('product.breadcrumb'), to: '/boutique' },
              { label: tv(product.name) },
            ]}
          />

          <div className="product-detail">
            <Reveal className="product-detail__media">
              <span className="product-detail__frame" aria-hidden="true" />
              <img
                src={asset(product.image)}
                alt={tv(product.alt)}
                width="1200"
                height="900"
                fetchPriority="high"
                decoding="async"
              />
              <span className={`stock-pill stock-pill--${product.stock} product-detail__stock`.trim()}>
                <span className="stock-pill__dot" aria-hidden="true" />
                {stockLabel}
              </span>
            </Reveal>

            <div className="product-detail__info">
              {category ? (
                <Link className="product-detail__category" to={`/boutique?cat=${category.id}`}>
                  {tv(category.title)}
                </Link>
              ) : null}

              <h1 className="product-detail__title" id="product-title">
                {tv(product.name)}
              </h1>
              <p className="product-detail__tagline">{tv(product.tagline)}</p>

              <div className="product-detail__price-row">
                <Price value={product.price} size="lg" />
                {lineTotal && quantity > 1 ? (
                  <span className="product-detail__line-total">
                    {quantity} × {formatPrice(product.price)} = {lineTotal}
                  </span>
                ) : null}
              </div>

              <dl className="product-detail__meta">
                <div>
                  <dt>{t('product.weight')}</dt>
                  <dd>{tv(product.weight)}</dd>
                </div>
                <div>
                  <dt>{t('common.availability')}</dt>
                  <dd>{stockLabel}</dd>
                </div>
                {category ? (
                  <div>
                    <dt>{t('product.category')}</dt>
                    <dd>{tv(category.shortTitle)}</dd>
                  </div>
                ) : null}
              </dl>

              <p className="product-detail__description">{tv(product.description)}</p>

              <ul className="product-detail__benefits">
                {product.benefits.map((benefit, index) => {
                  const Icon = benefitIcons[index] ?? IconCheck
                  return (
                    <li key={benefit.fr}>
                      <span className="product-detail__benefit-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      {tv(benefit)}
                    </li>
                  )
                })}
              </ul>

              <div className="product-detail__purchase">
                <QuantityStepper value={quantity} onChange={setQuantity} label={t('common.quantity')} />
                <Button
                  onClick={() => addItem(product.id, quantity)}
                  size="lg"
                  icon={<IconArrow />}
                  disabled={unavailable}
                >
                  {t('common.addToCart')}
                </Button>
              </div>

              <Button
                href={getWhatsAppHref(orderMessage)}
                variant="whatsapp"
                size="lg"
                icon={<IconWhatsApp />}
                iconPosition="start"
                className="product-detail__whatsapp"
              >
                {t('common.orderWhatsApp')}
              </Button>

              <p className="product-detail__note">{t('product.orderNote')}</p>
              <p className="product-detail__price-note">{t('common.priceNote')}</p>
            </div>
          </div>

          <div className="product-panels">
            <Reveal className="product-panel">
              <h2 className="product-panel__title">{t('product.descriptionTitle')}</h2>
              <p>{tv(product.longDescription)}</p>
            </Reveal>
            <Reveal className="product-panel" delay={80}>
              <h2 className="product-panel__title">{t('product.storageTitle')}</h2>
              <p>{t('product.storageText')}</p>
            </Reveal>
            <Reveal className="product-panel" delay={160}>
              <h2 className="product-panel__title">{t('product.deliveryTitle')}</h2>
              <p>{t('product.deliveryText')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section related-section" aria-labelledby="related-title">
          <div className="container">
            <SectionHeading
              eyebrow={t('product.relatedEyebrow')}
              title={t('product.relatedTitle')}
              id="related-title"
            />
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}
    </>
  )
}
