export const env = {
  contactWebhookUrl: process.env.CONTACT_WEBHOOK_URL || '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  contactWebhookFormat: (process.env.CONTACT_WEBHOOK_FORMAT || 'generic').toLowerCase(),
  emailProvider: (process.env.EMAIL_PROVIDER || '').toLowerCase(), // 'resend'
  resendApiKey: process.env.RESEND_API_KEY || '',
  contactEmailTo: process.env.CONTACT_EMAIL_TO || '',
  contactEmailFrom: process.env.CONTACT_EMAIL_FROM || 'no-reply@hilarymacedo.com',
  contactEmailLogoUrl: process.env.CONTACT_EMAIL_LOGO_URL || '',
}

export function hasWebhook() {
  return typeof env.contactWebhookUrl === 'string' && env.contactWebhookUrl.length > 0
}

export function hasEmail() {
  if (env.emailProvider !== 'resend') return false
  return !!(env.resendApiKey && env.contactEmailTo && env.contactEmailFrom)
}


