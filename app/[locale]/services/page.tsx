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
      ? 'Sistem bisnis, AI dan otomasi, serta pengembangan berkelanjutan untuk operasional bisnis yang berkembang'
      : 'Business systems, AI and automation, and continuous engineering for the operations of growing businesses',
  )
}

export default async function ServicesPage({ params }: Props) {
  const locale = await pageLocale(params)
  const steps =
    locale === 'id'
      ? [
          [
            'Pahami prosesnya',
            'Mulai dari cara bisnis Anda bekerja, hambatannya, dan hasil yang ingin dicapai',
          ],
          [
            'Tentukan yang perlu dibangun',
            'Pilih perubahan yang masuk akal, termasuk menggunakan atau menghubungkan aplikasi yang sudah ada',
          ],
          [
            'Bangun dan tinjau bersama',
            'Kerjakan lingkup yang disepakati, uji alur pengguna, dan tinjau hasil sebelum menentukan langkah berikutnya',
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
              ? 'Software yang mengikuti cara bisnis Anda bekerja'
              : 'Software that fits the way your business works'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Dari sistem operasional hingga otomasi dan pengembangan berkelanjutan, mulai dari masalah yang perlu diselesaikan'
              : 'From operational systems to automation and ongoing engineering, start with the problem that needs solving'}
          </p>
        </header>
        <section className="section" aria-label={locale === 'id' ? 'Layanan Lanss' : 'Lanss services'}>
          <ServiceList locale={locale} />
        </section>
        <section className="section">
          <SectionHeading
            number="01"
            label={locale === 'id' ? 'Cara kerja' : 'How we work'}
            title={
              locale === 'id'
                ? 'Kebutuhan bisnis menentukan langkahnya'
                : 'The business need sets the direction'
            }
          />
          <div className="principles-grid">
            {steps.map(([title, description], index) => (
              <article className="prose" key={title}>
                <p className="eyebrow">0{index + 1}</p>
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
