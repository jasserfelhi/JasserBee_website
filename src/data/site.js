/**
 * Informations centrales du site.
 * Tout est statique : ce fichier est le seul endroit à modifier pour
 * les coordonnées, le numéro WhatsApp et les réseaux sociaux.
 *
 * L'URL publique peut être remplacée au build (GitHub Pages, préproduction) :
 * VITE_SITE_URL=https://exemple.github.io/mon-repo npm run build
 */
const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://jasserbeee.tn').replace(/\/+$/, '')

export const site = {
  name: 'JasserBee',
  domain: siteUrl.replace(/^https?:\/\//, ''),
  url: siteUrl,
  founder: 'Jasser Felhi',
  logo: '/images/brand/jasserbee-logo.jpg',
  founderPhoto: '/images/brand/jasser-felhi.jpg',
  slogan: {
    ar: 'من عالم الإعلامية إلى عالم النحل 🐝',
    fr: "Du monde de l'informatique au monde des abeilles 🐝",
  },

  /**
   * ⚠️ CONFIGURATION WHATSAPP
   * Remplacez la chaîne vide par votre numéro au format international,
   * sans « + », sans espaces et sans tirets. Exemple : '21650123456'.
   * Tant que ce champ est vide, les boutons ouvrent WhatsApp avec le message
   * prêt, et vous choisissez vous-même le contact (aucun numéro inventé).
   */
  whatsappNumber: '+216 94 805 721',

  socials: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'JasserBee',
      url: 'https://www.facebook.com/JasserBee',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@jass.erbee',
      url: 'https://www.instagram.com/jass.erbee/',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@jasserbee',
      url: 'https://www.tiktok.com/@jasserbee',
    },
  ],

  location: {
    ar: 'تونس',
    fr: 'Tunisie',
  },
}

export const navLinks = [
  { key: 'home', to: '/' },
  { key: 'shop', to: '/boutique' },
  { key: 'products', to: '/#produits' },
  { key: 'about', to: '/a-propos' },
  { key: 'blog', to: '/blog' },
  { key: 'contact', to: '/contact' },
]
