import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'
import { ShieldCheck } from 'lucide-react'

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy | Thenam Software Solutions',
  description:
    'Read the Privacy Policy of Thenam Software Solutions covering contact quote inquiries, career applications, NDA handling, and aggregate site analytics.',
  path: '/privacy',
  imageAlt: 'Thenam Software Solutions Privacy Policy',
})

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <Header />

      <main>
        <section className="inner-page-hero services-hero-with-bg" aria-label="Privacy Policy Header">
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <ShieldCheck size={13} style={{ display: 'inline', marginRight: '6px' }} />
                LEGAL &amp; DATA PRIVACY
              </span>
              <h1 className="inner-hero-title">
                Privacy <span className="accent-cyan">Policy</span>
              </h1>
            </div>
          </div>
        </section>

        <section className="inner-white-section">
          <div className="container" style={{ maxWidth: '820px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', color: '#334155', lineHeight: 1.75, fontSize: '15px' }}>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  1. Information We Collect
                </h2>
                <p>
                  When you submit a project quote inquiry, career application, or appointment request on the Thenam Software Solutions website, we collect the contact details you voluntarily provide (such as your name, email address, phone number, company name, and project description).
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  2. How We Use Information
                </h2>
                <p>
                  Submitted information is used to respond to your service inquiries, evaluate job applications, schedule consultations, and improve website reliability and user experience through aggregate analytics.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  3. Data Security &amp; Confidentiality
                </h2>
                <p>
                  We do not sell personal inquiry data to third parties. Project briefs and business requirements shared during discovery may also be covered under a mutual Non-Disclosure Agreement (NDA) upon request.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  4. Contact
                </h2>
                <p>
                  For questions or requests regarding your submitted information, contact Thenam Software Solutions (28, Ponniyamman Koil Street, Alapakkam, Porur, Chennai, Tamil Nadu 600116) at{' '}
                  <a href="mailto:admin@thenamsoftwaresolutions.com" style={{ color: '#0284c7', fontWeight: 600 }}>
                    admin@thenamsoftwaresolutions.com
                  </a>{' '}
                  or visit our <Link href="/contact" style={{ color: '#0284c7', fontWeight: 600 }}>Contact page</Link>.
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
