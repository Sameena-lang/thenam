import { NextResponse } from 'next/server'
import { createAppointment } from '@/lib/appointments'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { productId, date, timeSlot, name, email, phone } = body

    if (
      !productId ||
      !date ||
      !timeSlot ||
      !name ||
      !email ||
      !phone ||
      typeof productId !== 'string' ||
      typeof date !== 'string' ||
      typeof timeSlot !== 'string' ||
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string'
    ) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanPhone = phone.trim()

    if (cleanName.length < 2) {
      return NextResponse.json({ error: 'Please enter a valid name.' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 })
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Invalid date format.' }, { status: 400 })
    }

    const appointment = await createAppointment({
      productId,
      date,
      timeSlot,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
    })

    return NextResponse.json({ success: true, appointment }, { status: 201 })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : ''
    if (msg === 'UNAVAILABLE_DATE' || msg === 'UNAVAILABLE_SLOT') {
      return NextResponse.json({ error: 'Selected date or time slot is not available.' }, { status: 400 })
    }
    if (msg === 'ALREADY_BOOKED') {
      return NextResponse.json({ error: 'This time slot has already been booked. Please choose another.' }, { status: 409 })
    }
    console.error('Appointment booking error:', error)
    return NextResponse.json({ error: 'Failed to confirm appointment.' }, { status: 500 })
  }
}
