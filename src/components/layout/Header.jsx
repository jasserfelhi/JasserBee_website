import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/site'
import { useCart } from '../../context/CartContext'
import { useLanguage } from '../../i18n/LanguageContext'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { Button } from '../ui/Button'
import { IconArrow, IconCart, IconClose, IconMenu } from '../ui/Icons'
import { Logo } from '../ui/Logo'
import { LanguageToggle } from './LanguageToggle'
import { SocialLinks } from '../ui/SocialLinks'

function isActiveLink(to, location) {
  const [path, hash] = to.split('#')
  if (hash) return location.pathname === path && location.hash === `#${hash}`
  if (path === '/') return location.pathname === '/' && !location.hash
  if (path === '/boutique') {
    return location.pathname.startsWith('/boutique') || location.pathname.startsWith('/produit')
  }
  return location.pathname === path || location.pathname.startsWith(`${path}/`)
}

export function Header() {
  const { t } = useLanguage()
  const { count } = useCart()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuToggleRef = useRef(null)
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const wasOpen = useRef(false)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (menuOpen) {
      closeRef.current?.focus()
      wasOpen.current = true
      function onKeyDown(event) {
        if (event.key === 'Escape') {
          setMenuOpen(false)
          return
        }
        if (event.key !== 'Tab' || !panelRef.current) return
        const focusable = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
      document.addEventListener('keydown', onKeyDown)
      return () => document.removeEventListener('keydown', onKeyDown)
    }
    if (wasOpen.current) {
      menuToggleRef.current?.focus()
      wasOpen.current = false
    }
    return undefined
  }, [menuOpen])

  const announcement = t('announcement')

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
      <div className="announcement">
        <div className="container announcement__inner">
          <span className="announcement__bee" aria-hidden="true">
            🐝
          </span>
          <ul className="announcement__list">
            {Array.isArray(announcement)
              ? announcement.map((item) => <li key={item}>{item}</li>)
              : null}
          </ul>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-main__inner">
          <Logo />

          <nav className="main-nav" aria-label={t('nav.primary')}>
            <ul className="main-nav__list">
              {navLinks.map((link) => {
                const active = isActiveLink(link.to, location)
                return (
                  <li key={link.key}>
                    <Link
                      to={link.to}
                      className={`main-nav__link ${active ? 'is-active' : ''}`.trim()}
                      aria-current={active ? 'page' : undefined}
                    >
                      {t(`nav.${link.key}`)}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <LanguageToggle className="header-lang" />

            <Link to="/panier" className="cart-button">
              <IconCart />
              <span className="cart-button__label" aria-hidden="true">
                {t('nav.cart')}
              </span>
              {count > 0 ? (
                <span className="cart-badge" key={count} aria-hidden="true">
                  {count}
                </span>
              ) : null}
              <span className="sr-only">{t('nav.cartWithCount', { count })}</span>
            </Link>

            <Button to="/panier" size="sm" className="header-order" icon={<IconArrow />}>
              {t('nav.order')}
            </Button>

            <button
              type="button"
              className="menu-toggle"
              ref={menuToggleRef}
              onClick={() => setMenuOpen(true)}
              aria-label={t('nav.openMenu')}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="mobile-menu" id="mobile-menu">
          <button
            type="button"
            className="mobile-menu__backdrop"
            onClick={() => setMenuOpen(false)}
            aria-label={t('nav.closeMenu')}
            tabIndex={-1}
          />
          <div
            className="mobile-menu__panel"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            ref={panelRef}
          >
            <div className="mobile-menu__head">
              <Logo variant="mobile" onClick={() => setMenuOpen(false)} />
              <button
                type="button"
                className="mobile-menu__close"
                onClick={() => setMenuOpen(false)}
                aria-label={t('nav.closeMenu')}
                ref={closeRef}
              >
                <IconClose />
              </button>
            </div>

            <nav className="mobile-nav" aria-label={t('nav.primary')}>
              <ul className="mobile-nav__list">
                {navLinks.map((link, index) => {
                  const active = isActiveLink(link.to, location)
                  return (
                    <li key={link.key}>
                      <Link
                        to={link.to}
                        className={`mobile-nav__link ${active ? 'is-active' : ''}`.trim()}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="mobile-nav__index" aria-hidden="true">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="mobile-nav__label">{t(`nav.${link.key}`)}</span>
                        <IconArrow className="mobile-nav__arrow" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="mobile-menu__footer">
              <LanguageToggle />
              <Button
                to="/panier"
                variant="primary"
                icon={<IconArrow />}
                onClick={() => setMenuOpen(false)}
              >
                {t('nav.order')}
              </Button>
              <SocialLinks size="sm" />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
