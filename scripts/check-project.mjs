import { access, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const warnings = []

const requiredFiles = [
  'index.html',
  'package.json',
  'vite.config.js',
  'src/main.jsx',
  'src/App.jsx',
  'src/styles/index.css',
  'src/i18n/ar.js',
  'src/i18n/fr.js',
  'src/data/site.js',
  'src/data/products.js',
  'src/data/categories.js',
  'src/data/gallery.js',
  'src/data/blog.js',
  'public/CNAME',
  'public/_redirects',
  'public/_headers',
  'public/robots.txt',
  'public/sitemap.xml',
  'public/favicon.svg',
  'public/images/brand/jasserbee-logo.jpg',
  'public/images/brand/jasser-felhi.jpg',
  'public/images/sections/hero-honey.jpg',
  'public/images/sections/story-beekeeper.jpg',
  'public/images/sections/about-hero.jpg',
  'public/images/sections/contact-field.jpg',
  'public/images/sections/cta-jars.jpg',
  'public/images/sections/story-hives.jpg',
]

for (const file of requiredFiles) {
  try {
    await access(resolve(root, file))
  } catch {
    errors.push(`Fichier manquant : ${file}`)
  }
}

/** Compare récursivement les clés de deux objets de traduction. */
function compareKeys(reference, candidate, path = '', output = []) {
  const refKeys = Object.keys(reference)
  const candKeys = Object.keys(candidate)

  for (const key of refKeys) {
    const next = path ? `${path}.${key}` : key
    if (!(key in candidate)) {
      output.push(`Clé absente dans fr.js : ${next}`)
      continue
    }
    const refValue = reference[key]
    const candValue = candidate[key]
    if (Array.isArray(refValue)) {
      if (!Array.isArray(candValue)) {
        output.push(`Type différent pour ${next} (tableau attendu)`)
      } else if (refValue.length !== candValue.length) {
        output.push(`Longueur différente pour ${next} : ${refValue.length} (ar) / ${candValue.length} (fr)`)
      } else {
        refValue.forEach((item, index) => {
          if (item && typeof item === 'object' && !Array.isArray(item)) {
            compareKeys(item, candValue[index] ?? {}, `${next}[${index}]`, output)
          }
        })
      }
    } else if (refValue && typeof refValue === 'object') {
      if (!candValue || typeof candValue !== 'object') {
        output.push(`Type différent pour ${next} (objet attendu)`)
      } else {
        compareKeys(refValue, candValue, next, output)
      }
    } else if (typeof refValue !== typeof candValue) {
      output.push(`Type différent pour ${next} : ${typeof refValue} (ar) / ${typeof candValue} (fr)`)
    }
  }

  for (const key of candKeys) {
    if (!(key in reference)) {
      output.push(`Clé en trop dans fr.js : ${path ? `${path}.` : ''}${key}`)
    }
  }

  return output
}

try {
  const [{ ar }, { fr }] = await Promise.all([
    import('../src/i18n/ar.js'),
    import('../src/i18n/fr.js'),
  ])
  compareKeys(ar, fr).forEach((message) => errors.push(message))
} catch (error) {
  errors.push(`Impossible de charger les traductions : ${error.message}`)
}

/** Vérifie que chaque image référencée dans src/data existe dans public/. */
try {
  const dataFiles = ['site.js', 'products.js', 'categories.js', 'gallery.js', 'blog.js']
  const references = new Set()

  for (const file of dataFiles) {
    const content = await readFile(resolve(root, 'src/data', file), 'utf8')
    for (const match of content.matchAll(/['"](\/images\/[^'"]+)['"]/g)) {
      references.add(match[1])
    }
  }

  for (const reference of references) {
    try {
      await access(resolve(root, 'public', reference.replace(/^\//, '')))
    } catch {
      errors.push(`Image introuvable : ${reference}`)
    }
  }
} catch (error) {
  errors.push(`Vérification des images impossible : ${error.message}`)
}

try {
  const site = await readFile(resolve(root, 'src/data/site.js'), 'utf8')
  if (/whatsappNumber:\s*''/.test(site)) {
    warnings.push(
      "whatsappNumber est vide : les boutons ouvrent WhatsApp sans destinataire. Renseignez le numéro dans src/data/site.js avant la mise en ligne.",
    )
  }
} catch {
  /* déjà signalé plus haut */
}

const totalErrors = errors.length
warnings.forEach((warning) => console.warn(`⚠ ${warning}`))
if (totalErrors > 0) {
  errors.forEach((error) => console.error(`✗ ${error}`))
  console.error(`\n${totalErrors} problème(s) détecté(s).`)
  process.exitCode = 1
} else {
  console.log('✓ Structure, traductions et images : tout est cohérent.')
}
