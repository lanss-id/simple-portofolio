'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

// Page transition: a neon line sweeps across the top while the page slides in with a slight glitch skew.
// Opacity and transform only, so it stays cheap on phones.
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <>
      <motion.div
        className="route-line"
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: [1, 1, 0] }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <motion.div
        initial={{ opacity: 0, x: -14, skewX: -1.5 }}
        animate={{ opacity: 1, x: 0, skewX: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </>
  )
}
