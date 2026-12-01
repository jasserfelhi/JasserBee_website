import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * GitHub Pages ne gère pas le fallback SPA automatiquement.
 * On duplique index.html en 404.html : une URL profonde affiche l'application
 * directement, sans redirection, puis React Router lit la route demandée.
 */
const here = dirname(fileURLToPath(import.meta.url))
const dist = resolve(here, '..', 'dist')
const defaultUrl = 'https://jasserbeee.tn'

const siteUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || '')
  .trim()
  .replace(/\/+$/, '')

const rawBase = process.env.VITE_BASE || '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

await mkdir(dist, { recursive: true })
await copyFile(resolve(dist, 'index.html'), resolve(dist, '404.html'))
console.log('✓ dist/404.html créé pour le fallback SPA GitHub Pages')

/** Remplace le domaine de production par l'URL réelle du déploiement. */
if (siteUrl) {
  const targets = ['index.html', '404.html', 'sitemap.xml', 'robots.txt']

  for (const file of targets) {
    const path = resolve(dist, file)
    try {
      const content = await readFile(path, 'utf8')
      if (content.includes(defaultUrl)) {
        await writeFile(path, content.split(defaultUrl).join(siteUrl), 'utf8')
      }
    } catch {
      /* fichier absent : rien à faire */
    }
  }
  console.log(`✓ URL publique appliquée : ${siteUrl}`)
}

/** Adapte le manifeste PWA quand le site est servi dans un sous-dossier. */
if (base !== '/') {
  const manifestPath = resolve(dist, 'site.webmanifest')
  try {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
    manifest.start_url = base
    manifest.scope = base
    manifest.icons = (manifest.icons || []).map((icon) => ({
      ...icon,
      src: icon.src?.startsWith('/') ? `${base.replace(/\/+$/, '')}${icon.src}` : icon.src,
    }))
    await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
    console.log(`✓ Manifest PWA adapté à la base ${base}`)
  } catch {
    /* manifeste absent : rien à faire */
  }
}
