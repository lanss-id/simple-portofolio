'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type ProgressEl = HTMLElement & { set: (n: number, instant?: boolean) => void }

// Boot intro built on <sakuga-progress> (public/sakuga-vfx/progress.js, unmodified).
// The bar shows real readiness, not a timer: hydration 20%, web fonts 30%, progress element ready 10%, window load (images, CSS) 40%.
// When the bar itself reaches the end it fires "sakuga:done" and the overlay wipes away. Shown once per browser session.
// Failsafes: after 6 s the overlay is dismissed without claiming completion (no 100%, no Welcome); CSS hides the overlay after 9 s if JS never runs.
const FAILSAFE_MS = 6000

export function BootScreen({ label, doneLabel }: { label: string; doneLabel: string }) {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(true)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('lanss-boot') === '1'
    } catch {}
    if (seen || reduce) {
      setShow(false)
      return
    }
    const el = ref.current as ProgressEl | null
    if (!el) return
    const done = () => {
      try {
        sessionStorage.setItem('lanss-boot', '1')
      } catch {}
      window.setTimeout(() => setShow(false), 800)
    }
    el.addEventListener('sakuga:done', done)
    const got = { hydrated: 0.2, fonts: 0, script: 0, load: 0 }
    const push = () => {
      const n = got.hydrated + got.fonts + got.script + got.load
      if (typeof el.set === 'function') el.set(Math.min(1, n))
    }
    const mark = (k: 'fonts' | 'script' | 'load', w: number) => {
      got[k] = w
      push()
    }
    document.fonts.ready.then(() => mark('fonts', 0.3))
    customElements.whenDefined('sakuga-progress').then(() => mark('script', 0.1))
    if (document.readyState === 'complete') mark('load', 0.4)
    else window.addEventListener('load', () => mark('load', 0.4), { once: true })
    const failsafe = window.setTimeout(() => {
      // Recovery only: let the visitor in without claiming the load finished (no set(1), no sakuga:done).
      setShow(false)
    }, FAILSAFE_MS)
    return () => {
      window.clearTimeout(failsafe)
      el.removeEventListener('sakuga:done', done)
    }
  }, [reduce])
  return (
    <>
      <Script src="/sakuga-vfx/progress.js" strategy="afterInteractive" />
      <AnimatePresence>
        {show && (
          <motion.div
            className="boot"
            initial={{ clipPath: 'inset(0 0 0 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.45, ease: [0.7, 0, 0.2, 1] } }}
          >
            <sakuga-progress ref={ref} label={label} done-label={doneLabel}></sakuga-progress>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
