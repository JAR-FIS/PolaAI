import type { AppLanguage } from '../types/playbook';
import { PILLARS, PLAYBOOK_CATEGORIES } from './playbooks';
import { CHEAT_POINT_SHORTCUTS } from './cheatPointShortcuts';
import { PUSTAKA_REPOSITORIES, PUSTAKA_TUTORIALS } from './pustakaPraktis';
import shortcutCurationReport from './aiShortcuts/curationReport.json';
import { getGuidePrompts } from '../utils/promptParser';

export const LIVE_CATALOG_STATS = {
  pillars: PILLARS.filter((p) => p.id !== 'quick-utilities').length,
  subCategories: PLAYBOOK_CATEGORIES.length,
  guides: PLAYBOOK_CATEGORIES.reduce((sum, cat) => sum + cat.guides.length, 0),
  masterPrompts: PLAYBOOK_CATEGORIES.reduce(
    (sum, cat) =>
      sum +
      cat.guides.reduce(
        (gSum, guide) => gSum + getGuidePrompts(guide).length,
        0
      ),
    0
  ),
  visualShortcuts: CHEAT_POINT_SHORTCUTS.length,
  textShortcuts: shortcutCurationReport.totals.approvedPublicCount,
  tutorials: PUSTAKA_TUTORIALS.length,
  repositories: PUSTAKA_REPOSITORIES.length,
};

export type FaqCategoryId =
  | 'all'
  | 'mengenal'
  | 'prompt-ai'
  | 'kompleks-agent'
  | 'keamanan-bantuan';

export type FaqLinkTarget =
  | 'home'
  | 'smart-prompt'
  | 'pustaka'
  | 'cheat-point'
  | 'feedback'
  | 'guide-vibe-coding'
  | 'tts'
  | 'case-converter';

export interface FaqRelatedLink {
  label: Record<AppLanguage, string>;
  target: FaqLinkTarget;
}

export interface FaqCategoryDefinition {
  id: FaqCategoryId;
  label: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
}

export interface FaqAnswerContent {
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface FaqItem {
  id: string;
  number: string;
  category: Exclude<FaqCategoryId, 'all'>;
  question: Record<AppLanguage, string>;
  answer: Record<AppLanguage, FaqAnswerContent>;
  keywords: string[];
  showComplexDiagram?: boolean;
  relatedLinks?: FaqRelatedLink[];
}

export interface ComplexWorkflowStep {
  id: string;
  stepNumber: number;
  actor: 'user' | 'planner' | 'executor';
  title: Record<AppLanguage, string>;
  detail: Record<AppLanguage, string>;
}

export const FAQ_CATEGORIES: FaqCategoryDefinition[] = [
  {
    id: 'all',
    label: { id: 'Semua Topik', en: 'All Topics' },
    description: {
      id: 'Menampilkan seluruh 21 pertanyaan yang paling sering diajukan.',
      en: 'Showing all 21 frequently asked questions.',
    },
  },
  {
    id: 'mengenal',
    label: { id: 'Mengenal PolaAI', en: 'About PolaAI' },
    description: {
      id: 'Dasar-dasar PolaAI, cara kerja website statis, dan panduan mulai untuk pemula.',
      en: 'PolaAI basics, how this static site works, and where beginners should start.',
    },
  },
  {
    id: 'prompt-ai',
    label: { id: 'Menggunakan Prompt dan AI', en: 'Using Prompts & AI' },
    description: {
      id: 'Cara memakai Master Prompt Builder, Kompleks Smart Prompt, dan Pintasan Visual.',
      en: 'How to use the Master Prompt Builder, Complex Smart Prompt, and Visual Shortcuts.',
    },
  },
  {
    id: 'kompleks-agent',
    label: {
      id: 'Pekerjaan Kompleks dan AI Agent',
      en: 'Complex Tasks & AI Agents',
    },
    description: {
      id: 'Alur kerja AI Perencana & Pelaksana, persetujuan pengguna, serta Pustaka Praktis.',
      en: 'Planner & Executor AI workflows, human approval gates, and Practical Library.',
    },
  },
  {
    id: 'keamanan-bantuan',
    label: { id: 'Keamanan dan Bantuan', en: 'Safety & Support' },
    description: {
      id: 'Privasi data lokal, hal yang tidak boleh dibagikan ke AI, dan kanal bantuan.',
      en: 'Local browser privacy, sensitive data rules, utilities, and feedback channels.',
    },
  },
];

export const COMPLEX_WORKFLOW_STEPS: ComplexWorkflowStep[] = [
  {
    id: 'step-explain',
    stepNumber: 1,
    actor: 'user',
    title: {
      id: 'Anda menjelaskan kebutuhan',
      en: 'You explain your goal',
    },
    detail: {
      id: 'Tuliskan tujuan, target pengguna, dan batasan proyek dengan bahasa sederhana.',
      en: 'Describe the goal, audience, and constraints in plain everyday language.',
    },
  },
  {
    id: 'step-plan',
    stepNumber: 2,
    actor: 'planner',
    title: {
      id: 'AI Perencana menyusun rencana',
      en: 'Planner AI drafts a plan',
    },
    detail: {
      id: 'Agent A merapikan struktur, fitur, langkah kerja, dan menanyakan hal yang belum jelas.',
      en: 'Agent A structures steps, clarifies ambiguities, and proposes a clear blueprint.',
    },
  },
  {
    id: 'step-approve',
    stepNumber: 3,
    actor: 'user',
    title: {
      id: 'Anda memeriksa dan menyetujui',
      en: 'You review and approve',
    },
    detail: {
      id: 'Cek apakah rencana sudah sesuai. Jika belum cocok, minta revisi rencana dulu sebelum lanjut.',
      en: 'Verify the plan fits your need. If not approved yet, loop back to planning first.',
    },
  },
  {
    id: 'step-execute',
    stepNumber: 4,
    actor: 'executor',
    title: {
      id: 'AI Pelaksana menjalankan',
      en: 'Executor AI builds the output',
    },
    detail: {
      id: 'Agent B mengerjakan rencana yang sudah disetujui secara bertahap dan terarah.',
      en: 'Agent B executes the approved plan step by step with far less guesswork.',
    },
  },
  {
    id: 'step-inspect',
    stepNumber: 5,
    actor: 'user',
    title: {
      id: 'Anda memeriksa hasil',
      en: 'You inspect the result',
    },
    detail: {
      id: 'Uji hasil nyata (teks, gambar, kode, atau laporan) terhadap kebutuhan awal Anda.',
      en: 'Check the actual output (text, visuals, code, or report) against your requirements.',
    },
  },
  {
    id: 'step-finish',
    stepNumber: 6,
    actor: 'user',
    title: {
      id: 'Revisi atau selesai',
      en: 'Revise or finish',
    },
    detail: {
      id: 'Minta perbaikan kecil pada bagian tertentu jika perlu, atau simpan hasil saat sudah siap.',
      en: 'Request targeted adjustments if needed, or finalize and use the finished result.',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    number: '01',
    category: 'mengenal',
    question: {
      id: 'Apa itu PolaAI?',
      en: 'What is PolaAI?',
    },
    answer: {
      id: {
        paragraphs: [
          'PolaAI adalah buku panduan praktis (AI Workflow Playbook) yang membantu Anda menyelesaikan pekerjaan sehari-hari menggunakan AI secara lebih terarah, langkah demi langkah.',
          `Di dalam PolaAI tersedia ${LIVE_CATALOG_STATS.pillars} pilar pekerjaan, ${LIVE_CATALOG_STATS.subCategories} sub-kategori, ${LIVE_CATALOG_STATS.guides} panduan terstruktur, ${LIVE_CATALOG_STATS.masterPrompts} Master Prompt siap pakai, ${LIVE_CATALOG_STATS.visualShortcuts} Pintasan Visual, ${LIVE_CATALOG_STATS.textShortcuts} Pintasan Teks & Kerja, Kompleks Smart Prompt, dan Pustaka Praktis.`,
        ],
        tip: 'Bayangkan PolaAI seperti buku resep kerja AI: Anda memilih hasil yang ingin dibuat, menyiapkan instruksinya, lalu menjalankannya di aplikasi AI pilihan Anda.',
      },
      en: {
        paragraphs: [
          'PolaAI is a practical AI Workflow Playbook designed to help you finish everyday tasks with AI clearly, step by step.',
          `Inside PolaAI you will find ${LIVE_CATALOG_STATS.pillars} work pillars, ${LIVE_CATALOG_STATS.subCategories} sub-categories, ${LIVE_CATALOG_STATS.guides} structured guides, ${LIVE_CATALOG_STATS.masterPrompts} ready-to-use Master Prompts, ${LIVE_CATALOG_STATS.visualShortcuts} Visual Shortcuts, ${LIVE_CATALOG_STATS.textShortcuts} Text & Work Shortcuts, Complex Smart Prompt, and the Practical Library.`,
        ],
        tip: 'Think of PolaAI as an AI cookbook: pick what you want to create, prepare your instruction, then run it in your preferred AI app.',
      },
    },
    keywords: ['polaai', 'apa itu', 'playbook', 'panduan', 'about', 'overview'],
    relatedLinks: [
      {
        label: { id: 'Jelajahi Beranda Panduan', en: 'Explore Guides Home' },
        target: 'home',
      },
    ],
  },
  {
    id: 'faq-02',
    number: '02',
    category: 'mengenal',
    question: {
      id: 'Apakah PolaAI langsung menjalankan AI atau membuat hasil otomatis di website ini?',
      en: 'Does PolaAI run AI or generate outputs automatically inside this website?',
    },
    answer: {
      id: {
        paragraphs: [
          'Tidak. PolaAI adalah website panduan dan penyusun instruksi yang 100% statis. PolaAI tidak menjalankan model AI di latar belakang dan tidak menghasilkan gambar, kode, atau dokumen secara otomatis di sini.',
          'Peran PolaAI adalah membantu Anda memahami alur kerja, mengisi konteks kebutuhan dengan rapi, lalu menyalin prompt siap pakai untuk ditempel ke aplikasi AI eksternal seperti ChatGPT, Gemini, Claude, atau tool AI lain yang direkomendasikan di panduan.',
        ],
      },
      en: {
        paragraphs: [
          'No. PolaAI is a 100% static guide and instruction-builder website. It does not run AI models in the background or generate images, code, or documents automatically here.',
          'PolaAI helps you understand the workflow, fill in your own context cleanly, and copy a ready-to-paste prompt to run in external AI apps such as ChatGPT, Gemini, Claude, or the tool recommended in each guide.',
        ],
      },
    },
    keywords: [
      'menjalankan ai',
      'otomatis',
      'generate',
      'eksternal',
      'chatgpt',
      'gemini',
      'claude',
      'static',
    ],
  },
  {
    id: 'faq-03',
    number: '03',
    category: 'mengenal',
    question: {
      id: 'Apakah PolaAI gratis?',
      en: 'Is PolaAI free?',
    },
    answer: {
      id: {
        paragraphs: [
          'Ya, PolaAI 100% Gratis. Seluruh panduan, Master Prompt, Pintasan AI (Visual maupun Teks & Kerja), Kompleks Smart Prompt, Pustaka Praktis, dan utilitas di PolaAI dapat langsung digunakan tanpa login, tanpa registrasi akun, dan tanpa biaya langganan.',
          'Catatan: aplikasi AI eksternal yang Anda gunakan di luar PolaAI (seperti paket berbayar ChatGPT, Claude, atau platform otomasi cloud tertentu) tetap mengikuti kebijakan harga dari penyedia masing-masing.',
        ],
      },
      en: {
        paragraphs: [
          'Yes, PolaAI is 100% Free. All guides, Master Prompts, AI Shortcuts (Visual and Text & Work), Complex Smart Prompt, Practical Library tutorials, and utilities can be used immediately without signing up, logging in, or paying a subscription.',
          'Note: external AI tools you choose to run outside PolaAI (such as paid ChatGPT tiers, Claude, or hosted automation platforms) follow their own provider pricing and limits.',
        ],
      },
    },
    keywords: ['gratis', 'free', '100% gratis', 'login', 'akun', 'daftar', 'bayar', 'langganan'],
  },
  {
    id: 'faq-04',
    number: '04',
    category: 'mengenal',
    question: {
      id: 'Saya benar-benar pemula dan belum terbiasa memakai AI. Harus mulai dari mana?',
      en: 'I am a complete beginner with AI. Where should I start?',
    },
    answer: {
      id: {
        paragraphs: [
          'Anda tidak perlu menghafal istilah teknis untuk mulai. Pilih salah satu dari tiga jalur termudah di bawah ini sesuai kebutuhan Anda sekarang:',
        ],
        bullets: [
          'Ketik tujuan sederhana di kotak pencarian atas (misalnya "membuat poster promosi", "edit foto", atau "laporan keuangan").',
          'Buka Pustaka Praktis jika Anda ingin belajar pelan-pelan melalui tutorial bertahap dengan glosarium pemula.',
          'Buka Kompleks Smart Prompt jika Anda sudah punya ide tugas sendiri tetapi bingung cara menyusun kalimat instruksinya.',
        ],
      },
      en: {
        paragraphs: [
          'You do not need to memorize technical jargon to get started. Pick whichever of these three simple paths fits your goal right now:',
        ],
        bullets: [
          'Type a plain goal into the top search bar (for example "promo poster", "edit photo", or "financial report").',
          'Open the Practical Library if you prefer beginner-friendly step-by-step tutorials with a glossary.',
          'Open Complex Smart Prompt if you already know your task but are unsure how to phrase the instruction.',
        ],
      },
    },
    keywords: ['pemula', 'beginner', 'mulai', 'bingung', 'start', 'tutorial'],
    relatedLinks: [
      {
        label: { id: 'Buka Pustaka Praktis', en: 'Open Practical Library' },
        target: 'pustaka',
      },
      {
        label: { id: 'Buka Kompleks Smart Prompt', en: 'Open Complex Smart Prompt' },
        target: 'smart-prompt',
      },
    ],
  },
  {
    id: 'faq-05',
    number: '05',
    category: 'prompt-ai',
    question: {
      id: 'Apa itu Prompt dan Master Prompt?',
      en: 'What is a Prompt and what is a Master Prompt?',
    },
    answer: {
      id: {
        paragraphs: [
          'Prompt adalah kalimat instruksi yang Anda ketikkan ke AI agar AI tahu apa yang harus dikerjakan. Semakin jelas instruksinya, semakin rapi pula hasilnya.',
          'Master Prompt adalah kerangka instruksi teruji di PolaAI yang sudah dilengkapi peran AI, konteks, aturan kualitas, dan format output, serta bagian [VARIABEL] yang tinggal Anda ganti dengan data milik Anda sendiri.',
        ],
      },
      en: {
        paragraphs: [
          'A Prompt is the instruction you type into an AI app so it knows what to do. Clearer instructions consistently lead to better results.',
          'A Master Prompt is a tested instruction framework in PolaAI that already includes the AI role, context, quality guardrails, output format, and [VARIABLE] slots that you simply fill with your own details.',
        ],
      },
    },
    keywords: ['prompt', 'master prompt', 'pengertian', 'definisi', 'variabel'],
  },
  {
    id: 'faq-06',
    number: '06',
    category: 'prompt-ai',
    question: {
      id: 'Bagaimana cara memakai Master Prompt Builder di PolaAI?',
      en: 'How do I use the Master Prompt Builder in PolaAI?',
    },
    answer: {
      id: {
        paragraphs: [
          'Setiap halaman panduan di PolaAI memiliki tab "Master Prompt Builder" yang merakit prompt secara otomatis tanpa perlu menyunting template panjang secara manual.',
        ],
        bullets: [
          'Pilih panduan yang sesuai dengan pekerjaan Anda, lalu buka tab Master Prompt Builder.',
          'Isi kolom-kolom pendek yang tersedia dengan data proyek Anda (atau klik "Gunakan Contoh Prompt" untuk melihat contoh pengisian yang relevan).',
          'Klik "Salin Prompt", lalu tempelkan ke aplikasi AI eksternal pilihan Anda (ChatGPT, Gemini, Claude, dll.).',
        ],
        tip: 'Anda tidak wajib mengisi semua kolom sekaligus, tetapi semakin spesifik konteks Anda, semakin jarang AI menebak-nebak.',
      },
      en: {
        paragraphs: [
          'Every guide page in PolaAI includes a "Master Prompt Builder" tab that assembles your prompt automatically without manually editing long templates.',
        ],
        bullets: [
          'Open the guide matching your task and switch to the Master Prompt Builder tab.',
          'Fill in the short input fields with your own details (or click "Use Example Prompt" to see a realistic context-matched sample).',
          'Click "Copy Prompt", then paste it into your external AI tool (ChatGPT, Gemini, Claude, etc.).',
        ],
        tip: 'You do not have to overthink every field, though specific details help prevent the AI from guessing.',
      },
    },
    keywords: [
      'prompt builder',
      'cara pakai',
      'salin',
      'copy',
      'isi contoh',
      'gunakan contoh prompt',
      'template',
    ],
  },
  {
    id: 'faq-07',
    number: '07',
    category: 'prompt-ai',
    question: {
      id: 'Kapan saya sebaiknya memakai Kompleks Smart Prompt?',
      en: 'When should I use Complex Smart Prompt?',
    },
    answer: {
      id: {
        paragraphs: [
          'Gunakan Kompleks Smart Prompt saat tugas Anda cukup kompleks, tidak ingin AI langsung menebak asumsi sendiri, atau ketika Anda ingin menyusun instruksi dari nol dalam bahasa sederhana.',
          'Kompleks Smart Prompt menyusun input Anda secara deterministik ke dalam 6 komponen: ROLE, TASK, CONTEXT, REASONING, STOP, dan OUTPUT. Komponen STOP meminta AI berhenti dan bertanya dulu jika ada informasi penting yang belum lengkap.',
        ],
      },
      en: {
        paragraphs: [
          'Use Complex Smart Prompt when your task is nuanced, when you want to stop the AI from making silent assumptions, or when building an instruction from scratch in plain language.',
          'Complex Smart Prompt deterministically structures your notes into 6 parts: ROLE, TASK, CONTEXT, REASONING, STOP, and OUTPUT. The STOP gate tells the AI to pause and ask clarifying questions before proceeding if key details are missing.',
        ],
      },
    },
    keywords: [
      'smart prompt',
      'kompleks smart prompt',
      'complex smart prompt',
      'anatomy',
      '6 komponen',
      'role',
      'task',
      'context',
      'reasoning',
      'stop',
      'output',
    ],
    relatedLinks: [
      {
        label: { id: 'Buka Kompleks Smart Prompt', en: 'Open Complex Smart Prompt' },
        target: 'smart-prompt',
      },
    ],
  },
  {
    id: 'faq-08',
    number: '08',
    category: 'prompt-ai',
    question: {
      id: 'Apa itu Pintasan AI, dan apakah kode pintasan langsung berfungsi di semua AI?',
      en: 'What are AI Shortcuts, and do shortcut codes work directly in every AI tool?',
    },
    answer: {
      id: {
        paragraphs: [
          `Pintasan AI adalah perpustakaan perintah ringkas siap salin di PolaAI yang terbagi menjadi ${LIVE_CATALOG_STATS.visualShortcuts} Pintasan Visual (efek foto & kamera seperti /GOLDENHOUR, /BLUEPRINT, /XRAY, /RESTORE) dan ${LIVE_CATALOG_STATS.textShortcuts} Pintasan Teks & Kerja (pola menulis, meringkas, analisis risiko, dan belajar seperti TLDR, ELI5, RISKMAP, /polish).`,
          'Penting diketahui: kode pintasan seperti /GOLDENHOUR atau /polish adalah label katalog & pola instruksi, BUKAN perintah rahasia bawaan yang otomatis aktif di semua aplikasi AI. Jika Anda hanya mengetik kodenya saja tanpa kalimat instruksinya, banyak AI tidak akan mengenalinya.',
        ],
        bullets: [
          'Buka halaman Pintasan AI lalu pilih tab Pintasan Visual atau Pintasan Teks & Kerja.',
          'Klik tombol salin instruksi lengkap pada kartu yang Anda pilih (bukan hanya kodenya saja).',
          'Tempel instruksi tersebut ke ChatGPT, Gemini, Claude, atau AI gambar pilihan Anda lalu tambahkan foto/teks milik Anda.',
        ],
      },
      en: {
        paragraphs: [
          `AI Shortcuts is PolaAI’s curated library of quick copy-ready commands split into ${LIVE_CATALOG_STATS.visualShortcuts} Visual Shortcuts (photo & camera effects such as /GOLDENHOUR, /BLUEPRINT, /XRAY, /RESTORE) and ${LIVE_CATALOG_STATS.textShortcuts} Text & Work Shortcuts (writing, summarizing, risk analysis, and learning patterns such as TLDR, ELI5, RISKMAP, /polish).`,
          'Important: shortcut codes like /GOLDENHOUR or /polish are catalog labels and prompting patterns, NOT universal built-in commands recognized automatically by every AI app. Typing the bare code alone often will not work reliably.',
        ],
        bullets: [
          'Open the AI Shortcuts page and choose either the Visual Shortcuts or Text & Work Shortcuts tab.',
          'Copy the full ready-to-use instruction from the card (not just the bare slash code).',
          'Paste the instruction into ChatGPT, Gemini, Claude, or your image AI along with your photo or text.',
        ],
      },
    },
    keywords: [
      'pintasan ai',
      'ai shortcuts',
      'cheat point',
      'pintasan visual',
      'pintasan teks',
      'goldenhour',
      'blueprint',
      'xray',
      'restore',
      'kode',
      'shortcut',
      'berfungsi di semua ai',
    ],
    relatedLinks: [
      {
        label: {
          id: 'Buka Perpustakaan Pintasan AI',
          en: 'Open AI Shortcuts Library',
        },
        target: 'cheat-point',
      },
    ],
  },
  {
    id: 'faq-09',
    number: '09',
    category: 'prompt-ai',
    question: {
      id: 'Kenapa hasil dari AI kadang tidak sesuai harapan meskipun sudah memakai prompt?',
      en: 'Why does AI output sometimes miss the mark even when I use a good prompt?',
    },
    answer: {
      id: {
        paragraphs: [
          'AI bekerja dengan memprediksi pola berdasarkan informasi yang Anda berikan. Hasil yang kurang pas biasanya terjadi karena konteks masih terlalu umum, ada batasan penting yang belum disebutkan, atau pekerjaan terlalu besar untuk diselesaikan dalam satu kali kirim.',
        ],
        bullets: [
          'Periksa apakah semua tanda [VARIABEL] di prompt sudah diganti dengan detail nyata Anda.',
          'Tambahkan 1–2 contoh gaya atau referensi hasil yang Anda sukai.',
          'Pecah tugas besar menjadi beberapa tahap kecil, lalu beri umpan balik spesifik pada bagian yang perlu diperbaiki (misalnya: "pertahankan strukturnya, tapi ubah bahasanya lebih santai").',
        ],
      },
      en: {
        paragraphs: [
          'AI generates outputs based on the context you give it. Disappointing outputs usually happen when the goal is still too broad, key constraints are missing, or a big task is crammed into a single message.',
        ],
        bullets: [
          'Check that every [VARIABLE] placeholder has been replaced with your actual project details.',
          'Include 1–2 short examples of the tone or format you want.',
          'Break large jobs into smaller steps and ask for targeted revisions (e.g., "keep this layout, but make the tone simpler").',
        ],
      },
    },
    keywords: [
      'hasil jelek',
      'tidak sesuai',
      'gagal',
      'revisi',
      'kualitas',
      'konteks',
      'troubleshooting',
    ],
  },
  {
    id: 'faq-10',
    number: '10',
    category: 'kompleks-agent',
    question: {
      id: 'Apa bedanya pekerjaan sederhana (Single-Agent) dan pekerjaan kompleks (Multi-Role / Multi-Step)?',
      en: 'What is the difference between simple (Single-Agent) tasks and complex (Multi-Role / Multi-Step) tasks?',
    },
    answer: {
      id: {
        paragraphs: [
          'Di PolaAI, setiap panduan diberi label mode alur kerja agar Anda tahu seberapa dalam persiapan yang diperlukan:',
        ],
        bullets: [
          'Single-Agent (1 Peran AI): cocok untuk tugas cepat dan terfokus seperti membuat caption, merapikan rumus Excel, merangkum materi, atau mengedit satu foto.',
          'Multi-Step (Beberapa Tahap): pekerjaan dibagi ke beberapa langkah berurutan agar kualitas tiap tahap terjaga (misalnya riset -> naskah -> visual).',
          'Multi-Role / Multi-Agent (Perencana + Pelaksana): cocok untuk proyek besar seperti membangun aplikasi web (Vibe Coding), otomasi n8n, atau video motion graphics agar perencanaan tidak tercampur dengan eksekusi.',
        ],
      },
      en: {
        paragraphs: [
          'In PolaAI, each guide is labeled by workflow mode so you know how much structure your project needs:',
        ],
        bullets: [
          'Single-Agent (1 AI Role): ideal for quick, focused jobs like writing captions, fixing Excel formulas, summarizing notes, or editing one photo.',
          'Multi-Step (Sequential Stages): splits work into clear stages so quality stays high (e.g., research -> script -> visuals).',
          'Multi-Role / Multi-Agent (Planner + Executor): ideal for bigger projects like building web apps (Vibe Coding), n8n automations, or motion graphics so planning stays separate from execution.',
        ],
      },
    },
    keywords: [
      'single-agent',
      'multi-role',
      'multi-step',
      'multi-agent',
      'kompleks',
      'sederhana',
      'perbedaan',
    ],
  },
  {
    id: 'faq-11',
    number: '11',
    category: 'kompleks-agent',
    question: {
      id: 'Bagaimana cara kerja pola Perencana (Agent A) dan Pelaksana (Agent B) pada pekerjaan kompleks?',
      en: 'How does the Planner (Agent A) and Executor (Agent B) pattern work for complex projects?',
    },
    answer: {
      id: {
        paragraphs: [
          'Pada proyek kompleks, menyuruh AI langsung membuat seluruh hasil dalam satu kali klik sering menimbulkan kesalahan struktur atau fitur yang tidak Anda inginkan. Karena itu PolaAI menganjurkan pemisahan dua peran:',
        ],
        bullets: [
          'AI Perencana (Agent A): membantu Anda menerjemahkan ide menjadi rencana kerja, arsitektur, daftar fitur, dan menanyakan hal yang masih abu-abu.',
          'AI Pelaksana (Agent B): baru mulai menulis kode, menyusun workflow, atau membuat aset setelah Anda membaca dan menyetujui rencana dari Agent A.',
        ],
        tip: 'Anda tidak selalu butuh dua aplikasi AI berbeda—Anda bisa memakai dua chat terpisah (Chat Perencanaan dan Chat Eksekusi) agar konteks tetap bersih.',
      },
      en: {
        paragraphs: [
          'On complex projects, asking AI to build everything in one shot often produces messy structure or unwanted features. PolaAI recommends separating two distinct roles:',
        ],
        bullets: [
          'Planner AI (Agent A): turns your plain goal into a structured blueprint, feature checklist, and clarifying questions.',
          'Executor AI (Agent B): begins coding, configuring automations, or producing assets only after you review and approve Agent A’s plan.',
        ],
        tip: 'You do not always need two different AI apps—simply using two separate chats (a Planning chat and an Execution chat) keeps context clean.',
      },
    },
    keywords: [
      'agent a',
      'agent b',
      'perencana',
      'pelaksana',
      'planner',
      'executor',
      'ai agent',
      'vibe coding',
      'diagram',
    ],
    showComplexDiagram: true,
    relatedLinks: [
      {
        label: {
          id: 'Lihat Panduan Multi-Role Vibe Coding',
          en: 'View Multi-Role Vibe Coding Guide',
        },
        target: 'guide-vibe-coding',
      },
    ],
  },
  {
    id: 'faq-12',
    number: '12',
    category: 'kompleks-agent',
    question: {
      id: 'Kenapa saya tetap harus memeriksa dan menyetujui rencana AI sebelum lanjut ke eksekusi?',
      en: 'Why do I still need to review and approve the AI plan before execution?',
    },
    answer: {
      id: {
        paragraphs: [
          'Karena AI tidak mengenal konteks bisnis, anggaran, atau preferensi pribadi Anda kecuali Anda memvalidasinya. Memperbaiki kesalahan saat masih berupa rencana hanya butuh beberapa detik, sedangkan memperbaiki hasil yang sudah terlanjur dibuat bisa memakan waktu dan kredit AI jauh lebih banyak.',
          'Jika rencana dari AI Perencana belum sesuai, cukup koreksi di tahap perencanaan (loop kembali) hingga benar-benar cocok sebelum diserahkan ke AI Pelaksana.',
        ],
      },
      en: {
        paragraphs: [
          'Because AI does not know your business constraints, budget, or exact preferences until you confirm them. Fixing a misunderstanding at the planning stage takes seconds, while redoing finished code or assets wastes much more time and AI credits.',
          'If the Planner AI’s draft is not quite right, loop back and refine the plan first before handing it to the Executor AI.',
        ],
      },
    },
    keywords: [
      'setuju',
      'approve',
      'periksa',
      'review',
      'validasi',
      'kredit',
      'revisi rencana',
    ],
  },
  {
    id: 'faq-13',
    number: '13',
    category: 'kompleks-agent',
    question: {
      id: 'Apa itu Pustaka Praktis, dan apa bedanya Tutorial, Repository GitHub, dan AI Skill?',
      en: 'What is the Practical Library, and what is the difference between Tutorials, GitHub Repositories, and AI Skills?',
    },
    answer: {
      id: {
        paragraphs: [
          `Pustaka Praktis adalah ruang belajar terkurasi di PolaAI yang berisi ${LIVE_CATALOG_STATS.tutorials} tutorial bertahap untuk pemula, ${LIVE_CATALOG_STATS.repositories} repository GitHub pilihan yang sudah diverifikasi tautannya, serta klasifikasi komponen AI Skills untuk Motion Graphics (Remotion) dan Claude Code / n8n.`,
        ],
        bullets: [
          'Tutorial: panduan praktik langkah demi langkah dari persiapan hingga hasil akhir.',
          'Repository GitHub: gudang kode atau aplikasi open-source dari komunitas/developer yang bisa Anda pelajari atau pasang.',
          'AI Skill / Plugin / Library: modul instruksi atau paket tambahan yang memberi kemampuan khusus pada AI coding/workflow tool tertentu.',
        ],
      },
      en: {
        paragraphs: [
          `The Practical Library is PolaAI’s curated learning hub containing ${LIVE_CATALOG_STATS.tutorials} beginner step-by-step tutorials, ${LIVE_CATALOG_STATS.repositories} link-verified GitHub repositories, and an honest classification of AI Skills for Motion Graphics (Remotion) and Claude Code / n8n.`,
        ],
        bullets: [
          'Tutorials: ordered hands-on guides from setup to final checklist.',
          'GitHub Repositories: open-source tools or codebases you can study or install.',
          'AI Skills / Plugins / Libraries: specialized instruction packs or code packages that extend specific AI coding or automation tools.',
        ],
      },
    },
    keywords: [
      'pustaka praktis',
      'tutorial',
      'github',
      'repository',
      'repo',
      'skill',
      'plugin',
      'remotion',
      'n8n',
    ],
    relatedLinks: [
      {
        label: { id: 'Buka Pustaka Praktis', en: 'Open Practical Library' },
        target: 'pustaka',
      },
    ],
  },
  {
    id: 'faq-14',
    number: '14',
    category: 'kompleks-agent',
    question: {
      id: 'Apakah semua AI tools dan repository di PolaAI gratis?',
      en: 'Are all AI tools and repositories listed in PolaAI free?',
    },
    answer: {
      id: {
        paragraphs: [
          'Tidak semuanya. Banyak repository open-source di Pustaka Praktis yang gratis dipasang sendiri, tetapi beberapa aplikasi AI eksternal (seperti paket Pro ChatGPT, Claude Code, atau layanan cloud tertentu) memerlukan akun berbayar atau memiliki batas pemakaian gratis.',
          'Di Pustaka Praktis, PolaAI menandai status biaya tiap referensi secara transparan ("Gratis / Open-Source", "Perlu Akun Berbayar", atau "Cek Ketentuan Resmi") agar Anda bisa menyesuaikan dengan kebutuhan dan anggaran.',
        ],
      },
      en: {
        paragraphs: [
          'Not all of them. Many open-source repositories in the Practical Library are free to self-host or install, while several external AI apps (such as paid ChatGPT tiers, Claude Code, or cloud platforms) require paid accounts or enforce free-tier limits.',
          'Inside the Practical Library, PolaAI labels each reference honestly ("Free / Open-Source", "Paid Account Needed", or "Check Official Terms") so you can choose what fits your budget.',
        ],
      },
    },
    keywords: [
      'biaya',
      'gratis',
      'berbayar',
      'open-source',
      'kredit',
      'harga',
      'pricing',
    ],
  },
  {
    id: 'faq-15',
    number: '15',
    category: 'keamanan-bantuan',
    question: {
      id: 'Apakah data yang saya ketik di PolaAI disimpan di server?',
      en: 'Is the text I type into PolaAI stored on a server?',
    },
    answer: {
      id: {
        paragraphs: [
          'Tidak untuk semua fitur panduan dan utilitas. PolaAI berjalan 100% di sisi browser (client-side). Pengaturan ringan seperti tema Dark/Light, bahasa tampilan, dan centang progres langkah hanya disimpan secara lokal di browser perangkat Anda (localStorage).',
          'Satu-satunya fitur yang mengirimkan pesan ke luar adalah formulir Kritik & Saran—dan itu pun hanya berjalan ketika Anda secara sadar mencentang persetujuan dan menekan tombol Kirim.',
        ],
      },
      en: {
        paragraphs: [
          'Not for any guides, builders, or utilities. PolaAI runs 100% client-side in your browser. Light preferences such as Dark/Light theme, display language, and step-completion checkboxes are stored locally in your browser only (localStorage).',
          'The only feature that sends data externally is the Feedback & Suggestions form—and only when you explicitly check the consent box and click Submit.',
        ],
      },
    },
    keywords: [
      'privasi',
      'server',
      'simpan',
      'localstorage',
      'data',
      'aman',
      'privacy',
    ],
  },
  {
    id: 'faq-16',
    number: '16',
    category: 'keamanan-bantuan',
    question: {
      id: 'Data apa saja yang sebaiknya TIDAK dimasukkan saat memakai AI atau mengirim formulir?',
      en: 'What kind of data should I NEVER enter into AI apps or web forms?',
    },
    answer: {
      id: {
        paragraphs: [
          'Baik saat menyusun prompt untuk AI eksternal maupun saat mengisi formulir online, biasakan menjaga keamanan data pribadi dan perusahaan Anda:',
        ],
        bullets: [
          'Jangan masukkan password, PIN, kode OTP, atau API key/rahasia akun.',
          'Hindari memasukkan nomor KTP, nomor kartu kredit/rekening sensitif, atau data pribadi pelanggan tanpa anonimisasi.',
          'Gunakan data contoh/samaran (dummy data) terlebih dahulu saat menguji prompt laporan keuangan atau dokumen internal.',
        ],
      },
      en: {
        paragraphs: [
          'Whether drafting prompts for external AI tools or submitting online forms, always protect personal and company information:',
        ],
        bullets: [
          'Never enter passwords, PINs, OTP codes, or secret API keys.',
          'Avoid sharing national ID numbers, sensitive bank/card numbers, or raw customer personal data.',
          'Use anonymized or sample placeholder data first when testing prompts for financial reports or internal documents.',
        ],
      },
    },
    keywords: [
      'keamanan',
      'password',
      'rahasia',
      'otp',
      'api key',
      'ktp',
      'security',
      'sensitive',
    ],
  },
  {
    id: 'faq-17',
    number: '17',
    category: 'keamanan-bantuan',
    question: {
      id: 'Bagaimana cara kerja Text-to-Speech (TTS) dan Case Converter di PolaAI?',
      en: 'How do Text-to-Speech (TTS) and Case Converter work in PolaAI?',
    },
    answer: {
      id: {
        paragraphs: [
          'Kedua utilitas cepat tersebut bekerja 100% lokal di browser Anda tanpa koneksi API berbayar:',
        ],
        bullets: [
          'Text-to-Speech (TTS): menggunakan mesin suara bawaan browser (Web Speech API) untuk membantu Anda mengecek ritme bacaan naskah voiceover atau skrip video.',
          'Case Converter: mengubah gaya huruf (UPPERCASE, lowercase, Title Case, camelCase, snake_case, dll.) dan menghitung karakter/kata secara instan.',
        ],
      },
      en: {
        paragraphs: [
          'Both quick utilities run 100% locally inside your browser with zero paid APIs:',
        ],
        bullets: [
          'Text-to-Speech (TTS): uses your browser’s built-in Web Speech API to preview voiceover scripts or presentation pacing.',
          'Case Converter: instantly transforms letter casing (UPPERCASE, lowercase, Title Case, camelCase, snake_case, etc.) with live word and character counts.',
        ],
      },
    },
    keywords: ['tts', 'text-to-speech', 'suara', 'case converter', 'utilitas'],
    relatedLinks: [
      {
        label: { id: 'Buka Text-to-Speech (TTS)', en: 'Open Text-to-Speech (TTS)' },
        target: 'tts',
      },
      {
        label: { id: 'Buka Case Converter', en: 'Open Case Converter' },
        target: 'case-converter',
      },
    ],
  },
  {
    id: 'faq-18',
    number: '18',
    category: 'keamanan-bantuan',
    question: {
      id: 'Bagaimana jika saya menemukan error, link rusak, atau punya saran fitur untuk PolaAI?',
      en: 'What if I find a bug, broken link, or have a feature suggestion for PolaAI?',
    },
    answer: {
      id: {
        paragraphs: [
          'Anda bisa langsung mengirimkannya melalui halaman Kritik & Saran di PolaAI. Tidak perlu login—cukup pilih jenis masukan (Kritik, Saran, Laporan Masalah, atau Pertanyaan), tulis pesan Anda, dan cantumkan email hanya jika Anda ingin mendapat balasan.',
          'Setiap masukan dari pengguna sangat membantu kami memperbaiki panduan yang masih membingungkan dan menjaga seluruh tautan tetap akurat.',
        ],
      },
      en: {
        paragraphs: [
          'You can send it directly through the Feedback & Suggestions page in PolaAI. No login is needed—pick your feedback type (Critique, Suggestion, Bug Report, or Question), write your message, and add your email only if you would like a reply.',
          'Every piece of feedback helps us clarify confusing guides and keep all references accurate.',
        ],
      },
    },
    keywords: [
      'kritik',
      'saran',
      'bug',
      'error',
      'link rusak',
      'bantuan',
      'hubungi',
      'kontak',
      'feedback',
    ],
    relatedLinks: [
      {
        label: { id: 'Buka Halaman Kritik & Saran', en: 'Open Feedback & Suggestions' },
        target: 'feedback',
      },
    ],
  },
  {
    id: 'faq-19',
    number: '19',
    category: 'prompt-ai',
    question: {
      id: 'Apa bedanya Pintasan AI dan Master Prompt?',
      en: 'What is the difference between AI Shortcuts and Master Prompts?',
    },
    answer: {
      id: {
        paragraphs: [
          'Keduanya sama-sama membantu Anda memberi instruksi yang lebih baik ke AI, tetapi berbeda cakupan dan kedalaman tugasnya:',
        ],
        bullets: [
          'Pintasan AI: instruksi ringkas untuk satu kebutuhan cepat (misalnya meringkas teks dengan TLDR, memperhalus tulisan dengan /polish, atau memberi efek pencahayaan /GOLDENHOUR pada satu foto).',
          'Master Prompt: kerangka kerja lengkap dengan formulir variabel, aturan kualitas, dan alur bertahap untuk pekerjaan lebih utuh (misalnya membuat film pendek sinematik, membangun aplikasi web, menyusun pitch deck, atau merancang laporan keuangan).',
        ],
        tip: 'Pilih Pintasan AI saat butuh modifikasi cepat dalam hitungan detik; pilih Master Prompt saat butuh hasil terstruktur dari awal sampai akhir.',
      },
      en: {
        paragraphs: [
          'Both help you instruct AI more clearly, but they serve different task scopes:',
        ],
        bullets: [
          'AI Shortcuts: compact instructions for fast, single-purpose tasks (such as summarizing with TLDR, polishing copy with /polish, or applying /GOLDENHOUR lighting to a photo).',
          'Master Prompts: full structured blueprints with variable forms, quality guardrails, and staged workflows for larger projects (such as a cinematic short film, web app, pitch deck, or financial template).',
        ],
        tip: 'Use AI Shortcuts for quick adjustments in seconds; use Master Prompts when you want end-to-end structured output.',
      },
    },
    keywords: [
      'beda',
      'perbedaan',
      'pintasan ai',
      'master prompt',
      'difference',
      'ai shortcuts',
      'kapan pakai',
    ],
    relatedLinks: [
      {
        label: { id: 'Buka Pintasan AI', en: 'Open AI Shortcuts' },
        target: 'cheat-point',
      },
      {
        label: { id: 'Jelajahi Playbook Master Prompt', en: 'Explore Master Prompt Playbooks' },
        target: 'home',
      },
    ],
  },
  {
    id: 'faq-20',
    number: '20',
    category: 'prompt-ai',
    question: {
      id: 'Bagaimana menggunakan "Gunakan Contoh Prompt"?',
      en: 'How do I use "Use Example Prompt"?',
    },
    answer: {
      id: {
        paragraphs: [
          'Tombol "Gunakan Contoh Prompt" di Master Prompt Builder mengisi seluruh kolom variabel dengan satu skenario contoh yang selaras dengan topik panduan tersebut, sehingga Anda bisa langsung melihat bagaimana bentuk prompt lengkap sebelum menuliskan data Anda sendiri.',
        ],
        bullets: [
          'Buka tab Master Prompt Builder pada panduan mana saja, lalu klik tombol "Gunakan Contoh Prompt".',
          'Amati cara tiap kolom diisi sesuai konteks panduan — contoh ini langsung menyusun pratinjau Master Prompt secara real-time.',
          'Ganti nilai contoh dengan detail nyata proyek Anda (atau klik "Kosongkan Form" untuk mulai mengetik dari awal), lalu klik "Salin Prompt".',
        ],
        tip: 'Jika Anda sudah mengetik sebagian kolom, PolaAI akan menampilkan konfirmasi sebelum menimpa isian Anda dengan contoh.',
      },
      en: {
        paragraphs: [
          'The "Use Example Prompt" button inside Master Prompt Builder populates every field with a coherent sample scenario tailored to that guide, letting you see how a well-structured prompt looks before typing your own details.',
        ],
        bullets: [
          'Open the Master Prompt Builder tab on any guide and click "Use Example Prompt".',
          'Review how each field matches the guide context while the live Master Prompt preview updates immediately.',
          'Replace the sample entries with your real project details (or click "Clear Form" to start blank), then click "Copy Prompt".',
        ],
        tip: 'If you have already typed custom inputs, PolaAI asks for confirmation before replacing them with the sample.',
      },
    },
    keywords: [
      'gunakan contoh prompt',
      'use example prompt',
      'isi contoh',
      'contoh form',
      'prompt builder',
      'reset',
    ],
  },
  {
    id: 'faq-21',
    number: '21',
    category: 'kompleks-agent',
    question: {
      id: 'Bagaimana menggunakan AI Perencana dan tool Pelaksana untuk otomasi n8n?',
      en: 'How do I use an AI Planner and Executor tool for n8n automation?',
    },
    answer: {
      id: {
        paragraphs: [
          'Otomasi n8n tidak dijalankan di dalam jendela chat AI. Anda menggunakan AI Perencana untuk merancang alur kerjanya terlebih dahulu, lalu mengeksekusinya di platform n8n yang sesungguhnya.',
        ],
        bullets: [
          '1. AI Perencana (ChatGPT / Claude / Gemini): tempel Master Prompt atau hasil Kompleks Smart Prompt untuk menyusun arsitektur node, daftar trigger, rencana integrasi, atau draf workflow JSON.',
          '2. Review & Persetujuan Anda: periksa alur data, penanganan error, dan node yang dipakai sebelum eksekusi.',
          '3. Eksekusi di n8n (https://n8n.io/ — BUKAN chatbot): buka n8n Cloud atau n8n self-hosted, lalu susun node secara manual atau impor draf JSON sambil memeriksa kecocokan versi node di instance n8n Anda.',
          '4. Uji Coba & Keamanan Kredensial: JANGAN pernah menempel API key, token, atau password asli ke chat AI. Masukkan kredensial asli hanya di panel Credentials milik n8n, lalu uji dengan data dummy lebih dulu.',
        ],
        tip: 'Butuh panduan langkah demi langkah instalasi & penggunaan n8n? Buka tutorial Otomasi Workflow n8n di Pustaka Praktis.',
      },
      en: {
        paragraphs: [
          'n8n automations do not run inside an AI chat window. You use an AI Planner to design the workflow blueprint first, then build and run it inside the actual n8n platform.',
        ],
        bullets: [
          '1. AI Planner (ChatGPT / Claude / Gemini): paste your Master Prompt or Complex Smart Prompt to draft the node architecture, trigger plan, or initial workflow JSON.',
          '2. Your Review & Approval: verify data flow, edge cases, and error handling before implementing anything.',
          '3. Execute in n8n (https://n8n.io/ — NOT a chatbot): open n8n Cloud or self-hosted n8n, build the nodes or import the draft JSON, and verify node-version compatibility with your instance.',
          '4. Testing & Credential Safety: NEVER paste real API keys, tokens, or passwords into an AI chat. Configure real credentials strictly inside n8n’s Credentials panel and test with dummy data first.',
        ],
        tip: 'Want a step-by-step n8n setup guide? Open the n8n Workflow Automation tutorial inside the Practical Library.',
      },
    },
    keywords: [
      'n8n',
      'otomasi',
      'automation',
      'ai perencana',
      'pelaksana',
      'workflow json',
      'kredensial',
      'api key',
      'planner',
      'executor',
    ],
    relatedLinks: [
      {
        label: { id: 'Buka Kompleks Smart Prompt', en: 'Open Complex Smart Prompt' },
        target: 'smart-prompt',
      },
      {
        label: { id: 'Buka Tutorial n8n di Pustaka Praktis', en: 'Open n8n Tutorial in Practical Library' },
        target: 'pustaka',
      },
    ],
  },
];

export function filterFaqItems(
  items: FaqItem[],
  category: FaqCategoryId,
  rawQuery: string
): FaqItem[] {
  const query = rawQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystackParts = [
      item.number,
      item.id,
      item.question.id,
      item.question.en,
      ...item.answer.id.paragraphs,
      ...(item.answer.id.bullets ?? []),
      item.answer.id.tip ?? '',
      ...item.answer.en.paragraphs,
      ...(item.answer.en.bullets ?? []),
      item.answer.en.tip ?? '',
      ...item.keywords,
    ];

    const haystack = haystackParts.join(' ').toLowerCase();
    return haystack.includes(query);
  });
}
