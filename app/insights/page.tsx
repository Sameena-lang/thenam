import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import JsonLd from '@/components/JsonLd'
import { getPublishedInsights } from '@/lib/insights-data'
import { buildBreadcrumbSchema, createPageMetadata, getRequestOrigin } from '@/lib/seo'
import { ArrowRight, BookOpen, Calendar, Clock, Sparkles } from 'lucide-react'

export const metadata: Metadata = createPageMetadata({
  title: 'Software Insights & Practical Guides | Thenam Chennai',
  description:
    'Practical guides on custom software development, WhatsApp workflow automation, Tamil AI chatbots, and digital operations for Chennai startups and SMEs.',
  path: '/insights',
  keywords: [
    'software development insights chennai',
    'business automation guides',
    'custom software vs off the shelf',
    'tamil ai chatbot guide',
  ],
  image: '/hero-bg.png',
  imageAlt: 'Thenam Software Solutions Insights and Practical Engineering Guides',
})

export default async function InsightsPage() {
  const origin = await getRequestOrigin()
  const articles = getPublishedInsights()

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: 'Home', path: '/' },
            { name: 'Insights', path: '/insights' },
          ],
          origin
        )}
      />
      <Header />

      <main>
        <section className="inner-page-hero services-hero-with-bg" aria-label="Insights Header">
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="inner-hero-content" style={{ maxWidth: '760px' }}>
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                PRACTICAL GUIDES FOR STARTUPS &amp; SMES
              </span>
              <h1 className="inner-hero-title">
                Software <span className="accent-cyan">insights</span> &amp;{' '}
                <span className="accent-lime">practical guides.</span>
              </h1>
              <p className="inner-hero-desc">
                Actionable engineering guidance covering custom business software decisions, WhatsApp workflow automation, and Tamil-first conversational AI—grounded in what teams actually build and deploy.
              </p>
              <div className="hero-btn-row" style={{ marginTop: '24px' }}>
                <Link href="/services" className="explore-btn">
                  <span>Explore Our Services</span>
                  <ArrowRight size={15} />
                </Link>
                <Link href="/contact" className="quote-btn">
                  <span>Discuss Your Project</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="inner-white-section">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '48px' }}>
              <div>
                <span className="section-eyebrow">
                  <BookOpen size={12} style={{ display: 'inline', marginRight: '6px' }} />
                  PUBLISHED ARTICLES
                </span>
                <h2 className="section-title-large">
                  Engineering notes &amp;{' '}
                  <span className="accent-cyan-dark">business</span>{' '}
                  <span className="accent-lime-dark">guides.</span>
                </h2>
              </div>
              <p className="section-desc-light" style={{ maxWidth: '440px' }}>
                Explore practical decision frameworks alongside our{' '}
                <Link href="/services" style={{ color: '#0284c7', fontWeight: 600 }}>
                  software services
                </Link>
                ,{' '}
                <Link href="/products" style={{ color: '#0284c7', fontWeight: 600 }}>
                  proprietary products
                </Link>
                , and{' '}
                <Link href="/projects" style={{ color: '#0284c7', fontWeight: 600 }}>
                  client case studies
                </Link>.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
                gap: '26px',
              }}
            >
              {articles.map((article, idx) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="p-project-card"
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderTop: idx % 2 === 0 ? '3px solid #00c9f2' : '3px solid #84cc16',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    boxShadow: '0 6px 24px rgba(15, 23, 42, 0.05)',
                  }}
                >
                  <div
                    style={{
                      display: 'block',
                      height: '205px',
                      overflow: 'hidden',
                      background: '#f8fafc',
                      borderBottom: '1px solid #f1f5f9',
                    }}
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      width={1024}
                      height={571}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  <div
                    style={{
                      padding: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: '#0284c7',
                          background: '#e0f2fe',
                          padding: '4px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        {article.category}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '12px',
                          color: '#64748b',
                          fontWeight: 600,
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={12} />
                          {article.publishedAt}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} />
                          {article.readingTime}
                        </span>
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif',
                        fontSize: '19.5px',
                        fontWeight: 800,
                        color: '#0f172a',
                        lineHeight: 1.32,
                        margin: 0,
                      }}
                    >
                      {article.title}
                    </h3>

                    <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#475569', margin: 0, flex: 1 }}>
                      {article.excerpt}
                    </p>

                    <div
                      style={{
                        paddingTop: '14px',
                        borderTop: '1px solid #f1f5f9',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                        By {article.author}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          color: '#0284c7',
                        }}
                      >
                        <span>Read Article</span>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
