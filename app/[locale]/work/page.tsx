import { ProjectCTA, WorkCard } from '@/components/studio/Primitives'
import { work } from '@/data/studio'
import { pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/work',
    locale === 'id' ? 'Proyek & Pengalaman' : 'Work & Experience',
    locale === 'id'
      ? 'Pilihan proyek Alan: sistem bisnis, integrasi AI, commerce, dan API, lengkap sama konteks dan kontribusinya'
      : 'Selected work by Alan in business systems, AI integration, commerce, and APIs, with clear context and contribution',
  )
}

export default async function WorkPage({ params }: Props) {
  const locale = await pageLocale(params)
  return (
    <main id="main">
      <div className="shell">
        <header className="page-intro">
          <p className="eyebrow">{locale === 'id' ? 'Proyek & pengalaman' : 'Work & experience'}</p>
          <h1>
            {locale === 'id'
              ? 'Sistem yang pernah dibangun, kontribusi yang jelas'
              : 'Systems built, contributions made clear'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Pilihan kerjaan freelance, proyek pribadi, kontribusi open source, dan pengalaman kerja gue, dengan peran dan konteks di tiap proyek'
              : 'Selected freelance work, personal projects, open-source contributions, and employment experience from Alan, with the role and context of each project'}
          </p>
        </header>
        <section
          className="section work-grid"
          aria-label={locale === 'id' ? 'Daftar proyek' : 'Selected projects'}
        >
          {work.map((project, index) => (
            <WorkCard key={project.slug} project={project} locale={locale} index={index} />
          ))}
        </section>
      </div>
      <ProjectCTA locale={locale} />
    </main>
  )
}
