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
      ? 'Ceritakan kebutuhan bisnis Anda, diskusikan sistem bisnis, produk digital, otomasi, atau pengembangan berkelanjutan bersama Alan'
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
        <p className="eyebrow">{locale === 'id' ? 'Mari mulai percakapan' : 'Let us start a conversation'}</p>
        <h1>
          {locale === 'id' ? (
            <>
              Mulai dari
              <br />
              <span style={{ color: 'var(--accent)' }}>kebutuhan Anda</span>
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
            ? 'Tidak perlu punya spesifikasi lengkap, cukup ceritakan apa yang sedang dihadapi dan perubahan yang ingin dicapai'
            : 'You do not need a complete specification, share what you are dealing with and what you would like to change'}
        </p>
      </div>
      <div className="shell consultation-grid">
        <aside>
          <h2>{locale === 'id' ? 'Setelah Anda mengirim' : 'What happens next'}</h2>
          <ol className="bullet-list">
            {(locale === 'id'
              ? [
                  'Alan meninjau kebutuhan dan konteks bisnis Anda',
                  'Saya menghubungi Anda lewat email untuk memperjelas kebutuhan',
                  'Jika sesuai, kita sepakati langkah berikutnya, ruang lingkup, dan pendekatan kerja',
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
            <p>{locale === 'id' ? 'Lebih nyaman ngobrol langsung?' : 'Prefer to get in touch directly?'}</p>
            <a href={'mailto:' + site.email}>
              {site.email} <ArrowUpRight size={13} style={{ display: 'inline' }} />
            </a>
            <a href={site.whatsapp}>
              WhatsApp <ArrowUpRight size={13} style={{ display: 'inline' }} />
            </a>
            <p className="field-help">
              {locale === 'id'
                ? 'Indonesia, UTC+7 · Komunikasi dalam Bahasa Indonesia dan Inggris'
                : 'Indonesia, UTC+7 · Communication in English and Bahasa Indonesia'}
            </p>
          </div>
        </aside>
        <InquiryForm locale={locale} initialService={initialService} inactive={!(inquiryStorageConfigured() || emailDeliveryConfigured())} />
        {!(inquiryStorageConfigured() || emailDeliveryConfigured()) && (
          <section className="form-panel direct-contact">
            <p className="eyebrow">{locale === 'id' ? 'Terhubung langsung' : 'Connect directly'}</p>
            <h2>
              {locale === 'id' ? 'Ceritakan lewat email atau WhatsApp' : 'Tell me by email or WhatsApp'}
            </h2>
            <p>
              {locale === 'id'
                ? 'Sertakan nama, bisnis Anda, dan masalah yang ingin diselesaikan, Alan akan meninjau kebutuhan Anda dan menindaklanjuti percakapannya'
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
                {locale === 'id' ? 'Diskusi di WhatsApp' : 'Discuss on WhatsApp'}
                <ArrowUpRight size={20} />
              </a>
            </div>
          </section>
        )}
      </div>
      <div className="shell" style={{ paddingBottom: 72 }}>
        <CalBooking locale={locale} />
      </div>
    </main>
  )
}
