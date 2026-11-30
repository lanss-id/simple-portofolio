import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { FlowDiagram } from '@/components/studio/FlowDiagram'
import { workFlows } from '@/data/flows'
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
        {project.image && (
          <figure className="case-image">
            <Image src={project.image.src} alt={project.image.alt[locale]} width={project.image.width} height={project.image.height} sizes="(max-width: 800px) 100vw, 1200px" />
            <figcaption>{project.image.caption[locale]}</figcaption>
          </figure>
        )}
        <section className="section flow-section">
          <FlowDiagram
            locale={locale}
            nodes={workFlows[project.slug] ?? []}
            caption={
              project.slug === 'trading-holic'
                ? locale === 'id' ? 'Alur satu pesan di bot, dari Telegram sampai balasan' : 'One message through the bot, from Telegram to reply'
                : locale === 'id' ? 'Sekilas: masalah, yang dibangun, bukti' : 'At a glance: problem, what was built, proof'
            }
          />
          <p className="chips flow-stack">
            {project.stack.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </p>
        </section>
        <article className="section detail-grid">
          <div className="prose">
            <section>
              <h2>{locale === 'id' ? 'Konteks' : 'Context'}</h2>
              <p>{project.context[locale]}</p>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Masalah' : 'The problem'}</h2>
              <p>{project.problem[locale]}</p>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Yang saya kerjakan' : 'What I did'}</h2>
              <ul>
                {project.contribution.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Keputusan teknis dan alasannya' : 'Technical decisions and why'}</h2>
              {project.decisions.map((decision) => (
                <div key={decision.title.en}>
                  <h3>{decision.title[locale]}</h3>
                  <p>{decision.body[locale]}</p>
                </div>
              ))}
            </section>
            <section>
              <h2>{locale === 'id' ? 'Bukti' : 'Evidence'}</h2>
              <ul>
                {project.evidence.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>{locale === 'id' ? 'Batasan' : 'Limits'}</h2>
              <p>{project.limits[locale]}</p>
            </section>
          </div>
          <aside className="detail-aside prose">
            <p className="eyebrow">{locale === 'id' ? 'Peran' : 'Role'}</p>
            <h3>{project.role[locale]}</h3>
            <p className="chips"><span className="chip">{project.kind[locale]}</span></p>
            <p className="eyebrow">{locale === 'id' ? 'Teknologi' : 'Technology'}</p>
            <ul className="tag-list">
              {project.stack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            {project.links.length > 0 && (
              <>
                <p className="eyebrow">{locale === 'id' ? 'Tautan' : 'Links'}</p>
                {project.links.map((link) => (
                  <a key={link.href} className="text-link" href={link.href} rel="noopener noreferrer">
                    {link.label}
                    <ArrowUpRight size={18} />
                  </a>
                ))}
              </>
            )}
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
