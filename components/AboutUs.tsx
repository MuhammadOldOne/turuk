'use client'

import { motion } from 'framer-motion'
import { Target, Heart, Users as UsersIcon } from 'lucide-react'

const team = [
  {
    role: 'Product Manager',
    name: 'Команда продукта',
    description: 'Создаём удобный сервис для паломников',
    icon: Target,
  },
  {
    role: 'PR & Marketing',
    name: 'Команда маркетинга',
    description: 'Рассказываем о платформе миру',
    icon: Heart,
  },
  {
    role: 'Backend Development',
    name: 'Команда разработки',
    description: 'Строим надёжную технологию',
    icon: UsersIcon,
  },
]

export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            О проекте
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            <strong className="text-gold-600">Hajj & Umrah Travel Hub</strong> — это современная платформа, 
            которая объединяет все предложения туроператоров в одном месте. Наша миссия — сделать процесс 
            планирования паломничества прозрачным, удобным и доступным для каждого мусульманина.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-gradient-to-br from-gold-50 to-sand-50 rounded-3xl p-8 md:p-12 mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gold-600 mb-2">1000+</div>
              <div className="text-gray-600">Туров в каталоге</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-accent mb-2">50+</div>
              <div className="text-gray-600">Партнёров-операторов</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold-600 mb-2">24/7</div>
              <div className="text-gray-600">Поддержка</div>
            </div>
          </div>
        </motion.div>

        {/* Team */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Наша команда
            </h3>
            <p className="text-gray-600">
              Профессионалы, работающие над созданием лучшего сервиса
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="bg-sand-50 rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Icon/Avatar */}
                  <div className="w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <member.icon className="text-white" size={36} />
                  </div>

                  {/* Content */}
                  <div className="inline-block bg-white px-4 py-1 rounded-full text-sm font-semibold text-gold-600 mb-3">
                    {member.role}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {member.name}
                  </h4>
                  <p className="text-gray-600">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-green-light rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Наши ценности
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Мы верим в прозрачность, честность и уважение к каждому паломнику. 
              Наша цель — не просто создать платформу, а построить доверительные 
              отношения с нашими пользователями и партнёрами.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
