'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Youtube, Linkedin, Heart } from 'react-icons/lu'

const footerLinks = {
  services: [
    { name: 'Consulta Individual', href: '/servicios/consulta-individual' },
    { name: 'Acompañamiento en Rupturas', href: '/servicios/acompanamiento-rupturas' },
    { name: 'Talleres Grupales', href: '/servicios/talleres-grupales' },
    { name: 'Agenda', href: '/agenda' }
  ],
  resources: [
    { name: 'Blog', href: '/recursos' },
    { name: 'Guías Gratuitas', href: '/recursos/guias' },
    { name: 'Videos', href: '/recursos/videos' },
    { name: 'Newsletter', href: '/newsletter' }
  ],
  legal: [
    { name: 'Aviso Legal', href: '/aviso-legal' },
    { name: 'Política de Privacidad', href: '/privacidad' },
    { name: 'Política de Cookies', href: '/cookies' },
    { name: 'Consentimiento Informado', href: '/consentimiento' }
  ]
}

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/hilarymacedo', icon: Instagram },
  { name: 'YouTube', href: 'https://youtube.com/@hilarymacedo', icon: Youtube },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/hilarymacedo', icon: Linkedin }
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom">
        {/* Main Footer */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-1 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-terracota-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="font-serif text-xl font-semibold">
                  Hilary Macedo
                </span>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Psicóloga especializada en dependencia emocional, rupturas y autoestima. 
                Te acompaño con herramientas claras y prácticas.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail className="w-4 h-4 text-terracota-500" />
                  <a href="mailto:hola@hilarymacedo.com" className="hover:text-white transition-colors">
                    hola@hilarymacedo.com
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone className="w-4 h-4 text-terracota-500" />
                  <a href="https://wa.me/34612345678" className="hover:text-white transition-colors">
                    +34 612 345 678
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="w-4 h-4 text-terracota-500" />
                  <span>Madrid, España</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Servicios</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Recursos</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Legal</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-terracota-500 transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              <div className="text-center md:text-right">
                <p className="text-gray-400 text-sm">
                  © 2024 Hilary Macedo. Todos los derechos reservados.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Hecho con <Heart className="w-3 h-3 inline text-red-500" /> para tu bienestar
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Crisis Banner */}
        <div className="bg-red-600 text-white py-4">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4" />
                <span className="font-medium">¿Necesitas ayuda inmediata?</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span>España: 024 (Línea de Prevención del Suicidio)</span>
                <span>•</span>
                <span>LATAM: 911 o línea local de emergencia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
