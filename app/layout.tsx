import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'La Olla Caliente — Culinary Excellence in Owerri',
  description: 'Premium event catering, culinary training, meals, food trays, boxes & daily lunch packs. Food safety certified. Based in Owerri, Imo State.',
  keywords: 'catering Owerri, culinary school Owerri, food catering Nigeria, La Olla Caliente',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
