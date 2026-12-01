import { Outlet } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollManager } from './ScrollManager'
import { WhatsAppFab } from './WhatsAppFab'

export function Layout() {
  const { t } = useLanguage()

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t('nav.skipToContent')}
      </a>
      <ScrollManager />
      <Header />
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
