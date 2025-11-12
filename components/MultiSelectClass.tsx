'use client'

import { useState, useRef, useEffect } from 'react'
import { Award, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { TourClass } from '@/types/tour'

interface MultiSelectClassProps {
  selectedClasses: TourClass[]
  onChange: (classes: TourClass[]) => void
  tourClasses: TourClass[]
}

const classInfo = {
  'Эконом': {
    description: 'Комфортные отели 3-4★',
    priceRange: 'от 68,000₽',
    color: 'bg-blue-100 text-blue-700 border-blue-300'
  },
  'Люкс': {
    description: 'Отели 5★ у Харама',
    priceRange: 'от 152,000₽',
    color: 'bg-purple-100 text-purple-700 border-purple-300'
  },
  'Премиум': {
    description: 'VIP отели и сервис',
    priceRange: 'от 245,000₽',
    color: 'bg-gold-100 text-gold-700 border-gold-300'
  }
}

export default function MultiSelectClass({ selectedClasses, onChange, tourClasses }: MultiSelectClassProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleClassToggle = (tourClass: TourClass) => {
    if (selectedClasses.includes(tourClass)) {
      onChange(selectedClasses.filter(c => c !== tourClass))
    } else {
      onChange([...selectedClasses, tourClass])
    }
  }

  const handleRemoveClass = (tourClass: TourClass, e: React.MouseEvent) => {
    e.stopPropagation()
    onChange(selectedClasses.filter(c => c !== tourClass))
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2 text-left">
        <Award className="inline mr-2" size={18} />
        Класс тура
      </label>
      
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[48px] px-4 py-2 border-2 border-gray-200 rounded-xl focus-within:border-gold-400 transition-colors cursor-pointer bg-white"
      >
        <div className="flex flex-wrap gap-2 items-center">
          {selectedClasses.length === 0 ? (
            <span className="text-gray-400">Выберите классы</span>
          ) : (
            selectedClasses.map(tourClass => {
              const info = classInfo[tourClass]
              return (
                <span
                  key={tourClass}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${info.color}`}
                >
                  {tourClass}
                  <button
                    onClick={(e) => handleRemoveClass(tourClass, e)}
                    className="hover:bg-white/50 rounded-full p-0.5 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )
            })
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
            <div className="divide-y">
              {tourClasses.map(tourClass => {
                const info = classInfo[tourClass]
                const isSelected = selectedClasses.includes(tourClass)
                
                return (
                  <div
                    key={tourClass}
                    onClick={() => handleClassToggle(tourClass)}
                    className={`px-4 py-4 cursor-pointer transition-colors ${
                      isSelected ? 'bg-gold-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${info.color}`}>
                            {tourClass}
                          </span>
                          <span className="text-sm font-semibold text-gray-900">
                            {info.priceRange}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                          {info.description}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center flex-shrink-0 ml-3">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {selectedClasses.length > 0 && (
              <div className="p-3 border-t bg-gray-50 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Выбрано: {selectedClasses.length}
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

