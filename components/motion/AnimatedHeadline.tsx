'use client'

import { Children, Fragment, isValidElement, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Word-by-word reveal for the hero h1. Words are real text (screen readers read the h1 as one sentence).
// The <em> accent gets a highlight wipe after the words land. Reduced motion: renders final state, no animation.
export function AnimatedHeadline({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  let n = 0
  const word = (w: string, key: string) => {
    const i = n++
    return (
      <span className="hw" key={key}>
        <motion.span
          className="hw-in"
          initial={reduce ? false : { y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {w}
        </motion.span>
      </span>
    )
  }
  const walk = (node: ReactNode, path: string): ReactNode =>
    Children.map(node, (child, idx) => {
      const key = path + idx
      if (typeof child === 'string')
        return child
          .split(/\s+/)
          .filter(Boolean)
          .map((w, j) => (
            <Fragment key={key + '-' + j}>
              {j > 0 || /^\s/.test(child) ? ' ' : null}
              {word(w, key + '-' + j)}
              {j === child.split(/\s+/).filter(Boolean).length - 1 && /\s$/.test(child) ? ' ' : null}
            </Fragment>
          ))
      if (isValidElement<{ children?: ReactNode }>(child)) {
        if (child.type === 'em') {
          const start = n
          const inner = walk(child.props.children, key + 'e')
          return (
            <motion.em
              key={key}
              initial={reduce ? false : { backgroundSize: '0% 100%' }}
              animate={{ backgroundSize: '100% 100%' }}
              transition={{ duration: 0.6, delay: 0.08 * start + 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {inner}
            </motion.em>
          )
        }
        return <Fragment key={key}>{walk(child.props.children, key)}</Fragment>
      }
      return child
    })
  return <>{walk(children, 'h')}</>
}
