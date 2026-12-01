'use client'

import { useEffect } from 'react'
import { BODY_HTML } from './redesign-body'
import { initRedesign } from './redesign-init'

declare global {
  interface Window {
    Lenis?: unknown
    __CAL_URL?: string
    __LANG0?: string
  }
}

function loadLenis(): Promise<void> {
  if (window.Lenis) return Promise.resolve()
  return new Promise((resolve) => {
    const s = document.createElement('script')
    s.src = '/redesign/assets/lenis.min.js'
    s.onload = () => resolve()
    s.onerror = () => resolve()
    document.head.appendChild(s)
  })
}

export function Redesign({ locale, calUrl }: { locale: string; calUrl: string }) {
  useEffect(() => {
    window.__CAL_URL = calUrl
    window.__LANG0 = locale
    let cancelled = false
    loadLenis().then(() => {
      if (!cancelled) initRedesign()
    })
    return () => {
      cancelled = true
    }
  }, [locale, calUrl])
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
}
