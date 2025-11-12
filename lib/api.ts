// API клиент для получения данных туров с сервера

export interface ApiTour {
  id: number
  city: string
  programType: string
  dateFrom: string
  dateTo: string
  durationDays: number
  placeAll: number
  placeFree: number | null
  hotelStars: string
  foodInfo: string
  beforeMosqueInfo: string
  priceDollarOld: string
  priceDollarNew: string
  priceRubleOld: string | null
  priceRubleNew: string
  createdAt: string
  updatedAt: string
}

/**
 * Получает данные о турах с сервера через локальный API route
 * Это решает проблему CORS, так как запрос идёт с нашего же сервера
 */
export async function fetchTours(): Promise<ApiTour[]> {
  try {
    const response = await fetch('/api/tours', {
      cache: 'no-store', // Всегда получаем свежие данные
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: ApiTour[] = await response.json()
    return data
  } catch (error) {
    console.error('Ошибка при загрузке туров:', error)
    return []
  }
}

