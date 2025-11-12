'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'О нас', href: '#about' },
      { name: 'Как это работает', href: '#how-it-works' },
      { name: 'Контакты', href: '#contact' },
    ],
    partners: [
      { name: 'Для туроператоров', href: '#for-operators' },
      { name: 'Стать партнёром', href: '#contact' },
      { name: 'API документация', href: '#' },
    ],
    legal: [
      { name: 'Политика конфиденциальности', href: '#' },
      { name: 'Условия использования', href: '#' },
      { name: 'Правовая информация', href: '#' },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">🕌</span>
              </div>
              <span className="text-xl font-bold">Hajj & Umrah Hub</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Современная платформа для сравнения и выбора туров на Умру и Хадж.
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <span>Сделано с</span>
              <Heart className="text-red-500" size={16} fill="currentColor" />
              <span>для паломников</span>
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="text-lg font-bold mb-4">Компания</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Partners Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-lg font-bold mb-4">Партнёрам</h3>
            <ul className="space-y-3">
              {footerLinks.partners.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h3 className="text-lg font-bold mb-4">Правовая информация</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-8"></div>

        {/* Bottom footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Hajj & Umrah Travel Hub. Все права защищены.
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors"
              aria-label="Telegram"
            >
              <span>📱</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <span>📷</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors"
              aria-label="WhatsApp"
            >
              <span>💬</span>
            </a>
          </div>
        </motion.div>

        {/* MVP Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <div className="inline-block bg-gold-500/10 border border-gold-500/30 text-gold-400 px-4 py-2 rounded-full text-sm font-semibold">
            🚀 MVP версия — скоро запуск!
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
