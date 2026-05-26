import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Influenz — Gestión de Influencers',
  description: 'Sistema de gestión de influencers por marca',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
