import type { Metadata } from 'next'
import ContactPageClient from '@/components/ContactPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact & Project Quote | Thenam Software Solutions',
  description:
    'Request a project quote or technical consultation from Thenam Software Solutions in Chennai for custom software, web apps, mobile apps, and AI tools.',
  path: '/contact',
  keywords: [
    'Contact Thenam Software Solutions',
    'Software project quote Chennai',
    'Book software consultation Chennai',
  ],
  image: '/hero-bg.png',
  imageAlt: 'Contact Thenam Software Solutions in Chennai for a software project quote',
})

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <ContactPageClient />
    </>
  )
}
