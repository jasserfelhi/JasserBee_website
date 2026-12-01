import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import { useCart } from '../../context/CartContext'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { getWhatsAppHref } from '../../utils/whatsapp'
import { IconArrow, IconPlus, IconWhatsApp } from '../ui/Icons'
import { Price } from '../ui/Price'

const stockKeys = {
  inStock: 'common.stockIn',
  onRequest: 'common.stockOnRequest',
  outOfStock: 'common.stockOut',
}

export function ProductCard({ product }) {
  const { t, tv } = useLanguage()
  const { addItem } = useCart()
  const category = categories.find((item) => item.id === product.category)
  const productUrl = `/produit/${product.slug}`
  const unavailable = product.stock === 'outOfStock'

  const orderMessage = t('product.whatsappProductMessage', {
    name: tv(product.name),
    weight: tv(product.weight),
    quantity: 1,
  })

  return (
    <article className={`product-card ${unavailable ? 'is-unavailable' : ''}`.trim()}>
      <div className="product-card__media">
        <Link to={productUrl} className="product-card__image-link" tabIndex={-1} aria-hidden="true">
          <img
            src={asset(product.image)}
            alt={tv(product.alt)}
            loading="lazy"
            decoding="async"
            className="product-card__image"
          />
        </Link>
        <span className={`stock-pill stock-pill--${product.stock}`.trim()}>
          <span className="stock-pill__dot" aria-hidden="true" />
          {t(stockKeys[product.stock] ?? 'common.stockOnRequest')}
        </span>
        <button
          type="button"
          className="product-card__quick-add"
          onClick={() => addItem(product.id, 1)}
          disabled={unavailable}
          aria-label={`${t('common.addToCart')} — ${tv(product.name)}`}
          title={t('common.addToCart')}
        >
          <IconPlus />
        </button>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{category ? tv(category.shortTitle) : ''}</span>
        <h3 className="product-card__title">
          <Link to={productUrl}>{tv(product.name)}</Link>
        </h3>
        <p className="product-card__tagline">{tv(product.tagline)}</p>

        <div className="product-card__footer">
          <div className="product-card__price">
            <Price value={product.price} />
            <span className="product-card__weight">{tv(product.weight)}</span>
          </div>
          <div className="product-card__actions">
            <a
              className="product-card__order"
              href={getWhatsAppHref(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('common.orderWhatsApp')} — ${tv(product.name)}`}
              title={t('common.orderWhatsApp')}
            >
              <IconWhatsApp />
            </a>
            <Link className="product-card__link" to={productUrl}>
              {t('common.viewProduct')}
              <IconArrow />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
