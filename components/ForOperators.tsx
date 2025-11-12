'use client'

import { motion } from 'framer-motion'
import { Users, TrendingUp, Globe, Zap } from 'lucide-react'

const benefits = [
  {
    icon: Users,
    text: 'Доступ к тысячам потенциальных клиентов',
  },
  {
    icon: TrendingUp,
    text: 'Увеличение продаж до 40%',
  },
  {
    icon: Globe,
    text: 'Современная витрина для ваших туров',
  },
  {
    icon: Zap,
    text: 'Простая интеграция и управление',
  },
]

export default function ForOperators() {
  return (
    <section id="for-operators" className="py-20 bg-gradient-to-br from-sand-100 to-gold-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-gold-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Для туроператоров
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Станьте частью крупнейшей платформы для паломников
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Присоединяйтесь к экосистеме, где ваши туры увидят тысячи заинтересованных клиентов. 
              Мы помогаем туроператорам расширить охват и упростить процесс продаж.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                    <benefit.icon className="text-gold-600" size={24} />
                  </div>
                  <p className="text-gray-700 font-medium">{benefit.text}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <a
                href="#contact"
                className="inline-block px-10 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Стать партнёром
              </a>
              <p className="text-sm text-gray-500 mt-4">
                Заполните форму и наша команда свяжется с вами в течение 24 часов
              </p>
            </motion.div>
          </motion.div>

          {/* Right column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <div className="space-y-6">
                {/* Mock dashboard */}
                <div className="border-b pb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-full"></div>
                    <div>
                      <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded w-24"></div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-light rounded-2xl p-6">
                    <div className="text-3xl font-bold text-green-accent mb-1">2,450</div>
                    <div className="text-sm text-gray-600">Просмотров</div>
                  </div>
                  <div className="bg-gold-50 rounded-2xl p-6">
                    <div className="text-3xl font-bold text-gold-600 mb-1">127</div>
                    <div className="text-sm text-gray-600">Заявок</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-sand-50 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-gold-400 rounded-full opacity-20"
            ></motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-accent rounded-full opacity-20"
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
