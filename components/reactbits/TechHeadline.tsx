'use client'

import { useEffect, useState } from 'react'
import TechText from './TechText'

// Hero headline built from React Bits Tech Text, one line per canvas. The real text stays in the DOM
// (readable without JS, selectable, announced by screen readers) and is only made transparent once the canvases run.
export function TechHeadline({ lines, label }: { lines: string[]; label: string }) {
  const [ready, setReady] = useState(false)
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const q = window.matchMedia('(max-width: 860px)')
    const on = () => setSmall(q.matches)
    on()
    q.addEventListener('change', on)
    setReady(true)
    return () => q.removeEventListener('change', on)
  }, [])
  const [avail, setAvail] = useState(300)
  const [vw, setVw] = useState(1200)
  const [vh, setVh] = useState(900)
  useEffect(() => {
    const on = () => {
      setAvail(window.innerWidth - 32 - 36)
      setVw(window.innerWidth)
      setVh(window.innerHeight)
    }
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  // Mono glyphs are ~0.6em wide. Every canvas fits itself to its own box, so lines of different length used to end up at
  // different sizes. Wrap long lines on purpose (max 16 chars) and give every line the same size, fitted to the longest.
  const rows = lines.flatMap((line, src) => {
    if (line.length <= 16 || !line.includes(' ')) return [{ text: line, src }]
    const cut = line.lastIndexOf(" ", 16) > 0 ? line.lastIndexOf(" ", 16) : line.indexOf(' ')
    return [{ text: line.slice(0, cut), src }, { text: line.slice(cut + 1), src }]
  })
  const longest = Math.max(...rows.map((r) => r.text.length))
  // Above 1024px the hero grid is [text | portrait of clamp(360px, 30vw, 560px)] with a 56px gap inside a (viewport - 64px) shell (see theme.css),
  // so the headline column grows with the screen instead of stopping at 640px. Size is also capped by viewport height
  // (3 rows of 1.25 x size plus about 430px of nav, kicker, intro and buttons) so intro and CTAs stay above the fold. Narrower desktops keep the old 640px column.
  const wide = vw > 1024
  const colWidth = small ? avail : wide ? Math.max(640, vw - 64 - Math.min(560, Math.max(360, Math.round(vw * 0.3))) - 56) : 640
  const size = Math.min(small ? 54 : wide ? Math.max(76, Math.min(220, Math.round(vw * 0.1), Math.floor((vh - 430) / 3.75))) : 76, Math.floor((colWidth * 0.86) / (longest * 0.6)))
  // TechText also fits each canvas to its box height by the ink of its own text (descenders shrink a line), so the box
  // must be tall enough to never bind; the extra height is pulled back with a negative margin to keep the lines tight.
  const h = Math.round(size * 1.6)
  const pull = -Math.round(size * (small ? 0.3 : 0.35))
  return (
    <h1 className={'tt-h1' + (ready ? ' tt-ready' : '')} aria-label={label} style={wide && !small ? { maxWidth: colWidth } : undefined}>
      {rows.map(({ text: line, src: i }, k) => (
        <span className="tt-line" key={line + k} style={{ height: h, marginBottom: pull }}>
          <span className="tt-text" aria-hidden="true">{line}</span>
          {ready && (
            <span className="tt-canvas" aria-hidden="true">
              <TechText
                text={line}
                fontWeight={800}
                fontSize={size}
                letterSpacing={-0.02}
                color={i === 1 ? '#5ee7ff' : '#ffffff'}
                accentColor="#2b59ff"
                align="left"
                intro="assemble"
                introDuration={1.4}
                sweep={true}
                reveal="letter"
                speed={0.8}
                labels={false}
                specks={6}
                draggable={false}
                clickKick={true}
              />
            </span>
          )}
        </span>
      ))}
    </h1>
  )
}
