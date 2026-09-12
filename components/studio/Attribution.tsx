'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function Attribution() {
  const pathname = usePathname()
  useEffect(() => {
    try {
      if (sessionStorage.getItem('lanss-attribution')) return
      const query = new URLSearchParams(window.location.search)
      const referrer = document.referrer ? new URL(document.referrer).origin : ''
      sessionStorage.setItem(
        'lanss-attribution',
        JSON.stringify({
          source: query.get('utm_source')?.slice(0, 120) || '',
          medium: query.get('utm_medium')?.slice(0, 120) || '',
          campaign: query.get('utm_campaign')?.slice(0, 120) || '',
          landingPage: pathname.slice(0, 250),
          referrer,
        }),
      )
    } catch {
      /* Inquiry submission also works when browser storage is unavailable */
    }
  }, [pathname])
  return null
}
