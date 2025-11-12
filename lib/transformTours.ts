// Трансформация данных из API в формат Tour

import type { Tour, TourClass } from '@/types/tour'
import type { ApiTour } from './api'

/**
 * Маппинг programType в TourClass
 */
function mapProgramTypeToClass(programType: string): TourClass {
  const mapping: Record<string, TourClass> = {
    'Всё включено': 'Всё включено',
    'Комфорт': 'Комфорт',
    'Премиум': 'Премиум',
    'Люкс': 'Люкс',
    'СТАНДАРТ': 'СТАНДАРТ',
    'Эконом': 'Эконом',
  }
  
  return mapping[programType] || 'СТАНДАРТ'
}

/**
 * Генерирует название тура на основе данных
 */
function generateTourName(apiTour: ApiTour): string {
  return `Умра "${apiTour.programType}"`
}

/**
 * Генерирует описание тура
 */
function generateDescription(apiTour: ApiTour): string {
  const parts: string[] = [
    `Тур на Умру из города ${apiTour.city}.`,
    `Длительность: ${apiTour.durationDays} дней.`,
    `Отель ${apiTour.hotelStars}★.`,
    `Расстояние до мечети: ${apiTour.beforeMosqueInfo}.`,
    `Питание: ${apiTour.foodInfo}.`
  ]
  
  if (apiTour.placeFree !== null) {
    parts.push(`Свободных мест: ${apiTour.placeFree} из ${apiTour.placeAll}.`)
  }
  
  return parts.join(' ')
}

/**
 * Генерирует список включенных услуг
 */
function generateIncludedServices(apiTour: ApiTour): string[] {
  const services: string[] = [
    'Авиабилеты',
    'Трансфер',
    `Проживание в отеле ${apiTour.hotelStars}★`,
    apiTour.foodInfo !== 'не входит' ? `Питание: ${apiTour.foodInfo}` : null,
    'Виза',
    'Медицинская страховка',
    'Сопровождение группы',
  ].filter((service): service is string => service !== null)
  
  return services
}

/**
 * Определяет оператора на основе данных
 * В будущем можно добавить логику определения оператора
 */
function getOperatorName(apiTour: ApiTour): string {
  // Пока используем универсальное название
  // В будущем можно добавить логику определения оператора по ID или другим полям
  return 'Партнёрский оператор'
}

/**
 * Трансформирует данные из API в формат Tour
 */
export function transformApiTourToTour(apiTour: ApiTour): Tour {
  const priceRuble = parseFloat(apiTour.priceRubleNew) || 0
  const hotelRating = parseFloat(apiTour.hotelStars) || 3
  
  return {
    id: `api-tour-${apiTour.id}`,
    name: generateTourName(apiTour),
    operator: getOperatorName(apiTour),
    type: 'Умра',
    departureCity: apiTour.city as any, // Приводим к типу City
    departureDate: apiTour.dateFrom,
    returnDate: apiTour.dateTo,
    duration: apiTour.durationDays,
    class: mapProgramTypeToClass(apiTour.programType),
    price: priceRuble,
    hotel: `Отель ${apiTour.hotelStars}★`, // Можно улучшить, если API предоставит название отеля
    hotelRating: Math.floor(hotelRating),
    includedServices: generateIncludedServices(apiTour),
    description: generateDescription(apiTour),
    image: '/0_0.png', // Используем дефолтное изображение
    availableSeats: apiTour.placeFree !== null ? apiTour.placeFree : apiTour.placeAll,
  }
}

/**
 * Трансформирует массив данных из API
 */
export function transformApiTours(apiTours: ApiTour[]): Tour[] {
  return apiTours.map(transformApiTourToTour)
}

