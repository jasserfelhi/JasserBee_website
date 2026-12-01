import { Link, useParams } from 'react-router-dom'
import { getBlogCategory, getPostBySlug, getRelatedPosts } from '../data/blog'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { asset } from '../utils/asset'
import { getWhatsAppHref } from '../utils/whatsapp'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { BlogCard } from '../components/blog/BlogCard'
import { Button } from '../components/ui/Button'
import { IconArrow, IconQuote, IconWhatsApp } from '../components/ui/Icons'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import NotFoundPage from './NotFoundPage'

function BodyBlock({ block, index }) {
  const { tv } = useLanguage()

  if (block.type === 'h2') {
    return <h2 className="article__heading">{tv(block.text)}</h2>
  }

  if (block.type === 'quote') {
    return (
      <blockquote className="article__quote">
        <IconQuote className="article__quote-icon" aria-hidden="true" />
        <p>{tv(block.text)}</p>
      </blockquote>
    )
  }

  if (block.type === 'list') {
    return (
      <ul className="article__list">
        {block.items.map((item) => (
          <li key={item.fr}>{tv(item)}</li>
        ))}
      </ul>
    )
  }

  return <p className="article__paragraph">{tv(block.text)}</p>
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const { t, tv, formatDate } = useLanguage()
  const category = post ? getBlogCategory(post.category) : null
  const related = post ? getRelatedPosts(post, 3) : []

  usePageMeta({
    title: post ? tv(post.title) : t('blog.notFound'),
    description: post ? tv(post.excerpt) : t('seo.blogDescription'),
    image: post?.image,
    type: 'article',
    path: `/blog/${slug}`,
    noindex: !post,
    jsonLd: post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: tv(post.title),
          description: tv(post.excerpt),
          image: `https://jasserbeee.tn${post.image}`,
          datePublished: post.date,
          articleSection: category ? tv(category.label) : undefined,
          author: { '@type': 'Person', name: 'Jasser Felhi' },
          publisher: { '@type': 'Organization', name: 'JasserBee' },
        }
      : null,
  })

  if (!post) return <NotFoundPage />

  const shareMessage = t('blog.shareMessage', { title: tv(post.title) })

  return (
    <>
      <article className="article" aria-labelledby="article-title">
        <div className="container article__header">
          <Breadcrumbs
            className="article__breadcrumb"
            items={[
              { label: t('nav.home'), to: '/' },
              { label: t('blog.breadcrumb'), to: '/blog' },
              { label: tv(post.title) },
            ]}
          />
          <div className="article__meta">
            {category ? <span className="article__category">{tv(category.label)}</span> : null}
            <span>{t('blog.publishedOn')} {formatDate(post.date)}</span>
            <span>{t('blog.readingTime', { minutes: post.readingTime })}</span>
          </div>
          <h1 className="article__title" id="article-title">
            {tv(post.title)}
          </h1>
          <p className="article__excerpt">{tv(post.excerpt)}</p>
          <p className="article__byline">
            {t('blog.by')} <strong>Jasser Felhi</strong>
          </p>
        </div>

        <div className="container article__cover">
          <img src={asset(post.image)} alt={tv(post.alt)} width="1600" height="1000" fetchPriority="high" decoding="async" />
        </div>

        <div className="container article__layout">
          <div className="article__body">
            {post.body.map((block, index) => (
              <BodyBlock key={`${post.id}-${index}`} block={block} index={index} />
            ))}

            <div className="article__footer">
              <Button
                href={getWhatsAppHref(shareMessage)}
                variant="whatsapp"
                icon={<IconWhatsApp />}
                iconPosition="start"
              >
                {t('blog.shareWhatsApp')}
              </Button>
              <Link className="article__back" to="/blog">
                {t('blog.backToBlog')}
                <IconArrow />
              </Link>
            </div>
          </div>

          <aside className="article__aside" aria-label={t('blog.related')}>
            <div className="article__aside-card">
              <span className="article__aside-bee" aria-hidden="true">
                🐝
              </span>
              <h2 className="article__aside-title">{t('blog.sidebarTitle')}</h2>
              <p>{t('blog.sidebarText')}</p>
              <Button to="/boutique" variant="secondary" size="sm" icon={<IconArrow />}>
                {t('home.products.cta')}
              </Button>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="section related-section" aria-labelledby="related-posts-title">
          <div className="container">
            <SectionHeading title={t('blog.related')} id="related-posts-title" />
            <div className="blog-grid">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 80} className="blog-grid__item">
                  <BlogCard post={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
