import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import DynamicContentBlock from '@/components/DynamicContentBlock'
import JsonLd from '@/components/JsonLd'
import { getPublicServices } from '@/lib/public-services'
import {
  buildBreadcrumbSchema,
  buildServicesSchema,
  createPageMetadata,
  getRequestOrigin,
} from '@/lib/seo'
import {
  Monitor,
  Cpu,
  Code2,
  Cog,
  Smartphone,
  Cloud,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = createPageMetadata({
  title: 'Software Development Services in Chennai | Thenam',
  description:
    'Custom software development services in Chennai covering web and app development, AI agents, CRM/ERP software, business automation, and cloud engineering.',
  path: '/services',
  keywords: [
    'Software development services in Chennai',
    'Custom software development company in Chennai',
    'Web development company in Chennai',
    'Mobile app development company in Chennai',
    'AI development company in Chennai',
  ],
  image: '/services/services-hero-bg.jpg',
  imageAlt: 'Software development services in Chennai by Thenam Software Solutions',
})

const SERVICE_RELATED_LINKS: Record<string, { href: string; label: string }> = {
  'web-development': { href: '/services/web-development', label: 'Web Development Service' },
  'ai-machine-learning': { href: '/services/ai-agent-development', label: 'AI Agent Development' },
  'custom-software': { href: '/services/custom-software-development', label: 'Custom Software Service' },
  'business-automation': { href: '/services/business-automation', label: 'Business Automation Service' },
  'mobile-apps': { href: '/services/mobile-app-development', label: 'Mobile App Development' },
  'cloud-devops': { href: '/about', label: 'About Our Engineering' },
}

const SERVICE_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/services/media_1793177571454_be4ff352.jpg': { width: 705, height: 534 },
  '/services/web-development.jpg': { width: 705, height: 534 },
  '/services/ai-machine-learning.jpg': { width: 513, height: 525 },
  '/services/custom-software.jpg': { width: 927, height: 536 },
  '/services/media_1793177731362_e9e3a465.jpg': { width: 1024, height: 682 },
  '/services/business-automation.jpg': { width: 1024, height: 682 },
  '/services/media_1793177742676_42188474.jpg': { width: 1024, height: 543 },
  '/services/mobile-app-development.jpg': { width: 1024, height: 543 },
  '/services/cloud-devops.png': { width: 528, height: 534 },
}

const ICON_MAP: Record<
  string,
  React.ComponentType<{ size?: number | string; style?: React.CSSProperties; className?: string }>
> = {
  Monitor,
  Cpu,
  Code2,
  Cog,
  Smartphone,
  Cloud,
}

export default async function ServicesPage() {
  const [serviceCategories, origin] = await Promise.all([
    getPublicServices(),
    getRequestOrigin(),
  ])

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
            ],
            origin
          ),
          buildServicesSchema(serviceCategories, origin),
        ]}
      />
      <Header />

      <main>
        {/* ========================================================
            SERVICES PAGE HERO
            ======================================================== */}
        <section className="inner-page-hero services-hero-with-bg" aria-label="Services Header">
          {/* Background image layers */}
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                OUR CAPABILITIES &amp; EXPERTISE
              </span>
              <h1 className="inner-hero-title">
                Software development <span className="accent-cyan">services</span> in Chennai for{' '}
                <span className="accent-lime">business growth.</span>
              </h1>
              <p className="inner-hero-desc">
                Explore web and app development, custom AI agents, bespoke business software, workflow automation, mobile apps, and cloud solutions engineered by our team.
              </p>
              <div className="hero-btn-row" style={{ marginTop: '24px' }}>
                <Link href="/contact" className="quote-btn">
                  <span>Get a Free Project Quote</span>
                  <ArrowRight size={15} />
                </Link>
                <a href="#services-list" className="explore-btn">
                  <span>Browse All Services</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            DETAILED SERVICES LIST ("Explore our core offerings.")
            ======================================================== */}
        <section className="inner-white-section" id="services-list">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '60px' }}>
              <div>
                <span className="section-eyebrow">SPECIALIZED DOMAINS</span>
                <h2 className="section-title-large">
                  Explore our <span className="accent-cyan-dark">core</span>{' '}
                  <span className="accent-lime-dark">offerings.</span>
                </h2>
              </div>
              <p className="section-desc-light" style={{ maxWidth: '440px' }}>
                Custom business software, web development, mobile applications, and digital transformation services engineered in Chennai with scalability and ROI from day one.{' '}
                <Link href="/projects" style={{ color: '#0284c7', fontWeight: 600 }}>
                  Explore client projects
                </Link>{' '}
                or{' '}
                <Link href="/products" style={{ color: '#0284c7', fontWeight: 600 }}>
                  view software products
                </Link>.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
                gap: '28px',
              }}
            >
              {serviceCategories.map((service, index) => {
                const Icon = ICON_MAP[service.icon_name] || Monitor
                const showBadge =
                  Boolean(service.badge) &&
                  !service.badge.includes('₹') &&
                  !service.badge.includes('Rs.') &&
                  !/starting|from\s*[₹$]/i.test(service.badge)

                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className="service-box-card"
                    style={{
                      minHeight: '420px',
                      padding: '28px 26px 26px',
                      borderTop: index % 2 === 0 ? '3px solid #00c9f2' : '3px solid #84cc16',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '18px',
                        }}
                      >
                        <div className={`service-icon-wrap ${service.color_class}`} style={{ margin: 0 }}>
                          <Icon size={24} />
                        </div>
                        {showBadge ? (
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: '800',
                              padding: '5px 12px',
                              borderRadius: '999px',
                              background: '#f0f9ff',
                              color: '#0284c7',
                              border: '1px solid #bae6fd',
                            }}
                          >
                            {service.badge}
                          </span>
                        ) : (
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: '700',
                              color: '#64748b',
                              letterSpacing: '0.08em',
                            }}
                          >
                            0{index + 1}
                          </span>
                        )}
                      </div>

                      {service.image_url && (
                        <div
                          className="service-card-media-wrap"
                          style={{
                            height: '200px',
                            marginBottom: '20px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            border: '1px solid #e2e8f0',
                          }}
                        >
                          {(() => {
                            const dims =
                              (service.image_url && SERVICE_IMAGE_DIMENSIONS[service.image_url]) ||
                              { width: 927, height: 536 }
                            return (
                              <img
                                src={service.image_url}
                                alt={service.image_alt || `${service.title} - Thenam Software Solutions`}
                                className="service-card-img"
                                width={dims.width}
                                height={dims.height}
                                loading={index < 3 ? 'eager' : 'lazy'}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            )
                          })()}
                        </div>
                      )}

                      <h3
                        className="service-card-title"
                        style={{ fontSize: '21.5px', fontWeight: 800, color: '#0f172a', marginBottom: service.subtitle ? '6px' : '12px' }}
                      >
                        {service.title}
                      </h3>
                      {service.subtitle ? (
                        <p
                          style={{
                            fontSize: '13.5px',
                            color: '#0284c7',
                            fontWeight: '700',
                            marginBottom: '10px',
                          }}
                        >
                          {service.subtitle}
                        </p>
                      ) : null}

                      <p
                        className="service-card-desc"
                        style={{ fontSize: '14px', lineHeight: '1.68', color: '#475569', marginBottom: '20px' }}
                      >
                        {service.description}
                      </p>

                      <div
                        style={{
                          borderTop: '1px solid #e2e8f0',
                          paddingTop: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '9px',
                        }}
                      >
                        {service.features.map((feat, i) => (
                          <div
                            key={i}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '9px',
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#1e293b',
                            }}
                          >
                            <CheckCircle2 size={15} style={{ color: '#10b981', flexShrink: 0 }} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="service-card-foot" style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', gap: '12px', flexWrap: 'wrap' }}>
                      <Link
                        href={SERVICE_RELATED_LINKS[service.id]?.href || '/projects'}
                        style={{
                          fontSize: '12.5px',
                          fontWeight: 700,
                          color: '#0284c7',
                          textDecoration: 'none',
                        }}
                      >
                        {SERVICE_RELATED_LINKS[service.id]?.label || 'View Portfolio'} →
                      </Link>
                      <Link
                        href="/contact"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: 700,
                          color: '#ffffff',
                          background: '#0f172a',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          textDecoration: 'none',
                        }}
                      >
                        <span>Request Quote</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Dynamic Services Content from Admin */}
            <DynamicContentBlock
              page="services"
              eyebrow="ADDITIONAL CAPABILITIES"
              heading="Custom Packages &"
              headingHighlight="Offerings"
              description="Explore specialized service models, case studies, and enterprise solutions customized for our clients."
            />
          </div>
        </section>

        {/* ========================================================
            ENGINEERING DELIVERY WORKFLOW (NAVY CONTRAST BAND)
            ======================================================== */}
        <section
          style={{
            background: '#031422',
            color: '#ffffff',
            padding: '84px 0',
            borderTop: '1px solid #162642',
          }}
          aria-label="Our Software Engineering Process"
        >
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
              <span className="section-eyebrow" style={{ color: '#00c9f2' }}>
                DELIVERY METHODOLOGY
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif',
                  fontSize: 'clamp(28px, 3.6vw, 42px)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  margin: '0 0 12px',
                  color: '#ffffff',
                }}
              >
                How we take software from <span className="accent-cyan">idea</span> to{' '}
                <span className="accent-lime">production.</span>
              </h2>
              <p style={{ fontSize: '15px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                Structured engineering milestones, weekly demos, and transparent documentation for every client in Chennai and globally.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '20px',
              }}
            >
              {[
                {
                  step: '01',
                  title: 'Discovery & Architecture',
                  desc: 'Map business workflows, system requirements, database design, and delivery milestones clearly before coding starts.',
                },
                {
                  step: '02',
                  title: 'UX Systems & Prototyping',
                  desc: 'Design responsive interfaces, component libraries, and conversion flows built for desktop and mobile clarity.',
                },
                {
                  step: '03',
                  title: 'Full-Stack & AI Sprints',
                  desc: 'Ship production code in agile cycles covering Next.js frontends, custom APIs, mobile apps, and AI agents.',
                },
                {
                  step: '04',
                  title: 'Launch, Security & Scale',
                  desc: 'Execute QA, SEO/performance tuning, cloud deployment, and ongoing operational support.',
                },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  style={{
                    background: '#07172a',
                    border: '1px solid #1a3352',
                    borderRadius: '16px',
                    padding: '26px 24px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '13px',
                      fontWeight: 800,
                      color: idx % 2 === 0 ? '#00c9f2' : '#9ee535',
                      letterSpacing: '0.12em',
                      marginBottom: '12px',
                    }}
                  >
                    STEP {item.step}
                  </span>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff', margin: '0 0 10px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#94a3b8', margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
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
