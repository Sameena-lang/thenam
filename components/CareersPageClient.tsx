'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaBanner from '@/components/CtaBanner'
import DynamicContentBlock from '@/components/DynamicContentBlock'
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Send,
  AlertCircle,
} from 'lucide-react'

type ApplicationType = 'internship' | 'employee'

const INTERNSHIP_DOMAINS = [
  'Web & Full-Stack Development',
  'Frontend Development (React / Next.js)',
  'Backend & API Engineering',
  'AI Agent & Automation Development',
  'Mobile App Development',
  'UI/UX & Product Design',
]

export default function CareersPage() {
  const [activeForm, setActiveForm] = useState<ApplicationType>('internship')
  const [submitting, setSubmitting] = useState(false)
  const [submittedType, setSubmittedType] = useState<ApplicationType | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSelectApplication = (type: ApplicationType) => {
    setActiveForm(type)
    setSubmittedType(null)
    setErrorMessage(null)
    const formEl = document.getElementById('application-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleApply = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMessage(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    const isInternship = activeForm === 'internship'
    const roleValue = isInternship
      ? `Internship - ${String(formData.get('internshipDomain') || '').trim()}`
      : String(formData.get('position') || '').trim()

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.get('fullName'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          role: roleValue,
          experienceLevel: isInternship ? 'Internship' : 'Employee',
          portfolioLink: formData.get('portfolio'),
          message: formData.get('message'),
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application. Please try again.')
      }

      setSubmittedType(activeForm)
      form.reset()
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to submit your application right now.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    padding: '11px 14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    fontSize: '13.5px',
    color: '#0f172a',
    width: '100%',
  }

  const labelStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '12.5px',
    fontWeight: 700,
    color: '#334155',
  }

  return (
    <>
      <Header />

      <main>
        {/* ========================================================
            CAREERS HERO SECTION
            ======================================================== */}
        <section className="inner-page-hero careers-hero-with-bg" aria-label="Careers Header">
          <div className="careers-hero-bg-layer" aria-hidden="true">
            <div className="careers-hero-bg-img" />
            <div className="careers-hero-gradient-overlay" />
            <div className="careers-hero-glow" />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 5, width: '100%' }}>
            <div className="inner-hero-content">
              <span className="inner-hero-eyebrow">
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                JOIN THENAM SOFTWARE SOLUTIONS
              </span>
              <h1 className="inner-hero-title">
                Build the future with a team that <span className="accent-cyan">values</span>{' '}
                <span className="accent-lime">craftsmanship.</span>
              </h1>
              <div className="hero-btn-row" style={{ marginTop: '24px' }}>
                <a href="#application-options" className="quote-btn">
                  <span>Apply Now</span>
                  <ArrowRight size={15} />
                </a>
                <Link href="/about" className="explore-btn">
                  <span>Why Work at Thenam</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            TWO APPLICATION OPTIONS
            ======================================================== */}
        <section className="inner-pale-section" id="application-options">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '40px' }}>
              <div>
                <span className="section-eyebrow">CAREER APPLICATIONS</span>
                <h2 className="section-title-large">
                  Choose your <span className="accent-cyan-dark">application</span>{' '}
                  <span className="accent-lime-dark">track.</span>
                </h2>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '24px',
              }}
            >
              {/* Option 1: Internship Applications */}
              <div
                style={{
                  background: '#ffffff',
                  border: activeForm === 'internship' ? '2px solid #0ea5e9' : '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '32px',
                  boxShadow: '0 6px 22px rgba(15, 23, 42, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '20px',
                }}
              >
                <div>
                  <div
                    className="service-icon-wrap cyan"
                    style={{ margin: '0 0 18px', width: '48px', height: '48px', borderRadius: '12px' }}
                  >
                    <GraduationCap size={24} />
                  </div>
                  <h3 style={{ fontSize: '21px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
                    Internship Applications
                  </h3>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#475569', margin: 0 }}>
                    Apply for hands-on engineering and design internships to work on real software workflows with mentorship from the THENAM team.
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleSelectApplication('internship')}
                    className="quote-btn"
                    aria-pressed={activeForm === 'internship'}
                  >
                    <span>Apply</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              {/* Option 2: Employee Applications */}
              <div
                style={{
                  background: '#ffffff',
                  border: activeForm === 'employee' ? '2px solid #84cc16' : '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '32px',
                  boxShadow: '0 6px 22px rgba(15, 23, 42, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '20px',
                }}
              >
                <div>
                  <div
                    className="service-icon-wrap lime"
                    style={{ margin: '0 0 18px', width: '48px', height: '48px', borderRadius: '12px' }}
                  >
                    <Briefcase size={24} />
                  </div>
                  <h3 style={{ fontSize: '21px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
                    Employee Applications
                  </h3>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#475569', margin: 0 }}>
                    Submit a general employee application to share your department focus, engineering background, and portfolio with our team.
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleSelectApplication('employee')}
                    className="quote-btn"
                    aria-pressed={activeForm === 'employee'}
                  >
                    <span>Apply</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            APPLICATION FORM
            ======================================================== */}
        <section className="inner-white-section" id="application-form">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span className="section-eyebrow">
                {activeForm === 'internship' ? 'INTERNSHIP APPLICATION FORM' : 'EMPLOYEE APPLICATION FORM'}
              </span>
              <h2 className="section-title-large">
                {activeForm === 'internship' ? 'Apply for an Internship' : 'Submit Employee Application'}
              </h2>
            </div>

            {/* Track Switcher */}
            <div
              role="tablist"
              aria-label="Application form type"
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                marginBottom: '28px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeForm === 'internship'}
                onClick={() => {
                  setActiveForm('internship')
                  setSubmittedType(null)
                  setErrorMessage(null)
                }}
                style={{
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  border: activeForm === 'internship' ? '1.5px solid #0284c7' : '1px solid #cbd5e1',
                  background: activeForm === 'internship' ? '#e0f2fe' : '#ffffff',
                  color: activeForm === 'internship' ? '#0369a1' : '#475569',
                  cursor: 'pointer',
                }}
              >
                Internship Applications
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeForm === 'employee'}
                onClick={() => {
                  setActiveForm('employee')
                  setSubmittedType(null)
                  setErrorMessage(null)
                }}
                style={{
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  border: activeForm === 'employee' ? '1.5px solid #65a30d' : '1px solid #cbd5e1',
                  background: activeForm === 'employee' ? '#ecfccb' : '#ffffff',
                  color: activeForm === 'employee' ? '#3f6212' : '#475569',
                  cursor: 'pointer',
                }}
              >
                Employee Applications
              </button>
            </div>

            {submittedType ? (
              <div
                style={{
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  borderRadius: '14px',
                  padding: '36px',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={36} style={{ color: '#10b981', margin: '0 auto 12px' }} />
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#065f46', margin: '0 0 6px' }}>
                  {submittedType === 'internship'
                    ? 'Internship Application Received!'
                    : 'Employee Application Received!'}
                </h3>
                <p style={{ fontSize: '14px', color: '#047857', margin: '0 0 18px' }}>
                  Thank you for applying to THENAM Software Solutions. Our team will review your profile and get back to you.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedType(null)}
                  className="quote-btn"
                >
                  <span>Submit Another Application</span>
                </button>
              </div>
            ) : (
              <form
                key={activeForm}
                onSubmit={handleApply}
                style={{
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '20px',
                  padding: '36px',
                  boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                }}
              >
                {errorMessage && (
                  <div
                    role="alert"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      color: '#b91c1c',
                      fontSize: '13.5px',
                      fontWeight: 600,
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                    gap: '16px',
                  }}
                >
                  <label style={labelStyle}>
                    Full Name *
                    <input
                      name="fullName"
                      required
                      placeholder="Your full name"
                      style={inputStyle}
                    />
                  </label>

                  <label style={labelStyle}>
                    Email *
                    <input
                      name="email"
                      required
                      type="email"
                      placeholder="you@example.com"
                      style={inputStyle}
                    />
                  </label>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                    gap: '16px',
                  }}
                >
                  <label style={labelStyle}>
                    Mobile / WhatsApp *
                    <input
                      name="phone"
                      required
                      placeholder="Your mobile or WhatsApp number"
                      style={inputStyle}
                    />
                  </label>

                  {activeForm === 'internship' ? (
                    <label style={labelStyle}>
                      Internship Domain *
                      <select name="internshipDomain" required defaultValue="" style={inputStyle}>
                        <option value="" disabled>
                          Select internship domain
                        </option>
                        {INTERNSHIP_DOMAINS.map((domain) => (
                          <option key={domain} value={domain}>
                            {domain}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <label style={labelStyle}>
                      Position / Department *
                      <input
                        name="position"
                        required
                        placeholder="e.g. Engineering, Design, Product, Operations"
                        style={inputStyle}
                      />
                    </label>
                  )}
                </div>

                <label style={labelStyle}>
                  LinkedIn / GitHub / Portfolio *
                  <input
                    name="portfolio"
                    required
                    placeholder="https://github.com/yourhandle or LinkedIn / portfolio URL"
                    style={inputStyle}
                  />
                </label>

                <label style={labelStyle}>
                  Brief Note
                  <textarea
                    name="message"
                    rows={3}
                    placeholder={
                      activeForm === 'internship'
                        ? 'Share your learning goals, college/project background, and skills...'
                        : 'Share a brief overview of your experience, skills, and work...'
                    }
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="quote-btn"
                  style={{ justifyContent: 'center', padding: '14px', fontSize: '14px' }}
                >
                  <span>
                    {submitting
                      ? 'Submitting...'
                      : activeForm === 'internship'
                      ? 'Submit Internship Application'
                      : 'Submit Employee Application'}
                  </span>
                  <Send size={15} />
                </button>
              </form>
            )}

            <DynamicContentBlock
              page="careers"
              eyebrow="LIFE AT THENAM"
              heading="Engineering Culture &"
              headingHighlight="Spotlights"
              description="Learn more about our team perks, hackathons, and growth opportunities."
            />
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </>
  )
}
