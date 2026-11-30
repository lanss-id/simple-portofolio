import { ArrowUpRight } from 'lucide-react'
import { CalBooking } from '@/components/studio/CalBooking'
import { InquiryForm } from '@/components/studio/InquiryForm'
import { Breadcrumbs } from '@/components/studio/Primitives'
import { site, services } from '@/data/studio'
import { pageLocale, pageMetadata } from '@/lib/site'
import { inquiryStorageConfigured } from '@/lib/leads/store'
import { emailDeliveryConfigured } from '@/lib/leads/notify'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/consultation',
    locale === 'id' ? 'Ayo ngobrol' : "Let's talk",
    locale === 'id'
      ? 'Ceritain kebutuhan bisnis lo: sistem bisnis, produk digital, otomasi, atau pengembangan lanjutan bareng Alan'
      : 'Tell Lanss about your business, discuss custom software, digital products, automation, or ongoing engineering',
  )
}

export default async function Consultation({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ service?: string }>
}) {
  const locale = await pageLocale(params)
  const query = await searchParams
  const initialService = services.some((service) => service.slug === query.service)
    ? query.service || 'not-sure'
    : 'not-sure'
  return (
    <main id="main">
      <div className="page-intro shell">
        <Breadcrumbs
          locale={locale}
          items={[{ label: locale === 'id' ? 'Ayo ngobrol' : "Let's talk" }]}
        />
        <p className="eyebrow">{locale === 'id' ? 'Mulai ngobrolnya gampang' : 'Let us start a conversation'}</p>
        <h1>
          {locale === 'id' ? (
            <>
              Mulai dari
              <br />
              <span style={{ color: 'var(--accent)' }}>kebutuhan lo</span>
            </>
          ) : (
            <>
              Start with
              <br />
              <span style={{ color: 'var(--accent)' }}>your business</span>
            </>
          )}
        </h1>
        <p>
          {locale === 'id'
            ? 'Nggak perlu spesifikasi lengkap. Ceritain aja lagi ngadepin apa dan mau ngubah apa'
            : 'You do not need a complete specification, share what you are dealing with and what you would like to change'}
        </p>
      </div>
      <div className="shell consultation-grid">
        <aside>
          <h2>{locale === 'id' ? 'Abis lo kirim' : 'What happens next'}</h2>
          <ol className="bullet-list">
            {(locale === 'id'
              ? [
                  'Gue baca dulu kebutuhan dan konteks bisnis lo',
                  'Gue hubungin lo lewat email buat gali detailnya',
                  'Kalau cocok, kita sepakatin langkah berikutnya, scope, dan cara kerjanya',
                ]
              : [
                  'Alan reviews your needs and business context',
                  'I follow up by email to understand the details',
                  'If there is a fit, we agree on the next step, scope, and approach',
                ]
            ).map((step, index) => (
              <li key={step}>
                <span className="mono">0{index + 1} / </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="contact-options">
            <p>{locale === 'id' ? 'Lebih enak langsung chat?' : 'Prefer to get in touch directly?'}</p>
            <a href={'mailto:' + site.email}>
              {site.email} <ArrowUpRight size={13} style={{ display: 'inline' }} />
            </a>
            <a href={site.whatsapp}>
              WhatsApp <ArrowUpRight size={13} style={{ display: 'inline' }} />
            </a>
            <p className="field-help">
              {locale === 'id'
                ? 'Indonesia, UTC+7 · Bisa Bahasa Indonesia atau Inggris'
                : 'Indonesia, UTC+7 · Communication in English and Bahasa Indonesia'}
            </p>
          </div>
        </aside>
        <InquiryForm locale={locale} initialService={initialService} inactive={!(inquiryStorageConfigured() || emailDeliveryConfigured())} />
      </div>
      <div className="shell consultation-alt">
        {!(inquiryStorageConfigured() || emailDeliveryConfigured()) && (
          <section className="form-panel direct-contact">
            <p className="eyebrow">{locale === 'id' ? 'Kontak langsung' : 'Connect directly'}</p>
            <h2>
              {locale === 'id' ? 'Ceritain lewat email atau WhatsApp' : 'Tell me by email or WhatsApp'}
            </h2>
            <p>
              {locale === 'id'
                ? 'Tulis nama, bisnis lo, dan masalah yang mau diberesin. Gue baca, terus gue bales buat lanjutin obrolannya'
                : 'Include your name, your business, and the problem you want to solve, Alan will review your needs and follow up on the conversation'}
            </p>
            <div className="contact-options">
              <a
                className="button"
                href={
                  'mailto:' +
                  site.email +
                  '?subject=' +
                  encodeURIComponent(
                    locale === 'id' ? 'Diskusi proyek bersama Alan' : 'Project inquiry for Lanss',
                  )
                }
              >
                {locale === 'id' ? 'Mulai lewat email' : 'Start by email'}
                <ArrowUpRight size={20} />
              </a>
              <a className="text-link" href={site.whatsapp}>
                {locale === 'id' ? 'Ngobrol di WhatsApp' : 'Discuss on WhatsApp'}
                <ArrowUpRight size={20} />
              </a>
            </div>
          </section>
        )}
        <CalBooking locale={locale} />
      </div>
    </main>
  )
}
