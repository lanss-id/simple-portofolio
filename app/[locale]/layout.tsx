import { BootScreen } from '@/components/layout/BootScreen'
import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Geist, JetBrains_Mono, Nunito, Orbitron } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { TerminalBackground } from '@/components/layout/TerminalBackground'
import { Attribution } from '@/components/studio/Attribution'
import { locales, site } from '@/data/studio'
import { pageLocale } from '@/lib/site'
import '../globals.css'
import '../theme.css'

const brand = Nunito({
  subsets: ['latin'],
  weight: ['800'],
  style: ['italic', 'normal'],
  variable: '--font-brand',
  display: 'swap',
})
const display = Orbitron({ subsets: ['latin'], weight: ['900'], variable: '--font-cyber', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-ui', display: 'swap' })
const body = Geist({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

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
    <html lang={locale} data-scroll-behavior="smooth" className={[brand.variable, body.variable, mono.variable, display.variable].join(' ')}>
      <body>
        <noscript>
          <style>{'[style*="opacity: 0"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a className="skip-link" href="#main">
          {locale === 'id' ? 'Langsung ke konten' : 'Skip to content'}
        </a>
        <TerminalBackground />
        <BootScreen label={locale === 'id' ? 'Memuat portofolio Lanss' : 'Loading Lanss portfolio'} doneLabel="Welcome" />
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
        <Attribution />
      </body>
    </html>
  )
}
