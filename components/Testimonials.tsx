'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'react-icons/lu'

const testimonials = [
  {
    id: 1,
    name: 'María G.',
    location: 'Madrid, España',
    text: 'Hilary me ayudó a entender mis patrones de dependencia emocional. Después de 6 sesiones, pude poner límites saludables en mi relación y recuperar mi autoestima. Su enfoque es muy práctico y las herramientas que me dio las uso todos los días.',
    rating: 5,
    service: 'Consulta Individual'
  },
  {
    id: 2,
    name: 'Ana L.',
    location: 'Lima, Perú',
    text: 'El proceso de acompañamiento en mi ruptura fue fundamental. Hilary me guió paso a paso para cerrar ese ciclo de manera saludable. Ahora me siento más fuerte y con más claridad sobre lo que quiero en mis relaciones.',
    rating: 5,
    service: 'Acompañamiento en Rupturas'
  },
  {
    id: 3,
    name: 'Carmen M.',
    location: 'Bogotá, Colombia',
    text: 'Los talleres grupales fueron una experiencia increíble. Poder compartir con otras mujeres que pasaban por situaciones similares y tener las herramientas de Hilary me ayudó mucho. Se nota que sabe de lo que habla.',
    rating: 5,
    service: 'Talleres Grupales'
  }
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
            Lo que dicen las personas que he acompañado
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cada testimonio es real y representa el trabajo conjunto hacia el cambio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-6">
                <div className="w-8 h-8 bg-terracota-100 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-terracota-500" />
                </div>
              </div>

              <div className="space-y-6">
                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 leading-relaxed">
                  "{testimonial.text}"
                </blockquote>

                {/* Author Info */}
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-terracota-600 font-medium">
                        {testimonial.service}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-terracota-500 mb-2">4.9/5</div>
                <p className="text-sm text-gray-600">Valoración promedio</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-terracota-500 mb-2">+200</div>
                <p className="text-sm text-gray-600">Personas acompañadas</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-terracota-500 mb-2">95%</div>
                <p className="text-sm text-gray-600">Recomiendan mis servicios</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            ¿Lista para comenzar tu proceso de cambio?
          </p>
          <a
            href="/agenda"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Reservar mi primera sesión</span>
            <Star className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
