import nodemailer from 'nodemailer'

export const OFFICIAL_RECIPIENT_EMAIL = 'admin@thenamsoftwaresolutions.com'

interface SendFormEmailOptions {
  subject: string
  replyTo?: string
  fields: Array<{ label: string; value?: string | null }>
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getTransporter() {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    throw new Error(
      'Email service is not configured. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS environment variables.'
    )
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === 'true' || port === 465,
    auth: { user, pass },
  })
}

export async function sendFormEmail({ subject, replyTo, fields }: SendFormEmailOptions): Promise<void> {
  const transporter = getTransporter()
  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER || OFFICIAL_RECIPIENT_EMAIL

  const nonEmptyFields = fields.filter((f) => f.value !== undefined && f.value !== null && String(f.value).trim() !== '')

  const textBody = nonEmptyFields
    .map((f) => `${f.label}: ${String(f.value).trim()}`)
    .join('\n')

  const htmlRows = nonEmptyFields
    .map(
      (f) =>
        `<tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#0f172a;width:190px;vertical-align:top;">${escapeHtml(f.label)}</td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;white-space:pre-wrap;">${escapeHtml(String(f.value).trim())}</td>
        </tr>`
    )
    .join('')

  const htmlBody = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <div style="background:#031422;color:#ffffff;padding:20px 24px;border-radius:12px 12px 0 0;">
        <h2 style="margin:0;font-size:18px;font-weight:800;">${escapeHtml(subject)}</h2>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">THENAM Software Solutions — Website Submission</p>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;border-radius:0 0 12px 12px;overflow:hidden;">
        ${htmlRows}
      </table>
    </div>
  `

  await transporter.sendMail({
    from: `"THENAM Website" <${fromAddress}>`,
    to: OFFICIAL_RECIPIENT_EMAIL,
    replyTo: replyTo || undefined,
    subject,
    text: textBody,
    html: htmlBody,
  })
}
