import type { Metadata } from 'next'
import { baseUrl, siteDescription, siteName, siteTitle, twitterHandle } from '@/lib/constants'
import { siteMetadataBase } from '@/lib/seo'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import SimpleHeader from '@/components/SimpleHeader'
import SimpleFooter from '@/components/SimpleFooter'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`
  },
  description: siteDescription,
  keywords: [
    'psicóloga online',
    'dependencia emocional',
    'terapia online',
    'ruptura amorosa',
    'autoestima',
    'ansiedad',
    'psicóloga Madrid',
    'terapia psicológica',
    'psicóloga LATAM',
    'terapia por videollamada'
  ],
  authors: [{ name: 'Hilary Macedo' }],
  creator: 'Hilary Macedo',
  publisher: 'Hilary Macedo',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: siteMetadataBase,
  alternates: {
    canonical: '/',
    languages: {
      'es-ES': '/es',
      'en-US': '/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: baseUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/images/hilary-macedo-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Hilary Macedo - Psicóloga Online',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hilary Macedo - Psicóloga Online',
    description: siteDescription,
    images: ['/images/hilary-macedo-twitter.jpg'],
    creator: twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#B65C45" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-white">
        <SimpleHeader />
        <main className="min-h-screen">
          {children}
        </main>
        <SimpleFooter />
      </body>
    </html>
  )
}
