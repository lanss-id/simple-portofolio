import { site } from '@/data/studio'
import { pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/privacy',
    locale === 'id' ? 'Privasi' : 'Privacy',
    locale === 'id'
      ? 'Cara Lanss nanganin info konsultasi, sumber kunjungan, session storage, dan permintaan soal data pribadi'
      : 'How Lanss handles consultation information, visit attribution, session storage, and personal data requests',
  )
}

export default async function PrivacyPage({ params }: Props) {
  const locale = await pageLocale(params)
  return (
    <main id="main">
      <div className="shell">
        <header className="page-intro">
          <p className="eyebrow">{locale === 'id' ? 'Privasi' : 'Privacy'}</p>
          <h1>
            {locale === 'id'
              ? 'Info yang lo bagikan ke Lanss'
              : 'The information you share with Lanss'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Penjelasan soal data yang kepake di situs ini waktu lo menghubungi Lanss'
              : 'How this website uses information when you contact Lanss'}
          </p>
        </header>
        <article className="section prose">
          <section>
            <h2>{locale === 'id' ? 'Yang ngelola situs ini' : 'Who runs this website'}</h2>
            <p>
              {locale === 'id'
                ? 'Situs ini dikelola Maulana Kayyis Purnadiva lewat Lanss, identitas freelance gue'
                : 'This website is operated by Maulana Kayyis Purnadiva through Lanss, my freelance practice'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Info konsultasi' : 'Consultation information'}</h2>
            <p>
              {locale === 'id'
                ? 'Waktu lo kirim form, lo ngasih info kontak, perusahaan, masalah yang mau diberesin, dan layanan yang lo minati, plus info budget atau jadwal kalau lo isi'
                : 'When you submit the form, you provide contact details, company information, the problem you want to solve, and the service you are interested in, together with any budget or timeline information you choose to include'}
            </p>
            <p>
              {locale === 'id'
                ? 'Info ini kepake buat review kebutuhan lo, menghubungi lo, dan lanjutin obrolan proyeknya, dan disimpen biar inquiry-nya bisa dilacak'
                : 'This information is used to review your needs, contact you, and follow up on the project discussion, and is stored so the inquiry can be tracked'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Booking jadwal dan Google Calendar' : 'Booking and Google Calendar'}</h2>
            <p>
              {locale === 'id'
                ? 'Kalau lo booking jadwal konsultasi, sistem booking (Cal.diy) nyimpen nama, alamat email, dan slot waktu yang lo pilih, plus catatan yang lo tulis sendiri'
                : 'If you book a consultation slot, the booking system (Cal.diy) stores your name, email address, and the time slot you choose, together with any note you add yourself'}
            </p>
            <p>
              {locale === 'id'
                ? 'Aplikasi booking ini terhubung ke Google Calendar milik gue. Data Google Calendar cuma dipake buat ngecek jadwal gue yang bentrok dan bikin event booking lo. Data itu nggak dijual, nggak dibagi buat iklan, dan nggak dipake buat hal lain'
                : 'The booking app is connected to my own Google Calendar. Google Calendar data is used only to check for conflicts with my schedule and to create the booking event for you. It is not sold, not shared for advertising, and not used for any other purpose'}
            </p>
            <p>
              {locale === 'id'
                ? 'Pemakaian info dari Google API mengikuti Kebijakan Data Pengguna Layanan Google API, termasuk persyaratan Penggunaan Terbatas'
                : "The use of information received from Google APIs follows the Google API Services User Data Policy, including its Limited Use requirements"}
            </p>
          </section>
          <section>
            <h2>
              {locale === 'id'
                ? 'Sumber kunjungan dan session storage'
                : 'Visit attribution and session storage'}
            </h2>
            <p>
              {locale === 'id'
                ? 'Situs bisa nyatet halaman pertama yang lo buka, referrer, dan parameter campaign kayak UTM di session storage browser, terus nyertaiin itu waktu form dikirim biar ketahuan inquiry-nya dateng dari mana'
                : 'The site may record the landing page, referrer, and campaign parameters such as UTM values in browser session storage, then include them with a submitted form to understand where the inquiry came from'}
            </p>
            <p>
              {locale === 'id'
                ? 'Session storage cuma berlaku buat sesi tab browser. Situs ini nggak pake cookie marketing, iklan, atau tracker analitik pihak ketiga. Catatan konversi internal cuma berdasar inquiry yang tersimpan'
                : 'Session storage applies to the browser tab session, this site does not currently use marketing cookies, ads, or third-party analytics trackers, and internal conversion records are based on stored inquiries'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Pencegahan abuse' : 'Abuse prevention'}</h2>
            <p>
              {locale === 'id'
                ? 'Endpoint form-nya pake identitas jaringan yang di-hash buat ngebatasin pengiriman berulang. Provider hosting juga bisa memproses info teknis yang dibutuhin buat njalanin dan ngelindungin layanannya'
                : 'The form endpoint uses a hashed network identity to limit repeated submissions, and hosting providers may process technical information needed to operate and protect their services'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Penyimpanan dan layanan eksternal' : 'Storage and external services'}</h2>
            <p>
              {locale === 'id'
                ? 'Situs ini di-host di Vercel dan pake layanan penyimpanan buat nanganin inquiry. Info lo diproses lewat provider-provider itu biar situs dan alur kontaknya jalan'
                : 'The site is hosted on Vercel and uses storage services to handle inquiries, information is processed through these providers to run the website and contact workflow'}
            </p>
            <p>
              {locale === 'id'
                ? 'Kalau lo milih menghubungi gue lewat email atau WhatsApp, pesannya juga diproses provider masing-masing sesuai kebijakan privasi mereka'
                : 'If you choose to contact Lanss by email or WhatsApp, those messages are also processed by the respective providers under their own privacy policies'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Permintaan soal data lo' : 'Requests about your information'}</h2>
            <p>
              {locale === 'id'
                ? 'Buat minta akses, koreksi, atau hapus info yang pernah lo kirim, email aja alamat di bawah ini. Sertaiin alamat email yang lo pake waktu menghubungi biar inquiry-nya gampang dicari'
                : 'To request access, correction, or deletion of information you submitted, contact me at the email below, include the email address you used to contact me so the inquiry can be located'}
            </p>
            <p>
              <a className="text-link" href={'mailto:' + site.email}>
                {site.email}
              </a>
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}
