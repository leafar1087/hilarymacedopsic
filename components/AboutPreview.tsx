'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Award, Users, Heart } from 'react-icons/lu'

export default function AboutPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-[500px] lg:h-[600px]">
              <Image
                src="/images/hilary-about.jpg"
                alt="Hilary Macedo - Psicóloga"
                fill
                className="object-cover rounded-2xl shadow-xl"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-terracota-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-terracota-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">+200</p>
                    <p className="text-sm text-gray-600">personas acompañadas</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                Soy Hilary Macedo
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Psicóloga clínica especializada en dependencia emocional, rupturas y 
                autoestima. Te acompaño con herramientas claras y prácticas para que 
                recuperes tu centro y sanes tus relaciones.
              </p>
            </div>

            {/* Approach */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Mi enfoque
              </h3>
              <p className="text-gray-600">
                Trabajo desde una perspectiva integradora, combinando terapia cognitivo-conductual, 
                terapia de aceptación y compromiso (ACT), y enfoques humanistas. Mi objetivo es 
                darte herramientas prácticas que puedas aplicar desde el primer día.
              </p>
            </div>

            {/* Credentials */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Award className="w-6 h-6 text-terracota-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Formación</h4>
                  <p className="text-sm text-gray-600">
                    Licenciada en Psicología, especialización en terapia cognitivo-conductual
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Heart className="w-6 h-6 text-terracota-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Especialización</h4>
                  <p className="text-sm text-gray-600">
                    Dependencia emocional, rupturas, autoestima y relaciones saludables
                  </p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="bg-terracota-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Mis valores</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Enfoque basado en evidencia científica</li>
                <li>• Herramientas prácticas y aplicables</li>
                <li>• Respeto por tu proceso y ritmo</li>
                <li>• Confidencialidad y profesionalidad</li>
              </ul>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/sobre-mi"
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <span>Conóceme más</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link
                href="/agenda"
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <span>Reservar sesión</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
