import type { Metadata } from 'next'
import ProductsPageClient from '@/components/ProductsPageClient'
import JsonLd from '@/components/JsonLd'
import { PRODUCTS_FAQS } from '@/lib/seo-faqs'
import { buildBreadcrumbSchema, buildFaqSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Business Software Products & Platforms | Thenam',
  description:
    'Explore business software products from Thenam: AgriSmart AgriTech, ZaraBot AI, Business Management CRM/ERP, E-Commerce Platform, and Paper Heros.',
  path: '/products',
  keywords: [
    'Business software products',
    'Business software platforms',
    'CRM and ERP platform',
    'AI conversational platform',
    'D2C e-commerce platform',
  ],
  image: '/projects/featured-bizmgmt-hq.png',
  imageAlt: 'Thenam Business Management CRM ERP and AI software products showcase',
})

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
          ]),
          buildFaqSchema(PRODUCTS_FAQS),
        ]}
      />
      <ProductsPageClient />
    </>
  )
}
