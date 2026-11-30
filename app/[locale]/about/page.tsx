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
    locale === 'id' ? 'Tentang Alan' : 'About Alan',
    locale === 'id'
      ? 'Kenalan sama Alan (Maulana Kayyis Purnadiva), full-stack engineer di Jakarta, dan cara dia bikin software'
      : 'Meet Maulana Kayyis Purnadiva (Alan), a full-stack engineer in Jakarta, and how he builds software',
  )
}

export default async function AboutPage({ params }: Props) {
  const locale = await pageLocale(params)
  const principles =
    locale === 'id'
      ? [
          [
            'Pahamin bisnisnya dulu',
            'Cari tau siapa yang pake sistemnya, keputusan apa yang perlu diambil, dan proses mana yang nyangkut',
          ],
          [
            'Pilih solusi yang masuk akal',
            'Pake software yang udah ada kalau cocok, sambungin tools yang udah kepake, dan bikin custom cuma kalau memang perlu',
          ],
          [
            'Konteksnya jangan hilang abis rilis',
            'Dokumentasiin keputusan, review pemakaian, dan tentuin perbaikan berikutnya dari kebutuhan yang keliatan',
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
          <p className="eyebrow">{locale === 'id' ? 'Tentang gue' : 'About me'}</p>
          <h1>
            {locale === 'id'
              ? 'Yo, gue Alan, full-stack engineer di Jakarta'
              : 'Hi, I am Alan, a full-stack engineer in Jakarta'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Gue bantu bisnis ngerancang, bikin, dan ngembangin software yang dipake buat operasional sehari-hari'
              : 'I help businesses design, build, and improve the software behind their everyday operations'}
          </p>
        </header>
        <section className="section detail-grid">
          <div className="prose">
            <p className="eyebrow">{locale === 'id' ? 'Profil' : 'Profile'}</p>
            <h2>Maulana Kayyis Purnadiva</h2>
            <p>
              {locale === 'id'
                ? 'Gue Alan, full-stack engineer. Pengalaman gue bikin aplikasi web, integrasi API, dan maintain sistem yang udah jalan'
                : 'I am Alan, a full-stack engineer with experience building web applications, integrating APIs, and maintaining existing systems'}
            </p>
            <p>
              {locale === 'id'
                ? 'Sempet freelance, ngerjain sistem internal di Studio Dhisan Atelier, sama backend lewat Juke Solutions'
                : 'My experience spans freelance work, internal systems at Studio Dhisan Atelier, and backend work through Juke Solutions'}
            </p>
            <p>
              {locale === 'id'
                ? 'Cara mulainya selalu sama: pahamin masalahnya dulu, tentuin scope yang masuk akal, terus kerjain bareng lo'
                : 'I start by understanding the problem, choosing the right scope, and building it with you'}
            </p>
            <Link className="text-link" href={'/' + locale + '/work'}>
              {locale === 'id' ? 'Lihat proyek & pengalaman' : 'Explore work & experience'}
              <ArrowUpRight size={19} />
            </Link>
          </div>
          <aside className="detail-aside prose">
            <p className="eyebrow">{locale === 'id' ? 'Kontak langsung' : 'Connect directly'}</p>
            <p>
              {locale === 'id'
                ? 'Base di Indonesia, terbuka buat kerja remote sama bisnis di dalam dan luar negeri'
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
            title={locale === 'id' ? 'Teknologi ngikutin kebutuhan, bukan sebaliknya' : 'The need comes before the technology'}
          />
          <div className="principles-grid">
            {principles.map(([title, description]) => (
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
