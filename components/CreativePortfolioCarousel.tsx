'use client'

import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PortfolioCard {
  id: number
  title: string
  image: string
  alt: string
  width: number
  height: number
}

const CARDS: PortfolioCard[] = [
  {
    id: 1,
    title: 'Founding Lead & Architect',
    image: '/about-portfolio/team-curly-jacket.jpg',
    alt: 'Thenam Founding Lead & Architect',
    width: 338,
    height: 343,
  },
  {
    id: 2,
    title: 'Co-Founder & Technology Lead',
    image: '/about-portfolio/team-glasses-chair.jpg',
    alt: 'Thenam Co-Founder & Technology Lead',
    width: 260,
    height: 263,
  },
  {
    id: 3,
    title: 'Visual Identity & Tech',
    image: '/about-portfolio/card-1.webp',
    alt: 'Creative Portrait in Dark Hoodie',
    width: 1024,
    height: 1024,
  },
  {
    id: 4,
    title: 'Digital Experience Lead',
    image: '/about-portfolio/card-3.webp',
    alt: 'Anime Neon Spotlight Avatar',
    width: 1024,
    height: 1024,
  },
  {
    id: 5,
    title: '3D Character & Motion',
    image: '/about-portfolio/card-2.webp',
    alt: '3D Stylized Character Avatar',
    width: 1024,
    height: 1024,
  },
  {
    id: 6,
    title: 'Lifestyle & Production',
    image: '/about-portfolio/card-4.webp',
    alt: 'Beach Lifestyle Portrait in Sunglasses',
    width: 1024,
    height: 1024,
  },
  {
    id: 7,
    title: 'Mythic Red Dragon',
    image: '/about-portfolio/card-5.webp',
    alt: 'Glowing Red Dragon Creative Artwork',
    width: 1024,
    height: 1024,
  },
  {
    id: 8,
    title: 'Creative Strategy & Design',
    image: '/about-portfolio/card-6.webp',
    alt: 'Portrait in White Knit Sweater',
    width: 1024,
    height: 1024,
  },
  {
    id: 9,
    title: 'Executive & Digital Direction',
    image: '/about-portfolio/card-7.webp',
    alt: 'Executive Character in Hijab and Suit',
    width: 1024,
    height: 1024,
  },
]

export default function CreativePortfolioCarousel({
  variant = 'section',
  autoPlay = true,
  showHeading = true,
  showTeamHeading = false,
}: {
  variant?: 'section' | 'hero-bg'
  autoPlay?: boolean
  showHeading?: boolean
  showTeamHeading?: boolean
}) {
  const [activeIndex, setActiveIndex] = useState(2) // start with center card (index 2)
  const [isHovered, setIsHovered] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // Auto-play moving effect: moves to the next card every 2.8 seconds
  useEffect(() => {
    if (!autoPlay) return

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CARDS.length)
    }, 2500)
    timerRef.current = id

    return () => {
      clearInterval(id)
      timerRef.current = null
    }
  }, [autoPlay])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CARDS.length)
  }

  // Calculate 3D coverflow styling for each card
  const getCardStyle = (index: number) => {
    const total = CARDS.length
    // Relative position distance wrapped around (-3 to +3)
    let offset = (index - activeIndex) % total
    if (offset > Math.floor(total / 2)) offset -= total
    if (offset < -Math.floor(total / 2)) offset += total

    // Base card dimensions
    const isHero = variant === 'hero-bg'
    const baseW = isHero ? 220 : 280
    const baseH = isHero ? 240 : 310

    if (offset === 0) {
      // Active Spotlight Center Card
      return {
        transform: 'translate3d(0, 0, 90px) scale(1.08)',
        zIndex: 10,
        opacity: 1,
        pointerEvents: 'auto' as const,
        borderColor: '#38bdf8',
        boxShadow: '0 18px 44px rgba(0, 0, 0, 0.68)',
        width: `${baseW}px`,
        height: `${baseH}px`,
      }
    } else if (offset === 1) {
      // Mid-Right
      return {
        transform: `translate3d(${isHero ? 160 : 210}px, 0, -25px) rotateY(-22deg) scale(0.88)`,
        zIndex: 5,
        opacity: 0.94,
        pointerEvents: 'auto' as const,
        borderColor: 'rgba(255, 255, 255, 0.16)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.55)',
        width: `${baseW}px`,
        height: `${baseH}px`,
      }
    } else if (offset === 2) {
      // Far-Right
      return {
        transform: `translate3d(${isHero ? 290 : 380}px, 0, -85px) rotateY(-34deg) scale(0.76)`,
        zIndex: 2,
        opacity: 0.8,
        pointerEvents: 'auto' as const,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.45)',
        width: `${baseW}px`,
        height: `${baseH}px`,
      }
    } else if (offset === -1) {
      // Mid-Left
      return {
        transform: `translate3d(${isHero ? -160 : -210}px, 0, -25px) rotateY(22deg) scale(0.88)`,
        zIndex: 5,
        opacity: 0.94,
        pointerEvents: 'auto' as const,
        borderColor: 'rgba(255, 255, 255, 0.16)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.55)',
        width: `${baseW}px`,
        height: `${baseH}px`,
      }
    } else if (offset === -2) {
      // Far-Left
      return {
        transform: `translate3d(${isHero ? -290 : -380}px, 0, -85px) rotateY(34deg) scale(0.76)`,
        zIndex: 2,
        opacity: 0.8,
        pointerEvents: 'auto' as const,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.45)',
        width: `${baseW}px`,
        height: `${baseH}px`,
      }
    } else {
      // Backstage cards (offset > 2 or < -2) - gracefully hidden in 3D depth
      const dir = offset > 0 ? 1 : -1
      return {
        transform: `translate3d(${dir * (isHero ? 360 : 470)}px, 0, -140px) scale(0.6)`,
        zIndex: 1,
        opacity: 0,
        pointerEvents: 'none' as const,
        borderColor: 'transparent',
        boxShadow: 'none',
        width: `${baseW}px`,
        height: `${baseH}px`,
      }
    }
  }

  // If used purely as an ambient background layer in hero
  if (variant === 'hero-bg') {
    return (
      <div
        className="about-hero-bg-carousel-layer"
        style={{
          position: 'absolute',
          top: '50%',
          right: '-5%',
          transform: 'translateY(-50%)',
          width: '780px',
          height: '420px',
          perspective: '1200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 1,
          opacity: 0.96,
        }}
        aria-hidden="true"
      >
        {/* Subtle radial backdrop behind cards */}
        <div
          style={{
            position: 'absolute',
            width: '420px',
            height: '320px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(0, 201, 242, 0.14) 0%, rgba(14, 165, 233, 0.08) 50%, transparent 75%)',
            pointerEvents: 'none',
          }}
        />

        {/* 3D Cards container */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transformStyle: 'preserve-3d',
          }}
        >
          {CARDS.map((card, idx) => {
            const style = getCardStyle(idx)
            return (
              <div
                key={card.id}
                style={{
                  position: 'absolute',
                  borderRadius: '20px',
                  background: '#040914',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
                  border: `2px solid ${style.borderColor}`,
                  ...style,
                }}
              >
                <img
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  width={card.width}
                  height={card.height}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // Full Spotlight Section as seen in reference image
  return (
    <section
      className="creative-portfolio-showcase-section"
      aria-label="Creative Portfolio Spotlight"
      style={{
        background: '#000000',
        backgroundColor: '#02050c',
        color: '#ffffff',
        padding: '95px 0 100px',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid #111a2c',
        borderBottom: '1px solid #111a2c',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient Cyber Lighting in corners */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-60px',
          left: '8%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 201, 242, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-60px',
          right: '8%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(132, 204, 22, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {showTeamHeading && (
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 36px' }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: '11px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.16em',
                color: '#00c9f2',
                marginBottom: '10px',
              }}
            >
              MEET THE PEOPLE BEHIND THENAM
            </span>
            <h2
              style={{
                fontSize: 'clamp(32px, 4.2vw, 48px)',
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                margin: '0 0 12px',
              }}
            >
              Meet Our Team
            </h2>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.65,
                color: '#94a3b8',
                margin: 0,
              }}
            >
              The creative minds and passionate people driving innovation at Thenam Software Solutions.
            </p>
          </div>
        )}
        {/* ========================================================
            3D COVERFLOW CAROUSEL WITH ARROWS
            ======================================================== */}
        <div
          style={{
            position: 'relative',
            maxWidth: '1080px',
            margin: '0 auto 40px',
            height: '350px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1300px',
          }}
        >
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous portfolio card"
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#0b162b',
              border: '1px solid rgba(255, 255, 255, 0.24)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 30,
              transition: 'all 0.22s ease',
              boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00c9f2'
              e.currentTarget.style.background = '#0f2544'
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.24)'
              e.currentTarget.style.background = '#0b162b'
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)'
            }}
          >
            <ChevronLeft size={22} />
          </button>

          {/* Cards 3D Stage */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transformStyle: 'preserve-3d',
            }}
          >
            {CARDS.map((card, idx) => {
              const style = getCardStyle(idx)
              const isActive = idx === activeIndex

              return (
                <div
                  key={card.id}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${card.title}`}
                  style={{
                    position: 'absolute',
                    borderRadius: '20px',
                    background: '#040914',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
                    border: `2px solid ${style.borderColor}`,
                    ...style,
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveIndex(idx)
                    }
                  }}
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    width={card.width}
                    height={card.height}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.4s ease',
                    }}
                  />
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '18px',
                        pointerEvents: 'none',
                        boxShadow: 'inset 0 0 20px rgba(0, 201, 242, 0.35)',
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next portfolio card"
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#0b162b',
              border: '1px solid rgba(255, 255, 255, 0.24)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 30,
              transition: 'all 0.22s ease',
              boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00c9f2'
              e.currentTarget.style.background = '#0f2544'
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.24)'
              e.currentTarget.style.background = '#0b162b'
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)'
            }}
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* ========================================================
            INDICATOR DOTS
            ======================================================== */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '32px',
          }}
        >
          {CARDS.map((_, i) => {
            const isDotActive = i === activeIndex
            return (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: isDotActive ? '20px' : '7px',
                  height: '7px',
                  borderRadius: '999px',
                  background: isDotActive ? '#ffffff' : 'rgba(255, 255, 255, 0.22)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                  boxShadow: isDotActive ? '0 0 10px rgba(255, 255, 255, 0.8)' : 'none',
                }}
              />
            )
          })}
        </div>

        {/* ========================================================
            BADGE, TITLE & SUBTITLE (MATCHING EXACT REFERENCE IMAGE)
            ======================================================== */}
        {showHeading && (
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
          {/* Outlined PORTFOLIO Badge */}
          <div
            style={{
              display: 'inline-block',
              padding: '6px 20px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.65)',
              background: 'rgba(56, 189, 248, 0.06)',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: '800',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              marginBottom: '18px',
              boxShadow: '0 0 15px rgba(56, 189, 248, 0.2)',
            }}
          >
            PORTFOLIO
          </div>

          {/* Heading */}
          <h2
            style={{
              fontSize: 'clamp(32px, 4.2vw, 48px)',
              fontWeight: '800',
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: '1.15',
              margin: '0 0 14px',
            }}
          >
            Our Creative Portfolio
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '15px',
              lineHeight: '1.65',
              color: '#94a3b8',
              margin: 0,
            }}
          >
            A showcase of the ideas, designs and digital experiences we&apos;ve created.
          </p>
        </div>
        )}
      </div>
    </section>
  )
}
