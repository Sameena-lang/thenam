import type { Metadata } from 'next'

export const SITE_NAME = 'Thenam Software Solutions'
export const DEFAULT_TITLE = 'Software Development Company in Chennai | Thenam'
export const DEFAULT_DESCRIPTION =
  'Thenam Software Solutions is a software solutions company in Chennai building custom software, web applications, mobile apps, and practical AI systems.'
export const DEFAULT_OG_IMAGE = '/thenam-logo.png'
export const VERIFIED_CONTACT_EMAIL = 'admin@thenamsoftwaresolutions.com'
export const VERIFIED_CONTACT_PHONE = '+91 97916 56408'
export const VERIFIED_SOCIAL_LINKS = [
  'https://www.linkedin.com/company/thenam-software-solutions/posts/?feedView=all',
  'https://www.instagram.com/thenam_software_solutions/',
  'https://www.youtube.com/@Thenamsoftwaresolutions-v9w',
]

/**
 * Verified intrinsic dimensions for local social-sharing assets under public/.
 * Assets not listed here (e.g. dynamic admin uploads) omit width/height rather than guessing.
 */
export const VERIFIED_OG_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/hero-bg.png': { width: 1024, height: 571 },
  '/thenam-logo.png': { width: 518, height: 135 },
  '/services/services-hero-bg.jpg': { width: 1024, height: 576 },
  '/images/about-hero-fullbleed.jpg': { width: 1376, height: 768 },
  '/images/digital-handshake.jpg': { width: 1024, height: 576 },
  '/images/our-collaborations.jpg': { width: 1024, height: 576 },
  '/careers/careers-hero-bg.jpg': { width: 921, height: 528 },
  '/uploads/screenshot-2026-10-31-200749-1793458568283_706d1dfd.png': { width: 1362, height: 640 },
  '/projects/featured-paper-heroes.jpg': { width: 720, height: 723 },
  '/projects/featured-bizmgmt-hq.png': { width: 499, height: 243 },
  '/projects/featured-agrismart-hq.png': { width: 499, height: 243 },
  '/projects/featured-zarabot-hq.png': { width: 499, height: 243 },
  '/projects/featured-ecommerce-hq.png': { width: 499, height: 243 },
  '/projects/swekas-browser-exact.png': { width: 446, height: 247 },
  '/projects/swekas-inner.png': { width: 436, height: 193 },
}

export function isPreviewDeployment(): boolean {
  return process.env.VERCEL_ENV === 'preview'
}

function isNonProductionHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().trim()
  if (!host) return true
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host === '[::1]' ||
    host.endsWith('.local') ||
    host.endsWith('.onrender.com')
  )
}

function normalizeOrigin(value?: string | null): string | null {
  if (!value) return null
  const trimmed = value.trim().replace(/\/+$/, '')
  if (!trimmed) return null
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(withProtocol)
    if (isNonProductionHostname(parsed.hostname)) {
      return null
    }
    return parsed.origin
  } catch {
    return null
  }
}

/**
 * Resolves the canonical frontend production origin strictly from explicitly configured
 * frontend environment variables. Excludes Render backend URLs, ephemeral Vercel preview
 * URLs, localhost/loopback addresses, and arbitrary request Host headers.
 */
export function getVerifiedEnvOrigin(): string | null {
  if (isPreviewDeployment()) {
    return null
  }

  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]

  for (const candidate of candidates) {
    const origin = normalizeOrigin(candidate)
    if (origin) return origin
  }

  return null
}

/**
 * Returns metadataBase only when a verified production origin is configured.
 * Avoids hardcoding an unverified domain or leaking localhost/preview origins.
 */
export function getMetadataBase(): URL | undefined {
  const origin = getVerifiedEnvOrigin()
  if (!origin) return undefined
  return new URL(origin)
}

/**
 * Returns a safe origin for sitemap.xml / robots.txt:
 * - Preview deployments always return null (preventing preview URL exposure)
 * - Production uses only verified frontend origin env variables
 * - Local development falls back to http://localhost:3000 so dev routes work
 */
export function getDiscoveryOrigin(): string | null {
  if (isPreviewDeployment()) {
    return null
  }

  const envOrigin = getVerifiedEnvOrigin()
  if (envOrigin) return envOrigin

  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000'
  }

  return null
}

/**
 * Returns the verified canonical origin for server-rendered metadata and JSON-LD.
 * Never trusts arbitrary request Host headers or localhost in production.
 */
export async function getRequestOrigin(): Promise<string | null> {
  return getVerifiedEnvOrigin()
}

export function resolveAbsoluteUrl(pathOrUrl: string, origin?: string | null): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return origin ? `${origin}${normalizedPath}` : normalizedPath
}

export function buildOgImageEntry(
  imagePath: string,
  alt: string,
  origin?: string | null
): { url: string; alt: string; width?: number; height?: number } {
  const normalizedPath = imagePath.startsWith('/') || /^https?:\/\//i.test(imagePath)
    ? imagePath
    : `/${imagePath}`
  const dimensions = VERIFIED_OG_IMAGE_DIMENSIONS[normalizedPath]
  return {
    url: resolveAbsoluteUrl(normalizedPath, origin),
    alt,
    ...(dimensions ? { width: dimensions.width, height: dimensions.height } : {}),
  }
}

export function truncateSeoText(text: string | null | undefined, maxLength = 158): string {
  const cleaned = (text || '').replace(/\s+/g, ' ').trim()
  if (!cleaned) return DEFAULT_DESCRIPTION
  if (cleaned.length <= maxLength) return cleaned
  const sliced = cleaned.slice(0, maxLength - 3)
  const lastSpace = sliced.lastIndexOf(' ')
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced) + '...'
}

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string | null
  imageAlt?: string | null
  type?: 'website' | 'article'
  noIndex?: boolean
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  imageAlt,
  type = 'website',
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const resolvedImage = image || DEFAULT_OG_IMAGE
  const resolvedAlt = imageAlt || title
  const preview = isPreviewDeployment()
  const shouldNoIndex = noIndex || preview
  const envOrigin = shouldNoIndex ? null : getVerifiedEnvOrigin()
  const canonicalUrl = envOrigin ? resolveAbsoluteUrl(normalizedPath, envOrigin) : undefined
  const ogImage = buildOgImageEntry(resolvedImage, resolvedAlt, envOrigin)

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type,
      locale: 'en_IN',
      siteName: SITE_NAME,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: ogImage.url,
          alt: resolvedAlt,
        },
      ],
    },
  }
}

export function buildOrganizationSchema(origin?: string | null) {
  const base = origin ?? getVerifiedEnvOrigin()
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    ...(base ? { '@id': `${base}/#organization`, url: base } : {}),
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    logo: resolveAbsoluteUrl('/thenam-logo.png', base),
    email: VERIFIED_CONTACT_EMAIL,
    telephone: VERIFIED_CONTACT_PHONE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '28, Ponniyamman Koil Street, Alapakkam, Porur',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600116',
      addressCountry: 'IN',
    },
    areaServed: ['Chennai', 'Tamil Nadu', 'India'],
    sameAs: VERIFIED_SOCIAL_LINKS,
  }
}

export function buildWebsiteSchema(origin?: string | null) {
  const base = origin ?? getVerifiedEnvOrigin()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    ...(base ? { '@id': `${base}/#website`, url: base } : {}),
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en-IN',
    publisher: {
      '@type': 'Organization',
      ...(base ? { '@id': `${base}/#organization` } : {}),
      name: SITE_NAME,
    },
  }
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
  origin?: string | null
) {
  const base = origin ?? getVerifiedEnvOrigin()
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: resolveAbsoluteUrl(item.path, base),
    })),
  }
}

export function buildServicesSchema(
  services: Array<{ id: string; title: string; subtitle?: string; description: string }>,
  origin?: string | null
) {
  const base = origin ?? getVerifiedEnvOrigin()
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Software Development & IT Services in Chennai',
    url: resolveAbsoluteUrl('/services', base),
    itemListElement: services.map((service, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        serviceType: service.title,
        description: truncateSeoText(
          service.subtitle ? `${service.subtitle} ${service.description}` : service.description,
          220
        ),
        url: resolveAbsoluteUrl(`/services#${service.id}`, base),
        provider: {
          '@type': 'Organization',
          ...(base ? { '@id': `${base}/#organization` } : {}),
          name: SITE_NAME,
        },
        areaServed: ['Chennai', 'Tamil Nadu', 'India'],
      },
    })),
  }
}

export function buildProductSchema(
  product: {
    id: string
    name: string
    category: string
    tagline: string
    description: string
    image?: string | null
  },
  origin?: string | null
) {
  const base = origin ?? getVerifiedEnvOrigin()
  const productUrl = resolveAbsoluteUrl(`/products/${product.id}`, base)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    category: product.category,
    description: truncateSeoText(product.tagline || product.description, 240),
    url: productUrl,
    ...(product.image ? { image: resolveAbsoluteUrl(product.image, base) } : {}),
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    manufacturer: {
      '@type': 'Organization',
      ...(base ? { '@id': `${base}/#organization` } : {}),
      name: SITE_NAME,
    },
  }
}

export function buildProjectSchema(
  project: {
    slug: string
    title: string
    description: string
    category: string
    year?: string
    image?: string | null
  },
  origin?: string | null
) {
  const base = origin ?? getVerifiedEnvOrigin()
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: truncateSeoText(project.description, 240),
    genre: project.category,
    ...(project.year && /^\d{4}$/.test(project.year) ? { datePublished: project.year } : {}),
    url: resolveAbsoluteUrl(`/projects/${project.slug}`, base),
    ...(project.image ? { image: resolveAbsoluteUrl(project.image, base) } : {}),
    creator: {
      '@type': 'Organization',
      ...(base ? { '@id': `${base}/#organization` } : {}),
      name: SITE_NAME,
    },
  }
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildArticleSchema(
  article: {
    slug: string
    title: string
    description: string
    author: string
    publishedAt: string
    updatedAt: string
    image: string
  },
  origin?: string | null
) {
  const base = origin ?? getVerifiedEnvOrigin()
  const articleUrl = resolveAbsoluteUrl(`/insights/${article.slug}`, base)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: truncateSeoText(article.description, 220),
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    image: resolveAbsoluteUrl(article.image, base),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      ...(base ? { '@id': `${base}/#organization` } : {}),
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      ...(base ? { '@id': `${base}/#organization` } : {}),
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: resolveAbsoluteUrl('/thenam-logo.png', base),
      },
    },
  }
}
