import Link from 'next/link'

export default function SimpleFooter() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-terracota-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="font-serif text-xl font-semibold">
                Hilary Macedo
              </span>
            </div>
            <p className="text-gray-300 mb-4">
              Psicóloga especializada en dependencia emocional, rupturas y autoestima. 
              Te acompaño con herramientas claras y prácticas.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📧 hola@hilarymacedo.com</p>
              <p>📱 +34 612 345 678</p>
              <p>📍 Madrid, España</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li><Link href="/servicios" className="text-gray-300 hover:text-white">Consulta Individual</Link></li>
              <li><Link href="/servicios" className="text-gray-300 hover:text-white">Acompañamiento en Rupturas</Link></li>
              <li><Link href="/servicios" className="text-gray-300 hover:text-white">Talleres Grupales</Link></li>
              <li><Link href="/agenda" className="text-gray-300 hover:text-white">Reservar Cita</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacidad" className="text-gray-300 hover:text-white">Política de Privacidad</Link></li>
              <li><Link href="/aviso-legal" className="text-gray-300 hover:text-white">Aviso Legal</Link></li>
              <li><Link href="/cookies" className="text-gray-300 hover:text-white">Política de Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Hilary Macedo. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}







