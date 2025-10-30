'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Heart, ArrowRight, CheckCircle } from 'react-icons/lu'

export default function CTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-terracota-500 to-warm-500">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-white"
        >
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Main Message */}
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold">
                Estás a un paso de comenzar tu transformación
              </h2>
              <p className="text-xl text-terracota-100 leading-relaxed">
                No tienes que hacerlo sola. Con las herramientas adecuadas y el 
                acompañamiento correcto, puedes sanar tus patrones y construir 
                relaciones más saludables.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold">Herramientas prácticas</h3>
                <p className="text-sm text-terracota-100 text-center">
                  Estrategias que puedes aplicar desde el primer día
                </p>
              </div>
              
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold">Proceso estructurado</h3>
                <p className="text-sm text-terracota-100 text-center">
                  Un camino claro hacia el cambio que buscas
                </p>
              </div>
              
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold">Acompañamiento personalizado</h3>
                <p className="text-sm text-terracota-100 text-center">
                  Sesiones adaptadas a tus necesidades específicas
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/agenda"
                className="bg-white text-terracota-600 hover:bg-terracota-50 font-medium py-4 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Reservar mi primera sesión</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link
                href="/guia-gratuita"
                className="border-2 border-white text-white hover:bg-white hover:text-terracota-600 font-medium py-4 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Descargar guía gratuita</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-terracota-100 mt-12">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Confidencialidad garantizada</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Pago seguro</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Disponible online</span>
              </div>
            </div>

            {/* Final Message */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-12 p-6 bg-white/10 rounded-xl backdrop-blur-sm"
            >
              <p className="text-lg font-medium">
                "El cambio comienza cuando decides que tu bienestar es una prioridad. 
                Yo te acompaño en ese proceso."
              </p>
              <p className="text-sm text-terracota-100 mt-2">
                — Hilary Macedo
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
