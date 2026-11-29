import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const svg = (await readFile(path.join(process.cwd(), 'public/brand/lanss-logo.svg'), 'utf8')).replace('currentColor', '#ffffff')
  const logo = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64')
  const f800 = await readFile(path.join(process.cwd(), 'public/fonts/jetbrains-mono-latin-800.woff'))
  const f400 = await readFile(path.join(process.cwd(), 'public/fonts/jetbrains-mono-latin-400.woff'))
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #070b1f 0%, #0b1433 70%, #10206b 100%)',
          color: '#ffffff',
          padding: 70,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'JetBrains Mono', borderLeft: '8px solid #2b59ff',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24 }}>
          <img src={logo} width={165} height={50} alt="" />
          <span style={{ color: '#5ee7ff' }}>full-stack engineer · jakarta</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            letterSpacing: -2,
            fontWeight: 800,
            lineHeight: 1.05,
            textShadow: '4px 0 #ff2bd6, -4px 0 #2b59ff',
            maxWidth: 1000,
          }}
        >
          Hi, I'm Alan. I build web apps, APIs and AI automation.
        </div>
        <div style={{ display: 'flex', color: '#2b59ff', fontSize: 25 }}>
          lanss.my.id
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'JetBrains Mono', data: f400, weight: 400, style: 'normal' },
        { name: 'JetBrains Mono', data: f800, weight: 800, style: 'normal' },
      ],
    },
  )
}
