import { NextResponse } from 'next/server'
import { env, hasWebhook } from '@/lib/env'
import { buildGenericPayload, buildSlackPayload } from '@/lib/webhook'
import { buildDiscordPayload } from '@/lib/webhook'
import { hasEmail } from '@/lib/env'
import { sendContactEmail } from '@/lib/email'

type ContactBody = {
  name?: string
  email?: string
  phone?: string
  service?: string
  message?: string
}

function isValidEmail(email: string) {
  return /.+@.+\..+/.test(email)
}

async function postToWebhook(url: string, payload: unknown, timeoutMs = 7000) {
  const controller = new AbortController()
  const t = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    return res
  } finally {
    clearTimeout(t)
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactBody
    const name = (body?.name || '').trim()
    const email = (body?.email || '').trim()
    const phone = (body?.phone || '').trim()
    const service = (body?.service || '').trim()
    const message = (body?.message || '').trim()

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: 'Faltan campos obligatorios' }, { status: 400 })
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, error: 'Email inválido' }, { status: 400 })
    }

    let delivered = false
    let emailed = false
    if (hasWebhook()) {
      try {
        const base = { name, email, phone, service, message }
        const webhookPayload = env.contactWebhookFormat === 'slack'
          ? buildSlackPayload(base)
          : env.contactWebhookFormat === 'discord'
          ? buildDiscordPayload(base)
          : buildGenericPayload(base)
        const res = await postToWebhook(env.contactWebhookUrl, webhookPayload)
        delivered = res.ok
      } catch {
        delivered = false
      }
    }

    if (hasEmail()) {
      try {
        const emailRes = await sendContactEmail({ name, email, phone, service, message })
        emailed = emailRes.ok
      } catch {
        emailed = false
      }
    }

    return NextResponse.json({ ok: true, delivered, emailed })
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'Solicitud inválida' }, { status: 400 })
  }
}


