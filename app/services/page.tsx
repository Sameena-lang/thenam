'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import DynamicContentBlock from '@/components/DynamicContentBlock'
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

const DEFAULT_SERVICE_CATEGORIES = [
  {
    id: 'web-development',
    icon: Monitor,
    colorClass: 'cyan',
    title: 'Web Development',
    subtitle: '',
    imageUrl: '/services/media_1793177571454_be4ff352.jpg',
    imageAlt: 'Web Development - Thenam Software Solutions',
    description: (
      <>
        Build <strong>modern, responsive and SEO-friendly websites</strong> using Next.js, React and the latest web technologies to deliver <strong>fast performance and seamless user experiences</strong>.
      </>
    ),
    features: [
      'Business & Corporate Websites',
      'Landing Pages & Web Apps',
      'E-Commerce Development',
      'SEO & Performance Optimization',
    ],
  },
  {
    id: 'ai-machine-learning',
    icon: Cpu,
    colorClass: 'green',
    title: 'AI & Machine Learning',
    badge: 'High Impact',
    subtitle: '',
    imageUrl: '/services/ai-machine-learning.jpg',
    imageAlt: 'AI & Machine Learning - Thenam Software Solutions',
    description: (
      <>
        Develop <strong>intelligent AI solutions, machine learning models and chatbots</strong> to automate complex tasks and enable <strong>smarter business decisions and improved efficiency</strong>.
      </>
    ),
    features: [
      'AI Chatbots & Virtual Assistants',
      'Machine Learning Solutions',
      'Document Processing & OCR',
      'Predictive Analytics',
    ],
  },
  {
    id: 'custom-software',
    icon: Code2,
    colorClass: 'blue',
    title: 'Custom Software Development',
    badge: 'Enterprise Grade',
    subtitle: '',
    imageUrl: '/services/custom-software.jpg',
    imageAlt: 'Custom Software Development - Thenam Software Solutions',
    description: (
      <>
        Create <strong>secure and scalable custom software applications</strong> tailored to your business needs, delivering <strong>efficient workflows and seamless system integration</strong>.
      </>
    ),
    features: [
      'Custom Business Applications',
      'CRM & ERP Development',
      'Inventory Management Systems',
      'API Integration',
    ],
  },
  {
    id: 'business-automation',
    icon: Cog,
    colorClass: 'lime',
    title: 'Business Automation',
    badge: 'Save 20+ hrs/wk',
    subtitle: '',
    imageUrl: '/services/media_1793177731362_e9e3a465.jpg',
    imageAlt: 'Business Automation - Thenam Software Solutions',
    description: (
      <>
        Streamline daily business operations with <strong>intelligent workflow automation and smart integrations</strong>, reducing manual effort and improving <strong>operational efficiency and productivity</strong>.
      </>
    ),
    features: [
      'WhatsApp Automation',
      'Workflow Automation',
      'Automated Invoicing & Payments',
      'Third-Party Integrations',
    ],
  },
  {
    id: 'mobile-apps',
    icon: Smartphone,
    colorClass: 'cyan',
    title: 'Mobile App Development',
    badge: 'iOS & Android',
    subtitle: '',
    imageUrl: '/services/media_1793177742676_42188474.jpg',
    imageAlt: 'Mobile App Development - Thenam Software Solutions',
    description: (
      <>
        Create <strong>high-performance Android and iOS applications</strong> with intuitive designs and seamless functionality to deliver <strong>engaging and user-friendly mobile experiences</strong>.
      </>
    ),
    features: [
      'Android & iOS Apps',
      'Cross-Platform Development',
      'Mobile UI/UX Design',
      'App Integration & Deployment',
    ],
  },
  {
    id: 'cloud-devops',
    icon: Cloud,
    colorClass: 'green',
    title: 'Cloud & DevOps Solutions',
    badge: '99.99% Uptime',
    subtitle: '',
    imageUrl: '/services/cloud-devops.png',
    imageAlt: 'Cloud & DevOps Solutions - Thenam Software Solutions',
    description: (
      <>
        Build and manage <strong>secure, scalable cloud infrastructure</strong> with automated deployment and monitoring to ensure <strong>reliable performance and efficient operations</strong>.
      </>
    ),
    features: [
      'AWS & Google Cloud',
      'CI/CD Automation',
      'Docker & Kubernetes',
      'Cloud Security & Optimization',
    ],
  },
]

const ICON_MAP: Record<string, React.ComponentType<{ size?: number | string; style?: React.CSSProperties; className?: string }>> = {
  Monitor,
  Cpu,
  Code2,
  Cog,
  Smartphone,
  Cloud,
}

interface ServiceCategoryItem {
  id: string
  icon: React.ComponentType<{ size?: number | string; style?: React.CSSProperties; className?: string }>
  colorClass: string
  title: string
  badge?: string
  subtitle: string
  description: React.ReactNode
  features: string[]
  imageUrl?: string | null
  imageAlt?: string | null
}

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState('web')
  const [serviceCategories, setServiceCategories] = useState<ServiceCategoryItem[]>(DEFAULT_SERVICE_CATEGORIES)

  // Fetch live services from database with fallback to default categories
  useEffect(() => {
    let isMounted = true
    fetch('/api/services')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load services')
        return res.json()
      })
      .then((data) => {
        if (isMounted && data.services && Array.isArray(data.services) && data.services.length > 0) {
          const mapped = data.services.map((s: {
            id: string
            icon_name?: string
            color_class?: string
            title: string
            badge?: string
            subtitle: string
            description: React.ReactNode
            features: string[]
            image_url?: string | null
            image_alt?: string | null
          }) => {
            const defaultMatch = DEFAULT_SERVICE_CATEGORIES.find((d) => d.id === s.id)
            return {
              id: s.id,
              icon: (s.icon_name && ICON_MAP[s.icon_name]) ? ICON_MAP[s.icon_name] : Monitor,
              colorClass: s.color_class || 'cyan',
              title: s.title,
              badge: s.badge,
              subtitle: s.subtitle,
              description: s.description,
              features: Array.isArray(s.features) ? s.features : [],
              imageUrl: s.image_url || defaultMatch?.imageUrl || null,
              imageAlt: s.image_alt || defaultMatch?.imageAlt || null,
            }
          })
          setServiceCategories(mapped)
        }
      })
      .catch((err) => {
        console.warn('Services live fetch error; using fallback:', err)
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <>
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
                Services designed to <span className="accent-cyan">accelerate</span> your{' '}
                <span className="accent-lime">business growth.</span>
              </h1>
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
            DETAILED SERVICES LIST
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
                Every solution is designed with scalability, data privacy, and measurable return on investment from day one.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '28px' }}>
              {serviceCategories.map((service) => {
                const Icon = service.icon
                return (
                  <article key={service.id} id={service.id} className="service-box-card" style={{ minHeight: '380px', padding: '32px 28px 28px' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                        <div className={`service-icon-wrap ${service.colorClass}`} style={{ margin: 0 }}>
                          <Icon size={24} />
                        </div>
                        {service.badge && (
                          <span style={{
                            fontSize: '11px',
                            fontWeight: '800',
                            padding: '4px 10px',
                            borderRadius: '20px',
                            background: service.badge?.includes('Rs.') || service.badge?.includes('\u20b9') ? '#ecfdf5' : '#f1f5f9',
                            color: service.badge?.includes('Rs.') || service.badge?.includes('\u20b9') ? '#059669' : '#0284c7',
                            border: '1px solid currentColor',
                          }}>
                            {service.badge}
                          </span>
                        )}
                      </div>

                      {service.imageUrl && (
                        <div className="service-card-media-wrap" style={{ height: '180px', marginBottom: '18px', borderRadius: '10px', overflow: 'hidden' }}>
                          <img
                            src={service.imageUrl}
                            alt={service.imageAlt || `${service.title} - Thenam Software Solutions`}
                            className="service-card-img"
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                      )}

                      <h3 className="service-card-title" style={{ fontSize: '20px', marginBottom: service.subtitle ? '6px' : '12px' }}>{service.title}</h3>
                      {service.subtitle ? (
                        <p style={{ fontSize: '13px', color: '#0284c7', fontWeight: '600', marginBottom: '12px' }}>{service.subtitle}</p>
                      ) : null}

                      <p className="service-card-desc" style={{ fontSize: '13px', lineHeight: '1.65', marginBottom: '20px' }}>{service.description}</p>

                      <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {service.features.map((feat, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#334155' }}>
                            <CheckCircle2 size={14} style={{ color: '#10b981', flexShrink: 0 }} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="service-card-foot" style={{ marginTop: '28px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748b' }}>Customized for your needs</span>
                      <Link href="/contact" className="view-all-link" style={{ fontSize: '12.5px' }}>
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

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
