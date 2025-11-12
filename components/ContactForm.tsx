'use client'

import { motion } from 'framer-motion'
import { Mail, MessageSquare, User, Send, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Здесь можно добавить интеграцию с EmailJS
    // Пример: emailjs.send('service_id', 'template_id', formData, 'user_id')
    
    // Симуляция отправки
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      
      setTimeout(() => {
        setIsSubmitted(false)
      }, 5000)
    }, 1500)
  }

  const socialLinks = [
    {
      name: 'Telegram',
      icon: MessageCircle,
      url: '#',
      color: 'bg-blue-500',
    },
    {
      name: 'Instagram',
      icon: '📷',
      url: '#',
      color: 'bg-pink-500',
    },
    {
      name: 'WhatsApp',
      icon: '💬',
      url: '#',
      color: 'bg-green-500',
    },
  ]

  return (
    <section id="contact" className="py-20 bg-sand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Свяжитесь с нами
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Есть вопросы или предложения? Мы всегда рады обратной связи
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-light rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="text-green-accent" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Спасибо за обращение!
                  </h3>
                  <p className="text-gray-600">
                    Мы получили ваше сообщение и свяжемся с вами в ближайшее время.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Имя
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold-400 focus:outline-none transition-colors"
                        placeholder="Введите ваше имя"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold-400 focus:outline-none transition-colors"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Сообщение
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 text-gray-400" size={20} />
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold-400 focus:outline-none transition-colors resize-none"
                        placeholder="Расскажите, чем мы можем вам помочь..."
                      />
                    </div>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Отправить сообщение
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Info card */}
            <div className="bg-gradient-to-br from-gold-50 to-sand-100 rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Остались вопросы?
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Мы работаем над запуском платформы и будем рады услышать ваше мнение. 
                Свяжитесь с нами любым удобным способом.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <Mail className="text-gold-600" size={20} />
                  </div>
                  <span className="font-medium">info@hajjumrahhub.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <MessageCircle className="text-gold-600" size={20} />
                  </div>
                  <span className="font-medium">@hajjumrahhub</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Следите за нами
              </h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-3 px-6 py-3 ${social.color} text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all`}
                  >
                    {typeof social.icon === 'string' ? (
                      <span className="text-xl">{social.icon}</span>
                    ) : (
                      <social.icon size={20} />
                    )}
                    <span>{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* CTA Box */}
            <div className="bg-green-light rounded-3xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Хотите стать партнёром?
              </h3>
              <p className="text-gray-700 mb-6">
                Заполните форму выше, указав "Партнёрство" в сообщении
              </p>
              <div className="inline-flex items-center gap-2 text-green-accent font-semibold">
                <span>Или напишите напрямую</span>
                <span>→</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
