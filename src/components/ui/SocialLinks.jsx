import { site } from '../../data/site'
import { socialIcons } from './Icons'

export function SocialLinks({ className = '', size = 'md', showHandles = false }) {
  return (
    <ul className={`social-links social-links--${size} ${className}`.trim()}>
      {site.socials.map((social) => {
        const Icon = socialIcons[social.id]
        return (
          <li key={social.id}>
            <a
              className="social-link"
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} — ${social.handle}`}
              title={`${social.label} — ${social.handle}`}
            >
              {Icon ? <Icon /> : null}
              {showHandles ? <span>{social.handle}</span> : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
