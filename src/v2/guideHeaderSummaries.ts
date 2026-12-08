import type { AppLanguage } from '../types/playbook';

export interface GuideHeaderSummary {
  id: string;
  en: string;
}

/**
 * PolaAI — Concise 1-Sentence Guide Header Descriptions (58/58 Guides)
 *
 * Presentation-layer summaries shown in the Unified Guide Workspace header.
 * Original `guide.description` values in `src/data/playbooks.ts` remain untouched
 * so search indexing, aliases, and catalog copy stay intact.
 *
 * Editorial rules:
 * - 1 concise sentence (~12–25 words) focused on benefit/outcome
 * - Natural, beginner-friendly Indonesian & synchronized English
 * - Strictly honest to each guide's real Output Contract (never promises
 *   automatic final binary files/apps when the prompt outputs concepts, briefs,
 *   scripts, specs, formulas, or prototype code)
 */
export const GUIDE_HEADER_SUMMARIES: Record<string, GuideHeaderSummary> = {
  // === 1. Video & Animasi ===
  'reels-promosi-produk': {
    id: 'Rancang storyboard dan instruksi untuk membuat video animasi, edukasi, atau promosi dengan AI.',
    en: 'Plan storyboards and step-by-step instructions to create animated, educational, or promotional videos with AI.',
  },
  'explainer-fitur-saas': {
    id: 'Susun naskah voiceover, storyboard Motion UI, dan instruksi animasi untuk menjelaskan fitur aplikasimu secara runtut.',
    en: 'Draft voiceover scripts, Motion UI storyboards, and animation specs to explain your app features clearly.',
  },
  'intro-logo-dari-gambar-statis': {
    id: 'Rancang konsep, storyboard detik demi detik, dan instruksi animasi untuk menghidupkan logo statis menjadi video intro.',
    en: 'Plan concepts, second-by-second storyboards, and animation prompts to turn a static logo into an intro video.',
  },
  'iklan-sinematik-produk': {
    id: 'Susun konsep 4 adegan dan instruksi visual sinematik siap pakai untuk membuat iklan produk bergaya realistis.',
    en: 'Build a 4-shot visual concept and ready-to-use cinematic prompts for realistic product video ads.',
  },
  'film-pendek-brand-story': {
    id: 'Rancang karakter, alur 3 babak, dan instruksi adegan agar cerita brand tampil konsisten seperti film pendek.',
    en: 'Plan characters, a 3-act story structure, and scene prompts to keep your brand short film visually consistent.',
  },
  'short-movie-cinematic': {
    id: 'Susun paket perencanaan film pendek sinematik lengkap dari premis, rincian adegan, hingga instruksi tiap shot.',
    en: 'Create a complete cinematic short-film plan covering story treatment, scene breakdowns, and shot prompts.',
  },

  // === 2. Audio & Musik ===
  'jingle-brand-iklan': {
    id: 'Buat konsep, pilihan lirik, dan instruksi gaya musik untuk menghasilkan jingle iklan brand berdurasi 15–30 detik.',
    en: 'Draft concepts, lyric options, and music style prompts to create a catchy 15–30 second brand jingle.',
  },
  'bgm-podcast-broadcast': {
    id: 'Siapkan instruksi musik latar instrumental untuk intro, pengiring obrolan, dan outro podcast atau siaranmu.',
    en: 'Prepare instrumental background music prompts for your podcast or broadcast intro, main loop, and outro.',
  },

  // === 3. Edit & Upgrade Foto ===
  'retouch-katalog-kopi': {
    id: 'Susun instruksi edit foto untuk merapikan pencahayaan dan latar studio tanpa mengubah bentuk maupun teks kemasan produk.',
    en: 'Create photo-editing prompts to refine studio lighting and backgrounds while keeping product packaging intact.',
  },
  'color-grading-potret-editorial': {
    id: 'Buat instruksi edit potret untuk menyesuaikan warna, pencahayaan, atau latar tanpa mengubah wajah asli subjek.',
    en: 'Craft portrait-editing prompts to adjust color tone, lighting, or backgrounds while preserving real facial identity.',
  },
  'upscale-properti-interior': {
    id: 'Susun instruksi untuk menajamkan detail foto ruangan dan merapikan pencahayaan tanpa mengubah struktur asli properti.',
    en: 'Prepare photo enhancement prompts to sharpen interior details and lighting without altering the real space.',
  },
  'upgrade-foto-kuliner-umkm': {
    id: 'Buat instruksi edit agar foto makanan terlihat lebih segar, tajam, dan menggugah selera tanpa mengubah tampilan asli menu.',
    en: 'Build photo-editing prompts that make food shots look sharper and more appetizing without faking the real dish.',
  },
  'restorasi-dan-colorize-foto': {
    id: 'Siapkan instruksi pemulihan foto lama yang pudar atau rusak secara hati-hati agar detail asli wajah tetap terjaga.',
    en: 'Prepare careful photo restoration and colorization prompts that preserve original facial features and details.',
  },

  // === 4. Buat Gambar & Ilustrasi AI ===
  'potret-dan-karakter': {
    id: 'Rancang brief dan instruksi gambar AI untuk membuat potret, karakter, atau visual komposit yang terarah.',
    en: 'Craft visual briefs and AI image prompts to generate consistent portraits, characters, or composite scenes.',
  },
  'foto-produk-dan-komersial': {
    id: 'Susun konsep visual dan instruksi gambar AI untuk kebutuhan foto produk, studio, maupun mockup komersial.',
    en: 'Plan visual concepts and AI image prompts for commercial product shots, studio setups, and mockups.',
  },
  'identitas-visual-dan-ilustrasi': {
    id: 'Rancang konsep visual dan instruksi gambar AI untuk eksplorasi logo, maskot brand, atau ilustrasi khusus.',
    en: 'Develop visual concepts and AI image prompts to explore brand logos, mascots, or custom illustrations.',
  },
  'lingkungan-dan-concept-art': {
    id: 'Buat deskripsi suasana dan instruksi gambar AI untuk merancang pemandangan, interior, atau konsep ruang.',
    en: 'Compose scene descriptions and AI image prompts for landscapes, interiors, and environmental concept art.',
  },

  // === 5. Desain Poster & Visual Sosial Media ===
  'poster-hard-selling-promo': {
    id: 'Buat poster promosi yang menarik dan mendorong calon pembeli mengambil tindakan.',
    en: 'Create compelling promotional poster concepts that encourage prospective buyers to take action.',
  },
  'poster-soft-selling-edukasi': {
    id: 'Susun teks, tata letak, dan instruksi visual untuk poster edukatif yang membangun kepercayaan audiens.',
    en: 'Draft copy, layout direction, and visual prompts for educational posters that build audience trust.',
  },
  'desain-poster-acara-undangan': {
    id: 'Rancang konsep dan instruksi visual untuk poster acara, flyer, serta undangan.',
    en: 'Design visual concepts and layout instructions for event posters, flyers, and invitations.',
  },
  'carousel-edukasi-7-slide': {
    id: 'Susun naskah 7 slide dan arahan visual agar konten edukasi media sosial mudah dibaca sampai akhir.',
    en: 'Structure 7-slide scripts and visual notes so your educational social carousels hold attention to the end.',
  },
  'carousel-studi-kasus-klien': {
    id: 'Rancang alur cerita studi kasus klien dalam format carousel yang rapi, meyakinkan, dan berlandaskan hasil nyata.',
    en: 'Outline client case studies as clear, credible carousel slides grounded in real results.',
  },
  'kalender-konten-30-hari': {
    id: 'Susun pilar konten dan jadwal ide 30 hari siap pakai agar publikasi media sosial lebih konsisten.',
    en: 'Build content pillars and a ready-to-use 30-day editorial calendar for consistent social publishing.',
  },
  'repurposing-1-jadi-10': {
    id: 'Ubah satu materi utama menjadi sepuluh draf konten siap sunting untuk berbagai format media sosial.',
    en: 'Turn one core piece of content into ten ready-to-edit drafts tailored for multiple social formats.',
  },
  'thumbnail-youtube-berbasis-tujuan': {
    id: 'Rancang konsep dan instruksi visual thumbnail yang menarik dan sesuai isi video.',
    en: 'Design eye-catching thumbnail concepts and visual prompts aligned with your video content.',
  },
  'video-affiliate-berbasis-produk': {
    id: 'Susun skrip natural, storyboard adegan, dan arahan produksi untuk video promosi produk afiliasi.',
    en: 'Draft natural scripts, scene-by-scene storyboards, and production notes for affiliate product videos.',
  },

  // === 6. Riset, Strategi & Copywriting ===
  'riset-kompetitor-dan-audiens': {
    id: 'Susun kerangka analisis kompetitor, harga, dan kebutuhan audiens secara terstruktur untuk mendukung keputusan bisnismu.',
    en: 'Structure competitor, pricing, and audience analysis frameworks to support clearer business decisions.',
  },
  'tren-pasar-dan-peluang': {
    id: 'Petakan tren pasar, celah kebutuhan pelanggan, dan peluang produk baru dalam ringkasan riset yang rapi.',
    en: 'Map market trends, customer gaps, and new product opportunities into a clear research summary.',
  },
  'strategi-peluncuran-dan-pertumbuhan': {
    id: 'Susun rencana peluncuran produk, prioritas promosi, dan langkah evaluasi pertumbuhan secara terarah.',
    en: 'Draft a focused product launch plan covering promotion priorities, risks, and growth experiments.',
  },
  'copywriting-marketing': {
    id: 'Tulis draf headline, caption, dan deskripsi produk yang menarik sesuai karakter brand serta fakta produkmu.',
    en: 'Draft engaging headlines, captions, and product descriptions tailored to your brand voice and real product facts.',
  },
  'layanan-pelanggan-dan-email': {
    id: 'Siapkan draf balasan pelanggan, email bisnis, dan pesan tindak lanjut yang ramah, jelas, dan profesional.',
    en: 'Prepare polite, clear, and professional customer replies, business emails, and follow-up messages.',
  },

  // === 7. Presentasi & Slide ===
  'presentasi-slide-powerpoint': {
    id: 'Susun materi, alur cerita, dan desain presentasi sesuai kebutuhanmu.',
    en: 'Organize your content, storyline, and slide design direction for any presentation need.',
  },
  'pitch-deck-investor-10-slide': {
    id: 'Rancang struktur 10 slide pitch deck, poin utama, dan catatan presentasi untuk meyakinkan investor atau klien.',
    en: 'Structure a 10-slide pitch deck with clear key points, visual cues, and speaker notes for investors or clients.',
  },
  'proposal-tender-klien-b2b': {
    id: 'Susun kerangka slide proposal proyek, linimasa kerja, dan draf email pengantar untuk klien B2B.',
    en: 'Outline B2B project proposal slides, timeline tables, and an introductory cover email draft.',
  },
  'deck-peluncuran-produk-baru': {
    id: 'Rancang urutan slide peluncuran produk, manfaat utama, dan naskah demo agar audiens mudah memahami nilainya.',
    en: 'Structure product launch slides, key benefits, and demo talking points so audiences grasp value quickly.',
  },
  'company-profile-sales-deck': {
    id: 'Susun struktur dan naskah company profile atau katalog layanan yang ringkas, profesional, dan siap ditata.',
    en: 'Draft a concise, professional company profile or service catalog structure ready for slide layout.',
  },
  'slide-mengajar-interaktif-kurmer': {
    id: 'Rancang urutan slide mengajar interaktif lengkap dengan ide visual dan pertanyaan pemantik untuk kelas.',
    en: 'Plan interactive teaching slides complete with visual ideas and discussion prompts for your class.',
  },
  'deck-pelatihan-workshop-sop': {
    id: 'Susun materi slide pelatihan internal, ringkasan SOP, dan catatan fasilitator agar sesi workshop lebih terarah.',
    en: 'Organize internal training slides, SOP summaries, and facilitator notes for focused workshop sessions.',
  },

  // === 8. Website, Aplikasi & Vibe Coding ===
  'arsitektur-multi-role-vibe-coding': {
    id: 'Rancang rencana aplikasi, arsitektur sistem, dan pembagian kerja bertahap sebelum menulis kode bersama AI.',
    en: 'Plan app requirements, system architecture, and phased execution gates before building code with AI.',
  },
  'vibe-coding-prototipe-cepat': {
    id: 'Susun spesifikasi ringkas dan kode prototipe awal untuk membuat alat bantu atau halaman web sederhana dengan cepat.',
    en: 'Draft a tight spec and initial prototype code to quickly build simple web pages or browser tools.',
  },
  'website-portofolio-cv-interaktif': {
    id: 'Bangun kode prototipe halaman portofolio dan CV online yang rapi untuk menampilkan profil serta karyamu.',
    en: 'Generate prototype code for a clean online portfolio and CV page to showcase your profile and work.',
  },
  'katalog-mobile-whatsapp': {
    id: 'Buat kode prototipe katalog produk ramah ponsel dengan keranjang belanja dan tombol pesan ke WhatsApp.',
    en: 'Build prototype code for a mobile-friendly product catalog with cart selection and WhatsApp ordering links.',
  },
  'uiux-universal-website-aplikasi': {
    id: 'Susun evaluasi tampilan, spesifikasi tata letak, dan arahan perbaikan antarmuka untuk website atau aplikasimu.',
    en: 'Create UX audits, layout specifications, and interface upgrade directions for your website or app.',
  },
  'redesign-dashboard-saas': {
    id: 'Rancang spesifikasi tata letak dashboard, hierarki metrik utama, dan panduan komponen agar data mudah dipindai.',
    en: 'Specify dashboard layouts, KPI hierarchies, and component guidelines so complex metrics stay easy to scan.',
  },
  'audit-upgrade-checkout': {
    id: 'Identifikasi hambatan pada halaman checkout dan susun rekomendasi perbaikan untuk meningkatkan kenyamanan pembeli.',
    en: 'Spot friction in your checkout flow and draft practical redesign recommendations to improve buyer confidence.',
  },
  'chatbot-telegram-pengembangan': {
    id: 'Rancang alur perintah, respons, dan arsitektur chatbot Telegram secara terstruktur sebelum tahap pengkodean.',
    en: 'Plan command flows, responses, and system architecture for a Telegram chatbot before coding.',
  },
  'apps-script-dan-dashboard': {
    id: 'Susun struktur Google Sheets, alur otomasi Apps Script, dan rencana dashboard kerja sesuai kebutuhan tim.',
    en: 'Design Google Sheets schemas, Apps Script automation flows, and web dashboard plans for your team.',
  },
  'hosting-web-statis': {
    id: 'Dapatkan panduan langkah demi langkah untuk menyiapkan dan menerbitkan website statis ke Vercel atau Netlify.',
    en: 'Get step-by-step guidance to prepare, build, and publish your static website on Vercel or Netlify.',
  },
  'draft-privacy-policy': {
    id: 'Susun draf awal Privacy Policy dan Terms of Use yang jelas sesuai cara aplikasimu mengelola data pengguna.',
    en: 'Draft an initial plain-language Privacy Policy and Terms of Use aligned with how your app handles data.',
  },

  // === 9. Excel, Keuangan, Pendidikan & Operasional ===
  'master-excel-surat-masuk-keluar': {
    id: 'Rancang struktur tabel, rumus nomor surat otomatis, dan rekap bulanan untuk buku agenda surat kantor.',
    en: 'Design table layouts, automatic numbering formulas, and monthly summaries for an office correspondence log.',
  },
  'kalkulator-hpp-margin-bisnis': {
    id: 'Susun tabel perhitungan biaya bahan, komisi, dan rumus margin keuntungan agar harga jual produk lebih tepat.',
    en: 'Structure unit cost tables, platform fees, and profit margin formulas to price your products accurately.',
  },
  'pencatatan-kas-sederhana': {
    id: 'Buat struktur buku kas harian lengkap dengan rumus saldo berjalan dan ringkasan bulanan untuk toko atau UMKM.',
    en: 'Set up a daily cash book layout with running balance formulas and monthly summaries for small businesses.',
  },
  'laporan-laba-rugi-analisis-kas': {
    id: 'Susun tabel Laporan Laba Rugi, pemetaan pos biaya, dan ringkasan kesehatan kas dari catatan keuanganmu.',
    en: 'Organize Profit & Loss tables, expense categories, and cash health summaries from your financial records.',
  },
  'proyeksi-arus-kas-bep': {
    id: 'Buat tabel proyeksi arus kas 12 bulan dan perhitungan titik impas sebagai bahan pertimbangan sebelum ekspansi.',
    en: 'Model a 12-month cashflow projection table and break-even calculation to support business expansion decisions.',
  },
  'modul-ajar-bank-soal-hots': {
    id: 'Susun draf modul ajar dan latihan soal HOTS berbasis materi resmi lengkap dengan kunci jawaban serta analisisnya.',
    en: 'Draft source-grounded teaching modules and HOTS practice questions complete with answer keys and analysis.',
  },
  'rubrik-penilaian-proyek-umpan-balik': {
    id: 'Buat matriks rubrik penilaian proyek yang transparan serta draf umpan balik personal yang membangun bagi siswa.',
    en: 'Create clear project grading rubric tables and constructive, personalized student feedback templates.',
  },
  'operasional-sop-dan-hr': {
    id: 'Susun draf SOP operasional, checklist tugas, dan panduan peran tim agar alur kerja lebih konsisten.',
    en: 'Draft structured operational SOPs, task checklists, and team role guides for consistent daily execution.',
  },
  'produktivitas-dan-kegiatan': {
    id: 'Ubah catatan rapat atau daftar tugas yang berantakan menjadi jadwal prioritas dan rencana aksi yang jelas.',
    en: 'Turn scattered meeting notes or to-do lists into clear priorities, time blocks, and actionable plans.',
  },
};

/**
 * Resolve the concise presentation-layer description for a guide header.
 * Falls back cleanly to the localized full description if an unknown guide ID is passed.
 */
export function getConciseGuideHeaderDescription(
  guideId: string,
  lang: AppLanguage,
  fallbackDescription: string
): string {
  const entry = GUIDE_HEADER_SUMMARIES[guideId];
  if (!entry) return fallbackDescription;
  return entry[lang] || fallbackDescription;
}
