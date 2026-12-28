import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { getAllProductsFromDb, getAllProjects } from '@/lib/db'
import { getPublishedInsights } from '@/lib/insights-data'
import { getPublicServices } from '@/lib/public-services'
import { ALL_PROJECTS } from '@/lib/projects-data'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'
import { Map } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = createPageMetadata({
  title: 'HTML Sitemap | Thenam Software Solutions',
  description:
    'Browse the complete HTML sitemap for Thenam Software Solutions including core pages, Chennai software services, products, and client case studies.',
  path: '/sitemap',
  imageAlt: 'Thenam Software Solutions Website HTML Sitemap',
})

export default async function HtmlSitemapPage() {
  const [services, products, dbProjects] = await Promise.all([
    getPublicServices(),
    getAllProductsFromDb(true),
    getAllProjects(false),
  ])

  const projects = dbProjects.length > 0 ? dbProjects : ALL_PROJECTS
  const insights = getPublishedInsights()

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Sitemap', path: '/sitemap' },
        ])}
      />
      <Header />

      <main>
        <section className="inner-page-hero services-hero-with-bg" aria-label="Sitemap Header">
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <Map size={13} style={{ display: 'inline', marginRight: '6px' }} />
                SITE DIRECTORY
              </span>
              <h1 className="inner-hero-title">
                Website <span className="accent-cyan">Sitemap</span>
              </h1>
            </div>
          </div>
        </section>

        <section className="inner-white-section">
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '32px',
              }}
            >
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  Core Pages
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  <li><Link href="/" style={{ color: '#0284c7', fontWeight: 600 }}>Home</Link></li>
                  <li><Link href="/services" style={{ color: '#0284c7', fontWeight: 600 }}>Services</Link></li>
                  <li><Link href="/products" style={{ color: '#0284c7', fontWeight: 600 }}>Products</Link></li>
                  <li><Link href="/projects" style={{ color: '#0284c7', fontWeight: 600 }}>Projects</Link></li>
                  <li><Link href="/insights" style={{ color: '#0284c7', fontWeight: 600 }}>Insights &amp; Guides</Link></li>
                  <li><Link href="/about" style={{ color: '#0284c7', fontWeight: 600 }}>About Us</Link></li>
                  <li><Link href="/collaboration" style={{ color: '#0284c7', fontWeight: 600 }}>Collaboration</Link></li>
                  <li><Link href="/careers" style={{ color: '#0284c7', fontWeight: 600 }}>Careers</Link></li>
                  <li><Link href="/contact" style={{ color: '#0284c7', fontWeight: 600 }}>Contact &amp; Free Quote</Link></li>
                  <li><Link href="/privacy" style={{ color: '#0284c7', fontWeight: 600 }}>Privacy Policy</Link></li>
                  <li><Link href="/terms" style={{ color: '#0284c7', fontWeight: 600 }}>Terms &amp; Conditions</Link></li>
                </ul>
              </div>

              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  Services
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link href={`/services#${s.id}`} style={{ color: '#0284c7', fontWeight: 600 }}>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  <li><Link href="/services/custom-software-development" style={{ color: '#0284c7', fontWeight: 600 }}>Custom Software Development in Chennai</Link></li>
                  <li><Link href="/services/web-development" style={{ color: '#0284c7', fontWeight: 600 }}>Web Development in Chennai</Link></li>
                  <li><Link href="/services/ai-agent-development" style={{ color: '#0284c7', fontWeight: 600 }}>AI Agent Development in Chennai</Link></li>
                  <li><Link href="/services/mobile-app-development" style={{ color: '#0284c7', fontWeight: 600 }}>Mobile App Development in Chennai</Link></li>
                  <li><Link href="/services/business-automation" style={{ color: '#0284c7', fontWeight: 600 }}>Business Process Automation in Chennai</Link></li>
                </ul>
              </div>

              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  Products
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  {products.map((p) => (
                    <li key={p.id}>
                      <Link href={`/products/${p.id}`} style={{ color: '#0284c7', fontWeight: 600 }}>
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  Projects
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  {projects.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/projects/${p.slug}`} style={{ color: '#0284c7', fontWeight: 600 }}>
                        {p.titleFirst} {p.titleSecond}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  Insights &amp; Guides
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  {insights.map((article) => (
                    <li key={article.slug}>
                      <Link href={`/insights/${article.slug}`} style={{ color: '#0284c7', fontWeight: 600 }}>
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

