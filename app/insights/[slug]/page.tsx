import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import JsonLd from '@/components/JsonLd'
import {
  getInsightBySlugIncludingDraft,
  getPublishedInsights,
} from '@/lib/insights-data'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  createPageMetadata,
  getRequestOrigin,
} from '@/lib/seo'
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, User } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

const getCachedInsight = cache(async (slug: string) => getInsightBySlugIncludingDraft(slug))

export async function generateStaticParams() {
  return getPublishedInsights().map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getCachedInsight(slug)

  if (!article || article.status !== 'published') {
    return createPageMetadata({
      title: 'Article Not Found | Thenam Software Solutions',
      description: 'The requested article could not be found or is not yet published.',
      path: `/insights/${slug}`,
      noIndex: true,
    })
  }

  return createPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/insights/${article.slug}`,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
    image: article.image,
    imageAlt: article.imageAlt,
    type: 'article',
  })
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params
  const [article, origin] = await Promise.all([
    getCachedInsight(slug),
    getRequestOrigin(),
  ])

  if (!article || article.status !== 'published') {
    notFound()
  }

  const relatedArticles = getPublishedInsights().filter((a) => a.slug !== article.slug)

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
              { name: article.title, path: `/insights/${article.slug}` },
            ],
            origin
          ),
          buildArticleSchema(
            {
              slug: article.slug,
              title: article.title,
              description: article.metaDescription,
              author: article.author,
              publishedAt: article.publishedAt,
              updatedAt: article.updatedAt,
              image: article.image,
            },
            origin
          ),
        ]}
      />
      <Header />

      <main>
        {/* ========================================================
            ARTICLE HERO
            ======================================================== */}
        <section
          className="inner-page-hero services-hero-with-bg"
          aria-label={article.title}
          style={{ paddingBottom: '68px' }}
        >
          <div className="services-hero-bg-layer" aria-hidden="true">
            <div className="services-hero-bg-img" />
            <div className="services-hero-gradient-overlay" />
            <div className="services-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
                marginBottom: '22px',
              }}
            >
              <Link
                href="/insights"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#38bdf8',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <ArrowLeft size={14} />
                <span>All Insights &amp; Guides</span>
              </Link>

              <nav
                aria-label="Breadcrumb"
                style={{ color: '#94a3b8', fontSize: '13px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}
              >
                <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/insights" style={{ color: '#94a3b8', textDecoration: 'none' }}>Insights</Link>
                <span aria-hidden="true">/</span>
                <span style={{ color: '#ffffff' }}>{article.category}</span>
              </nav>
            </div>

            <div style={{ maxWidth: '840px' }}>
              <span className="inner-hero-eyebrow">{article.category}</span>
              <h1
                className="inner-hero-title"
                style={{ fontSize: 'clamp(30px, 3.8vw, 46px)', lineHeight: 1.15 }}
              >
                {article.title}
              </h1>
              <p className="inner-hero-desc" style={{ marginBottom: '22px' }}>
                {article.excerpt}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  flexWrap: 'wrap',
                  fontSize: '13px',
                  color: '#cbd5e1',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <User size={14} style={{ color: '#38bdf8' }} />
                  <span>{article.author}</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} style={{ color: '#38bdf8' }} />
                  <span>Published: {article.publishedAt}</span>
                </span>
                {article.updatedAt !== article.publishedAt && (
                  <span>Updated: {article.updatedAt}</span>
                )}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={14} style={{ color: '#9ee535' }} />
                  <span>{article.readingTime}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            ARTICLE CONTENT BODY
            ======================================================== */}
        <article className="inner-white-section" style={{ padding: '68px 0' }}>
          <div className="container" style={{ maxWidth: '880px' }}>
            <div
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                marginBottom: '40px',
                background: '#f8fafc',
              }}
            >
              <img
                src={article.image}
                alt={article.imageAlt}
                width={1024}
                height={571}
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '400px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}>
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2
                    style={{
                      fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif',
                      fontSize: 'clamp(22px, 2.5vw, 27px)',
                      fontWeight: 800,
                      color: '#0f172a',
                      margin: '0 0 12px',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        fontSize: '15.5px',
                        lineHeight: 1.78,
                        color: '#334155',
                        margin: '0 0 14px',
                      }}
                    >
                      {p}
                    </p>
                  ))}

                  {sec.subSection && (
                    <div
                      style={{
                        background: '#f8fafc',
                        borderLeft: '3px solid #0284c7',
                        borderRadius: '0 12px 12px 0',
                        padding: '16px 20px',
                        margin: '14px 0',
                      }}
                    >
                      <h3
                        style={{
                          fontSize: '16px',
                          fontWeight: 800,
                          color: '#0f172a',
                          margin: '0 0 6px',
                        }}
                      >
                        {sec.subSection.heading}
                      </h3>
                      <p style={{ fontSize: '14.5px', lineHeight: 1.68, color: '#475569', margin: 0 }}>
                        {sec.subSection.text}
                      </p>
                    </div>
                  )}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <div
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '14px',
                        padding: '18px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      {sec.bullets.map((b) => (
                        <div
                          key={b}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '9px',
                            fontSize: '14.5px',
                            lineHeight: 1.6,
                            color: '#1e293b',
                          }}
                        >
                          <CheckCircle2
                            size={16}
                            style={{ color: '#10b981', flexShrink: 0, marginTop: '3px' }}
                          />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Related Services & Products Box */}
            <div
              style={{
                marginTop: '48px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '18px',
                padding: '28px',
              }}
            >
              <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 16px' }}>
                Related Services &amp; Solutions at Thenam
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: '16px',
                  marginBottom: '18px',
                }}
              >
                {article.relatedServiceLinks.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '18px',
                      textDecoration: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>
                        {rel.label}
                      </h3>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: '#475569', margin: 0 }}>
                        {rel.description}
                      </p>
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontWeight: 700, color: '#0284c7' }}>
                      <span>Explore Service</span>
                      <ArrowRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                {article.relatedProductOrProjectLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#0284c7',
                      background: '#e0f2fe',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                    }}
                  >
                    {item.label} →
                  </Link>
                ))}
                <Link
                  href="/contact"
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#ffffff',
                    background: '#0f172a',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                  }}
                >
                  Discuss Your Project →
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* ========================================================
            MORE PUBLISHED ARTICLES
            ======================================================== */}
        {relatedArticles.length > 0 && (
          <section className="inner-pale-section" style={{ padding: '64px 0' }}>
            <div className="container">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '26px',
                }}
              >
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  More Practical Guides
                </h2>
                <Link
                  href="/insights"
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
                  <span>View All Insights</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                  gap: '20px',
                }}
              >
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/insights/${rel.slug}`}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px',
                      padding: '22px',
                      textDecoration: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          color: '#0284c7',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {rel.category}
                      </span>
                      <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', margin: '6px 0 8px' }}>
                        {rel.title}
                      </h3>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#475569', margin: 0 }}>
                        {rel.excerpt}
                      </p>
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontWeight: 700, color: '#0284c7' }}>
                      <span>Read Guide</span>
                      <ArrowRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
