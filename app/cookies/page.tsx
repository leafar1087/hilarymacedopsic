import { Metadata } from 'next'
import { Cookie, Settings, Shield, Eye, Target, Analytics } from 'react-icons/lu'

export const metadata: Metadata = {
  title: 'Política de Cookies - Hilary Macedo | Psicóloga Online',
  description: 'Política de cookies y tecnologías de seguimiento utilizadas en el sitio web de Hilary Macedo.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function CookiesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-terracota-50 to-warm-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Cookie className="w-8 h-8 text-terracota-500" />
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
                Política de Cookies
              </h1>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              Información sobre el uso de cookies y tecnologías similares en este sitio web.
            </p>
            <div className="text-sm text-gray-500">
              Última actualización: 15 de enero de 2024
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-lg">
            {/* Qué son las cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Settings className="w-6 h-6 text-terracota-500" />
                <span>¿Qué son las cookies?</span>
              </h2>
              <div className="bg-blue-50 rounded-xl p-6">
                <p className="text-blue-800 mb-4">
                  Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo 
                  cuando visitas un sitio web. Permiten que el sitio web recuerde información 
                  sobre tu visita, como tu idioma preferido y otras configuraciones.
                </p>
                <p className="text-blue-800">
                  Esto puede hacer que tu próxima visita sea más fácil y el sitio te resulte más útil.
                </p>
              </div>
            </div>

            {/* Tipos de cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Tipos de cookies que utilizamos
              </h2>
              
              <div className="space-y-6">
                {/* Cookies necesarias */}
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <Shield className="w-6 h-6 text-green-600" />
                    <h3 className="text-lg font-semibold text-green-900">Cookies necesarias</h3>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      Siempre activas
                    </span>
                  </div>
                  <p className="text-green-800 mb-4">
                    Estas cookies son esenciales para el funcionamiento del sitio web y no se pueden desactivar.
                  </p>
                  <ul className="text-green-800 text-sm space-y-2">
                    <li>• Mantener tu sesión activa</li>
                    <li>• Recordar tus preferencias de cookies</li>
                    <li>• Garantizar la seguridad del sitio</li>
                    <li>• Permitir la navegación básica</li>
                  </ul>
                </div>

                {/* Cookies de análisis */}
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <Analytics className="w-6 h-6 text-blue-600" />
                    <h3 className="text-lg font-semibold text-blue-900">Cookies de análisis</h3>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      Opcionales
                    </span>
                  </div>
                  <p className="text-blue-800 mb-4">
                    Nos ayudan a entender cómo interactúas con el sitio web para mejorarlo.
                  </p>
                  <ul className="text-blue-800 text-sm space-y-2">
                    <li>• Google Analytics - Análisis de tráfico</li>
                    <li>• Hotjar - Análisis de comportamiento</li>
                    <li>• Estadísticas de uso anónimas</li>
                    <li>• Mejora de la experiencia de usuario</li>
                  </ul>
                </div>

                {/* Cookies de marketing */}
                <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <Target className="w-6 h-6 text-purple-600" />
                    <h3 className="text-lg font-semibold text-purple-900">Cookies de marketing</h3>
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                      Opcionales
                    </span>
                  </div>
                  <p className="text-purple-800 mb-4">
                    Se utilizan para mostrar anuncios relevantes y medir la efectividad de las campañas.
                  </p>
                  <ul className="text-purple-800 text-sm space-y-2">
                    <li>• Facebook Pixel - Seguimiento de conversiones</li>
                    <li>• Google Ads - Publicidad personalizada</li>
                    <li>• Remarketing y publicidad dirigida</li>
                    <li>• Medición de efectividad de campañas</li>
                  </ul>
                </div>

                {/* Cookies de preferencias */}
                <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <Settings className="w-6 h-6 text-orange-600" />
                    <h3 className="text-lg font-semibold text-orange-900">Cookies de preferencias</h3>
                    <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                      Opcionales
                    </span>
                  </div>
                  <p className="text-orange-800 mb-4">
                    Recuerdan tus configuraciones y preferencias para personalizar tu experiencia.
                  </p>
                  <ul className="text-orange-800 text-sm space-y-2">
                    <li>• Idioma preferido</li>
                    <li>• Configuraciones de accesibilidad</li>
                    <li>• Preferencias de contenido</li>
                    <li>• Configuraciones de la interfaz</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Cookies específicas */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Cookies específicas que utilizamos
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 rounded-lg">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Nombre</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Propósito</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Duración</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Tipo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-sm">cookie-consent</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Recordar preferencias de cookies</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">1 año</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Necesaria</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-sm">_ga</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Google Analytics - Identificar usuarios</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">2 años</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Análisis</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-sm">_gid</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Google Analytics - Identificar sesiones</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">24 horas</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Análisis</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-sm">_fbp</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Facebook Pixel - Seguimiento</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">3 meses</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Marketing</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-sm">_hjSession</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Hotjar - Análisis de comportamiento</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">30 minutos</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">Análisis</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Gestión de cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Cómo gestionar las cookies
              </h2>
              
              <div className="space-y-6">
                <div className="bg-terracota-50 rounded-xl p-6">
                  <h3 className="font-semibold text-terracota-900 mb-3">Configuración en el sitio web</h3>
                  <p className="text-terracota-800 mb-4">
                    Puedes gestionar tus preferencias de cookies utilizando el banner 
                    que aparece en tu primera visita o accediendo a la configuración 
                    de cookies en cualquier momento.
                  </p>
                  <button className="btn-primary text-sm">
                    Configurar cookies
                  </button>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-900 mb-3">Configuración del navegador</h3>
                  <p className="text-blue-800 mb-4">
                    También puedes controlar las cookies desde la configuración de tu navegador:
                  </p>
                  <ul className="text-blue-800 text-sm space-y-2">
                    <li>• <strong>Chrome:</strong> Configuración > Privacidad y seguridad > Cookies</li>
                    <li>• <strong>Firefox:</strong> Opciones > Privacidad y seguridad > Cookies</li>
                    <li>• <strong>Safari:</strong> Preferencias > Privacidad > Cookies</li>
                    <li>• <strong>Edge:</strong> Configuración > Cookies y permisos del sitio</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="font-semibold text-yellow-900 mb-3">Herramientas de terceros</h3>
                  <p className="text-yellow-800 mb-4">
                    Para cookies de terceros, puedes gestionarlas directamente:
                  </p>
                  <ul className="text-yellow-800 text-sm space-y-2">
                    <li>• <strong>Google Analytics:</strong> <a href="https://tools.google.com/dlpage/gaoptout" className="text-yellow-600 hover:underline">Opt-out de Google Analytics</a></li>
                    <li>• <strong>Facebook:</strong> <a href="https://www.facebook.com/settings?tab=ads" className="text-yellow-600 hover:underline">Configuración de anuncios de Facebook</a></li>
                    <li>• <strong>Hotjar:</strong> <a href="https://www.hotjar.com/opt-out" className="text-yellow-600 hover:underline">Opt-out de Hotjar</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Consecuencias de desactivar cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Consecuencias de desactivar cookies
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="font-semibold text-red-900 mb-3">Cookies necesarias</h3>
                  <p className="text-red-800 text-sm mb-4">
                    Si desactivas las cookies necesarias, el sitio web puede no funcionar correctamente.
                  </p>
                  <ul className="text-red-800 text-sm space-y-1">
                    <li>• Problemas de navegación</li>
                    <li>• Pérdida de configuraciones</li>
                    <li>• Errores de seguridad</li>
                    <li>• Funcionalidades limitadas</li>
                  </ul>
                </div>

                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="font-semibold text-orange-900 mb-3">Cookies opcionales</h3>
                  <p className="text-orange-800 text-sm mb-4">
                    Desactivar cookies opcionales no afecta la funcionalidad básica del sitio.
                  </p>
                  <ul className="text-orange-800 text-sm space-y-1">
                    <li>• Menos personalización</li>
                    <li>• Análisis limitado</li>
                    <li>• Publicidad menos relevante</li>
                    <li>• Experiencia menos optimizada</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actualizaciones */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Actualizaciones de esta política
              </h2>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-gray-700 mb-4">
                  Esta política de cookies puede ser actualizada ocasionalmente para reflejar 
                  cambios en las cookies que utilizamos o por otras razones operativas, 
                  legales o regulatorias.
                </p>
                <p className="text-gray-700">
                  Te recomendamos revisar esta página periódicamente para mantenerte 
                  informado sobre nuestro uso de cookies y tecnologías relacionadas.
                </p>
              </div>
            </div>

            {/* Contacto */}
            <div className="bg-terracota-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                ¿Tienes preguntas sobre las cookies?
              </h2>
              <p className="text-terracota-800 mb-4">
                Si tienes alguna pregunta sobre nuestra política de cookies, 
                puedes contactarme:
              </p>
              <div className="space-y-2 text-terracota-700">
                <p><strong>Email:</strong> hola@hilarymacedo.com</p>
                <p><strong>Teléfono:</strong> +34 612 345 678</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
