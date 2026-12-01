import { ar } from './ar'
import { fr } from './fr'

export const translations = { ar, fr }

export const languages = [
  { id: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
  { id: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
]

export const DEFAULT_LANGUAGE = 'ar'
