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
      id: 'Software yang nyambungin operasional, tim, dan informasi yang mereka butuhin',
    },
    problem: {
      en: 'Orders live in spreadsheets, approvals happen in chat, and your team keeps entering the same data into different tools',
      id: 'Pesanan numpuk di spreadsheet, approval tersebar di chat, dan tim ngetik data yang sama berulang kali di aplikasi yang beda-beda',
    },
    deliverables: {
      en: [
        'Workflow review and a practical implementation plan',
        'Internal applications, customer portals, and operational dashboards',
        'Inventory, order, and approval workflows shaped around your business',
        'API integrations, deployment, and handover documentation',
      ],
      id: [
        'Review alur kerja dan rencana implementasi yang realistis',
        'Aplikasi internal, portal pelanggan, dan dashboard operasional',
        'Alur stok, pesanan, dan approval yang disesuain sama bisnis lo',
        'Integrasi API, deployment, dan dokumentasi handover',
      ],
    },
    outcome: {
      en: 'A clearer place to run daily work, track progress, and find the information your team needs',
      id: 'Satu tempat yang jelas buat kerja harian, mantau progres, dan nemuin informasi yang tim butuhin',
    },
    fit: {
      en: 'For growing businesses whose operations have outgrown disconnected spreadsheets and off-the-shelf tools',
      id: 'Buat bisnis yang lagi berkembang dan operasionalnya mulai ribet dihandle pake spreadsheet terpisah dan aplikasi jadi',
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
      id: 'Kerjaan berulang disambungin jadi satu alur, dengan AI di bagian yang memang butuh',
    },
    problem: {
      en: 'Your team copies data between tools, sorts documents by hand, or searches through scattered information before they can act',
      id: 'Tim masih copy-paste data antar aplikasi, sortir dokumen manual, atau nyari informasi yang tersebar sebelum bisa gerak',
    },
    deliverables: {
      en: [
        'A review of repetitive work and suitable automation opportunities',
        'Connected workflows across your existing tools and APIs',
        'Document extraction, classification, and knowledge search',
        'AI integrations with evaluation, human review, and failure handling',
      ],
      id: [
        'Review kerjaan berulang dan bagian yang paling masuk akal diotomasi',
        'Workflow yang nyambungin aplikasi dan API yang udah lo pake',
        'Ekstraksi dokumen, klasifikasi, dan pencarian di knowledge base',
        'Integrasi AI lengkap sama evaluasi, human review, dan penanganan error',
      ],
    },
    outcome: {
      en: 'Fewer repetitive handoffs, with clear checkpoints for the work that still needs human judgment',
      id: 'Lebih dikit oper-operan kerjaan berulang, dengan checkpoint yang jelas buat bagian yang tetap butuh penilaian manusia',
    },
    fit: {
      en: 'For teams with a repeatable process, accessible data, and a specific task they want to improve',
      id: 'Buat tim yang punya proses berulang, data yang bisa diakses, dan satu kerjaan spesifik yang mau diperbaiki',
    },
  },
  {
    slug: 'continuous-engineering',
    title: {
      en: 'Continuous Engineering',
      id: 'Continuous Engineering',
    },
    summary: {
      en: 'Keep improving the software your business depends on as needs change',
      id: 'Software yang diandelin bisnis terus dikembangin ngikutin kebutuhan',
    },
    problem: {
      en: 'Your system is already in use, but new requests, bugs, and integration work compete for attention without a clear technical owner',
      id: 'Sistemnya udah dipake, tapi permintaan fitur baru, bug, dan kebutuhan integrasi numpuk tanpa pemilik teknis yang jelas',
    },
    deliverables: {
      en: [
        'An agreed roadmap and a prioritized engineering backlog',
        'Feature development, bug fixes, and system improvements',
        'Integration, performance, and infrastructure work',
        'Release documentation and regular reviews of what to improve next',
      ],
      id: [
        'Roadmap yang disepakatin dan backlog teknis yang diurutin berdasarkan prioritas',
        'Pengembangan fitur, perbaikan bug, dan peningkatan sistem',
        'Pekerjaan integrasi, performa, dan infrastruktur',
        'Dokumentasi rilis dan review rutin buat nentuin perbaikan berikutnya',
      ],
    },
    outcome: {
      en: 'An ongoing engineering relationship with clear priorities, visible progress, and context that carries from one release to the next',
      id: 'Kerja sama engineering jangka panjang: prioritas jelas, progres keliatan, dan konteks kejaga dari satu rilis ke rilis berikutnya',
    },
    fit: {
      en: 'For businesses that need ongoing engineering capacity without building a full internal team',
      id: 'Buat bisnis yang butuh kapasitas engineering rutin tanpa harus bangun tim internal sendiri',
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
