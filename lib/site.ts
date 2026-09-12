import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLocale, site, type Locale } from '@/data/studio'

export async function pageLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = site.url + '/' + locale + path
  return {
    title: title + ' | Lanss',
    description,
    alternates: {
      canonical: url,
      languages: {
        en: site.url + '/en' + path,
        id: site.url + '/id' + path,
        'x-default': site.url + '/en' + path,
      },
    },
    openGraph: {
      title: title + ' | Lanss',
      description,
      url,
      siteName: 'Lanss',
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      type: 'website',
      images: [
        {
          url: site.url + '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Lanss | Independent technology studio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: title + ' | Lanss',
      description,
      images: [site.url + '/opengraph-image'],
    },
  }
}

export function jsonLd(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
