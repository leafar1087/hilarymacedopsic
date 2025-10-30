type ContactPayload = {
  name: string
  email: string
  phone?: string
  service?: string
  message: string
}

export function buildGenericPayload(data: ContactPayload) {
  return {
    type: 'contact_form',
    ts: new Date().toISOString(),
    data,
  }
}

export function buildSlackPayload(data: ContactPayload) {
  const lines = [
    `Nuevo contacto: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Teléfono: ${data.phone}` : undefined,
    data.service ? `Servicio: ${data.service}` : undefined,
    `Mensaje: ${data.message}`,
  ].filter(Boolean)

  return {
    text: lines.join('\n'),
    blocks: [
      {
        type: 'header',
        text: { type: 'plain_text', text: 'Nuevo mensaje de contacto' },
      },
      {
        type: 'section',
        fields: [
          { type: 'mrkdwn', text: `*Nombre:*\n${data.name}` },
          { type: 'mrkdwn', text: `*Email:*\n${data.email}` },
          data.phone ? { type: 'mrkdwn', text: `*Teléfono:*\n${data.phone}` } : undefined,
          data.service ? { type: 'mrkdwn', text: `*Servicio:*\n${data.service}` } : undefined,
        ].filter(Boolean),
      },
      {
        type: 'section',
        text: { type: 'mrkdwn', text: `*Mensaje:*\n${data.message}` },
      },
    ],
  }
}

export function buildDiscordPayload(data: ContactPayload) {
  const description = [
    `**Nombre:** ${data.name}`,
    `**Email:** ${data.email}`,
    data.phone ? `**Teléfono:** ${data.phone}` : undefined,
    data.service ? `**Servicio:** ${data.service}` : undefined,
    `**Mensaje:**\n${data.message}`,
  ].filter(Boolean).join('\n')

  return {
    content: `Nuevo mensaje de contacto de ${data.name}`,
    embeds: [
      {
        title: 'Formulario de contacto',
        description,
        color: 16098851, // naranja
        timestamp: new Date().toISOString(),
      },
    ],
  }
}


