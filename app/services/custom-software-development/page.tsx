import type { Metadata } from 'next'
import ServiceLandingTemplate from '@/components/ServiceLandingTemplate'
import { createPageMetadata } from '@/lib/seo'
import { SERVICE_LANDING_PAGES } from '@/lib/service-landing-data'

const config = SERVICE_LANDING_PAGES['custom-software-development']

export const metadata: Metadata = createPageMetadata({
  title: config.titleTag,
  description: config.metaDescription,
  path: config.path,
  keywords: config.keywords,
  image: config.ogImage,
  imageAlt: config.ogImageAlt,
})

export default function CustomSoftwareDevelopmentPage() {
  return <ServiceLandingTemplate config={config} />
}
