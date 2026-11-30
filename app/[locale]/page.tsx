import { TechHeadline } from '@/components/reactbits/TechHeadline'
import { Item, Press, Reveal, Stagger } from '@/components/motion/Reveal'
import { HeroPortrait } from '@/components/studio/HeroPortrait'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import CurvedLoop from '@/components/reactbits/CurvedLoop'
import { SakugaButton } from '@/components/sakuga/SakugaButton'
import { ProjectCTA } from '@/components/studio/Primitives'
import { services, site, work } from '@/data/studio'
import { jsonLd, pageLocale, pageMetadata } from '@/lib/site'

const copy = {
  id: {
    title: 'Alan, full-stack engineer di Jakarta',
    description:
      'Portofolio Maulana Kayyis Purnadiva (Alan), full-stack engineer di Jakarta yang membangun aplikasi web, integrasi API, dan otomasi AI',
    kicker: 'lanss // alan, full-stack engineer',
    headlineLines: ['YOO IM', 'FULLSTACK', 'AI DEV'],
    headlineLabel: 'YOO IM FULLSTACK AI DEV',
    headline: (
      <>
        YOO IM FULLSTACK AI DEV
      </>
    ),
    loops: ['Next.js Node Postgres', 'Full-stack API Otomasi AI', 'Jakarta UTC+7'],
    quote: 'Anda berdiskusi langsung dengan orang yang menulis kodenya.',
    role: 'full-stack engineer',
    intro: 'Saya membangun aplikasi web, integrasi API, dan otomasi AI.',
    contact: 'Ayo ngobrol',
    viewWork: 'Lihat karya',
    workTitle: 'Pilihan proyek',
    workDescription: 'Buka kartu untuk case study lengkap',
    featuredContext: 'Commerce · Kontribusi open source',
    featuredDescription: 'Modul toko dan notifikasi pesanan untuk platform commerce open source',
    featuredRole: 'Kontribusi Alan pada backend',
    caseStudy: 'Lihat case study',
    source: 'Storefront oleh Inifarhan',
    servicesTitle: 'Layanan',
    servicesDescription:
      'Mulai dari satu proses yang merepotkan, sampai aplikasi yang perlu dibangun dari awal',
    processTitle: 'Mulai kecil, kerjakan dengan jelas',
    steps: [
      ['Ceritakan kebutuhannya', 'Kita bahas cara kerja tim Anda dan bagian yang ingin diperbaiki'],
      ['Sepakati lingkupnya', 'Tentukan prioritas, hasil yang akan diserahkan, dan cara menilai hasilnya'],
      ['Lihat perkembangannya', 'Demo bertahap memberi ruang untuk mencoba dan memberi masukan'],
      ['Lanjutkan yang dibutuhkan', 'Setelah rilis, kita bisa melanjutkan fitur, integrasi, dan perbaikan'],
    ],
    founderTitle: 'Kenalan, saya Alan',
    founderBody:
      'Saya full-stack engineer di Jakarta. Saya mengerjakan aplikasi web, integrasi API, dan otomasi, dan memelihara repro-doctor yang open source',
    founderLink: 'Tentang saya',
  },
  en: {
    title: 'Alan, full-stack engineer in Jakarta',
    description:
      'Portfolio of Maulana Kayyis Purnadiva (Alan), a full-stack engineer in Jakarta building web apps, API integrations and AI automation',
    kicker: 'lanss // alan, full-stack engineer',
    headlineLines: ['YOO IM', 'FULLSTACK', 'AI DEV'],
    headlineLabel: 'YOO IM FULLSTACK AI DEV',
    headline: (
      <>
        YOO IM FULLSTACK AI DEV
      </>
    ),
    loops: ['Next.js Node Postgres', 'Full-stack APIs Automation AI', 'Jakarta UTC+7'],
    quote: 'You talk to the person who writes the code.',
    role: 'full-stack engineer',
    intro: 'I build web apps, API integrations and AI automation.',
    contact: "Let's talk",
    viewWork: 'View work',
    workTitle: 'Selected work',
    workDescription: 'Open a card for the full case study',
    featuredContext: 'Commerce · Open-source contribution',
    featuredDescription: 'Store modules and order notifications for an open-source commerce platform',
    featuredRole: 'Alan contributed to the backend',
    caseStudy: 'View case study',
    source: 'Storefront by Inifarhan',
    servicesTitle: 'Services',
    servicesDescription:
      'Start with a process that needs fixing, or an application that needs to be built from scratch',
    processTitle: 'Start small, keep the work clear',
    steps: [
      ['Talk through the need', 'We talk through how your team works and what you want to improve'],
      ['Agree on the scope', 'Set priorities, deliverables, and how to judge the result'],
      ['See it take shape', 'Regular demos leave room to try things and give feedback'],
      ['Build on what works', 'After launch, I can keep going with features, integrations, and fixes'],
    ],
    founderTitle: 'Meet Alan',
    founderBody:
      'I am a full-stack engineer in Jakarta. I work on web applications, API integrations and automation, and I maintain the open-source repro-doctor',
    founderLink: 'About me',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  return pageMetadata(locale, '', copy[locale].title, copy[locale].description)
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  const c = copy[locale]
  return (
    <main id="main" className="cy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'Person',
            '@id': site.url + '/#alan',
            name: 'Maulana Kayyis Purnadiva',
            alternateName: ['Alan', 'Lanss'],
            jobTitle: 'Full-stack engineer',
            url: site.url,
            description: c.description,
            sameAs: [site.github, site.linkedin],
            knowsAbout: services.map((service) => service.title.en),
          }),
        }}
      />
      <section className="shell n-hero">
        <p className="n-kicker">
          <i aria-hidden="true" />
          <span className="kicker-text">
            {c.kicker}
            <b className="cursor" aria-hidden="true" />
          </span>
        </p>
        <TechHeadline lines={c.headlineLines} label={c.headlineLabel} />
        <HeroPortrait alt={locale === 'id' ? 'Foto Maulana Kayyis Purnadiva (Alan)' : 'Portrait of Maulana Kayyis Purnadiva (Alan)'} />
        <div className="n-hero-row">
          <div>
            <p>{c.intro}</p>
            <div className="hero-actions">
              <Press>
                <SakugaButton href={'/' + locale + '/consultation'}>{c.contact}</SakugaButton>
              </Press>
              <SakugaButton href={'/' + locale + '/work'} variant="secondary">{c.viewWork}</SakugaButton>
            </div>
          </div>
        </div>
      </section>
        <div className="shell hero-loop" aria-label={locale === 'id' ? 'Stack, fokus, dan lokasi' : 'Stack, focus and base'}>
          {c.loops.map((text, i) => (
            <div className="hero-loop-row" key={text}>
              <CurvedLoop
                marqueeText={text}
                shape="line"
                separator="/"
                speed={1}
                direction={i % 2 === 0 ? 'left' : 'right'}
                fontSize={84}
                fontWeight={800}
                letterSpacing={-2}
                edgeFade={0.4}
                outline
                color={i === 1 ? '#8fb4ff' : '#5ee7ff'}
                separatorColor="#ff2bd6"
                scrollBoost={2}
              />
            </div>
          ))}
        </div>
      <section className="shell n-sec" id="work">
        <Reveal className="n-sec-head">
          <span>01</span>
          <h2>{c.workTitle}</h2>
          <span className="jp" lang="ja">作品</span>
          <p>{c.workDescription}</p>
        </Reveal>
        <Stagger className="cy-cards">
          {work.map((p, i) => (
            <Item key={p.slug}>
              <Link className="cy-card" href={'/' + locale + '/work/' + p.slug}>
                <span className="cy-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="cy-tag">{p.kind[locale]}</span>
                <h3>{p.title}</h3>
                <p>{p.summary[locale]}</p>
                <span className="cy-stack">{p.stack.slice(0, 4).map((x) => <code key={x}>{x}</code>)}</span>
                <ArrowUpRight className="cy-go" aria-hidden="true" />
              </Link>
            </Item>
          ))}
        </Stagger>
      </section>
      <section className="shell n-sec" id="services">
        <Reveal className="n-sec-head">
          <span>02</span>
          <h2>{c.servicesTitle}</h2>
        </Reveal>
        <Stagger className="cy-services">
          {services.map((service) => (
            <Item key={service.slug}>
              <Link href={'/' + locale + '/services/' + service.slug}>
                {service.title[locale]} <ArrowUpRight aria-hidden="true" />
              </Link>
            </Item>
          ))}
        </Stagger>
      </section>
      <ProjectCTA locale={locale} />
    </main>
  )
}
