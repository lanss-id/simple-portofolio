export type Locale = 'en' | 'id'

export const locales: readonly Locale[] = ['en', 'id']

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'id'
}

export const site = {
  name: 'Lanss',
  url: 'https://www.lanss.my.id',
  email: 'maulanakayyis354@gmail.com',
  whatsapp: 'https://wa.me/6282120413227',
  github: 'https://github.com/lanss-id',
  linkedin: 'https://www.linkedin.com/in/lanss-id/',
}

type LocalizedText = Record<Locale, string>

export const services = [
  {
    slug: 'business-systems',
    title: {
      en: 'Business Systems',
      id: 'Sistem Bisnis',
    },
    summary: {
      en: 'Software that connects your operations, your people, and the information they need',
      id: 'Software yang menghubungkan operasional, tim, dan informasi yang mereka butuhkan',
    },
    problem: {
      en: 'Orders live in spreadsheets, approvals happen in chat, and your team keeps entering the same data into different tools',
      id: 'Pesanan tersimpan di spreadsheet, persetujuan tersebar di chat, dan tim berulang kali memasukkan data yang sama ke aplikasi berbeda',
    },
    deliverables: {
      en: [
        'Workflow review and a practical implementation plan',
        'Internal applications, customer portals, and operational dashboards',
        'Inventory, order, and approval workflows shaped around your business',
        'API integrations, deployment, and handover documentation',
      ],
      id: [
        'Tinjauan alur kerja dan rencana implementasi yang praktis',
        'Aplikasi internal, portal pelanggan, dan dashboard operasional',
        'Alur stok, pesanan, dan persetujuan sesuai kebutuhan bisnis',
        'Integrasi API, deployment, dan dokumentasi serah terima',
      ],
    },
    outcome: {
      en: 'A clearer place to run daily work, track progress, and find the information your team needs',
      id: 'Tempat yang lebih jelas untuk menjalankan pekerjaan harian, memantau progres, dan menemukan informasi yang dibutuhkan tim',
    },
    fit: {
      en: 'For growing businesses whose operations have outgrown disconnected spreadsheets and off-the-shelf tools',
      id: 'Untuk bisnis berkembang yang operasionalnya mulai sulit ditangani dengan spreadsheet terpisah dan aplikasi siap pakai',
    },
  },
  {
    slug: 'ai-automation',
    title: {
      en: 'AI & Automation',
      id: 'AI & Otomasi',
    },
    summary: {
      en: 'Put repetitive tasks on a connected workflow, with AI where it serves a clear purpose',
      id: 'Hubungkan pekerjaan berulang dalam satu alur, dengan AI untuk kebutuhan yang jelas',
    },
    problem: {
      en: 'Your team copies data between tools, sorts documents by hand, or searches through scattered information before they can act',
      id: 'Tim menyalin data antar aplikasi, memilah dokumen secara manual, atau mencari informasi yang tersebar sebelum bisa bertindak',
    },
    deliverables: {
      en: [
        'A review of repetitive work and suitable automation opportunities',
        'Connected workflows across your existing tools and APIs',
        'Document extraction, classification, and knowledge search',
        'AI integrations with evaluation, human review, and failure handling',
      ],
      id: [
        'Tinjauan pekerjaan berulang dan peluang otomasi yang sesuai',
        'Alur kerja yang menghubungkan aplikasi dan API yang sudah digunakan',
        'Ekstraksi dokumen, klasifikasi, dan pencarian pengetahuan',
        'Integrasi AI dengan evaluasi, peninjauan manusia, dan penanganan kegagalan',
      ],
    },
    outcome: {
      en: 'Fewer repetitive handoffs, with clear checkpoints for the work that still needs human judgment',
      id: 'Lebih sedikit perpindahan tugas berulang, dengan titik pemeriksaan yang jelas untuk pekerjaan yang tetap membutuhkan penilaian manusia',
    },
    fit: {
      en: 'For teams with a repeatable process, accessible data, and a specific task they want to improve',
      id: 'Untuk tim yang memiliki proses berulang, data yang dapat diakses, dan pekerjaan spesifik yang ingin diperbaiki',
    },
  },
  {
    slug: 'continuous-engineering',
    title: {
      en: 'Continuous Engineering',
      id: 'Pengembangan Berkelanjutan',
    },
    summary: {
      en: 'Keep improving the software your business depends on as needs change',
      id: 'Terus kembangkan software yang diandalkan bisnis seiring perubahan kebutuhan',
    },
    problem: {
      en: 'Your system is already in use, but new requests, bugs, and integration work compete for attention without a clear technical owner',
      id: 'Sistem sudah digunakan, tetapi fitur baru, bug, dan kebutuhan integrasi menumpuk tanpa penanggung jawab teknis yang jelas',
    },
    deliverables: {
      en: [
        'An agreed roadmap and a prioritized engineering backlog',
        'Feature development, bug fixes, and system improvements',
        'Integration, performance, and infrastructure work',
        'Release documentation and regular reviews of what to improve next',
      ],
      id: [
        'Roadmap yang disepakati dan daftar pekerjaan teknis berdasarkan prioritas',
        'Pengembangan fitur, perbaikan bug, dan peningkatan sistem',
        'Pekerjaan integrasi, performa, dan infrastruktur',
        'Dokumentasi rilis dan tinjauan rutin untuk menentukan perbaikan berikutnya',
      ],
    },
    outcome: {
      en: 'An ongoing engineering relationship with clear priorities, visible progress, and context that carries from one release to the next',
      id: 'Kerja sama engineering berkelanjutan dengan prioritas jelas, progres yang terlihat, dan konteks yang terjaga dari satu rilis ke rilis berikutnya',
    },
    fit: {
      en: 'For businesses that need ongoing engineering capacity without building a full internal team',
      id: 'Untuk bisnis yang membutuhkan kapasitas engineering berkelanjutan tanpa membentuk tim internal lengkap',
    },
  },
] satisfies {
  slug: string
  title: LocalizedText
  summary: LocalizedText
  problem: LocalizedText
  deliverables: Record<Locale, string[]>
  outcome: LocalizedText
  fit: LocalizedText
}[]

export { work } from './work'
