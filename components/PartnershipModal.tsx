'use client'

import { useState, useEffect } from 'react'
import { X, CheckCircle2, Send } from 'lucide-react'

interface PartnershipModalProps {
  isOpen: boolean
  onClose: () => void
}

const PARTNERSHIP_CATEGORIES = [
  'Business Partner',
  'Technology Partner',
  'Educational Institution',
  'Startup Ecosystem',
  'Media Partner',
  'Event Organizer',
  'Other',
]

export default function PartnershipModal({ isOpen, onClose }: PartnershipModalProps) {
  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [website, setWebsite] = useState('')
  const [category, setCategory] = useState('')
  const [portfolio, setPortfolio] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleClose = () => {
    setSubmitted(false)
    setError(null)
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const cleanName = fullName.trim()
    const cleanCompany = company.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanPhone = phone.trim()
    const cleanNote = note.trim()

    if (cleanName.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (cleanCompany.length < 2) {
      setError('Please enter your company or organization name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid mobile or WhatsApp number.')
      return
    }
    if (!category) {
      setError('Please select a partnership category.')
      return
    }
    if (cleanNote.length < 10) {
      setError('Please provide a brief note explaining the proposed collaboration.')
      return
    }

    setSubmitting(true)
    try {
      const composedMessage = [
        `Partnership Category: ${category}`,
        website.trim() ? `Website URL: ${website.trim()}` : null,
        portfolio.trim() ? `LinkedIn / Portfolio URL: ${portfolio.trim()}` : null,
        `Brief Note: ${cleanNote}`,
      ]
        .filter(Boolean)
        .join('\n')

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: cleanName,
          company: cleanCompany,
          email: cleanEmail,
          phone: cleanPhone,
          serviceId: 'partnership',
          serviceName: `Partnership: ${category}`,
          message: composedMessage,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Failed to submit partnership application. Please try again.')
        return
      }

      setSubmitted(true)
      setFullName('')
      setCompany('')
      setEmail('')
      setPhone('')
      setWebsite('')
      setCategory('')
      setPortfolio('')
      setNote('')
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    color: '#0f172a',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '6px',
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Become Our Partner"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: '#ffffff',
        overflowY: 'auto',
        padding: '48px 20px 64px',
        color: '#0f172a',
      }}
    >
      <button
        type="button"
        aria-label="Close partnership form"
        onClick={handleClose}
        style={{
          position: 'fixed',
          top: '20px',
          right: '24px',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          border: '1px solid #e2e8f0',
          background: '#f8fafc',
          color: '#475569',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          zIndex: 1001,
        }}
      >
        <X size={20} />
      </button>

      <div
        style={{
          width: '100%',
          maxWidth: '820px',
          margin: '0 auto',
        }}
      >

        <div style={{ textAlign: 'center', marginBottom: '24px', paddingRight: '28px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
            Become Our Partner
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0 }}>
            Let&apos;s build meaningful partnerships and create greater impact together.
          </p>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '24px 12px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 16px',
                color: '#059669',
              }}
            >
              <CheckCircle2 size={28} />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
              Partnership Application Submitted
            </h3>
            <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 22px', lineHeight: 1.6 }}>
              Thank you for reaching out to THENAM Software Solutions. Our partnerships team will review your proposal and get back to you shortly.
            </p>
            <button
              type="button"
              onClick={handleClose}
              style={{
                background: 'linear-gradient(90deg, #00C9F2 0%, #00DFA5 50%, #A3E635 100%)',
                color: '#03101E',
                fontWeight: 800,
                fontSize: '14px',
                padding: '12px 28px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '16px',
                marginBottom: '16px',
              }}
            >
              <div>
                <label style={labelStyle}>Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Company / Organization Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your company or organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Mobile / WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="Your mobile or WhatsApp number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Website URL</label>
                <input
                  type="url"
                  placeholder="https://yourcompany.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Partnership Category *</label>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  <option value="">Select partnership category</option>
                  {PARTNERSHIP_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>LinkedIn / Portfolio URL</label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/yourprofile or portfolio URL"
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: '18px' }}>
              <label style={labelStyle}>Brief Note *</label>
              <textarea
                required
                rows={4}
                placeholder="Tell us about your proposed collaboration, goals, and how we can work together..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
              />
            </div>

            {error && (
              <div
                style={{
                  marginBottom: '16px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              style={{
                width: '100%',
                padding: '14px 24px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(90deg, #00C9F2 0%, #00DFA5 50%, #A3E635 100%)',
                color: '#03101E',
                fontWeight: 800,
                fontSize: '15px',
                cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.75 : 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 6px 20px rgba(0, 201, 242, 0.25)',
              }}
            >
              <span>{submitting ? 'Submitting...' : 'Submit Partnership Application'}</span>
              <Send size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
