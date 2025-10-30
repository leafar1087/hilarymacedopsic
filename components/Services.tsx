'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, Users, BookOpen, Clock, Euro, ArrowRight } from 'react-icons/lu'

const services = [
  {
    id: 'consulta-individual',
    title: 'Consulta Individual Online',
    subtitle: 'Dependencia emocional, ansiedad, autoestima',
    description: 'Sesiones personalizadas de 50 minutos para trabajar tus patrones y desarrollar herramientas prácticas.',
    duration: '50 min',
    format: 'Videollamada',
    price: '80',
    currency: 'EUR',
    features: [
      'Análisis de patrones personales',
      'Herramientas para límites saludables',
      'Estrategias de autoestima',
      'Seguimiento personalizado'
    ],
    icon: Heart,
    color: 'terracota',
    popular: true
  },
  {
    id: 'acompanamiento-rupturas',
    title: 'Acompañamiento en Rupturas',
    subtitle: 'Cierre de ciclos y sanación',
    description: 'Proceso guiado para sanar rupturas, cerrar ciclos y reconstruir tu vida después de una relación.',
    duration: '6-8 sesiones',
    format: 'Paquete completo',
    price: '450',
    currency: 'EUR',
    features: [
      'Proceso de duelo saludable',
      'Reconexión con tu identidad',
      'Herramientas de autocuidado',
      'Plan de reconstrucción personal'
    ],
    icon: Users,
    color: 'warm',
    popular: false
  },
  {
    id: 'talleres-grupales',
    title: 'Talleres y Microprogramas',
    subtitle: 'Aprendizaje grupal y comunidad',
    description: 'Talleres temáticos y microprogramas para trabajar aspectos específicos en un entorno de apoyo mutuo.',
    duration: '2-4 semanas',
    format: 'Grupal online',
    price: '120',
    currency: 'EUR',
    features: [
      'Temas específicos y prácticos',
      'Comunidad de apoyo',
      'Materiales descargables',
      'Sesiones grupales semanales'
    ],
    icon: BookOpen,
    color: 'beige',
    popular: false
  }
]

export default function Services() {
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
            Servicios que te acompañan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cada servicio está diseñado para darte herramientas prácticas y un proceso claro 
            hacia el cambio que buscas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`card relative ${
                service.popular 
                  ? 'ring-2 ring-terracota-500 shadow-xl' 
                  : 'hover:shadow-xl'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-terracota-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Más popular
                  </span>
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    service.color === 'terracota' ? 'bg-terracota-100' :
                    service.color === 'warm' ? 'bg-warm-100' :
                    'bg-beige-100'
                  }`}>
                    <service.icon className={`w-6 h-6 ${
                      service.color === 'terracota' ? 'text-terracota-500' :
                      service.color === 'warm' ? 'text-warm-500' :
                      'text-beige-500'
                    }`} />
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-terracota-600 font-medium">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600">
                  {service.description}
                </p>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Users className="w-4 h-4" />
                    <span>{service.format}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-terracota-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="border-t pt-4">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-gray-900">
                      {service.price}
                    </span>
                    <span className="text-gray-500">{service.currency}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {service.id === 'consulta-individual' ? 'Por sesión' : 'Precio total'}
                  </p>
                </div>

                {/* CTA */}
                <Link
                  href={`/servicios/${service.id}`}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
                    service.popular
                      ? 'bg-terracota-500 hover:bg-terracota-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <span>Ver detalles</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              ¿No estás segura de cuál elegir?
            </h3>
            <p className="text-gray-600 mb-6">
              Reserva una consulta inicial gratuita de 15 minutos para que podamos 
              identificar juntas cuál es el mejor camino para ti.
            </p>
            <Link
              href="/agenda"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Consulta inicial gratuita</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
