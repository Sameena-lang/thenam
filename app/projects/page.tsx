import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import JsonLd from '@/components/JsonLd'
import { ALL_PROJECTS } from '@/lib/projects-data'
import { getAllProjects } from '@/lib/db'
import {
  buildBreadcrumbSchema,
  createPageMetadata,
  getRequestOrigin,
} from '@/lib/seo'
import { Sparkles, ArrowRight, Compass } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = createPageMetadata({
  title: 'Software Development Portfolio & Case Studies | Thenam',
  description:
    'Explore Thenam Software Solutions client projects and case studies: web applications, D2C e-commerce storefronts, web portals, and CRM/ERP systems.',
  path: '/projects',
  keywords: [
    'Software development portfolio',
    'Software development case studies',
    'Client web application projects',
    'D2C e-commerce portfolio',
  ],
  image: '/projects/swekas-browser-exact.png',
  imageAlt: 'Swekas Luxe web application and e-commerce case study by Thenam',
})

export default async function ProjectsIndexPage() {
  const [dbProjects, origin] = await Promise.all([
    getAllProjects(false),
    getRequestOrigin(),
  ])
  const projects = dbProjects.length > 0 ? dbProjects : ALL_PROJECTS

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Projects', path: '/projects' },
            ],
            origin
          ),
        ]}
      />
      <Header />

      <main>
        <section className="inner-page-hero services-hero-with-bg" aria-label="Projects Header">
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                SOFTWARE DEVELOPMENT PORTFOLIO &amp; CASE STUDIES
              </span>
              <h1 className="inner-hero-title">
                Software development <span className="accent-cyan">portfolio</span> &amp;{' '}
                <span className="accent-lime">case studies.</span>
              </h1>
              <p className="inner-hero-desc">
                Inspect shipped client builds across D2C e-commerce storefronts, digital booking portals, editorial websites, and custom CRM/ERP software systems.
              </p>
              <div className="hero-btn-row" style={{ marginTop: '24px' }}>
                <Link href="/contact" className="quote-btn">
                  <span>Start Your Project</span>
                  <ArrowRight size={15} />
                </Link>
                <a href="#projects-grid" className="explore-btn">
                  <span>Explore Portfolio</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="inner-white-section" id="projects-grid">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '52px' }}>
              <div>
                <span className="section-eyebrow">PORTFOLIO SHOWCASE</span>
                <h2 className="section-title-large">
                  Featured <span className="accent-cyan-dark">client</span>{' '}
                  <span className="accent-lime-dark">launches.</span>
                </h2>
              </div>
              <p className="section-desc-light" style={{ maxWidth: '460px' }}>
                Review client case studies across web applications, digital storefronts, and custom business software. Explore our{' '}
                <Link href="/services" style={{ color: '#0284c7', fontWeight: 600 }}>
                  engineering services
                </Link>
                ,{' '}
                <Link href="/products" style={{ color: '#0284c7', fontWeight: 600 }}>
                  software products
                </Link>
                , or{' '}
                <Link href="/contact" style={{ color: '#0284c7', fontWeight: 600 }}>
                  request a similar build
                </Link>.
              </p>
            </div>

            {projects.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                {/* Flagship Spotlight Project */}
                <article
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '22px',
                    padding: '28px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                    gap: '32px',
                    alignItems: 'center',
                    boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)',
                  }}
                >
                  <div
                    style={{
                      display: 'block',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      border: '1px solid #e2e8f0',
                      background: '#ffffff',
                      aspectRatio: '16 / 10',
                    }}
                  >
                    <img
                      src={projects[0].mockupImage || projects[0].thumbnail || '/projects/swekas-browser-exact.png'}
                      alt={`${projects[0].titleFirst} ${projects[0].titleSecond} showcase`}
                      width={446}
                      height={247}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          color: '#0284c7',
                          background: '#e0f2fe',
                          border: '1px solid #bae6fd',
                          padding: '4px 12px',
                          borderRadius: '999px',
                        }}
                      >
                        Featured Case Study
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>
                        {projects[0].category} · {projects[0].year}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif',
                        fontSize: 'clamp(26px, 3vw, 34px)',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: 0,
                        letterSpacing: '-0.025em',
                      }}
                    >
                      {projects[0].titleFirst} {projects[0].titleSecond}
                    </h3>

                    <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                      {projects[0].subtitle || projects[0].shortDesc}
                    </p>

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '4px' }}>
                      <span className="featured-pill-tag">{projects[0].practice}</span>
                      <span className="featured-pill-tag">{projects[0].phase}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px' }}>
                      <Link
                        href={`/projects/${projects[0].slug}`}
                        className="quote-btn"
                        aria-label={`View ${projects[0].titleFirst} ${projects[0].titleSecond} case study`}
                        style={{ padding: '11px 20px', fontSize: '13.5px' }}
                      >
                        <span>View Case Study</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>

                {/* Remaining Projects 2-Column Editorial Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                    gap: '26px',
                  }}
                >
                  {projects.slice(1).map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      className="p-project-card"
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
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
                          height: '220px',
                          width: '100%',
                          overflow: 'hidden',
                          background: '#f8fafc',
                          borderBottom: '1px solid #f1f5f9',
                        }}
                      >
                        <img
                          src={p.thumbnail || p.mockupImage || '/projects/swekas-browser-exact.png'}
                          alt={`${p.titleFirst} ${p.titleSecond} showcase`}
                          width={446}
                          height={247}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      </div>

                      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            {p.category}
                          </span>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
                            {p.year}
                          </span>
                        </div>

                        <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
                          {p.titleFirst} {p.titleSecond}
                        </h3>
                        <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6, margin: '0 0 18px', flex: 1 }}>
                          {p.subtitle || p.shortDesc}
                        </p>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            paddingTop: '14px',
                            borderTop: '1px solid #f1f5f9',
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '12px',
                              fontWeight: 600,
                              color: '#334155',
                              background: '#f1f5f9',
                              padding: '4px 10px',
                              borderRadius: '6px',
                            }}
                          >
                            <Compass size={12} style={{ color: '#0284c7' }} />
                            <span>{p.practice || p.tag}</span>
                          </span>

                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: 700,
                              color: '#0284c7',
                            }}
                          >
                            <span>View Case Study</span>
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
