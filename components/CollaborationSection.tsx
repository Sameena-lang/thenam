'use client'

import { useState } from 'react'
import Link from 'next/link'
import './collaboration-partners.css'
import PartnershipModal from './PartnershipModal'
import {
  ArrowRight,
  GraduationCap,
  Code2,
  Handshake,
  Clapperboard,
  Rocket,
  CalendarCheck,
} from 'lucide-react'

interface CollabLeafCategory {
  id: string
  title: string
  side: 'left' | 'right'
  cx: number
  cy: number
  rot: number
  gradId: string
  accentColor: string
  stemPath: string
  nodePos: { cx: number; cy: number }
  mobileClass: string
  icon: typeof GraduationCap
  posX: string
  posY: string
}

const COLLAB_CATEGORIES: CollabLeafCategory[] = [
  {
    id: 'educational-institutions',
    title: 'Educational\nInstitutions',
    side: 'left',
    cx: 212,
    cy: 96,
    rot: 24,
    gradId: 'petalGradEdu',
    accentColor: '#0ea5e9',
    stemPath: '',
    nodePos: { cx: 0, cy: 0 },
    mobileClass: 'collab-mobile-petal-1',
    icon: GraduationCap,
    posX: '30.29%',
    posY: '23.41%',
  },
  {
    id: 'business-partners',
    title: 'Business\nPartners',
    side: 'left',
    cx: 174,
    cy: 196,
    rot: 0,
    gradId: 'petalGradBiz',
    accentColor: '#0284c7',
    stemPath: '',
    nodePos: { cx: 0, cy: 0 },
    mobileClass: 'collab-mobile-petal-2',
    icon: Handshake,
    posX: '24.86%',
    posY: '47.80%',
  },
  {
    id: 'startup-ecosystem',
    title: 'Startup\nEcosystem',
    side: 'left',
    cx: 212,
    cy: 296,
    rot: -24,
    gradId: 'petalGradStartup',
    accentColor: '#10b981',
    stemPath: '',
    nodePos: { cx: 0, cy: 0 },
    mobileClass: 'collab-mobile-petal-3',
    icon: Rocket,
    posX: '30.29%',
    posY: '72.20%',
  },
  {
    id: 'technology-partners',
    title: 'Technology\nPartners',
    side: 'right',
    cx: 488,
    cy: 96,
    rot: -24,
    gradId: 'petalGradTech',
    accentColor: '#22c55e',
    stemPath: '',
    nodePos: { cx: 0, cy: 0 },
    mobileClass: 'collab-mobile-petal-4',
    icon: Code2,
    posX: '69.71%',
    posY: '23.41%',
  },
  {
    id: 'media-partners',
    title: 'Media\nPartners',
    side: 'right',
    cx: 526,
    cy: 196,
    rot: 0,
    gradId: 'petalGradMedia',
    accentColor: '#16a34a',
    stemPath: '',
    nodePos: { cx: 0, cy: 0 },
    mobileClass: 'collab-mobile-petal-5',
    icon: Clapperboard,
    posX: '75.14%',
    posY: '47.80%',
  },
  {
    id: 'event-organizers',
    title: 'Event\nOrganizers',
    side: 'right',
    cx: 488,
    cy: 296,
    rot: 24,
    gradId: 'petalGradEvent',
    accentColor: '#84cc16',
    stemPath: '',
    nodePos: { cx: 0, cy: 0 },
    mobileClass: 'collab-mobile-petal-6',
    icon: CalendarCheck,
    posX: '69.71%',
    posY: '72.20%',
  },
]

export default function CollaborationSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false)

  const collaborators = [
    {
      id: 'tt-dry-cleaning',
      name: 'TT Dry Cleaning',
      sector: 'Garment Care & Retail',
      logo: '/partners/tt-dry-cleaning.png',
      alt: 'TT Dry Cleaning logo',
      width: 512,
      height: 512,
      darkBackdrop: false,
    },
    {
      id: 'smsla',
      name: 'SMSLA – Testing, Inspection and Training',
      sector: 'Quality Assurance & Certification',
      logo: '/partners/smsla.jpg',
      alt: 'SMSLA – Testing, Inspection and Training logo',
      width: 1024,
      height: 512,
      darkBackdrop: true,
    },
    {
      id: 'swekas',
      name: 'Swekas',
      sector: 'Luxury Ayurvedic D2C',
      logo: '/partners/swekas.png',
      alt: 'Swekas logo',
      width: 300,
      height: 300,
      darkBackdrop: false,
    },
  ]

  const clientCollaborations = [
    {
      slug: 'swekas-luxe',
      name: 'Swekas Luxe',
      domain: 'Luxury & Fashion Retail',
      logo: '/marquee-logos/swekas-luxe.png',
      logoWidth: 300,
      logoHeight: 300,
      collaborationNote:
        'Premium luxury fashion e-commerce with seamless shopping.',
      metrics: '3.4x Conversion Increase · Sub-second page loads',
    },
    {
      slug: 'pink-fish',
      name: 'Pink Fish',
      domain: 'Apparel & Lifestyle Brand',
      logo: '/marquee-logos/pink-fish.png',
      logoWidth: 887,
      logoHeight: 641,
      collaborationNote:
        'Mobile-first fashion shopping with real-time updates.',
      metrics: '70% Mobile Traffic Optimization · 99.9% Uptime',
    },
    {
      slug: 'magizh-mahal',
      name: 'Magizh Mahal',
      domain: 'Hospitality & Event Venues',
      logo: '/marquee-logos/magizh-mahal.png',
      logoWidth: 600,
      logoHeight: 600,
      collaborationNote:
        'Smart event booking with real-time venue availability.',
      metrics: '100% Automated Inquiries · Real-time Calendar Sync',
    },
    {
      slug: 'chennai-tales',
      name: 'Chennai Tales',
      domain: 'Digital Publishing & Media',
      logo: '/marquee-logos/chennai-tales.png',
      logoWidth: 751,
      logoHeight: 337,
      collaborationNote:
        'Digital storytelling with bilingual cultural content.',
      metrics: '50K+ Monthly Readers · 100/100 Core Web Vitals',
    },
  ]

  return (
    <>
      {/* ========================================================
          1. COLLABORATION MODELS (CLEAN WHITE SECTION)
          ======================================================== */}
      <section
        id="collaboration"
        className="collab-models-section collab-poster-section"
        aria-label="Our Collaborations"
      >
        {/* Subtle organic corner ribbons & soft white ambient tint (no poster box) */}
        <svg
          className="collab-corner-wave collab-corner-wave-tl"
          viewBox="0 0 360 220"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="collabWaveTL1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="collabWaveTL2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#65a30d" stopOpacity="0.18" />
              <stop offset="65%" stopColor="#a3e635" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0 H240 C175 65, 95 105, 0 185 Z" fill="url(#collabWaveTL1)" />
          <path d="M0 0 H155 C120 75, 58 130, 0 165 Z" fill="url(#collabWaveTL2)" />
        </svg>

        <svg
          className="collab-corner-wave collab-corner-wave-br"
          viewBox="0 0 380 230"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="collabWaveBR1" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="collabWaveBR2" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#65a30d" stopOpacity="0.2" />
              <stop offset="65%" stopColor="#84cc16" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M380 230 H120 C195 160, 285 115, 380 35 Z" fill="url(#collabWaveBR1)" />
          <path d="M380 230 H215 C255 150, 318 95, 380 65 Z" fill="url(#collabWaveBR2)" />
        </svg>

        <div className="container collab-poster-container">
          {/* Top Header */}
          <div className="collab-poster-header">
            <div className="collab-poster-eyebrow-row">
              <span className="collab-poster-eyebrow-line collab-line-cyan" aria-hidden="true" />
              <span className="collab-poster-eyebrow-pill">
                <Handshake size={16} strokeWidth={2.2} className="collab-eyebrow-icon" />
                <span>Our Collaborations</span>
              </span>
              <span className="collab-poster-eyebrow-line collab-line-green" aria-hidden="true" />
            </div>

            <h2 className="collab-poster-title">
              Building Strong <span className="collab-title-blue">Partnerships.</span>
              <br />
              Creating Greater <span className="collab-title-green">Impact.</span>
            </h2>

            <p className="collab-poster-subtitle">
              Together, we connect ideas, technology and talent to build a smarter digital future.
            </p>
          </div>

          {/* Main Stage: Together We Grow | Leaf Ecosystem | Let's Build What's Next */}
          <div className="collab-poster-stage">
            {/* Left Side Copy */}
            <div className="collab-side-copy collab-side-left">
              <h3 className="collab-side-heading">
                Together
                <br />
                We <span className="collab-word-grow">Grow</span>
              </h3>
              <span className="collab-side-rule collab-rule-left" aria-hidden="true" />
              <p className="collab-side-desc">
                Partner with THENAM to unlock new opportunities and drive innovation.
              </p>
            </div>

            {/* Center 6-Petal Rosette & Orbital Connections */}
            <div className="collab-leaf-constellation">
              {/* Desktop & Tablet Circular 6-Petal Rosette */}
              <div className="collab-rosette-stage">
                <svg
                  className="collab-rosette-svg"
                  viewBox="0 0 700 410"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    {/* Orbital ring & elliptical base halo gradients */}
                    <linearGradient id="orbitalRingGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="50%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#84cc16" />
                    </linearGradient>

                    <linearGradient id="baseEllipseGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.06" />
                      <stop offset="25%" stopColor="#0ea5e9" stopOpacity="0.34" />
                      <stop offset="50%" stopColor="#10b981" stopOpacity="0.36" />
                      <stop offset="75%" stopColor="#84cc16" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#a3e635" stopOpacity="0.06" />
                    </linearGradient>

                    {/* Glossy liquid-glass specular & inner facet highlights */}
                    <linearGradient id="petalSpecularGloss" x1="-88" y1="-52" x2="60" y2="10" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                      <stop offset="55%" stopColor="#ffffff" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="petalSpecularGlossRight" x1="88" y1="-52" x2="-60" y2="10" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                      <stop offset="55%" stopColor="#ffffff" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="petalInnerFacet" x1="-70" y1="-44" x2="70" y2="44" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                      <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#042f2e" stopOpacity="0.08" />
                    </linearGradient>

                    {/* 6 Vibrant Rich Cyan-Blue (Left) & Emerald-Lime (Right) Petal Surfaces */}
                    <linearGradient id="petalGradEdu" x1="-94" y1="-48" x2="94" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#00b4ff" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#0284c7" stopOpacity="0.93" />
                      <stop offset="100%" stopColor="#075985" stopOpacity="0.96" />
                    </linearGradient>
                    <linearGradient id="petalGradBiz" x1="-94" y1="-48" x2="94" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.95" />
                      <stop offset="52%" stopColor="#0369a1" stopOpacity="0.94" />
                      <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.97" />
                    </linearGradient>
                    <linearGradient id="petalGradStartup" x1="-94" y1="-48" x2="94" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.94" />
                      <stop offset="50%" stopColor="#0284c7" stopOpacity="0.93" />
                      <stop offset="100%" stopColor="#0369a1" stopOpacity="0.96" />
                    </linearGradient>
                    <linearGradient id="petalGradTech" x1="94" y1="-48" x2="-94" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#a3e635" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#16a34a" stopOpacity="0.93" />
                      <stop offset="100%" stopColor="#065f46" stopOpacity="0.96" />
                    </linearGradient>
                    <linearGradient id="petalGradMedia" x1="94" y1="-48" x2="-94" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#84cc16" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#15803d" stopOpacity="0.94" />
                      <stop offset="100%" stopColor="#064e3b" stopOpacity="0.97" />
                    </linearGradient>
                    <linearGradient id="petalGradEvent" x1="94" y1="-48" x2="-94" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#bef264" stopOpacity="0.94" />
                      <stop offset="52%" stopColor="#22c55e" stopOpacity="0.93" />
                      <stop offset="100%" stopColor="#047857" stopOpacity="0.96" />
                    </linearGradient>

                    {/* Luminous Cyan & Lime-Emerald Outlines */}
                    <linearGradient id="petalRimLeft" x1="-100" y1="-45" x2="94" y2="45" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#7ef3ff" />
                      <stop offset="55%" stopColor="#00c9ff" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    <linearGradient id="petalRimRight" x1="100" y1="-45" x2="-94" y2="45" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#d9f99d" />
                      <stop offset="55%" stopColor="#84cc16" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>

                    <filter id="petalGlassShadow" x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0b2545" floodOpacity="0.18" />
                    </filter>
                    <filter id="petalActiveShadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#0284c7" floodOpacity="0.32" />
                    </filter>
                    <filter id="orbitalNodeGlow" x="-120%" y="-120%" width="340%" height="340%">
                      <feGaussianBlur stdDeviation="2.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Soft Elliptical Orbital Halo Rings Beneath the Ecosystem */}
                  <ellipse
                    cx="350"
                    cy="340"
                    rx="250"
                    ry="34"
                    fill="url(#baseEllipseGrad)"
                    fillOpacity="0.22"
                    stroke="url(#baseEllipseGrad)"
                    strokeWidth="1.4"
                  />
                  <ellipse
                    cx="350"
                    cy="340"
                    rx="185"
                    ry="22"
                    fill="none"
                    stroke="url(#baseEllipseGrad)"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                  />

                  {/* Six Slim, Elongated, Pointed Botanical Leaf Petals */}
                  {COLLAB_CATEGORIES.map((cat) => {
                    const isActive = hoveredId === cat.id
                    const isDimmed = hoveredId !== null && !isActive
                    const isRight = cat.side === 'right'

                    const bodyPath = isRight
                      ? 'M 92 -14 C 54 -40, -14 -44, -68 -18 C -86 -8, -86 14, -68 24 C -16 48, 42 32, 92 -14 Z'
                      : 'M -92 -14 C -54 -40, 14 -44, 68 -18 C 86 -8, 86 14, 68 24 C 16 48, -42 32, -92 -14 Z'

                    const facetPath = isRight
                      ? 'M 76 -11 C 44 -32, -12 -36, -56 -14 C -70 -6, -70 10, -56 18 C -14 38, 36 25, 76 -11 Z'
                      : 'M -76 -11 C -44 -32, 12 -36, 56 -14 C 70 -6, 70 10, 56 18 C 14 38, -36 25, -76 -11 Z'

                    const glossPath = isRight
                      ? 'M 80 -12 C 46 -34, -10 -36, -56 -16 C -16 -26, 38 -24, 80 -12 Z'
                      : 'M -80 -12 C -46 -34, 10 -36, 56 -16 C 16 -26, -38 -24, -80 -12 Z'

                    return (
                      <g
                        key={cat.id}
                        transform={`translate(${cat.cx}, ${cat.cy}) rotate(${cat.rot})`}
                        className={`collab-svg-petal-group ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                      >
                        <g
                          filter={isActive ? 'url(#petalActiveShadow)' : 'url(#petalGlassShadow)'}
                          className="collab-svg-petal-shape"
                        >
                          {/* Primary white/translucent asymmetrical pointed leaf petal */}
                          <path
                            d={bodyPath}
                            fill={`url(#${cat.gradId})`}
                            stroke={isRight ? 'url(#petalRimRight)' : 'url(#petalRimLeft)'}
                            strokeOpacity={isActive ? 1 : 0.9}
                            strokeWidth={isActive ? 2.8 : 2.2}
                          />

                          {/* Secondary layered frosted glass facet */}
                          <path
                            d={facetPath}
                            fill="url(#petalInnerFacet)"
                            stroke="#ffffff"
                            strokeOpacity={isActive ? 0.75 : 0.55}
                            strokeWidth="1"
                          />

                          {/* Top glossy liquid-glass highlight arc */}
                          <path
                            d={glossPath}
                            fill={isRight ? 'url(#petalSpecularGlossRight)' : 'url(#petalSpecularGloss)'}
                          />
                        </g>
                      </g>
                    )
                  })}
                </svg>

                {/* Upright Interactive Category Labels & Icons Centered Inside Each Petal */}
                {COLLAB_CATEGORIES.map((cat) => {
                  const Icon = cat.icon
                  const isActive = hoveredId === cat.id
                  const isDimmed = hoveredId !== null && !isActive
                  return (
                    <Link
                      key={cat.id}
                      href="/contact?topic=collaboration"
                      onMouseEnter={() => setHoveredId(cat.id)}
                      onMouseLeave={() => setHoveredId((prev) => (prev === cat.id ? null : prev))}
                      onFocus={() => setHoveredId(cat.id)}
                      onBlur={() => setHoveredId((prev) => (prev === cat.id ? null : prev))}
                      style={{ left: cat.posX, top: cat.posY }}
                      className={`collab-petal-overlay ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                    >
                      <span className="collab-petal-badge">
                        <Icon size={19} strokeWidth={2} />
                      </span>
                      <span className="collab-petal-label">{cat.title}</span>
                    </Link>
                  )
                })}

                {/* Exact Original Central THENAM Blue-and-Green Leaf (Untouched) */}
                <div className="collab-central-leaf-wrap collab-rosette-hub">
                  <div className="collab-central-leaf-aura" aria-hidden="true" />
                  <img
                    src="/images/collab-central-leaf.png"
                    alt="THENAM Central Technology and Growth Leaf"
                    width={162}
                    height={135}
                    className="collab-central-leaf-img"
                  />
                </div>
              </div>

              {/* Compact Mobile Fallback (<= 580px) */}
              <div className="collab-rosette-mobile">
                <div className="collab-central-leaf-wrap">
                  <div className="collab-central-leaf-aura" aria-hidden="true" />
                  <img
                    src="/images/collab-central-leaf.png"
                    alt="THENAM Central Technology and Growth Leaf"
                    width={162}
                    height={135}
                    className="collab-central-leaf-img"
                  />
                </div>

                <div className="collab-rosette-mobile-grid">
                  {COLLAB_CATEGORIES.map((cat) => {
                    const Icon = cat.icon
                    return (
                      <Link
                        key={cat.id}
                        href="/contact?topic=collaboration"
                        className={`collab-mobile-petal ${cat.mobileClass}`}
                      >
                        <span className="collab-petal-badge">
                          <Icon size={19} strokeWidth={2} />
                        </span>
                        <span className="collab-petal-label">{cat.title}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right Side Copy */}
            <div className="collab-side-copy collab-side-right">
              <h3 className="collab-side-heading">
                Let&apos;s Build
                <br />
                What&apos;s <span className="collab-word-next">Next</span>
              </h3>
              <span className="collab-side-rule collab-rule-right" aria-hidden="true" />
              <p className="collab-side-desc">
                Be a part of our journey towards a more connected and innovative tomorrow.
              </p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="collab-poster-cta-wrap">
            <span className="collab-cta-wing collab-cta-wing-left" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setIsPartnerModalOpen(true)}
              className="collab-become-partner-btn"
            >
              <span>Become Our Partner</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </button>
            <span className="collab-cta-wing collab-cta-wing-right" aria-hidden="true" />
          </div>
        </div>
      </section>

      <PartnershipModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
      />

      {/* ========================================================
          1B. OUR COLLABORATORS (CLEAN WHITE PARTNER LOGO SECTION)
          ======================================================== */}
      <section
        className="collab-partners-section"
        aria-label="Our Collaborators"
      >
        <div className="container">
          <div className="collab-partners-header">
            <span className="collab-partners-eyebrow">TRUSTED COLLABORATORS</span>
            <h2 className="collab-partners-title">
              Partners Collaborating With{' '}
              <span className="collab-partners-title-accent">THENAM.</span>
            </h2>
            <p className="collab-partners-subtitle">
              Building lasting digital and operational value alongside our valued industry collaborators.
            </p>
          </div>

          <div className="collab-partners-grid">
            {collaborators.map((partner) => (
              <div key={partner.id} className="collab-partner-card">
                <div
                  className={`collab-partner-logo-stage${partner.darkBackdrop ? ' is-dark-logo' : ''}`}
                >
                  <img
                    src={partner.logo}
                    alt={partner.alt}
                    width={partner.width}
                    height={partner.height}
                    className="collab-partner-logo-img"
                  />
                </div>
                <div style={{ width: '100%' }}>
                  <div className="collab-partner-divider" aria-hidden="true" />
                  <h3 className="collab-partner-name">{partner.name}</h3>
                  <span className="collab-partner-sector">{partner.sector}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="collab-partners-cta-wrap">
            <Link href="/contact?topic=collaboration" className="collab-become-partner-btn">
              <span>Become a Collaborator</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. FEATURED CLIENT COLLABORATIONS (BLACK / DARK NAVY SECTION)
          ======================================================== */}
      <section
        className="collab-case-studies-section"
        aria-label="Client Case Studies and Collaborative Impact"
        style={{
          backgroundColor: '#030e1c',
          color: '#ffffff',
          padding: '95px 0 105px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient background glows */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-100px',
            left: '10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 201, 242, 0.08) 0%, rgba(0, 0, 0, 0) 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-120px',
            right: '8%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(158, 229, 53, 0.06) 0%, rgba(0, 0, 0, 0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(6, 17, 34, 0.9) 0%, rgba(4, 11, 22, 0.95) 100%)',
              border: '1px solid rgba(24, 48, 82, 0.85)',
              borderRadius: '22px',
              padding: '42px 36px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px' }}>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: '800',
                  color: '#9ee535',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                PROVEN COLLABORATIVE IMPACT
              </span>
              <h3
                style={{
                  fontSize: 'clamp(24px, 3vw, 32px)',
                  fontWeight: '800',
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  margin: '0 0 10px',
                }}
              >
                Real brands built through <span className="accent-cyan">close co-engineering.</span>
              </h3>
              <p style={{ fontSize: '13.5px', color: '#94a3b8', margin: 0, lineHeight: '1.6' }}>
                Explore how our collaborative delivery model produced measurable business milestones for these growing businesses:
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                gap: '20px',
              }}
            >
              {clientCollaborations.map((collab) => (
                <div
                  key={collab.slug}
                  style={{
                    background: '#08162a',
                    border: '1px solid #1e3a62',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#0ea5e9'
                    e.currentTarget.style.background = '#0c1f3a'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#1e3a62'
                    e.currentTarget.style.background = '#08162a'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div>
                    {/* Logo Container */}
                    <div
                      style={{
                        height: '62px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(3, 9, 18, 0.65)',
                        borderRadius: '10px',
                        padding: '10px 16px',
                        marginBottom: '16px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      <img
                        src={collab.logo}
                        alt={`${collab.name} logo`}
                        width={collab.logoWidth}
                        height={collab.logoHeight}
                        style={{
                          maxHeight: '44px',
                          maxWidth: '100%',
                          width: 'auto',
                          height: 'auto',
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
                        }}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#ffffff' }}>{collab.name}</h4>
                      <span style={{ fontSize: '10px', color: '#38bdf8', fontWeight: '700', background: 'rgba(56, 189, 248, 0.1)', padding: '2px 7px', borderRadius: '4px' }}>
                        {collab.domain}
                      </span>
                    </div>

                    <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.6', margin: '0 0 14px' }}>
                      {collab.collaborationNote}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={`/projects/${collab.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12px',
                        fontWeight: '700',
                        color: '#00c9f2',
                        textDecoration: 'none',
                        transition: 'gap 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.gap = '9px')}
                      onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
                    >
                      <span>View Project Case Study</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
