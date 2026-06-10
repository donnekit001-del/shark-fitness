import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SHARK Fitness Club — территория сильных людей',
  description: 'Премиальный фитнес-клуб SHARK: тренировки, абонементы, пробное занятие и личный кабинет.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
