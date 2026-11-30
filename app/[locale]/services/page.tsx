import { ProjectCTA, SectionHeading, ServiceList } from '@/components/studio/Primitives'
import { pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/services',
    locale === 'id' ? 'Layanan' : 'Services',
    locale === 'id'
      ? 'Sistem bisnis, AI & otomasi, dan continuous engineering buat operasional bisnis yang berkembang'
      : 'Business systems, AI and automation, and continuous engineering for the operations of growing businesses',
  )
}

export default async function ServicesPage({ params }: Props) {
  const locale = await pageLocale(params)
  const steps =
    locale === 'id'
      ? [
          [
            'Pahamin prosesnya',
            'Mulai dari cara bisnis lo jalan, di mana nyangkutnya, dan hasil yang lo mau',
          ],
          [
            'Tentuin apa yang perlu dibangun',
            'Pilih perubahan yang paling masuk akal, termasuk pake atau nyambungin aplikasi yang udah ada',
          ],
          [
            'Kerjain dan review bareng',
            'Kerjain scope yang udah disepakatin, tes alur penggunanya, terus review hasilnya sebelum lanjut ke langkah berikutnya',
          ],
        ]
      : [
          [
            'Understand the work',
            'Start with how your business operates, where it gets stuck, and the outcome you need',
          ],
          [
            'Choose what to build',
            'Find the practical change, including using or connecting the tools you already have',
          ],
          [
            'Build and review together',
            'Deliver the agreed scope, test the user journeys, and review the result before choosing the next step',
          ],
        ]

  return (
    <main id="main">
      <div className="shell">
        <header className="page-intro">
          <p className="eyebrow">{locale === 'id' ? 'Layanan' : 'Services'}</p>
          <h1>
            {locale === 'id'
              ? 'Software yang ngikutin cara bisnis lo jalan'
              : 'Software that fits the way your business works'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Dari sistem operasional, otomasi, sampai pengembangan lanjutan. Semuanya mulai dari masalah yang mau diberesin'
              : 'From operational systems to automation and ongoing engineering, start with the problem that needs solving'}
          </p>
        </header>
        <section className="section" aria-label={locale === 'id' ? 'Layanan freelance' : 'Freelance services'}>
          <ServiceList locale={locale} />
        </section>
        <section className="section">
          <SectionHeading
            number="01"
            label={locale === 'id' ? 'Cara kerja' : 'How I work'}
            title={
              locale === 'id'
                ? 'Kebutuhan bisnis lo yang nentuin arahnya'
                : 'The business need sets the direction'
            }
          />
          <div className="principles-grid">
            {steps.map(([title, description]) => (
              <article className="prose" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <ProjectCTA locale={locale} />
    </main>
  )
}
