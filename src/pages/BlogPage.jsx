import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { blogCategories, posts } from '../data/blog'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero } from '../components/ui/PageHero'
import { BlogCard } from '../components/blog/BlogCard'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { IconClose } from '../components/ui/Icons'

export default function BlogPage() {
  const { t, tv } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const rawCategory = searchParams.get('cat') || 'all'
  const activeCategory = blogCategories.some((item) => item.id === rawCategory) ? rawCategory : 'all'

  usePageMeta({
    title: t('seo.blogTitle'),
    description: t('seo.blogDescription'),
    image: '/images/real/blog-ruche.jpg',
    path: '/blog',
  })

  const filtered = useMemo(
    () => (activeCategory === 'all' ? posts : posts.filter((post) => post.category === activeCategory)),
    [activeCategory],
  )

  const [featured, ...rest] = filtered

  function selectCategory(id) {
    const next = new URLSearchParams(searchParams)
    if (id === 'all') next.delete('cat')
    else next.set('cat', id)
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <PageHero
        eyebrow={t('blog.eyebrow')}
        title={t('blog.title')}
        subtitle={t('blog.subtitle')}
        image="/images/real/blog-ruche.jpg"
        imageAlt={tv(posts[0].alt)}
        breadcrumb={[
          { label: t('nav.home'), to: '/' },
          { label: t('blog.breadcrumb') },
        ]}
      />

      <section className="section blog-page" aria-label={t('blog.title')}>
        <div className="container">
          <div className="blog-filters" role="group" aria-label={t('blog.categoryFilter')}>
            <button
              type="button"
              className={`filter-chip ${activeCategory === 'all' ? 'is-active' : ''}`.trim()}
              onClick={() => selectCategory('all')}
              aria-pressed={activeCategory === 'all'}
            >
              {t('blog.all')}
              <span className="filter-chip__count">{posts.length}</span>
            </button>
            {blogCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`filter-chip ${activeCategory === category.id ? 'is-active' : ''}`.trim()}
                onClick={() => selectCategory(category.id)}
                aria-pressed={activeCategory === category.id}
              >
                {tv(category.label)}
                <span className="filter-chip__count">
                  {posts.filter((post) => post.category === category.id).length}
                </span>
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <>
              <Reveal className="blog-featured">
                <BlogCard post={featured} featured />
              </Reveal>

              {rest.length > 0 ? (
                <div className="blog-grid">
                  {rest.map((post, index) => (
                    <Reveal key={post.id} delay={Math.min(index, 4) * 70} className="blog-grid__item">
                      <BlogCard post={post} />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon" aria-hidden="true">
                🐝
              </span>
              <h2 className="empty-state__title">{t('shop.emptyTitle')}</h2>
              <p className="empty-state__text">{t('blog.empty')}</p>
              <Button variant="secondary" onClick={() => selectCategory('all')} icon={<IconClose />}>
                {t('blog.all')}
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
