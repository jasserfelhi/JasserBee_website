import { Reveal } from './Reveal'
import { Breadcrumbs } from './Breadcrumbs'
import { asset } from '../../utils/asset'

/** En-tête de page intérieure : texte + visuel, avec fil d'Ariane. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = '',
  breadcrumb,
  children,
  className = '',
}) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="honeycomb-decor page-hero__decor" aria-hidden="true" />
      <div className="container page-hero__grid">
        <Reveal className="page-hero__content">
          {breadcrumb ? <Breadcrumbs items={breadcrumb} className="page-hero__breadcrumb" /> : null}
          {eyebrow ? (
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {eyebrow}
            </span>
          ) : null}
          <h1 className="page-hero__title">{title}</h1>
          {subtitle ? <p className="page-hero__subtitle">{subtitle}</p> : null}
          {children ? <div className="page-hero__actions">{children}</div> : null}
        </Reveal>
        {image ? (
          <Reveal className="page-hero__media" delay={140}>
            <span className="page-hero__media-frame" aria-hidden="true" />
            <img src={asset(image)} alt={imageAlt} loading="eager" decoding="async" />
            <span className="page-hero__stamp" aria-hidden="true">
              🐝
            </span>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
