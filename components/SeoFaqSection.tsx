import Link from 'next/link'
import { HelpCircle, ArrowRight } from 'lucide-react'

export interface SeoFaqItem {
  question: string
  answer: string
  linkHref?: string
  linkLabel?: string
}

interface SeoFaqSectionProps {
  eyebrow?: string
  heading?: string
  headingHighlight?: string
  description?: string
  faqs: SeoFaqItem[]
  background?: 'white' | 'pale'
  id?: string
}

export default function SeoFaqSection({
  eyebrow = 'FREQUENTLY ASKED QUESTIONS',
  heading = 'Common',
  headingHighlight = 'Questions',
  description,
  faqs,
  background = 'pale',
  id = 'faq',
}: SeoFaqSectionProps) {
  return (
    <section
      id={id}
      className={background === 'white' ? 'inner-white-section' : 'inner-pale-section'}
      aria-label={headingHighlight}
      style={{ padding: '72px 0' }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: '36px',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <span className="section-eyebrow">
              <HelpCircle size={12} style={{ display: 'inline', marginRight: '6px' }} />
              {eyebrow}
            </span>
            <h2 className="section-title-large" style={{ margin: '6px 0 0' }}>
              {heading}{' '}
              <span className="accent-cyan-dark">{headingHighlight}</span>
            </h2>
          </div>
          {description ? (
            <p
              className="section-desc-light"
              style={{ maxWidth: '420px', margin: 0 }}
            >
              {description}
            </p>
          ) : null}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
          }}
        >
          {faqs.map((faq) => (
            <article
              key={faq.question}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '17px',
                    fontWeight: 700,
                    color: '#0f172a',
                    lineHeight: 1.4,
                    margin: '0 0 10px',
                  }}
                >
                  {faq.question}
                </h3>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.68,
                    color: '#475569',
                    margin: 0,
                  }}
                >
                  {faq.answer}
                </p>
              </div>
              {faq.linkHref && faq.linkLabel ? (
                <div>
                  <Link
                    href={faq.linkHref}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      color: '#0284c7',
                      textDecoration: 'none',
                    }}
                  >
                    <span>{faq.linkLabel}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
