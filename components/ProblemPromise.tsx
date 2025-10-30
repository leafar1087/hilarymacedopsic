'use client'

import { motion } from 'framer-motion'
import { Heart, Shield, Lightbulb, ArrowRight } from 'react-icons/lu'

const problems = [
  {
    icon: Heart,
    title: 'Dependencia emocional',
    description: 'Sientes que no puedes estar sin esa persona, que tu felicidad depende de otros'
  },
  {
    icon: Shield,
    title: 'Dificultad para poner límites',
    description: 'Te cuesta decir "no", te sientes culpable cuando priorizas tus necesidades'
  },
  {
    icon: Lightbulb,
    title: 'Patrones que se repiten',
    description: 'Sientes que siempre caes en las mismas situaciones y relaciones tóxicas'
  }
]

const promises = [
  'Herramientas prácticas para identificar y romper patrones tóxicos',
  'Estrategias claras para poner límites saludables y mantenerlos',
  'Proceso guiado para sanar dependencias y construir autoestima real',
  'Acompañamiento personalizado basado en evidencia científica'
]

export default function ProblemPromise() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                Si te sientes identificada con esto...
              </h2>
              <p className="text-lg text-gray-600">
                No estás sola. Muchas personas experimentan estos patrones y es posible cambiarlos.
              </p>
            </div>

            <div className="space-y-6">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-4 rounded-lg bg-red-50 border border-red-100"
                >
                  <problem.icon className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{problem.title}</h3>
                    <p className="text-gray-600">{problem.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Promises */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                Te ofrezco...
              </h2>
              <p className="text-lg text-gray-600">
                Un proceso estructurado y basado en evidencia para que puedas transformar tu vida.
              </p>
            </div>

            <div className="space-y-4">
              {promises.map((promise, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-4 rounded-lg bg-green-50 border border-green-100"
                >
                  <ArrowRight className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 font-medium">{promise}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-terracota-50 rounded-xl p-6 border border-terracota-100"
            >
              <p className="text-terracota-800 font-medium text-center">
                "No es magia, es trabajo consciente y herramientas que funcionan"
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
