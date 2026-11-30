'use client'

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'

// Cutout portrait with a cobalt backdrop. Entrance animation always (unless reduced motion);
// pointer parallax only on devices with a fine pointer. Backdrop and portrait move at different depths.
export function HeroPortrait({ alt }: { alt: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 90, damping: 18 })
  const sy = useSpring(py, { stiffness: 90, damping: 18 })
  const imgX = useTransform(sx, (v) => v * 8)
  const imgY = useTransform(sy, (v) => v * 6)

  useEffect(() => {
    // parallax only with a fine pointer (not touch) and when motion is allowed; otherwise the values stay 0
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect()
      if (!box) return
      px.set(Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2))))
      py.set(Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2))))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, px, py])

  return (
    <div className="portrait" ref={ref}>
      <motion.div
        className="portrait-frame"
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <motion.div className="portrait-img" style={{ x: imgX, y: imgY }}>
          {/* plain img with srcset: the artwork is pre-sized webp (800/1200/1600), so the image optimizer is not needed */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/portrait-comic-1200.webp"
            srcSet="/brand/portrait-comic-800.webp 800w, /brand/portrait-comic-1200.webp 1200w, /brand/portrait-comic-1600.webp 1600w"
            sizes="(max-width: 860px) 132vw, 740px"
            alt={alt}
            width={1600}
            height={1600}
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
