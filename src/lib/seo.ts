import {
  company,
  openingHours,
  services,
  faqs as FAQS,
} from '../data/site'

export const SITE_URL = 'https://www.rtwadsworth.com'

const OG_IMAGE = '/images/og-image.jpg'

export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

// Netlify serves pages with a trailing slash; keep canonical/sitemap URLs aligned.
export const pageUrl = (path: string) =>
  abs(path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`)

function openingHoursSpec() {
  return openingHours.map((o) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: o.days,
    opens: o.opens,
    closes: o.closes,
  }))
}

function offerCatalog() {
  return {
    '@type': 'OfferCatalog',
    name: 'Automotive & Transmission Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.short, url: pageUrl(`/services/${s.slug}`) },
    })),
  }
}

export function shopSchema() {
  const a = company.address
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoRepair', 'LocalBusiness'],
    '@id': `${SITE_URL}/#shop`,
    name: company.name,
    legalName: company.legalName,
    url: SITE_URL,
    image: abs(OG_IMAGE),
    logo: abs('/images/logo.webp'),
    telephone: company.phone,
    priceRange: '$$',
    description: company.blurb,
    slogan: company.tagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: company.geo.lat,
      longitude: company.geo.lng,
    },
    areaServed: [
      { '@type': 'City', name: 'Wadsworth, OH' },
      { '@type': 'AdministrativeArea', name: 'Medina County, OH' },
    ],
    openingHoursSpecification: openingHoursSpec(),
    hasOfferCatalog: offerCatalog(),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: company.phone,
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
    sameAs: [company.facebook, company.google],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: company.name,
    alternateName: 'R/T Automotive Wadsworth',
    description: company.blurb,
    inLanguage: 'en-US',
    publisher: { '@id': `${SITE_URL}/#shop` },
  }
}

function serviceSchema(s: (typeof services)[number]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.metaDescription,
    serviceType: s.title,
    url: pageUrl(`/services/${s.slug}`),
    provider: { '@id': `${SITE_URL}/#shop` },
    areaServed: { '@type': 'City', name: 'Wadsworth, OH' },
  }
}

function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path),
    })),
  }
}

export const faqs = FAQS

export type PageMeta = {
  title: string
  description: string
  canonical: string
  ogImage: string
  jsonLd: object[]
}

export function getPageMeta(rawPath: string): PageMeta {
  const path = rawPath !== '/' ? rawPath.replace(/\/$/, '') : '/'
  const ogImage = abs(OG_IMAGE)

  const service = services.find((s) => path === `/services/${s.slug}`)
  if (service)
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      canonical: pageUrl(path),
      ogImage,
      jsonLd: [
        shopSchema(),
        serviceSchema(service),
        breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.title, path }]),
      ],
    }

  switch (path) {
    case '/':
      return {
        title: 'Transmission & Auto Repair in Wadsworth, OH | R/T Automotive',
        description: `Told you need a transmission? Maybe not. R/T finds what is really wrong and fixes only that. Family owned at 349 Main St, Wadsworth. ${company.phone}`,
        canonical: pageUrl('/'),
        ogImage,
        jsonLd: [shopSchema(), websiteSchema()],
      }
    case '/services':
      return {
        title: 'Auto Repair Services in Wadsworth, OH | R/T Automotive',
        description:
          'Transmission rebuilds and service, engine diagnostics, brakes, clutch repair and full auto maintenance on all makes and models. 349 Main St, Wadsworth, OH.',
        canonical: pageUrl('/services'),
        ogImage,
        jsonLd: [
          shopSchema(),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ],
      }
    case '/about':
      return {
        title: 'About R/T Automotive | Family-Owned Shop in Wadsworth, OH',
        description:
          'Family owned on Main Street in Wadsworth, Ohio. See how R/T Automotive & Transmission got its start, and why we test before we talk about a new transmission.',
        canonical: pageUrl('/about'),
        ogImage,
        jsonLd: [
          shopSchema(),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ],
      }
    case '/contact':
      return {
        title: 'Contact & Hours | R/T Automotive & Transmission, Wadsworth OH',
        description: `Find R/T Automotive & Transmission at ${company.addressOneLine}. Open Mon-Fri 9am-5pm. Request service or call ${company.phone}.`,
        canonical: pageUrl('/contact'),
        ogImage,
        jsonLd: [
          shopSchema(),
          faqSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            url: pageUrl('/contact'),
            about: { '@id': `${SITE_URL}/#shop` },
          },
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ],
      }
    case '/privacy':
      return {
        title: 'Privacy Policy | R/T Automotive & Transmission',
        description:
          'How R/T Automotive & Transmission collects, uses, and protects information submitted through this website.',
        canonical: pageUrl('/privacy'),
        ogImage,
        jsonLd: [shopSchema(), breadcrumb([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }])],
      }
    case '/terms':
      return {
        title: 'Terms of Service | R/T Automotive & Transmission',
        description: 'The terms that govern your use of the R/T Automotive & Transmission website.',
        canonical: pageUrl('/terms'),
        ogImage,
        jsonLd: [shopSchema(), breadcrumb([{ name: 'Home', path: '/' }, { name: 'Terms of Service', path: '/terms' }])],
      }
    case '/accessibility':
      return {
        title: 'Accessibility Statement | R/T Automotive & Transmission',
        description:
          'Our commitment to making the R/T Automotive & Transmission website accessible to everyone, and how to reach us about accessibility.',
        canonical: pageUrl('/accessibility'),
        ogImage,
        jsonLd: [shopSchema(), breadcrumb([{ name: 'Home', path: '/' }, { name: 'Accessibility', path: '/accessibility' }])],
      }
    default:
      return {
        title: 'Page Not Found | R/T Automotive & Transmission',
        description:
          "That page is not here. Find transmission and auto repair in Wadsworth, Ohio at R/T Automotive & Transmission.",
        canonical: pageUrl(path),
        ogImage,
        jsonLd: [shopSchema()],
      }
  }
}

export const ALL_ROUTES: string[] = [
  '/',
  '/services',
  ...services.map((s) => `/services/${s.slug}`),
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/accessibility',
]
