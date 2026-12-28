import { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import CollaborationSection from '@/components/CollaborationSection'
import DynamicContentBlock from '@/components/DynamicContentBlock'
import JsonLd from '@/components/JsonLd'
import { Sparkles, ArrowRight } from 'lucide-react'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Technology Partnerships & Alliances | Thenam Chennai',
  description:
    'Collaborate with Thenam Software Solutions in Chennai on co-engineered web platforms, startup MVPs, AI workflows, and digital transformation programs.',
  path: '/collaboration',
  keywords: [
    'Technology partnerships Chennai',
    'Co-engineering software partners',
    'Digital transformation collaborations',
  ],
  image: '/images/digital-handshake.jpg',
  imageAlt: 'Thenam Software Solutions technology collaboration and partnership ecosystem',
})

export default function CollaborationPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Collaboration', path: '/collaboration' },
        ])}
      />
      <Header />

      <main>
        {/* ========================================================
            COLLABORATION HERO SECTION
            ======================================================== */}
        <section className="inner-page-hero collaboration-hero-with-bg" aria-label="Collaboration Header">
          {/* Background image layers */}
          <div className="collaboration-hero-bg-layer" aria-hidden="true">
            <div className="collaboration-hero-bg-img" />
            <div className="collaboration-hero-gradient-overlay" />
            <div className="collaboration-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 5, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                PARTNERSHIPS &amp; CO-ENGINEERING
              </span>
              <h1 className="inner-hero-title">
                Co-engineering the future with <span className="accent-cyan">visionary</span>{' '}
                <span className="accent-lime">partners.</span>
              </h1>
              <div className="hero-btn-row" style={{ marginTop: '24px' }}>
                <a href="#collaboration" className="quote-btn">
                  <span>Explore Collaboration Models</span>
                  <ArrowRight size={15} />
                </a>
                <Link href="/contact?topic=collaboration" className="explore-btn">
                  <span>Start a Conversation</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            COLLABORATION MODELS, CLIENT SHOWCASE & WORKFLOW
            ======================================================== */}
        <CollaborationSection />

        {/* Dynamic Collaboration Content from Admin */}
        <section className="container" style={{ paddingBottom: '40px' }}>
          <DynamicContentBlock
            page="collaboration"
            eyebrow="STRATEGIC ALLIANCES"
            heading="Partnership Initiatives &"
            headingHighlight="Programs"
            description="Explore joint research, technology pods, and ecosystem partnerships."
          />
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
