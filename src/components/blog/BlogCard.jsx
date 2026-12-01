import { Link } from 'react-router-dom'
import { getBlogCategory } from '../../data/blog'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { IconArrow } from '../ui/Icons'

export function BlogCard({ post, featured = false }) {
  const { t, tv, formatDate } = useLanguage()
  const category = getBlogCategory(post.category)
  const url = `/blog/${post.slug}`

  return (
    <article className={`post-card ${featured ? 'post-card--featured' : ''}`.trim()}>
      <Link className="post-card__media" to={url} tabIndex={-1} aria-hidden="true">
        <img src={asset(post.image)} alt={tv(post.alt)} loading="lazy" decoding="async" />
        {featured ? <span className="post-card__badge">{t('blog.featured')}</span> : null}
      </Link>
      <div className="post-card__body">
        <div className="post-card__meta">
          {category ? <span className="post-card__category">{tv(category.label)}</span> : null}
          <span>{formatDate(post.date)}</span>
          <span>{t('blog.readingTime', { minutes: post.readingTime })}</span>
        </div>
        <h3 className="post-card__title">
          <Link to={url}>{tv(post.title)}</Link>
        </h3>
        <p className="post-card__excerpt">{tv(post.excerpt)}</p>
        <Link className="post-card__more" to={url}>
          {t('common.readMore')}
          <IconArrow />
        </Link>
      </div>
    </article>
  )
}
