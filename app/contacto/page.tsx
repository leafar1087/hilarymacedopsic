"use client"
import { Metadata } from 'next'
import { useContactForm } from '@/hooks/useContactForm'
import { postContact } from '@/lib/api'
import { useState } from 'react'

export const metadata: Metadata = {
  title: 'Contacto - Hilary Macedo | Psicóloga Online',
  description: 'Contacta con Hilary Macedo para consultas, dudas o reservas. Psicóloga especializada en dependencia emocional y terapia online.',
}

export default function ContactPage() {
  const [result, setResult] = useState<{ ok: boolean; error?: string } | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useContactForm(async (data) => {
    setResult(null)
    try {
      const res = await postContact(data)
      setResult(res)
    } catch (e: any) {
      setResult({ ok: false, error: e?.message ?? 'Error desconocido' })
    }
  })
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-terracota-50 to-warm-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
              Contacta conmigo
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Estoy aquí para ayudarte. Si tienes dudas sobre mis servicios, 
              quieres reservar una cita o simplemente necesitas información, 
              no dudes en contactarme.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                    Información de contacto
                  </h2>
                  <p className="text-lg text-gray-600">
                    Elige el método que te resulte más cómodo para contactarme.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-terracota-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📧</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                      <p className="text-gray-600 mb-2">hola@hilarymacedo.com</p>
                      <p className="text-sm text-gray-500">
                        Respuesta en 24-48 horas
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">💬</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">WhatsApp</h3>
                      <p className="text-gray-600 mb-2">+34 612 345 678</p>
                      <p className="text-sm text-gray-500">
                        Respuesta rápida en horario laboral
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Ubicación</h3>
                      <p className="text-gray-600 mb-2">Madrid, España</p>
                      <p className="text-sm text-gray-500">
                        Atiendo online a España y LATAM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Envíame un mensaje
                </h3>
                <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                  {result?.ok && (
                    <div className="p-4 rounded-lg border border-green-200 bg-green-50 text-green-800">
                      ¡Gracias! Tu mensaje se envió correctamente.
                    </div>
                  )}
                  {result && !result.ok && (
                    <div className="p-4 rounded-lg border border-red-200 bg-red-50 text-red-800">
                      {result.error}
                    </div>
                  )}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota-500 focus:border-transparent"
                      placeholder="Tu nombre"
                      {...register('name', { required: 'El nombre es obligatorio' })}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message as string}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota-500 focus:border-transparent"
                      placeholder="tu@email.com"
                      {...register('email', { required: 'El email es obligatorio' })}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email.message as string}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota-500 focus:border-transparent"
                      placeholder="+34 612 345 678"
                      {...register('phone')}
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Servicio de interés
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota-500 focus:border-transparent"
                      {...register('service')}
                    >
                      <option value="">Selecciona un servicio</option>
                      <option value="consulta-inicial">Consulta inicial gratuita</option>
                      <option value="consulta-individual">Consulta individual</option>
                      <option value="acompanamiento">Acompañamiento en rupturas</option>
                      <option value="talleres">Talleres grupales</option>
                      <option value="dudas">Tengo dudas generales</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota-500 focus:border-transparent"
                      placeholder="Cuéntame en qué puedo ayudarte..."
                      {...register('message', { required: 'El mensaje es obligatorio' })}
                    ></textarea>
                    {errors.message && (
                      <p className="mt-1 text-sm text-red-600">{errors.message.message as string}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Preguntas frecuentes
              </h2>
              <p className="text-xl text-gray-600">
                Resuelvo las dudas más comunes sobre el contacto y reservas
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Cuál es el mejor momento para contactarte?
                </h3>
                <p className="text-gray-600">
                  Puedes contactarme en cualquier momento. Respondo emails en 24-48 horas 
                  y WhatsApp en horario laboral (9:00-18:00, lunes a viernes).
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Ofreces consultas iniciales gratuitas?
                </h3>
                <p className="text-gray-600">
                  Sí, ofrezco una consulta inicial gratuita de 15 minutos para que podamos 
                  conocernos y evaluar si mis servicios son adecuados para ti.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Atiendes emergencias?
                </h3>
                <p className="text-gray-600">
                  No atiendo emergencias ni crisis. Si necesitas ayuda inmediata, 
                  contacta con servicios de emergencia locales o líneas de ayuda especializadas.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Cómo funciona la confidencialidad?
                </h3>
                <p className="text-gray-600">
                  Todo lo que compartas conmigo queda bajo estricta confidencialidad. 
                  Tu privacidad está protegida por el secreto profesional y las normativas 
                  de protección de datos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-terracota-500 to-warm-500">
        <div className="container mx-auto px-4 text-center text-white">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold">
              ¿Lista para comenzar tu proceso?
            </h2>
            <p className="text-xl text-terracota-100">
              No esperes más. El momento de cuidar de ti es ahora.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/agenda"
                className="bg-white text-terracota-600 hover:bg-terracota-50 font-medium py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Reservar consulta inicial
              </a>
              <a
                href="https://wa.me/34612345678"
                className="border-2 border-white text-white hover:bg-white hover:text-terracota-600 font-medium py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}







