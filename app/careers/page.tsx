import type { Metadata } from 'next'
import CareersPageClient from '@/components/CareersPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Software Careers & Internships | Thenam Chennai',
  description:
    'Submit your internship application or employee application to Thenam Software Solutions in Chennai across software engineering, AI, and product design teams.',
  path: '/careers',
  keywords: [
    'Thenam Software Solutions careers',
    'Internship applications software company Chennai',
    'Employee applications software engineering Chennai',
  ],
  image: '/careers/careers-hero-bg.jpg',
  imageAlt: 'Internship and employee applications at Thenam Software Solutions Chennai',
})

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ])}
      />
      <CareersPageClient />
    </>
  )
}
