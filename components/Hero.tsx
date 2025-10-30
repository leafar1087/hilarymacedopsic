'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiCalendar, HiDownload, HiStar, HiUsers } from 'react-icons/hi2'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="hero-bg min-h-screen flex items-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-terracota-500 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-warm-500 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-terracota-300 rounded-full"></div>
      </div>

      <div className="container-custom section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight">
                Eliges cuidar de ti.{' '}
                <span className="text-gradient">Yo te acompaño</span>{' '}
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
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
                <span className="text-sm text-gray-600 ml-2">4.9/5</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <HiUsers className="w-5 h-5" />
                <span className="text-sm">+200 personas acompañadas</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/agenda"
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2"
              >
                <HiCalendar className="w-5 h-5" />
                <span>Reservar sesión</span>
              </Link>
              
              <Link
                href="/guia-gratuita"
                className="btn-secondary text-lg px-8 py-4 flex items-center justify-center space-x-2"
              >
                <HiDownload className="w-5 h-5" />
                <span>Descargar guía gratuita</span>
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
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-[600px] lg:h-[700px]">
              <Image
                src="/images/hilary-macedo-hero.jpg"
                alt="Hilary Macedo - Psicóloga Online"
                fill
                className="object-cover rounded-2xl shadow-2xl"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-terracota-100 rounded-full flex items-center justify-center">
                    <HiCalendar className="w-6 h-6 text-terracota-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Sesión disponible</p>
                    <p className="text-sm text-gray-600">Próxima cita: Mañana 10:00</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-terracota-500 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-terracota-500 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}
