import { NextResponse } from 'next/server'
import { getMonthAvailability } from '@/lib/appointments'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month') || new Date().toISOString().slice(0, 7)

    if (!/^\d{4}-\d{2}$/.test(month)) {
      return NextResponse.json({ error: 'Invalid month format. Expected YYYY-MM.' }, { status: 400 })
    }

    const data = await getMonthAvailability(month)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Availability fetch error:', error)
    return NextResponse.json({ error: 'Failed to load appointment availability.' }, { status: 500 })
  }
}
