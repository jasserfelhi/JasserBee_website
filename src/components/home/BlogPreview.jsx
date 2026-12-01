import { posts } from '../../data/blog'
import { useLanguage } from '../../i18n/LanguageContext'
import { Button } from '../ui/Button'
import { IconArrow } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { BlogCard } from '../blog/BlogCard'

export function BlogPreview() {
  const { t } = useLanguage()
  const latest = posts.slice(0, 3)

  return (
    <section className="section blog-preview" aria-labelledby="blog-preview-title">
      <div className="container">
        <SectionHeading
          eyebrow={t('home.blog.eyebrow')}
          title={t('home.blog.title')}
          subtitle={t('home.blog.subtitle')}
          id="blog-preview-title"
          action={
            <Button to="/blog" variant="ghost" icon={<IconArrow />}>
              {t('home.blog.cta')}
            </Button>
          }
        />
        <div className="blog-preview__grid">
          {latest.map((post, index) => (
            <Reveal key={post.id} delay={index * 80} className="blog-preview__item">
              <BlogCard post={post} featured={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
