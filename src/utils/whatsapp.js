import { site } from '../data/site'

/**
 * Construit un lien wa.me avec le message pré-rempli.
 * Sans numéro configuré, WhatsApp s'ouvre avec le message et laisse
 * choisir le destinataire : aucun numéro n'est inventé.
 */
export function getWhatsAppHref(message = '') {
  const digits = String(site.whatsappNumber || '').replace(/\D/g, '')
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/'
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function isWhatsAppConfigured() {
  return String(site.whatsappNumber || '').replace(/\D/g, '').length > 0
}
