import type { Metadata } from 'next'
import HomePageClient from '@/components/HomePageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Software Development Company in Chennai | Thenam',
  description:
    'Thenam Software Solutions is a software solutions company in Chennai building custom software, web applications, mobile apps, and practical AI systems.',
  path: '/',
  keywords: [
    'Software development company in Chennai',
    'Software solutions company in Chennai',
    'Custom software development in Chennai',
    'Business software development',
    'Digital transformation services',
  ],
  image: '/hero-bg.png',
  imageAlt: 'Thenam Software Solutions custom software and web platform dashboard preview',
})

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />
      <HomePageClient />
    </>
  )
}
