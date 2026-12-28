import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import BookAppointmentButton from '@/components/BookAppointmentButton'
import JsonLd from '@/components/JsonLd'
import { getProductById, getAllProductsFromDb, type ProductDetailParsed } from '@/lib/db'
import { PRODUCT_SEO_MAP } from '@/lib/product-seo-data'
import {
  buildBreadcrumbSchema,
  buildProductSchema,
  createPageMetadata,
  getRequestOrigin,
  truncateSeoText,
} from '@/lib/seo'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Bot,
  Wheat,
  BarChart2,
  ShieldCheck,
  Layers,
  Zap,
} from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

interface PageProps {
  params: Promise<{ id: string }>
}

const getCachedProduct = cache(async (id: string) => getProductById(id))

function resolveProductImage(product: ProductDetailParsed): string {
  if (product.image_url) return product.image_url
  const normId = product.id.toLowerCase()
  if (normId.includes('agri')) return '/projects/featured-agrismart-hq.png'
  if (normId.includes('zara')) return '/projects/featured-zarabot-hq.png'
  if (normId.includes('pulse')) return '/projects/featured-bizmgmt-hq.png'
  if (normId.includes('paper')) {
    return '/uploads/screenshot-2026-10-31-200749-1793458568283_706d1dfd.png'
  }
  return '/projects/featured-ecommerce-hq.png'
}

function formatProductTitle(name: string, category: string): string {
  const fullWithCategory = `${name} — ${category} | Thenam`
  if (fullWithCategory.length <= 60) return fullWithCategory

  const withBrand = `${name} | Thenam Software Solutions`
  if (withBrand.length <= 60) return withBrand

  return `${name} | Thenam`
}

function formatProductDescription(tagline?: string | null, description?: string | null): string {
  const cleanTagline = (tagline || '').trim()
  const cleanDesc = (description || '').trim()
  if (cleanTagline && cleanDesc && cleanTagline.length < 100 && !cleanDesc.toLowerCase().startsWith(cleanTagline.toLowerCase())) {
    return truncateSeoText(`${cleanTagline} ${cleanDesc}`, 158)
  }
  return truncateSeoText(cleanTagline || cleanDesc, 158)
}

function resolveProductImageAlt(product: { name: string; category: string; image_alt?: string | null }): string {
  const rawAlt = (product.image_alt || '').trim()
  if (rawAlt && !/^screenshot\b|^img[-_\s]|^media[-_\s]|\.(png|jpe?g|webp|svg)$/i.test(rawAlt)) {
    return rawAlt
  }
  return `${product.name} — ${product.category} by Thenam Software Solutions`
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getCachedProduct(id)

  if (!product) {
    return createPageMetadata({
      title: 'Product Not Found | Thenam Software Solutions',
      description: 'The requested product could not be found.',
      path: `/products/${id}`,
      noIndex: true,
    })
  }

  const seoConfig = PRODUCT_SEO_MAP[product.id]
  const isPublished = Number(product.is_active) === 1
  const productImage = resolveProductImage(product)
  const keywords =
    seoConfig?.keywords ||
    Array.from(
      new Set(
        [
          product.name,
          product.category,
          ...product.tagsList.slice(0, 3),
          'Thenam Software Solutions',
        ].filter(Boolean)
      )
    )

  return createPageMetadata({
    title: seoConfig?.metaTitle || formatProductTitle(product.name, product.category),
    description: seoConfig?.metaDescription || formatProductDescription(product.tagline, product.description),
    path: `/products/${product.id}`,
    keywords,
    image: productImage,
    imageAlt: resolveProductImageAlt(product),
    noIndex: !isPublished,
  })
}

function getBadgeStyle(color?: string) {
  const c = (color || 'cyan').toLowerCase().trim()
  const map: Record<string, { bg: string; text: string; border: string }> = {
    cyan: { bg: '#e0f2fe', text: '#0284c7', border: '#7dd3fc' },
    teal: { bg: '#ccfbf1', text: '#0f766e', border: '#5eead4' },
    lime: { bg: '#ecfccb', text: '#4d7c0f', border: '#bef264' },
    green: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
    emerald: { bg: '#d1fae5', text: '#047857', border: '#6ee7b7' },
    blue: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
    sky: { bg: '#e0f2fe', text: '#0369a1', border: '#bae6fd' },
    indigo: { bg: '#e0e7ff', text: '#4338ca', border: '#a5b4fc' },
    purple: { bg: '#f3e8ff', text: '#7e22ce', border: '#d8b4fe' },
    violet: { bg: '#ede9fe', text: '#6d28d9', border: '#c4b5fd' },
    pink: { bg: '#fce7f3', text: '#be185d', border: '#f9a8d4' },
    rose: { bg: '#ffe4e6', text: '#be123c', border: '#fecdd3' },
    red: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' },
    orange: { bg: '#ffedd5', text: '#c2410c', border: '#fdba74' },
    yellow: { bg: '#fef3c7', text: '#b45309', border: '#fde68a' },
    slate: { bg: '#f1f5f9', text: '#334155', border: '#cbd5e1' },
    navy: { bg: '#061426', text: '#00c9f2', border: 'rgba(0, 201, 242, 0.4)' },
    gradient: {
      bg: 'linear-gradient(135deg, rgba(0,201,242,0.18), rgba(130,230,46,0.18))',
      text: '#0284c7',
      border: '#00c9f2',
    },
  }
  if (map[c]) return map[c]
  if (c.startsWith('#')) return { bg: c + '18', text: c, border: c + '60' }
  return { bg: '#e0f2fe', text: '#0284c7', border: '#7dd3fc' }
}

function getProductIcon(name: string, id: string) {
  const norm = (name + ' ' + id).toLowerCase()
  if (norm.includes('paper') || norm.includes('craft') || norm.includes('shop') || norm.includes('e-com')) {
    return ShoppingBag
  }
  if (norm.includes('agri') || norm.includes('crop') || norm.includes('farm')) {
    return Wheat
  }
  if (norm.includes('zara') || norm.includes('bot') || norm.includes('ai') || norm.includes('chat')) {
    return Bot
  }
  if (norm.includes('pulse') || norm.includes('mgmt') || norm.includes('manage') || norm.includes('bms')) {
    return BarChart2
  }
  return Sparkles
}

const PRODUCT_IMPACT_MAP: Record<
  string,
  {
    heading: string
    description: string
    points: { title: string; detail: string }[]
  }
> = {
  agrismart: {
    heading: 'Making Farming Smarter, More Productive & Sustainable.',
    description:
      'AgriSmart empowers farmers with AI-driven agricultural intelligence, helping them detect crop diseases early, optimize resources, reduce unnecessary pesticide usage, and make smarter farming decisions.',
    points: [
      {
        title: 'Improved Crop Productivity',
        detail: 'Early crop health monitoring and timely intervention.',
      },
      {
        title: 'Reduced Crop Losses',
        detail: 'AI-powered crop disease and pest detection.',
      },
      {
        title: 'Efficient Resource Management',
        detail: 'Soil moisture monitoring and localized weather insights.',
      },
      {
        title: 'Better Farming Decisions',
        detail: 'Market price tracking and regional-language alerts.',
      },
    ],
  },
  'pulse-core': {
    heading: 'Unifying Operations, Finance & Team Execution.',
    description:
      'Business Management System replaces fragmented spreadsheets and disconnected tools with a single real-time command center for projects, client billing, and resource allocation.',
    points: [
      {
        title: 'Faster Operational Visibility',
        detail: 'Real-time dashboards for revenue, projects, and team capacity.',
      },
      {
        title: 'Streamlined Client Billing',
        detail: 'Automated invoicing, payment tracking, and milestone reminders.',
      },
      {
        title: 'Zero Data Silos',
        detail: 'Centralized CRM, task tracking, and document workflows in one place.',
      },
      {
        title: 'Scalable Team Governance',
        detail: 'Role-based access control and audit-ready activity logs.',
      },
    ],
  },
  'paper-heros': {
    heading: 'Turning Creative Craftsmanship into a Scalable D2C Brand.',
    description:
      'Paper Heroes delivers an engaging, high-converting e-commerce experience tailored for DIY paper crafts, collectibles, and creative kits.',
    points: [
      {
        title: 'Higher Storefront Conversions',
        detail: 'Interactive product galleries and friction-free checkout.',
      },
      {
        title: 'Seamless Order Fulfillment',
        detail: 'Automated inventory sync and real-time shipment tracking.',
      },
      {
        title: 'Engaging Brand Storytelling',
        detail: 'Visual merchandising that highlights craft quality and kits.',
      },
      {
        title: 'Mobile-First Shopping',
        detail: 'Fast page loads and smooth browsing across all devices.',
      },
    ],
  },
  zarabot: {
    heading: '24/7 Multilingual Customer Support & Lead Automation.',
    description:
      'ZaraBot brings Tamil-first and English conversational AI to businesses, automating customer inquiries, appointment bookings, and support workflows around the clock.',
    points: [
      {
        title: 'Instant Customer Responses',
        detail: '24/7 automated replies with zero wait times.',
      },
      {
        title: 'Regional Language Reach',
        detail: 'Natural Tamil and English understanding for local audiences.',
      },
      {
        title: 'Automated Lead Qualification',
        detail: 'Captures customer intent and routes qualified leads directly.',
      },
      {
        title: 'Reduced Support Workload',
        detail: 'Handles repetitive FAQs so teams focus on complex cases.',
      },
    ],
  },
  commerceflow: {
    heading: 'High-Conversion Digital Storefronts Built for Growth.',
    description:
      'E-Commerce Platform powers modern D2C brands with blazing-fast Next.js storefronts, smart product discovery, and seamless UPI and Razorpay checkout.',
    points: [
      {
        title: 'Faster Page Loads',
        detail: 'Optimized storefront performance for higher search rankings.',
      },
      {
        title: 'Frictionless Checkout',
        detail: 'Integrated UPI, cards, and Razorpay payment flows.',
      },
      {
        title: 'Smart Catalog Discovery',
        detail: 'Instant search, category filters, and variant selection.',
      },
      {
        title: 'Real-Time Store Control',
        detail: 'Live inventory, order management, and sales analytics.',
      },
    ],
  },
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params
  const product = await getCachedProduct(id)

  if (!product) {
    notFound()
  }

  const badgeStyle = getBadgeStyle(product.badge_color)
  const IconComponent = getProductIcon(product.name, product.id)
  const [allProducts, origin] = await Promise.all([
    getAllProductsFromDb(true),
    getRequestOrigin(),
  ])
  const otherProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 4)

  const productImage = resolveProductImage(product)
  const seoConfig = PRODUCT_SEO_MAP[product.id]
  const jsonLdSchemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(
      [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: product.name, path: `/products/${product.id}` },
      ],
      origin
    ),
    buildProductSchema(
      {
        id: product.id,
        name: product.name,
        category: product.category,
        tagline: product.tagline,
        description: product.description,
        image: productImage,
      },
      origin
    ),
  ]

  return (
    <>
      <JsonLd data={jsonLdSchemas} />
      <Header />

      <main
        style={{
          background: '#031422',
          minHeight: '100vh',
          position: 'relative',
          color: '#ffffff',
          overflow: 'hidden',
        }}
      >
        {/* Top Dark Hero Band */}
        <div style={{ position: 'relative', background: '#031422', overflow: 'hidden' }}>
          {/* Ambient Glows */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '5%',
              left: '10%',
              width: '500px',
              height: '500px',
              background: 'radial-gradient(circle, rgba(0, 201, 242, 0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '30%',
              right: '5%',
              width: '600px',
              height: '600px',
              background: 'radial-gradient(circle, rgba(130, 230, 46, 0.1) 0%, transparent 70%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          <div
            style={{
              maxWidth: '1240px',
              margin: '0 auto',
              padding: '0 24px 20px',
              position: 'relative',
              zIndex: 2,
            }}
          >
          {/* Back Navigation Bar */}
          <div
            style={{
              padding: '28px 0 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <Link
              href="/products"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#38bdf8',
                fontSize: '13.5px',
                fontWeight: 600,
                textDecoration: 'none',
                background: 'rgba(56, 189, 248, 0.08)',
                padding: '6px 14px',
                borderRadius: '8px',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                transition: 'background 0.2s ease',
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to Products</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              style={{
                color: '#94a3b8',
                fontSize: '13px',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                flexWrap: 'wrap',
              }}
            >
              <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/products" style={{ color: '#94a3b8', textDecoration: 'none' }}>
                Products
              </Link>
              <span aria-hidden="true">/</span>
              <span style={{ color: '#ffffff' }}>{product.name}</span>
            </nav>
          </div>

          {/* ========================================================
              PRODUCT HERO SECTION
              ======================================================== */}
          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '48px',
              alignItems: 'center',
              padding: '20px 0 60px',
            }}
            aria-label={`${product.name} product showcase`}
          >
            {/* Left Column: Metadata & Copy */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: badgeStyle.text,
                    background: badgeStyle.bg,
                    border: `1px solid ${badgeStyle.border}`,
                    padding: '4px 12px',
                    borderRadius: '20px',
                    letterSpacing: '0.05em',
                  }}
                >
                  {product.badge}
                </span>

                <span
                  style={{
                    fontSize: '11.5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    fontWeight: 800,
                    color: '#38bdf8',
                  }}
                >
                  {product.category}
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(34px, 4.4vw, 52px)',
                  fontWeight: 850,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  margin: '0 0 14px',
                }}
              >
                {product.name}
                <span
                  style={{
                    display: 'block',
                    fontSize: 'clamp(17px, 2vw, 22px)',
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    color: '#9ee535',
                    marginTop: '10px',
                    lineHeight: 1.35,
                  }}
                >
                  {seoConfig?.h1Subtitle || product.category}
                </span>
              </h1>

              <p
                style={{
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: '#38bdf8',
                  fontWeight: 600,
                  margin: '0 0 12px',
                }}
              >
                {product.tagline}
              </p>

              {seoConfig?.introSummary && (
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.68,
                    color: '#cbd5e1',
                    margin: '0 0 22px',
                    maxWidth: '560px',
                  }}
                >
                  {seoConfig.introSummary}
                </p>
              )}

              {/* Tags Row */}
              {product.tagsList.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
                  {product.tagsList.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: '#cbd5e1',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        padding: '4px 12px',
                        borderRadius: '20px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Metrics Grid */}
              {product.metricsList.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '12px',
                    marginBottom: '32px',
                  }}
                >
                  {product.metricsList.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      style={{
                        background: '#0b162b',
                        border: '1px solid #1e3557',
                        borderRadius: '10px',
                        padding: '12px 14px',
                      }}
                    >
                      <span
                        style={{
                          display: 'block',
                          fontSize: '9.5px',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          marginBottom: '4px',
                        }}
                      >
                        {m.label}
                      </span>
                      <strong style={{ fontSize: '16px', color: '#82e62e', fontWeight: 800 }}>{m.val}</strong>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                {['pulse-core', 'agrismart', 'paper-heros', 'zarabot', 'commerceflow'].includes(product.id) ? (
                  <BookAppointmentButton productId={product.id} productName={product.name} />
                ) : (
                  <>
                    <Link
                      href="/contact"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: '#00c9f2',
                        color: '#031422',
                        fontWeight: 700,
                        fontSize: '14px',
                        padding: '12px 24px',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        boxShadow: '0 4px 14px rgba(0, 201, 242, 0.35)',
                        transition: 'transform 0.2s ease',
                      }}
                    >
                      <span>Request Live Demo</span>
                      <ArrowRight size={15} />
                    </Link>

                    <Link
                      href="/contact"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: '#ffffff',
                        fontWeight: 600,
                        fontSize: '14px',
                        padding: '12px 22px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        textDecoration: 'none',
                      }}
                    >
                      <span>Deploy for Your Team</span>
                      <ExternalLink size={15} />
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Right Column: Visual Mockup Showcase */}
            <div>
              <div
                style={{
                  background: '#070f1e',
                  borderRadius: '16px',
                  padding: '20px',
                  border: '1px solid #1a2a47',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
                }}
              >
                {/* Browser Top Bar */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                    <span
                      style={{
                        fontSize: '11px',
                        color: '#64748b',
                        marginLeft: '8px',
                        fontFamily: 'monospace',
                      }}
                    >
                      thenam.com / products / {product.id}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '10px',
                      background: 'rgba(0, 201, 255, 0.15)',
                      color: '#00c9ff',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontWeight: 700,
                    }}
                  >
                    Live Platform
                  </span>
                </div>

                {/* Platform Preview Image */}
                <div
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid #1c2e4d',
                    background: '#040b15',
                    position: 'relative',
                  }}
                >
                  <img
                    src={productImage}
                    alt={resolveProductImageAlt(product)}
                    width={499}
                    height={243}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '420px',
                      objectFit: 'contain',
                      display: 'block',
                      background: '#040b15',
                    }}
                  />
                </div>

                {/* Mockup Status Footer */}
                <div
                  style={{
                    marginTop: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '11.5px',
                    color: '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={14} style={{ color: '#00c9f2' }} />
                    <span>Enterprise Security &amp; Data Isolation</span>
                  </div>
                  <span style={{ color: '#10b981', fontWeight: 600 }}>● Optimal SLA</span>
                </div>
              </div>
            </div>
          </section>
          </div>
        </div>

        {/* ========================================================
            WHITE CONTENT SECTION (MATCHING OTHER INNER PAGES)
            ======================================================== */}
        <div
          style={{
            background: '#ffffff',
            color: '#0f172a',
            borderTop: '1px solid #e2e8f0',
            padding: '72px 0 80px',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
          {/* ========================================================
              DESCRIPTION & FEATURES SPLIT
              ======================================================== */}
          <section
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              padding: '44px 36px',
              marginBottom: '70px',
              boxShadow: '0 10px 30px rgba(6, 20, 38, 0.05)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '40px',
              }}
            >
              {/* Real-World Impact (Left Column) */}
              <div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: '#0284c7',
                    letterSpacing: '0.12em',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  REAL-WORLD IMPACT
                </span>
                <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 18px', lineHeight: 1.25 }}>
                  {PRODUCT_IMPACT_MAP[product.id]?.heading || `Delivering Measurable Impact with ${product.name}.`}
                </h2>
                <div
                  style={{
                    fontSize: '14.5px',
                    lineHeight: '1.75',
                    color: '#475569',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {PRODUCT_IMPACT_MAP[product.id]?.description || product.description}
                </div>
              </div>

              {/* Features & Capabilities (Right Column) */}
              <div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: '#65a30d',
                    letterSpacing: '0.12em',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  CAPABILITIES &amp; WORKFLOWS
                </span>
                <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 18px' }}>
                  {seoConfig?.capabilitiesHeading || `Key features of ${product.name}`}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {(PRODUCT_IMPACT_MAP[product.id]?.points ||
                    product.featuresList.slice(0, 4).map((feat) => ({ title: feat, detail: '' }))
                  ).map((point, pIdx) => {
                    const ImpactIcons = [Zap, ShieldCheck, Layers, BarChart2]
                    const ImpactIcon = ImpactIcons[pIdx % ImpactIcons.length]
                    return (
                      <div
                        key={pIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          padding: '14px 16px',
                          borderRadius: '12px',
                        }}
                      >
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '8px',
                            background: pIdx % 2 === 0 ? '#e0f2fe' : '#ecfccb',
                            border: pIdx % 2 === 0 ? '1px solid #bae6fd' : '1px solid #d9f99d',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0,
                            marginTop: '1px',
                          }}
                        >
                          <ImpactIcon size={15} style={{ color: pIdx % 2 === 0 ? '#0284c7' : '#65a30d' }} />
                        </div>
                        <div>
                          <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a', margin: point.detail ? '0 0 3px' : 0 }}>
                            {point.title}
                          </h3>
                          {point.detail && (
                            <div style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                              {point.detail}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Verified Features & Supported Technologies Strip */}
            {(product.featuresList.length > 0 || (seoConfig?.integrations && seoConfig.integrations.length > 0)) && (
              <div
                style={{
                  marginTop: '36px',
                  paddingTop: '32px',
                  borderTop: '1px solid #e2e8f0',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: '28px',
                }}
              >
                {product.featuresList.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 12px' }}>
                      Included Platform Features
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      {product.featuresList.map((feat, fIdx) => (
                        <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#334155' }}>
                          <CheckCircle2 size={15} style={{ color: '#10b981', flexShrink: 0 }} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {seoConfig?.integrations && seoConfig.integrations.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 12px' }}>
                      Supported Workflows &amp; Technologies
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      {seoConfig.integrations.map((item) => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#334155' }}>
                          <CheckCircle2 size={15} style={{ color: '#0284c7', flexShrink: 0 }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: '18px' }}>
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
                          padding: '10px 18px',
                          borderRadius: '10px',
                          textDecoration: 'none',
                        }}
                      >
                        <span>Request {product.name} Information</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* ========================================================
              OTHER PROPRIETARY PLATFORMS
              ======================================================== */}
          {otherProducts.length > 0 && (
            <section style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: '#0284c7',
                      letterSpacing: '0.12em',
                    }}
                  >
                    INNOVATION LAB
                  </span>
                  <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
                    More Products by THENAM
                  </h2>
                </div>
                <Link
                  href="/products"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#0284c7',
                    fontSize: '13px',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <span>View All Products</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                  gap: '18px',
                }}
              >
                {otherProducts.map((p) => {
                  const pImg = resolveProductImage(p)
                  return (
                    <Link
                      key={p.id}
                      href={`/products/${p.id}`}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '14px',
                        padding: '12px',
                        textDecoration: 'none',
                        color: 'inherit',
                        display: 'flex',
                        flexDirection: 'column',
                        boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                        transition: 'transform 0.2s ease, border-color 0.2s ease',
                      }}
                    >
                      <div
                        style={{
                          aspectRatio: '16/10',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          background: '#f8fafc',
                          border: '1px solid #f1f5f9',
                          marginBottom: '10px',
                        }}
                      >
                        <img
                          src={pImg}
                          alt={resolveProductImageAlt(p)}
                          width={499}
                          height={243}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <strong style={{ fontSize: '14px', color: '#0f172a', display: 'block', marginBottom: '2px' }}>
                        {p.name}
                      </strong>
                      <small style={{ fontSize: '11.5px', color: '#64748b' }}>{p.category}</small>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
          </div>
        </div>

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}

