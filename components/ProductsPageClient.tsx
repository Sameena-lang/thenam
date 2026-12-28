'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import DynamicContentBlock from '@/components/DynamicContentBlock'
import SeoFaqSection from '@/components/SeoFaqSection'
import { PRODUCTS_FAQS } from '@/lib/seo-faqs'
import {
  Sparkles,
  ArrowRight,
  Bot,
  Layers,
  CheckCircle2,
  ExternalLink,
  Cpu,
  BarChart2,
  Wheat,
  ShoppingBag,
  Zap,
} from 'lucide-react'

const DEFAULT_PRODUCTS = [
  {
    id: 'paper-heros',
    name: 'Paper Heros',
    category: 'E-commerce – DIY Paper Crafts, Toys & Creative Products',
    badge: 'Active',
    badgeColor: 'orange',
    icon: ShoppingBag,
    iconColor: '#c2410c',
    iconBg: '#ffedd5',
    tagline: 'Cut. Fold. Create. Play. – Build Your Own Paper Heroes!',
    description: 'Paper Heroes is a creative e-commerce platform offering premium DIY 3D paper craft kits inspired by popular anime characters and superheroes. It transforms ordinary paper into exciting 3D character models through a fun and engaging cut, fold, and assemble experience.',
    tags: ['E-commerce', 'DIY Crafts', 'Paper Art', '3D Papercraft'],
    metrics: [
      { label: 'Product Category', val: 'DIY Paper Crafts' },
      { label: 'Craft Type', val: '3D Paper Models' },
      { label: 'Collection', val: 'Naruto Edition' },
      { label: 'Experience', val: 'Cut • Fold • Create' },
    ],
    features: [
      'Premium DIY 3D paper craft kits',
      'Anime-inspired character collections',
      'Naruto Edition special collection',
      'Beginner-friendly cutting and folding instructions',
      'Easy-to-assemble paper models',
      'Creative and educational crafting experience',
    ],
    image_url: '/uploads/screenshot-2026-10-31-200749-1793458568283_706d1dfd.png',
    image_alt: 'Paper Heros DIY Paper Crafts storefront preview',
  },
  {
    id: 'agrismart',
    name: 'AgriSmart',
    category: 'AI-Powered AgriTech Platform',
    badge: 'Active Deployment',
    badgeColor: 'lime',
    icon: Wheat,
    iconColor: '#15803d',
    iconBg: '#dcfce7',
    tagline: 'Precision agricultural intelligence for farmers, cooperatives, and agribusinesses.',
    description:
      'AgriSmart blends satellite remote sensing, localized weather forecasting, and drone vision AI to identify crop diseases before they spread. Built with offline-first capabilities and multilingual advisory.',
    tags: ['Web App', 'AI/ML', 'Computer Vision', 'IoT'],
    metrics: [
      { label: 'Yield Increase', val: '+24%' },
      { label: 'Pesticide Reduction', val: '-35%' },
      { label: 'Active Acres', val: '12,000+' },
    ],
    features: [
      'Early crop blight and pest detection via smartphone camera',
      'Soil moisture and micro-climate sensor telemetry',
      'Voice alerts in Tamil and regional Indian languages',
      'Direct market price tracking & harvest logistics sync',
    ],
    image_url: '/projects/featured-agrismart-hq.png',
    image_alt: 'AgriSmart AI-powered precision agriculture platform preview',
  },
  {
    id: 'zarabot',
    name: 'ZaraBot',
    category: 'Tamil-First Conversational AI Assistant',
    badge: 'Trending Product',
    badgeColor: 'cyan',
    icon: Bot,
    iconColor: '#0284c7',
    iconBg: '#e0f2fe',
    tagline: 'Natural conversational customer support in Tamil and Indian English.',
    description:
      'ZaraBot handles complex customer queries, appointment scheduling, and order status tracking over WhatsApp, web chat, and voice telephony. Trained specifically on colloquial Tamil nuances.',
    tags: ['AI Agent', 'Chatbot', 'Voice AI', 'WhatsApp API'],
    metrics: [
      { label: 'Resolution Rate', val: '88%' },
      { label: 'Response Time', val: '< 1.2s' },
      { label: 'Hours Saved/Mo', val: '140 hrs' },
    ],
    features: [
      'Natural language understanding in Tamil script and Tanglish',
      'Official WhatsApp Business API native integration',
      'Automated lead qualification and CRM database sync',
      'Instant human handoff when complex escalation is needed',
    ],
    image_url: '/projects/featured-zarabot-hq.png',
    image_alt: 'ZaraBot Tamil conversational AI customer support platform preview',
  },
  {
    id: 'commerceflow',
    name: 'E-Commerce Platform',
    category: 'High-Conversion D2C Storefront Engine',
    badge: 'Turnkey Solution',
    badgeColor: 'yellow',
    icon: ShoppingBag,
    iconColor: '#b45309',
    iconBg: '#fef3c7',
    tagline: 'Lightning-fast online stores engineered for maximum checkout conversion.',
    description:
      'Built for fresh organic brands, regional manufacturers, and direct-to-consumer businesses. Out-of-the-box UPI 1-click checkout, local pincode delivery checks, and automated WhatsApp order notifications.',
    tags: ['Next.js 16', 'UPI / Razorpay', 'E-commerce', 'SEO Fast'],
    metrics: [
      { label: 'Lighthouse Score', val: '99/100' },
      { label: 'Cart Abandonment', val: '-28%' },
      { label: 'Avg Setup Time', val: '48 hrs' },
    ],
    features: [
      'Blazing-fast mobile storefront with zero page reloads',
      'Instant UPI, PhonePe, Google Pay, and COD checkout',
      'Automated shipping label printing and WhatsApp tracking',
      'Inventory alerts and multi-warehouse support',
    ],
    image_url: '/projects/featured-ecommerce-hq.png',
    image_alt: 'Thenam E-Commerce Platform D2C storefront preview',
  },
  {
    id: 'pulse-core',
    name: 'Business Management System',
    category: 'Operations, CRM & Resource Cockpit',
    badge: 'Enterprise SaaS',
    badgeColor: 'blue',
    icon: BarChart2,
    iconColor: '#0284c7',
    iconBg: '#e0f2fe',
    tagline: 'The all-in-one operations operating system for ambitious businesses.',
    description:
      'Replace 5 disconnected tools with a single unified workspace. Track client milestones, monitor team velocity, automate recurring invoicing, and view real-time profit and loss metrics at a glance.',
    tags: ['Dashboard', 'CRM / ERP', 'Analytics', 'Role-Based RBAC'],
    metrics: [
      { label: 'Sync Speed', val: 'Realtime' },
      { label: 'Data Accuracy', val: '100%' },
      { label: 'Tools Replaced', val: '4 to 6' },
    ],
    features: [
      'Executive business overview KPI cards and dynamic growth charts',
      'Client project milestones with automated deadline reminders',
      'GST-ready automated invoice generator and payment logging',
      'Encrypted role-based access for managers, staff, and accountants',
    ],
    image_url: '/projects/featured-bizmgmt-hq.png',
    image_alt: 'Business Management System operations, CRM and resource cockpit preview',
  },
]

const PRODUCT_ICON_MAP: Record<string, React.ComponentType<{ size?: number | string; style?: React.CSSProperties; className?: string }>> = {
  Wheat,
  Bot,
  ShoppingBag,
  BarChart2,
  Cpu,
  Layers,
  Zap,
}

interface ProductCardItem {
  id: string
  name: string
  category: string
  badge: string
  badgeColor: string
  icon: React.ComponentType<{ size?: number | string; style?: React.CSSProperties; className?: string }>
  iconColor: string
  iconBg: string
  tagline: string
  description: string
  tags: string[]
  metrics: Array<{ label: string; val: string }>
  features: string[]
  image_url?: string | null
  image_alt?: string | null
}

function getProductBadgeStyle(color?: string) {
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
    gradient: { bg: 'linear-gradient(135deg, rgba(0,201,242,0.18), rgba(130,230,46,0.18))', text: '#0284c7', border: '#00c9f2' },
  }
  if (map[c]) return map[c]
  if (c.startsWith('#')) return { bg: c + '18', text: c, border: c + '60' }
  return { bg: '#e0f2fe', text: '#0284c7', border: '#7dd3fc' }
}

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductCardItem[]>(DEFAULT_PRODUCTS)

  // Fetch live products from database with fallback to default products
  useEffect(() => {
    let isMounted = true
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load products')
        return res.json()
      })
      .then((data) => {
        if (isMounted && data.products && Array.isArray(data.products) && data.products.length > 0) {
          const mapped = data.products.map((p: {
            id: string
            name: string
            category: string
            badge: string
            badgeColor?: string
            badge_color?: string
            icon_name?: string
            iconColor?: string
            icon_color?: string
            iconBg?: string
            icon_bg?: string
            tagline: string
            description: string
            tags: string[]
            metrics: Array<{ label: string; val: string }>
            features: string[]
            image_url?: string | null
            image_alt?: string | null
          }) => ({
            id: p.id,
            name: p.name,
            category: p.category,
            badge: p.badge,
            badgeColor: p.badgeColor || p.badge_color || 'cyan',
            icon: (p.icon_name && PRODUCT_ICON_MAP[p.icon_name]) ? PRODUCT_ICON_MAP[p.icon_name] : Bot,
            iconColor: p.iconColor || p.icon_color || '#0284c7',
            iconBg: p.iconBg || p.icon_bg || '#e0f2fe',
            tagline: p.tagline,
            description: p.description,
            tags: Array.isArray(p.tags) ? p.tags : [],
            metrics: Array.isArray(p.metrics) ? p.metrics : [],
            features: Array.isArray(p.features) ? p.features : [],
            image_url: p.image_url || null,
            image_alt: p.image_alt || null,
          }))
          setProducts(mapped)
        }
      })
      .catch((err) => {
        console.warn('Products live fetch error; using fallback:', err)
      })

    return () => {
      isMounted = false
    }
  }, [])

  // Auto-scroll to hash anchor when arriving with #paper-heros, etc.
  useEffect(() => {
    const handleHashScroll = () => {
      if (typeof window === 'undefined') return
      const rawHash = window.location.hash ? window.location.hash.replace('#', '') : null
      if (!rawHash) return

      const attemptScroll = (retries = 8) => {
        const el = document.getElementById(rawHash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          el.style.outline = '3px solid #00c9f2'
          el.style.boxShadow = '0 0 35px rgba(0, 201, 242, 0.45)'
          el.style.transition = 'outline 0.3s ease, box-shadow 0.3s ease'
          setTimeout(() => {
            el.style.outline = 'none'
            el.style.boxShadow = '0 8px 30px rgba(15, 23, 42, 0.05)'
          }, 3000)
        } else if (retries > 0) {
          setTimeout(() => attemptScroll(retries - 1), 100)
        }
      }

      setTimeout(() => attemptScroll(), 80)
    }

    handleHashScroll()
    window.addEventListener('hashchange', handleHashScroll)
    return () => window.removeEventListener('hashchange', handleHashScroll)
  }, [products])

  return (
    <>
      <Header />

      <main>
        {/* ========================================================
            PRODUCTS HERO SECTION
            ======================================================== */}
        <section className="inner-page-hero" aria-label="Products Introduction">
          <div className="hero-glow-cyan" aria-hidden="true" />
          <div className="container">
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                THENAM INNOVATION LABS
              </span>
              <h1 className="inner-hero-title">
                Business software <span className="accent-cyan">products</span> &amp;{' '}
                <span className="accent-lime">platforms.</span>
              </h1>
              <p className="inner-hero-desc">
                Beyond bespoke engineering, Thenam builds and maintains proprietary business software products across AgriTech AI, Tamil conversational assistants, D2C e-commerce, and CRM/ERP operations.
              </p>
              <div className="hero-btn-row">
                <a href="#product-showcases" className="quote-btn">
                  <span>Explore Featured Products</span>
                  <ArrowRight size={15} />
                </a>
                <Link href="/contact" className="explore-btn">
                  <span>Request a Product Demo</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            DETAILED PRODUCT SHOWCASES
            ======================================================== */}
        <section className="inner-white-section" id="product-showcases">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '48px' }}>
              <div>
                <span className="section-eyebrow">SOFTWARE PLATFORMS &amp; CAPABILITIES</span>
                <h2 className="section-title-large">
                  Explore our <span className="accent-cyan-dark">business</span>{' '}
                  <span className="accent-lime-dark">platforms.</span>
                </h2>
              </div>
              <p className="section-desc-light" style={{ maxWidth: '440px' }}>
                Each software platform includes role-based controls, API integrations, and adaptable modules. Need bespoke tailoring? See our{' '}
                <Link href="/services" style={{ color: '#0284c7', fontWeight: 600 }}>
                  custom software services
                </Link>{' '}
                or{' '}
                <Link href="/projects" style={{ color: '#0284c7', fontWeight: 600 }}>
                  shipped client case studies
                </Link>.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
              {products.map((product, idx) => {
                const Icon = product.icon
                const isEven = idx % 2 === 1
                return (
                  <article
                    key={product.id}
                    id={product.id}
                    className={`product-showcase-card ${isEven ? 'is-even' : ''}`}
                    style={{
                      scrollMarginTop: '110px',
                    }}
                  >
                    {/* Visual Mock Column */}
                    <div
                      className="product-card-visual-col"
                      style={{
                        background: '#070f1e',
                        borderRadius: '14px',
                        padding: '24px',
                        border: '1px solid #1a2a47',
                        color: '#ffffff',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                          <span style={{ fontSize: '10px', color: '#64748b', marginLeft: '6px' }}>thenam / {product.id}</span>
                        </div>
                        <span style={{ fontSize: '9px', background: 'rgba(0, 201, 255, 0.15)', color: '#00c9ff', padding: '3px 8px', borderRadius: '12px' }}>
                          v2.4 Live
                        </span>
                      </div>

                      {/* Mock UI Preview Box */}
                      <div style={{ background: '#0b162b', borderRadius: '10px', padding: '16px', border: '1px solid #1c2e4d' }}>
                        {product.image_url && (
                          <div style={{
                            borderRadius: '8px',
                            overflow: 'hidden',
                            border: '1px solid #1c2e4d',
                            marginBottom: '14px',
                            maxHeight: '170px',
                            background: '#070f1e',
                          }}>
                            <img
                              src={product.image_url}
                              alt={product.image_alt || product.name}
                              width={499}
                              height={243}
                              style={{ width: '100%', height: 'auto', maxHeight: '170px', objectFit: 'cover', display: 'block' }}
                            />
                          </div>
                        )}

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: product.iconBg, color: product.iconColor, display: 'grid', placeItems: 'center' }}>
                            <Icon size={20} />
                          </div>
                          <div>
                            <strong style={{ display: 'block', fontSize: '14px' }}>{product.name}</strong>
                            <small style={{ color: '#94a3b8', fontSize: '10px' }}>{product.category}</small>
                          </div>
                        </div>

                        {/* Metric Highlights in Mockup */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '14px' }}>
                          {product.metrics.map((m, i) => (
                            <div key={i} style={{ background: '#070f1e', border: '1px solid #1a2a47', borderRadius: '6px', padding: '8px', textAlign: 'center' }}>
                              <span style={{ display: 'block', fontSize: '8px', color: '#64748b', textTransform: 'uppercase' }}>{m.label}</span>
                              <strong style={{ fontSize: '14px', color: '#9ee535' }}>{m.val}</strong>
                            </div>
                          ))}
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '10px', fontSize: '11px', color: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span>Enterprise Encryption Enabled</span>
                          <span style={{ color: '#10b981' }}>● Optimal SLA</span>
                        </div>
                      </div>
                    </div>

                    {/* Copy Column */}
                    <div className="product-card-copy-col">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                        {(() => {
                          const bStyle = getProductBadgeStyle(product.badgeColor)
                          return (
                            <span style={{
                              fontSize: '11px',
                              fontWeight: '800',
                              textTransform: 'uppercase',
                              color: bStyle.text,
                              background: bStyle.bg,
                              border: `1px solid ${bStyle.border}`,
                              padding: '4px 10px',
                              borderRadius: '20px',
                            }}>
                              {product.badge}
                            </span>
                          )
                        })()}
                        <div style={{ display: 'flex', gap: '6px' }}>
                          {product.tags.map((t, idx) => (
                            <span key={idx} className="tag-pill">{t}</span>
                          ))}
                        </div>
                      </div>

                      <h3 style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif', fontSize: 'clamp(26px, 2.8vw, 32px)', fontWeight: '800', color: '#0f172a', margin: '0 0 8px', letterSpacing: '-0.025em' }}>
                        {product.name}
                      </h3>
                      <p style={{ fontSize: '15px', fontWeight: '700', color: '#0284c7', margin: '0 0 14px' }}>
                        {product.tagline}
                      </p>
                      <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#475569', margin: '0 0 22px' }}>
                        {product.description}
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '26px' }}>
                        {product.features.map((feat, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#334155' }}>
                            <CheckCircle2 size={15} style={{ color: '#10b981', flexShrink: 0 }} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <Link href={`/products/${product.id}`} className="quote-btn" style={{ background: '#0284c7' }}>
                          <span>View Product Page</span>
                          <ArrowRight size={14} />
                        </Link>
                        <Link href="/contact" className="explore-btn" style={{ background: '#0f172a' }}>
                          <span>Request Live Demo</span>
                          <ExternalLink size={14} />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ========================================================
            INCUBATION & INNOVATION LAB
            ======================================================== */}
        <section className="inner-pale-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
              <span className="section-eyebrow">WHAT&apos;S NEXT</span>
              <h2 className="section-title-large">
                From our <span className="accent-cyan-dark">R&amp;D</span>{' '}
                <span className="accent-lime-dark">workbench.</span>
              </h2>
              <p className="section-desc-light" style={{ margin: '12px auto 0' }}>
                We continuously experiment with emerging models, edge computing, and real-time automation to keep our clients ahead of technological shifts.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '22px' }}>
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: '3px solid #00c9f2', borderRadius: '16px', padding: '26px', boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)' }}>
                <Zap size={24} style={{ color: '#0284c7', marginBottom: '12px' }} />
                <h3 style={{ fontSize: '17.5px', fontWeight: '800', color: '#0f172a', margin: '0 0 8px' }}>Autonomous Agent Workflows</h3>
                <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.65 }}>
                  Multi-agent systems that research, synthesize, and execute end-to-end data tasks autonomously without manual guidance.
                </p>
              </div>

              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: '3px solid #84cc16', borderRadius: '16px', padding: '26px', boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)' }}>
                <Cpu size={24} style={{ color: '#65a30d', marginBottom: '12px' }} />
                <h3 style={{ fontSize: '17.5px', fontWeight: '800', color: '#0f172a', margin: '0 0 8px' }}>On-Device Edge Vision</h3>
                <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.65 }}>
                  Lightweight machine learning models running locally on mobile devices without relying on constant cloud connectivity.
                </p>
              </div>

              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: '3px solid #00c9f2', borderRadius: '16px', padding: '26px', boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)' }}>
                <Layers size={24} style={{ color: '#0284c7', marginBottom: '12px' }} />
                <h3 style={{ fontSize: '17.5px', fontWeight: '800', color: '#0f172a', margin: '0 0 8px' }}>Unified Webhooks Broker</h3>
                <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.65 }}>
                  High-throughput event streaming engine bridging Indian payment providers with global SaaS platforms.
                </p>
              </div>
            </div>

            {/* Dynamic Products & In-Development Content from Admin */}
            <DynamicContentBlock
              page="products"
              eyebrow="PRODUCT SPOTLIGHTS"
              heading="Proprietary Tools &"
              headingHighlight="Innovations"
              description="Explore new software tools, beta platforms, and telemetry integrations engineered by Thenam."
            />
          </div>
        </section>

        <SeoFaqSection
          eyebrow="PRODUCT QUESTIONS"
          heading="Business Software Platforms"
          headingHighlight="FAQ"
          description="Common questions about Thenam's proprietary software products, customization, and demos."
          faqs={PRODUCTS_FAQS}
          background="white"
        />

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
