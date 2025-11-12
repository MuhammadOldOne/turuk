import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hajj & Umrah Travel Hub | Сравнение туров для паломников',
  description: 'Платформа для сравнения и выбора туров на Умру и Хадж от разных операторов. Все предложения в одном месте — сравнивай, выбирай и бронируй легко.',
  keywords: 'хадж, умра, паломничество, туры, мекка, медина, сравнение туров',
  openGraph: {
    title: 'Hajj & Umrah Travel Hub | Сравнение туров для паломников',
    description: 'Платформа для сравнения и выбора туров на Умру и Хадж от разных операторов.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ffd700" />
      </head>
      <body>{children}</body>
    </html>
  )
}

