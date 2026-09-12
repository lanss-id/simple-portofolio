import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectCTA, SectionHeading } from '@/components/studio/Primitives'
import { site } from '@/data/studio'
import { pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/about',
    locale === 'id' ? 'Tentang Lanss & Founder' : 'About Lanss & the Founder',
    locale === 'id'
      ? 'Kenali Lanss, studio teknologi independen yang dipimpin Maulana Kayyis Purnadiva, dan pendekatannya dalam membangun sistem bisnis'
      : 'Meet Lanss, the independent technology studio led by Maulana Kayyis Purnadiva, and its approach to building business systems',
  )
}

export default async function AboutPage({ params }: Props) {
  const locale = await pageLocale(params)
  const principles =
    locale === 'id'
      ? [
          [
            'Pahami bisnisnya',
            'Cari tahu siapa yang menggunakan sistem, keputusan apa yang perlu dibuat, dan bagian proses mana yang menghambat pekerjaan',
          ],
          [
            'Pilih solusi yang masuk akal',
            'Gunakan software yang sudah tersedia jika sesuai, hubungkan alat yang sudah ada, dan bangun khusus ketika kebutuhan memang menuntutnya',
          ],
          [
            'Jaga konteks setelah peluncuran',
            'Dokumentasikan keputusan, tinjau penggunaan, dan tentukan perbaikan berikutnya berdasarkan kebutuhan yang terlihat',
          ],
        ]
      : [
          [
            'Understand the business',
            'Find out who uses the system, which decisions they need to make, and where the current process gets in their way',
          ],
          [
            'Choose the practical solution',
            'Use existing software where it fits, connect the tools already in place, and build custom when the need calls for it',
          ],
          [
            'Carry the context forward',
            'Document decisions, review usage, and choose the next improvement based on what the business needs after launch',
          ],
        ]

  return (
    <main id="main">
      <div className="shell">
        <header className="page-intro">
          <p className="eyebrow">{locale === 'id' ? 'Tentang Lanss' : 'About Lanss'}</p>
          <h1>
            {locale === 'id'
              ? 'Studio independen, bekerja langsung dengan founder'
              : 'An independent studio, working directly with the founder'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Lanss membantu bisnis berkembang merancang, membangun, dan mengembangkan software yang mendukung operasional sehari-hari'
              : 'Lanss helps growing businesses design, build, and improve the software behind their everyday operations'}
          </p>
        </header>
        <section className="section detail-grid">
          <div className="prose">
            <p className="eyebrow">{locale === 'id' ? 'Founder' : 'The founder'}</p>
            <h2>Maulana Kayyis Purnadiva</h2>
            <p>
              {locale === 'id'
                ? 'Dikenal sebagai Alan, saya adalah engineer di balik Lanss, dengan pengalaman membangun aplikasi web, mengintegrasikan API, dan memelihara sistem yang sudah berjalan'
                : 'Known as Alan, I am the engineer behind Lanss, with experience building web applications, integrating APIs, and maintaining existing systems'}
            </p>
            <p>
              {locale === 'id'
                ? 'Pengalaman saya mencakup pekerjaan freelance, pengembangan sistem internal di Studio Dhisan Atelier, frontend di PT Global Intermedia, dan backend melalui Juke Solutions'
                : 'My experience spans freelance work, internal systems at Studio Dhisan Atelier, frontend engineering at PT Global Intermedia, and backend work through Juke Solutions'}
            </p>
            <p>
              {locale === 'id'
                ? 'Lanss membawa pengalaman itu ke dalam kerja sama yang dimulai dari memahami masalah bisnis, memilih lingkup yang tepat, lalu membangunnya bersama Anda'
                : 'Lanss brings that experience into an engagement that starts with understanding the business problem, choosing the right scope, and building it with you'}
            </p>
            <Link className="text-link" href={'/' + locale + '/work'}>
              {locale === 'id' ? 'Lihat proyek & pengalaman' : 'Explore work & experience'}
              <ArrowUpRight size={19} />
            </Link>
          </div>
          <aside className="detail-aside prose">
            <p className="eyebrow">{locale === 'id' ? 'Terhubung langsung' : 'Connect directly'}</p>
            <p>
              {locale === 'id'
                ? 'Berbasis di Indonesia, terbuka untuk kerja sama jarak jauh dengan bisnis di Indonesia dan internasional'
                : 'Based in Indonesia, open to remote engagements with businesses in Indonesia and internationally'}
            </p>
            <p>
              <a className="text-link" href={site.github}>
                GitHub
                <ArrowUpRight size={18} />
              </a>
            </p>
            <p>
              <a className="text-link" href={site.linkedin}>
                LinkedIn
                <ArrowUpRight size={18} />
              </a>
            </p>
            <p>
              <a className="text-link" href={'mailto:' + site.email}>
                {site.email}
                <ArrowUpRight size={18} />
              </a>
            </p>
          </aside>
        </section>
        <section className="section">
          <SectionHeading
            number="01"
            label={locale === 'id' ? 'Prinsip kerja' : 'Working principles'}
            title={locale === 'id' ? 'Teknologi mengikuti kebutuhan' : 'The need comes before the technology'}
          />
          <div className="principles-grid">
            {principles.map(([title, description], index) => (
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
