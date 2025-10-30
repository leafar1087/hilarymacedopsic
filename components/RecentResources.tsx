'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight, BookOpen, Play, Download } from 'react-icons/lu'

const resources = [
  {
    id: 1,
    title: 'Cómo identificar la dependencia emocional: 5 señales clave',
    excerpt: 'Aprende a reconocer los patrones de dependencia emocional en tus relaciones y cómo comenzar a cambiarlos.',
    type: 'Artículo',
    category: 'Dependencia emocional',
    readTime: '8 min',
    publishDate: '2024-01-15',
    image: '/images/articulo-dependencia.jpg',
    icon: BookOpen,
    color: 'terracota'
  },
  {
    id: 2,
    title: 'Guía práctica para poner límites saludables',
    excerpt: 'Una guía paso a paso para aprender a decir "no" sin sentirte culpable y proteger tu bienestar emocional.',
    type: 'Guía PDF',
    category: 'Límites',
    readTime: '15 min',
    publishDate: '2024-01-10',
    image: '/images/guia-limites.jpg',
    icon: Download,
    color: 'warm'
  },
  {
    id: 3,
    title: 'Sanar después de una ruptura: el proceso completo',
    excerpt: 'Video donde explico las fases del duelo en una ruptura y las herramientas para sanar de manera saludable.',
    type: 'Video',
    category: 'Rupturas',
    readTime: '12 min',
    publishDate: '2024-01-08',
    image: '/images/video-ruptura.jpg',
    icon: Play,
    color: 'beige'
  }
]

export default function RecentResources() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
            Recursos recientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Artículos, guías y videos con herramientas prácticas para tu crecimiento personal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Image */}
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <Image
                    src={resource.image}
                    alt={resource.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Type Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                    resource.color === 'terracota' ? 'bg-terracota-100 text-terracota-700' :
                    resource.color === 'warm' ? 'bg-warm-100 text-warm-700' :
                    'bg-beige-100 text-beige-700'
                  }`}>
                    {resource.type}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  {/* Category */}
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      resource.color === 'terracota' ? 'bg-terracota-500' :
                      resource.color === 'warm' ? 'bg-warm-500' :
                      'bg-beige-500'
                    }`}></div>
                    <span className="text-sm text-gray-500">{resource.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-terracota-600 transition-colors duration-200">
                    {resource.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {resource.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{resource.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(resource.publishDate).toLocaleDateString('es-ES', { 
                          day: 'numeric', 
                          month: 'short' 
                        })}</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={`/recursos/${resource.id}`}
                    className="flex items-center space-x-2 text-terracota-600 hover:text-terracota-700 font-medium text-sm group-hover:translate-x-1 transition-transform duration-200"
                  >
                    <span>Leer más</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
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
          <div className="bg-terracota-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              ¿Quieres más recursos?
            </h3>
            <p className="text-gray-600 mb-6">
              Suscríbete a mi newsletter y recibe contenido exclusivo, 
              herramientas prácticas y actualizaciones sobre mis servicios.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-terracota-500 focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">
                Suscribirse
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Sin spam. Cancela cuando quieras.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
