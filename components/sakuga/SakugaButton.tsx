'use client'

import Script from 'next/script'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

// Wraps <sakuga-button> (MIT, finktheartist/sakuga-vfx, file public/sakuga-vfx/button.js, one local change: optional fx-below attribute).
// Navigates after the impact animation has played. Without JS the plain link below renders.
export function SakugaButton({
  href,
  children,
  variant,
  onNavigate,
  fxBelow,
}: {
  href: string
  children: ReactNode
  variant?: 'secondary'
  onNavigate?: () => void
  fxBelow?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const router = useRouter()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const go = () => {
      onNavigate?.()
      window.setTimeout(() => {
        if (href.startsWith('mailto:') || href.startsWith('http')) window.location.href = href
        else router.push(href)
      }, 380)
    }
    el.addEventListener('click', go)
    return () => el.removeEventListener('click', go)
  }, [href, router, onNavigate])
  return (
    <>
      <Script src="/sakuga-vfx/button.js" strategy="lazyOnload" />
      <sakuga-button ref={ref} variant={variant} fx-below={fxBelow ? '' : undefined}>
        {children}
      </sakuga-button>
    </>
  )
}

// Button that runs an action (no navigation), e.g. the mobile menu toggle. Sets ARIA state on the real inner <button>.
export function SakugaToggle({
  children,
  onActivate,
  expanded,
  controls,
  label,
  className,
}: {
  children: ReactNode
  onActivate: () => void
  expanded: boolean
  controls: string
  label: string
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const act = useRef(onActivate)
  act.current = onActivate
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const click = () => act.current()
    el.addEventListener('click', click)
    return () => el.removeEventListener('click', click)
  }, [])
  useEffect(() => {
    let tries = 0
    const apply = () => {
      const b = ref.current?.shadowRoot?.querySelector('button')
      if (b) {
        b.setAttribute('aria-expanded', String(expanded))
        b.setAttribute('aria-controls', controls)
        b.setAttribute('aria-label', label)
      } else if (tries++ < 40) window.setTimeout(apply, 100)
    }
    apply()
  }, [expanded, controls, label])
  return (
    <span className={className} data-menu-toggle>
      <Script src="/sakuga-vfx/button.js" strategy="lazyOnload" />
      <sakuga-button ref={ref} variant="secondary">
        {children}
      </sakuga-button>
    </span>
  )
}
