import { useEffect } from 'react'
import { site } from '../data/site'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function absoluteUrl(value) {
  if (!value) return `${site.url}/images/sections/hero-honey.jpg`
  if (/^https?:\/\//i.test(value)) return value
  return `${site.url}${value.startsWith('/') ? '' : '/'}${value}`
}

/**
 * Met à jour les métadonnées SEO de la page courante.
 * Aucune librairie externe : uniquement le DOM.
 */
export function usePageMeta({
  title,
  description,
  image = '/images/sections/hero-honey.jpg',
  type = 'website',
  path,
  noindex = false,
  jsonLd = null,
}) {
  const json = jsonLd ? JSON.stringify(jsonLd) : null

  useEffect(() => {
    const fullTitle = title ? (title.includes(site.name) ? title : `${title} | ${site.name}`) : site.name
    const pageDescription = description || ''
    const canonical = `${site.url}${path || window.location.pathname}`
    const imageUrl = absoluteUrl(image)

    document.title = fullTitle
    upsertMeta('name', 'description', pageDescription)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', pageDescription)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:locale', document.documentElement.lang === 'fr' ? 'fr_FR' : 'ar_TN')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', pageDescription)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertLink('canonical', canonical)

    let script = document.getElementById('page-jsonld')
    if (script) script.remove()
    if (json) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'page-jsonld'
      script.textContent = json
      document.head.appendChild(script)
    }

    return () => {
      const current = document.getElementById('page-jsonld')
      if (current) current.remove()
    }
  }, [title, description, image, type, path, noindex, json])
}
