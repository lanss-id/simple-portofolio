import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Boxes, Workflow, Layers3 } from 'lucide-react'
import { services, work, type Locale } from '@/data/studio'

export function SectionHeading({
  number,
  label,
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
      <div>
        <p className="eyebrow">
          <span>{number}</span> {label}
        </p>
        <h2>{title}</h2>
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {link}
          <ArrowUpRight size={19} />
        </Link>
      )}
    </div>
  )
}

export function ServiceList({ locale }: { locale: Locale }) {
  const icons = [Boxes, Workflow, Layers3]
  return (
    <div className="service-list">
      {services.map((service, index) => {
        const Icon = icons[index] || Boxes
        return (
          <Link className="service-row" key={service.slug} href={'/' + locale + '/services/' + service.slug}>
            <span className="service-index">0{index + 1}</span>
            <Icon className="service-icon" size={32} strokeWidth={1.3} />
            <h3>{service.title[locale]}</h3>
            <p>{service.summary[locale]}</p>
            <ArrowUpRight className="service-arrow" size={26} />
          </Link>
        )
      })}
    </div>
  )
}

export function WorkCard({
  project,
  locale,
  index,
}: {
  project: (typeof work)[number]
  locale: Locale
  index: number
}) {
  return (
    <Link className={'work-card work-' + project.slug} href={'/' + locale + '/work/' + project.slug}>
      <div className="work-visual" aria-hidden="true">
        <span className="visual-caption">{project.category[locale]}</span>
        <div className="system-drawing">
          <div className="drawing-node node-one">
            <span />
            <span />
            <span />
          </div>
          <div className="drawing-connector" />
          <div className="drawing-node node-two">
            <span />
            <span />
          </div>
          <div className="drawing-node node-three">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <span className="visual-number">0{index + 1}</span>
        <span className="visual-arrow">
          <ArrowUpRight size={25} />
        </span>
      </div>
      <div className="work-card-info">
        <div>
          <p className="eyebrow">{project.category[locale]}</p>
          <h3>{project.title}</h3>
        </div>
        <p>{project.summary[locale]}</p>
      </div>
    </Link>
  )
}

export function ProjectCTA({ locale }: { locale: Locale }) {
  return (
    <section className="project-cta">
      <div className="shell cta-layout">
        <p className="eyebrow">{locale === 'id' ? 'Mulai dari masalahnya' : 'Start with the problem'}</p>
        <h2>
          {locale === 'id' ? (
            <>
              Apa yang menahan
              <br />
              bisnis Anda berkembang?
            </>
          ) : (
            <>
              What is holding
              <br />
              your business back?
            </>
          )}
        </h2>
        <div>
          <p>
            {locale === 'id'
              ? 'Ceritakan proses yang merepotkan, sistem yang mulai kewalahan, atau ide yang ingin diwujudkan'
              : 'Tell us about the slow workflow, the system you have outgrown, or the product you want to build'}
          </p>
          <Link className="button button-light" href={'/' + locale + '/consultation'}>
            {locale === 'id' ? 'Diskusikan proyek' : 'Discuss a project'}
            <ArrowUpRight size={22} />
          </Link>
        </div>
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
          <ArrowRight size={11} />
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
