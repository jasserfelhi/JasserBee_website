import { mkdir, copyFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * GitHub Pages ne gère pas le fallback SPA automatiquement.
 * On duplique index.html en 404.html : une URL profonde affiche l'application
 * directement, sans redirection, puis React Router lit la route demandée.
 */
const here = dirname(fileURLToPath(import.meta.url))
const dist = resolve(here, '..', 'dist')

await mkdir(dist, { recursive: true })
await copyFile(resolve(dist, 'index.html'), resolve(dist, '404.html'))
console.log('✓ dist/404.html créé pour le fallback SPA GitHub Pages')
