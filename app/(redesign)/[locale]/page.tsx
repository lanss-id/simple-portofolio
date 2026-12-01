import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { preconnect } from 'react-dom'
import { locales } from '@/data/studio'
import { calBookingUrl } from '@/lib/cal'
import { Redesign } from '../Redesign'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const COPY = {
  id: {
    title: 'Maulana Kayyis, full-stack engineer di Jakarta',
    description: 'Portofolio Maulana Kayyis (Alan), full-stack engineer di Jakarta: aplikasi web, integrasi API, dan otomasi AI',
  },
  en: {
    title: 'Maulana Kayyis, full-stack engineer in Jakarta',
    description: 'Portfolio of Maulana Kayyis (Alan), a full-stack engineer in Jakarta: web apps, API integrations and AI automation',
  },
} as const

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const c = locale === 'en' ? COPY.en : COPY.id
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/${locale}`, languages: { id: '/id', en: '/en' } },
    openGraph: { type: 'website', siteName: 'Maulana Kayyis', title: c.title, description: c.description, url: `/${locale}`, images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Maulana Kayyis, full-stack engineer and AI dev in Jakarta' }], locale: locale === 'en' ? 'en_US' : 'id_ID' },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description, images: ['/opengraph-image.png'] },
  }
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!(locales as readonly string[]).includes(locale)) notFound()
  const cal = calBookingUrl()
  if (cal) preconnect(cal.origin)
  return <Redesign locale={locale} calUrl={calBookingUrl()?.toString() ?? ''} />
}
