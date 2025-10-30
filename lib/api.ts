import type { ContactFormData } from '@/hooks/useContactForm'

export async function postContact(data: ContactFormData) {
  const res = await fetch('/api/contacto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const payload = await res.json().catch(() => ({}))
    throw new Error(payload?.error ?? 'No se pudo enviar el formulario')
  }
  return (await res.json()) as { ok: boolean }
}


