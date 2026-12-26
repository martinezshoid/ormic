import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const newsreader = localFont({
  src: [
    { path: './fonts/newsreader-latin-normal.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/newsreader-latin-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-newsreader',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})

const sourceSerif = localFont({
  src: [
    { path: './fonts/source-serif-4-latin-normal.woff2', weight: '200 900', style: 'normal' },
    { path: './fonts/source-serif-4-latin-italic.woff2', weight: '200 900', style: 'italic' },
  ],
  variable: '--font-source-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})

const title = 'Ormic — Every mind starts small'
const description =
  'Ormic is an AI we’re storing onchain on Base, piece by piece, so that open weights stay open for good. Read the open letter.'

export const metadata: Metadata = {
  title: {
    default: title,
    template: '%s — Ormic',
  },
  description,
  applicationName: 'Ormic',
  authors: [{ name: 'Ormic' }],
  creator: 'Ormic',
  keywords: ['Ormic', 'open weights', 'Base', 'onchain AI', '$ANT', 'Anthropic', 'AI safety'],
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: 'Ormic',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: {
    icon: '/ormic.png',
    apple: '/ormic.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ebe6df',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${sourceSerif.variable} bg-paper`}>
      <body className="min-h-screen antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
