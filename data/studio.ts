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

export const work = [
  {
    slug: 'ai-trading-bot',
    title: 'AI Trading Bot',
    category: {
      en: 'AI integration · Freelance work',
      id: 'Integrasi AI · Pekerjaan freelance',
    },
    summary: {
      en: 'Connecting market data, historical context, and AI analysis in an automated workflow',
      id: 'Menghubungkan data pasar, konteks historis, dan analisis AI dalam alur kerja otomatis',
    },
    role: {
      en: 'Full Stack Engineer',
      id: 'Full Stack Engineer',
    },
    context: {
      en: 'A freelance project from the Lanss founder’s portfolio, covering workflow orchestration and AI integration',
      id: 'Proyek freelance dalam portofolio founder Lanss, mencakup pengaturan alur kerja dan integrasi AI',
    },
    problem: {
      en: 'Market analysis involved gathering information from multiple sources and bringing it into a repeatable decision workflow',
      id: 'Analisis pasar membutuhkan pengumpulan informasi dari beberapa sumber dan penyusunannya ke dalam alur pengambilan keputusan yang dapat diulang',
    },
    solution: {
      en: 'Used n8n to connect data collection, historical retrieval in Supabase, and structured Claude API responses, with Docker for deployment',
      id: 'Menggunakan n8n untuk menghubungkan pengumpulan data, pencarian konteks historis di Supabase, dan respons terstruktur dari Claude API, dengan Docker untuk deployment',
    },
    outcome: {
      en: 'A connected implementation of data retrieval and AI analysis, with structured outputs that can be inspected through the workflow',
      id: 'Implementasi yang menghubungkan pencarian data dan analisis AI, dengan keluaran terstruktur yang dapat ditinjau sepanjang alur kerja',
    },
    stack: ['n8n', 'Claude API', 'Supabase', 'Docker'],
    serviceSlug: 'ai-automation',
  },
  {
    slug: 'horizon-banking',
    title: 'Horizon',
    category: {
      en: 'Financial interface · Personal project',
      id: 'Antarmuka keuangan · Proyek pribadi',
    },
    summary: {
      en: 'A personal banking application project exploring account connections and transaction visibility',
      id: 'Proyek aplikasi perbankan pribadi untuk mengeksplorasi koneksi rekening dan tampilan transaksi',
    },
    role: {
      en: 'Full Stack Engineer',
      id: 'Full Stack Engineer',
    },
    context: {
      en: 'A personal learning and portfolio project by the Lanss founder, rather than a commissioned banking product',
      id: 'Proyek pembelajaran dan portofolio pribadi founder Lanss, bukan produk pesanan institusi perbankan',
    },
    problem: {
      en: 'Explore how account information, transaction history, and common banking actions can fit into an understandable web interface',
      id: 'Mengeksplorasi cara menyajikan informasi rekening, riwayat transaksi, dan aktivitas perbankan dalam antarmuka web yang mudah dipahami',
    },
    solution: {
      en: 'Built a Next.js and TypeScript application with a Tailwind interface and Plaid API integration for account connections and transaction data',
      id: 'Membangun aplikasi Next.js dan TypeScript dengan antarmuka Tailwind serta integrasi Plaid API untuk koneksi rekening dan data transaksi',
    },
    outcome: {
      en: 'A portfolio example of combining an external API, application data, and a responsive account dashboard',
      id: 'Contoh portofolio yang menggabungkan API eksternal, data aplikasi, dan dashboard rekening yang responsif',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Plaid API'],
    serviceSlug: 'business-systems',
  },
  {
    slug: 'skaters-ecommerce',
    title: 'Skaters',
    category: {
      en: 'Commerce · Open-source contribution',
      id: 'Commerce · Kontribusi open source',
    },
    summary: {
      en: 'Backend contributions to store management and order notifications for a commerce platform',
      id: 'Kontribusi backend untuk pengelolaan toko dan notifikasi pesanan pada platform commerce',
    },
    role: {
      en: 'Backend Engineer',
      id: 'Backend Engineer',
    },
    context: {
      en: 'Open-source work from the Lanss founder’s portfolio, focused on backend modules within a broader project',
      id: 'Pekerjaan open source dalam portofolio founder Lanss, dengan fokus pada modul backend sebagai bagian dari proyek yang lebih luas',
    },
    problem: {
      en: 'A commerce platform needs distinct store operations and a way to keep users informed when order status changes',
      id: 'Platform commerce membutuhkan pengelolaan operasional toko yang terstruktur serta cara memberi tahu pengguna saat status pesanan berubah',
    },
    solution: {
      en: 'Worked on store and shop backend modules and WebSocket notifications, alongside a Next.js storefront deployed on Vercel',
      id: 'Mengerjakan modul backend toko dan notifikasi WebSocket, bersama antarmuka toko berbasis Next.js yang di-deploy di Vercel',
    },
    outcome: {
      en: 'Contributed backend building blocks for store workflows and event-driven order updates',
      id: 'Kontribusi komponen backend untuk alur kerja toko dan pembaruan pesanan berbasis event',
    },
    stack: ['Node.js', 'Next.js', 'Vercel', 'WebSocket'],
    serviceSlug: 'business-systems',
  },
  {
    slug: 'emis-government',
    title: 'EMIS',
    category: {
      en: 'Education systems · Employment experience',
      id: 'Sistem pendidikan · Pengalaman kerja',
    },
    summary: {
      en: 'Backend work on education data APIs within an existing government system',
      id: 'Pekerjaan backend pada API data pendidikan di dalam sistem pemerintahan yang sudah berjalan',
    },
    role: {
      en: 'Backend Developer at Juke Solutions',
      id: 'Backend Developer di Juke Solutions',
    },
    context: {
      en: 'The founder contributed through Juke Solutions in 2023 to a Ministry of Religious Affairs system as part of an existing team',
      id: 'Founder berkontribusi melalui Juke Solutions pada 2023 untuk sistem Kementerian Agama sebagai bagian dari tim yang sudah ada',
    },
    problem: {
      en: 'Education data needed to move between services through consistent interfaces while the wider application remained in use',
      id: 'Data pendidikan perlu dipertukarkan antar layanan melalui antarmuka yang konsisten selama aplikasi utama tetap digunakan',
    },
    solution: {
      en: 'Worked on Laravel microservices and REST APIs for PDDikti data management, using PostgreSQL within the existing system architecture',
      id: 'Mengerjakan microservice Laravel dan REST API untuk pengelolaan data PDDikti, menggunakan PostgreSQL dalam arsitektur sistem yang sudah ada',
    },
    outcome: {
      en: 'Hands-on experience maintaining APIs and data workflows within a shared production system',
      id: 'Pengalaman langsung memelihara API dan alur data dalam sistem produksi yang dikerjakan bersama tim',
    },
    stack: ['PHP', 'Laravel', 'Microservices', 'PostgreSQL'],
    serviceSlug: 'continuous-engineering',
  },
] satisfies {
  slug: string
  title: string
  category: LocalizedText
  summary: LocalizedText
  role: LocalizedText
  context: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  outcome: LocalizedText
  stack: string[]
  serviceSlug: string
}[]
