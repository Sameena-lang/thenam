import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import JsonLd from '@/components/JsonLd'
import SeoFaqSection from '@/components/SeoFaqSection'
import type { ServiceLandingConfig } from '@/lib/service-landing-data'
import {
  SITE_NAME,
  buildBreadcrumbSchema,
  buildFaqSchema,
  getRequestOrigin,
  resolveAbsoluteUrl,
} from '@/lib/seo'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react'

interface ServiceLandingTemplateProps {
  config: ServiceLandingConfig
}

export default async function ServiceLandingTemplate({ config }: ServiceLandingTemplateProps) {
  const origin = await getRequestOrigin()

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: config.serviceType,
    serviceType: config.serviceType,
    description: config.metaDescription,
    url: resolveAbsoluteUrl(config.path, origin),
    provider: {
      '@type': 'Organization',
      ...(origin ? { '@id': `${origin}/#organization` } : {}),
      name: SITE_NAME,
    },
    areaServed: ['Chennai', 'Tamil Nadu', 'India'],
  }

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: config.shortName, path: config.path },
            ],
            origin
          ),
          serviceSchema,
          buildFaqSchema(config.faqs),
        ]}
      />
      <Header />

      <main>
        {/* ========================================================
            SERVICE HERO
            ======================================================== */}
        <section className="inner-page-hero services-hero-with-bg" aria-label={config.shortName}>
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div style={{ marginBottom: '20px' }}>
              <Link
                href="/services"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#38bdf8',
                  textDecoration: 'none',
                }}
              >
                <ArrowLeft size={14} />
                <span>All Software Services</span>
              </Link>
            </div>

            <div className="inner-hero-content" style={{ maxWidth: '760px' }}>
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                {config.eyebrow}
              </span>
              <h1 className="inner-hero-title">
                {config.h1Start} <span className="accent-cyan">{config.h1Cyan}</span>{' '}
                <span className="accent-lime">{config.h1Lime}</span>
              </h1>
              <p className="inner-hero-desc">{config.heroIntro}</p>

              <div className="hero-btn-row" style={{ marginTop: '24px' }}>
                <Link href="/contact" className="quote-btn">
                  <span>Request a Free Consultation</span>
                  <ArrowRight size={15} />
                </Link>
                <a href={config.capabilities ? '#capabilities' : '#overview'} className="explore-btn">
                  <span>{config.capabilities ? 'Explore Capabilities' : 'Explore Overview'}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SERVICE OVERVIEW & BUSINESS VALUE
            ======================================================== */}
        <section className="inner-white-section" id="overview">
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
                gap: '42px',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <span className="section-eyebrow">{config.overview.eyebrow}</span>
                <h2 className="section-title-large">
                  {config.overview.titleStart}{' '}
                  <span className="accent-cyan-dark">{config.overview.titleCyan}</span>{' '}
                  <span className="accent-lime-dark">{config.overview.titleLime}</span>
                </h2>
                {config.overview.paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    style={{ fontSize: '15px', lineHeight: 1.72, color: '#475569', margin: 0 }}
                  >
                    {text}
                  </p>
                ))}

                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '18px 20px',
                    marginTop: '6px',
                  }}
                >
                  <p
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#0284c7',
                      margin: '0 0 12px',
                    }}
                  >
                    {config.overview.highlightsTitle}
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {config.overview.highlights.map((item) => (
                      <div
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '13.5px',
                          fontWeight: 600,
                          color: '#0f172a',
                        }}
                      >
                        <CheckCircle2 size={15} style={{ color: '#10b981', flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
                }}
              >
                <img
                  src={config.overview.showcaseImage}
                  alt={config.overview.showcaseAlt}
                  width={927}
                  height={536}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '380px',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            CAPABILITIES GRID
            ======================================================== */}
        {config.capabilities && (
          <section className="inner-pale-section" id="capabilities">
            <div className="container">
              <div className="section-head-split" style={{ marginBottom: '44px' }}>
                <div>
                  <span className="section-eyebrow">
                    <Layers size={12} style={{ display: 'inline', marginRight: '6px' }} />
                    {config.capabilities.eyebrow}
                  </span>
                  <h2 className="section-title-large">
                    {config.capabilities.titleStart}{' '}
                    <span className="accent-cyan-dark">{config.capabilities.titleCyan}</span>{' '}
                    <span className="accent-lime-dark">{config.capabilities.titleLime}</span>
                  </h2>
                </div>
                <p className="section-desc-light" style={{ maxWidth: '420px' }}>
                  {config.capabilities.subtitle}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                  gap: '24px',
                }}
              >
                {config.capabilities.items.map((cap, idx) => (
                  <article
                    key={cap.title}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderTop: idx % 2 === 0 ? '3px solid #00c9f2' : '3px solid #84cc16',
                      borderRadius: '18px',
                      padding: '26px',
                      boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '19px',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: 0,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {cap.title}
                    </h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#475569', margin: 0 }}>
                      {cap.description}
                    </p>
                    <div
                      style={{
                        borderTop: '1px solid #f1f5f9',
                        paddingTop: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      {cap.points.map((pt) => (
                        <div
                          key={pt}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '8px',
                            fontSize: '13px',
                            color: '#1e293b',
                          }}
                        >
                          <CheckCircle2
                            size={14}
                            style={{ color: '#10b981', flexShrink: 0, marginTop: '3px' }}
                          />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ========================================================
            WHO THIS IS SUITABLE FOR
            ======================================================== */}
        <section className="inner-white-section">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '40px' }}>
              <div>
                <span className="section-eyebrow">
                  <Users size={12} style={{ display: 'inline', marginRight: '6px' }} />
                  {config.audiences.eyebrow}
                </span>
                <h2 className="section-title-large">
                  {config.audiences.titleStart}{' '}
                  <span className="accent-cyan-dark">{config.audiences.titleCyan}</span>{' '}
                  <span className="accent-lime-dark">{config.audiences.titleLime}</span>
                </h2>
              </div>
              <p className="section-desc-light" style={{ maxWidth: '420px' }}>
                {config.audiences.subtitle}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
                gap: '22px',
              }}
            >
              {config.audiences.groups.map((grp) => (
                <article
                  key={grp.title}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '24px',
                  }}
                >
                  <h3
                    style={{
                      fontSize: '17.5px',
                      fontWeight: 800,
                      color: '#0f172a',
                      margin: '0 0 8px',
                    }}
                  >
                    {grp.title}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#475569', margin: 0 }}>
                    {grp.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            ENGINEERING DELIVERY WORKFLOW (NAVY CONTRAST BAND)
            ======================================================== */}
        <section
          style={{
            background: '#031422',
            color: '#ffffff',
            padding: '80px 0',
            borderTop: '1px solid #162642',
          }}
          aria-label="Engineering Delivery Approach"
        >
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 44px' }}>
              <span className="section-eyebrow" style={{ color: '#00c9f2' }}>
                {config.process.eyebrow}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif',
                  fontSize: 'clamp(26px, 3.4vw, 38px)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  margin: '0 0 12px',
                  color: '#ffffff',
                }}
              >
                {config.process.titleStart}{' '}
                <span className="accent-cyan">{config.process.titleCyan}</span>{' '}
                <span className="accent-lime">{config.process.titleLime}</span>
              </h2>
              <p style={{ fontSize: '15px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                {config.process.subtitle}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '20px',
              }}
            >
              {config.process.steps.map((item, idx) => (
                <div
                  key={item.step}
                  style={{
                    background: '#07172a',
                    border: '1px solid #1a3352',
                    borderRadius: '16px',
                    padding: '24px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '13px',
                      fontWeight: 800,
                      color: idx % 2 === 0 ? '#00c9f2' : '#9ee535',
                      letterSpacing: '0.12em',
                      marginBottom: '10px',
                    }}
                  >
                    STEP {item.step}
                  </span>
                  <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: '#ffffff', margin: '0 0 8px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#94a3b8', margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            SUPPORTING EXAMPLES & RELATED SERVICES
            ======================================================== */}
        <section className="inner-white-section">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '40px' }}>
              <div>
                <span className="section-eyebrow">
                  <Compass size={12} style={{ display: 'inline', marginRight: '6px' }} />
                  {config.examples.eyebrow}
                </span>
                <h2 className="section-title-large">
                  {config.examples.titleStart}{' '}
                  <span className="accent-cyan-dark">{config.examples.titleCyan}</span>{' '}
                  <span className="accent-lime-dark">{config.examples.titleLime}</span>
                </h2>
              </div>
              <p className="section-desc-light" style={{ maxWidth: '420px' }}>
                {config.examples.subtitle}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '22px',
                marginBottom: '56px',
              }}
            >
              {config.examples.items.map((ex) => (
                <article
                  key={ex.title}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '18px',
                    padding: '26px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '11px',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: '#0284c7',
                        marginBottom: '8px',
                      }}
                    >
                      {ex.category}
                    </span>
                    <h3
                      style={{
                        fontSize: '19px',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: '0 0 8px',
                      }}
                    >
                      {ex.title}
                    </h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#475569', margin: 0 }}>
                      {ex.description}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={ex.href}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '13.5px',
                        fontWeight: 700,
                        color: '#0284c7',
                        textDecoration: 'none',
                      }}
                    >
                      <span>{ex.linkLabel}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Related Services & All Services Hub Navigation */}
            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                paddingTop: '44px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '24px',
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif',
                    fontSize: '22px',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: 0,
                  }}
                >
                  Explore Related Software Services
                </h2>
                <Link
                  href="/services"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    color: '#0284c7',
                    textDecoration: 'none',
                  }}
                >
                  <span>Back to All Services</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: '18px',
                }}
              >
                {config.relatedServices.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '20px',
                      textDecoration: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontSize: '16px',
                          fontWeight: 800,
                          color: '#0f172a',
                          margin: '0 0 6px',
                        }}
                      >
                        {rel.title}
                      </h3>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: '#475569', margin: 0 }}>
                        {rel.description}
                      </p>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#0284c7',
                      }}
                    >
                      <span>Explore Service</span>
                      <ArrowRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            VISIBLE FAQs
            ======================================================== */}
        <SeoFaqSection
          eyebrow="SERVICE QUESTIONS"
          heading={`${config.shortName}`}
          headingHighlight="FAQ"
          description="Common questions from prospective clients exploring this service."
          faqs={config.faqs}
          background="pale"
        />

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
