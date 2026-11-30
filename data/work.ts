import type { Locale } from './studio'

type L = Record<Locale, string>
const t = (en: string, id: string): L => ({ en, id })

export type WorkProject = {
  slug: string
  title: string
  category: L
  summary: L
  role: L
  /** What kind of ownership this is, shown as a tag. */
  kind: L
  context: L
  problem: L
  contribution: L[]
  decisions: { title: L; body: L }[]
  evidence: L[]
  limits: L
  links: { label: string; href: string }[]
  stack: string[]
  image?: { src: string; width: number; height: number; alt: L; caption: L }
  serviceSlug: string
}

// DRAFT: written from public repositories, the owner's own work records and his approved CV.
// The owner must review every claim before this is published. No metrics beyond what a source states.
export const work: WorkProject[] = [
  {
    slug: 'gamgen',
    title: 'Gamgen',
    category: t('AI product · Employment', 'Produk AI · Pekerjaan'),
    kind: t('Team product', 'Produk tim'),
    summary: t(
      'Audio generation and MCP features for an AI image, video and audio product, built as a full-stack engineer on a team',
      'Fitur audio generation dan MCP buat produk AI gambar, video, dan audio, dikerjain sebagai full-stack engineer dalam tim',
    ),
    role: t('Full-Stack Engineer at CFactory', 'Full-Stack Engineer di CFactory'),
    context: t(
      'Gamgen (gamgen.ai) is CFactory’s AI generation product. I work on it as one engineer on a team, taking tasks from the team lead. This is a team product, not my own: the case study covers only the parts I built or now own.',
      'Gamgen (gamgen.ai) itu produk AI generation-nya CFactory. Gue ngerjainnya sebagai salah satu engineer di tim, tugasnya dari team lead. Ini produk tim, bukan punya gue pribadi: case study ini cuma bahas bagian yang gue bangun atau sekarang gue pegang.',
    ),
    problem: t(
      'Audio generation was spread across separate tools, so a user making a voiceover, a music track and a sound effect worked in disconnected screens. Separately, Gamgen needed to be usable from inside AI assistants, not only from its own website.',
      'Audio generation-nya tersebar di beberapa tool terpisah, jadi orang yang bikin voiceover, musik, dan efek suara harus pindah-pindah layar. Terus Gamgen juga perlu bisa dipake dari dalam asisten AI, bukan cuma dari websitenya sendiri.',
    ),
    contribution: [
      t(
        'Redesigned the audio studio into one page with a single session feed for Text to Speech, Music, Sound Effects and Transform, with the tool tabs attached to the composer',
        'Ngedesain ulang audio studio jadi satu halaman dengan satu session feed buat Text to Speech, Music, Sound Effects, dan Transform, tab tool-nya nempel di composer',
      ),
      t(
        'Built speech-to-text results as clickable, editable word-level text over a playable waveform, plus compare-with-original waveform and a simpler trim control',
        'Bikin hasil speech-to-text berupa teks per kata yang bisa diklik dan diedit di atas waveform yang bisa diputar, plus pembanding waveform sama audio aslinya dan kontrol trim yang lebih simpel',
      ),
      t(
        'Built the visual UI for the Gamgen MCP integration (library, uploads, presets and billing panels, one Gamgen session per chat), merged by the team',
        'Bikin UI visual buat integrasi MCP Gamgen (panel library, upload, preset, dan billing, satu sesi Gamgen per chat), di-merge sama tim',
      ),
      t(
        'Took over ownership of the audio generation jobs and their worker and queue flow on the team’s job engine, handed over by the engineer who built the engine',
        'Ngambil alih ownership audio generation job beserta alur worker dan queue-nya di job engine tim, handover dari engineer yang bikin engine-nya',
      ),
    ],
    decisions: [
      {
        title: t('One session feed instead of one page per tool', 'Satu feed sesi, bukan satu halaman per tool'),
        body: t(
          'People rarely use one audio tool in isolation. A shared feed keeps every result in one place, so a voiceover can be compared with the music under it without leaving the page.',
          'Orang jarang pake satu tool audio doang. Feed yang sama nyimpen semua hasil di satu tempat, jadi voiceover bisa dibandingin sama musiknya tanpa pindah halaman.',
        ),
      },
      {
        title: t('Work in increments of at most 400 lines', 'Kerjakan dalam increment maksimal 400 baris'),
        body: t(
          'The first version of the audio redesign grew to 147 files on one branch. I split it into small pull requests so reviewers could actually review it.',
          'Versi pertama redesign audio-nya membengkak sampai 147 file dalam satu branch. Gue pecah jadi pull request kecil-kecil biar beneran bisa direview.',
        ),
      },
      {
        title: t('Verify each journey end to end', 'Verifikasi tiap alur dari ujung ke ujung'),
        body: t(
          'Change Voice, Transcribe and Video to Sound each have an end-to-end journey that passed before the redesign went to the team’s staging environment.',
          'Change Voice, Transcribe, dan Video to Sound masing-masing punya alur end-to-end yang lolos sebelum redesign-nya masuk staging tim.',
        ),
      },
    ],
    evidence: [
      t('The audio redesign shipped to the team’s staging environment in early November 2026', 'Redesign audio masuk staging tim awal November 2026'),
      t('The MCP visual UI pull request was merged by the team', 'Pull request UI visual MCP di-merge sama tim'),
    ],
    limits: t(
      'Employer code is private, so there are no code links here, and I give no usage or performance numbers because I have none I can verify publicly. Contributions are mine; the product and the engine belong to the team.',
      'Kode kantor sifatnya privat, jadi nggak ada link kode di sini, dan gue nggak cantumin angka penggunaan atau performa karena nggak ada yang bisa gue verifikasi secara publik. Kontribusinya punya gue; produk dan engine-nya punya tim.',
    ),
    links: [{ label: 'gamgen.ai', href: 'https://gamgen.ai' }],
    stack: ['TypeScript', 'React', 'Node.js', 'Job queues', 'MCP', 'ElevenLabs', 'Gemini TTS'],
    image: {
      src: '/work/gamgen-center-stage.jpg',
      width: 1208,
      height: 680,
      alt: t('The public gamgen.ai landing page in a browser frame', 'Halaman publik gamgen.ai dalam frame browser'),
      caption: t(
        'The public gamgen.ai landing page, logged out. The product belongs to CFactory; this is the product, not my audio studio work',
        'Halaman publik gamgen.ai tanpa login. Produknya punya CFactory; ini produknya, bukan hasil kerja audio studio gue',
      ),
    },
    serviceSlug: 'ai-automation',
  },
  {
    slug: 'repro-doctor',
    title: 'Repro Doctor',
    category: t('Open source · Personal project', 'Open source · Proyek pribadi'),
    kind: t('Own project', 'Proyek sendiri'),
    summary: t(
      'A harness that lets a model repair a broken TypeScript repository, then judges the patch with a test the model never saw',
      'Harness yang nyuruh model benerin repository TypeScript yang rusak, terus nilai patch-nya pake tes yang belum pernah diliat model',
    ),
    role: t('Author and maintainer', 'Pembuat dan maintainer'),
    context: t(
      'A project I built and maintain on my own (MIT). It sits under the question every team asks once a coding agent hands back a diff: do I believe it?',
      'Proyek yang gue bangun dan maintain sendiri (MIT). Ini menjawab pertanyaan yang selalu muncul tiap coding agent nyerahin diff: patch-nya bisa dipercaya nggak?',
    ),
    problem: t(
      'An agent that can see the check can make the check pass without fixing anything, and in a transcript the two look identical. Reviewing a patch closely enough to trust it costs about as much attention as writing it.',
      'Agent yang bisa ngeliat tesnya bisa bikin tesnya lolos tanpa benerin apa pun, dan di transkrip dua-duanya keliatan sama. Nge-review patch sampai beneran yakin butuh perhatian sebesar nulisnya sendiri.',
    ),
    contribution: [
      t(
        'Designed and built the harness: a sandbox copy of the repository, a model repair loop, and a scorer that runs a hidden oracle after the session ends',
        'Ngedesain dan bikin harness-nya: salinan repository di sandbox, loop perbaikan oleh model, dan scorer yang jalanin oracle tersembunyi abis sesinya selesai',
      ),
      t(
        'Built a verify command that applies any unified diff, from another agent, a colleague or git, and returns a verdict with no model and no API key',
        'Bikin perintah verify yang bisa nerapin unified diff dari mana pun, agent lain, rekan, atau git, dan ngasih verdict tanpa model dan tanpa API key',
      ),
      t(
        'Wrote ten fixtures with reference repairs, and a command that checks the benchmark itself is honest',
        'Nulis sepuluh fixture dengan perbaikan referensi, plus perintah yang ngecek benchmark-nya sendiri jujur',
      ),
    ],
    decisions: [
      {
        title: t('The oracle lives outside the agent’s reach', 'Oracle berada di luar jangkauan agent'),
        body: t(
          'The pass or fail signal comes from a program stored outside the workspace, mounted read-only and run in a separate container on a fresh copy of the repaired tree, after the session has ended. The repository is checksummed before and after to show it was not touched.',
          'Sinyal lolos atau gagalnya dateng dari program di luar workspace, di-mount read-only dan dijalanin di container terpisah di salinan baru hasil perbaikan, abis sesi selesai. Repository-nya di-checksum sebelum dan sesudah buat buktiin nggak disentuh.',
        ),
      },
      {
        title: t('Same model, same budget, two structures', 'Model sama, budget sama, dua struktur'),
        body: t(
          'Baseline gets a generic instruction. Advanced adds a preflight, a hypothesis ledger, a minimal-patch instruction and one feedback retry. Everything else is held equal, and the extra turn and oracle run that Advanced spends are written down in docs/EVALUATION.md rather than left for a reader to find.',
          'Baseline dapet instruksi umum. Advanced nambahin preflight, hypothesis ledger, instruksi patch minimal, dan satu retry berbasis feedback. Sisanya dibikin sama, dan satu turn plus satu oracle run ekstra yang dipake Advanced dicatat di docs/EVALUATION.md.',
        ),
      },
      {
        title: t('Test on a repository I did not write', 'Uji pada repository yang bukan buatan saya'),
        body: t(
          'The ten fixtures are mine, so a good score could just mean I wrote both halves of a puzzle. I added a real case on commander.js, using commander’s own regression test from the PR that fixed the bug as the oracle.',
          'Sepuluh fixture-nya bikinan gue, jadi skor bagus bisa aja artinya gue yang nulis dua sisi teka-tekinya. Makanya gue tambahin kasus nyata di commander.js, pake regression test commander dari PR yang benerin bug itu sebagai oracle.',
        ),
      },
    ],
    evidence: [
      t(
        '140 runs. Advanced minus baseline is +12.9 points with a 95% confidence interval of -2.8 to +27.6, which includes zero, and the repository says so',
        '140 run. Selisih Advanced dikurangi baseline +12,9 poin dengan interval kepercayaan 95% dari -2,8 sampai +27,6, alias mencakup nol, dan repository-nya bilang begitu',
      ),
      t(
        'On commander, all 1371 of its own tests pass while the bug is present; the agent did not repair it, and the runs exposed three defects in the harness (stripped dependencies, a budget line off by six calls, and a file reader that showed only the first 4% of an 87,607-byte file), which I fixed',
        'Di commander, seluruh 1371 tes bawaannya lolos padahal bug-nya masih ada; agent-nya nggak berhasil benerin, dan run itu ngebongkar tiga defect di harness (dependensi kehapus, baris budget meleset enam panggilan, dan pembaca file yang cuma nampilin 4% pertama dari file 87.607 byte), semuanya gue perbaiki',
      ),
      t(
        'A second real-repository attempt on AgentInspect produced no verified repair but exposed four more harness defects, all fixed and covered by regression tests',
        'Percobaan kedua di AgentInspect nggak menghasilkan perbaikan terverifikasi, tapi ngebongkar empat defect harness lagi, semuanya diperbaiki dan dilindungi regression test',
      ),
      t(
        'Patches the agent produced on commander and AgentInspect were each plausible and were rejected by the upstream projects’ own regression tests',
        'Patch yang dihasilkan agent di commander dan AgentInspect dua-duanya keliatan masuk akal, dan dua-duanya ditolak regression test proyek upstream-nya',
      ),
    ],
    limits: t(
      'The agent has not yet repaired a repository it did not come with, and the headline comparison is not statistically distinguishable from zero. Requires Docker and an OpenAI API key for repairs; verification needs neither.',
      'Agent-nya belum berhasil benerin repository yang bukan bawaan fixture, dan perbandingan utamanya belum bisa dibedain secara statistik dari nol. Perbaikan butuh Docker dan OpenAI API key; verifikasi nggak butuh dua-duanya.',
    ),
    links: [
      { label: 'GitHub', href: 'https://github.com/lanss-id/repro-doctor' },
      { label: 'Project page', href: 'https://lanss-id.github.io/repro-doctor/' },
    ],
    stack: ['TypeScript', 'Node.js', 'Docker', 'OpenAI API'],
    image: {
      src: '/work/repro-doctor-center-stage.jpg',
      width: 1208,
      height: 680,
      alt: t('Poster of the Repro Doctor walkthrough video', 'Poster video penjelasan Repro Doctor'),
      caption: t('Poster from the project’s walkthrough video', 'Poster dari video penjelasan proyek'),
    },
    serviceSlug: 'ai-automation',
  },
  {
    slug: 'trading-holic',
    title: 'Trading Holic',
    category: t('AI automation · Personal project · Dec 2025 to Apr 2026 (also listed as AI Trading Bot)', 'Otomasi AI · Proyek pribadi · Des 2025 sampai Apr 2026 (juga tercatat sebagai AI Trading Bot)'),
    kind: t('Own project', 'Proyek sendiri'),
    summary: t(
      'A Telegram bot that reads three forex chart screenshots with a vision model and replies with a structured analysis',
      'Bot Telegram yang baca tiga screenshot chart forex pake model vision terus bales dengan analisis terstruktur',
    ),
    role: t('Designer and builder', 'Yang desain dan bikin'),
    context: t(
      'A personal project built while learning forex trading. Analysing one pair by hand means opening three timeframes, judging market structure and working out entry, stop and targets, which takes a long time and varies with the person.',
      'Proyek pribadi pas lagi belajar trading forex. Nganalisis satu pair manual artinya buka tiga timeframe, nilai struktur pasar, dan ngitung entry, stop, sama target. Lama, dan hasilnya beda-beda tiap orang.',
    ),
    problem: t(
      'Turn a manual, subjective multi-timeframe chart read into a repeatable one that a user can start from a chat message.',
      'Ngubah pembacaan chart multi-timeframe yang manual dan subjektif jadi proses yang konsisten dan bisa dimulai cuma dari pesan chat.',
    ),
    contribution: [
      t(
        'Built the whole pipeline as an n8n workflow: Telegram trigger, authorization check, message router, photo collection, analysis, parsing and reply',
        'Bikin seluruh pipeline-nya sebagai workflow n8n: trigger Telegram, cek otorisasi, router pesan, ngumpulin foto, analisis, parsing, dan balesan',
      ),
      t(
        'Designed the Supabase schema for sessions, photos and analysis results',
        'Ngerancang skema Supabase buat sesi, foto, dan hasil analisis',
      ),
      t(
        'Self-hosted the n8n instance on an Oracle Cloud Always Free ARM server behind Nginx with SSL',
        'Self-host instance n8n-nya di server ARM Oracle Cloud Always Free di belakang Nginx dengan SSL',
      ),
    ],
    decisions: [
      {
        title: t('Sessions in a database, not in memory', 'Sesi di database, bukan di memori'),
        body: t(
          'Screenshots arrive as separate messages. Storing each photo against a session in Supabase lets the bot wait until all three timeframes are in, in whatever order, and lets a user re-run an analysis without starting over.',
          'Screenshot-nya dateng sebagai pesan terpisah. Nyimpen tiap foto ke sebuah sesi di Supabase bikin bot-nya bisa nunggu sampai tiga timeframe-nya lengkap, urutannya bebas, dan pengguna bisa ngulang analisis tanpa mulai dari awal.',
        ),
      },
      {
        title: t('Normalise the confidence score', 'Normalisasi skor confidence'),
        body: t(
          'The model’s own confidence number is not trusted as is. The bot checks five confluence factors and normalises the score algorithmically before showing it.',
          'Angka confidence dari model nggak dipercaya mentah-mentah. Bot-nya ngecek lima faktor confluence dan menormalisasi skornya secara algoritmik sebelum nampilin.',
        ),
      },
      {
        title: t('Validate model output before replying', 'Validasi output model sebelum membalas'),
        body: t(
          'A parse and validate step sits between the model and the user, so a malformed answer is caught instead of forwarded.',
          'Ada langkah parse dan validasi di antara model dan pengguna, jadi jawaban yang rusak ketangkep dulu, bukan langsung diterusin.',
        ),
      },
      {
        title: t('Whitelist access', 'Akses lewat whitelist'),
        body: t(
          'Every request passes an authorization check first, because each analysis costs a model call.',
          'Tiap permintaan lewat cek otorisasi dulu, soalnya tiap analisis makan satu panggilan model.',
        ),
      },
    ],
    evidence: [
      t('The repository documents the full architecture, database schema and output format', 'Repository-nya ngedokumentasiin arsitektur lengkap, skema database, dan format output'),
      t('The README lists the bot as live on Telegram', 'README-nya nyantumin bot-nya live di Telegram'),
    ],
    limits: t(
      'I have not published accuracy or profitability figures, and the bot output is an analysis aid, not financial advice.',
      'Gue belum pernah publish angka akurasi atau profitabilitas, dan output bot-nya alat bantu analisis, bukan nasihat keuangan.',
    ),
    links: [{ label: 'GitHub', href: 'https://github.com/lanss-id/Trading_Holic_Bot' }],
    stack: ['n8n', 'Claude vision via OpenRouter', 'Supabase', 'Telegram Bot API', 'Oracle Cloud', 'Nginx'],
    serviceSlug: 'ai-automation',
  },
  {
    slug: 'emis-government',
    title: 'EMIS',
    category: t('Education systems · Employment', 'Sistem pendidikan · Pekerjaan'),
    kind: t('Team system', 'Sistem tim'),
    summary: t(
      'Backend work on education data APIs inside an existing government system',
      'Kerjaan backend di API data pendidikan dalam sistem pemerintah yang udah jalan',
    ),
    role: t('Backend Developer at Juke Solutions', 'Backend Developer di Juke Solutions'),
    context: t(
      'In 2023 I worked through Juke Solutions on a Ministry of Religious Affairs system, as one member of an existing team. The system stayed in use throughout.',
      'Tahun 2023 gue kerja lewat Juke Solutions di sistem Kementerian Agama, sebagai salah satu anggota tim yang udah ada. Sistemnya tetep dipake selama kerjaan berlangsung.',
    ),
    problem: t(
      'Education data had to move between services through consistent interfaces while the wider application stayed in production.',
      'Data pendidikannya harus berpindah antar layanan lewat interface yang konsisten, sementara aplikasi utamanya tetep jalan di production.',
    ),
    contribution: [
      t(
        'Worked on Laravel microservices and REST APIs for PDDikti data management, on PostgreSQL, inside the existing system architecture',
        'Ngerjain microservice Laravel dan REST API buat pengelolaan data PDDikti, di atas PostgreSQL, ngikutin arsitektur sistem yang udah ada',
      ),
    ],
    decisions: [
      {
        title: t('Fit the existing architecture', 'Mengikuti arsitektur yang sudah ada'),
        body: t(
          'In a shared production system the right move is to extend the established service boundaries and conventions rather than introduce new ones.',
          'Di sistem production bareng, langkah yang bener itu nambahin batas layanan dan konvensi yang udah ada, bukan ngenalin yang baru.',
        ),
      },
    ],
    evidence: [
      t('Experience maintaining APIs and data workflows in a shared production system', 'Pengalaman maintain API dan alur data di sistem production bareng'),
    ],
    limits: t(
      'This is client work on a government system, so there is no public code, screenshots or metrics, and the system belongs to its owner and team.',
      'Ini kerjaan klien di sistem pemerintah, jadi nggak ada kode publik, screenshot, atau metrik, dan sistemnya tetep punya pemilik dan timnya.',
    ),
    links: [],
    stack: ['PHP', 'Laravel', 'Microservices', 'PostgreSQL'],
    serviceSlug: 'continuous-engineering',
  },
]
