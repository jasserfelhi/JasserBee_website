import { Link } from 'react-router-dom'

/**
 * Bouton unique, utilisable en <button>, <Link> ou <a>.
 * `icon` accepte un nœud (ex. <IconArrow />).
 */
export function Button({
  children,
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon = null,
  iconPosition = 'end',
  className = '',
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      {iconPosition === 'start' && icon ? <span className="btn__icon">{icon}</span> : null}
      <span className="btn__label">{children}</span>
      {iconPosition === 'end' && icon ? <span className="btn__icon">{icon}</span> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    const isExternal = /^https?:\/\//i.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}
