import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANGUAGE, languages, translations } from './translations'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'jasserbee:lang'

function readInitialLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'fr') return stored
  } catch {
    /* stockage indisponible */
  }
  return DEFAULT_LANGUAGE
}

function resolveKey(dictionary, key) {
  return key.split('.').reduce((value, part) => (value == null ? undefined : value[part]), dictionary)
}

export function LanguageProvider({ children }) {
  const [lang, setLanguage] = useState(readInitialLanguage)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const isRTL = dir === 'rtl'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* stockage indisponible */
    }
  }, [lang, dir])

  const setLang = useCallback((next) => {
    if (next === 'ar' || next === 'fr') setLanguage(next)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'ar' ? 'fr' : 'ar'))
  }, [])

  const t = useCallback(
    (key, vars) => {
      const dictionary = translations[lang] ?? translations[DEFAULT_LANGUAGE]
      const value = resolveKey(dictionary, key)
      if (typeof value !== 'string') {
        if (import.meta.env.DEV && value === undefined) {
          console.warn(`[i18n] Clé manquante (${lang}) : ${key}`)
        }
        return value ?? key
      }
      if (!vars) return value
      return value.replace(/\{(\w+)\}/g, (match, token) =>
        Object.prototype.hasOwnProperty.call(vars, token) ? String(vars[token]) : match,
      )
    },
    [lang],
  )

  /** Traduit une valeur de données bilingue : { ar: '…', fr: '…' }. */
  const tv = useCallback(
    (value) => {
      if (value == null) return ''
      if (typeof value === 'string') return value
      return value[lang] ?? value[DEFAULT_LANGUAGE] ?? ''
    },
    [lang],
  )

  const numberFormatter = useMemo(
    () =>
      new Intl.NumberFormat(lang === 'ar' ? 'ar-TN' : 'fr-FR', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }),
    [lang],
  )

  const formatNumber = useCallback((value) => numberFormatter.format(value), [numberFormatter])

  const formatPrice = useCallback(
    (value) => {
      if (value == null || Number.isNaN(Number(value))) return null
      return `${numberFormatter.format(value)} ${translations[lang].common.currency}`
    },
    [lang, numberFormatter],
  )

  const formatDate = useCallback(
    (isoDate) => {
      if (!isoDate) return ''
      const date = new Date(`${isoDate}T12:00:00`)
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-TN' : 'fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date)
    },
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRTL,
      isArabic: lang === 'ar',
      languages,
      setLang,
      toggleLanguage,
      t,
      tv,
      formatNumber,
      formatPrice,
      formatDate,
    }),
    [lang, dir, isRTL, setLang, toggleLanguage, t, tv, formatNumber, formatPrice, formatDate],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage doit être utilisé dans <LanguageProvider>')
  return context
}
