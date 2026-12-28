import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import JsonLd from '@/components/JsonLd'
import SeoFaqSection from '@/components/SeoFaqSection'
import { ALL_PROJECTS, type ProjectDetail } from '@/lib/projects-data'
import { getProjectBySlug, getAllProjects } from '@/lib/db'
import { PROJECT_SEO_MAP } from '@/lib/project-seo-data'
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProjectSchema,
  createPageMetadata,
  getRequestOrigin,
  truncateSeoText,
} from '@/lib/seo'
import './project-detail.css'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShoppingBag,
  Calendar,
  Code2,
  LayoutGrid,
  Compass,
} from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

interface PageProps {
  params: Promise<{ slug: string }>
}

const getCachedProject = cache(async (slug: string) => getProjectBySlug(slug))

function resolveProjectSocialImage(project: ProjectDetail): string {
  if (
    project.slug === 'business-automation' &&
    (!project.mockupImage || project.mockupImage === '/projects/thumb-bizmgmt.png')
  ) {
    return '/projects/featured-bizmgmt-hq.png'
  }
  return project.mockupImage || project.thumbnail || '/projects/swekas-browser-exact.png'
}

function formatProjectTitle(fullTitle: string, category: string): string {
  const withCategory = `${fullTitle} — ${category} | Thenam`
  if (withCategory.length <= 60) return withCategory

  const withCaseStudy = `${fullTitle} Case Study | Thenam`
  if (withCaseStudy.length <= 60) return withCaseStudy

  return `${fullTitle} | Thenam`
}

function formatProjectDescription(project: ProjectDetail): string {
  const subtitle = (project.subtitle || '').trim()
  const shortDesc = (project.shortDesc || '').trim()
  if (
    subtitle &&
    shortDesc &&
    subtitle.length < 100 &&
    !subtitle.toLowerCase().includes(shortDesc.toLowerCase())
  ) {
    return truncateSeoText(`${subtitle}. ${shortDesc} Engineered by Thenam Software Solutions in Chennai.`, 158)
  }
  return truncateSeoText(
    `${subtitle || shortDesc} Engineered by Thenam Software Solutions in Chennai.`,
    158
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getCachedProject(slug)

  if (!project) {
    return createPageMetadata({
      title: 'Project Not Found | Thenam Software Solutions',
      description: 'The requested project case study could not be found.',
      path: `/projects/${slug}`,
      noIndex: true,
    })
  }

  const fullTitle = `${project.titleFirst} ${project.titleSecond}`.trim()
  const isPublished = project.isActive !== false
  const socialImage = resolveProjectSocialImage(project)
  const seoConfig = PROJECT_SEO_MAP[project.slug]
  const keywords =
    seoConfig?.keywords ||
    Array.from(
      new Set(
        [
          fullTitle,
          `${project.category} Project`,
          project.practice,
          'Thenam Software Solutions',
        ].filter(Boolean)
      )
    )

  return createPageMetadata({
    title: seoConfig?.metaTitle || formatProjectTitle(fullTitle, project.category),
    description: seoConfig?.metaDescription || formatProjectDescription(project),
    path: `/projects/${project.slug}`,
    keywords,
    image: socialImage,
    imageAlt: seoConfig?.heroImageAlt || `${fullTitle} — ${project.category} case study showcase`,
    noIndex: !isPublished,
  })
}

export async function generateStaticParams() {
  const all = await getAllProjects(true)
  return all.map((p) => ({
    slug: p.slug,
  }))
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params
  const project = await getCachedProject(slug)

  if (!project) {
    notFound()
  }

  // Get other active projects for "More Projects Like This"
  const [allProjects, origin] = await Promise.all([
    getAllProjects(false),
    getRequestOrigin(),
  ])
  const relatedProjects = allProjects.filter((p) => p.slug !== slug).slice(0, 4)
  const fullProjectTitle = `${project.titleFirst} ${project.titleSecond}`.trim()
  const seoConfig = PROJECT_SEO_MAP[project.slug]

  const jsonLdSchemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(
      [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
        { name: fullProjectTitle, path: `/projects/${project.slug}` },
      ],
      origin
    ),
    buildProjectSchema(
      {
        slug: project.slug,
        title: fullProjectTitle,
        description: seoConfig?.metaDescription || project.subtitle || project.shortDesc,
        category: project.category,
        year: project.year,
        image: resolveProjectSocialImage(project),
      },
      origin
    ),
  ]

  if (seoConfig?.faqs && seoConfig.faqs.length > 0) {
    jsonLdSchemas.push(buildFaqSchema(seoConfig.faqs))
  }

  return (
    <>
      <JsonLd data={jsonLdSchemas} />
      <Header />

      <main className="p-page-wrapper" style={{ minHeight: '100vh', position: 'relative' }}>
        {/* ========================================================
            PROJECT HERO SHOWCASE (DARK NAVY / BLACK HERO)
            ======================================================== */}
        <section
          className="p-hero-section"
          style={{
            background: '#031422',
            position: 'relative',
            overflow: 'hidden',
            color: '#ffffff',
            paddingBottom: '80px',
          }}
        >
          {/* Ambient Glows */}
          <div className="p-ambient-cyan" aria-hidden="true" />
          <div className="p-ambient-lime" aria-hidden="true" />

          {/* Background Leaf Artwork prominently on LEFT side */}
          <div className="p-leaf-bg-left" aria-hidden="true">
            <div className="p-leaf-artwork-img" />
            <div className="p-leaf-gradient-overlay" />
            <div className="p-leaf-ambient-glow" />
          </div>

          <div className="p-content-container" style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
            {/* Back Navigation & Breadcrumb */}
            <div className="p-back-bar" style={{ padding: '30px 0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <Link
                href="/projects"
                className="p-back-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontSize: '13.5px', fontWeight: 600, textDecoration: 'none' }}
              >
                <ArrowLeft size={15} />
                <span>Back to Projects</span>
              </Link>

              <nav aria-label="Breadcrumb" style={{ color: '#94a3b8', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/projects" style={{ color: '#94a3b8', textDecoration: 'none' }}>Projects</Link>
                <span aria-hidden="true">/</span>
                <span style={{ color: '#ffffff' }}>{fullProjectTitle}</span>
              </nav>
            </div>

            {/* PROJECT HERO SHOWCASE (Two-column layout matching Image 2) */}
            <div
              className="p-hero-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '48px',
                alignItems: 'center',
              }}
              aria-label={`${project.titleFirst} ${project.titleSecond} showcase`}
            >
              {/* Left Column: Metadata & Details */}
              <div className="p-hero-copy" style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  className="p-eyebrow"
                  style={{
                    fontSize: '11.5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    fontWeight: 800,
                    color: '#38bdf8',
                    marginBottom: '12px',
                    display: 'inline-block',
                  }}
                >
                  {project.categoryEyebrow}
                </span>

                <h1
                  className="p-title"
                  style={{
                    fontSize: 'clamp(36px, 4.4vw, 54px)',
                    fontWeight: 850,
                    lineHeight: 1.05,
                    letterSpacing: '-0.035em',
                    color: '#ffffff',
                    margin: '0 0 14px',
                  }}
                >
                  {project.titleFirst}{' '}
                  <span
                    className="p-title-gradient"
                    style={{
                      background: 'linear-gradient(135deg, #00c9f2 0%, #00dfa5 60%, #a3e635 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      display: 'inline-block',
                    }}
                  >
                    {project.titleSecond}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      fontSize: 'clamp(16px, 1.9vw, 20px)',
                      fontWeight: 700,
                      letterSpacing: '-0.015em',
                      color: '#cbd5e1',
                      marginTop: '10px',
                      lineHeight: 1.35,
                    }}
                  >
                    {seoConfig?.h1Descriptor || `${project.category} Project`}
                  </span>
                </h1>

                <p
                  className="p-subtitle"
                  style={{
                    fontSize: '15.5px',
                    lineHeight: 1.6,
                    color: '#94a3b8',
                    margin: '0 0 28px',
                    maxWidth: '480px',
                  }}
                >
                  {project.subtitle}
                </p>

                {/* Specs Row: 4 items side-by-side */}
                <div
                  className="p-specs-row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '16px',
                    marginBottom: '34px',
                    padding: '4px 0',
                  }}
                >
                  {/* Category */}
                  <div className="p-spec-col" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="p-spec-icon-box" style={{ color: '#38bdf8', display: 'flex', alignItems: 'center' }}>
                      <ShoppingBag size={17} />
                    </div>
                    <div className="p-spec-texts" style={{ display: 'flex', flexDirection: 'column' }}>
                      <span className="p-spec-label" style={{ fontSize: '10.5px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '2px' }}>
                        Category
                      </span>
                      <span className="p-spec-value" style={{ fontSize: '13.5px', fontWeight: 750, color: '#ffffff' }}>
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Year */}
                  <div className="p-spec-col" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="p-spec-icon-box" style={{ color: '#38bdf8', display: 'flex', alignItems: 'center' }}>
                      <Calendar size={17} />
                    </div>
                    <div className="p-spec-texts" style={{ display: 'flex', flexDirection: 'column' }}>
                      <span className="p-spec-label" style={{ fontSize: '10.5px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '2px' }}>
                        Year
                      </span>
                      <span className="p-spec-value" style={{ fontSize: '13.5px', fontWeight: 750, color: '#ffffff' }}>
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Practice */}
                  <div className="p-spec-col" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="p-spec-icon-box" style={{ color: '#38bdf8', display: 'flex', alignItems: 'center' }}>
                      <Code2 size={17} />
                    </div>
                    <div className="p-spec-texts" style={{ display: 'flex', flexDirection: 'column' }}>
                      <span className="p-spec-label" style={{ fontSize: '10.5px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '2px' }}>
                        Practice
                      </span>
                      <span className="p-spec-value" style={{ fontSize: '13.5px', fontWeight: 750, color: '#ffffff' }}>
                        {project.practice}
                      </span>
                    </div>
                  </div>

                  {/* Phase */}
                  <div className="p-spec-col" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="p-spec-icon-box" style={{ display: 'flex', alignItems: 'center' }}>
                      <span
                        className="p-pulse-dot"
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: '#00dfa5',
                          boxShadow: '0 0 10px #00dfa5',
                          display: 'inline-block',
                        }}
                      />
                    </div>
                    <div className="p-spec-texts" style={{ display: 'flex', flexDirection: 'column' }}>
                      <span className="p-spec-label" style={{ fontSize: '10.5px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '2px' }}>
                        Phase
                      </span>
                      <span className="p-spec-value" style={{ fontSize: '13.5px', fontWeight: 750, color: '#ffffff' }}>
                        {project.phase}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Call to Action Button */}
                <div className="p-btn-row" style={{ display: 'flex', alignItems: 'center' }}>
                  <a
                    href={project.visitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-visit-pill-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '11px 24px',
                      borderRadius: '9999px',
                      border: '1px solid #00c9f2',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '13.5px',
                      background: 'rgba(0, 201, 242, 0.08)',
                      textDecoration: 'none',
                      boxShadow: '0 0 16px rgba(0, 201, 242, 0.22)',
                    }}
                    aria-label={`Visit live site for ${project.titleFirst} ${project.titleSecond} at ${project.domain}`}
                  >
                    <span>Visit live site</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              {/* Right Column: Glowing Browser Mockup Window matching Image 2 */}
              <div className="p-browser-col" style={{ position: 'relative' }}>
                <div
                  className="p-browser-window"
                  style={{
                    borderRadius: '16px',
                    background: '#07192d',
                    border: '1.5px solid #0ea5e9',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
                    overflow: 'hidden',
                  }}
                >
                  {/* For swekas-luxe or mockups with authentic full browser frame */}
                  {project.mockupImage?.includes('browser-exact') || (project.slug === 'swekas-luxe' && (!project.mockupImage || project.mockupImage === '/projects/swekas-browser-exact.png')) ? (
                    <img
                      src={project.mockupImage || '/projects/swekas-browser-exact.png'}
                      alt={seoConfig?.heroImageAlt || `${fullProjectTitle} showcase`}
                      width={446}
                      height={247}
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                  ) : (
                    <>
                      <div
                        className="p-browser-top-bar"
                        style={{
                          background: '#061527',
                          padding: '10px 14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '14px',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                        }}
                      >
                        <div className="p-dots-group" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="p-traffic-dot p-dot-red" style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
                          <span className="p-traffic-dot p-dot-yellow" style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
                          <span className="p-traffic-dot p-dot-green" style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                        </div>
                        <div
                          className="p-url-pill"
                          style={{
                            flex: 1,
                            maxWidth: '300px',
                            margin: '0 auto',
                            background: 'rgba(255, 255, 255, 0.06)',
                            borderRadius: '6px',
                            padding: '4px 12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '7px',
                            fontSize: '11px',
                            color: '#94a3b8',
                            fontFamily: 'monospace',
                          }}
                        >
                          <span style={{ color: '#38bdf8' }}>🔒</span>
                          <span className="p-url-text" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {project.domain || project.visitUrl}
                          </span>
                        </div>
                      </div>
                      <div className="p-browser-screen-viewport" style={{ background: '#0a1d33', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '220px' }}>
                        <img
                          src={project.mockupImage}
                          alt={seoConfig?.heroImageAlt || `${fullProjectTitle} showcase`}
                          width={499}
                          height={243}
                          style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            RELATED PROJECTS SECTION (CLEAN WHITE LIKE HOMEPAGE & SERVICES)
            ======================================================== */}
        <section
          className="p-related-section"
          style={{
            background: '#ffffff',
            color: '#0a1930',
            padding: '85px 0 95px',
            position: 'relative',
            zIndex: 5,
            borderTop: '1px solid #e2e8f0',
          }}
          aria-label="Related projects showcase"
        >
          <div style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 24px' }}>
            {/* ========================================================
                PROJECT OVERVIEW & VERIFIED CASE STUDY CONTEXT
                ======================================================== */}
            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '20px',
                padding: '38px 34px',
                marginBottom: '64px',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                  gap: '36px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      fontWeight: 800,
                      color: '#0284c7',
                    }}
                  >
                    PROJECT OVERVIEW
                  </span>
                  <h2
                    style={{
                      fontSize: 'clamp(24px, 2.8vw, 30px)',
                      fontWeight: 800,
                      color: '#0f172a',
                      margin: 0,
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {seoConfig?.overviewHeading || `${fullProjectTitle} Summary`}
                  </h2>
                  {(seoConfig?.overviewParagraphs || [project.subtitle || project.shortDesc]).map((para, idx) => (
                    <p key={idx} style={{ fontSize: '14.5px', lineHeight: 1.72, color: '#475569', margin: 0 }}>
                      {para}
                    </p>
                  ))}

                  {seoConfig?.intendedUsers && (
                    <div
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        padding: '14px 16px',
                        marginTop: '4px',
                      }}
                    >
                      <h3 style={{ fontSize: '13.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>
                        Intended Users &amp; Use Case
                      </h3>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#475569', margin: 0 }}>
                        {seoConfig.intendedUsers}
                      </p>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px',
                      padding: '22px',
                    }}
                  >
                    <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 12px' }}>
                      Documented Deliverables &amp; Focus
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      {(seoConfig?.deliveredScope || [project.shortDesc]).map((item) => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#334155' }}>
                          <CheckCircle2 size={15} style={{ color: '#10b981', flexShrink: 0 }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid #f1f5f9' }}>
                      <p style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b', margin: '0 0 8px' }}>
                        Verified Practice &amp; Tags
                      </p>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {(seoConfig?.verifiedStack || [project.practice, project.category, project.phase]).map((tag) => (
                          <span key={tag} className="featured-pill-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Link
                      href="/contact"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        fontSize: '13.5px',
                        fontWeight: 700,
                        color: '#ffffff',
                        background: '#0f172a',
                        padding: '11px 20px',
                        borderRadius: '10px',
                        textDecoration: 'none',
                      }}
                    >
                      <span>Scope a Similar Project</span>
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      href="/projects"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        fontSize: '13.5px',
                        fontWeight: 700,
                        color: '#0284c7',
                        background: '#e0f2fe',
                        padding: '11px 18px',
                        borderRadius: '10px',
                        textDecoration: 'none',
                      }}
                    >
                      <span>All Portfolio Case Studies</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {seoConfig?.relatedLinks && seoConfig.relatedLinks.length > 0 && (
                <div style={{ marginTop: '34px', paddingTop: '28px', borderTop: '1px solid #e2e8f0' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 18px' }}>
                    Related Services &amp; Solutions
                  </h2>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                      gap: '16px',
                    }}
                  >
                    {seoConfig.relatedLinks.map((rel) => (
                      <Link
                        key={rel.href}
                        href={rel.href}
                        style={{
                          background: '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '14px',
                          padding: '18px 20px',
                          textDecoration: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: '8px',
                        }}
                      >
                        <div>
                          <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 5px' }}>
                            {rel.title}
                          </h3>
                          <p style={{ fontSize: '13px', lineHeight: 1.55, color: '#475569', margin: 0 }}>
                            {rel.description}
                          </p>
                        </div>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', fontWeight: 700, color: '#0284c7' }}>
                          <span>Explore</span>
                          <ArrowRight size={13} />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className="p-related-header-row"
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: '36px',
                gap: '20px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '11.5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    fontWeight: 800,
                    color: '#0284c7',
                    display: 'block',
                    marginBottom: '8px',
                  }}
                >
                  RELATED PROJECTS
                </span>
                <h2
                  className="p-related-title"
                  style={{
                    fontSize: 'clamp(28px, 3.4vw, 40px)',
                    fontWeight: 850,
                    color: '#0f172a',
                    margin: '0 0 10px',
                    letterSpacing: '-0.03em',
                  }}
                >
                  More Projects Like{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #00c9f2 50%, #10b981 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      display: 'inline-block',
                    }}
                  >
                    This
                  </span>
                </h2>
                <p
                  className="p-related-desc"
                  style={{
                    fontSize: '15px',
                    color: '#64748b',
                    margin: 0,
                    maxWidth: '560px',
                    lineHeight: 1.6,
                  }}
                >
                  Explore other work from our e-commerce, custom web apps, and branding portfolio.
                </p>
              </div>

              <div
                className="p-filter-pill"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  color: '#0284c7',
                  fontSize: '13px',
                  fontWeight: 750,
                  userSelect: 'none',
                }}
              >
                <LayoutGrid size={15} />
                <span>{project.category}</span>
              </div>
            </div>

            {/* 4 Related Project Cards Grid on Clean White */}
            <div
              className="p-related-cards-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '24px',
              }}
            >
              {relatedProjects.map((p) => (
                  <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="p-project-card"
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.04)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                  }}
                  aria-label={`View project details for ${p.titleFirst} ${p.titleSecond}`}
                >
                  <div
                    className="p-card-thumb-wrap"
                    style={{
                      height: '130px',
                      width: '100%',
                      overflow: 'hidden',
                      background: '#f8fafc',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderBottom: '1px solid #f1f5f9',
                    }}
                  >
                    <img
                      src={p.thumbnail}
                      alt={`${p.titleFirst} ${p.titleSecond} thumbnail`}
                      width={198}
                      height={74}
                      className="p-card-thumb-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  <div className="p-card-body" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 className="p-card-heading" style={{ fontSize: '16px', fontWeight: 750, color: '#0f172a', margin: '0 0 6px' }}>
                      {p.titleFirst} {p.titleSecond}
                    </h3>
                    <p className="p-card-summary" style={{ fontSize: '12.5px', color: '#64748b', lineHeight: 1.55, margin: '0 0 16px', flex: 1 }}>
                      {p.shortDesc}
                    </p>

                    <div
                      className="p-card-foot-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '14px',
                        borderTop: '1px solid #f1f5f9',
                      }}
                    >
                      <span
                        className="p-card-tag-badge"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          color: '#475569',
                          background: '#f1f5f9',
                          padding: '3px 9px',
                          borderRadius: '6px',
                        }}
                      >
                        <Compass size={12} style={{ color: '#0284c7' }} />
                        <span>{p.tag}</span>
                      </span>

                      <span
                        className="p-card-arrow-circle"
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          background: '#f1f5f9',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#0284c7',
                          transition: 'all 0.2s ease',
                        }}
                        aria-hidden="true"
                      >
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {seoConfig?.faqs && seoConfig.faqs.length > 0 && (
          <SeoFaqSection
            eyebrow="PROJECT QUESTIONS"
            heading={fullProjectTitle}
            headingHighlight="FAQ"
            description="Verified details on project scope, deliverables, and related services."
            faqs={seoConfig.faqs}
            background="pale"
          />
        )}

        {/* ========================================================
            CTA BANNER (BLACK / DARK NAVY LIKE HOMEPAGE & SERVICES)
            ======================================================== */}
        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
