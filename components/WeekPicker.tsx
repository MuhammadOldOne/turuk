'use client'

import { useState, useRef, useEffect } from 'react'
import { Calendar, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Week {
  start: string
  end: string
  label: string
}

interface WeekPickerProps {
  selectedWeek: Week | null
  onChange: (week: Week | null) => void
}

export default function WeekPicker({ selectedWeek, onChange }: WeekPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Генерация недель декабря 2025
  const weeks: Week[] = [
    { start: '2025-12-01', end: '2025-12-07', label: '1-7 декабря' },
    { start: '2025-12-08', end: '2025-12-14', label: '8-14 декабря' },
    { start: '2025-12-15', end: '2025-12-21', label: '15-21 декабря' },
    { start: '2025-12-22', end: '2025-12-28', label: '22-28 декабря' },
    { start: '2025-12-29', end: '2025-12-31', label: '29-31 декабря' },
  ]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleWeekSelect = (week: Week) => {
    onChange(week)
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2 text-left">
        <Calendar className="inline mr-2" size={18} />
        Неделя вылета
      </label>
      
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold-400 transition-colors cursor-pointer bg-white flex items-center justify-between"
      >
        <span className={selectedWeek ? 'text-gray-900' : 'text-gray-400'}>
          {selectedWeek ? selectedWeek.label : 'Выберите неделю'}
        </span>
        <ChevronDown
          className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          size={20}
        />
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
            <div className="max-h-80 overflow-y-auto">
              <div
                onClick={() => handleWeekSelect(null as any)}
                className={`px-4 py-3 cursor-pointer transition-colors border-b ${
                  !selectedWeek ? 'bg-gold-50 text-gold-700' : 'hover:bg-gray-50'
                }`}
              >
                <span className="font-medium">Все недели</span>
              </div>
              
              {weeks.map((week, index) => (
                <div
                  key={index}
                  onClick={() => handleWeekSelect(week)}
                  className={`px-4 py-3 cursor-pointer transition-colors border-b last:border-b-0 ${
                    selectedWeek?.label === week.label
                      ? 'bg-gold-50 text-gold-700'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{week.label}</div>
                      <div className="text-sm text-gray-500 mt-1">
                        Неделя {index + 1}
                      </div>
                    </div>
                    {selectedWeek?.label === week.label && (
                      <div className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

