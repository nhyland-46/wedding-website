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
  title: 'Ella & Nick · UTAH IS COOL. · A Wedding to Change Your Altitude',
  description:
    'Ella and Nick are getting married at the Orangerie at Red Butte Garden in June 2028. A Salt Lake girl, a very Boston family, and one weekend to change some minds.',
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
    description: 'Ella & Nick · A wedding to change your altitude. From Boston to the Beehive State · June 2028.',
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
