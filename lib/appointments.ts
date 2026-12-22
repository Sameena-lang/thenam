import { getPool } from './db'
import crypto from 'node:crypto'

export interface AvailabilityRecord {
  date: string
  slots: string[]
  is_available: boolean
}

export interface AppointmentRecord {
  id: string
  product_id: string
  date: string
  time_slot: string
  name: string
  email: string
  phone: string
  status: string
  created_at: string
}

let tablesEnsured = false

export async function ensureAppointmentTables(): Promise<void> {
  if (tablesEnsured) return
  const pool = getPool()
  await pool.query(`
    CREATE TABLE IF NOT EXISTS appointment_availability (
      date TEXT PRIMARY KEY,
      slots TEXT NOT NULL,
      is_available BOOLEAN NOT NULL DEFAULT true,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS appointments (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      date TEXT NOT NULL,
      time_slot TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'confirmed',
      created_at TEXT NOT NULL,
      UNIQUE (date, time_slot)
    );
  `)
  tablesEnsured = true
}

export async function getMonthAvailability(monthPrefix: string): Promise<{
  availability: Record<string, string[]>
  booked: Record<string, string[]>
}> {
  await ensureAppointmentTables()
  const pool = getPool()

  const availRes = await pool.query(
    `SELECT date, slots FROM appointment_availability WHERE is_available = true AND date LIKE $1 ORDER BY date ASC`,
    [`${monthPrefix}%`]
  )

  const bookedRes = await pool.query(
    `SELECT date, time_slot FROM appointments WHERE status != 'cancelled' AND date LIKE $1`,
    [`${monthPrefix}%`]
  )

  const booked: Record<string, string[]> = {}
  for (const row of bookedRes.rows) {
    if (!booked[row.date]) booked[row.date] = []
    booked[row.date].push(row.time_slot)
  }

  const availability: Record<string, string[]> = {}
  for (const row of availRes.rows) {
    let parsedSlots: string[] = []
    try {
      parsedSlots = JSON.parse(row.slots)
    } catch {
      parsedSlots = []
    }
    const bookedForDate = new Set(booked[row.date] || [])
    const remaining = parsedSlots.filter((s) => !bookedForDate.has(s))
    if (remaining.length > 0) {
      availability[row.date] = remaining
    }
  }

  return { availability, booked }
}

export async function setDateAvailability(
  date: string,
  slots: string[],
  isAvailable: boolean
): Promise<void> {
  await ensureAppointmentTables()
  const pool = getPool()
  const now = new Date().toISOString()
  await pool.query(
    `INSERT INTO appointment_availability (date, slots, is_available, updated_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (date) DO UPDATE SET
       slots = EXCLUDED.slots,
       is_available = EXCLUDED.is_available,
       updated_at = EXCLUDED.updated_at`,
    [date, JSON.stringify(slots), isAvailable, now]
  )
}

export async function createAppointment(input: {
  productId: string
  date: string
  timeSlot: string
  name: string
  email: string
  phone: string
}): Promise<AppointmentRecord> {
  await ensureAppointmentTables()
  const pool = getPool()

  const availRes = await pool.query(
    `SELECT slots, is_available FROM appointment_availability WHERE date = $1`,
    [input.date]
  )
  if (availRes.rows.length === 0 || !availRes.rows[0].is_available) {
    throw new Error('UNAVAILABLE_DATE')
  }

  let configuredSlots: string[] = []
  try {
    configuredSlots = JSON.parse(availRes.rows[0].slots)
  } catch {
    configuredSlots = []
  }

  if (!configuredSlots.includes(input.timeSlot)) {
    throw new Error('UNAVAILABLE_SLOT')
  }

  const id = 'apt_' + crypto.randomBytes(8).toString('hex')
  const now = new Date().toISOString()

  try {
    const res = await pool.query(
      `INSERT INTO appointments (id, product_id, date, time_slot, name, email, phone, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'confirmed', $8)
       RETURNING *`,
      [id, input.productId, input.date, input.timeSlot, input.name, input.email, input.phone, now]
    )
    return res.rows[0] as AppointmentRecord
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && (err as { code?: string }).code === '23505') {
      throw new Error('ALREADY_BOOKED')
    }
    throw err
  }
}
