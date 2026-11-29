'use client'

import Script from 'next/script'
import { useEffect, useRef } from 'react'

// <sakuga-toast> (MIT, finktheartist/sakuga-vfx, public/sakuga-vfx/toast.js, unmodified). Visual confirmation only; the real confirmation is the text panel.
export function SakugaToast({ message }: { message: string }) {
  const ref = useRef<HTMLElement & { show?: (m: string) => void }>(null)
  useEffect(() => {
    let tries = 0
    const t = window.setInterval(() => {
      if (ref.current?.show) {
        ref.current.show(message)
        window.clearInterval(t)
      } else if (++tries > 40) window.clearInterval(t)
    }, 150)
    return () => window.clearInterval(t)
  }, [message])
  return (
    <>
      <Script src="/sakuga-vfx/toast.js" strategy="lazyOnload" />
      <sakuga-toast ref={ref} aria-hidden="true" style={{ position: 'fixed', left: 24, bottom: 24 }} />
    </>
  )
}
