'use client'

import { useState, useRef, useEffect } from 'react'
import { MapPin, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { City } from '@/types/tour'

interface MultiSelectCityProps {
  selectedCities: City[]
  onChange: (cities: City[]) => void
  cities: City[]
}

export default function MultiSelectCity({ selectedCities, onChange, cities }: MultiSelectCityProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredCities = cities.filter(city =>
    city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCityToggle = (city: City) => {
    if (selectedCities.includes(city)) {
      onChange(selectedCities.filter(c => c !== city))
    } else {
      onChange([...selectedCities, city])
    }
  }

  const handleRemoveCity = (city: City, e: React.MouseEvent) => {
    e.stopPropagation()
    onChange(selectedCities.filter(c => c !== city))
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2 text-left">
        <MapPin className="inline mr-2" size={18} />
        Город вылета
      </label>
      
      <div
        onClick={() => {
          setIsOpen(!isOpen)
          if (!isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100)
          }
        }}
        className="w-full min-h-[48px] px-4 py-2 border-2 border-gray-200 rounded-xl focus-within:border-gold-400 transition-colors cursor-pointer bg-white"
      >
        <div className="flex flex-wrap gap-2 items-center">
          {selectedCities.length === 0 ? (
            <span className="text-gray-400">Выберите города</span>
          ) : (
            selectedCities.map(city => (
              <span
                key={city}
                className="inline-flex items-center gap-1 px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium"
              >
                {city}
                <button
                  onClick={(e) => handleRemoveCity(city, e)}
                  className="hover:bg-gold-200 rounded-full p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))
          )}
          <ChevronDown
            className={`ml-auto text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            size={20}
          />
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl overflow-hidden"
          >
            <div className="p-3 border-b">
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Поиск города..."
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold-400"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            
            <div className="max-h-64 overflow-y-auto">
              {filteredCities.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  Город не найден
                </div>
              ) : (
                filteredCities.map(city => (
                  <div
                    key={city}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleCityToggle(city)
                    }}
                    className={`px-4 py-3 cursor-pointer transition-colors flex items-center justify-between ${
                      selectedCities.includes(city)
                        ? 'bg-gold-50 text-gold-700'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-medium">{city}</span>
                    {selectedCities.includes(city) && (
                      <div className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {selectedCities.length > 0 && (
              <div className="p-3 border-t bg-gray-50 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Выбрано: {selectedCities.length}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onChange([])
                  }}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  Очистить всё
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

