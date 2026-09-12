import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Workflow,
  Layers3,
  ChartNoAxesCombined,
  Landmark,
  Database,
  type LucideIcon,
} from 'lucide-react'
import { services, work, type Locale } from '@/data/studio'

export function SectionHeading({
  title,
  link,
  href,
}: {
  number: string
  label: string
  title: string
  link?: string
  href?: string
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {href && (
        <Link className="text-link" href={href}>
          {link}
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

export function ServiceList({ locale }: { locale: Locale }) {
  const icons: Record<string, LucideIcon> = {
    'business-systems': Boxes,
    'ai-automation': Workflow,
    'continuous-engineering': Layers3,
  }
  return (
    <div className="service-list">
      {services.map((service) => {
        const Icon = icons[service.slug] || Boxes
        return (
          <Link
            className="service-row"
            key={service.slug}
            href={'/' + locale + '/services/' + service.slug}
          >
            <Icon className="service-icon" size={28} strokeWidth={1.5} aria-hidden="true" />
            <div className="service-copy">
              <h3>{service.title[locale]}</h3>
              <p>{service.summary[locale]}</p>
            </div>
            <ArrowUpRight className="service-arrow" size={24} aria-hidden="true" />
          </Link>
        )
      })}
    </div>
  )
}

export function WorkCard({
  project,
  locale,
}: {
  project: (typeof work)[number]
  locale: Locale
  index: number
}) {
  const icons: Record<string, LucideIcon> = {
    'ai-trading-bot': ChartNoAxesCombined,
    'horizon-banking': Landmark,
    'emis-government': Database,
  }
  const Icon = icons[project.slug] || Boxes

  return (
    <Link
      className={'work-card work-' + project.slug}
      href={'/' + locale + '/work/' + project.slug}
    >
      <div className="work-cover">
        {project.slug === 'skaters-ecommerce' ? (
          <Image
            className="work-cover-image"
            src="/work/skaters-storefront.png"
            alt={locale === 'id' ? 'Halaman toko Skaters' : 'Skaters storefront'}
            width={1898}
            height={894}
            sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1400px) 50vw, 680px"
          />
        ) : (
          <>
            <Icon className="work-cover-icon" size={36} strokeWidth={1.5} aria-hidden="true" />
            <span className="work-cover-title" aria-hidden="true">
              {project.title}
            </span>
          </>
        )}
      </div>
      <div className="work-card-info">
        <div className="work-card-heading">
          <h3>{project.title}</h3>
          <ArrowUpRight className="work-card-arrow" size={22} aria-hidden="true" />
        </div>
        <p className="work-card-context">{project.category[locale]}</p>
        <p>{project.summary[locale]}</p>
        <ul className="work-card-stack" aria-label={locale === 'id' ? 'Teknologi' : 'Technologies'}>
          {project.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </Link>
  )
}

export function ProjectCTA({ locale }: { locale: Locale }) {
  return (
    <section className="project-cta">
      <div className="shell cta-layout">
        <h2>{locale === 'id' ? 'Ada proyek yang ingin dibahas?' : 'Have a project in mind?'}</h2>
        <Link className="button button-primary" href={'/' + locale + '/consultation'}>
          {locale === 'id' ? 'Diskusi proyek' : 'Discuss a project'}
          <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale
  items: { label: string; href?: string }[]
}) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href={'/' + locale}>Lanss</Link>
      {items.map((item) => (
        <span key={item.label}>
          <ArrowRight size={11} aria-hidden="true" />
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
