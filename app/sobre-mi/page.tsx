import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sobre mí - Hilary Macedo | Psicóloga Online',
  description: 'Conoce a Hilary Macedo, psicóloga especializada en dependencia emocional, rupturas y autoestima. Formación, enfoque y valores profesionales.',
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-terracota-50 to-warm-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
              Soy Hilary Macedo
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Psicóloga clínica especializada en dependencia emocional, rupturas y 
              autoestima. Te acompaño con herramientas claras y prácticas para que 
              recuperes tu centro y sanes tus relaciones.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/agenda"
                className="bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                Reservar sesión
              </Link>
              <Link
                href="/contacto"
                className="bg-white hover:bg-gray-50 text-terracota-500 border-2 border-terracota-500 font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                Contactar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* My Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                Mi historia y enfoque
              </h2>
              <p className="text-xl text-gray-600">
                Cada persona tiene una historia única, y la mía me llevó a especializarme 
                en acompañar a otras en su proceso de sanación.
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Mi camino en la psicología comenzó con una curiosidad profunda por entender 
                cómo las personas construimos nuestras relaciones y cómo podemos sanar patrones 
                que nos limitan. A lo largo de los años, he visto cómo la dependencia emocional 
                y las dificultades para poner límites afectan profundamente la vida de las personas.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Mi enfoque se basa en la evidencia científica, pero siempre desde un lugar 
                humano y empático. Creo que cada persona tiene la capacidad de cambiar y 
                sanar, pero necesita las herramientas adecuadas y el acompañamiento correcto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formation & Specialization */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                  Formación y especialización
                </h2>
                <p className="text-xl text-gray-600">
                  Mi formación académica y experiencia clínica me han preparado para 
                  acompañarte en tu proceso de cambio.
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">Formación académica</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Licenciatura en Psicología</li>
                    <li>• Máster en Terapia Cognitivo-Conductual</li>
                    <li>• Especialización en Terapia de Aceptación y Compromiso (ACT)</li>
                    <li>• Formación continua en dependencia emocional y trauma</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">Especialización</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Dependencia emocional y relaciones tóxicas</li>
                    <li>• Procesos de duelo y rupturas</li>
                    <li>• Autoestima y límites saludables</li>
                    <li>• Ansiedad y patrones de pensamiento</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Mi metodología
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-gray-900">Enfoque integrador</h4>
                      <p className="text-sm text-gray-600">
                        Combino diferentes enfoques terapéuticos según tus necesidades
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-gray-900">Herramientas prácticas</h4>
                      <p className="text-sm text-gray-600">
                        Te doy estrategias que puedes aplicar desde el primer día
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-gray-900">Basado en evidencia</h4>
                      <p className="text-sm text-gray-600">
                        Utilizo técnicas respaldadas por la investigación científica
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-gray-900">Acompañamiento personalizado</h4>
                      <p className="text-sm text-gray-600">
                        Cada proceso se adapta a tu situación y objetivos específicos
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Ethics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                Mis valores y compromiso
              </h2>
              <p className="text-xl text-gray-600">
                Mi trabajo se basa en principios éticos sólidos y un compromiso 
                genuino con tu bienestar.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-terracota-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Confidencialidad</h3>
                  <p className="text-gray-600">
                    Todo lo que compartas conmigo queda bajo estricta confidencialidad. 
                    Tu privacidad es sagrada y está protegida por el secreto profesional.
                  </p>
                </div>

                <div className="bg-warm-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Respeto por tu proceso</h3>
                  <p className="text-gray-600">
                    Cada persona tiene su ritmo. Te acompaño sin juzgar, respetando 
                    tu tiempo y tus decisiones.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-beige-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Profesionalidad</h3>
                  <p className="text-gray-600">
                    Mantengo los más altos estándares éticos y profesionales. 
                    Mi formación continua me permite ofrecerte el mejor servicio.
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Límites claros</h3>
                  <p className="text-gray-600">
                    No atiendo urgencias ni emergencias. Si necesitas ayuda inmediata, 
                    te derivaré a los recursos apropiados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-terracota-500 to-warm-500">
        <div className="container mx-auto px-4 text-center text-white">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold">
              ¿Lista para comenzar tu proceso?
            </h2>
            <p className="text-xl text-terracota-100">
              Reserva una consulta inicial para que podamos conocernos y definir 
              juntas el mejor camino para ti.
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
                Contactar
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}