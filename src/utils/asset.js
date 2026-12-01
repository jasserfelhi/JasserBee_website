/**
 * Préfixe un chemin public avec la base Vite.
 * Permet au même build de fonctionner à la racine (jasserbeee.tn)
 * comme dans un sous-dossier GitHub Pages (`VITE_BASE=/repo/`).
 */
const base = import.meta.env.BASE_URL || '/'

export function asset(path) {
  if (!path) return path
  if (/^(?:https?:|data:|blob:)/i.test(path)) return path
  return `${base.replace(/\/+$/, '')}/${String(path).replace(/^\/+/, '')}`
}
