import type { Metadata } from 'next'
import { baseUrl, siteDescription, siteName, siteTitle, twitterHandle } from './constants'

export const siteMetadataBase = new URL(baseUrl)

export function buildBaseMetadata(): Metadata {
  return {
    title: {
      default: siteTitle,
      template: `%s | ${siteName}`,
    },
    description: siteDescription,
    metadataBase: siteMetadataBase,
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
  }
}

