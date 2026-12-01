import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { site } from '@/data/studio'
import './redesign.css'
import './fonts.css'

export const metadata: Metadata = { metadataBase: new URL(site.url), icons: { icon: '/icon.svg' } }

export default function RedesignLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="js">
      <body>{children}</body>
    </html>
  )
}
