import { useEffect } from 'react'
import { business } from '../data/business'

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function SeoHead({
  title,
  description,
  path = '/',
  image = business.ogImage,
}) {
  useEffect(() => {
    const fullTitle = title || `${business.name} — Slow Down. Stay Awhile.`
    const desc = description || business.description
    const canonicalUrl = `${business.url}${path}`
    const imageUrl = image.startsWith('http') ? image : `${business.url}${image}`

    document.title = fullTitle
    upsertMeta('name', 'description', desc)

    // Open Graph
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', business.name)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', desc)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:url', canonicalUrl)

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', desc)
    upsertMeta('name', 'twitter:image', imageUrl)

    // JSON-LD CafeOrCoffeeShop structured data from business.js
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: business.name,
      description: business.description,
      url: business.url,
      image: `${business.url}${business.ogImage}`,
      telephone: business.phone,
      email: business.email,
      hasMenu: `${business.url}${business.menuUrl}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.address.streetAddress,
        addressLocality: business.address.addressLocality,
        postalCode: business.address.postalCode,
        addressCountry: business.address.addressCountry,
      },
      openingHoursSpecification: business.openingHoursSpecification,
      sameAs: business.socialLinks,
    }

    let script = document.getElementById('cafe-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'cafe-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)
  }, [title, description, path, image])

  return null
}
