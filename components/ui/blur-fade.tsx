'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Adapted from Magic UI Blur Fade, with visible server output and reduced-motion support
export function BlurFade({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={'blur-fade ' + className}
      initial={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      animate={
        reduceMotion
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : {
              opacity: [0.4, 1],
              y: [8, 0],
              filter: ['blur(3px)', 'blur(0px)'],
            }
      }
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
