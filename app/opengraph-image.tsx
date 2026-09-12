import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#f6f7f9',
          color: '#171c26',
          padding: 70,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24 }}>
          <span>LANSS ↗</span>
          <span>Independent technology studio</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 86,
            letterSpacing: -4,
            fontWeight: 700,
            lineHeight: 1.03,
            maxWidth: 1000,
          }}
        >
          Software systems for growing businesses
        </div>
        <div style={{ display: 'flex', color: '#2e5bc7', fontSize: 25 }}>
          Business systems · AI & automation · Continuous engineering
        </div>
      </div>
    ),
    size,
  )
}
