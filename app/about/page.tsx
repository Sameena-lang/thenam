import type { Metadata } from 'next'
import AboutPageClient from '@/components/AboutPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'About Thenam | Software Solutions Company in Chennai',
  description:
    'Meet Thenam Software Solutions, an IT services and software solutions company in Chennai building reliable web platforms, AI tools, and business systems.',
  path: '/about',
  keywords: [
    'Software solutions company in Chennai',
    'IT services company in Chennai',
    'About Thenam Software Solutions',
  ],
  image: '/images/about-hero-fullbleed.jpg',
  imageAlt: 'Thenam Software Solutions engineering team and digital craft showcase',
})

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <AboutPageClient />
    </>
  )
}
