export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  tone = 'dark',
  action = null,
  id,
  as: Heading = 'h2',
  className = '',
}) {
  return (
    <div className={`section-heading section-heading--${align} section-heading--${tone} ${className}`.trim()}>
      <div className="section-heading__text">
        {eyebrow ? (
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {eyebrow}
          </span>
        ) : null}
        {title ? (
          <Heading className="section-heading__title" id={id}>
            {title}
          </Heading>
        ) : null}
        {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
      </div>
      {action ? <div className="section-heading__action">{action}</div> : null}
    </div>
  )
}
