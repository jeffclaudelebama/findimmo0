// SEO utilities for FIND Immo

export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  structuredData?: Record<string, any>
}

export function generateSEOData(data: Partial<SEOData>): SEOData {
  const defaultData: SEOData = {
    title: 'FIND Immo - Plateforme Immobilière Gabonaise',
    description: 'Trouvez votre futur logement au Gabon. Maisons, appartements et terrains vérifiés au meilleur prix. Location et vente immobilière à Libreville, Port-Gentil et partout au Gabon.',
    keywords: [
      'immobilier gabon',
      'location maison libreville',
      'vente appartement gabon',
      'immobilier port-gentil',
      'terrain gabon',
      'agence immobilière gabon',
      'louer maison gabon',
      'acheter appartement libreville',
      'immobilier neuf gabon',
      'find immo'
    ],
    ogType: 'website',
    ogImage: '/og-image.jpg',
    canonical: 'https://findimmo.ga'
  }

  return { ...defaultData, ...data }
}

export function generatePropertySEO(property: any): SEOData {
  const title = `${property.titre} - ${property.ville}, ${property.quartier} | FIND Immo`
  const description = `${property.titre} à ${property.quartier}, ${property.ville}. ${property.transaction === 'louer' ? 'Location' : 'Vente'} à ${property.prix.toLocaleString()} FCFA${property.transaction === 'louer' ? '/mois' : ''}. ${property.surface}m², ${property.chambres} chambres. Contactez directement le propriétaire.`
  
  const keywords = [
    `immobilier ${property.ville.toLowerCase()}`,
    `${property.type} ${property.ville.toLowerCase()}`,
    `${property.transaction} ${property.type}`,
    `${property.quartier.toLowerCase()} ${property.ville.toLowerCase()}`,
    `${property.surface}m² ${property.type}`,
    `${property.chambres} chambres`,
    `prix ${property.prix.toLocaleString()} fcfa`,
    'find immo gabon'
  ]

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': property.transaction === 'louer' ? 'ApartmentRental' : 'Residence',
    name: property.titre,
    description: property.description,
    image: property.photos[0],
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.ville,
      addressRegion: 'Gabon',
      postalCode: '',
      streetAddress: property.adresse || `${property.quartier}, ${property.ville}`
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.latitude || 0,
      longitude: property.longitude || 0
    },
    numberOfRooms: property.chambres,
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.surface,
      unitCode: 'MTK'
    },
    offers: {
      '@type': property.transaction === 'louer' ? 'Offer' : 'BuyAction',
      price: property.prix,
      priceCurrency: 'XAF',
      availability: 'https://schema.org/InStock'
    },
    provider: {
      '@type': 'Organization',
      name: 'FIND Immo',
      url: 'https://findimmo.ga'
    }
  }

  return generateSEOData({
    title,
    description,
    keywords,
    canonical: `https://findimmo.ga/bien/${property.id}`,
    ogImage: property.photos[0],
    ogType: 'article',
    structuredData
  })
}

export function generateSearchSEO(filters: any): SEOData {
  const location = filters.ville || 'Gabon'
  const type = filters.type || 'bien'
  const transaction = filters.transaction || 'location/vente'
  
  const title = `${transaction === 'louer' ? 'Location' : 'Vente'} ${type} à ${location} | FIND Immo`
  const description = `Trouvez ${filters.transaction === 'louer' ? 'à louer' : 'à acheter'} ${filters.type || 'des biens immobiliers'} à ${location}. Découvrez nos annonces vérifiées avec photos et contacts directs des propriétaires.`
  
  const keywords = [
    `${transaction} ${type} ${location.toLowerCase()}`,
    `immobilier ${location.toLowerCase()}`,
    `${type} ${location.toLowerCase()}`,
    `agence immobilière ${location.toLowerCase()}`,
    'find immo gabon'
  ]

  return generateSEOData({
    title,
    description,
    keywords,
    canonical: `https://findimmo.ga/recherche?${new URLSearchParams(filters).toString()}`
  })
}

export function generateBreadcrumbs(breadcrumbs: Array<{ name: string; url: string }>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url
    }))
  }

  return structuredData
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgency',
    name: 'FIND Immo',
    description: 'Plateforme immobilière leader au Gabon pour la location et vente de biens vérifiés',
    url: 'https://findimmo.ga',
    logo: 'https://findimmo.ga/logo.png',
    image: 'https://findimmo.ga/office.jpg',
    telephone: '+24107440000',
    email: 'contact@findimmo.ga',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Avenue Charles de Gaulle',
      addressLocality: 'Libreville',
      addressRegion: 'Estuaire',
      postalCode: 'BP',
      addressCountry: 'GA'
    },
    openingHours: [
      'Mo-Fr 08:00-18:00',
      'Sa 09:00-13:00'
    ],
    sameAs: [
      'https://www.facebook.com/findimmo.ga',
      'https://www.instagram.com/findimmo.ga',
      'https://wa.me/24107440000'
    ],
    priceRange: '$$',
    currenciesAccepted: 'XAF',
    paymentAccepted: 'Cash, Credit Card, Mobile Money',
    areaServed: {
      '@type': 'Country',
      name: 'Gabon'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services Immobiliers',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Location immobilière',
            description: 'Services de location pour appartements, maisons et terrains'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Vente immobilière',
            description: 'Services de vente pour tous types de biens'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Gestion locative',
            description: 'Services de gestion pour propriétaires'
          }
        }
      ]
    }
  }
}

// Generate robots.txt content
export function generateRobotsTxt(): string {
  return `User-agent: *
Allow: /
Allow: /recherche
Allow: /bien
Allow: /favoris
Allow: /auth/login
Allow: /auth/register
Allow: /publier

Disallow: /dashboard
Disallow: /admin
Disallow: /api
Disallow: /messages
Disallow: /paiement
Disallow: /visites
Disallow: /alertes
Disallow: /comparaison
Disallow: /_next
Disallow: /static
Disallow: /*.json$
Disallow: /*.xml$

Sitemap: https://findimmo.ga/sitemap.xml
Sitemap: https://findimmo.ga/sitemap-properties.xml
Sitemap: https://findimmo.ga/sitemap-cities.xml

# Crawl delay for better performance
Crawl-delay: 1`
}

// Generate sitemap.xml content
export function generateSitemapXML(): string {
  const staticPages = [
    { url: 'https://findimmo.ga', priority: '1.0', changefreq: 'daily' },
    { url: 'https://findimmo.ga/recherche', priority: '0.9', changefreq: 'daily' },
    { url: 'https://findimmo.ga/recherche/avancee', priority: '0.8', changefreq: 'weekly' },
    { url: 'https://findimmo.ga/auth/login', priority: '0.7', changefreq: 'monthly' },
    { url: 'https://findimmo.ga/auth/register', priority: '0.7', changefreq: 'monthly' },
    { url: 'https://findimmo.ga/publier', priority: '0.6', changefreq: 'monthly' },
    { url: 'https://findimmo.ga/favoris', priority: '0.5', changefreq: 'weekly' },
    { url: 'https://findimmo.ga/messages', priority: '0.5', changefreq: 'daily' },
    { url: 'https://findimmo.ga/visites', priority: '0.5', changefreq: 'daily' },
    { url: 'https://findimmo.ga/alertes', priority: '0.5', changefreq: 'weekly' },
    { url: 'https://findimmo.ga/comparaison', priority: '0.5', changefreq: 'monthly' }
  ]

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">`

  staticPages.forEach(page => {
    xml += `
  <url>
    <loc>${page.url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  })

  xml += `
</urlset>`

  return xml
}

// Generate properties sitemap
export function generatePropertiesSitemapXML(properties: any[]): string {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`

  properties.forEach(property => {
    xml += `
  <url>
    <loc>https://findimmo.ga/bien/${property.id}</loc>
    <lastmod>${new Date(property.updatedAt).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>`

    // Add images
    property.photos.forEach((photo: string, index: number) => {
      xml += `
    <image:image>
      <image:loc>${photo}</image:loc>
      <image:title>${property.titre} - Photo ${index + 1}</image:title>
      <image:caption>${property.description}</image:caption>
    </image:image>`
    })

    xml += `
  </url>`
  })

  xml += `
</urlset>`

  return xml
}

// Generate cities sitemap
export function generateCitiesSitemapXML(): string {
  const cities = [
    'Libreville',
    'Port-Gentil',
    'Franceville',
    'Oyem',
    'Moanda',
    'Mouila',
    'Tchibanga',
    'Lambaréné',
    'Koulamoutou',
    'Makokou'
  ]

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`

  cities.forEach(city => {
    xml += `
  <url>
    <loc>https://findimmo.ga/recherche?ville=${encodeURIComponent(city)}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>`
  })

  xml += `
</urlset>`

  return xml
}

// SEO utilities for page optimization
export function optimizePageContent(content: string, keywords: string[]): string {
  let optimizedContent = content

  // Add keyword density (naturally)
  keywords.forEach(keyword => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'gi')
    const matches = content.match(regex)
    
    if (matches && matches.length < 3) {
      // Add keyword naturally if underused
      const sentences = content.split('. ')
      if (sentences.length > 2) {
        const insertIndex = Math.floor(sentences.length / 2)
        const insertSentence = ` ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} est une option intéressante.`
        sentences.splice(insertIndex, 0, insertSentence)
        optimizedContent = sentences.join('. ')
      }
    }
  })

  return optimizedContent
}

// Generate meta tags for Next.js
export function generateMetaTags(seoData: SEOData) {
  const metaTags: Record<string, any> = {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords?.join(', '),
    canonical: seoData.canonical,
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      type: seoData.ogType,
      url: seoData.canonical,
      images: seoData.ogImage ? [
        {
          url: seoData.ogImage,
          width: 1200,
          height: 630,
          alt: seoData.title
        }
      ] : [],
      siteName: 'FIND Immo',
      locale: 'fr_FR'
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.title,
      description: seoData.description,
      images: seoData.ogImage ? [seoData.ogImage] : []
    },
    robots: {
      index: !seoData.noindex,
      follow: !seoData.noindex,
      googleBot: {
        index: !seoData.noindex,
        follow: !seoData.noindex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    }
  }

  if (seoData.structuredData) {
    metaTags.other = {
      'application/ld+json': JSON.stringify(seoData.structuredData)
    }
  }

  return metaTags
}

// Performance monitoring for SEO
export function trackSEOMetrics(pageUrl: string, metrics: {
  loadTime: number
  firstContentfulPaint: number
  largestContentfulPaint: number
  cumulativeLayoutShift: number
}) {
  // Send to analytics service
  console.log('SEO Metrics:', {
    page: pageUrl,
    ...metrics,
    timestamp: new Date().toISOString()
  })

  // Core Web Vitals thresholds
  const thresholds = {
    loadTime: 3000, // 3 seconds
    firstContentfulPaint: 1800, // 1.8 seconds
    largestContentfulPaint: 2500, // 2.5 seconds
    cumulativeLayoutShift: 0.1
  }

  const issues = []
  
  if (metrics.loadTime > thresholds.loadTime) {
    issues.push('Slow page load')
  }
  if (metrics.firstContentfulPaint > thresholds.firstContentfulPaint) {
    issues.push('Slow first contentful paint')
  }
  if (metrics.largestContentfulPaint > thresholds.largestContentfulPaint) {
    issues.push('Slow largest contentful paint')
  }
  if (metrics.cumulativeLayoutShift > thresholds.cumulativeLayoutShift) {
    issues.push('High cumulative layout shift')
  }

  if (issues.length > 0) {
    console.warn('SEO Performance Issues:', issues)
  }
}

export default {
  generateSEOData,
  generatePropertySEO,
  generateSearchSEO,
  generateBreadcrumbs,
  generateFAQSchema,
  generateLocalBusinessSchema,
  generateRobotsTxt,
  generateSitemapXML,
  generatePropertiesSitemapXML,
  generateCitiesSitemapXML,
  optimizePageContent,
  generateMetaTags,
  trackSEOMetrics
}
