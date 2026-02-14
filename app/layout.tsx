import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Lora } from 'next/font/google'

import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
})

export const metadata: Metadata = {
  title: 'Para Ti, Mi Sunshine',
  description: 'Una carta de amor para el dia mas especial',
}

export const viewport: Viewport = {
  themeColor: '#dc2650',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${lora.variable}`}>
      <body className="font-serif antialiased overflow-x-hidden">{children}</body>
    </html>
  )
}
