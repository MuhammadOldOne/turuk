'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar, Star, Users, Clock, Award } from 'lucide-react'
import type { Tour } from '@/types/tour'

interface SearchResultsProps {
  tours: Tour[]
  isSearchPerformed: boolean
  activeFilters?: {
    cities: string[]
    week: string | null
    classes: string[]
  }
}

export default function SearchResults({ tours, isSearchPerformed, activeFilters }: SearchResultsProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
  }

  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU')
  }

  const getClassColor = (tourClass: string) => {
    switch (tourClass) {
      case 'Эконом':
        return 'bg-blue-100 text-blue-700'
      case 'Люкс':
        return 'bg-purple-100 text-purple-700'
      case 'Премиум':
        return 'bg-gold-100 text-gold-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (!isSearchPerformed) {
    return (
      <section id="search-results" className="py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-6xl mb-6">🕌</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Доступные туры на декабрь 2025
            </h2>
            <p className="text-lg text-gray-600">
              Используйте поиск выше, чтобы найти идеальный тур для вашего паломничества
            </p>
          </motion.div>
        </div>
      </section>
    )
  }

  if (tours.length === 0) {
    return (
      <section id="search-results" className="py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-6xl mb-6">😔</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Туры не найдены
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Попробуйте изменить параметры поиска или выберите другие даты
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl transition-all"
            >
              Изменить поиск
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  const hasActiveFilters = activeFilters && (
    activeFilters.cities.length > 0 || 
    activeFilters.week || 
    activeFilters.classes.length > 0
  )

  return (
    <section id="search-results" className="py-20 bg-sand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Найдено туров: {tours.length}
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Выберите подходящий вариант для вашего паломничества
          </p>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-3 justify-center items-center mt-6">
              <span className="text-sm font-semibold text-gray-700">Активные фильтры:</span>
              
              {activeFilters.cities.map(city => (
                <span key={city} className="px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium border border-gold-300">
                  📍 {city}
                </span>
              ))}
              
              {activeFilters.week && (
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium border border-blue-300">
                  📅 {activeFilters.week}
                </span>
              )}
              
              {activeFilters.classes.map(tourClass => (
                <span key={tourClass} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium border border-purple-300">
                  🏆 {tourClass}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Tour Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getClassColor(tour.class)}`}>
                    {tour.class}
                  </span>
                  {tour.availableSeats <= 10 && (
                    <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold">
                      Осталось {tour.availableSeats} мест
                    </span>
                  )}
                </div>
              </div>

              {/* Tour Content */}
              <div className="p-6">
                {/* Header */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{tour.name}</h3>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">от</div>
                      <div className="text-2xl font-bold text-gold-600">
                        {formatPrice(tour.price)} ₽
                      </div>
                    </div>
                  </div>
                  <p className="text-green-600 font-semibold">{tour.operator}</p>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={18} className="text-gold-500" />
                    <span className="text-sm">{tour.departureCity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={18} className="text-gold-500" />
                    <span className="text-sm">{formatDate(tour.departureDate)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock size={18} className="text-gold-500" />
                    <span className="text-sm">{tour.duration} дней</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Star size={18} className="text-gold-500" fill="currentColor" />
                    <span className="text-sm">{tour.hotelRating}* отель</span>
                  </div>
                </div>

                {/* Hotel */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600 mb-1">Отель</p>
                  <p className="font-semibold text-gray-900">{tour.hotel}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {tour.description}
                </p>

                {/* Services */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Включено:</p>
                  <div className="flex flex-wrap gap-2">
                    {tour.includedServices.slice(0, 4).map((service, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-green-light text-green-accent px-3 py-1 rounded-full"
                      >
                        {service}
                      </span>
                    ))}
                    {tour.includedServices.length > 4 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                        +{tour.includedServices.length - 4} ещё
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105">
                    Забронировать
                  </button>
                  <button className="px-6 py-3 border-2 border-gold-500 text-gold-600 hover:bg-gold-50 font-semibold rounded-xl transition-all">
                    Подробнее
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

