'use client'

import { useEffect, useState } from 'react'
import HeroSection from '@/components/HeroSection'
import SearchResults from '@/components/SearchResults'
import HowItWorks from '@/components/HowItWorks'
import Advantages from '@/components/Advantages'
import ForOperators from '@/components/ForOperators'
import AboutUs from '@/components/AboutUs'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import { fetchTours } from '@/lib/api'
import { transformApiTours } from '@/lib/transformTours'
import type { Tour, City, TourClass } from '@/types/tour'

export default function Home() {
  const [tours, setTours] = useState<Tour[]>([])
  const [filteredTours, setFilteredTours] = useState<Tour[]>([])
  const [isSearchPerformed, setIsSearchPerformed] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilters, setActiveFilters] = useState<{
    cities: City[]
    dateRange: { start: Date | null; end: Date | null }
    classes: TourClass[]
  }>({
    cities: [],
    dateRange: { start: null, end: null },
    classes: []
  })

  // Загружаем туры при монтировании компонента
  useEffect(() => {
    const loadTours = async () => {
      setIsLoading(true)
      try {
        const apiTours = await fetchTours()
        const transformedTours = transformApiTours(apiTours)
        setTours(transformedTours)
      } catch (error) {
        console.error('Ошибка загрузки туров:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadTours()
  }, [])

  // Получаем список всех доступных дат из туров
  const availableDates = Array.from(new Set(tours.map(tour => tour.departureDate)))

  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      if (anchor) {
        e.preventDefault()
        const href = anchor.getAttribute('href')
        if (href && href !== '#') {
          const element = document.querySelector(href)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  const handleSearch = (
    cities: City[], 
    dateRange: { start: Date | null; end: Date | null }, 
    classes: TourClass[]
  ) => {
    setIsSearchPerformed(true)
    setActiveFilters({ cities, dateRange, classes })
    
    let results = tours

    // Фильтр по городам (множественный выбор)
    if (cities.length > 0) {
      results = results.filter((tour) => cities.includes(tour.departureCity))
    }

    // Фильтр по диапазону дат
    if (dateRange.start && dateRange.end) {
      results = results.filter((tour) => {
        const tourDate = new Date(tour.departureDate)
        return tourDate >= dateRange.start! && tourDate <= dateRange.end!
      })
    } else if (dateRange.start) {
      // Если выбрана только начальная дата
      results = results.filter((tour) => {
        const tourDate = new Date(tour.departureDate)
        return tourDate.getTime() === dateRange.start!.getTime()
      })
    }

    // Фильтр по классам (множественный выбор)
    if (classes.length > 0) {
      results = results.filter((tour) => classes.includes(tour.class))
    }

    setFilteredTours(results)
  }
  
  const formatDateRange = () => {
    if (!activeFilters.dateRange.start) return null
    if (!activeFilters.dateRange.end) {
      return activeFilters.dateRange.start.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
    }
    const startDay = activeFilters.dateRange.start.getDate()
    const endDay = activeFilters.dateRange.end.getDate()
    const monthNames = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 
                        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
    const startMonth = monthNames[activeFilters.dateRange.start.getMonth()]
    const endMonth = monthNames[activeFilters.dateRange.end.getMonth()]
    
    if (activeFilters.dateRange.start.getMonth() === activeFilters.dateRange.end.getMonth()) {
      return `${startDay}-${endDay} ${startMonth}`
    }
    return `${startDay} ${startMonth} - ${endDay} ${endMonth}`
  }

  return (
    <main className="min-h-screen">
      <HeroSection onSearch={handleSearch} availableDates={availableDates} />
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500"></div>
            <p className="mt-4 text-gray-600">Загрузка туров...</p>
          </div>
        </div>
      ) : (
        <SearchResults 
          tours={filteredTours} 
          isSearchPerformed={isSearchPerformed}
          activeFilters={{
            cities: activeFilters.cities,
            week: formatDateRange(),
            classes: activeFilters.classes
          }}
        />
      )}
      <HowItWorks />
      <Advantages />
      <ForOperators />
      <AboutUs />
      <ContactForm />
      <Footer />
    </main>
  )
}

