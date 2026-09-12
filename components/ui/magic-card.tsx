'use client'

import type { ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react'

// Adapted from Magic UI Magic Card, retaining its pointer spotlight with semantic theme colors
export function MagicCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion()
  const mouseX = useMotionValue(-400)
  const mouseY = useMotionValue(-400)
  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, var(--accent-soft), transparent 80%)`
  return (
    <div
      className={'magic-card ' + className}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        mouseX.set(event.clientX - rect.left)
        mouseY.set(event.clientY - rect.top)
      }}
      onPointerLeave={() => {
        mouseX.set(-400)
        mouseY.set(-400)
      }}
    >
      <motion.div className="magic-spotlight" style={{ background }} aria-hidden="true" />
      <div className="magic-card-content">{children}</div>
    </div>
  )
}
