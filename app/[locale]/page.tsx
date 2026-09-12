import Link from 'next/link'
import { ArrowDown, ArrowUpRight, ArrowRight, Check } from 'lucide-react'
import { services, site, work } from '@/data/studio'
import { pageLocale, pageMetadata, jsonLd } from '@/lib/site'
import { ProjectCTA, SectionHeading, ServiceList, WorkCard } from '@/components/studio/Primitives'

const copy = {
  id: {
    title: 'Software untuk bisnis yang terus berkembang',
    description:
      'Lanss membantu bisnis merancang sistem operasional, membangun produk digital, dan mengotomasi pekerjaan berulang',
    hero: (
      <>
        Software yang
        <br />
        bekerja untuk
        <br />
        <span>bisnis Anda</span>
      </>
    ),
    intro:
      'Dari operasional yang masih manual sampai produk digital berikutnya, Lanss membantu Anda merancang, membangun, dan mengembangkan sistem yang tepat',
    project: 'Diskusikan proyek',
    work: 'Lihat karya',
    base: 'Berbasis di Indonesia · Terbuka untuk kerja remote',
    strip: ['Sistem bisnis', 'Produk digital', 'AI & otomasi', 'Partner teknologi'],
    problemTitle: 'Bisnis berkembang,\nsistem ikut tertinggal?',
    problems: [
      [
        'Terlalu banyak kerja manual',
        'Data disalin berulang, persetujuan terselip di chat, dan spreadsheet makin sulit diandalkan',
      ],
      [
        'Aplikasi jalan sendiri-sendiri',
        'Informasi terpisah di banyak tempat, membuat tim sulit melihat gambaran yang utuh',
      ],
      [
        'Sistem perlu terus berkembang',
        'Ada fitur yang dibutuhkan, integrasi baru, dan perbaikan yang menunggu dikerjakan',
      ],
    ],
    process: [
      ['Pahami', 'Mulai dari proses bisnis, hambatan, dan hasil yang ingin dicapai'],
      ['Rancang', 'Tentukan solusi, ruang lingkup, dan prioritas yang masuk akal'],
      ['Bangun', 'Implementasi bertahap dengan demo, pengujian, dan dokumentasi'],
      ['Kembangkan', 'Evaluasi penggunaan nyata dan tentukan perbaikan berikutnya'],
    ],
    founder: 'Satu partner, dari percakapan pertama sampai sistem berjalan',
    founderBody:
      'Lanss didirikan dan dijalankan oleh Alan, Maulana Kayyis Purnadiva, seorang full stack engineer dengan pengalaman aplikasi bisnis, integrasi AI, dan sistem informasi pendidikan',
    retainer: 'Peluncuran bukan\nakhir pekerjaan',
    retainerBody:
      'Bisnis berubah, software Anda juga perlu berkembang, Continuous Engineering memberi ruang untuk fitur baru, perbaikan, integrasi, dan keputusan teknis secara berkelanjutan',
  },
  en: {
    title: 'Software systems for growing businesses',
    description:
      'Lanss builds business systems, digital products, and AI automation for growing businesses in Indonesia and beyond',
    hero: (
      <>
        Software that
        <br />
        works for
        <br />
        <span>your business</span>
      </>
    ),
    intro:
      'From the operations you run today to the product you want to launch next, Lanss helps you design, build, and improve the right software systems',
    project: 'Discuss a project',
    work: 'View our work',
    base: 'Based in Indonesia · Working remotely',
    strip: ['Business systems', 'Digital products', 'AI & automation', 'Technology partnership'],
    problemTitle: 'Business is growing\nYour systems should too',
    problems: [
      [
        'Too much manual work',
        'Copying the same data, chasing approvals in chat, and keeping spreadsheets in sync',
      ],
      [
        'Tools that do not connect',
        'Information sits in different places, making it difficult to see the full picture',
      ],
      [
        'Software that needs to evolve',
        'New features, integrations, and improvements need someone to see them through',
      ],
    ],
    process: [
      ['Understand', 'Start with your operations, the bottlenecks, and the outcome you need'],
      ['Design', 'Agree on a practical solution, a clear scope, and the right priorities'],
      ['Build', 'Deliver in stages with demos, testing, and documentation'],
      ['Improve', 'Review real usage and decide what the business needs next'],
    ],
    founder: 'One partner, from the first conversation to the working system',
    founderBody:
      'Lanss is founded and operated by Alan, Maulana Kayyis Purnadiva, a full stack engineer with experience in business applications, AI integration, and education information systems',
    retainer: 'Launch is just\nthe beginning',
    retainerBody:
      'Your business changes, and your software should keep up, Continuous Engineering makes room for new features, fixes, integrations, and ongoing technical decisions',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  return pageMetadata(locale, '', copy[locale].title, copy[locale].description)
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  const c = copy[locale]
  const selected = work
    .filter((project) => ['emis-government', 'skaters-ecommerce'].includes(project.slug))
    .reverse()
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            '@id': site.url + '/#studio',
            name: 'Lanss',
            url: site.url,
            description: c.description,
            areaServed: ['Indonesia', 'Worldwide'],
            founder: {
              '@type': 'Person',
              name: 'Maulana Kayyis Purnadiva',
              alternateName: 'Alan',
              sameAs: [site.github, site.linkedin],
            },
            sameAs: [site.github, site.linkedin],
            knowsAbout: services.map((service) => service.title.en),
          }),
        }}
      />
      <section className="shell hero">
        <div className="hero-meta">
          <p className="eyebrow">
            <span className="status-dot" /> Independent technology studio
          </p>
          <span className="mono">IDN · REMOTE</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>{c.hero}</h1>
            <p className="hero-description">{c.intro}</p>
            <div className="hero-actions">
              <Link className="button" href={'/' + locale + '/consultation'}>
                {c.project}
                <ArrowUpRight size={21} />
              </Link>
              <Link className="text-link" href={'/' + locale + '/work'}>
                {c.work}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div
            className="hero-diagram"
            aria-label={
              locale === 'id'
                ? 'Sistem yang menghubungkan operasional, data, dan pelanggan'
                : 'Systems connecting operations, data, and customers'
            }
            role="img"
          >
            <div className="diagram-label mono">THE CONNECTED BUSINESS</div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="core-mark">
              L<span>↗</span>
            </div>
            <div className="diagram-item diagram-a">
              <span className="diagram-symbol">↳</span>
              <span>
                {locale === 'id' ? 'Operasional' : 'Operations'}
                <small>01 / SYSTEMS</small>
              </span>
            </div>
            <div className="diagram-item diagram-b">
              <span className="diagram-symbol">⌘</span>
              <span>
                {locale === 'id' ? 'Alur kerja' : 'Workflows'}
                <small>02 / AUTOMATION</small>
              </span>
            </div>
            <div className="diagram-item diagram-c">
              <span className="diagram-symbol">↗</span>
              <span>
                {locale === 'id' ? 'Pelanggan' : 'Customers'}
                <small>03 / PRODUCTS</small>
              </span>
            </div>
            <div className="diagram-bottom">
              <span className="status-dot" />
              {locale === 'id' ? 'Dirancang untuk bekerja bersama' : 'Designed to work together'}
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>{c.base}</span>
          <a href="#services" className="scroll-link">
            {locale === 'id' ? 'Jelajahi Lanss' : 'Explore Lanss'}
            <ArrowDown size={15} />
          </a>
        </div>
      </section>
      <div className="capability-strip">
        <div className="shell">
          {c.strip.map((label) => (
            <span key={label}>
              <span>+</span>
              {label}
            </span>
          ))}
        </div>
      </div>
      <section className="section shell" id="services">
        <SectionHeading
          number="01"
          label={locale === 'id' ? 'Yang kami kerjakan' : 'What we do'}
          title={
            locale === 'id'
              ? 'Dari masalah bisnis\nke sistem yang bekerja'
              : 'Business problems\nMeet working systems'
          }
        />
        <ServiceList locale={locale} />
      </section>
      <section className="section problems-section">
        <div className="shell problems-layout">
          <div>
            <p className="eyebrow">02 / {locale === 'id' ? 'Titik awal' : 'A familiar starting point'}</p>
            <h2>{c.problemTitle}</h2>
            <p className="section-lead">
              {locale === 'id'
                ? 'Solusi yang tepat dimulai dari memahami pekerjaan sehari-hari, sebelum menentukan teknologinya'
                : 'The right solution starts with understanding the day-to-day work, before choosing the technology'}
            </p>
          </div>
          <div className="problem-list">
            {c.problems.map(([title, body], index) => (
              <div key={title}>
                <span className="mono">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section shell">
        <SectionHeading
          number="03"
          label={locale === 'id' ? 'Pengalaman terpilih' : 'Selected experience'}
          title={
            locale === 'id'
              ? 'Ada pekerjaan nyata\ndi balik pendekatan ini'
              : 'Real work behind\nthe approach'
          }
          link={locale === 'id' ? 'Semua karya' : 'All work'}
          href={'/' + locale + '/work'}
        />
        <p className="work-context">
          {locale === 'id'
            ? 'Pilihan kontribusi Alan melalui pekerjaan profesional, proyek pribadi, dan open source'
            : 'Selected contributions by Alan through professional roles, personal projects, and open source'}
        </p>
        <div className="work-grid">
          {selected.map((project, index) => (
            <WorkCard key={project.slug} project={project} locale={locale} index={index} />
          ))}
        </div>
      </section>
      <section className="section shell process-section">
        <SectionHeading
          number="04"
          label={locale === 'id' ? 'Cara kerja' : 'How we work'}
          title={
            locale === 'id'
              ? 'Jelas dari awal\nBerkembang bersama'
              : 'Clear from the start\nBuilt to keep moving'
          }
        />
        <div className="process-grid">
          {c.process.map(([title, body], index) => (
            <div key={title}>
              <div className="process-number">
                <span>0{index + 1}</span>
                <ArrowRight size={21} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="retainer-section">
        <div className="shell retainer-layout">
          <div className="retainer-art" aria-hidden="true">
            <span>↗</span>
            <span>↗</span>
            <span>↗</span>
          </div>
          <div>
            <p className="eyebrow">05 / CONTINUOUS ENGINEERING</p>
            <h2>{c.retainer}</h2>
            <p>{c.retainerBody}</p>
            <ul className="retainer-points">
              {(locale === 'id'
                ? ['Prioritas yang disepakati', 'Iterasi dan integrasi', 'Evaluasi berkala']
                : ['Agreed priorities', 'Iterations and integrations', 'Regular reviews']
              ).map((point) => (
                <li key={point}>
                  <Check size={17} />
                  {point}
                </li>
              ))}
            </ul>
            <Link className="text-link" href={'/' + locale + '/services/continuous-engineering'}>
              {locale === 'id' ? 'Kenali cara kerjanya' : 'Explore the engagement'}
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section shell founder-layout">
        <div className="founder-stamp">
          <span className="mono">FOUNDER / ENGINEER</span>
          <div>
            Alan<span>↗</span>
          </div>
          <span className="mono">INDONESIA · REMOTE</span>
        </div>
        <div>
          <p className="eyebrow">
            06 / {locale === 'id' ? 'Orang di balik Lanss' : 'The person behind Lanss'}
          </p>
          <h2>{c.founder}</h2>
          <p>{c.founderBody}</p>
          <Link className="text-link" href={'/' + locale + '/about'}>
            {locale === 'id' ? 'Tentang studio' : 'About the studio'}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <ProjectCTA locale={locale} />
    </main>
  )
}
