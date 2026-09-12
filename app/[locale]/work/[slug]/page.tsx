import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs, ProjectCTA } from '@/components/studio/Primitives'
import { locales, services, site, work } from '@/data/studio'
import { jsonLd, pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) => work.map((project) => ({ locale, slug: project.slug })))
}

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  const { slug } = await params
  const project = work.find((item) => item.slug === slug)
  if (!project) notFound()
  return pageMetadata(locale, '/work/' + slug, project.title, project.summary[locale])
}

export default async function WorkDetailPage({ params }: Props) {
  const locale = await pageLocale(params)
  const { slug } = await params
  const project = work.find((item) => item.slug === slug)
  if (!project) notFound()
  const service = services.find((item) => item.slug === project.serviceSlug)
  const workLabel = locale === 'id' ? 'Proyek' : 'Work'
  const url = site.url + '/' + locale + '/work/' + slug
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.name, item: site.url + '/' + locale },
      { '@type': 'ListItem', position: 2, name: workLabel, item: site.url + '/' + locale + '/work' },
      { '@type': 'ListItem', position: 3, name: project.title, item: url },
    ],
  }

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <div className="shell">
        <header className="page-intro">
          <Breadcrumbs
            locale={locale}
            items={[{ label: workLabel, href: '/' + locale + '/work' }, { label: project.title }]}
          />
          <p className="eyebrow">{project.category[locale]}</p>
          <h1>{project.title}</h1>
          <p>{project.summary[locale]}</p>
        </header>
        {slug === 'skaters-ecommerce' && (
          <figure className="case-image">
            <Image
              src="/work/skaters-storefront.png"
              alt={locale === 'id' ? 'Halaman depan toko Skaters' : 'The Skaters storefront homepage'}
              width={1898}
              height={894}
              sizes="(max-width: 800px) 100vw, 1200px"
            />
            <figcaption>
              <a href="https://github.com/lanss-id/skaters">
                {locale === 'id'
                  ? 'Storefront oleh Inifarhan, kontribusi Alan pada backend'
                  : 'Storefront by Inifarhan, Alan contributed to the backend'}
              </a>
            </figcaption>
          </figure>
        )}
        <article className="section detail-grid">
          <div className="prose">
            <section>
              <h2>{locale === 'id' ? 'Latar belakang pekerjaan' : 'The context behind the work'}</h2>
              <p>{project.context[locale]}</p>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Yang perlu diselesaikan' : 'What needed to be solved'}</h2>
              <p>{project.problem[locale]}</p>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Pendekatan teknisnya' : 'The engineering approach'}</h2>
              <p>{project.solution[locale]}</p>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Hasil pekerjaan' : 'What the work delivered'}</h2>
              <p>{project.outcome[locale]}</p>
            </section>
          </div>
          <aside className="detail-aside prose">
            <p className="eyebrow">{locale === 'id' ? 'Peran founder' : 'Founder’s role'}</p>
            <h3>{project.role[locale]}</h3>
            <p className="eyebrow">{locale === 'id' ? 'Teknologi' : 'Technology'}</p>
            <ul className="tag-list">
              {project.stack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            {service && (
              <>
                <p className="eyebrow">{locale === 'id' ? 'Layanan terkait' : 'Related service'}</p>
                <Link className="text-link" href={'/' + locale + '/services/' + service.slug}>
                  {service.title[locale]}
                  <ArrowUpRight size={18} />
                </Link>
              </>
            )}
          </aside>
        </article>
      </div>
      <ProjectCTA locale={locale} />
    </main>
  )
}
