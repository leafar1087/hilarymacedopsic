import { Metadata } from 'next'
import dynamic from 'next/dynamic'

const Calendar = dynamic(() => import('@/components/Calendar'), {
  ssr: false,
  loading: () => (
    <div className="bg-white rounded-2xl shadow-lg p-8 text-center py-12">
      <div className="w-16 h-16 bg-terracota-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl">📅</span>
      </div>
      <p className="text-gray-600">Cargando calendario...</p>
    </div>
  ),
})
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Reservar Sesión - Hilary Macedo | Psicóloga Online',
  description: 'Reserva tu sesión de psicología online con Hilary Macedo. Consulta individual, acompañamiento en rupturas y talleres grupales.',
}

export default function AgendaPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-terracota-50 to-warm-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
              Reserva tu sesión
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Elige el servicio que mejor se adapte a tu situación y reserva tu cita. 
              Te acompañaré en tu proceso de cambio con herramientas claras y prácticas.
            </p>
          </div>
        </div>
      </section>

      {/* Services Selection */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Selecciona tu servicio
              </h2>
              <p className="text-xl text-gray-600">
                Cada servicio está diseñado para diferentes necesidades. 
                Si no estás segura, puedes reservar una consulta inicial gratuita.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Consulta Individual */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-terracota-200 hover:border-terracota-400 transition-colors">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-terracota-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💙</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Consulta Individual</h3>
                  <p className="text-sm text-gray-600">Sesión de 50 minutos</p>
                  <div className="text-2xl font-bold text-gray-900">80€</div>
                  <Link
                    href="/agenda"
                    className="block w-full bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                  >
                    Seleccionar
                  </Link>
                </div>
              </div>

              {/* Consulta Inicial Gratuita */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200 hover:border-green-400 transition-colors">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">✅</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Consulta Inicial</h3>
                  <p className="text-sm text-gray-600">15 minutos gratuitos</p>
                  <div className="text-2xl font-bold text-green-600">Gratis</div>
                  <Link
                    href="/agenda"
                    className="block w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                  >
                    Seleccionar
                  </Link>
                </div>
              </div>

              {/* Acompañamiento */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-warm-200 hover:border-warm-400 transition-colors">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-warm-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💚</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Acompañamiento</h3>
                  <p className="text-sm text-gray-600">Proceso completo</p>
                  <div className="text-2xl font-bold text-gray-900">450€</div>
                  <Link
                    href="/agenda"
                    className="block w-full bg-warm-500 hover:bg-warm-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                  >
                    Seleccionar
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendario (carga bajo demanda) */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Selecciona fecha y hora
              </h2>
              <p className="text-xl text-gray-600">
                Los horarios se muestran en tu zona horaria local
              </p>
            </div>
            <Calendar />
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-terracota-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Tu seguridad es nuestra prioridad
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-3xl">🔒</span>
                </div>
                <h3 className="font-semibold text-gray-900">Confidencialidad</h3>
                <p className="text-sm text-gray-600">
                  Todas las sesiones son completamente confidenciales y seguras
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-3xl">💳</span>
                </div>
                <h3 className="font-semibold text-gray-900">Pago seguro</h3>
                <p className="text-sm text-gray-600">
                  Utilizamos plataformas de pago seguras y encriptadas
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-3xl">✅</span>
                </div>
                <h3 className="font-semibold text-gray-900">Política de cancelación</h3>
                <p className="text-sm text-gray-600">
                  Puedes cancelar o reprogramar con 24h de antelación
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Preguntas frecuentes sobre las reservas
              </h2>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Cómo funciona el pago?
                </h3>
                <p className="text-gray-600">
                  El pago se realiza de forma segura a través de Stripe o PayPal. 
                  Recibirás un comprobante por email y podrás solicitar factura si lo necesitas.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Puedo cancelar mi cita?
                </h3>
                <p className="text-gray-600">
                  Sí, puedes cancelar o reprogramar tu cita con al menos 24 horas de antelación. 
                  Si cancelas con menos tiempo, se aplicará una política de cancelación.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Qué necesito para la sesión online?
                </h3>
                <p className="text-gray-600">
                  Solo necesitas un lugar privado, buena conexión a internet, un dispositivo 
                  con cámara y micrófono, y ganas de trabajar en tu proceso.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Recibo algún recordatorio?
                </h3>
                <p className="text-gray-600">
                  Sí, recibirás un recordatorio por email 24 horas antes de tu cita y otro 
                  2 horas antes. También puedes optar por recibir recordatorios por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}