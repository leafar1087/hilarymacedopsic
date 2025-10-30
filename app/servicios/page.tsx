import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Servicios - Hilary Macedo | Psicóloga Online',
  description: 'Consulta individual, acompañamiento en rupturas, talleres grupales. Servicios de psicología online para dependencia emocional, autoestima y ansiedad.',
}

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-terracota-50 to-warm-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
              Servicios que te acompañan
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Cada servicio está diseñado para darte herramientas prácticas y un proceso 
              claro hacia el cambio que buscas. Elige el que mejor se adapte a tu situación.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/agenda"
                className="bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                Reservar consulta inicial
              </Link>
              <Link
                href="/contacto"
                className="bg-white hover:bg-gray-50 text-terracota-500 border-2 border-terracota-500 font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                ¿Necesitas ayuda para elegir?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Consulta Individual */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-terracota-200 hover:border-terracota-400 transition-colors">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-terracota-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💙</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Consulta Individual</h3>
                <p className="text-sm text-gray-600">Sesión de 50 minutos</p>
                <div className="text-2xl font-bold text-gray-900">80€</div>
                <p className="text-gray-600 text-sm">
                  Sesiones personalizadas para trabajar dependencia emocional, 
                  ansiedad y autoestima con herramientas prácticas.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Análisis de patrones personales</li>
                  <li>• Herramientas para límites saludables</li>
                  <li>• Estrategias de autoestima</li>
                  <li>• Seguimiento personalizado</li>
                </ul>
                <Link
                  href="/agenda"
                  className="block w-full bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                >
                  Reservar
                </Link>
              </div>
            </div>

            {/* Acompañamiento en Rupturas */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-warm-200 hover:border-warm-400 transition-colors">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-warm-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💚</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Acompañamiento en Rupturas</h3>
                <p className="text-sm text-gray-600">Proceso completo</p>
                <div className="text-2xl font-bold text-gray-900">450€</div>
                <p className="text-gray-600 text-sm">
                  Proceso guiado de 6-8 sesiones para sanar rupturas, cerrar ciclos 
                  y reconstruir tu vida después de una relación.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Proceso de duelo saludable</li>
                  <li>• Reconexión con tu identidad</li>
                  <li>• Herramientas de autocuidado</li>
                  <li>• Plan de reconstrucción personal</li>
                </ul>
                <Link
                  href="/agenda"
                  className="block w-full bg-warm-500 hover:bg-warm-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                >
                  Reservar
                </Link>
              </div>
            </div>

            {/* Talleres Grupales */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-beige-200 hover:border-beige-400 transition-colors">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-beige-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💜</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Talleres y Microprogramas</h3>
                <p className="text-sm text-gray-600">Grupal online</p>
                <div className="text-2xl font-bold text-gray-900">120€</div>
                <p className="text-gray-600 text-sm">
                  Talleres temáticos de 2-4 semanas para trabajar aspectos específicos 
                  en un entorno de apoyo mutuo.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Temas específicos y prácticos</li>
                  <li>• Comunidad de apoyo</li>
                  <li>• Materiales descargables</li>
                  <li>• Sesiones grupales semanales</li>
                </ul>
                <Link
                  href="/agenda"
                  className="block w-full bg-beige-500 hover:bg-beige-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                >
                  Reservar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
              ¿Por qué elegir mis servicios?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada servicio está diseñado con base en evidencia científica y años de 
              experiencia acompañando a personas en procesos de cambio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-terracota-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-3xl">💙</span>
              </div>
              <h3 className="font-semibold text-gray-900">Enfoque humanizado</h3>
              <p className="text-sm text-gray-600">
                Te acompaño desde la empatía y el respeto por tu proceso único
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="font-semibold text-gray-900">Basado en evidencia</h3>
              <p className="text-sm text-gray-600">
                Utilizo técnicas respaldadas por la investigación científica
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-beige-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="font-semibold text-gray-900">Herramientas prácticas</h3>
              <p className="text-sm text-gray-600">
                Te doy estrategias que puedes aplicar desde el primer día
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-3xl">👥</span>
              </div>
              <h3 className="font-semibold text-gray-900">Acompañamiento personalizado</h3>
              <p className="text-sm text-gray-600">
                Cada proceso se adapta a tus necesidades específicas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
                Preguntas frecuentes
              </h2>
              <p className="text-xl text-gray-600">
                Resuelvo las dudas más comunes sobre mis servicios
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Cómo sé cuál servicio es mejor para mí?
                </h3>
                <p className="text-gray-600">
                  Te recomiendo comenzar con una consulta inicial gratuita de 15 minutos. 
                  En esa conversación podremos identificar juntas cuál es el mejor camino 
                  para tu situación específica.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Cuántas sesiones necesito?
                </h3>
                <p className="text-gray-600">
                  Depende de tu situación específica. Algunas personas ven cambios significativos 
                  en 4-6 sesiones, mientras que otras necesitan un proceso más largo. 
                  Lo importante es que vayamos evaluando el progreso juntas.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Cómo funcionan las sesiones online?
                </h3>
                <p className="text-gray-600">
                  Las sesiones se realizan por videollamada en una plataforma segura y confidencial. 
                  Solo necesitas un lugar privado, buena conexión a internet y ganas de trabajar 
                  en tu proceso.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  ¿Atiendes fuera de España?
                </h3>
                <p className="text-gray-600">
                  Sí, atiendo a personas de Latinoamérica. Las sesiones se adaptan a tu zona 
                  horaria y utilizamos plataformas de pago internacionales para facilitar 
                  el proceso.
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
              Reserva una consulta inicial gratuita para que podamos conocernos 
              y definir juntas el mejor camino para ti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/agenda"
                className="bg-white text-terracota-600 hover:bg-terracota-50 font-medium py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Reservar consulta inicial
              </Link>
              <Link
                href="/contacto"
                className="border-2 border-white text-white hover:bg-white hover:text-terracota-600 font-medium py-4 px-8 rounded-lg transition-colors duration-200"
              >
                ¿Tienes dudas?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}