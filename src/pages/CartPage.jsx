import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { asset } from '../utils/asset'
import { getWhatsAppHref } from '../utils/whatsapp'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { Button } from '../components/ui/Button'
import { IconArrow, IconCart, IconTrash, IconWhatsApp } from '../components/ui/Icons'
import { Price } from '../components/ui/Price'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Reveal } from '../components/ui/Reveal'

const emptyForm = { name: '', phone: '', city: '', note: '' }

export default function CartPage() {
  const { t, tv, formatPrice } = useLanguage()
  const { detailedItems, count, subtotal, hasUnpriced, isEmpty, maxQuantity, setQuantity, removeItem, clearCart } =
    useCart()
  const [form, setForm] = useState(emptyForm)

  usePageMeta({
    title: t('seo.cartTitle'),
    description: t('seo.cartDescription'),
    path: '/panier',
    noindex: true,
  })

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const totalLabel = hasUnpriced ? t('cart.totalOnRequest') : formatPrice(subtotal)

  function buildOrderMessage() {
    const lines = [t('cart.orderIntro'), '', t('cart.orderItemsTitle')]

    detailedItems.forEach((item) => {
      const price = item.product.price != null ? formatPrice(item.product.price) : t('common.priceOnRequest')
      lines.push(
        `• ${tv(item.product.name)} (${tv(item.product.weight)}) × ${item.quantity} — ${price}`,
      )
    })

    lines.push('', `${t('cart.orderTotal')}: ${totalLabel}`)

    const customer = [
      form.name ? `${t('cart.name')}: ${form.name}` : '',
      form.phone ? `${t('cart.phone')}: ${form.phone}` : '',
      form.city ? `${t('cart.city')}: ${form.city}` : '',
    ].filter(Boolean)

    if (customer.length || form.note.trim()) {
      lines.push('', t('cart.orderCustomerTitle'), ...customer)
      if (form.note.trim()) lines.push(`${t('cart.note')}: ${form.note.trim()}`)
    }

    lines.push('', t('cart.orderClosing'))
    return lines.join('\n')
  }

  const whatsappHref = getWhatsAppHref(buildOrderMessage())

  if (isEmpty) {
    return (
      <section className="section cart-page" aria-labelledby="cart-empty-title">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: '/' },
              { label: t('cart.breadcrumb') },
            ]}
          />
          <div className="empty-state empty-state--cart">
            <span className="empty-state__icon" aria-hidden="true">
              <IconCart />
            </span>
            <h1 className="empty-state__title" id="cart-empty-title">
              {t('cart.emptyTitle')}
            </h1>
            <p className="empty-state__text">{t('cart.emptyText')}</p>
            <Button to="/boutique" size="lg" icon={<IconArrow />}>
              {t('cart.emptyCta')}
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section cart-page" aria-labelledby="cart-title">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: t('nav.home'), to: '/' },
            { label: t('cart.breadcrumb') },
          ]}
        />

        <header className="cart-page__header">
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t('cart.eyebrow')}
          </span>
          <h1 className="cart-page__title" id="cart-title">
            {t('cart.title')}
          </h1>
          <p className="cart-page__subtitle">{t('cart.subtitle')}</p>
          <p className="cart-page__count">{t('cart.itemsLabel', { count })}</p>
        </header>

        <div className="cart-layout">
          <div className="cart-items">
            {detailedItems.map((item, index) => {
              const lineTotal = item.product.price != null ? formatPrice(item.product.price * item.quantity) : null
              return (
                <Reveal key={item.id} className="cart-item" delay={Math.min(index, 5) * 60}>
                  <Link className="cart-item__media" to={`/produit/${item.product.slug}`} tabIndex={-1} aria-hidden="true">
                    <img src={asset(item.product.image)} alt={tv(item.product.alt)} loading="lazy" decoding="async" />
                  </Link>

                  <div className="cart-item__info">
                    <span className="cart-item__weight">{tv(item.product.weight)}</span>
                    <h2 className="cart-item__name">
                      <Link to={`/produit/${item.product.slug}`}>{tv(item.product.name)}</Link>
                    </h2>
                    <Price value={item.product.price} size="sm" />
                  </div>

                  <div className="cart-item__controls">
                    <QuantityStepper
                      value={item.quantity}
                      onChange={(next) => setQuantity(item.id, next)}
                      max={maxQuantity}
                      size="sm"
                      label={tv(item.product.name)}
                    />
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id)}
                      aria-label={t('cart.removeItem', { name: tv(item.product.name) })}
                    >
                      <IconTrash />
                      <span>{t('common.remove')}</span>
                    </button>
                  </div>

                  <div className="cart-item__total">
                    {lineTotal ? (
                      <span>{lineTotal}</span>
                    ) : (
                      <span className="cart-item__total-request">{t('common.priceOnRequest')}</span>
                    )}
                  </div>
                </Reveal>
              )
            })}

            <button type="button" className="cart-items__clear" onClick={clearCart}>
              <IconTrash />
              {t('cart.clear')}
            </button>
          </div>

          <aside className="cart-summary" aria-labelledby="cart-summary-title">
            <h2 className="cart-summary__title" id="cart-summary-title">
              {t('cart.summaryTitle')}
            </h2>

            <dl className="cart-summary__list">
              <div>
                <dt>{t('cart.subtotal')}</dt>
                <dd>{hasUnpriced ? t('cart.totalOnRequest') : formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>{t('cart.shippingLabel')}</dt>
                <dd>{t('cart.shippingValue')}</dd>
              </div>
              <div className="cart-summary__total">
                <dt>{t('cart.total')}</dt>
                <dd>{totalLabel}</dd>
              </div>
            </dl>

            <p className="cart-summary__note">{t('cart.priceNote')}</p>

            <form className="order-form" onSubmit={(event) => event.preventDefault()}>
              <div className="order-form__head">
                <h3>{t('cart.orderTitle')}</h3>
                <p>{t('cart.orderText')}</p>
              </div>

              <div className="field">
                <label htmlFor="cart-name">{t('cart.name')}</label>
                <input
                  id="cart-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t('cart.namePlaceholder')}
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="cart-phone">{t('cart.phone')}</label>
                  <input
                    id="cart-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={t('cart.phonePlaceholder')}
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="cart-city">{t('cart.city')}</label>
                  <input
                    id="cart-city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder={t('cart.cityPlaceholder')}
                    value={form.city}
                    onChange={(event) => updateField('city', event.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="cart-note">
                  {t('cart.note')} <span className="field__optional">({t('common.optional')})</span>
                </label>
                <textarea
                  id="cart-note"
                  rows="3"
                  placeholder={t('cart.notePlaceholder')}
                  value={form.note}
                  onChange={(event) => updateField('note', event.target.value)}
                />
              </div>

              <Button
                href={whatsappHref}
                variant="whatsapp"
                size="lg"
                icon={<IconWhatsApp />}
                iconPosition="start"
                className="order-form__submit"
              >
                {t('cart.send')}
              </Button>
              <p className="order-form__note">{t('cart.whatsappNote')}</p>
            </form>

            <Link className="cart-summary__continue" to="/boutique">
              <IconArrow />
              {t('common.continueShopping')}
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
