import { NextResponse } from 'next/server'
import { getAuthenticatedAdmin } from '@/lib/auth'
import { getPool } from '@/lib/db'
import { ensureAppointmentTables, setDateAvailability } from '@/lib/appointments'

export async function GET() {
  const admin = await getAuthenticatedAdmin()
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    await ensureAppointmentTables()
    const pool = getPool()
    const appointmentsRes = await pool.query(`SELECT * FROM appointments ORDER BY date ASC, time_slot ASC`)
    const availabilityRes = await pool.query(`SELECT * FROM appointment_availability ORDER BY date ASC`)
    return NextResponse.json({
      appointments: appointmentsRes.rows,
      availability: availabilityRes.rows.map((r: { date: string; slots: string; is_available: boolean; updated_at: string }) => ({
        ...r,
        slots: (() => {
          try {
            return JSON.parse(r.slots)
          } catch {
            return []
          }
        })(),
      })),
    })
  } catch (error) {
    console.error('Admin appointments fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch appointments.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdmin()
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { date, slots, isAvailable } = body

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Array.isArray(slots)) {
      return NextResponse.json({ error: 'Valid date (YYYY-MM-DD) and slots array are required.' }, { status: 400 })
    }

    await setDateAvailability(date, slots, isAvailable !== false)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin availability update error:', error)
    return NextResponse.json({ error: 'Failed to update availability.' }, { status: 500 })
  }
}
