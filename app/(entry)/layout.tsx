import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { site } from '@/data/studio'

export const metadata: Metadata = { metadataBase: new URL(site.url) }

export default function EntryLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
