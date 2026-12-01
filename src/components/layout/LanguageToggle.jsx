import { useLanguage } from '../../i18n/LanguageContext'
import { languages } from '../../i18n/translations'

export function LanguageToggle({ className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      className={`lang-toggle ${className}`.trim()}
      role="group"
      aria-label={t('nav.language')}
    >
      {languages.map((language) => (
        <button
          key={language.id}
          type="button"
          className={`lang-toggle__button ${lang === language.id ? 'is-active' : ''}`.trim()}
          onClick={() => setLang(language.id)}
          aria-pressed={lang === language.id}
          lang={language.id}
        >
          {language.short}
          <span className="sr-only">{language.label}</span>
        </button>
      ))}
    </div>
  )
}
