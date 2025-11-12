'use client'

import { useState, useRef, useEffect } from 'react'
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface DateRange {
  start: Date | null
  end: Date | null
}

interface DateRangePickerProps {
  selectedRange: DateRange
  onChange: (range: DateRange) => void
  availableDates: string[] // Массив доступных дат в формате 'YYYY-MM-DD'
}

export default function DateRangePicker({ selectedRange, onChange, availableDates }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 11, 1)) // Декабрь 2025
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null)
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

  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ]

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    
    // Получаем день недели первого дня (0 = воскресенье, 6 = суббота)
    let firstDayOfWeek = firstDay.getDay()
    // Конвертируем в формат где понедельник = 0
    firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1

    const days: (Date | null)[] = []
    
    // Добавляем пустые ячейки для дней предыдущего месяца
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null)
    }
    
    // Добавляем дни текущего месяца
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    
    return days
  }

  const formatDate = (date: Date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const isDateAvailable = (date: Date) => {
    return availableDates.includes(formatDate(date))
  }

  const isDatePast = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today
  }

  const isDateDisabled = (date: Date) => {
    return isDatePast(date) || !isDateAvailable(date)
  }

  const isDateSelected = (date: Date) => {
    if (!selectedRange.start || !selectedRange.end) return false
    const time = date.getTime()
    return time >= selectedRange.start.getTime() && time <= selectedRange.end.getTime()
  }

  const isDateInRange = (date: Date) => {
    if (!selectedRange.start) return false
    if (selectedRange.end) {
      return isDateSelected(date)
    }
    // Если выбрана только начальная дата, показываем hover эффект
    if (hoveredDate && hoveredDate > selectedRange.start) {
      const time = date.getTime()
      return time > selectedRange.start.getTime() && time <= hoveredDate.getTime()
    }
    return false
  }

  const isDateRangeStart = (date: Date) => {
    return selectedRange.start?.getTime() === date.getTime()
  }

  const isDateRangeEnd = (date: Date) => {
    return selectedRange.end?.getTime() === date.getTime()
  }

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return

    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      // Начинаем новый выбор
      onChange({ start: date, end: null })
    } else {
      // Завершаем выбор диапазона
      if (date < selectedRange.start) {
        onChange({ start: date, end: selectedRange.start })
      } else {
        onChange({ start: selectedRange.start, end: date })
      }
    }
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const formatRangeLabel = () => {
    if (!selectedRange.start) return 'Выберите даты'
    if (!selectedRange.end) {
      return `${selectedRange.start.getDate()} ${monthNames[selectedRange.start.getMonth()].toLowerCase()}`
    }
    const startDay = selectedRange.start.getDate()
    const endDay = selectedRange.end.getDate()
    const startMonth = monthNames[selectedRange.start.getMonth()].toLowerCase()
    const endMonth = monthNames[selectedRange.end.getMonth()].toLowerCase()
    
    if (selectedRange.start.getMonth() === selectedRange.end.getMonth()) {
      return `${startDay}-${endDay} ${startMonth}`
    }
    return `${startDay} ${startMonth} - ${endDay} ${endMonth}`
  }

  const clearSelection = () => {
    onChange({ start: null, end: null })
  }

  const days = getDaysInMonth(currentMonth)

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2 text-left">
        <Calendar className="inline mr-2" size={18} />
        Даты поездки
      </label>
      
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold-400 transition-colors cursor-pointer bg-white flex items-center justify-between"
      >
        <span className={selectedRange.start ? 'text-gray-900' : 'text-gray-400'}>
          {formatRangeLabel()}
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
            className="absolute z-50 mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-2xl overflow-hidden"
            style={{ minWidth: '320px' }}
          >
            {/* Header */}
            <div className="p-4 border-b bg-sand-50">
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <h3 className="font-bold text-lg">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Week days */}
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map(day => (
                  <div key={day} className="text-center text-xs font-semibold text-gray-600 py-1">
                    {day}
                  </div>
                ))}
              </div>
            </div>

            {/* Calendar grid */}
            <div className="p-4">
              <div className="grid grid-cols-7 gap-1">
                {days.map((date, index) => {
                  if (!date) {
                    return <div key={`empty-${index}`} className="aspect-square" />
                  }

                  const isDisabled = isDateDisabled(date)
                  const isSelected = isDateSelected(date)
                  const isInRange = isDateInRange(date)
                  const isStart = isDateRangeStart(date)
                  const isEnd = isDateRangeEnd(date)
                  const isToday = formatDate(date) === formatDate(new Date())

                  return (
                    <button
                      key={index}
                      onClick={() => handleDateClick(date)}
                      onMouseEnter={() => !isDisabled && setHoveredDate(date)}
                      onMouseLeave={() => setHoveredDate(null)}
                      disabled={isDisabled}
                      className={`
                        aspect-square flex items-center justify-center text-sm font-medium rounded-lg
                        transition-all relative
                        ${isDisabled 
                          ? 'text-gray-300 cursor-not-allowed' 
                          : 'text-gray-900 hover:bg-gold-100 cursor-pointer'
                        }
                        ${isStart || isEnd 
                          ? 'bg-gold-500 text-white font-bold hover:bg-gold-600' 
                          : ''
                        }
                        ${isInRange && !isStart && !isEnd
                          ? 'bg-gold-100' 
                          : ''
                        }
                        ${isToday && !isStart && !isEnd
                          ? 'border-2 border-gold-500'
                          : ''
                        }
                      `}
                    >
                      {date.getDate()}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t bg-gray-50 flex justify-between items-center">
              <div className="text-xs text-gray-600">
                <span className="inline-block w-3 h-3 bg-gray-300 rounded mr-1"></span>
                Недоступно
              </div>
              {selectedRange.start && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    clearSelection()
                  }}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  Очистить
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

