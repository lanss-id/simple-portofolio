import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { calBookingUrl } from '@/lib/cal'
import { site, type Locale } from '@/data/studio'

export function CalBooking({ locale }: { locale: Locale }) {
  const url = calBookingUrl()
  const t =
    locale === 'id'
      ? {
          eyebrow: 'Jadwalin call atau ketemuan',
          title: 'Pilih waktu yang cocok',
          soon: 'Booking online belum aktif. Email aja beberapa pilihan waktu (UTC+7), nanti Alan konfirmasi.',
          open: 'Buka halaman jadwal',
          email: 'Jadwalin lewat email',
          embed: 'Kalender booking',
        }
      : {
          eyebrow: 'Book a call or meetup',
          title: 'Pick a time that works',
          soon: 'Online booking is not live yet. Email a few time options (UTC+7) and Alan will confirm.',
          open: 'Open booking page',
          email: 'Schedule by email',
          embed: 'Booking calendar',
        }
  const embed = url ? new URL(url.toString()) : null
  if (embed) embed.searchParams.set('embed', 'true')
  return (
    <section className="form-panel cal-booking" id="book" aria-labelledby="book-title">
      <p className="eyebrow">
        <CalendarDays size={14} aria-hidden="true" style={{ display: 'inline', marginRight: 8 }} />
        {t.eyebrow}
      </p>
      <h2 id="book-title">{t.title}</h2>
      {embed && url ? (
        <>
          <iframe className="cal-frame" src={embed.toString()} title={t.embed} loading="lazy" />
          <a className="text-link" href={url.toString()}>
            {t.open} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </>
      ) : (
        <>
          <p>{t.soon}</p>
          <a
            className="button"
            href={'mailto:' + site.email + '?subject=' + encodeURIComponent(locale === 'id' ? 'Jadwal call' : 'Schedule a call')}
          >
            {t.email} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </>
      )}
    </section>
  )
}
