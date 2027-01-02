import { NextResponse } from 'next/server'
import { db, recordNotification } from '@/lib/db'
import { sendFormEmail } from '@/lib/mailer'
import crypto from 'node:crypto'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fullName, email, phone, role, portfolioLink, experienceLevel, message } = body

    if (!fullName || !email || !phone || !role) {
      return NextResponse.json({ error: 'Name, email, phone, and role are required.' }, { status: 400 })
    }

    const id = 'app_' + crypto.randomBytes(8).toString('hex')
    const now = new Date().toISOString()
    const cleanName = String(fullName).trim()
    const cleanRole = String(role).trim()

    await db.prepare(`
      INSERT INTO applications (
        id, full_name, email, phone, role, portfolio_link, experience_level, message, status, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'submitted', ?)
    `).run(
      id,
      cleanName,
      String(email).trim().toLowerCase(),
      String(phone).trim(),
      cleanRole,
      portfolioLink ? String(portfolioLink).trim() : null,
      experienceLevel ? String(experienceLevel).trim() : null,
      message ? String(message).trim() : null,
      now
    )

    // Trigger Admin Notification for Career Application
    await recordNotification({
      type: 'application',
      title: `Career Application: ${cleanName}`,
      message: `${cleanName} applied for ${cleanRole}${experienceLevel ? ` (${experienceLevel})` : ''}. Review and screening pending.`,
      link: '/admin/applications',
      referenceId: id,
      referenceType: 'applications',
      isRead: 0,
      createdAt: now,
    })

    await sendFormEmail({
      subject: `Internship Application: ${cleanName} — ${cleanRole}`,
      replyTo: String(email).trim().toLowerCase(),
      fields: [
        { label: 'Form Type', value: 'Internship Application' },
        { label: 'Full Name', value: cleanName },
        { label: 'Email Address', value: String(email).trim().toLowerCase() },
        { label: 'Mobile / WhatsApp', value: String(phone).trim() },
        { label: 'Internship Domain / Role', value: cleanRole },
        { label: 'Portfolio / LinkedIn / GitHub', value: portfolioLink ? String(portfolioLink).trim() : null },
        { label: 'Experience Level', value: experienceLevel ? String(experienceLevel).trim() : null },
        { label: 'Brief Note', value: message ? String(message).trim() : null },
      ],
    })

    await sendFormEmail({
      subject: `Internship Application: ${cleanName} — ${cleanRole}`,
      replyTo: String(email).trim().toLowerCase(),
      fields: [
        { label: 'Form Type', value: 'Internship Application' },
        { label: 'Full Name', value: cleanName },
        { label: 'Email Address', value: String(email).trim().toLowerCase() },
        { label: 'Mobile / WhatsApp', value: String(phone).trim() },
        { label: 'Internship Domain / Role', value: cleanRole },
        { label: 'Portfolio / LinkedIn / GitHub', value: portfolioLink ? String(portfolioLink).trim() : null },
        { label: 'Experience Level', value: experienceLevel ? String(experienceLevel).trim() : null },
        { label: 'Brief Note', value: message ? String(message).trim() : null },
      ],
    })

    return NextResponse.json({
      success: true,
      message: 'Application received successfully.',
      applicationId: id,
    })
  } catch (error) {
    console.error('Error submitting application:', error)
    return NextResponse.json({ error: 'Failed to process application.' }, { status: 500 })
  }
}
