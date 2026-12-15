import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Fraunces } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'UTAH IS COOL. — A love letter to the place I’m from',
  description:
    'An independent appreciation project for Salt Lake City and the Wasatch. Mountains, canyons, coffee, sports, and the local businesses that make Utah what it is. Salt Lake City, Utah · June 2028.',
  keywords: [
    'Salt Lake City',
    'Utah',
    'Wasatch Mountains',
    'Little Cottonwood Canyon',
    'Utah brands',
    'Visit Utah',
  ],
  openGraph: {
    title: 'UTAH IS COOL.',
    description: 'A love letter to the place I’m from. Salt Lake City, Utah · June 2028.',
    images: ['/images/hero-wasatch-poster.jpg'],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#46738f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${archivo.variable} bg-background`}>
      <body className="paper-grain antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
