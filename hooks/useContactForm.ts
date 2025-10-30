'use client'

import { useForm } from 'react-hook-form'

export type ContactFormData = {
  name: string
  email: string
  phone?: string
  service: string
  message: string
}

export function useContactForm(onSubmit?: (data: ContactFormData) => void) {
  const form = useForm<ContactFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    },
    mode: 'onTouched',
  })

  const handleSubmit = form.handleSubmit((data) => {
    if (onSubmit) onSubmit(data)
    // Placeholder: aquí puedes integrar envío a API o servicio externo
    // eslint-disable-next-line no-console
    console.log('Formulario enviado:', data)
  })

  return { ...form, handleSubmit }
}


