import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Huidkliniek Parkstad - Client Platform',
  description: 'Jouw persoonlijke huidverzorgingsplatform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-brand-light">
        {children}
      </body>
    </html>
  )
}
