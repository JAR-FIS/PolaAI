import type {
  BilingualText,
  CategoryId,
  PustakaSectionId,
} from '../types/playbook';

export interface BeginnerLearningActionLink {
  label: BilingualText;
  kind: 'guide' | 'smart-prompt' | 'catalog' | 'faq' | 'tutorial' | 'section';
  subCategoryId?: CategoryId;
  guideId?: string;
  tutorialId?: string;
  section?: PustakaSectionId;
}

export interface BeginnerLearningModule {
  id: string;
  order: '01' | '02' | '03' | '04' | '05';
  title: BilingualText;
  shortSummary: BilingualText;
  explanation: BilingualText;
  keyPoints: BilingualText[];
  example: {
    label: BilingualText;
    kind: 'illustrative' | 'real';
    text: BilingualText;
  };
  practiceDirection: BilingualText;
  relatedActions: BeginnerLearningActionLink[];
  keywords: string[];
}

export interface BeginnerGlossaryEntry {
  id: string;
  term: BilingualText;
  industryTerm: string;
  plainMeaning: BilingualText;
  shortExample: BilingualText;
  whenYouMeetIt: BilingualText;
  keywords: string[];
}

/**
 * 5 Beginner-First Learning Path modules ("Belajar AI dari nol").
 * Grounded in existing PolaAI FAQ, workflow patterns, Collaboration Protocol,
 * and Pustaka Praktis — readable directly with zero forced sequence, quizzes, or tracking.
 */
export const BEGINNER_LEARNING_MODULES: BeginnerLearningModule[] = [
  {
    id: 'belajar-01-mengenal-ai',
    order: '01',
    title: {
      id: 'Mengenal AI',
      en: 'Understanding AI',
    },
    shortSummary: {
      id: 'Pahami apa yang bisa dibantu AI dalam pekerjaan sehari-hari, batasannya, dan mengapa hasilnya tetap perlu diperiksa.',
      en: 'Understand how AI helps with daily work, its limits, and why its output still needs your review.',
    },
    explanation: {
      id: 'AI (Kecerdasan Buatan) seperti ChatGPT, Gemini, atau Claude adalah alat bantu digital yang dapat membaca instruksi teks, merangkum informasi, menyusun draf tulisan, memberi ide, hingga membantu merancang langkah kerja. AI bukan manusia dan bukan mesin pencari fakta mutlak — ia menyusun jawaban berdasarkan pola bahasa, sehingga tetap bisa membuat kesalahan atau mengarang informasi (sering disebut halusinasi).',
      en: 'AI tools such as ChatGPT, Gemini, or Claude are digital assistants that read text instructions, summarize notes, draft writing, brainstorm ideas, and help structure workflows. AI is not human and not an infallible fact database — it generates responses from language patterns, so it can still make mistakes or invent information (often called hallucinations).',
    },
    keyPoints: [
      {
        id: 'Fungsi utama: mempercepat draf awal, meringkas catatan, membandingkan opsi, dan menyusun kerangka kerja.',
        en: 'Core use: speeding up first drafts, summarizing notes, comparing options, and structuring work outlines.',
      },
      {
        id: 'Cara memakai ChatGPT, Gemini, atau Claude: buka aplikasinya, ketik atau tempel instruksi yang jelas di kolom chat, lalu baca hasilnya sebagai draf awal.',
        en: 'How to use ChatGPT, Gemini, or Claude: open the app, type or paste a clear instruction in the chat box, and treat the reply as a first draft.',
      },
      {
        id: 'Keterbatasan nyata: AI tidak mengenal situasi bisnismu kecuali kamu jelaskan, dan bisa keliru soal harga terbaru, aturan hukum, atau hitungan rumit.',
        en: 'Real limitations: AI does not know your business unless you explain it, and can get current prices, legal rules, or complex math wrong.',
      },
      {
        id: 'Peran PolaAI: PolaAI bukan aplikasi AI atau chatbot — PolaAI membantu kamu menyiapkan instruksi siap pakai untuk ditempel ke aplikasi AI pilihanmu.',
        en: 'PolaAI’s role: PolaAI is not an AI generator or chatbot — it helps you prepare ready-to-use instructions to paste into your chosen AI app.',
      },
    ],
    example: {
      label: {
        id: 'Contoh ilustratif penggunaan sehari-hari',
        en: 'Illustrative everyday example',
      },
      kind: 'illustrative',
      text: {
        id: 'Kamu punya catatan rapat acak sepanjang 1 halaman di HP. Alih-alih merapikan manual dari awal, kamu menempel catatan itu ke ChatGPT atau Gemini dan meminta AI merangkumnya menjadi daftar keputusan dan tugas per orang — lalu kamu mengecek ulang apakah semua nama dan tanggal sudah sesuai catatan asli.',
        en: 'You have a messy 1-page meeting note on your phone. Instead of reorganizing it manually from scratch, you paste it into ChatGPT or Gemini and ask it to turn the note into decisions and action items — then you verify every name and date against your original note.',
      },
    },
    practiceDirection: {
      id: 'Coba buka satu panduan sederhana di PolaAI (misalnya merapikan catatan atau menulis caption), baca instruksinya, lalu tempel ke ChatGPT, Gemini, atau Claude untuk melihat bagaimana AI merespons.',
      en: 'Try opening one simple guide in PolaAI (such as organizing notes or writing a caption), read the instruction, and paste it into ChatGPT, Gemini, or Claude to see how the AI responds.',
    },
    relatedActions: [
      {
        label: {
          id: 'Coba panduan: Merapikan Catatan & Kegiatan',
          en: 'Try guide: Organize Notes & Daily Tasks',
        },
        kind: 'guide',
        subCategoryId: 'produktivitas-operasional',
        guideId: 'produktivitas-dan-kegiatan',
      },
      {
        label: {
          id: 'Baca FAQ PolaAI',
          en: 'Read PolaAI FAQ',
        },
        kind: 'faq',
      },
    ],
    keywords: [
      'apa itu ai',
      'mengenal ai',
      'kecerdasan buatan',
      'cara menggunakan chatgpt',
      'chatgpt',
      'gemini',
      'claude',
      'halusinasi',
      'keterbatasan ai',
      'pemula',
      'dasar ai',
      'what is ai',
      'how to use chatgpt',
    ],
  },
  {
    id: 'belajar-02-mengenal-prompt',
    order: '02',
    title: {
      id: 'Mengenal Prompt',
      en: 'Understanding Prompts',
    },
    shortSummary: {
      id: 'Kenali perbedaan antara prompt biasa dan Master Prompt agar kamu tahu mengapa instruksi yang rapi memberi hasil jauh lebih relevan.',
      en: 'Learn the difference between a casual prompt and a Master Prompt so you see why structured instructions yield much better results.',
    },
    explanation: {
      id: 'Prompt adalah perintah atau instruksi tertulis yang kamu kirim ke aplikasi AI. Prompt singkat seperti "buatkan caption kopi" biasanya menghasilkan jawaban yang terlalu umum. Master Prompt adalah template instruksi yang sudah disusun terstruktur — memuat peran AI, tujuan, konteks bisnismu, aturan kualitas, dan format hasil — sehingga kamu cukup mengisi beberapa kolom detail lalu menyalinnya.',
      en: 'A prompt is the written instruction you send to an AI app. A vague prompt like "write a coffee caption" usually produces generic text. A Master Prompt is a structured instruction template — containing the AI role, goal, your real context, quality rules, and desired output format — so you only need to fill in a few fields and copy it.',
    },
    keyPoints: [
      {
        id: 'Prompt biasa: kalimat singkat yang kamu ketik langsung; cepat dipakai untuk hal sederhana, tapi mudah membuat AI menebak-nebak.',
        en: 'Everyday prompt: a short message you type directly; quick for simple asks, but leaves AI guessing.',
      },
      {
        id: 'Master Prompt di PolaAI: instruksi siap pakai dengan bagian [...] yang kamu isi sesuai data nyatamu (nama produk, audiens, tujuan).',
        en: 'Master Prompt in PolaAI: a ready-to-use template with [...] fields that you fill with your real details (product, audience, goal).',
      },
      {
        id: 'Kamu tidak perlu menghafal rumus prompt yang rumit — pilih panduan di Katalog Master Prompt atau susun sendiri lewat Alat Bantu.',
        en: 'You do not need to memorize complex prompt formulas — pick a guide in the Master Prompt catalog or build one in Tools.',
      },
    ],
    example: {
      label: {
        id: 'Contoh ilustratif: prompt samar vs instruksi terstruktur',
        en: 'Illustrative example: vague prompt vs structured instruction',
      },
      kind: 'illustrative',
      text: {
        id: 'Prompt terlalu samar: "Buatkan caption jualan kopi." → Hasilnya generik dan bisa untuk toko mana saja.\n\nInstruksi lebih jelas: "Bantu saya menulis 3 pilihan caption Instagram untuk kopi susu gula aren botolan 250 ml harga Rp22.000, target pekerja kantoran di Bandung, gaya santai dan tidak berlebihan, akhiri dengan ajakan pesan lewat WhatsApp."',
        en: 'Too vague: "Write a caption to sell coffee." → Generic copy that fits any shop.\n\nClearer instruction: "Write 3 Instagram caption options for a 250 ml bottled palm-sugar iced latte priced at Rp22,000 for office workers in Bandung, using a warm, non-hype tone, ending with a WhatsApp order call-to-action."',
      },
    },
    practiceDirection: {
      id: 'Buka panduan Copywriting, isi 3–4 kolom kebutuhanmu, lalu bandingkan hasil pratinjau Master Prompt dengan kalimat singkat yang biasanya kamu ketik ke AI.',
      en: 'Open the Copywriting guide, fill 3–4 need fields, and compare the Master Prompt preview with the short sentence you would normally type into AI.',
    },
    relatedActions: [
      {
        label: {
          id: 'Buka contoh Master Prompt: Copywriting & Caption',
          en: 'Open sample Master Prompt: Copywriting & Captions',
        },
        kind: 'guide',
        subCategoryId: 'copywriting-komunikasi',
        guideId: 'copywriting-marketing',
      },
      {
        label: {
          id: 'Jelajahi Katalog Master Prompt',
          en: 'Browse Master Prompt Catalog',
        },
        kind: 'catalog',
      },
    ],
    keywords: [
      'apa itu prompt',
      'mengenal prompt',
      'master prompt',
      'perintah ai',
      'instruksi ai',
      'contoh prompt',
      'what is a prompt',
      'prompt',
    ],
  },
  {
    id: 'belajar-03-membuat-instruksi-jelas',
    order: '03',
    title: {
      id: 'Membuat Instruksi yang Jelas',
      en: 'Writing Clear Instructions',
    },
    shortSummary: {
      id: 'Susun instruksi yang mudah dipahami AI dengan melengkapi lima hal inti: tujuan, konteks, kebutuhan, batasan, dan bentuk hasil.',
      en: 'Write clear instructions by covering five essentials: goal, context, specific needs, boundaries, and desired output format.',
    },
    explanation: {
      id: 'AI bekerja jauh lebih akurat ketika instruksimu menjawab lima hal sederhana: apa yang ingin dikerjakan (tujuan), untuk siapa dan dalam situasi apa (konteks), detail nyata yang harus dipakai (kebutuhan), hal yang tidak boleh dilakukan atau dikarang (batasan), serta dalam bentuk apa jawabannya disajikan (bentuk hasil).',
      en: 'AI works far more accurately when your instruction answers five simple things: what needs to be done (goal), for whom and in what situation (context), real details to include (needs), what to avoid or never invent (boundaries), and how the response should be formatted (output).',
    },
    keyPoints: [
      {
        id: 'Tujuan: jelaskan tugas utamanya secara spesifik (misalnya "buat 5 ide konten edukasi" bukan sekadar "bantu pemasaran").',
        en: 'Goal: state the exact task (e.g. "draft 5 educational post ideas" rather than "help with marketing").',
      },
      {
        id: 'Konteks & kebutuhan nyata: sertakan jenis usaha, target pembaca, gaya bahasa, dan data asli yang sudah kamu punya.',
        en: 'Context & real needs: include your business type, target audience, tone, and real facts you already have.',
      },
      {
        id: 'Batasan pekerjaan: larang AI mengarang harga, angka, testimoni, atau memakai bahasa yang terlalu berlebihan.',
        en: 'Boundaries: tell AI not to fabricate prices, metrics, testimonials, or overly pushy hype language.',
      },
      {
        id: 'Bentuk hasil: minta format yang langsung berguna — misalnya tabel perbandingan, daftar poin, draf email, atau langkah bertahap.',
        en: 'Output format: ask for a directly usable structure — such as a comparison table, bullet list, email draft, or step-by-step plan.',
      },
    ],
    example: {
      label: {
        id: 'Contoh nyata di PolaAI: Buat Instruksi AI Sendiri',
        en: 'Real example in PolaAI: Build Your Own AI Instruction',
      },
      kind: 'real',
      text: {
        id: 'Di fitur "Buat Instruksi AI Sendiri" pada menu Alat Bantu, kamu cukup menuliskan tugas utama dan memilih bidang pekerjaan. PolaAI otomatis menatanya ke dalam 6 bagian terstruktur (Apa tugasnya, Peran AI, Latar belakang, Cara kerja, Batasan pekerjaan, dan Bentuk hasil) langsung di browser.',
        en: 'In "Build Your Own AI Instruction" under Tools, you simply describe your main task and pick a work area. PolaAI automatically organizes it into 6 structured sections (Task, AI Role, Background, Approach, Boundaries, and Output Format) locally in your browser.',
      },
    },
    practiceDirection: {
      id: 'Buka "Buat Instruksi AI Sendiri" di menu Alat Bantu, klik tombol "Isi Contoh", lalu ubah satu baris tugasnya sesuai pekerjaanmu minggu ini.',
      en: 'Open "Build Your Own AI Instruction" in Tools, click "Fill Example", and edit the task line to match one piece of work you need this week.',
    },
    relatedActions: [
      {
        label: {
          id: 'Coba Buat Instruksi AI Sendiri',
          en: 'Try Build Your Own AI Instruction',
        },
        kind: 'smart-prompt',
      },
    ],
    keywords: [
      'membuat instruksi yang jelas',
      'cara menulis prompt',
      'tujuan',
      'konteks',
      'batasan',
      'bentuk hasil',
      'struktur prompt',
      'clear instructions',
      'writing prompts',
    ],
  },
  {
    id: 'belajar-04-bekerja-sama-dengan-ai',
    order: '04',
    title: {
      id: 'Bekerja Sama dengan AI',
      en: 'Collaborating with AI',
    },
    shortSummary: {
      id: 'Gunakan AI sebagai partner diskusi: jawab klarifikasi, pertimbangkan saran alternatif, dan beri persetujuan sebelum AI mengeksekusi.',
      en: 'Work with AI as a thinking partner: answer clarifying questions, weigh alternative suggestions, and approve plans before execution.',
    },
    explanation: {
      id: 'Hasil terbaik jarang muncul dari satu kali kirim chat. Alih-alih memperlakukan AI seperti tombol sekali klik, anggap AI sebagai asisten diskusi: biarkan ia menanyakan informasi yang kurang, dengarkan jika ia melihat celah atau opsi yang lebih baik, lalu berikan persetujuanmu sebelum lanjut ke tahap berikutnya.',
      en: 'The best results rarely come from a single prompt. Instead of treating AI like a one-click button, treat it like a thoughtful collaborator: let it ask when important details are missing, listen when it flags risks or better options, and give your explicit approval before moving to the next stage.',
    },
    keyPoints: [
      {
        id: 'Pedoman Kolaborasi dengan AI (Collaboration Protocol): setiap Master Prompt PolaAI otomatis menyertakan aturan agar AI mengklarifikasi hal ambigu, bersikap kritis dan objektif, melakukan riset bila relevan, serta meminta persetujuanmu untuk perubahan besar.',
        en: 'AI Collaboration Protocol: every PolaAI Master Prompt automatically instructs AI to clarify missing details, offer objective suggestions, research when relevant, and ask for your approval on major changes.',
      },
      {
        id: 'Menjawab klarifikasi: jika AI mengajukan 2–4 pertanyaan singkat di awal, jawab seperlunya di chat yang sama agar hasilnya jauh lebih tepat sasaran.',
        en: 'Answering clarifications: if AI asks 2–4 brief questions upfront, reply in the same chat so the final draft fits your real needs.',
      },
      {
        id: 'Memegang kendali keputusan: kamu bebas menolak saran AI, memilih alternatif lain, atau meminta AI tetap mengikuti batasan awalmu.',
        en: 'Keeping control: you are always free to decline AI suggestions, pick a different direction, or keep your original constraints.',
      },
      {
        id: 'Merencanakan dulu sebelum mengerjakan: untuk pekerjaan besar (video, website, desain UI), sepakati rencana/storyboard di AI untuk merencanakan sebelum lanjut ke AI untuk mengerjakan.',
        en: 'Plan before executing: for larger work (videos, websites, UI design), approve the plan or storyboard in an AI for planning before moving to an AI for execution.',
      },
    ],
    example: {
      label: {
        id: 'Contoh ilustratif percakapan kolaboratif',
        en: 'Illustrative collaborative dialogue',
      },
      kind: 'illustrative',
      text: {
        id: 'Setelah kamu menempel Master Prompt dari PolaAI, AI membalas: "Sebelum saya susun drafnya, apakah target pembelimu ibu rumah tangga atau pemilik kafe? Saya juga menyarankan kita tambahkan perbandingan porsi agar harga lebih masuk akal."\n\nKamu menjawab singkat: "Targetnya pemilik kafe kecil. Setuju tambahkan perbandingan porsi, tapi jangan cantumkan diskon dulu." → AI langsung menghasilkan draf yang tepat.',
        en: 'After you paste a PolaAI Master Prompt, the AI replies: "Before drafting, are your buyers home consumers or café owners? I also suggest adding a portion comparison to make the price clearer."\n\nYou reply briefly: "Small café owners. Yes to the portion comparison, but skip discounts for now." → The AI produces a much sharper draft.',
      },
    },
    practiceDirection: {
      id: 'Saat menyalin Master Prompt di PolaAI, gulir ke bagian bawah pratinjau untuk melihat blok "PEDOMAN KOLABORASI DENGAN AI" — itulah bagian yang membuat AI mau berdiskusi dan bertanya dulu.',
      en: 'When copying a Master Prompt in PolaAI, scroll to the bottom of the preview to see the "AI COLLABORATION PROTOCOL" block — that is what instructs AI to clarify and collaborate.',
    },
    relatedActions: [
      {
        label: {
          id: 'Lihat contoh panduan 2 tahap: Video Motion Graphic',
          en: 'See 2-stage guide example: Motion Graphic Video',
        },
        kind: 'guide',
        subCategoryId: 'video-motion-graphic',
        guideId: 'reels-promosi-produk',
      },
      {
        label: {
          id: 'Lihat panduan Vibe Coding Bertahap',
          en: 'See Staged Vibe Coding Guide',
        },
        kind: 'guide',
        subCategoryId: 'vibe-coding-fullstack',
        guideId: 'arsitektur-multi-role-vibe-coding',
      },
    ],
    keywords: [
      'bekerja sama dengan ai',
      'kolaborasi ai',
      'collaboration protocol',
      'pedoman kolaborasi',
      'klarifikasi',
      'diskusi dengan ai',
      'persetujuan',
      'rekomendasi ai',
      'collaborating with ai',
    ],
  },
  {
    id: 'belajar-05-memeriksa-dan-memperbaiki-hasil',
    order: '05',
    title: {
      id: 'Memeriksa dan Memperbaiki Hasil',
      en: 'Reviewing & Improving Results',
    },
    shortSummary: {
      id: 'Pelajari cara memeriksa fakta, angka, keamanan data, dan meminta revisi yang terarah sebelum hasil AI dipakai.',
      en: 'Learn how to verify facts, numbers, data safety, and ask for focused revisions before using any AI output.',
    },
    explanation: {
      id: 'Hasil dari AI selalu perlu diperiksa secara manual oleh kamu sebelum dikirim ke pelanggan, dipublikasikan, atau dijadikan keputusan. Pemeriksaan tidak harus rumit: cek fakta dan angka, pastikan tidak ada data sensitif yang bocor, lalu berikan catatan revisi yang spesifik pada bagian yang kurang tepat.',
      en: 'AI output should always be reviewed manually before you share it with customers, publish it, or rely on it for decisions. Reviewing does not have to be complicated: verify facts and numbers, ensure no sensitive data is exposed, and give specific revision notes on parts that need improvement.',
    },
    keyPoints: [
      {
        id: 'Cek fakta & angka: verifikasi harga, tanggal, nama produk, rumus spreadsheet, serta sumber rujukan asli (jangan langsung percaya angka yang terlihat meyakinkan).',
        en: 'Verify facts & numbers: check prices, dates, product names, spreadsheet formulas, and original cited sources (do not trust numbers just because they sound confident).',
      },
      {
        id: 'Jaga keamanan informasi: jangan pernah menempel kata sandi, API key, nomor KTP/rekening, atau data pribadi pelanggan/karyawan ke chat AI publik.',
        en: 'Protect sensitive data: never paste passwords, API keys, ID/bank numbers, or personal customer/employee data into public AI chats.',
      },
      {
        id: 'Cara meminta revisi yang efektif: tunjuk bagian spesifiknya, jelaskan apa yang kurang pas, dan sebutkan perubahan yang kamu inginkan dalam 1–2 kalimat.',
        en: 'How to ask for effective revisions: point to the exact part, explain what feels off, and state the change you want in 1–2 sentences.',
      },
      {
        id: 'Gunakan Tahap "Periksa Hasil" di setiap panduan PolaAI: banyak panduan juga menyediakan instruksi khusus revisi/audit untuk membantu kamu mengevaluasi hasil awal.',
        en: 'Use the "Review Output" stage in every PolaAI guide: many guides also include dedicated revision/audit prompts to help evaluate your first draft.',
      },
    ],
    example: {
      label: {
        id: 'Contoh ilustratif kalimat revisi yang jelas',
        en: 'Illustrative example of clear revision feedback',
      },
      kind: 'illustrative',
      text: {
        id: 'Revisi kurang jelas: "Kurang bagus, ulangi lagi."\n\nRevisi lebih jelas: "Paragraf pembuka sudah pas, tapi bagian harga terlalu panjang dan bahasanya masih terlalu kaku. Persingkat bagian harga menjadi 3 poin sederhana dengan bahasa lebih ramah, dan pertahankan daftar keunggulannya."',
        en: 'Unclear revision: "Not good, redo it."\n\nClear revision: "The opening paragraph works well, but the pricing section is too long and sounds stiff. Shorten pricing into 3 plain bullets in a warmer tone, and keep the benefits list as-is."',
      },
    },
    practiceDirection: {
      id: 'Buka tab "Periksa Hasil" pada panduan yang sedang kamu pakai, cek 3 poin penting yang relevan, lalu coba tulis 1 catatan revisi spesifik ke AI sebelum memakai hasilnya.',
      en: 'Open the "Review Output" tab on any guide you are using, check the top 3 review notes, and practice writing 1 specific revision note to AI before finalizing.',
    },
    relatedActions: [
      {
        label: {
          id: 'Contoh panduan dengan instruksi revisi: Riset Kompetitor',
          en: 'Guide example with review focus: Competitor Research',
        },
        kind: 'guide',
        subCategoryId: 'strategi-bisnis-riset',
        guideId: 'riset-kompetitor-dan-audiens',
      },
      {
        label: {
          id: 'Contoh panduan dengan audit data: Laporan Keuangan',
          en: 'Guide example with data checks: Financial Report',
        },
        kind: 'guide',
        subCategoryId: 'keuangan-akuntansi',
        guideId: 'laporan-laba-rugi-analisis-kas',
      },
    ],
    keywords: [
      'cara memeriksa hasil ai',
      'memeriksa hasil',
      'periksa hasil ai',
      'revisi',
      'cek fakta',
      'keamanan data',
      'privasi',
      'memperbaiki hasil ai',
      'how to check ai results',
      'review ai output',
      'fact check',
    ],
  },
];

/**
 * 10 Everyday Beginner AI Glossary terms ("Kamus Istilah AI").
 * Plain Indonesian explanations while preserving original industry terminology.
 * Technical terms (Agent Skill, Plugin/MCP, Library, Repository, API) remain
 * cleanly separated under advanced/technical learning sections.
 */
export const BEGINNER_GLOSSARY_TERMS: BeginnerGlossaryEntry[] = [
  {
    id: 'glosarium-ai',
    term: { id: 'AI (Kecerdasan Buatan)', en: 'AI (Artificial Intelligence)' },
    industryTerm: 'AI',
    plainMeaning: {
      id: 'Program komputer yang bisa memahami instruksi bahasa sehari-hari untuk membantu menulis, meringkas, merancang, atau mengolah gambar dan kode.',
      en: 'Software that understands everyday language instructions to help draft, summarize, plan, or create text, visuals, and code.',
    },
    shortExample: {
      id: 'Contoh: ChatGPT, Google Gemini, dan Claude.',
      en: 'Examples: ChatGPT, Google Gemini, and Claude.',
    },
    whenYouMeetIt: {
      id: 'Saat memilih aplikasi eksternal untuk menjalankan instruksi yang sudah disiapkan di PolaAI.',
      en: 'When choosing an external app to run an instruction prepared in PolaAI.',
    },
    keywords: ['ai', 'apa itu ai', 'kecerdasan buatan', 'artificial intelligence'],
  },
  {
    id: 'glosarium-chatbot',
    term: { id: 'Chatbot', en: 'Chatbot' },
    industryTerm: 'Chatbot',
    plainMeaning: {
      id: 'Tampilan percakapan dua arah (kolom chat) tempat kamu mengetik atau menempel instruksi dan membaca balasan dari AI.',
      en: 'A two-way chat interface where you type or paste instructions and read replies from AI.',
    },
    shortExample: {
      id: 'Contoh: halaman chat di chatgpt.com, gemini.google.com, atau claude.ai.',
      en: 'Examples: the chat screen on chatgpt.com, gemini.google.com, or claude.ai.',
    },
    whenYouMeetIt: {
      id: 'Saat kamu menempelkan instruksi dari PolaAI ke kolom chat aplikasi AI eksternal.',
      en: 'When pasting an instruction from PolaAI into an external AI chat box.',
    },
    keywords: ['chatbot', 'chat ai', 'chatgpt', 'gemini', 'claude'],
  },
  {
    id: 'glosarium-prompt',
    term: { id: 'Prompt', en: 'Prompt' },
    industryTerm: 'Prompt',
    plainMeaning: {
      id: 'Perintah atau instruksi tertulis yang kamu berikan kepada AI agar AI tahu apa yang harus dikerjakan.',
      en: 'The written instruction or request you give to an AI so it knows what to do.',
    },
    shortExample: {
      id: 'Contoh: "Ringkas catatan rapat berikut menjadi 5 poin tindakan utama."',
      en: 'Example: "Summarize these meeting notes into 5 key action items."',
    },
    whenYouMeetIt: {
      id: 'Setiap kali kamu mengetik pertanyaan atau menempel instruksi ke aplikasi AI.',
      en: 'Every time you type a request or paste an instruction into an AI app.',
    },
    keywords: ['prompt', 'apa itu prompt', 'instruksi', 'perintah ai'],
  },
  {
    id: 'glosarium-master-prompt',
    term: { id: 'Master Prompt', en: 'Master Prompt' },
    industryTerm: 'Master Prompt',
    plainMeaning: {
      id: 'Template instruksi lengkap dan terstruktur di PolaAI yang sudah dilengkapi peran AI, tujuan, batasan, format hasil, dan pedoman kolaborasi.',
      en: 'A complete, structured instruction template in PolaAI that already includes AI role, goal, boundaries, output format, and collaboration rules.',
    },
    shortExample: {
      id: 'Contoh: template di setiap panduan PolaAI yang tinggal kamu isi kolom [...] lalu salin.',
      en: 'Example: the ready-to-fill [...] templates inside every PolaAI guide.',
    },
    whenYouMeetIt: {
      id: 'Di seluruh 56 panduan pada menu Master Prompt PolaAI.',
      en: 'Across all 56 guides under PolaAI’s Master Prompt menu.',
    },
    keywords: ['master prompt', 'template prompt', 'polaai'],
  },
  {
    id: 'glosarium-konteks',
    term: { id: 'Konteks', en: 'Context' },
    industryTerm: 'Context',
    plainMeaning: {
      id: 'Latar belakang atau informasi nyata tentang bisnismu, target pembaca, produk, atau situasimu agar jawaban AI relevan dan tidak asal menebak.',
      en: 'Real background information about your business, audience, product, or situation so AI answers stay relevant instead of guessing.',
    },
    shortExample: {
      id: 'Contoh: menyebut jenis usaha, rentang harga asli, lokasi pelanggan, dan gaya bahasa brand.',
      en: 'Example: sharing your business type, real price range, customer location, and brand tone.',
    },
    whenYouMeetIt: {
      id: 'Saat mengisi formulir kebutuhan pada panduan atau bagian Latar belakang di Buat Instruksi AI Sendiri.',
      en: 'When filling guide need fields or the Background section in Build Your Own AI Instruction.',
    },
    keywords: ['konteks', 'context', 'latar belakang', 'informasi pendukung'],
  },
  {
    id: 'glosarium-output',
    term: { id: 'Output atau hasil', en: 'Output' },
    industryTerm: 'Output',
    plainMeaning: {
      id: 'Jawaban yang dihasilkan AI setelah membaca instruksimu — bisa berupa teks draf, tabel, kode, prompt gambar, atau kerangka rencana.',
      en: 'The response produced by AI after reading your instruction — such as draft text, a table, code, an image prompt, or a structured plan.',
    },
    shortExample: {
      id: 'Contoh: draf 3 caption Instagram, tabel perbandingan kompetitor, atau rumus Excel.',
      en: 'Example: 3 Instagram caption drafts, a competitor comparison table, or Excel formulas.',
    },
    whenYouMeetIt: {
      id: 'Pada ringkasan "Hasil" di setiap instruksi PolaAI agar kamu tahu bentuk keluaran yang realistis.',
      en: 'In the "Expected output" summary on every PolaAI instruction so expectations stay realistic.',
    },
    keywords: ['output', 'hasil', 'keluaran ai', 'format hasil'],
  },
  {
    id: 'glosarium-klarifikasi',
    term: { id: 'Klarifikasi', en: 'Clarification' },
    industryTerm: 'Clarification',
    plainMeaning: {
      id: 'Pertanyaan singkat yang diajukan AI sebelum mulai bekerja ketika ada informasi penting yang masih kurang atau ambigu.',
      en: 'Short questions AI asks before starting work whenever important details are missing or ambiguous.',
    },
    shortExample: {
      id: 'Contoh: AI menanyakan target audiens atau batas anggaran sebelum menyusun strategi.',
      en: 'Example: AI asking for your target audience or budget cap before drafting a strategy.',
    },
    whenYouMeetIt: {
      id: 'Segera setelah kamu menempel Master Prompt PolaAI — hal ini wajar karena adanya Pedoman Kolaborasi.',
      en: 'Right after pasting a PolaAI Master Prompt — this is intentional thanks to the Collaboration Protocol.',
    },
    keywords: ['klarifikasi', 'clarification', 'pertanyaan ai', 'ambigu'],
  },
  {
    id: 'glosarium-revisi',
    term: { id: 'Revisi', en: 'Revision' },
    industryTerm: 'Revision',
    plainMeaning: {
      id: 'Langkah meminta AI memperbaiki bagian tertentu dari hasil awalnya agar lebih tepat, ringkas, atau sesuai kebutuhan nyatamu.',
      en: 'Asking AI to refine specific parts of its initial output so it becomes more accurate, concise, or aligned with your real needs.',
    },
    shortExample: {
      id: 'Contoh: "Ubah nadanya lebih santai dan hapus klaim diskon yang tidak ada di data saya."',
      en: 'Example: "Make the tone warmer and remove any discount claims not in my source data."',
    },
    whenYouMeetIt: {
      id: 'Di Tahap "Periksa Hasil" atau saat memakai instruksi Revisi & Audit pada panduan PolaAI.',
      en: 'In the "Review Output" stage or when using Revision & Audit prompts in PolaAI guides.',
    },
    keywords: ['revisi', 'revision', 'perbaikan', 'iterasi', 'cara memperbaiki hasil'],
  },
  {
    id: 'glosarium-ai-perencana',
    term: { id: 'AI untuk merencanakan', en: 'AI for planning' },
    industryTerm: 'AI Planner / Agent A',
    plainMeaning: {
      id: 'Aplikasi AI percakapan (seperti ChatGPT, Gemini, atau Claude) yang dipakai di tahap awal untuk menyusun konsep, storyboard, atau spesifikasi sebelum produksi.',
      en: 'A conversational AI app (such as ChatGPT, Gemini, or Claude) used first to draft concepts, storyboards, or specifications before production.',
    },
    shortExample: {
      id: 'Contoh: menyusun storyboard video atau rencana halaman website dulu sampai kamu setujui.',
      en: 'Example: drafting a video storyboard or website plan first until you approve it.',
    },
    whenYouMeetIt: {
      id: 'Pada panduan bertahap (2 AI / multi-alat) seperti Video Motion Graphic, Desain UI/UX, dan Vibe Coding.',
      en: 'In staged multi-AI guides such as Motion Graphic Video, UI/UX Design, and Vibe Coding.',
    },
    keywords: ['ai untuk merencanakan', 'ai perencana', 'agent a', 'ai planner', 'planning'],
  },
  {
    id: 'glosarium-ai-pelaksana',
    term: { id: 'AI untuk mengerjakan', en: 'AI for execution' },
    industryTerm: 'AI Executor / Agent B',
    plainMeaning: {
      id: 'Alat atau aplikasi AI khusus yang menjalankan rencana yang sudah kamu setujui menjadi hasil akhir seperti kode, desain UI, video, atau musik.',
      en: 'A specialized AI tool or executor that turns your approved plan into the actual deliverable such as code, UI design, video, or music.',
    },
    shortExample: {
      id: 'Contoh: Google Flow/Veo untuk video, Suno untuk musik, v0/Lovable untuk UI, atau Claude Code untuk kode.',
      en: 'Examples: Google Flow/Veo for video, Suno for music, v0/Lovable for UI, or Claude Code for code.',
    },
    whenYouMeetIt: {
      id: 'Pada Tahap 2 setelah rencana dari AI untuk merencanakan kamu periksa dan setujui.',
      en: 'In Step 2 after you review and approve the plan from your AI for planning.',
    },
    keywords: ['ai untuk mengerjakan', 'ai pelaksana', 'agent b', 'ai executor', 'eksekusi'],
  },
];

export function getBeginnerLearningModuleById(
  id?: string
): BeginnerLearningModule | undefined {
  if (!id) return undefined;
  return BEGINNER_LEARNING_MODULES.find((item) => item.id === id);
}

export function getBeginnerGlossaryTermById(
  id?: string
): BeginnerGlossaryEntry | undefined {
  if (!id) return undefined;
  return BEGINNER_GLOSSARY_TERMS.find((item) => item.id === id);
}
