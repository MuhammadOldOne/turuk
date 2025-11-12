'use client'

import { motion } from 'framer-motion'
import { Package, DollarSign, ShieldCheck, Star } from 'lucide-react'

const advantages = [
  {
    icon: Package,
    title: 'Все туроператоры в одном месте',
    description: 'Больше не нужно искать информацию на десятках сайтов — вся база проверенных операторов собрана на нашей платформе',
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: DollarSign,
    title: 'Актуальные цены и вылеты',
    description: 'Цены обновляются в режиме реального времени, чтобы вы всегда видели актуальную информацию',
    color: 'bg-green-light',
    iconColor: 'text-green-accent',
  },
  {
    icon: ShieldCheck,
    title: 'Без скрытых комиссий',
    description: 'Мы не берём комиссию за бронирование — наша цель помочь паломникам найти лучший тур',
    color: 'bg-gold-50',
    iconColor: 'text-gold-600',
  },
  {
    icon: Star,
    title: 'Реальные отзывы паломников',
    description: 'Читайте опыт других путешественников и делайте осознанный выбор на основе честных отзывов',
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
]

export default function Advantages() {
  return (
    <section id="advantages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Мы создаём максимально удобный сервис для паломников
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group"
            >
              <div className="bg-sand-50 rounded-3xl p-8 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Icon */}
                <div className={`w-16 h-16 ${advantage.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <advantage.icon className={advantage.iconColor} size={32} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {advantage.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-green-accent hover:bg-green-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Оставить заявку на ранний доступ
          </a>
        </motion.div>
      </div>
    </section>
  )
}
