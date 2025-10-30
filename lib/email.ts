import { env } from './env'
import { baseUrl, siteName } from './constants'

type ContactPayload = {
  name: string
  email: string
  phone?: string
  service?: string
  message: string
}

function buildEmailSubject(data: ContactPayload) {
  if (data.service) return `Nuevo contacto (${data.service}): ${data.name}`
  return `Nuevo contacto: ${data.name}`
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildEmailHtml(data: ContactPayload) {
  const rows = [
    { label: 'Nombre', value: data.name },
    { label: 'Email', value: data.email },
    { label: 'Teléfono', value: data.phone || '' },
    { label: 'Servicio', value: data.service || '' },
  ]
  const details = rows
    .filter(r => r.value)
    .map(r => `<tr><td style="padding:10px 14px;background:#F8EAE7;width:160px;font-weight:600;color:#5a342b;border-bottom:1px solid #f0d9d3">${escapeHtml(r.label)}</td><td style="padding:10px 14px;border-bottom:1px solid #f5e4df;">${escapeHtml(r.value)}</td></tr>`) 
    .join('')

  const message = `<div style="white-space:pre-wrap;line-height:1.6">${escapeHtml(data.message)}</div>`

  return `<!doctype html>
  <html>
    <body style="margin:0;background:#fff;color:#1f2937;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Noto Sans,sans-serif;">
      <div style="max-width:680px;margin:0 auto;">
        <div style="background:#B65C45;color:#fff;padding:18px 24px;display:flex;align-items:center;gap:12px;">
          ${env.contactEmailLogoUrl ? `<img src="${env.contactEmailLogoUrl}" alt="${escapeHtml(siteName)}" width="28" height="28" style="display:block;border-radius:6px;background:#fff;object-fit:contain;" />` : ''}
          <div>
            <div style="font-size:18px;font-weight:700;">${escapeHtml(siteName)}</div>
            <div style="opacity:.9;font-size:13px;">Nuevo mensaje de contacto</div>
          </div>
        </div>
        <div style="padding:24px">
          <table style="border-collapse:collapse;width:100%;margin:0 0 16px;">${details}</table>
          <h2 style="font-size:16px;margin:16px 0 8px;color:#5a342b">Mensaje</h2>
          ${message}
          <div style="margin-top:24px;padding-top:16px;border-top:1px solid #f0d9d3;font-size:12px;color:#6b7280">
            Este correo fue generado automáticamente desde <a href="${baseUrl}" style="color:#B65C45;text-decoration:none;">${escapeHtml(baseUrl)}</a>.
          </div>
        </div>
      </div>
    </body>
  </html>`
}

export async function sendContactEmail(data: ContactPayload) {
  if (env.emailProvider !== 'resend') return { ok: false, skipped: true }

  const subject = buildEmailSubject(data)
  const text = [
    `${siteName} - Nuevo mensaje de contacto`,
    '--------------------------------------',
    `Nombre: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Teléfono: ${data.phone}` : undefined,
    data.service ? `Servicio: ${data.service}` : undefined,
    '',
    'Mensaje:',
    data.message,
    '',
    `Responder a: ${data.email}`,
    `Sitio: ${baseUrl}`,
  ]
    .filter(Boolean)
    .join('\n')

  const html = buildEmailHtml(data)

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.resendApiKey}`,
    },
    body: JSON.stringify({
      from: env.contactEmailFrom,
      to: env.contactEmailTo,
      subject,
      text,
      html,
      reply_to: data.email,
    }),
  })

  if (!res.ok) {
    const payload = await res.json().catch(() => ({}))
    throw new Error(payload?.message || 'Error enviando email')
  }

  return { ok: true }
}


