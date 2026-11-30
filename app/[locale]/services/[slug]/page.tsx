import { SakugaButton } from '@/components/sakuga/SakugaButton'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { FlowDiagram } from '@/components/studio/FlowDiagram'
import { serviceFlows } from '@/data/flows'
import { Breadcrumbs, ProjectCTA, SectionHeading, WorkCard } from '@/components/studio/Primitives'
import { locales, services, site, work } from '@/data/studio'
import { jsonLd, pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })))
}

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()
  return pageMetadata(locale, '/services/' + slug, service.title[locale], service.summary[locale])
}

export default async function ServicePage({ params }: Props) {
  const locale = await pageLocale(params)
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()
  const relatedWork = work.filter((project) => project.serviceSlug === service.slug)
  const servicesLabel = locale === 'id' ? 'Layanan' : 'Services'
  const url = site.url + '/' + locale + '/services/' + slug
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title[locale],
        description: service.summary[locale],
        url,
        provider: { '@type': 'Organization', name: site.name, url: site.url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: site.url + '/' + locale },
          {
            '@type': 'ListItem',
            position: 2,
            name: servicesLabel,
            item: site.url + '/' + locale + '/services',
          },
          { '@type': 'ListItem', position: 3, name: service.title[locale], item: url },
        ],
      },
    ],
  }

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <div className="shell">
        <header className="page-intro">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: servicesLabel, href: '/' + locale + '/services' },
              { label: service.title[locale] },
            ]}
          />
          <p className="eyebrow">{servicesLabel}</p>
          <h1>{service.title[locale]}</h1>
          <p>{service.summary[locale]}</p>
        </header>
        <section className="section detail-grid">
          <div className="prose">
            <p className="eyebrow">{locale === 'id' ? 'Masalah yang diberesin' : 'The problem to solve'}</p>
            <h2>{service.problem[locale]}</h2>
            <h3>{locale === 'id' ? 'Yang bisa gue kerjain' : 'What I can build'}</h3>
            <ul className="bullet-list">
              {service.deliverables[locale].map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
            <h3>{locale === 'id' ? 'Hasil akhirnya' : 'The intended outcome'}</h3>
            <p>{service.outcome[locale]}</p>
          </div>
          <aside className="detail-aside prose">
            <p className="eyebrow">{locale === 'id' ? 'Cocok buat' : 'A good fit for'}</p>
            <p>{service.fit[locale]}</p>
            <p className="note">
              {locale === 'id'
                ? 'Scope, jadwal, dan kebutuhan teknisnya ditentuin abis gue pahamin proses dan keterbatasan bisnis lo'
                : 'Scope, timing, and technical needs are established after understanding your workflow and business constraints'}
            </p>
            <SakugaButton href={'/' + locale + '/consultation?service=' + service.slug}>{locale === 'id' ? 'Ayo ngobrol' : "Let's talk"}</SakugaButton>
          </aside>
        </section>
        <section className="section flow-section">
          <FlowDiagram
            locale={locale}
            nodes={serviceFlows[service.slug] ?? []}
            caption={locale === 'id' ? 'Alur layanannya: dari masalah ke hasil' : 'How the service works: from problem to outcome'}
          />
        </section>
        {relatedWork.length > 0 && (
          <section className="section">
            <SectionHeading
              number="01"
              label={locale === 'id' ? 'Pengalaman terkait' : 'Related experience'}
              title={locale === 'id' ? 'Liat pendekatannya di proyek beneran' : 'See the approach in practice'}
            />
            <div className="work-grid">
              {relatedWork.map((project, index) => (
                <WorkCard key={project.slug} project={project} locale={locale} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>
      <ProjectCTA locale={locale} />
    </main>
  )
}
