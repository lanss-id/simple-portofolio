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
      ? 'Cara Lanss menangani informasi konsultasi, sumber kunjungan, penyimpanan sesi, dan permintaan terkait data pribadi'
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
              ? 'Informasi yang Anda bagikan dengan Lanss'
              : 'The information you share with Lanss'}
          </h1>
          <p>
            {locale === 'id'
              ? 'Penjelasan tentang data yang digunakan situs ini saat Anda menghubungi Lanss'
              : 'How this website uses information when you contact Lanss'}
          </p>
        </header>
        <article className="section prose">
          <section>
            <h2>{locale === 'id' ? 'Pengelola situs' : 'Who runs this website'}</h2>
            <p>
              {locale === 'id'
                ? 'Situs ini dikelola oleh Maulana Kayyis Purnadiva melalui Lanss, studio teknologi independen'
                : 'This website is operated by Maulana Kayyis Purnadiva through Lanss, an independent technology studio'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Informasi konsultasi' : 'Consultation information'}</h2>
            <p>
              {locale === 'id'
                ? 'Saat mengirim formulir, Anda memberikan informasi kontak, perusahaan, masalah yang ingin diselesaikan, dan layanan yang diminati, beserta informasi anggaran atau jadwal yang Anda isi secara sukarela'
                : 'When you submit the form, you provide contact details, company information, the problem you want to solve, and the service you are interested in, together with any budget or timeline information you choose to include'}
            </p>
            <p>
              {locale === 'id'
                ? 'Informasi ini digunakan untuk meninjau kebutuhan, menghubungi Anda, dan menindaklanjuti pembicaraan proyek, serta disimpan agar inquiry dapat dilacak'
                : 'This information is used to review your needs, contact you, and follow up on the project discussion, and is stored so the inquiry can be tracked'}
            </p>
          </section>
          <section>
            <h2>
              {locale === 'id'
                ? 'Sumber kunjungan dan penyimpanan sesi'
                : 'Visit attribution and session storage'}
            </h2>
            <p>
              {locale === 'id'
                ? 'Situs dapat mencatat halaman awal kunjungan, referrer, dan parameter kampanye seperti UTM di session storage browser, lalu menyertakannya ketika formulir dikirim untuk memahami sumber inquiry'
                : 'The site may record the landing page, referrer, and campaign parameters such as UTM values in browser session storage, then include them with a submitted form to understand where the inquiry came from'}
            </p>
            <p>
              {locale === 'id'
                ? 'Session storage berlaku untuk sesi tab browser, situs ini tidak menggunakan cookie pemasaran, iklan, atau pelacak analitik pihak ketiga saat ini, pencatatan konversi internal didasarkan pada inquiry yang tersimpan'
                : 'Session storage applies to the browser tab session, this site does not currently use marketing cookies, ads, or third-party analytics trackers, and internal conversion records are based on stored inquiries'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Pencegahan penyalahgunaan' : 'Abuse prevention'}</h2>
            <p>
              {locale === 'id'
                ? 'Endpoint formulir menggunakan identitas jaringan yang di-hash untuk membatasi pengiriman berulang, penyedia hosting juga dapat memproses informasi teknis yang diperlukan untuk menjalankan dan melindungi layanan'
                : 'The form endpoint uses a hashed network identity to limit repeated submissions, and hosting providers may process technical information needed to operate and protect their services'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Penyimpanan dan layanan eksternal' : 'Storage and external services'}</h2>
            <p>
              {locale === 'id'
                ? 'Situs di-host di Vercel dan menggunakan layanan penyimpanan untuk menangani inquiry, informasi diproses melalui penyedia tersebut untuk menjalankan situs dan alur kontak'
                : 'The site is hosted on Vercel and uses storage services to handle inquiries, information is processed through these providers to run the website and contact workflow'}
            </p>
            <p>
              {locale === 'id'
                ? 'Jika Anda memilih menghubungi Lanss melalui email atau WhatsApp, pesan juga diproses oleh penyedia layanan tersebut berdasarkan kebijakan privasinya masing-masing'
                : 'If you choose to contact Lanss by email or WhatsApp, those messages are also processed by the respective providers under their own privacy policies'}
            </p>
          </section>
          <section>
            <h2>{locale === 'id' ? 'Permintaan terkait data' : 'Requests about your information'}</h2>
            <p>
              {locale === 'id'
                ? 'Untuk meminta akses, koreksi, atau penghapusan informasi yang Anda kirimkan, hubungi Lanss melalui email di bawah ini, sertakan alamat email yang digunakan saat menghubungi kami agar inquiry dapat ditemukan'
                : 'To request access, correction, or deletion of information you submitted, contact Lanss at the email below, include the email address you used to contact us so the inquiry can be located'}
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
