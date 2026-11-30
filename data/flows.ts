import type { Locale } from './studio'

type L = Record<Locale, string>
const t = (en: string, id: string): L => ({ en, id })

export type FlowIcon =
  | 'problem'
  | 'build'
  | 'proof'
  | 'goal'
  | 'send'
  | 'auth'
  | 'route'
  | 'photos'
  | 'analyze'
  | 'parse'
  | 'reply'
  | 'database'
  | 'plan'
  | 'ship'

export type FlowNode = { icon: FlowIcon; label: L; chips?: L[] }

// Short summaries of text that already exists on each page. The long prose stays on the page; the diagram is a glance.
const problem = t('Problem', 'Masalah')
const built = t('What I built', 'Yang saya bangun')
const proof = t('Proof', 'Bukti')

export const workFlows: Record<string, FlowNode[]> = {
  gamgen: [
    { icon: 'problem', label: problem, chips: [t('Audio tools split across screens', 'Tool audio terpisah-pisah'), t('Not usable inside AI assistants', 'Belum bisa dipakai di asisten AI')] },
    {
      icon: 'build',
      label: built,
      chips: [
        t('One-page audio studio', 'Audio studio satu halaman'),
        t('Editable speech-to-text', 'Speech-to-text yang bisa diedit'),
        t('MCP visual UI', 'UI visual MCP'),
        t('Audio job queue ownership', 'Pegang antrean job audio'),
      ],
    },
    { icon: 'proof', label: proof, chips: [t('Redesign on staging, Nov 2026', 'Redesign di staging, Nov 2026'), t('MCP UI pull request merged', 'PR UI MCP di-merge')] },
  ],
  'repro-doctor': [
    { icon: 'problem', label: problem, chips: [t('Agents can game the check', 'Agent bisa mengakali tes'), t('Reviewing patches is costly', 'Review patch mahal')] },
    {
      icon: 'build',
      label: built,
      chips: [
        t('Sandbox repair loop', 'Loop perbaikan di sandbox'),
        t('Hidden-oracle scorer', 'Scorer dengan oracle tersembunyi'),
        t('verify command, no model', 'Perintah verify, tanpa model'),
        t('10 fixtures', '10 fixture'),
      ],
    },
    { icon: 'proof', label: proof, chips: [t('140 runs, +12.9 pts', '140 run, +12,9 poin'), t('Interval includes zero, stated openly', 'Interval mencakup nol, ditulis terbuka'), t('7 harness defects found and fixed', '7 cacat harness ditemukan dan diperbaiki')] },
  ],
  'trading-holic': [
    { icon: 'send', label: t('Telegram message', 'Pesan Telegram') },
    { icon: 'auth', label: t('Authorization check', 'Cek otorisasi') },
    { icon: 'route', label: t('Message router', 'Router pesan') },
    { icon: 'photos', label: t('Collect chart photos', 'Kumpulkan foto chart') },
    { icon: 'analyze', label: t('Analysis (Claude vision)', 'Analisis (Claude vision)') },
    { icon: 'parse', label: t('Parse result', 'Parsing hasil') },
    { icon: 'reply', label: t('Reply in chat', 'Balas di chat') },
  ],
  'emis-government': [
    { icon: 'problem', label: problem, chips: [t('Data moves between services', 'Data berpindah antar layanan'), t('System stays in production', 'Sistem tetap berjalan')] },
    { icon: 'build', label: built, chips: [t('Laravel microservices', 'Microservice Laravel'), t('REST APIs for PDDikti data', 'REST API data PDDikti'), t('PostgreSQL', 'PostgreSQL')] },
    { icon: 'proof', label: proof, chips: [t('Maintained APIs in a shared production system', 'Memelihara API di sistem produksi bersama')] },
  ],
}

const sProblem = t('Problem', 'Masalah')
const sBuilt = t('What gets built', 'Yang dikerjakan')
const sOutcome = t('Outcome', 'Hasil')

export const serviceFlows: Record<string, FlowNode[]> = {
  'business-systems': [
    { icon: 'problem', label: sProblem, chips: [t('Spreadsheets and chat approvals', 'Spreadsheet dan persetujuan lewat chat'), t('Same data typed twice', 'Data yang sama diketik berulang')] },
    {
      icon: 'build',
      label: sBuilt,
      chips: [
        t('Workflow review and plan', 'Tinjauan alur dan rencana'),
        t('Internal apps and dashboards', 'Aplikasi internal dan dashboard'),
        t('Order and approval flows', 'Alur pesanan dan persetujuan'),
        t('API integrations and handover', 'Integrasi API dan serah terima'),
      ],
    },
    { icon: 'goal', label: sOutcome, chips: [t('One clear place to run daily work', 'Satu tempat jelas untuk kerja harian')] },
  ],
  'ai-automation': [
    { icon: 'problem', label: sProblem, chips: [t('Copying data between tools', 'Menyalin data antar aplikasi'), t('Sorting documents by hand', 'Memilah dokumen manual')] },
    {
      icon: 'build',
      label: sBuilt,
      chips: [
        t('Automation review', 'Tinjauan otomasi'),
        t('Connected workflows', 'Alur kerja terhubung'),
        t('Document extraction and search', 'Ekstraksi dan pencarian dokumen'),
        t('AI with human review', 'AI dengan review manusia'),
      ],
    },
    { icon: 'goal', label: sOutcome, chips: [t('Fewer handoffs, clear checkpoints', 'Lebih sedikit serah-terima, checkpoint jelas')] },
  ],
  'continuous-engineering': [
    { icon: 'problem', label: sProblem, chips: [t('Requests and bugs pile up', 'Permintaan dan bug menumpuk'), t('No clear technical owner', 'Tanpa penanggung jawab teknis')] },
    {
      icon: 'build',
      label: sBuilt,
      chips: [
        t('Roadmap and backlog', 'Roadmap dan backlog'),
        t('Features and bug fixes', 'Fitur dan perbaikan bug'),
        t('Integration and infrastructure', 'Integrasi dan infrastruktur'),
        t('Release notes and reviews', 'Catatan rilis dan tinjauan'),
      ],
    },
    { icon: 'goal', label: sOutcome, chips: [t('Clear priorities, visible progress', 'Prioritas jelas, progres terlihat')] },
  ],
}
