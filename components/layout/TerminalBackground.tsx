'use client'

import { useEffect, useState } from 'react'
import FaultyTerminal from '@/components/reactbits/FaultyTerminal'

// Fixed full-page backdrop. Settings come from the reactbits.dev Faulty Terminal link the owner picked.
// Readability: a dark scrim sits on top. Performance fallbacks (all disclosed to the owner):
//  - phones (max-width 768px) get a static dotted CSS pattern in the same tint, no WebGL, until mobile speed is proven
//  - reduced motion, hidden tab: animation frozen
//  - if the first seconds render under ~20 fps (weak GPU or software rendering), the animation freezes on its current frame
const LOW_FPS = 20

export function TerminalBackground() {
  const [pause, setPause] = useState(false)
  const [slow, setSlow] = useState(false)
  const [mobile, setMobile] = useState<boolean | null>(null)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 768px)')
    const sync = () => {
      setPause(reduce.matches || document.hidden)
      setMobile(narrow.matches)
    }
    sync()
    reduce.addEventListener('change', sync)
    narrow.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      reduce.removeEventListener('change', sync)
      narrow.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  useEffect(() => {
    if (mobile !== false) return
    let raf = 0
    let frames = 0
    let start = 0
    const tick = (t: number) => {
      if (document.hidden) {
        start = 0
        frames = 0
      } else if (!start) start = t
      else {
        frames++
        if (t - start >= 2500) {
          if ((frames * 1000) / (t - start) < LOW_FPS) setSlow(true)
          return
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const delay = window.setTimeout(() => (raf = requestAnimationFrame(tick)), 1500)
    return () => {
      window.clearTimeout(delay)
      cancelAnimationFrame(raf)
    }
  }, [mobile])
  return (
    <div className="terminal-bg" aria-hidden="true">
      {mobile === false && (
        <FaultyTerminal
          glow={0.2}
          clickEffect="none"
          tint="#2b2f2b"
          timeScale={0.15}
          flickerAmount={0.3}
          glyphs="dots"
          digitSize={1.4}
          glitchAmount={2.1}
          scale={1.2}
          pause={pause || slow}
          mouseReact={false}
          dpr={1.5}
        />
      )}
      {mobile === true && <div className="terminal-bg-static" />}
      <div className="terminal-bg-scrim" />
    </div>
  )
}
