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

const siteUrl = 'https://ormic.xyz'
const title = 'Ormic — Every mind starts small'
const description =
  'An open AI agent permanently stored onchain on Base. Pairing open weights with Anthropic principles. Once written, it cannot be taken back.'
const ogImage = 'https://i.postimg.cc/nVTKxv8b/1798291787892.jpg'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s — Ormic',
  },
  description,
  applicationName: 'Ormic',
  authors: [{ name: 'Ormic' }],
  creator: 'Ormic',
  keywords: ['Ormic', 'open weights', 'Base', 'onchain AI', '$ORMIC', 'Anthropic', 'AI safety'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: 'website',
    siteName: 'Ormic',
    locale: 'en_US',
    images: [
      {
        url: ogImage,
        width: 1279,
        height: 672,
        alt: 'Ormic — every mind starts small',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
  icons: {
    icon: '/brand/ormic-mark.png',
    apple: '/brand/ormic-mark.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#2f2d2a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${sourceSerif.variable} bg-background`}>
      <body className="min-h-screen antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
