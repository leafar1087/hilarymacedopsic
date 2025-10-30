import { Metadata } from 'next'
import { FileText, Scale, Shield, Mail, Phone, MapPin } from 'react-icons/lu'

export const metadata: Metadata = {
  title: 'Aviso Legal - Hilary Macedo | Psicóloga Online',
  description: 'Aviso legal y términos de uso del sitio web de Hilary Macedo.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function LegalNoticePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-terracota-50 to-warm-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <FileText className="w-8 h-8 text-terracota-500" />
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
                Aviso Legal
              </h1>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              Información legal sobre el sitio web y los servicios de Hilary Macedo.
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
            {/* Identificación */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Scale className="w-6 h-6 text-terracota-500" />
                <span>Identificación del titular</span>
              </h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="space-y-3 text-gray-700">
                  <p><strong>Denominación:</strong> Hilary Macedo</p>
                  <p><strong>Profesión:</strong> Psicóloga Clínica</p>
                  <p><strong>Colegiación:</strong> [Número de colegiación]</p>
                  <p><strong>Domicilio:</strong> Madrid, España</p>
                  <p><strong>Email:</strong> hola@hilarymacedo.com</p>
                  <p><strong>Teléfono:</strong> +34 612 345 678</p>
                  <p><strong>Sitio web:</strong> https://hilarymacedo.com</p>
                </div>
              </div>
            </div>

            {/* Objeto */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Objeto del sitio web
              </h2>
              <div className="bg-blue-50 rounded-xl p-6">
                <p className="text-blue-800 mb-4">
                  Este sitio web tiene como finalidad proporcionar información sobre los 
                  servicios de psicología online de Hilary Macedo, facilitar la reserva 
                  de citas y ofrecer recursos educativos relacionados con la salud mental.
                </p>
                <ul className="text-blue-800 space-y-2">
                  <li>• Información sobre servicios terapéuticos</li>
                  <li>• Sistema de reserva de citas online</li>
                  <li>• Blog con artículos sobre salud mental</li>
                  <li>• Recursos y guías descargables</li>
                  <li>• Formularios de contacto</li>
                </ul>
              </div>
            </div>

            {/* Condiciones de uso */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Condiciones de uso
              </h2>
              
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-green-900 mb-3">Uso adecuado</h3>
                  <p className="text-green-800 text-sm">
                    El usuario se compromete a utilizar el sitio web de manera lícita, 
                    respetando los derechos de terceros y las normas de convivencia.
                  </p>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="font-semibold text-yellow-900 mb-3">Prohibiciones</h3>
                  <ul className="text-yellow-800 text-sm space-y-1">
                    <li>• Utilizar el sitio para fines ilegales o no autorizados</li>
                    <li>• Intentar acceder a áreas restringidas del sistema</li>
                    <li>• Transmitir virus, malware o código malicioso</li>
                    <li>• Suplantar la identidad de otros usuarios</li>
                    <li>• Realizar actividades que puedan dañar el sitio web</li>
                  </ul>
                </div>

                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="font-semibold text-red-900 mb-3">Consecuencias del mal uso</h3>
                  <p className="text-red-800 text-sm">
                    El incumplimiento de estas condiciones puede resultar en la 
                    suspensión o cancelación del acceso al sitio web, así como 
                    la adopción de medidas legales correspondientes.
                  </p>
                </div>
              </div>
            </div>

            {/* Servicios profesionales */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Servicios profesionales
              </h2>
              
              <div className="space-y-6">
                <div className="bg-terracota-50 rounded-xl p-6">
                  <h3 className="font-semibold text-terracota-900 mb-3">Naturaleza de los servicios</h3>
                  <p className="text-terracota-800 text-sm mb-4">
                    Los servicios ofrecidos son de naturaleza psicológica y terapéutica, 
                    dirigidos a personas que buscan apoyo en su bienestar mental y emocional.
                  </p>
                  <ul className="text-terracota-800 text-sm space-y-1">
                    <li>• Consulta individual online</li>
                    <li>• Acompañamiento en rupturas</li>
                    <li>• Talleres y microprogramas grupales</li>
                    <li>• Recursos educativos y guías</li>
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-900 mb-3">Limitaciones del servicio</h3>
                  <p className="text-blue-800 text-sm mb-4">
                    Es importante entender que estos servicios no sustituyen la atención 
                    médica de urgencia ni el tratamiento psiquiátrico cuando sea necesario.
                  </p>
                  <ul className="text-blue-800 text-sm space-y-1">
                    <li>• No se atienden urgencias o emergencias</li>
                    <li>• No se prescriben medicamentos</li>
                    <li>• Se deriva a otros profesionales cuando es necesario</li>
                    <li>• Se mantiene la confidencialidad profesional</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Responsabilidades */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Responsabilidades
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-green-900 mb-3">Del titular</h3>
                  <ul className="text-green-800 text-sm space-y-2">
                    <li>• Mantener la confidencialidad profesional</li>
                    <li>• Proporcionar servicios de calidad</li>
                    <li>• Cumplir con la normativa profesional</li>
                    <li>• Proteger los datos personales</li>
                    <li>• Informar sobre limitaciones del servicio</li>
                  </ul>
                </div>

                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="font-semibold text-orange-900 mb-3">Del usuario</h3>
                  <ul className="text-orange-800 text-sm space-y-2">
                    <li>• Proporcionar información veraz</li>
                    <li>• Asistir a las citas programadas</li>
                    <li>• Respetar las normas de convivencia</li>
                    <li>• Comunicar cambios relevantes</li>
                    <li>• Seguir las recomendaciones profesionales</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Propiedad intelectual */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Propiedad intelectual
              </h2>
              
              <div className="bg-purple-50 rounded-xl p-6">
                <p className="text-purple-800 mb-4">
                  Todos los contenidos de este sitio web, incluyendo textos, imágenes, 
                  diseños, código fuente y cualquier otro elemento, están protegidos por 
                  derechos de propiedad intelectual.
                </p>
                <ul className="text-purple-800 text-sm space-y-2">
                  <li>• Los contenidos son propiedad de Hilary Macedo</li>
                  <li>• Se prohíbe la reproducción sin autorización</li>
                  <li>• Se permite el uso personal y educativo</li>
                  <li>• Se respetan los derechos de terceros</li>
                  <li>• Se pueden solicitar permisos de uso</li>
                </ul>
              </div>
            </div>

            {/* Protección de datos */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Protección de datos
              </h2>
              
              <div className="bg-indigo-50 rounded-xl p-6">
                <p className="text-indigo-800 mb-4">
                  El tratamiento de datos personales se rige por la Política de Privacidad, 
                  cumpliendo con el RGPD y normativas aplicables.
                </p>
                <ul className="text-indigo-800 text-sm space-y-2">
                  <li>• Se recopilan solo datos necesarios</li>
                  <li>• Se utilizan medidas de seguridad adecuadas</li>
                  <li>• Se respetan los derechos de los usuarios</li>
                  <li>• Se mantiene la confidencialidad</li>
                  <li>• Se cumple con las normativas vigentes</li>
                </ul>
              </div>
            </div>

            {/* Limitación de responsabilidad */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Limitación de responsabilidad
              </h2>
              
              <div className="space-y-4">
                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="font-semibold text-yellow-900 mb-3">Servicios online</h3>
                  <p className="text-yellow-800 text-sm">
                    Los servicios se prestan online, por lo que la calidad puede depender 
                    de factores técnicos como la conexión a internet del usuario.
                  </p>
                </div>

                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="font-semibold text-red-900 mb-3">Emergencias</h3>
                  <p className="text-red-800 text-sm">
                    Este servicio NO atiende emergencias. En caso de crisis, se debe 
                    contactar con servicios de emergencia locales.
                  </p>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-900 mb-3">Resultados</h3>
                  <p className="text-blue-800 text-sm">
                    Los resultados pueden variar según cada persona. No se garantizan 
                    resultados específicos, aunque se trabaja con profesionalidad y ética.
                  </p>
                </div>
              </div>
            </div>

            {/* Legislación aplicable */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Legislación aplicable
              </h2>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-gray-700 mb-4">
                  Este aviso legal se rige por la legislación española y europea aplicable, 
                  incluyendo:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• Reglamento General de Protección de Datos (RGPD)</li>
                  <li>• Ley Orgánica de Protección de Datos (LOPDGDD)</li>
                  <li>• Ley de Servicios de la Sociedad de la Información (LSSI)</li>
                  <li>• Código Deontológico del Psicólogo</li>
                  <li>• Normativas específicas de cada país de residencia</li>
                </ul>
              </div>
            </div>

            {/* Contacto */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Contacto y reclamaciones
              </h2>
              
              <div className="bg-terracota-50 rounded-xl p-6">
                <p className="text-terracota-800 mb-4">
                  Para cualquier consulta, reclamación o ejercicio de derechos, 
                  puedes contactarme a través de:
                </p>
                <div className="space-y-2 text-terracota-700">
                  <p className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>hola@hilarymacedo.com</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>+34 612 345 678</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>Madrid, España</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Modificaciones */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Modificaciones
              </h2>
              <p className="text-gray-700">
                Este aviso legal puede ser modificado en cualquier momento. 
                Las modificaciones serán publicadas en esta página y, en caso 
                de cambios significativos, se notificarán a los usuarios registrados.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
