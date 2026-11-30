'use client'

import { useEffect, useState } from 'react'
import FaultyTerminal from '@/components/reactbits/FaultyTerminal'

// Fixed full-page backdrop. Settings come from the reactbits.dev Faulty Terminal link the owner picked.
// Readability: a dark scrim sits on top of the canvas. Performance: phones render at dpr 1 with a lower
// frame cost, and the animation is frozen for visitors who prefer reduced motion or while the tab is hidden.
export function TerminalBackground() {
  const [pause, setPause] = useState(false)
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 768px)')
    const sync = () => {
      setPause(reduce.matches || document.hidden)
      setSmall(narrow.matches)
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
  return (
    <div className="terminal-bg" aria-hidden="true">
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
        pause={pause}
        mouseReact={false}
        dpr={small ? 1 : 1.5}
      />
      <div className="terminal-bg-scrim" />
    </div>
  )
}
