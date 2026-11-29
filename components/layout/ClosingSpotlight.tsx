import ScrollVelocity from '@/components/reactbits/ScrollVelocity'
import type { Locale } from '@/data/studio'

// Closing spotlight above the footer: React Bits Scroll Velocity, giant Orbitron type that speeds up and skews with scroll.
// Static copy below keeps the message readable without JS; the moving band is decorative (aria-hidden).
export function ClosingSpotlight({ locale }: { locale: Locale }) {
  const a = locale === 'id' ? 'BANGUN // RILIS // JALANKAN //' : 'BUILD // SHIP // OPERATE //'
  const b = locale === 'id' ? 'SOFTWARE UNTUK KERJA NYATA //' : 'SOFTWARE FOR REAL WORK //'
  return (
    <section className="spot" aria-label={locale === 'id' ? 'Penutup' : 'Closing'}>
      <p className="spot-sr">{b.replace(' //', '')}</p>
      <div className="spot-band" aria-hidden="true">
        <ScrollVelocity
          texts={[a, b]}
          velocity={60}
          fontSize="clamp(88px, 15vw, 220px)"
          fontWeight={900}
          gap={48}
          fadeEdges
          outlineAlternate
          pauseOnHover={false}
          skewWithVelocity={8}
          className="spot-text"
        />
      </div>
    </section>
  )
}
