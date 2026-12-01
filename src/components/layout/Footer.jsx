import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import { navLinks, site } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { getWhatsAppHref } from '../../utils/whatsapp'
import { Button } from '../ui/Button'
import { IconArrow, IconGlobe, IconMapPin, IconWhatsApp } from '../ui/Icons'
import { Logo } from '../ui/Logo'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  const { t, tv } = useLanguage()
  const year = new Date().getFullYear()
  const whatsappHref = getWhatsAppHref(t('common.whatsappFabMessage'))

  return (
    <footer className="site-footer">
      <div className="honeycomb-decor site-footer__decor" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="footer" />
          <p className="footer__about">{t('footer.about')}</p>
          <p className="footer__slogan">{tv(site.slogan)}</p>
          <SocialLinks size="sm" />
        </div>

        <nav className="footer__column" aria-label={t('footer.quickLinks')}>
          <h2 className="footer__title">{t('footer.quickLinks')}</h2>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link to={link.to}>
                  <span className="footer__link-mark" aria-hidden="true" />
                  {t(`nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__column" aria-label={t('footer.categories')}>
          <h2 className="footer__title">{t('footer.categories')}</h2>
          <ul className="footer__links">
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/boutique?cat=${category.id}`}>
                  <span className="footer__link-mark" aria-hidden="true" />
                  {tv(category.title)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/blog">
                <span className="footer__link-mark" aria-hidden="true" />
                {t('nav.blog')}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="footer__column footer__contact">
          <h2 className="footer__title">{t('footer.contact')}</h2>
          <ul className="footer__contact-list">
            <li>
              <IconWhatsApp />
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                {t('common.whatsapp')}
              </a>
            </li>
            <li>
              <IconGlobe />
              <a href={site.url} target="_blank" rel="noopener noreferrer">
                {site.domain}
              </a>
            </li>
            <li>
              <IconMapPin />
              <span>{tv(site.location)}</span>
            </li>
          </ul>
          <Button
            href={whatsappHref}
            variant="whatsapp"
            size="sm"
            icon={<IconWhatsApp />}
            iconPosition="start"
            className="footer__cta"
          >
            {t('footer.whatsappCta')}
          </Button>
          <SocialLinks className="footer__socials-mobile" size="sm" />
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>{t('footer.copyright', { year })}</p>
          <p className="footer__disclaimer">{t('footer.disclaimer')}</p>
          <button
            type="button"
            className="footer__top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            {t('footer.backTop')}
            <IconArrow className="footer__top-icon" />
          </button>
        </div>
        <div className="container footer__made">
          <span>{t('footer.made')}</span>
        </div>
      </div>
    </footer>
  )
}
