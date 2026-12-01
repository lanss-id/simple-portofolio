import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { locales } from '@/data/studio'
import { calBookingUrl } from '@/lib/cal'
import { Redesign } from '../Redesign'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
  title: 'Alan, full-stack engineer di Jakarta',
  description:
    'Portofolio Alan (Maulana Kayyis Purnadiva), full-stack engineer di Jakarta: aplikasi web, integrasi API, dan otomasi AI',
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!(locales as readonly string[]).includes(locale)) notFound()
  return <Redesign locale={locale} calUrl={calBookingUrl()?.toString() ?? ''} />
}
