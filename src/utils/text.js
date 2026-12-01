/** Normalise un texte pour la recherche (accents, diacritiques arabes, casse). */
export function normalizeText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim()
}

/** Coupe un texte proprement à la longueur demandée. */
export function truncate(value = '', length = 120) {
  if (value.length <= length) return value
  return `${value.slice(0, length).trimEnd()}…`
}
