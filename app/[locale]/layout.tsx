import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Big_Shoulders, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Attribution } from '@/components/studio/Attribution'
import { locales, site } from '@/data/studio'
import { pageLocale } from '@/lib/site'
import '../globals.css'

const display = Big_Shoulders({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
})
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = { metadataBase: new URL(site.url), icons: { icon: '/icon.svg' } }
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function StudioLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const locale = await pageLocale(params)
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={[display.variable, body.variable, mono.variable].join(' ')}
    >
      <body>
        <a className="skip-link" href="#main">
          {locale === 'id' ? 'Langsung ke konten' : 'Skip to content'}
        </a>
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
        <Attribution />
      </body>
    </html>
  )
}
