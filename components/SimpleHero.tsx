import Link from 'next/link'

export default function SimpleHero() {
  return (
    <section className="bg-gradient-to-br from-terracota-50 to-warm-50 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight">
                Eliges cuidar de ti.{' '}
                <span className="text-terracota-500">Yo te acompaño</span>{' '}
                con claridad y evidencia.
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Asesoría psicológica online para dependencia emocional, rupturas, 
                autoestima y ansiedad. Herramientas claras y prácticas para que 
                recuperes tu centro y sanes tus relaciones.
              </p>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-1">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                <span className="text-sm text-gray-600 ml-2">4.9/5</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <span className="text-sm">+200 personas acompañadas</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/agenda"
                className="bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                Reservar sesión
              </Link>
              
              <Link
                href="/guia-gratuita"
                className="bg-white hover:bg-gray-50 text-terracota-500 border-2 border-terracota-500 font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                Descargar guía gratuita
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Disponible online</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>España y LATAM</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Pago seguro</span>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="w-full h-[500px] lg:h-[600px] bg-gradient-to-br from-terracota-200 to-warm-200 rounded-2xl shadow-xl flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-bold text-terracota-500">H</span>
                </div>
                <p className="text-lg font-medium">Hilary Macedo</p>
                <p className="text-sm">Psicóloga Online</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}







