'use client'

import Script from 'next/script'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

// Wraps <sakuga-button> (MIT, finktheartist/sakuga-vfx, file public/sakuga-vfx/button.js, unmodified).
// Navigates after the impact animation has played. Without JS the plain link below renders.
export function SakugaButton({
  href,
  children,
  variant,
}: {
  href: string
  children: ReactNode
  variant?: 'secondary'
}) {
  const ref = useRef<HTMLElement>(null)
  const router = useRouter()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const go = () => {
      window.setTimeout(() => {
        if (href.startsWith('mailto:') || href.startsWith('http')) window.location.href = href
        else router.push(href)
      }, 380)
    }
    el.addEventListener('click', go)
    return () => el.removeEventListener('click', go)
  }, [href, router])
  return (
    <>
      <Script src="/sakuga-vfx/button.js" strategy="lazyOnload" />
      <sakuga-button ref={ref} variant={variant}>
        {children}
      </sakuga-button>
    </>
  )
}
