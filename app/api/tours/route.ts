import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const response = await fetch('https://www.arsen00531.ru/umra', {
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('Ошибка при получении данных:', error)
    return NextResponse.json(
      { error: 'Не удалось загрузить данные туров' },
      { status: 500 }
    )
  }
}

