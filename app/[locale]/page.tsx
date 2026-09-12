import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Code2 } from 'lucide-react'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { ProjectCTA, ServiceList } from '@/components/studio/Primitives'
import { services, site, work } from '@/data/studio'
import { jsonLd, pageLocale, pageMetadata } from '@/lib/site'

const copy = {
  id: {
    title: 'Software untuk bisnis yang terus berkembang',
    description:
      'Lanss membangun sistem bisnis, produk digital, dan otomasi AI untuk bisnis yang berkembang di Indonesia dan internasional',
    headline: (
      <>
        Software yang pas
        <br />
        buat bisnis Anda
      </>
    ),
    intro:
      'Aplikasi web, sistem operasional, dan otomasi yang dirancang dan dikerjakan langsung bersama Alan',
    contact: 'Diskusi proyek',
    viewWork: 'Lihat karya',
    workTitle: 'Pilihan proyek',
    workDescription: 'Pilihan proyek pribadi, freelance, dan kontribusi melalui pekerjaan profesional',
    featuredContext: 'Commerce · Kontribusi open source',
    featuredDescription: 'Modul toko dan notifikasi pesanan untuk platform commerce open source',
    featuredRole: 'Kontribusi Alan pada backend',
    caseStudy: 'Lihat case study',
    source: 'Storefront oleh Inifarhan',
    servicesTitle: 'Yang bisa kita kerjakan bersama',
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
      'Engineer di balik Lanss, saya mengerjakan aplikasi bisnis, integrasi API, dan otomasi, Anda berdiskusi langsung dengan orang yang membangun sistemnya',
    founderLink: 'Tentang studio',
  },
  en: {
    title: 'Software systems for growing businesses',
    description:
      'Lanss builds business systems, digital products, and AI automation for growing businesses in Indonesia and beyond',
    headline: (
      <>
        Software that fits
        <br />
        the way you work
      </>
    ),
    intro: 'Web applications, business systems, and automation, designed and built directly with Alan',
    contact: 'Discuss a project',
    viewWork: 'View work',
    workTitle: 'Selected work',
    workDescription:
      'Selected personal projects, freelance work, and contributions through professional roles',
    featuredContext: 'Commerce · Open-source contribution',
    featuredDescription: 'Store modules and order notifications for an open-source commerce platform',
    featuredRole: 'Alan contributed to the backend',
    caseStudy: 'View case study',
    source: 'Storefront by Inifarhan',
    servicesTitle: 'What we can build together',
    servicesDescription:
      'Start with a process that needs fixing, or an application that needs to be built from scratch',
    processTitle: 'Start small, keep the work clear',
    steps: [
      ['Talk through the need', 'We discuss how your team works and what you want to improve'],
      ['Agree on the scope', 'Set priorities, deliverables, and how we will assess the result'],
      ['See it take shape', 'Regular demos leave room to try things and give feedback'],
      ['Build on what works', 'After launch, we can continue with features, integrations, and fixes'],
    ],
    founderTitle: 'Meet Alan',
    founderBody:
      'The engineer behind Lanss, I work on business applications, API integrations, and automation, you speak directly with the person building your software',
    founderLink: 'About the studio',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  return pageMetadata(locale, '', copy[locale].title, copy[locale].description)
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  const c = copy[locale]
  const furtherWork = work.filter((project) => project.slug !== 'skaters-ecommerce')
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
        <div className="hero-copy">
          <BlurFade delay={0.02}>
            <p className="hero-eyebrow">Independent technology studio</p>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h1>{c.headline}</h1>
          </BlurFade>
          <BlurFade delay={0.18}>
            <p className="hero-description">{c.intro}</p>
          </BlurFade>
          <BlurFade delay={0.24}>
            <div className="hero-actions">
              <Link className="button" href={'/' + locale + '/consultation'}>
                {c.contact}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link className="text-link" href={'/' + locale + '/work'}>
                {c.viewWork}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </BlurFade>
        </div>
        <BlurFade delay={0.12} className="hero-art">
          <Image
            src="/studio/assembly.webp"
            width={1448}
            height={1086}
            alt=""
            priority
            sizes="(max-width: 767px) 100vw, 50vw"
          />
        </BlurFade>
      </section>
      <section className="shell section selected-work" id="work">
        <div className="section-heading">
          <div>
            <h2>{c.workTitle}</h2>
            <p>{c.workDescription}</p>
          </div>
        </div>
        <MagicCard className="featured-project">
          <Link
            href={'/' + locale + '/work/skaters-ecommerce'}
            className="featured-image"
            aria-label={c.caseStudy + ': Skaters'}
          >
            <Image
              src="/work/skaters-storefront.png"
              width={1898}
              height={894}
              alt={
                locale === 'id'
                  ? 'Halaman depan storefront open source Skaters'
                  : 'Skaters open-source storefront homepage'
              }
              sizes="(max-width: 767px) 100vw, 65vw"
            />
          </Link>
          <div className="featured-info">
            <p className="project-category">{c.featuredContext}</p>
            <h3>Skaters</h3>
            <p>{c.featuredDescription}</p>
            <p className="project-role">
              <Code2 size={16} aria-hidden="true" />
              {c.featuredRole}
            </p>
            <Link className="text-link" href={'/' + locale + '/work/skaters-ecommerce'}>
              {c.caseStudy}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a className="source-credit" href="https://github.com/lanss-id/skaters">
              {c.source}
            </a>
          </div>
        </MagicCard>
        <div className="further-work">
          {furtherWork.map((project) => (
            <Link key={project.slug} href={'/' + locale + '/work/' + project.slug}>
              <span>
                <strong>{project.title}</strong>
                <small>{project.category[locale]}</small>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <section className="section services-section" id="services">
        <div className="shell">
          <div className="section-heading">
            <div>
              <h2>{c.servicesTitle}</h2>
              <p>{c.servicesDescription}</p>
            </div>
          </div>
          <ServiceList locale={locale} />
        </div>
      </section>
      <section className="shell section process-section" id="process">
        <h2>{c.processTitle}</h2>
        <div className="process-list">
          {c.steps.map(([title, description]) => (
            <article key={title}>
              <span className="process-check">
                <Check size={18} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="shell founder-section" id="about">
        <div className="founder-identity">
          <span className="founder-monogram" aria-hidden="true">
            a
          </span>
          <span>
            Maulana Kayyis Purnadiva<small>Founder & engineer</small>
          </span>
        </div>
        <div>
          <h2>{c.founderTitle}</h2>
          <p>{c.founderBody}</p>
          <Link className="text-link" href={'/' + locale + '/about'}>
            {c.founderLink}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ProjectCTA locale={locale} />
    </main>
  )
}
