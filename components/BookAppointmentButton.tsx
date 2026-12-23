'use client'

import { useState, useEffect, useCallback } from 'react'
import { Calendar, Clock, ChevronLeft, ChevronRight, X, CheckCircle2, ArrowRight } from 'lucide-react'

interface BookAppointmentButtonProps {
  productId: string
  productName: string
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function BookAppointmentButton({ productId, productName }: BookAppointmentButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [availability, setAvailability] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState<{ date: string; timeSlot: string; name: string } | null>(null)

  const monthKey = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`

  const fetchAvailability = useCallback(async (month: string) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/appointments/availability?month=${month}`)
      if (!res.ok) throw new Error('Failed to load availability')
      const data = await res.json()
      setAvailability(data.availability || {})
    } catch {
      setError('Unable to load available dates right now.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      fetchAvailability(monthKey)
    }
  }, [isOpen, monthKey, fetchAvailability])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const handleOpen = () => {
    setConfirmed(null)
    setSelectedDate(null)
    setSelectedSlot(null)
    setError(null)
    setIsOpen(true)
  }

  const handlePrevMonth = () => {
    setSelectedDate(null)
    setSelectedSlot(null)
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setSelectedDate(null)
    setSelectedSlot(null)
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate || !selectedSlot) {
      setError('Please select an available date and time slot.')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          date: selectedDate,
          timeSlot: selectedSlot,
          name,
          email,
          phone,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Could not confirm appointment.')
        await fetchAvailability(monthKey)
        return
      }
      setConfirmed({ date: selectedDate, timeSlot: selectedSlot, name: name.trim() })
      setName('')
      setEmail('')
      setPhone('')
      await fetchAvailability(monthKey)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const year = currentMonth.getFullYear()
  const monthIndex = currentMonth.getMonth()
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const todayStr = new Date().toISOString().slice(0, 10)
  const monthLabel = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const availableSlotsForSelected = selectedDate ? availability[selectedDate] || [] : []

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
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
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 14px rgba(0, 201, 242, 0.35)',
          transition: 'transform 0.2s ease',
        }}
      >
        <span>Book an Appointment</span>
        <ArrowRight size={15} />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book an Appointment"
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(3, 12, 24, 0.82)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '720px',
              background: '#071426',
              border: '1px solid rgba(0, 201, 242, 0.25)',
              borderRadius: '18px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
              color: '#ffffff',
              padding: '24px',
              position: 'relative',
              maxHeight: '92vh',
              overflowY: 'auto',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00c9f2', fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
                  <Calendar size={14} />
                  <span>Schedule Consultation</span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, margin: 0, color: '#ffffff' }}>
                  Book an Appointment — {productName}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close appointment modal"
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#cbd5e1',
                  borderRadius: '8px',
                  width: '34px',
                  height: '34px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            </div>

            {confirmed ? (
              <div style={{ textAlign: 'center', padding: '28px 16px' }}>
                <div style={{ width: '54px', height: '54px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', display: 'grid', placeItems: 'center', margin: '0 auto 16px', color: '#34d399' }}>
                  <CheckCircle2 size={28} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 8px', color: '#ffffff' }}>
                  Appointment Confirmed
                </h3>
                <p style={{ fontSize: '14px', color: '#cbd5e1', margin: '0 0 18px', lineHeight: 1.6 }}>
                  Thank you, <strong>{confirmed.name}</strong>. Your appointment for <strong>{productName}</strong> is scheduled for{' '}
                  <strong style={{ color: '#00c9f2' }}>{confirmed.date}</strong> at <strong style={{ color: '#00c9f2' }}>{confirmed.timeSlot}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: '#00c9f2',
                    color: '#031422',
                    fontWeight: 700,
                    fontSize: '14px',
                    padding: '10px 24px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '20px' }}>
                  {/* Left: Calendar */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '14px', padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        aria-label="Previous month"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#e2e8f0', borderRadius: '8px', width: '30px', height: '30px', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>{monthLabel}</span>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        aria-label="Next month"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#e2e8f0', borderRadius: '8px', width: '30px', height: '30px', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', marginBottom: '6px', textAlign: 'center' }}>
                      {WEEKDAYS.map((d) => (
                        <span key={d} style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>{d}</span>
                      ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
                      {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, idx) => {
                        const dayNum = idx + 1
                        const dateStr = `${monthKey}-${String(dayNum).padStart(2, '0')}`
                        const slots = availability[dateStr] || []
                        const isPast = dateStr < todayStr
                        const isAvailable = !isPast && slots.length > 0
                        const isSelected = selectedDate === dateStr

                        return (
                          <button
                            key={dateStr}
                            type="button"
                            disabled={!isAvailable || loading}
                            onClick={() => {
                              setSelectedDate(dateStr)
                              setSelectedSlot(null)
                              setError(null)
                            }}
                            style={{
                              height: '36px',
                              borderRadius: '8px',
                              fontSize: '12.5px',
                              fontWeight: isAvailable ? 700 : 500,
                              cursor: isAvailable ? 'pointer' : 'not-allowed',
                              border: isSelected
                                ? '1px solid #00c9f2'
                                : isAvailable
                                  ? '1px solid rgba(0, 201, 242, 0.35)'
                                  : '1px solid transparent',
                              background: isSelected
                                ? '#00c9f2'
                                : isAvailable
                                  ? 'rgba(0, 201, 242, 0.14)'
                                  : 'rgba(255, 255, 255, 0.02)',
                              color: isSelected
                                ? '#031422'
                                : isAvailable
                                  ? '#ffffff'
                                  : '#475569',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            {dayNum}
                          </button>
                        )
                      })}
                    </div>

                    <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '14px', fontSize: '11px', color: '#94a3b8' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'rgba(0, 201, 242, 0.25)', border: '1px solid rgba(0, 201, 242, 0.5)', display: 'inline-block' }} />
                        Available
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', display: 'inline-block' }} />
                        Unavailable
                      </span>
                    </div>
                  </div>

                  {/* Right: Time Slots & Form */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: '#cbd5e1', marginBottom: '8px' }}>
                        <Clock size={13} color="#00c9f2" />
                        <span>{selectedDate ? `Available Times (${selectedDate})` : 'Select an available date'}</span>
                      </div>
                      {selectedDate ? (
                        availableSlotsForSelected.length > 0 ? (
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                            {availableSlotsForSelected.map((slot) => {
                              const active = selectedSlot === slot
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setSelectedSlot(slot)}
                                  style={{
                                    padding: '8px 10px',
                                    borderRadius: '8px',
                                    fontSize: '12.5px',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    border: active ? '1px solid #00c9f2' : '1px solid rgba(255,255,255,0.14)',
                                    background: active ? '#00c9f2' : 'rgba(255,255,255,0.04)',
                                    color: active ? '#031422' : '#e2e8f0',
                                  }}
                                >
                                  {slot}
                                </button>
                              )
                            })}
                          </div>
                        ) : (
                          <p style={{ fontSize: '12.5px', color: '#94a3b8', margin: 0 }}>No slots left for this date.</p>
                        )
                      ) : (
                        <p style={{ fontSize: '12.5px', color: '#64748b', margin: 0 }}>
                          {loading ? 'Loading company availability...' : 'Choose a highlighted date on the calendar to view time slots.'}
                        </p>
                      )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)', color: '#ffffff', fontSize: '13.5px', outline: 'none' }}
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)', color: '#ffffff', fontSize: '13.5px', outline: 'none' }}
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)', color: '#ffffff', fontSize: '13.5px', outline: 'none' }}
                      />
                    </div>

                    {error && (
                      <div style={{ fontSize: '12.5px', color: '#fca5a5', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '8px 10px', borderRadius: '8px' }}>
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !selectedDate || !selectedSlot}
                      style={{
                        marginTop: '4px',
                        width: '100%',
                        padding: '12px 18px',
                        borderRadius: '10px',
                        border: 'none',
                        background: submitting || !selectedDate || !selectedSlot ? 'rgba(0, 201, 242, 0.35)' : '#00c9f2',
                        color: '#031422',
                        fontWeight: 800,
                        fontSize: '14px',
                        cursor: submitting || !selectedDate || !selectedSlot ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {submitting ? 'Confirming...' : 'Confirm Appointment'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
