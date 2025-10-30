import { Metadata } from 'next'
import { Shield, Eye, Lock, User, Mail, Phone, Calendar } from 'react-icons/lu'

export const metadata: Metadata = {
  title: 'Política de Privacidad - Hilary Macedo | Psicóloga Online',
  description: 'Política de privacidad y protección de datos de Hilary Macedo. Cumplimiento GDPR y normativas LATAM.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function PrivacyPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-terracota-50 to-warm-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-terracota-500" />
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
                Política de Privacidad
              </h1>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              Tu privacidad es fundamental para mí. Esta política explica cómo recopilo, 
              uso y protejo tu información personal.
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
            {/* Responsabilidad */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <User className="w-6 h-6 text-terracota-500" />
                <span>Responsable del tratamiento</span>
              </h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-gray-700 mb-4">
                  <strong>Hilary Macedo</strong><br />
                  Psicóloga Clínica<br />
                  Email: hola@hilarymacedo.com<br />
                  Teléfono: +34 612 345 678<br />
                  Dirección: Madrid, España
                </p>
                <p className="text-sm text-gray-600">
                  Como profesional de la psicología, me comprometo a cumplir con todas las 
                  normativas de protección de datos aplicables, incluyendo el GDPR (Reglamento 
                  General de Protección de Datos) y las normativas específicas de cada país 
                  donde presto servicios.
                </p>
              </div>
            </div>

            {/* Datos que recopilo */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Eye className="w-6 h-6 text-terracota-500" />
                <span>Datos que recopilo</span>
              </h2>
              
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-3">Datos de contacto</h3>
                  <ul className="text-blue-800 space-y-2">
                    <li>• Nombre y apellidos</li>
                    <li>• Dirección de email</li>
                    <li>• Número de teléfono</li>
                    <li>• País de residencia</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="font-semibold text-green-900 mb-3">Datos de salud mental</h3>
                  <ul className="text-green-800 space-y-2">
                    <li>• Información sobre tu situación actual</li>
                    <li>• Objetivos terapéuticos</li>
                    <li>• Notas de las sesiones (con tu consentimiento)</li>
                    <li>• Historial de citas y pagos</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                  <h3 className="font-semibold text-purple-900 mb-3">Datos técnicos</h3>
                  <ul className="text-purple-800 space-y-2">
                    <li>• Dirección IP y ubicación aproximada</li>
                    <li>• Información del navegador y dispositivo</li>
                    <li>• Cookies y tecnologías similares</li>
                    <li>• Datos de uso del sitio web</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Finalidades */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Calendar className="w-6 h-6 text-terracota-500" />
                <span>Finalidades del tratamiento</span>
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-terracota-50 rounded-xl p-6">
                  <h3 className="font-semibold text-terracota-900 mb-3">Servicios terapéuticos</h3>
                  <ul className="text-terracota-800 space-y-2 text-sm">
                    <li>• Proporcionar terapia psicológica</li>
                    <li>• Gestionar citas y recordatorios</li>
                    <li>• Mantener historial clínico</li>
                    <li>• Seguimiento del progreso</li>
                  </ul>
                </div>

                <div className="bg-warm-50 rounded-xl p-6">
                  <h3 className="font-semibold text-warm-900 mb-3">Comunicación</h3>
                  <ul className="text-warm-800 space-y-2 text-sm">
                    <li>• Envío de recordatorios</li>
                    <li>• Comunicación sobre servicios</li>
                    <li>• Newsletter (con consentimiento)</li>
                    <li>• Soporte técnico</li>
                  </ul>
                </div>

                <div className="bg-beige-50 rounded-xl p-6">
                  <h3 className="font-semibold text-beige-900 mb-3">Facturación</h3>
                  <ul className="text-beige-800 space-y-2 text-sm">
                    <li>• Procesamiento de pagos</li>
                    <li>• Emisión de facturas</li>
                    <li>• Gestión de reembolsos</li>
                    <li>• Cumplimiento fiscal</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-green-900 mb-3">Mejora del servicio</h3>
                  <ul className="text-green-800 space-y-2 text-sm">
                    <li>• Análisis de uso del sitio</li>
                    <li>• Mejora de la experiencia</li>
                    <li>• Estadísticas anónimas</li>
                    <li>• Optimización técnica</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Base legal */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Lock className="w-6 h-6 text-terracota-500" />
                <span>Base legal del tratamiento</span>
              </h2>
              
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Consentimiento explícito</h3>
                  <p className="text-gray-700">
                    Para el tratamiento de datos de salud mental, marketing y cookies no esenciales. 
                    Puedes retirar tu consentimiento en cualquier momento.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Ejecución de contrato</h3>
                  <p className="text-gray-700">
                    Para la prestación de servicios terapéuticos, gestión de citas, facturación 
                    y comunicación necesaria para el servicio.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Interés legítimo</h3>
                  <p className="text-gray-700">
                    Para la mejora del servicio, análisis estadísticos anónimos y 
                    prevención del fraude.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Obligación legal</h3>
                  <p className="text-gray-700">
                    Para el cumplimiento de obligaciones fiscales, sanitarias y 
                    de protección de datos.
                  </p>
                </div>
              </div>
            </div>

            {/* Derechos */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Tus derechos
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">Acceso</h3>
                    <p className="text-blue-800 text-sm">
                      Solicitar información sobre qué datos tengo sobre ti
                    </p>
                  </div>

                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="font-semibold text-green-900 mb-2">Rectificación</h3>
                  <p className="text-green-800 text-sm">
                    Corregir datos inexactos o incompletos
                  </p>
                </div>

                <div className="bg-purple-50 rounded-xl p-4">
                  <h3 className="font-semibold text-purple-900 mb-2">Supresión</h3>
                  <p className="text-purple-800 text-sm">
                    Solicitar la eliminación de tus datos
                  </p>
                </div>

                <div className="bg-orange-50 rounded-xl p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">Limitación</h3>
                  <p className="text-orange-800 text-sm">
                    Restringir el tratamiento de tus datos
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-red-50 rounded-xl p-4">
                  <h3 className="font-semibold text-red-900 mb-2">Portabilidad</h3>
                  <p className="text-red-800 text-sm">
                    Recibir tus datos en formato estructurado
                  </p>
                </div>

                <div className="bg-yellow-50 rounded-xl p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">Oposición</h3>
                  <p className="text-yellow-800 text-sm">
                    Oponerte al tratamiento de tus datos
                  </p>
                </div>

                <div className="bg-indigo-50 rounded-xl p-4">
                  <h3 className="font-semibold text-indigo-900 mb-2">No automatización</h3>
                  <p className="text-indigo-800 text-sm">
                    No ser objeto de decisiones automatizadas
                  </p>
                </div>

                <div className="bg-pink-50 rounded-xl p-4">
                  <h3 className="font-semibold text-pink-900 mb-2">Reclamación</h3>
                  <p className="text-pink-800 text-sm">
                    Presentar una reclamación ante la autoridad de control
                  </p>
                </div>
              </div>
            </div>

            {/* Seguridad */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Medidas de seguridad
              </h2>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-3">
                    <Lock className="w-5 h-5 text-terracota-500 mt-1 flex-shrink-0" />
                    <span>Encriptación SSL/TLS en todas las comunicaciones</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Lock className="w-5 h-5 text-terracota-500 mt-1 flex-shrink-0" />
                    <span>Almacenamiento seguro con cifrado de extremo a extremo</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Lock className="w-5 h-5 text-terracota-500 mt-1 flex-shrink-0" />
                    <span>Acceso restringido solo al personal autorizado</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Lock className="w-5 h-5 text-terracota-500 mt-1 flex-shrink-0" />
                    <span>Copias de seguridad regulares y seguras</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Lock className="w-5 h-5 text-terracota-500 mt-1 flex-shrink-0" />
                    <span>Auditorías de seguridad periódicas</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Transferencias internacionales */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Transferencias internacionales
              </h2>
              
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                <p className="text-yellow-800 mb-4">
                  Algunos de mis proveedores de servicios (como plataformas de pago y 
                  videollamadas) pueden estar ubicados fuera del Espacio Económico Europeo.
                </p>
                <p className="text-yellow-800">
                  En estos casos, me aseguro de que existan garantías adecuadas de protección 
                  de datos, como cláusulas contractuales estándar aprobadas por la Comisión Europea.
                </p>
              </div>
            </div>

            {/* Contacto */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Contacto y ejercicio de derechos
              </h2>
              
              <div className="bg-terracota-50 rounded-xl p-6">
                <p className="text-terracota-800 mb-4">
                  Para ejercer tus derechos o resolver cualquier duda sobre el tratamiento 
                  de tus datos personales, puedes contactarme:
                </p>
                <div className="space-y-2 text-terracota-700">
                  <p><strong>Email:</strong> hola@hilarymacedo.com</p>
                  <p><strong>Teléfono:</strong> +34 612 345 678</p>
                  <p><strong>Dirección:</strong> Madrid, España</p>
                </div>
                <p className="text-sm text-terracota-600 mt-4">
                  Responderé a tu solicitud en un plazo máximo de 30 días.
                </p>
              </div>
            </div>

            {/* Normativas específicas */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Normativas específicas por país
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-900 mb-3">España</h3>
                  <p className="text-blue-800 text-sm">
                    Cumplimiento del RGPD y LOPDGDD. Autoridad de control: AEPD
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-green-900 mb-3">Perú</h3>
                  <p className="text-green-800 text-sm">
                    Ley 29733 de Protección de Datos Personales. Autoridad: DPD
                  </p>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="font-semibold text-purple-900 mb-3">México</h3>
                  <p className="text-purple-800 text-sm">
                    LFPDPPP. Autoridad de control: INAI
                  </p>
                </div>

                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="font-semibold text-orange-900 mb-3">Colombia</h3>
                  <p className="text-orange-800 text-sm">
                    Ley 1581 de 2012. Autoridad: SIC
                  </p>
                </div>
              </div>
            </div>

            {/* Cambios */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Cambios en esta política
              </h2>
              <p className="text-gray-700">
                Esta política puede ser actualizada ocasionalmente. Te notificaré sobre 
                cambios significativos por email o mediante un aviso en el sitio web. 
                Te recomiendo revisar esta página periódicamente.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
