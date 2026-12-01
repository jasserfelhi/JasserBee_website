import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories } from '../data/categories'
import { getProductsByCategory, products } from '../data/products'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { normalizeText } from '../utils/text'
import { PageHero } from '../components/ui/PageHero'
import { ProductGrid } from '../components/product/ProductGrid'
import { Button } from '../components/ui/Button'
import { IconChevronDown, IconClose, IconSearch } from '../components/ui/Icons'

export default function ShopPage() {
  const { t, tv, lang } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const rawCategory = searchParams.get('cat') || 'all'
  const category = categories.some((item) => item.id === rawCategory) ? rawCategory : 'all'
  const query = searchParams.get('q') || ''
  const sort = searchParams.get('sort') || 'featured'

  usePageMeta({
    title: t('seo.shopTitle'),
    description: t('seo.shopDescription'),
    image: '/images/products/category-honey.jpg',
    path: '/boutique',
  })

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    const isDefault =
      !value || value === 'all' || (key === 'q' && value.trim() === '') || (key === 'sort' && value === 'featured')
    if (isDefault) next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  function resetFilters() {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const filteredProducts = useMemo(() => {
    let list = getProductsByCategory(category)
    const needle = normalizeText(query)
    if (needle) {
      list = list.filter((product) => {
        const haystack = normalizeText(
          [
            tv(product.name),
            tv(product.tagline),
            tv(product.description),
            product.name.ar,
            product.name.fr,
            product.description.ar,
            product.description.fr,
          ].join(' '),
        )
        return haystack.includes(needle)
      })
    }

    const sorted = [...list]
    const locale = lang === 'ar' ? 'ar' : 'fr'
    if (sort === 'name') sorted.sort((a, b) => tv(a.name).localeCompare(tv(b.name), locale))
    if (sort === 'priceAsc') sorted.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
    if (sort === 'priceDesc') sorted.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity))
    return sorted
  }, [category, query, sort, tv, lang])

  const hasFilters = category !== 'all' || query.trim() !== '' || sort !== 'featured'

  return (
    <>
      <PageHero
        eyebrow={t('shop.eyebrow')}
        title={t('shop.title')}
        subtitle={t('shop.subtitle')}
        image="/images/products/category-honey.jpg"
        imageAlt={tv(categories[0].alt)}
        breadcrumb={[
          { label: t('nav.home'), to: '/' },
          { label: t('shop.breadcrumb') },
        ]}
      />

      <section className="section shop-section" aria-label={t('shop.title')}>
        <div className="container">
          <div className="shop-toolbar">
            <div className="shop-search">
              <label className="sr-only" htmlFor="shop-search">
                {t('shop.searchLabel')}
              </label>
              <IconSearch className="shop-search__icon" aria-hidden="true" />
              <input
                id="shop-search"
                className="shop-search__input"
                type="search"
                value={query}
                placeholder={t('shop.searchPlaceholder')}
                onChange={(event) => updateParam('q', event.target.value)}
              />
              {query ? (
                <button
                  type="button"
                  className="shop-search__clear"
                  onClick={() => updateParam('q', '')}
                  aria-label={t('common.reset')}
                >
                  <IconClose />
                </button>
              ) : null}
            </div>

            <div className="shop-sort">
              <label htmlFor="shop-sort">{t('shop.sortLabel')}</label>
              <div className="select-wrap">
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(event) => updateParam('sort', event.target.value)}
                >
                  <option value="featured">{t('shop.sortFeatured')}</option>
                  <option value="name">{t('shop.sortName')}</option>
                  <option value="priceAsc">{t('shop.sortPriceAsc')}</option>
                  <option value="priceDesc">{t('shop.sortPriceDesc')}</option>
                </select>
                <IconChevronDown className="select-wrap__icon" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="shop-filters" role="group" aria-label={t('shop.categoriesAria')}>
            <button
              type="button"
              className={`filter-chip ${category === 'all' ? 'is-active' : ''}`.trim()}
              onClick={() => updateParam('cat', 'all')}
              aria-pressed={category === 'all'}
            >
              {t('shop.allProducts')}
              <span className="filter-chip__count">{products.length}</span>
            </button>
            {categories.map((item) => {
              const count = getProductsByCategory(item.id).length
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-chip ${category === item.id ? 'is-active' : ''}`.trim()}
                  onClick={() => updateParam('cat', item.id)}
                  aria-pressed={category === item.id}
                >
                  {tv(item.title)}
                  <span className="filter-chip__count">{count}</span>
                </button>
              )
            })}
          </div>

          <div className="shop-results">
            <p className="shop-results__count" aria-live="polite">
              {t('shop.resultsLabel', { count: filteredProducts.length })}
            </p>
            {hasFilters ? (
              <button type="button" className="shop-results__reset" onClick={resetFilters}>
                {t('common.reset')}
                <IconClose />
              </button>
            ) : null}
          </div>

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon" aria-hidden="true">
                🐝
              </span>
              <h2 className="empty-state__title">{t('shop.emptyTitle')}</h2>
              <p className="empty-state__text">{t('shop.emptyText')}</p>
              <Button onClick={resetFilters} variant="secondary">
                {t('shop.reset')}
              </Button>
            </div>
          )}

          <p className="section-note">{t('shop.priceNotice')}</p>
        </div>
      </section>
    </>
  )
}
