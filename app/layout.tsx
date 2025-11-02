import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Restoran Menü',
  description: 'QR kod ile menü görüntüleme',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
