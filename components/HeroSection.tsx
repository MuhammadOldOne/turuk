'use client'

import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useState } from 'react'
import type { City, TourClass } from '@/types/tour'
import MultiSelectCity from './MultiSelectCity'
import DateRangePicker from './DateRangePicker'
import MultiSelectClass from './MultiSelectClass'

interface DateRange {
  start: Date | null
  end: Date | null
}

interface HeroSectionProps {
  onSearch: (cities: City[], dateRange: DateRange, classes: TourClass[]) => void
  availableDates: string[]
}

export default function HeroSection({ onSearch, availableDates }: HeroSectionProps) {
  const [selectedCities, setSelectedCities] = useState<City[]>([])
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange>({ start: null, end: null })
  const [selectedClasses, setSelectedClasses] = useState<TourClass[]>([])

  const cities: City[] = ['Москва', 'Махачкала', 'Грозный', 'Казань']
  const tourClasses: TourClass[] = ['Эконом', 'Комфорт', 'Люкс', 'Премиум', 'Всё включено', 'СТАНДАРТ']

  const handleSearch = () => {
    onSearch(selectedCities, selectedDateRange, selectedClasses)
    // Прокрутка к результатам
    const resultsSection = document.getElementById('search-results')
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/0_0.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Найди свой тур на
            <br />
            <span className="text-gold-400">Умру и Хадж</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Сравнивай туры от лучших операторов и выбирай идеальный вариант для паломничества
          </p>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Город вылета - Мультиселект */}
                <MultiSelectCity
                  selectedCities={selectedCities}
                  onChange={setSelectedCities}
                  cities={cities}
                />

                {/* Диапазон дат */}
                <DateRangePicker
                  selectedRange={selectedDateRange}
                  onChange={setSelectedDateRange}
                  availableDates={availableDates}
                />

                {/* Класс тура - Мультиселект */}
                <MultiSelectClass
                  selectedClasses={selectedClasses}
                  onChange={setSelectedClasses}
                  tourClasses={tourClasses}
                />
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="w-full px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Search size={20} />
                <span>Найти туры</span>
              </button>

              {/* Active filters indicator */}
              {(selectedCities.length > 0 || selectedDateRange.start || selectedClasses.length > 0) && (
                <div className="mt-4 text-center text-sm text-gray-600">
                  Активных фильтров: {selectedCities.length + (selectedDateRange.start ? 1 : 0) + selectedClasses.length}
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-12"
          >
            <a
              href="#search-results"
              className="inline-block text-white hover:text-gold-300 transition-colors"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-sm font-medium">Смотреть туры</span>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.div>
              </div>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
