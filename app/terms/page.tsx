import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'
import { FileText } from 'lucide-react'

export const metadata: Metadata = createPageMetadata({
  title: 'Terms & Conditions | Thenam Software Solutions',
  description:
    'Review the Terms and Conditions for using the Thenam Software Solutions website, service quote estimates, client agreements, and intellectual property.',
  path: '/terms',
  imageAlt: 'Thenam Software Solutions Terms and Conditions',
})

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ])}
      />
      <Header />

      <main>
        <section className="inner-page-hero services-hero-with-bg" aria-label="Terms and Conditions Header">
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <FileText size={13} style={{ display: 'inline', marginRight: '6px' }} />
                WEBSITE USAGE TERMS
              </span>
              <h1 className="inner-hero-title">
                Terms &amp; <span className="accent-cyan">Conditions</span>
              </h1>
            </div>
          </div>
        </section>

        <section className="inner-white-section">
          <div className="container" style={{ maxWidth: '820px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', color: '#334155', lineHeight: 1.75, fontSize: '15px' }}>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  1. Acceptance of Terms
                </h2>
                <p>
                  By accessing or using this website operated by Thenam Software Solutions, you agree to comply with these Terms &amp; Conditions and all applicable laws.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  2. Project Quotes &amp; Engagements
                </h2>
                <p>
                  Information presented on our website—including service tiers, timelines, and sample estimates—is for general informational purposes. Formal deliverables, timelines, and pricing are governed by written project proposals or service agreements executed with clients.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  3. Intellectual Property
                </h2>
                <p>
                  Website branding, visual assets, copy, and product showcases displayed on this site belong to Thenam Software Solutions or their respective project owners and may not be redistributed without permission.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  4. Contact Information
                </h2>
                <p>
                  Questions regarding these terms can be directed to{' '}
                  <a href="mailto:admin@thenamsoftwaresolutions.com" style={{ color: '#0284c7', fontWeight: 600 }}>
                    admin@thenamsoftwaresolutions.com
                  </a>{' '}
                  or via our <Link href="/contact" style={{ color: '#0284c7', fontWeight: 600 }}>Contact page</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
