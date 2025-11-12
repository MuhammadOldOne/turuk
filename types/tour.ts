// Типы для туров

export type City = 'Москва' | 'Махачкала' | 'Грозный' | 'Казань'
export type TourClass = 'Эконом' | 'Люкс' | 'Премиум' | 'Комфорт' | 'Всё включено' | 'СТАНДАРТ'
export type TourType = 'Умра' | 'Хадж'

export interface Tour {
  id: string
  name: string
  operator: string
  type: TourType
  departureCity: City
  departureDate: string
  returnDate: string
  duration: number // в днях
  class: TourClass
  price: number
  hotel: string
  hotelRating: number
  includedServices: string[]
  description: string
  image: string
  availableSeats: number
}

export interface SearchFilters {
  city: City | ''
  departureDate: string
  tourClass: TourClass | ''
}

