import type {
  BeforeAfterConfig,
  CardAccentTone,
  CategoryIconName,
  CategoryId,
  DifficultyLevel,
  EditorialStatus,
  FeaturedRecommendation,
  GuideCaution,
  GuideSample,
  MockupPreviewConfig,
  PillarDefinition,
  PlaybookCategory,
  PlaybookGuide,
  PlaybookPillarId,
  PreviewType,
  ProfessionRole,
  PromptDefinition,
  SpecificProfessionRole,
  UtilityNavItem,
  VideoPreviewConfig,
  WorkflowMode,
  WorkflowPathway,
  WorkflowStep,
} from '../types/playbook';
import {
  V12_NEW_GUIDE_SPECS,
  V12_PROMPTS,
  V12_SUBCATEGORY_ADDITIONS,
  type V12NewGuideSpec,
  type V12PromptEntry,
} from './promptCatalogV12';
import { V13_CHEAT_SHORTCUT_PROMPTS } from './cheatPointShortcuts';
import { V13_GUIDE_WORKFLOW_REFINEMENTS } from './workflowRefinementsV13';
import { CREATIVE_PLAYBOOK_CATEGORIES_V21 } from './creativePlaybooksV21';

export type { PlaybookCategory, PlaybookGuide, GuideSample };

export const PROFESSIONS: ProfessionRole[] = [
  'Semua Profesi',
  'Digital Marketing',
  'Content Creator',
  'Owner UMKM & Bisnis',
  'Desain Grafis',
  'Motion Grafis',
  'Video Editor',
  'Sosmed Analis',
  'Copywriter & Strategist',
  'UI/UX Designer',
  'IT Software Dev',
  'Guru',
  'Dosen & Trainer',
  'Akuntan',
  'Finance',
  'Sales & Business Dev',
  'Admin & Operasional',
  'Fotografer',
  'IT Support',
  'IT Broadcast',
  'Mahasiswa',
];

export const PILLARS: PillarDefinition[] = [
  {
    id: 'visual-video-audio',
    title: 'Visual, Video & Audio',
    description:
      'Alur produksi motion graphic, video iklan sinematik, jingle audio, edit & upgrade foto, hingga generate gambar AI dan ilustrasi secara terstruktur.',
  },
  {
    id: 'marketing-konten',
    title: 'Marketing & Konten',
    description:
      'Kerangka kerja kreatif untuk poster produk, carousel, bank konten, thumbnail YouTube, video affiliate, strategi bisnis & riset, hingga copywriting komunikasi.',
  },
  {
    id: 'presentasi-deck',
    title: 'Presentasi & Deck',
    description:
      'Penyusunan pitch deck investor, deck peluncuran produk, dan materi ajar visual yang runtut serta meyakinkan.',
  },
  {
    id: 'dev-uiux',
    title: 'Dev & UI/UX Lab',
    description:
      'Metodologi Vibe Coding lintas proyek, web statis & UI/UX, chatbot Telegram, Google Apps Script, deployment, hingga dokumen legal aplikasi.',
  },
  {
    id: 'work-finance-edu',
    title: 'Work, Finance & Edu',
    description:
      'Otomatisasi spreadsheet harian, pelaporan keuangan & proyeksi kas bisnis, perangkat ajar Kurikulum Merdeka, hingga produktivitas & operasional tim.',
  },
  {
    id: 'quick-utilities',
    title: 'Quick Utilities',
    description:
      'Utilitas harian ringan berbasis browser untuk Text-to-Speech dan konversi format huruf secara instan.',
  },
];

export const UTILITIES: UtilityNavItem[] = [
  {
    id: 'tts',
    pillarId: 'quick-utilities',
    title: 'Text-to-Speech (TTS)',
    description:
      'Ubah teks naskah menjadi suara langsung di browser menggunakan Web Speech API tanpa API eksternal.',
    iconName: 'Volume2',
  },
  {
    id: 'case-converter',
    pillarId: 'quick-utilities',
    title: 'Case Converter',
    description:
      'Konversi format huruf secara instan beserta statistik karakter, kata, kalimat, dan baris secara real-time.',
    iconName: 'CaseSensitive',
  },
];

export const FEATURED_RECOMMENDATIONS: FeaturedRecommendation[] = [
  {
    subCategoryId: 'video-motion-graphic',
    guideId: 'reels-promosi-produk',
    tag: '3 Opsi Jalur',
  },
  {
    subCategoryId: 'tugas-harian-excel',
    guideId: 'master-excel-surat-masuk-keluar',
    tag: '3 Sampel',
  },
  {
    subCategoryId: 'video-cinematic',
    guideId: 'iklan-sinematik-produk',
    tag: 'Google Flow',
  },
  {
    subCategoryId: 'vibe-coding-fullstack',
    guideId: 'arsitektur-multi-role-vibe-coding',
    tag: 'Multi-Role',
  },
  {
    subCategoryId: 'asisten-guru',
    guideId: 'modul-ajar-bank-soal-hots',
    tag: 'NotebookLM',
  },
];

interface RawGuideSpec {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  workflowMode?: WorkflowMode;
  status?: EditorialStatus;
  outcomes?: string[];
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  pathways?: WorkflowPathway[];
  prompts?: PromptDefinition[];
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  noSamples?: boolean;
  previewType?: PreviewType;
  beforeAfter?: BeforeAfterConfig;
  videoPreview?: VideoPreviewConfig;
  mockupPreview?: MockupPreviewConfig;
}

interface RawSubCategorySpec {
  id: CategoryId;
  pillarId: PlaybookPillarId;
  title: string;
  shortTitle: string;
  description: string;
  iconName: CategoryIconName;
  accentTone: CardAccentTone;
  roles: SpecificProfessionRole[];
  comingSoon?: boolean;
  samples: RawGuideSpec[];
}

const RAW_SUBCATEGORIES: RawSubCategorySpec[] = [
  // =========================================================================
  // PILLAR 1: VISUAL, VIDEO & AUDIO
  // =========================================================================
  {
    id: 'video-motion-graphic',
    pillarId: 'visual-video-audio',
    title: 'Video Motion Graphic',
    shortTitle: 'Video Motion Graphic',
    description:
      'Produksi animasi grafis, teks kinetik, infografis angka bergerak, animasi logo, karakter 2D, dan explainer antarmuka aplikasi (Motion UI) berbasis AI.',
    iconName: 'Clapperboard',
    accentTone: 'lavender',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Motion Grafis',
      'Video Editor',
      'IT Broadcast',
      'Mahasiswa',
    ],
    samples: [
      {
        id: 'reels-promosi-produk',
        title: 'Motion Graphic Ilustratif, Infografis & Teks Kinetik',
        subtitle:
          'Pilih 1 dari 3 AI Pelaksana (Claude Code + Remotion, Google Gemini Neon, atau AI Video Generator) dengan alur AI Perencana → Persetujuan Kamu → Eksekusi',
        description:
          'Susun video motion graphic lengkap 100% berbasis AI untuk cerita karakter 2D, infografis, teks kinetik, video penjelasan edukatif, animasi 3D (jika tool mendukung), hingga promosi produk. Mulai dari AI Perencana untuk storyboard, setujui dulu rencananya, lalu pilih AI Pelaksana yang paling cocok dengan perangkat dan kebutuhanmu.',
        difficulty: 'Pemula',
        estimatedTime: '25 menit',
        workflowMode: 'multi-role',
        outcomes: [
          'Konsep cerita, tabel storyboard per adegan, naskah narasi/teks layar, dan prompt eksekusi siap tempel sesuai AI Pelaksana pilihanmu untuk menghasilkan video motion graphic.',
          'Kontrol penuh atas gaya animasi (2D, infografis, teks kinetik, 3D, atau promosi), rasio layar, dan durasi melalui tahap review sebelum produksi.',
        ],
        toolStack: [
          'AI Perencana (Konsep & Storyboard)',
          'Persetujuan Kamu',
          'AI Pelaksana (Remotion / Gemini Neon / AI Video)',
          'Review & Simpan',
        ],
        previewType: 'video',
        videoPreview: {
          thumbnailUrl: 'https://i.ytimg.com/vi/77e86hLOzbc/hq2.jpg',
          thumbnailAlt:
            'Video referensi gaya motion graphic eksternal oleh Milyty di YouTube Shorts',
          aspectRatio: '9:16',
          duration: 'Shorts',
          fps: 'Referensi',
          resolution: 'YouTube 9:16',
          provenance: 'external-reference',
          media: {
            type: 'youtube',
            videoId: '77e86hLOzbc',
            url: 'https://www.youtube.com/shorts/77e86hLOzbc',
            title:
              'Referensi Gaya Motion Graphic Storytelling & Teks Kinetik (Milyty)',
            sourceAuthor: 'Milyty',
            sourcePlatform: 'YouTube',
            thumbnailUrl: 'https://i.ytimg.com/vi/77e86hLOzbc/hq2.jpg',
            aspectRatio: '9:16',
            provenance: 'external-reference',
            note: 'Video referensi gaya eksternal dari YouTube (bukan output generatif PolaAI). Gunakan untuk mempelajari ritme animasi teks, karakter & transisi grafis.',
          },
          storyboard: [
            {
              timecode: '00:00 – 00:03',
              label: 'Hook Visual & Karakter',
              cameraNote: 'Kemunculan karakter/judul besar kontras tinggi dengan transisi tegas',
              filterStyle: 'contrast(1.06) saturate(1.06)',
              objectPosition: '50% 42%',
            },
            {
              timecode: '00:03 – 00:09',
              label: 'Poin Infografis & Grafik',
              cameraNote: 'Animasi ikon, karakter bergerak & angka/grafik yang menekankan 3 pesan inti',
              filterStyle: 'brightness(1.03) contrast(1.02)',
              objectPosition: '45% 50%',
            },
            {
              timecode: '00:09 – 00:14',
              label: 'Transisi Cerita & Subtitle',
              cameraNote: 'Perpindahan adegan mulus dengan teks layar ringkas & opsi highlight per kata',
              filterStyle: 'contrast(1.08) saturate(1.08)',
              objectPosition: '55% 50%',
            },
            {
              timecode: '00:14 – selesai',
              label: 'Penutup & Ajakan',
              cameraNote: 'Kartu penutup rapi berisi ringkasan, SFX penutup & ajakan bertindak',
              filterStyle: 'brightness(1.0) contrast(1.04)',
              objectPosition: '50% 50%',
            },
          ],
        },
        pathways: [
          {
            id: 'claude-code-remotion',
            label: 'Claude Code + Remotion',
            summary:
              'Terbaik untuk teks kinetik presisi, infografis angka, animasi UI, dan subtitle sinkron yang bisa dirender ulang berkali-kali ke MP4 tanpa salah eja.',
            executorQuestion: {
              id: 'Bagaimana kamu ingin membuat video ini?',
              en: 'How do you want to create this video?',
            },
            preserveInputsOnSwitch: true,
            preparation: {
              id: 'Siapkan Node.js terpasang di komputer, proyek Remotion lokal, dan akses Claude Code (atau agen coding serupa) untuk menyusun komponen animasi React.',
              en: 'Prepare Node.js on your computer, a local Remotion workspace, and Claude Code (or a compatible coding agent) to build React animation scenes.',
            },
            expectedOutcome: {
              id: 'Video MP4 1080p tajam dengan tipografi presisi, grafik data akurat, transisi terkendali, dan kode proyek yang mudah direvisi kapan saja.',
              en: 'Crisp 1080p MP4 with exact typography, accurate animated charts, repeatable transitions, and reusable project code for quick edits.',
            },
            limitations: {
              id: 'Membutuhkan komputer desktop/laptop dengan terminal dan setup awal Remotion; kurang cocok jika kamu hanya bekerja lewat browser HP.',
              en: 'Requires a desktop/laptop terminal and initial Remotion setup; not suited for mobile-browser-only workflows.',
            },
            tutorialLink: {
              tutorialId: 'motion-graphics-claude-code-remotion',
              label: {
                id: 'Pelajari Claude Code & Remotion',
                en: 'Learn Claude Code & Remotion',
              },
            },
            toolStack: [
              'AI Perencana (Konsep & Storyboard)',
              'Persetujuan Kamu',
              'Claude Code + Remotion',
              'Preview → Render MP4 → Review',
            ],
            workflowSteps: [
              {
                stepNumber: 1,
                title: 'Susun Konsep & Storyboard di AI Perencana',
                tool: 'AI Perencana (ChatGPT / Gemini / Claude)',
                description:
                  'Isi kolom di formulir instruksi lalu tempel ke AI Perencana untuk mendapatkan konsep visual, karakter (jika ada), tabel storyboard per adegan, narasi/dialog, teks layar, subtitle, serta arahan SFX.',
                proTip:
                  'Kamu tidak wajib memiliki nama produk atau identitas brand — cukup tulis topik cerita atau pesan yang ingin dijelaskan.',
              },
              {
                stepNumber: 2,
                title: 'Persetujuan Kamu: Cek Storyboard Sebelum Coding Animasi',
                tool: 'Kamu (Persetujuan)',
                description:
                  'Baca ulang seluruh storyboard: pastikan alur cerita, angka/fakta, ejaan teks layar, dan durasi setiap adegan sudah akurat sebelum diserahkan ke Claude Code + Remotion.',
                proTip:
                  'Revisi teks di tahap storyboard memakan 1 menit, jauh lebih cepat daripada mengulang render video.',
              },
              {
                stepNumber: 3,
                title: 'Bangun Komponen Scene dengan Claude Code + Remotion',
                tool: 'Claude Code + Remotion',
                description:
                  'Tempel storyboard dan prompt eksekusi yang sudah disetujui ke Claude Code di folder proyek Remotion. Minta AI membuat komposisi React terpisah per adegan sesuai rasio dan durasi pilihanmu.',
                proTip:
                  'Jika belum pernah setup Remotion, klik tombol "Pelajari Claude Code & Remotion" di atas untuk mengikuti tutorial pemula bertahap.',
              },
              {
                stepNumber: 4,
                title: 'Cek Preview Langsung di Remotion Studio',
                tool: 'Remotion Studio (Preview)',
                description:
                  'Jalankan pratinjau lokal di browser untuk memeriksa tempo transisi, kurva easing, posisi subtitle, dan zona aman teks sebelum merender file penuh.',
                proTip:
                  'Uji dulu adegan pembuka (0–5 detik) untuk memastikan ukuran huruf terbaca jelas di layar ponsel.',
              },
              {
                stepNumber: 5,
                title: 'Render MP4 & Review Akhir Sebelum Publikasi',
                tool: 'Remotion Render → Kamu (Review)',
                description:
                  'Jalankan perintah render MP4 1080p, lalu tonton hasilnya dari awal sampai akhir untuk memeriksa ejaan, sinkronisasi audio/narasi, serta ketajaman visual.',
                proTip:
                  'Gunakan alat Ubah Teks Menjadi Suara (TTS) di PolaAI bila ingin mengecek kecocokan tempo baca narasi terhadap durasi tiap adegan.',
              },
            ],
            promptTemplate: `Bertindaklah sebagai Senior Motion Graphic Director & Technical Storyboard Architect (AI Perencana).

Saya ingin merancang video motion graphic yang akan dieksekusi oleh AI Pelaksana: Claude Code + Remotion (kode animasi React -> Preview di Remotion Studio -> Render MP4).

Panduan ini mendukung berbagai jenis motion graphic: animasi karakter 2D storytelling, infografis data, teks kinetik, video penjelasan edukatif, animasi 3D (bila sesuai kemampuan tool), maupun promosi produk.

SPESIFIKASI PROYEK:
- Topik / Judul Cerita: [Topik / Judul Cerita]
- Ide & Isi Cerita: [Ide & Isi Cerita]
- Target Penonton: [Target Penonton]
- Gaya Animasi Pilihan: [Gaya Animasi]
- Durasi & Rasio Layar: [Durasi] · [Rasio]
- Pesan Utama / Penutup: [Pesan Utama / Penutup]
- Referensi Visual (Opsional): [Referensi Visual (Opsional)]
- Palet Warna (Opsional): [Palet Warna (Opsional)]
- Detail Karakter / Narasi / Audio (Opsional): [Detail Karakter / Narasi / Audio (Opsional)]

ATURAN PENTING:
- Jika kolom opsional dikosongkan, rekomendasikan pilihan yang paling cocok dengan topik tanpa memaksakan nama produk atau identitas brand bila ini adalah video storytelling/edukasi.
- Jangan langsung menulis kode final sebelum saya meninjau dan menyetujui storyboard.

HASILKAN PAKET PERENCANAAN SIAP REVIEW:
1. Konsep Cerita & Arah Visual: gaya animasi, desain karakter/ikon (jika relevan), palet warna hex, hierarki tipografi, ukuran kanvas sesuai [Rasio], dan zona aman (safe area).
2. Tabel Storyboard Lengkap per Adegan:
   (No Adegan | Timecode & Frame 30fps | Visual, Karakter & Infografis | Narasi / Dialog | Teks Layar & Subtitle | Transisi & Easing | Arahan Audio / SFX).
3. Titik Persetujuan: rangkum hal penting (ejaan teks layar, fakta/angka, tempo durasi) yang wajib saya cek dan setujui sebelum masuk ke tahap produksi.
4. Draft Prompt Eksekusi Plain Text untuk Claude Code + Remotion (siap disalin setelah storyboard saya setujui): minta pemisahan komponen React per adegan agar mudah direvisi, tipografi tajam tanpa tumpang tindih, dan siap pratinjau di Remotion Studio lalu render ke MP4.`,
            defaultVariables: {
              'Topik / Judul Cerita': 'Mengapa penting memisahkan uang usaha dan uang pribadi?',
              'Ide & Isi Cerita': 'Karakter pemilik usaha kecil mengalami kesulitan mencatat pengeluaran karena uang usaha bercampur dengan uang pribadi.',
              'Target Penonton': 'Pemilik usaha pemula',
              'Gaya Animasi': 'Animasi karakter 2D dengan infografis sederhana',
              Durasi: '30 detik',
              Rasio: '9:16',
              'Pesan Utama / Penutup': 'Pisahkan pencatatan uang usaha dan uang pribadi.',
              'Referensi Visual (Opsional)': 'Ritme animasi karakter 2D ilustratif dengan transisi teks kinetik bersih (opsional)',
              'Palet Warna (Opsional)': 'Ungu lembut, putih bersih, dan aksen kuning hangat (opsional)',
              'Detail Karakter / Narasi / Audio (Opsional)': 'Karakter pemilik usaha kecil ekspresif, narasi bahasa Indonesia santai, subtitle singkat per kalimat, SFX bunyi koin dan transisi lembut',
            },
          },
          {
            id: 'google-gemini-neon',
            label: 'Google Gemini Neon',
            summary:
              'Workflow tervalidasi Owner untuk membuat motion graphic 2D maupun 3D berkualitas baik langsung di ekosistem Google Gemini Neon tanpa perlu setup terminal/coding.',
            executorQuestion: {
              id: 'Bagaimana kamu ingin membuat video ini?',
              en: 'How do you want to create this video?',
            },
            preserveInputsOnSwitch: true,
            ownerValidatedBadge: {
              id: 'Workflow Tervalidasi Owner',
              en: 'Owner-Validated Workflow',
            },
            preparation: {
              id: 'Siapkan akun Google Gemini yang memiliki akses model Gemini Neon / fitur pembuatan motion graphic, plus ringkasan storyboard hasil AI Perencana (serta referensi visual bila ada).',
              en: 'Prepare a Google Gemini account with access to Gemini Neon / motion-graphic task workflows, plus your approved storyboard from AI Planner (and optional visual reference).',
            },
            expectedOutcome: {
              id: 'Motion graphic 2D atau 3D berkualitas baik dengan alur visual rapi. File video dapat diunduh sebagai MP4 apabila opsi ekspor/unduh tersedia di tampilan workflow Gemini aktif pada akunmu.',
              en: 'High-quality 2D or 3D motion graphics with cohesive pacing. Video output can be downloaded as MP4 when the export/download action is supported in your active Gemini workflow interface.',
            },
            limitations: {
              id: 'Penting membedakan kemampuan model vs ketersediaan menu antarmuka: tidak semua interaksi chat Gemini otomatis menghasilkan MP4, dan menu Task/ekspor dapat berbeda antar akun, wilayah, atau pembaruan platform. Selalu periksa teks layar & durasi pada pratinjau.',
              en: 'Distinguish model capability from interface/export availability: not every Gemini chat interaction automatically outputs an MP4 file, and Task/export options vary by account, region, or rollout. Always verify on-screen text and pacing in preview.',
            },
            toolStack: [
              'AI Perencana (Konsep & Storyboard)',
              'Persetujuan Kamu',
              'Google Gemini Neon',
              'Preview & Unduh MP4 (jika tersedia)',
            ],
            workflowSteps: [
              {
                stepNumber: 1,
                title: 'Susun Konsep & Storyboard Rinci di AI Perencana',
                tool: 'AI Perencana (ChatGPT / Gemini / Claude)',
                description:
                  'Isi formulir instruksi di PolaAI lalu jalankan di AI Perencana untuk menyusun konsep cerita, karakter (jika ada), pembagian adegan 2D/3D, narasi/dialog, teks layar singkat, subtitle, dan tempo transisi.',
                proTip:
                  'Jaga teks layar maksimal 5–7 kata per adegan agar hasil visual 2D/3D di Gemini Neon tetap rapi dan mudah dibaca.',
              },
              {
                stepNumber: 2,
                title: 'Persetujuan Kamu: Tinjau Cerita, Teks & Gaya 2D/3D',
                tool: 'Kamu (Persetujuan)',
                description:
                  'Periksa ulang apakah alur cerita, gaya animasi (karakter 2D, infografis, teks kinetik, atau 3D modern), palet warna, dan teks di storyboard sudah sesuai sebelum masuk ke Gemini Neon.',
                proTip:
                  'Jika ada referensi gaya visual, siapkan tangkapan layar atau tautan referensi untuk membantu AI memahami ritme yang kamu inginkan.',
              },
              {
                stepNumber: 3,
                title: 'Buka Google Gemini Neon & Cek Mode/Task yang Tersedia',
                tool: 'Google Gemini Neon',
                description:
                  'Masuk ke antarmuka Google Gemini yang mendukung Gemini Neon pada akunmu. Pastikan kamu memilih mode/Task pembuatan animasi atau motion graphic yang tersedia pada antarmuka akun tersebut.',
                proTip:
                  'Ketersediaan opsi Task dan tombol unduh MP4 bergantung pada versi antarmuka serta akses akun masing-masing.',
              },
              {
                stepNumber: 4,
                title: 'Tempel Prompt Eksekusi Plain Text di Google Gemini Neon',
                tool: 'Google Gemini Neon',
                description:
                  'Salin prompt eksekusi plain text dari AI Perencana (berisi rasio, durasi, gaya 2D/3D, karakter/visual, dan urutan adegan), lalu kirimkan di Google Gemini Neon untuk menghasilkan pratinjau animasi.',
                proTip:
                  'Minta 1 alur lengkap dengan transisi bersih dan hindari terlalu banyak objek kecil dalam satu layar.',
              },
              {
                stepNumber: 5,
                title: 'Tinjau Pratinjau & Lakukan Revisi Terarah per Adegan',
                tool: 'Google Gemini Neon (Iterasi)',
                description:
                  'Putar pratinjau animasi: cek keterbacaan teks, keseimbangan komposisi 2D/3D, dan kecepatan perpindahan adegan. Bila ada bagian kurang pas, minta revisi spesifik pada adegan tersebut saja.',
                proTip:
                  'Sebutkan nomor adegan dan perbaikan konkret (mis. "Perlambat transisi Adegan 2 dan perbesar teks judul").',
              },
              {
                stepNumber: 6,
                title: 'Unduh Hasil MP4 (Bila Didukung) & Lakukan Review Akhir',
                tool: 'Kamu (Export & Review)',
                description:
                  'Jika workflow Gemini Neon di akunmu menyediakan tombol unduh MP4, simpan file videonya lalu periksa ulang ejaan teks, rasio layar, dan kecocokan audio sebelum dipublikasikan.',
                proTip:
                  'Jika pada akunmu output masih berupa pratinjau interaktif tanpa tombol unduh MP4 langsung, gunakan jalur Claude Code + Remotion untuk ekspor MP4 penuh.',
              },
            ],
            promptTemplate: `Bertindaklah sebagai Senior Motion Graphic Director & Visual Storyteller (AI Perencana) untuk eksekusi di Google Gemini Neon.

Saya ingin merancang video motion graphic (karakter 2D storytelling, infografis, teks kinetik, video penjelasan edukatif, animasi 3D modern, atau promosi produk) untuk dieksekusi di Google Gemini Neon.

SPESIFIKASI PROYEK:
- Topik / Judul Cerita: [Topik / Judul Cerita]
- Ide & Isi Cerita: [Ide & Isi Cerita]
- Target Penonton: [Target Penonton]
- Gaya Animasi Pilihan: [Gaya Animasi]
- Durasi & Rasio Layar: [Durasi] · [Rasio]
- Pesan Utama / Penutup: [Pesan Utama / Penutup]
- Referensi Visual (Opsional): [Referensi Visual (Opsional)]
- Palet Warna (Opsional): [Palet Warna (Opsional)]
- Detail Karakter / Narasi / Audio (Opsional): [Detail Karakter / Narasi / Audio (Opsional)]

ATURAN PENTING:
- Jika kolom opsional dikosongkan, pilih pendekatan visual yang paling alami dan mudah dipahami tanpa memaksakan elemen produk/brand bila topik ini bersifat cerita atau edukasi.
- Pastikan seluruh teks layar singkat dan mudah dibaca untuk mengurangi risiko salah eja saat dieksekusi di Gemini Neon.

HASILKAN PAKET PERENCANAAN SIAP REVIEW:
1. Konsep Cerita & Arah Visual: kesesuaian gaya 2D/3D/infografis, karakter atau ikon utama, palet warna, dan tata letak zona aman sesuai [Rasio].
2. Tabel Storyboard Lengkap per Adegan:
   (No Adegan | Timecode | Visual Karakter / Infografis / 3D | Narasi / Dialog | Teks Layar Singkat maks 6 kata & Subtitle | Transisi | Arahan Audio / SFX).
3. Titik Persetujuan: daftar poin yang perlu saya review & setujui dulu sebelum menyalin prompt eksekusi.
4. Prompt Eksekusi Plain Text Siap Tempel untuk Google Gemini Neon yang terstruktur rapi per adegan, konsisten gayanya, dan disertai daftar cek kualitas sebelum menyimpan/mengunduh hasil (bila opsi unduh MP4 tersedia di workflow Gemini aktif).`,
            defaultVariables: {
              'Topik / Judul Cerita': 'Mengapa penting memisahkan uang usaha dan uang pribadi?',
              'Ide & Isi Cerita': 'Karakter pemilik usaha kecil mengalami kesulitan mencatat pengeluaran karena uang usaha bercampur dengan uang pribadi.',
              'Target Penonton': 'Pemilik usaha pemula',
              'Gaya Animasi': 'Animasi karakter 2D dengan infografis sederhana',
              Durasi: '30 detik',
              Rasio: '9:16',
              'Pesan Utama / Penutup': 'Pisahkan pencatatan uang usaha dan uang pribadi.',
              'Referensi Visual (Opsional)': 'Ritme animasi karakter 2D ilustratif dengan transisi teks kinetik bersih (opsional)',
              'Palet Warna (Opsional)': 'Ungu lembut, putih bersih, dan aksen kuning hangat (opsional)',
              'Detail Karakter / Narasi / Audio (Opsional)': 'Karakter pemilik usaha kecil ekspresif, narasi bahasa Indonesia santai, subtitle singkat per kalimat, SFX bunyi koin dan transisi lembut',
            },
          },
          {
            id: 'ai-video-generator',
            label: 'AI Video Generator',
            summary:
              'Cocok untuk visual bergerak bergaya ilustrasi hidup, atmosfer sinematik, atau potongan klip pendek 5–10 detik menggunakan model video AI eksternal.',
            executorQuestion: {
              id: 'Bagaimana kamu ingin membuat video ini?',
              en: 'How do you want to create this video?',
            },
            preserveInputsOnSwitch: true,
            preparation: {
              id: 'Siapkan akun AI Video Generator eksternal pilihanmu (mis. Google Flow / Veo, Runway, Kling, atau Luma) dan gambar referensi kunci (keyframe) bila ingin konsistensi visual lebih tinggi.',
              en: 'Prepare an external AI video generator account (e.g., Google Flow / Veo, Runway, Kling, or Luma) and optional keyframe reference images for higher visual consistency.',
            },
            expectedOutcome: {
              id: 'Serangkaian klip video pendek (umumnya 5–10 detik per klip) beresolusi HD/1080p dengan gerakan visual kaya dan atmosfer hidup sesuai prompt per adegan.',
              en: 'A set of short HD/1080p video clips (typically 5–10 seconds per clip) with rich atmospheric motion generated scene by scene.',
            },
            limitations: {
              id: 'Model video generatif umumnya terbatas 5–10 detik per klip, kurang akurat merender teks panjang/angka kecil, dan gaya visual bisa bergeser antar klip. Hindari menaruh teks paragraf di dalam prompt video.',
              en: 'Generative video models are typically limited to 5–10 seconds per clip, struggle with dense text or small numbers, and can drift visually between clips. Avoid long text inside video generation prompts.',
            },
            toolStack: [
              'AI Perencana (Konsep & Storyboard)',
              'Persetujuan Kamu',
              'AI Video Generator (Flow / Runway / Kling)',
              'Review & Gabung Klip',
            ],
            workflowSteps: [
              {
                stepNumber: 1,
                title: 'Pecah Cerita Menjadi Shot Pendek 5–8 Detik di AI Perencana',
                tool: 'AI Perencana (ChatGPT / Gemini / Claude)',
                description:
                  'Isi formulir instruksi lalu tempel ke AI Perencana untuk memecah durasi target menjadi beberapa shot pendek yang masing-masing fokus pada 1 aksi visual utama, lengkap dengan narasi dan arahan audio.',
                proTip:
                  'Jangan memaksakan 1 prompt untuk seluruh video 30 detik — hasil jauh lebih stabil jika dipecah menjadi 4–5 klip pendek.',
              },
              {
                stepNumber: 2,
                title: 'Persetujuan Kamu: Cek Konsistensi Gaya & Hindari Teks Rumit',
                tool: 'Kamu (Persetujuan)',
                description:
                  'Periksa daftar prompt per shot dari AI Perencana. Pastikan tampilan karakter, palet warna, dan pencahayaan seragam di tiap shot, serta tidak memaksa AI menggambar teks panjang di dalam frame.',
                proTip:
                  'Jika butuh ketepatan teks/infografis angka tinggi, pertimbangkan beralih ke jalur Claude Code + Remotion atau Google Gemini Neon.',
              },
              {
                stepNumber: 3,
                title: 'Generate Klip per Shot di AI Video Generator Eksternal',
                tool: 'AI Video Generator (Google Flow / Runway / Kling)',
                description:
                  'Jalankan prompt satu per satu di aplikasi AI Video Generator eksternal (opsional: lampirkan gambar keyframe sebagai referensi gaya agar transisi antar shot lebih konsisten).',
                proTip:
                  'Simpan 1–2 variasi terbaik per shot dan cek apakah ada distorsi tangan, objek, atau teks sebelum lanjut ke shot berikutnya.',
              },
              {
                stepNumber: 4,
                title: 'Review Kualitas Klip, Urutan Cerita & Ekspor Final',
                tool: 'Kamu (Review & Ekspor)',
                description:
                  'Susun urutan klip hasil unduhan, cek keselarasan tempo visual dengan narasi/subtitle/audio, lalu verifikasi ketajaman rasio layar sebelum dipublikasikan.',
                proTip:
                  'Periksa batas kredit/kuota dan lisensi komersial pada aplikasi AI Video Generator yang kamu gunakan.',
              },
            ],
            promptTemplate: `Bertindaklah sebagai AI Video Director & Shot Planner (AI Perencana).

Saya ingin merancang rangkaian klip motion visual (animasi karakter 2D/3D, cerita visual ilustratif, explainer, atau promosi produk) menggunakan AI Video Generator eksternal (mis. Google Flow / Veo, Runway, atau Kling).

SPESIFIKASI PROYEK:
- Topik / Judul Cerita: [Topik / Judul Cerita]
- Ide & Isi Cerita: [Ide & Isi Cerita]
- Target Penonton: [Target Penonton]
- Gaya Animasi & Visual: [Gaya Animasi]
- Durasi Total & Rasio Layar: [Durasi] · [Rasio]
- Pesan Utama / Penutup: [Pesan Utama / Penutup]
- Referensi Visual (Opsional): [Referensi Visual (Opsional)]
- Palet Warna (Opsional): [Palet Warna (Opsional)]
- Detail Karakter / Narasi / Audio (Opsional): [Detail Karakter / Narasi / Audio (Opsional)]

ATURAN PENTING:
- Jika kolom opsional dikosongkan, susun karakter dan palet warna yang konsisten secara alami tanpa memaksakan elemen produk/brand bila topik ini bersifat cerita/edukasi.
- Hindari menaruh teks paragraf atau angka kecil di dalam prompt video karena model video generatif sering menghasilkan ejaan tidak rapi; pisahkan teks layar/subtitle sebagai catatan pascaproduksi.

HASILKAN PAKET PERENCANAAN SIAP REVIEW:
1. Pemecahan durasi total [Durasi] menjadi shot pendek (masing-masing 5–8 detik) agar sesuai batas generasi AI Video Generator.
2. Tabel Storyboard Lengkap per Shot:
   (No Shot | Durasi Klip | Visual Karakter & Aksi Utama | Gerakan Kamera & Transisi | Narasi / Dialog | Teks Layar & Subtitle Pendamping | Arahan Audio / SFX).
3. Titik Persetujuan: poin konsistensi karakter, cahaya, dan batasan alat yang harus saya cek sebelum membuat klip.
4. Rangkaian Prompt Generasi Video Siap Tempel per Shot (Bahasa Inggris deskriptif yang menjaga konsistensi gaya, karakter, dan rasio [Rasio]).`,
            defaultVariables: {
              'Topik / Judul Cerita': 'Mengapa penting memisahkan uang usaha dan uang pribadi?',
              'Ide & Isi Cerita': 'Karakter pemilik usaha kecil mengalami kesulitan mencatat pengeluaran karena uang usaha bercampur dengan uang pribadi.',
              'Target Penonton': 'Pemilik usaha pemula',
              'Gaya Animasi': 'Animasi karakter 2D dengan infografis sederhana',
              Durasi: '30 detik',
              Rasio: '9:16',
              'Pesan Utama / Penutup': 'Pisahkan pencatatan uang usaha dan uang pribadi.',
              'Referensi Visual (Opsional)': 'Ritme animasi karakter 2D ilustratif dengan transisi teks kinetik bersih (opsional)',
              'Palet Warna (Opsional)': 'Ungu lembut, putih bersih, dan aksen kuning hangat (opsional)',
              'Detail Karakter / Narasi / Audio (Opsional)': 'Karakter pemilik usaha kecil ekspresif, narasi bahasa Indonesia santai, subtitle singkat per kalimat, SFX bunyi koin dan transisi lembut',
            },
          },
        ],
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Pilih AI Pelaksana & Susun Storyboard di AI Perencana',
            tool: 'AI Perencana (ChatGPT / Gemini / Claude)',
            description:
              'Pilih salah satu jalur AI Pelaksana (Claude Code + Remotion, Google Gemini Neon, atau AI Video Generator), lalu susun konsep cerita dan storyboard bersama AI Perencana.',
            proTip:
              'Input formulir instruksi kamu tetap aman dan tidak hilang saat berganti jalur AI Pelaksana.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Senior Motion Graphic Director & Visual Storyteller (AI Perencana).

Buat konsep & storyboard motion graphic untuk topik [Topik / Judul Cerita] dengan isi cerita [Ide & Isi Cerita] bagi [Target Penonton]. Gunakan gaya [Gaya Animasi], durasi [Durasi], rasio [Rasio], pesan utama [Pesan Utama / Penutup], serta perhatikan referensi visual [Referensi Visual (Opsional)], palet warna [Palet Warna (Opsional)], dan detail karakter/narasi/audio [Detail Karakter / Narasi / Audio (Opsional)] jika diisi. Sertakan tabel storyboard per adegan, narasi/dialog, teks layar & subtitle, transisi, arahan SFX, titik persetujuan sebelum produksi, serta prompt eksekusi siap tempel untuk AI Pelaksana pilihan pengguna.`,
        defaultVariables: {
          'Topik / Judul Cerita': 'Mengapa penting memisahkan uang usaha dan uang pribadi?',
          'Ide & Isi Cerita': 'Karakter pemilik usaha kecil mengalami kesulitan mencatat pengeluaran karena uang usaha bercampur dengan uang pribadi.',
          'Target Penonton': 'Pemilik usaha pemula',
          'Gaya Animasi': 'Animasi karakter 2D dengan infografis sederhana',
          Durasi: '30 detik',
          Rasio: '9:16',
          'Pesan Utama / Penutup': 'Pisahkan pencatatan uang usaha dan uang pribadi.',
          'Referensi Visual (Opsional)': 'Ritme animasi karakter 2D ilustratif dengan transisi teks kinetik bersih (opsional)',
          'Palet Warna (Opsional)': 'Ungu lembut, putih bersih, dan aksen kuning hangat (opsional)',
          'Detail Karakter / Narasi / Audio (Opsional)': 'Karakter pemilik usaha kecil ekspresif, narasi bahasa Indonesia santai, subtitle singkat per kalimat, SFX bunyi koin dan transisi lembut',
        },
      },
      {
        id: 'explainer-fitur-saas',
        title: 'Animasi Penjelasan Fitur Aplikasi & Alur Produk (Motion UI)',
        subtitle:
          'Animasi antarmuka aplikasi, diagram alur & highlight fitur berbasis AI (rasio fleksibel)',
        description:
          'Ubah daftar fitur aplikasi atau layanan digital menjadi video penjelasan motion UI dengan alur Masalah → Animasi Antarmuka → Manfaat Terukur sesuai rasio dan durasi pilihan Anda tanpa perlu editor video manual.',
        difficulty: 'Menengah',
        estimatedTime: '35 menit',
        workflowMode: 'multi-tool',
        toolStack: [
          'Anda (Daftar Fitur & Tangkapan UI)',
          'AI Perencana (Claude / Gemini)',
          'AI Pelaksana (Claude + Remotion / AI Video Generator)',
        ],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'motion-ui-explainer',
          provenance: 'storyboard-concept',
          caption:
            'Storyboard & ilustrasi konsep alur 4 adegan animasi antarmuka aplikasi — bukan hasil render video otomatis PolaAI.',
          resolutionLabel: 'Storyboard Konsep UI',
          highlights: [
            'Adegan 01: Ilustrasi masalah pencatatan manual berubah rapi',
            'Adegan 02: Animasi fokus kursor & sorotan 3 fitur inti UI',
            'Adegan 03–04: Grafik dampak terukur + logo penutup bersih',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Siapkan Masalah Pengguna, 3 Fitur Inti, Rasio & Tangkapan Layar UI',
            tool: 'Anda (Persiapan Bahan)',
            description:
              'Catat 1 masalah utama yang diselesaikan aplikasi Anda, 3 fitur paling penting, rasio target (mis. 16:9 untuk web atau 9:16 untuk Reels), dan siapkan 2–3 tangkapan layar antarmuka (tanpa data pribadi nyata).',
            proTip:
              'Fokus pada maksimal 3 fitur utama agar durasi video tetap lega dan mudah dipahami penonton baru.',
          },
          {
            stepNumber: 2,
            title: 'Susun Naskah Narasi, Subtitle & Storyboard Motion UI di AI Perencana',
            tool: 'AI Perencana (Claude / Gemini)',
            description:
              'Tempel Master Prompt dari PolaAI ke Claude atau Gemini. Tunggu keluaran berupa naskah voiceover, arahan SFX, rincian adegan gerak komponen UI, subtitle (opsi highlight per kata), dan prompt spesifikasi untuk AI Pelaksana.',
            proTip:
              'Uji baca naskah narasi memakai fitur Text-to-Speech (TTS) di PolaAI untuk memastikan durasi bicara pas dengan target durasi Anda.',
          },
          {
            stepNumber: 3,
            title: 'Render Animasi UI & Transisi di AI Pelaksana',
            tool: 'Claude + Remotion / AI Video Generator',
            description:
              'Salin spesifikasi storyboard dari langkah 2 lalu tempel ke Claude + Remotion (untuk animasi UI vektor/React tajam) atau AI Video Generator yang mendukung gambar referensi layar aplikasi.',
            proTip:
              'Minta animasi gerak halus ("subtle push-in & clean card reveal") supaya tulisan di layar aplikasi tetap tajam dan tidak buram.',
          },
          {
            stepNumber: 4,
            title: 'Periksa Keterbacaan Teks UI, Subtitle & Resolusi Sebelum Simpan',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Putar pratinjau hasil render di layar laptop dan ponsel: pastikan ejaan label tombol UI tidak berubah, angka statistik jujur, dan teks penjelas terbaca jelas sebelum disimpan untuk situs atau presentasi.',
            proTip:
              'Jika video AI mengubah teks kecil pada antarmuka, gunakan Claude + Remotion berbasis komponen UI bersih agar setiap huruf 100% akurat.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Senior Motion UI Director (AI Perencana). Saya membutuhkan konsep & spesifikasi video animasi penjelasan fitur aplikasi (Motion UI) untuk [Nama Aplikasi].

Detail Produk & Format:
- Masalah Utama Pengguna: [Masalah Pengguna]
- 3 Fitur Unggulan: [Daftar Fitur]
- Gaya Narasi & Visual: [Gaya Bahasa]
- Rasio Layar & Durasi Target: [Rasio] · [Durasi]

Susun keluaran lengkap dalam Bahasa Indonesia:
1. Naskah Voiceover siap baca (tandai jeda napas dengan jelas) + rekomendasi efek suara (SFX) lembut untuk interaksi klik/transisi UI.
2. Rincian storyboard Motion UI per adegan: komponen antarmuka & grafik animatif apa yang tampil, titik sorotan kursor/zoom, transisi antar adegan, dan teks layar/subtitle (sertakan opsi highlight per kata).
3. Prompt spesifikasi animasi siap tempel untuk AI Pelaksana (Claude + Remotion atau AI Video Generator) sesuai rasio [Rasio] tanpa editor manual wajib.`,
        defaultVariables: {
          'Nama Aplikasi': 'KasirKilat Cloud',
          'Masalah Pengguna': 'Rekap penjualan harian antar cabang masih manual dan rawan selisih',
          'Daftar Fitur': 'Sinkronisasi stok real-time, laporan laba otomatis, notifikasi stok menipis',
          'Gaya Bahasa': 'Profesional hangat dan langsung pada solusi',
          Rasio: '16:9 (atau 9:16 untuk video vertikal)',
          Durasi: '45 detik',
        },
      },
    ],
  },
  {
    id: 'video-cinematic',
    pillarId: 'visual-video-audio',
    title: 'Video Cinematic',
    shortTitle: 'Video Cinematic',
    description:
      'Produksi iklan komersial sinematik dan film pendek realistis menggunakan kamera virtual Google Flow & Veo.',
    iconName: 'Film',
    accentTone: 'lilac',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Video Editor',
      'Motion Grafis',
      'IT Broadcast',
    ],
    samples: [
      {
        id: 'iklan-sinematik-produk',
        title: 'Iklan Sinematik Produk Realistis',
        subtitle: 'TVC komersial bergaya anamorphic dengan AI Perencana & Google Flow',
        description:
          'Alur praktis merancang bahasa kamera sinema di AI Perencana (Gemini) lalu mengeksekusi klip konsisten langsung di Google Flow — tanpa memerlukan editor manual wajib.',
        difficulty: 'Menengah',
        estimatedTime: '30 menit',
        workflowMode: 'multi-tool',
        toolStack: [
          'Anda (Foto Produk & Brief)',
          'AI Perencana (Gemini)',
          'AI Video Generator (Google Flow / Veo)',
        ],
        previewType: 'video',
        videoPreview: {
          thumbnailUrl: '/src/assets/images/video_cinematic_perfume_1795914624904.jpg',
          thumbnailAlt:
            'Storyboard konsep adegan sinematik botol parfum amber di atas batu basah',
          aspectRatio: '16:9',
          duration: '00:24',
          fps: '24 fps',
          resolution: '3840 × 2160',
          provenance: 'storyboard-concept',
          media: {
            type: 'storyboard',
            thumbnailUrl: '/src/assets/images/video_cinematic_perfume_1795914624904.jpg',
            thumbnailAlt:
              'Storyboard konsep adegan sinematik botol parfum amber di atas batu basah',
            aspectRatio: '16:9',
            duration: '00:24',
            fps: '24 fps',
            resolution: '3840 × 2160',
            provenance: 'storyboard-concept',
            note: 'Storyboard gambar diam untuk ilustrasi sudut kamera & alur 4 shot (bukan klip video yang diputar).',
            storyboard: [
              {
                timecode: '00:00 – 00:06',
                label: 'Establishing Mist',
                cameraNote: 'Slow dolly-in lensa 50mm anamorphic menembus kabut pagi',
                filterStyle: 'contrast(1.06) saturate(1.04)',
                objectPosition: '50% 45%',
              },
              {
                timecode: '00:06 – 00:12',
                label: 'Macro Water Ripple',
                cameraNote: 'Extreme close-up tetesan air jatuh membentuk riak konsentris',
                filterStyle: 'contrast(1.14) saturate(1.12)',
                objectPosition: '50% 68%',
              },
              {
                timecode: '00:12 – 00:18',
                label: 'Golden Rim Reveal',
                cameraNote: 'Orbit lambat 45° saat sinar matahari keemasan menyapu botol',
                filterStyle: 'sepia(0.1) contrast(1.1) brightness(1.04)',
                objectPosition: '52% 40%',
              },
              {
                timecode: '00:18 – 00:24',
                label: 'Hero Packshot',
                cameraNote: 'Static locked frame simetris dengan ruang bersih untuk tagline',
                filterStyle: 'contrast(1.08)',
                objectPosition: '50% 50%',
              },
            ],
          },
          storyboard: [
            {
              timecode: '00:00 – 00:06',
              label: 'Establishing Mist',
              cameraNote: 'Slow dolly-in lensa 50mm anamorphic menembus kabut pagi',
              filterStyle: 'contrast(1.06) saturate(1.04)',
              objectPosition: '50% 45%',
            },
            {
              timecode: '00:06 – 00:12',
              label: 'Macro Water Ripple',
              cameraNote: 'Extreme close-up tetesan air jatuh membentuk riak konsentris',
              filterStyle: 'contrast(1.14) saturate(1.12)',
              objectPosition: '50% 68%',
            },
            {
              timecode: '00:12 – 00:18',
              label: 'Golden Rim Reveal',
              cameraNote: 'Orbit lambat 45° saat sinar matahari keemasan menyapu botol',
              filterStyle: 'sepia(0.1) contrast(1.1) brightness(1.04)',
              objectPosition: '52% 40%',
            },
            {
              timecode: '00:18 – 00:24',
              label: 'Hero Packshot',
              cameraNote: 'Static locked frame simetris dengan ruang bersih untuk tagline',
              filterStyle: 'contrast(1.08)',
              objectPosition: '50% 50%',
            },
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Susun Shot List & Prompt Kamera di AI Perencana (Gemini)',
            tool: 'PolaAI → Gemini (AI Perencana)',
            description:
              'Buka Master Prompt Builder di PolaAI, isi detail produk dan suasana cahaya, klik "Salin Prompt", lalu tempel ke Gemini untuk mendapatkan 4 shot berurutan lengkap dengan lensa, gerak kamera, dan pencahayaan.',
            proTip:
              'Selalu deskripsikan fisika elemen alam (kabut, riak air, partikel cahaya) agar hasil generasi terlihat fotorealistis.',
          },
          {
            stepNumber: 2,
            title: 'Generate Klip Konsisten & Audio Langsung di Google Flow',
            tool: 'Google Flow / Veo (AI Video Generator)',
            description:
              'Buka Google Flow, unggah foto produk asli sebagai bahan (Ingredients to Video), lalu tempel prompt tiap shot dari Gemini secara berurutan di Scene Builder termasuk arahan suara foley/ambien langsung dari AI.',
            proTip:
              'Gunakan frame terakhir Shot 1 sebagai start-frame Shot 2 untuk transisi kamera mulus tanpa potong patah.',
          },
          {
            stepNumber: 3,
            title: 'Review Akurasi Label Produk, Resolusi & Konsistensi Warna',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Putar ulang 4 shot yang dihasilkan: periksa apakah bentuk botol, ejaan label, warna, dan rasio sudah konsisten serta bebas artefak aneh sebelum mengunduh klip final.',
            proTip:
              'Jika teks kecil di kemasan meleset saat kamera bergerak cepat, ulangi shot terakhir dengan instruksi "static locked camera, preserve exact label".',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Director of Photography (DoP) iklan komersial kelas internasional.

Saya akan membuat iklan sinematik realistis menggunakan Google Flow untuk produk [Nama Produk] dengan nuansa [Mood & Pencahayaan] di latar [Lokasi Adegan].

Buatkan:
1. Konsep cerita visual 4 shot berdurasi total 24 detik (masing-masing 6 detik).
2. Untuk setiap shot, tulis prompt siap salin untuk Google Flow / Veo (Bahasa Inggris sinematik) yang mencakup:
   - Subject & Material Texture (jaga bentuk dan label produk asli)
   - Camera Movement & Focal Length (mis. 50mm anamorphic, slow dolly-in)
   - Lighting & Atmosphere ([Mood & Pencahayaan])
   - Color Palette, 24fps cinematic motion, serta arahan audio foley & ambien bawaan untuk audiens [Target Pasar].
3. Checklist pengecekan kualitas hasil render (fidelitas kemasan, konsistensi warna, dan resolusi).`,
        defaultVariables: {
          'Nama Produk': 'Parfum Ekstrak Kayu Gaharu "Aurum"',
          'Mood & Pencahayaan': 'Golden hour dramatis, rim light hangat, kabut tipis',
          'Lokasi Adegan': 'Batu basalt basah di tepi aliran air hutan tropis',
          'Target Pasar': 'Pencinta wewangian niche premium Indonesia',
        },
      },
      {
        id: 'film-pendek-brand-story',
        title: 'Film Pendek Brand Storytelling',
        subtitle: 'Narasi emosional 3 babak dengan konsistensi karakter di Google Flow',
        description:
          'Bangun narasi merek yang menyentuh emosi audiens menggunakan konsistensi karakter & lingkungan di Google Flow tanpa perlu editor manual wajib.',
        difficulty: 'Lanjutan',
        estimatedTime: '45 menit',
        workflowMode: 'multi-tool',
        toolStack: [
          'Anda (Nilai Brand & Cerita)',
          'AI Perencana (Gemini)',
          'AI Video Generator (Google Flow / Veo)',
        ],
        previewType: 'video',
        videoPreview: {
          thumbnailUrl: '',
          thumbnailAlt: 'Belum ada video referensi khusus Film Pendek Brand Storytelling',
          aspectRatio: '16:9',
          provenance: 'unavailable',
          media: {
            type: 'none',
            title: 'Film Pendek Brand Storytelling',
            provenance: 'unavailable',
            reason:
              'Video contoh khusus brand storytelling belum tersedia. Kamu tetap dapat menggunakan alur 3 babak dan Master Prompt di panduan ini sebagai kerangka produksi.',
          },
          storyboard: [],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Susun Character Anchor & Naskah 3 Babak di AI Perencana',
            tool: 'PolaAI → Gemini (AI Perencana)',
            description:
              'Buka Master Prompt Builder di PolaAI, isi profil tokoh, latar tempat, dan nilai brand, lalu salin prompt ke Gemini untuk membuat "Character Anchor" identik dan urutan 6 shot cerita.',
            proTip:
              'Simpan satu paragraf Character Anchor (usia, pakaian, warna kulit, pencahayaan) yang ditempel ulang identik di awal setiap shot.',
          },
          {
            stepNumber: 2,
            title: 'Produksi Adegan Berurutan di Google Flow Scene Builder',
            tool: 'Google Flow / Veo (AI Video Generator)',
            description:
              'Buka Google Flow, kunci aset karakter dan lokasi memakai fitur Ingredients/Scene Builder, lalu render adegan per 6–8 detik secara berurutan lengkap dengan ambien suara lembut.',
            proTip:
              'Hindari perubahan kostum atau waktu hari secara mendadak dalam satu rangkaian agar konsistensi wajah tetap terjaga.',
          },
          {
            stepNumber: 3,
            title: 'Review Konsistensi Karakter, Narasi & Lisensi Aset',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Tonton seluruh rangkaian shot dari awal hingga akhir: cek apakah wajah tokoh konsisten, tidak ada distorsi tangan/teks, dan suasana audio sesuai emosi merek sebelum mengunduh dan membagikan.',
            proTip:
              'Jika salah satu shot menampilkan wajah yang bergeser, cukup render ulang 1 shot tersebut menggunakan frame referensi dari shot sebelumnya.',
          },
        ],
        promptTemplate: `Rancang treatment film pendek brand storytelling berdurasi 40 detik untuk brand [Nama Brand].

Konteks Cerita:
- Nilai Utama Brand: [Nilai Brand]
- Tokoh Utama: [Profil Tokoh]
- Latar Budaya / Tempat: [Latar Tempat]
- Tagline Penutup: [Tagline Brand]

Hasilkan:
1. "Character & Environment Anchor" (Bahasa Inggris) agar tampilan karakter dan lokasi konsisten di Google Flow.
2. Struktur 3 Babak (6 shot) lengkap dengan prompt kamera Google Flow / Veo (Bahasa Inggris), arahan ambien audio, dan narasi puitis Bahasa Indonesia.
3. Checklist QA konsistensi karakter, pencahayaan, dan ritme emosi sebelum menyimpan hasil.`,
        defaultVariables: {
          'Nama Brand': 'Kopi Lereng Nusantara',
          'Nilai Brand': 'Kemitraan adil bersama petani kopi lokal generasi kedua',
          'Profil Tokoh': 'Perajin sangrai kopi muda usia 29 tahun mengenakan celemek kanvas cokelat',
          'Latar Tempat': 'Kebun kopi berkabut Kintamani hingga kedai kopi kayu hangat',
          'Tagline Brand': 'Setiap Tegukan Menyimpan Perjalanan Panjang',
        },
      },
      {
        id: 'short-movie-cinematic',
        title: 'Short Movie Cinematic',
        subtitle:
          'Rancang film pendek sinematik bergaya layar lebar untuk cerita fiksi, drama, epik, atau fantasi',
        description:
          'Panduan lengkap merancang film pendek sinematik berbasis cerita murni (tanpa terikat produk atau iklan). Mulai dari penyusunan treatment, Character & Environment Anchor, hingga breakdown prompt per adegan di AI Perencana sebelum dieksekusi bertahap di Google Flow / Veo atau AI video generator yang kompatibel.',
        difficulty: 'Lanjutan',
        estimatedTime: '45–60 menit',
        workflowMode: 'multi-role',
        toolStack: [
          'AI Perencana (ChatGPT / Claude / Gemini)',
          'Anda (Review & Persetujuan)',
          'AI Video Generator (Google Flow / Veo atau Tool Video AI Kompatibel)',
        ],
        previewType: 'video',
        videoPreview: {
          thumbnailUrl: '/media/film-pendek-thumbnail.png',
          thumbnailAlt: 'Thumbnail Short Movie Cinematic — Video Referensi Eksternal',
          aspectRatio: '16:9',
          provenance: 'external-reference',
          media: {
            type: 'google-drive',
            fileId: '18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q',
            url: 'https://drive.google.com/file/d/18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q/view',
            title: 'Short Movie Cinematic',
            sourcePlatform: 'Google Drive',
            thumbnailUrl: '/media/film-pendek-thumbnail.png',
            aspectRatio: '16:9',
            provenance: 'external-reference',
            note: 'Video referensi eksternal Short Movie Cinematic dari Google Drive; bukan hasil generate website PolaAI.',
          },
          storyboard: [],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Isi Brief Cerita & Jalankan Master Prompt di AI Perencana',
            tool: 'ChatGPT / Claude / Gemini (AI Perencana)',
            description:
              'Lengkapi detail cerita pada Prompt Builder (judul, genre, sinopsis, karakter utama, latar, suasana visual, durasi, rasio, dialog, dan gaya audio), lalu salin instruksi ke AI Perencana untuk menyusun treatment 14 poin dan breakdown adegan.',
            proTip:
              'Jika kamu punya referensi gaya film atau lukisan tertentu, cantumkan pada kolom Referensi Visual agar arahan lensa dan pencahayaan jauh lebih presisi.',
          },
          {
            stepNumber: 2,
            title: 'Review & Setujui Rencana Cerita, Character Anchor & Shot List',
            tool: 'Anda (Gate Persetujuan)',
            description:
              'Periksa kesesuaian alur cerita, konsistensi ciri fisik karakter (Character Anchor), transisi antaradegan, dan panjang tiap klip. Minta AI Perencana merevisi bagian yang kurang pas sebelum meminta paket prompt eksekusi final.',
            proTip:
              'Pastikan setiap adegan berdurasi 5–8 detik dengan 1 aksi utama yang jelas agar hasil render video AI tidak cepat pecah atau berubah bentuk.',
          },
          {
            stepNumber: 3,
            title: 'Eksekusi Bertahap per Adegan di AI Video Generator',
            tool: 'Google Flow / Veo atau AI Video Generator Kompatibel',
            description:
              'Film pendek berdurasi panjang umumnya tidak dihasilkan dalam satu kali permintaan. Render tiap adegan secara bertahap (multi-scene) di Google Flow / Veo atau tool video AI pilihanmu sambil mempertahankan Character & Environment Anchor yang sama.',
            proTip:
              'Gunakan frame akhir dari adegan sebelumnya sebagai referensi visual (image-to-video / scene extend) saat berpindah shot agar warna dan wajah tetap seragam.',
          },
          {
            stepNumber: 4,
            title: 'Rangkai Adegan, Cek Audio & Kualitas Akhir',
            tool: 'Anda (QA & Finalisasi)',
            description:
              'Tonton urutan adegan secara menyeluruh: pastikan kontinuitas kostum, pencahayaan, ritme emosi, suara ambien/musik, dan keterbacaan dialog/narasi sudah solid sebelum diekspor atau dibagikan.',
            proTip:
              'Bila satu klip mengalami distorsi gerak atau ekspresi, cukup render ulang klip tersebut menggunakan variasi seed atau kalimat aksi yang lebih sederhana.',
          },
        ],
        prompts: [
          {
            id: 'short-movie-cinematic-kickoff',
            title: 'Instruksi Awal — Perencana Short Movie Cinematic (14 Poin)',
            intent:
              'Menyusun treatment film pendek sinematik lengkap, Character & Environment Anchor, shot list multi-adegan, dan paket prompt eksekusi video AI dengan gate persetujuan.',
            kind: 'kickoff',
            template: `Bertindaklah sebagai Sutradara Film Pendek, Sinematografer, dan AI Video Planner profesional. Rancang paket perencanaan lengkap untuk film pendek sinematik berdasarkan brief berikut:

BRIEF CERITA:
- Judul / Tema Cerita: [Judul / Tema Cerita]
- Genre: [Genre]
- Sinopsis / Ide Cerita: [Sinopsis / Ide Cerita]
- Karakter Utama: [Karakter Utama]
- Latar Tempat & Waktu: [Latar Tempat & Waktu]
- Suasana Visual: [Suasana Visual]
- Durasi Target: [Durasi Target]
- Rasio Video: [Rasio Video]
- Dialog / Narasi: [Dialog / Narasi]
- Gaya Audio: [Gaya Audio]
- Referensi Visual (Opsional): [Referensi Visual (Opsional)]

TAHAP 1 — RENCANA PRODUKSI 14 POIN (WAJIB DISUSUN LENGKAP SEBELUM EKSEKUSI):
1. Logline & Premis Emosional (1–2 kalimat kuat yang merangkum konflik dan taruhan cerita).
2. Struktur Cerita 3 Babak (Pembuka / Konflik / Klimaks & Penutup) sesuai [Durasi Target].
3. Character Anchor Konsisten (deskripsi fisik detail, usia, kostum, properti khas, dan ekspresi inti dalam Bahasa Indonesia & ringkasan Bahasa Inggris agar identitas karakter tidak berubah antaradegan).
4. Environment & World Anchor (arsitektur, cuaca, waktu hari, elemen latar depan/belakang, dan atmosfer lokasi).
5. Palet Warna & Arahan Pencahayaan (key light, rim light, kontras, dan tone warna sesuai [Suasana Visual]).
6. Bahasa Kamera & Lensa (jenis lensa, depth of field, pergerakan kamera khas seperti slow dolly, tracking shot, atau wide establishing shot untuk rasio [Rasio Video]).
7. Breakdown Adegan Multi-Scene (pecah film menjadi segmen 5–8 detik yang realistis untuk produksi video AI bertahap; cantumkan nomor adegan, durasi, tujuan naratif, dan aksi utama).
8. Strategi Kontinuitas Antaradegan (bagaimana menjaga kesinambungan pose, pencahayaan, arah pandangan, dan transisi dari satu klip ke klip berikutnya).
9. Naskah Dialog / Narasi & Pacing (penempatan kalimat atau jeda hening sesuai [Dialog / Narasi] tanpa membuat adegan terburu-buru).
10. Arahan Audio, Foley & Musik Latar (rincian efek suara lingkungan, foley, dan dinamika skor sesuai [Gaya Audio]).
11. Draf Prompt Eksekusi per Adegan untuk Google Flow / Veo atau Tool Video AI Kompatibel (tulis dalam Bahasa Inggris sinematik yang spesifik: Subject Anchor, Action, Environment, Camera Movement, Lighting, Aspect Ratio [Rasio Video], dan Audio Cue).
12. Alternatif Pengambilan Gambar Bila Terjadi Distorsi AI (opsi shot cadangan seperti over-the-shoulder, silhouette, atau detail insert shot bila wajah/tangan sulit konsisten).
13. Catatan Produksi Multi-Scene & Perakitan (jelaskan secara realistis urutan render bertahap dan penyatuan klip karena film pendek umumnya dibuat per adegan, bukan 1 kali generate).
14. Checklist Quality Assurance Sebelum Final (kontinuitas karakter, arah cahaya, ritme emosi, sinkronisasi audio, dan bebas artefak visual).

ATURAN GATE PERSETUJUAN (WAJIB):
- Sajikan poin 1 sampai 10 terlebih dahulu bersama ringkasan daftar adegan, lalu BERHENTI dan tanyakan persetujuan atau revisi saya sebelum menyusun paket final prompt eksekusi lengkap (poin 11–14) untuk semua adegan.
- Jangan mengarang detail cerita yang bertentangan dengan brief; bila ada bagian brief yang kosong atau ambigu, ajukan maksimal 3 pertanyaan klarifikasi singkat.`,
            variables: [
              {
                name: 'Judul / Tema Cerita',
                controlType: 'text',
                placeholder:
                  'Contoh: Penjaga Mercusuar Terakhir di Tengah Badai Senja',
              },
              {
                name: 'Genre',
                controlType: 'select',
                allowCustomOption: true,
                options: [
                  {
                    value: 'Petualangan / Epik',
                    label: { id: 'Petualangan / Epik', en: 'Adventure / Epic' },
                  },
                  {
                    value: 'Drama Emosional',
                    label: { id: 'Drama Emosional', en: 'Emotional Drama' },
                  },
                  {
                    value: 'Fantasi Sinematik',
                    label: { id: 'Fantasi Sinematik', en: 'Cinematic Fantasy' },
                  },
                  {
                    value: 'Sci-Fi / Futuristik',
                    label: { id: 'Sci-Fi / Futuristik', en: 'Sci-Fi / Futuristic' },
                  },
                  {
                    value: 'Thriller / Misteri',
                    label: { id: 'Thriller / Misteri', en: 'Thriller / Mystery' },
                  },
                  {
                    value: 'Slice of Life',
                    label: { id: 'Slice of Life', en: 'Slice of Life' },
                  },
                ],
                placeholder: 'Pilih genre film pendek',
              },
              {
                name: 'Sinopsis / Ide Cerita',
                controlType: 'textarea',
                multiline: true,
                placeholder:
                  'Contoh: Seorang pengembara muda melintasi padang berkabut bersama rekannya untuk menyalakan kembali menara suar kuno sebelum malam tiba.',
              },
              {
                name: 'Karakter Utama',
                controlType: 'textarea',
                multiline: true,
                placeholder:
                  'Contoh: Anak laki-laki berusia 8 tahun berjubah merah tua dan zirah perunggu berukir singa, berwajah teguh dan penuh tekad.',
              },
              {
                name: 'Latar Tempat & Waktu',
                controlType: 'text',
                placeholder:
                  'Contoh: Dataran berdebu di kaki gunung berkabut saat senja badai berawan gelap dengan percikan bara api',
              },
              {
                name: 'Suasana Visual',
                controlType: 'select',
                allowCustomOption: true,
                options: [
                  {
                    value: 'Epik, dramatis, kontras tinggi dengan cahaya senja keemasan',
                    label: {
                      id: 'Epik & Dramatis (Senja Keemasan)',
                      en: 'Epic & Dramatic (Golden Dusk)',
                    },
                  },
                  {
                    value: 'Hangat golden hour & puitis realistis',
                    label: {
                      id: 'Hangat Golden Hour & Puitis',
                      en: 'Warm Golden Hour & Poetic',
                    },
                  },
                  {
                    value: 'Gelap, berkabut & atmosferik (moody noir)',
                    label: {
                      id: 'Gelap & Atmosferik (Moody Noir)',
                      en: 'Dark & Atmospheric (Moody Noir)',
                    },
                  },
                  {
                    value: 'Natural sinematik bergaya film dokumenter',
                    label: {
                      id: 'Natural Realistis Sinematik',
                      en: 'Natural Cinematic Realism',
                    },
                  },
                  {
                    value: 'Futuristik neon dengan refleksi hujan malam',
                    label: {
                      id: 'Futuristik Neon & Hujan Malam',
                      en: 'Futuristic Neon & Night Rain',
                    },
                  },
                ],
                placeholder: 'Pilih suasana visual utama',
              },
              {
                name: 'Durasi Target',
                controlType: 'select',
                allowCustomOption: true,
                options: [
                  {
                    value: '30–45 detik (5–6 adegan)',
                    label: {
                      id: '30–45 detik (5–6 adegan)',
                      en: '30–45 seconds (5–6 scenes)',
                    },
                  },
                  {
                    value: '60–90 detik (8–12 adegan)',
                    label: {
                      id: '60–90 detik (8–12 adegan)',
                      en: '60–90 seconds (8–12 scenes)',
                    },
                  },
                  {
                    value: '2–3 menit (14–20 adegan bertahap)',
                    label: {
                      id: '2–3 menit (14–20 adegan bertahap)',
                      en: '2–3 minutes (14–20 staged scenes)',
                    },
                  },
                ],
                placeholder: 'Pilih perkiraan durasi film pendek',
              },
              {
                name: 'Rasio Video',
                controlType: 'radio',
                options: [
                  {
                    value: '16:9 (Layar Lebar)',
                    label: { id: '16:9 (Layar Lebar)', en: '16:9 (Widescreen)' },
                  },
                  {
                    value: '9:16 (Vertikal)',
                    label: { id: '9:16 (Vertikal)', en: '9:16 (Vertical)' },
                  },
                  {
                    value: '2.39:1 (Cinemascope)',
                    label: {
                      id: '2.39:1 (Cinemascope)',
                      en: '2.39:1 (Cinemascope)',
                    },
                  },
                ],
              },
              {
                name: 'Dialog / Narasi',
                controlType: 'textarea',
                multiline: true,
                placeholder:
                  'Contoh: Tanpa dialog panjang — hanya 2 baris narasi pembuka dan 1 kalimat penutup yang tegas dengan jeda hening dramatis.',
              },
              {
                name: 'Gaya Audio',
                controlType: 'select',
                allowCustomOption: true,
                options: [
                  {
                    value: 'Skor orkestra epik, perkusi dalam, dan foley langkah serta angin',
                    label: {
                      id: 'Skor Orkestra Epik + Foley Sinematik',
                      en: 'Epic Orchestral Score + Cinematic Foley',
                    },
                  },
                  {
                    value: 'Piano lembut, strings hangat, dan suara alam realistis',
                    label: {
                      id: 'Piano Lembut + Ambien Realistis',
                      en: 'Soft Piano + Realistic Ambience',
                    },
                  },
                  {
                    value: 'Synth atmosferik rendah dan sound design penuh ketegangan',
                    label: {
                      id: 'Synth Atmosferik & Sound Design Tegang',
                      en: 'Atmospheric Synth & Tense Sound Design',
                    },
                  },
                  {
                    value: 'Minimalis fokus pada suara lingkungan dan jeda hening',
                    label: {
                      id: 'Minimalis Fokus Ambien & Dialog',
                      en: 'Minimalist Ambience & Dialogue Focus',
                    },
                  },
                ],
                placeholder: 'Pilih arahan audio dan musik latar',
              },
              {
                name: 'Referensi Visual (Opsional)',
                controlType: 'text',
                placeholder:
                  'Contoh: Lensa anamorphic 35mm, partikel debu & bara di udara, gradasi warna amber-teal bergaya film epik kolosal',
              },
            ],
            defaultVariables: {
              'Judul / Tema Cerita': 'Panji Fajar di Lembah Bara',
              Genre: 'Petualangan / Epik',
              'Sinopsis / Ide Cerita':
                'Seorang pemimpin muda memimpin barisan penjelajah melintasi dataran berdebu di tengah langit badai untuk mengangkat panji perdamaian di puncak bukit sebelum matahari terbenam.',
              'Karakter Utama':
                'Anak laki-laki berusia 7–8 tahun berambut pendek gelap, mengenakan zirah perunggu klasik berukir emblem singa dan jubah merah marun yang berkibar, memegang tongkat panji merah dengan tatapan teguh.',
              'Latar Tempat & Waktu':
                'Padang terbuka berdebu dengan asap tipis, percikan bara hangat, dan langit awan badai keemasan menjelang senja',
              'Suasana Visual':
                'Epik, dramatis, kontras tinggi dengan cahaya senja keemasan',
              'Durasi Target': '60–90 detik (8–12 adegan)',
              'Rasio Video': '16:9 (Layar Lebar)',
              'Dialog / Narasi':
                'Narasi suara rendah di pembuka ("Ketika kabut menutup arah, keberanian menjadi kompas terakhir") dan penutup singkat tanpa dialog padat.',
              'Gaya Audio':
                'Skor orkestra epik, perkusi dalam, dan foley langkah serta angin',
              'Referensi Visual (Opsional)':
                'Sinematografi lensa 35mm anamorphic, gerak kamera slow dolly-in, kedalaman ruang film layar lebar, partikel debu bercahaya',
            },
            status: 'published',
          },
        ],
        promptTemplate: '',
        defaultVariables: {
          'Judul / Tema Cerita': 'Panji Fajar di Lembah Bara',
          Genre: 'Petualangan / Epik',
          'Sinopsis / Ide Cerita':
            'Seorang pemimpin muda memimpin barisan penjelajah melintasi dataran berdebu di tengah langit badai untuk mengangkat panji perdamaian di puncak bukit sebelum matahari terbenam.',
          'Karakter Utama':
            'Anak laki-laki berusia 7–8 tahun berambut pendek gelap, mengenakan zirah perunggu klasik berukir emblem singa dan jubah merah marun yang berkibar, memegang tongkat panji merah dengan tatapan teguh.',
          'Latar Tempat & Waktu':
            'Padang terbuka berdebu dengan asap tipis, percikan bara hangat, dan langit awan badai keemasan menjelang senja',
          'Suasana Visual':
            'Epik, dramatis, kontras tinggi dengan cahaya senja keemasan',
          'Durasi Target': '60–90 detik (8–12 adegan)',
          'Rasio Video': '16:9 (Layar Lebar)',
          'Dialog / Narasi':
            'Narasi suara rendah di pembuka ("Ketika kabut menutup arah, keberanian menjadi kompas terakhir") dan penutup singkat tanpa dialog padat.',
          'Gaya Audio':
            'Skor orkestra epik, perkusi dalam, dan foley langkah serta angin',
          'Referensi Visual (Opsional)':
            'Sinematografi lensa 35mm anamorphic, gerak kamera slow dolly-in, kedalaman ruang film layar lebar, partikel debu bercahaya',
        },
      },
    ],
  },
  {
    id: 'jingle-musik',
    pillarId: 'visual-video-audio',
    title: 'Jingle & Musik',
    shortTitle: 'Jingle & Musik',
    description:
      'Ciptakan jingle iklan yang langsung menempel di telinga dan musik latar orisinal bebas hak cipta dengan Google Flow Music.',
    iconName: 'Music2',
    accentTone: 'rose',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Copywriter & Strategist',
      'Video Editor',
      'IT Broadcast',
    ],
    samples: [
      {
        id: 'jingle-brand-iklan',
        title: 'Jingle Brand Iklan 15–30 Detik',
        subtitle: 'Komposisi jingle ceria & tagline mudah diingat via Google Flow Music',
        description:
          'Rancang struktur lirik pendek berima, spesifikasi BPM dan instrumen di Gemini, lalu produksi musik utuh bebas royalti dengan Google Flow Music / Suno.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini', 'Google Flow Music', 'CapCut / Audacity'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'audio-jingle',
          caption: 'Pratinjau struktur aransemen jingle 30 detik lengkap dengan BPM, kunci nada, dan segmen hook.',
          resolutionLabel: 'Audio Master 48kHz',
          highlights: [
            'Lirik hook berima 4 baris yang langsung menyebut nama brand dua kali',
            'Prompt genre, instrumen, dan tempo BPM siap pakai di Google Flow Music',
            'Mastering volume -14 LUFS aman untuk Reels, TikTok, dan radio lokal',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Susun Lirik Hook Pendek & Spesifikasi Aransemen',
            tool: 'Gemini',
            description:
              'Buat lirik padat 20–30 kata berima sederhana dengan penekanan pada nama brand dan manfaat utama, plus tag struktur `[Intro]`, `[Chorus]`, `[Outro Tagline]`.',
            proTip:
              'Pastikan suku kata per baris seimbang (mis. 6–8 suku kata) agar melodi AI terdengar natural dan tidak terburu-buru.',
          },
          {
            stepNumber: 2,
            title: 'Generate Variasi Musik & Vokal',
            tool: 'Google Flow Music',
            description:
              'Masukkan style prompt (genre, instrumen utama, BPM, mood vokal) bersama lirik terstruktur untuk menghasilkan 3–4 kandidat aransemen.',
            proTip:
              'Tambahkan kata kunci "clean commercial mix, bright acoustic guitar, punchy claps, catchy vocal hook" untuk kualitas iklan profesional.',
          },
          {
            stepNumber: 3,
            title: 'Potong Stinger 5 Detik & Normalisasi Audio',
            tool: 'CapCut / Audacity',
            description:
              'Ambil versi terbaik, potong juga versi audio logo 5 detik untuk penutup video, lalu ratakan loudness ke -14 LUFS.',
            proTip:
              'Simpan versi instrumental (tanpa vokal) sebagai musik latar saat presenter berbicara di video lain.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Commercial Music Producer & Jingle Writer Indonesia.

Buatkan konsep, lirik, dan prompt produksi Google Flow Music untuk jingle iklan [Nama Brand] berdurasi [Durasi Jingle].

Detail Kampanye:
- Genre Musik Utama: [Genre Musik]
- Instrumen Utama: [Instrumen]
- Mood & Emosi Musik: [Mood Musik]
- Pesan / Tagline Wajib: [Tagline Brand]
- Target Pendengar: [Target Audiens]

Susun output lengkap:
1. 2 opsi lirik jingle Bahasa Indonesia berima ringan (maks 30 kata) lengkap dengan penanda [Intro], [Hook], [Tagline].
2. Prompt style teknis (Bahasa Inggris) siap tempel untuk Google Flow Music mencakup Genre, BPM, Key, Instruments, Vocal Tone, dan Mixing Style.
3. Saran potongan stinger 5 detik untuk penutup video iklan.`,
        defaultVariables: {
          'Nama Brand': 'Kopi Pagi Nusantara',
          'Durasi Jingle': '30 detik',
          'Genre Musik': 'Akustik',
          Instrumen: 'Gitar, Piano',
          'Mood Musik': 'Ceria',
          'Tagline Brand': 'Mulai harimu penuh rasa bersama Kopi Pagi',
          'Target Audiens': 'Karyawan muda dan mahasiswa usia 19–35 tahun',
        },
      },
      {
        id: 'bgm-podcast-broadcast',
        title: 'Musik Latar (BGM) Podcast & Siaran',
        subtitle: 'Instrumental loop halus bebas klaim hak cipta untuk konten panjang',
        description:
          'Produksi musik latar instrumental yang nyaman di telinga tanpa mengganggu frekuensi vokal pembicara untuk podcast, YouTube, dan siaran live.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        toolStack: ['Gemini', 'Google Flow Music', 'OBS / CapCut'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'audio-jingle',
          caption: 'Pratinjau profil frekuensi BGM instrumental dengan ruang vokal bersih (voice-friendly EQ).',
          resolutionLabel: 'Instrumental Loop',
          highlights: [
            'Bebas vokal & instrumen lead tajam agar tidak bertabrakan dengan suara host',
            'Tersedia 3 segmen: Bumper Pembuka, Bed Loop Tenang, dan Bumper Penutup',
            '100% aman dari klaim Content ID saat siaran langsung atau unggah YouTube',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Tetapkan Atmosfer & Batasan Frekuensi Vokal',
            tool: 'Gemini',
            description:
              'Rumuskan prompt instrumental yang menghindari gitar distorsi atau synth melengking di area 1kHz–4kHz agar suara narator tetap dominan.',
            proTip:
              'Selalu sertakan instruksi "no vocals, instrumental only, subtle steady groove, warm low-mid texture".',
          },
          {
            stepNumber: 2,
            title: 'Generate Paket 3 Track di Google Flow Music',
            tool: 'Google Flow Music',
            description:
              'Hasilkan 1 intro bumper (10 detik), 1 background bed tenang (2 menit), dan 1 outro penutup memakai kunci nada yang seragam.',
            proTip:
              'Gunakan BPM antara 85–102 untuk podcast diskusi agar terasa santai namun tetap energik.',
          },
          {
            stepNumber: 3,
            title: 'Pasang Auto-Ducking di Mixer Siaran / Editor',
            tool: 'OBS / CapCut',
            description:
              'Turunkan volume BGM ke -22 dB hingga -26 dB di bawah suara pembicara dan aktifkan compressor sidechain ringan.',
            proTip:
              'Uji dengarkan memakai speaker ponsel biasa dan earphone untuk memastikan musik latar tidak menenggelamkan suara.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Audio Director untuk program siaran & podcast profesional.

Rancang paket musik latar (BGM) instrumental bebas hak cipta untuk program [Nama Program] bertema [Topik Program].

Preferensi Audio:
- Nuansa Emosi: [Nuansa Audio]
- Tempo (BPM): [Tempo BPM]
- Instrumen Pilihan: [Instrumen]

Hasilkan:
1. 3 prompt terpisah (Bahasa Inggris) untuk Google Flow Music: Intro Bumper (10 detik), Background Bed Loop (tenang di belakang vokal), dan Outro Bumper.
2. Panduan pengaturan level dB dan EQ sederhana (potong frekuensi vokal) untuk OBS / CapCut.`,
        defaultVariables: {
          'Nama Program': 'Obrolan Teknologi & Bisnis Mingguan',
          'Topik Program': 'Wawancara pendiri startup, tren AI, dan produktivitas kerja',
          'Nuansa Audio': 'Modern, cerdas, hangat, tidak mengganggu percakapan',
          'Tempo BPM': '94 BPM',
          Instrumen: 'Rhodes piano hangat, bass lembut, lo-fi percussion tipis',
        },
      },
    ],
  },
  {
    id: 'edit-photo',
    pillarId: 'visual-video-audio',
    title: 'Edit Photo',
    shortTitle: 'Edit Photo',
    description:
      'Retouch profesional, penggantian latar studio, dan color grading editorial tanpa kehilangan tekstur asli objek.',
    iconName: 'SlidersHorizontal',
    accentTone: 'lavender',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Desain Grafis',
      'Fotografer',
      'Video Editor',
    ],
    samples: [
      {
        id: 'retouch-katalog-kopi',
        title: 'Retouch Foto Produk Studio & Katalog Komersial',
        subtitle: 'Transformasi foto produk apa pun menjadi visual katalog komersial yang bersih dan konsisten',
        description:
          'Alur edit foto produk berbasis tujuan: perbaiki pencahayaan datar, rapikan latar studio, dan jaga akurasi teks kemasan untuk berbagai jenis produk komersial.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        toolStack: [
          'Anda (Foto Produk Mentah)',
          'AI Perencana (Gemini / ChatGPT)',
          'AI Photo Editor (Eksekusi Foto)',
        ],
        previewType: 'before-after',
        beforeAfter: {
          imageUrl: '/src/assets/images/photo_edit_product_1795914623419.jpg',
          imageAlt: 'Perbandingan sebelum dan sesudah retouch foto produk kopi Nusantara Cold Brew',
          beforeLabel: 'Sebelum (Raw)',
          afterLabel: 'Sesudah (Studio Edit)',
          beforeFilter: 'saturate(0.38) contrast(0.84) brightness(0.92) hue-rotate(-14deg)',
          afterFilter: 'saturate(1.12) contrast(1.08) brightness(1.03)',
          beforeTransform: 'scale(1.03)',
          afterTransform: 'scale(1)',
          beforeCaption: 'Pencahayaan datar, nada warna dingin, dan kontras label kurang menonjol.',
          afterCaption: 'Cahaya jendela hangat, tekstur batu travertine tajam, dan label produk bersih.',
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Siapkan Foto Produk Mentah & Salin Prompt dari PolaAI',
            tool: 'PolaAI → AI Perencana (Gemini / ChatGPT)',
            description:
              'Siapkan foto produk asli dalam cahaya cukup, buka Master Prompt Builder di PolaAI, isi jenis produk dan latar studio yang diinginkan, lalu klik "Salin Prompt".',
            proTip:
              'Cantumkan instruksi tegas agar bentuk botol/kemasan dan ejaan label asli tidak diubah sedikit pun.',
          },
          {
            stepNumber: 2,
            title: 'Unggah Foto & Jalankan Retouch Latar + Pencahayaan di AI Photo Editor',
            tool: 'AI Photo Editor (ChatGPT Image / Gemini)',
            description:
              'Buka AI Photo Editor yang mendukung unggahan foto, lampirkan foto produk asli Anda, lalu tempel prompt dari PolaAI untuk merapikan latar, menambah properti meja natural, dan menyeimbangkan pencahayaan sekaligus.',
            proTip:
              'Jika warna latar masih terlalu ramai, balas langsung: "Sederhanakan permukaan meja agar fokus 100% pada produk dan label."',
          },
          {
            stepNumber: 3,
            title: 'Periksa Ejaan Label, Warna Asli & Simpan untuk Katalog',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Perbesar area label kemasan untuk memastikan setiap huruf dan logo 100% identik dengan foto mentah. Pastikan warna produk jujur sebelum mengunduh untuk katalog web atau marketplace.',
            proTip:
              'Gunakan deskripsi gaya pencahayaan yang sama untuk semua varian produk agar halaman katalog terlihat seragam.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Senior Commercial Product Retoucher.

Saya ingin mengedit foto produk [Jenis Produk] agar tampil layak masuk katalog brand premium dengan nuansa [Nuansa Pencahayaan].

Kondisi Foto Saat Ini:
- Masalah Utama: [Masalah Foto]
- Permukaan & Properti yang Diinginkan: [Latar & Properti]
- Target Platform: [Platform Publikasi]

Berikan panduan dan prompt siap eksekusi (AI-only):
1. Prompt presisi (Bahasa Inggris) siap tempel ke AI Photo Editor berbasis unggahan foto untuk mengganti latar dan menyeimbangkan pencahayaan tanpa mengubah bentuk serta teks kemasan asli.
2. Arahan koreksi warna, kontras, dan tekstur natural langsung melalui instruksi AI.
3. Checklist Quality Control sebelum ekspor agar warna akurat di layar ponsel.`,
        defaultVariables: {
          'Jenis Produk': 'Botol Kaca Kopi Cold Brew 250ml',
          'Nuansa Pencahayaan': 'Natural morning window light yang hangat dan bersih',
          'Masalah Foto': 'Warna terlihat kusam keabu-abuan dan meja asli terlalu ramai',
          'Latar & Properti': 'Meja batu travertine, cangkir keramik matte, dan beberapa biji kopi',
          'Platform Publikasi': 'Katalog Website & Instagram Feed 4:5',
        },
      },
      {
        id: 'color-grading-potret-editorial',
        title: 'Edit & Retouch Potret, Latar Belakang & Gaya Visual',
        subtitle: 'Color grading kulit natural, pasfoto resmi, ganti background, hingga transformasi gaya foto & pintasan Cheat Point',
        description:
          'Panduan serbaguna berbasis AI untuk mengolah foto unggahan—mulai dari retouch kulit natural, pasfoto, penggantian latar, gaya DSLR/sinematik, hingga pintasan sudut kamera Cheat Point GPT tanpa editor manual wajib.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        toolStack: [
          'Anda (Foto Unggahan Asli)',
          'AI Perencana (Gemini / ChatGPT)',
          'AI Photo Editor (Eksekusi Foto)',
        ],
        previewType: 'before-after',
        beforeAfter: {
          imageUrl: '/src/assets/images/photo_edit_portrait_1795914624457.jpg',
          imageAlt: 'Perbandingan sebelum dan sesudah color grading potret editorial di kafe',
          beforeLabel: 'Sebelum (Flat)',
          afterLabel: 'Sesudah (Editorial)',
          beforeFilter: 'saturate(0.45) contrast(0.85) brightness(0.88) hue-rotate(12deg)',
          afterFilter: 'saturate(1.1) contrast(1.07) brightness(1.03)',
          beforeCaption: 'Warna kulit pucat kehijauan akibat lampu campuran dan kontras datar.',
          afterCaption: 'Warna kulit natural bercahaya, aksen kayu hangat, dan fokus mata jernih.',
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Siapkan Foto Asli & Pilih Varian Prompt di PolaAI',
            tool: 'PolaAI — Master Prompt Builder',
            description:
              'Pilih 1 foto jelas menghadap cahaya (wajah tidak terpotong). Klik tombol "Buat & Salin Prompt", pilih varian tujuan Anda (Retouch Editorial, Pasfoto, Ganti Background, /GOLDENHOUR, /BLUEPRINT, atau pintasan kamera lainnya), isi variabel, lalu klik "Salin Prompt".',
            proTip:
              'Jaga tekstur kulit tetap alami dengan menuliskan batas "jangan ubah bentuk wajah, hidung, mata, atau warna kulit asli".',
          },
          {
            stepNumber: 2,
            title: 'Unggah Foto & Tempel Prompt di AI Photo Editor',
            tool: 'AI Photo Editor (ChatGPT Image / Gemini)',
            description:
              'Buka AI Photo Editor yang mendukung edit dari foto unggahan, lampirkan foto asli Anda terlebih dahulu, lalu tempel prompt dari PolaAI dan kirim. Tunggu AI merapikan latar, pencahayaan, dan gaya warna secara terpadu.',
            proTip:
              'Jika warna wajah terlihat terlalu hangat atau pucat, cukup balas di chat yang sama: "Kembalikan warna kulit ke natural asli sambil pertahankan pencahayaan latar."',
          },
          {
            stepNumber: 3,
            title: 'Bandingkan Kemiripan Identitas & Simpan Hasil Terbaik',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Bandingkan foto hasil berdampingan dengan foto asli di area mata, senyum, rambut, dan jari tangan. Jika identitas tetap 100% mirip dan tidak ada artefak latar, unduh gambar resolusi terbaik.',
            proTip:
              'Untuk kebutuhan pasfoto resmi instansi, pastikan rasio ukuran dan warna latar sesuai syarat resmi sebelum dicetak.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Editorial Portrait Retoucher untuk kebutuhan personal branding.

Bantu saya mengedit foto unggahan [Subjek Foto] yang diambil di [Lokasi Pemotretan] untuk kebutuhan [Tujuan Penggunaan] dengan gaya akhir [Gaya Warna].

Susun instruksi siap tempel ke AI Photo Editor (AI-only):
1. Pembersihan distraksi latar (object removal) secara rapi tanpa menyentuh wajah/pakaian subjek.
2. Penyesuaian pencahayaan lembut dan keseimbangan warna yang menjaga warna kulit natural dan tekstur pori asli.
3. Checklist verifikasi identitas wajah sebelum gambar disimpan.`,
        defaultVariables: {
          'Subjek Foto': 'Desainer kreatif sedang bekerja dengan laptop dan tablet gambar',
          'Lokasi Pemotretan': 'Kafe minimalis berinterior kayu dekat jendela besar',
          'Tujuan Penggunaan': 'Foto profil LinkedIn, situs portofolio, dan media kit',
          'Gaya Warna': 'Editorial hangat natural ala kamera film 50mm',
        },
      },
    ],
  },
  {
    id: 'upgrade-photo',
    pillarId: 'visual-video-audio',
    title: 'Upgrade Photo',
    shortTitle: 'Upgrade Photo',
    description:
      'Tingkatkan resolusi foto buram menjadi tajam 4K, restorasi foto lama rusak (/RESTORE), upscale (/UPSCALE), dan pewarnaan konservatif (/COLORIZE) berbasis AI.',
    iconName: 'Sparkles',
    accentTone: 'lilac',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Desain Grafis',
      'Fotografer',
      'IT Broadcast',
    ],
    samples: [
      {
        id: 'upscale-properti-interior',
        title: 'Upscale 4K Foto Properti & Interior',
        subtitle: 'Ubah foto ruangan buram/low-res menjadi tajam 4K berbasis AI',
        description:
          'Workflow restorasi detail serat kayu, kain linen, garis arsitektur lurus, dan pencahayaan seimbang menggunakan AI Perencana + AI Photo Upscaler tanpa editor manual wajib.',
        difficulty: 'Pemula',
        estimatedTime: '12 menit',
        toolStack: [
          'Anda (Foto Asli & Daftar Material)',
          'AI Perencana (Gemini / ChatGPT)',
          'AI Photo Upscaler (Magnific / Upscayl / AI Photo Editor)',
        ],
        previewType: 'before-after',
        beforeAfter: {
          imageUrl: '/src/assets/images/photo_upgrade_arch_1795914625754.jpg',
          imageAlt: 'Perbandingan sebelum dan sesudah upscale 4K ruang tamu vila tropis',
          beforeLabel: 'Sebelum (Low-Res)',
          afterLabel: 'Sesudah (4K Upscale)',
          beforeFilter: 'blur(2.2px) contrast(0.84) saturate(0.65) brightness(0.91)',
          afterFilter: 'contrast(1.06) saturate(1.08) brightness(1.02)',
          beforeCaption: 'Resolusi rendah (720px), serat plafon kayu buram, dan noise di bayangan.',
          afterCaption: 'Ketajaman 4K, tekstur kayu jati & tenun karpet jelas, cahaya halaman seimbang.',
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Identifikasi Material Nyata & Salin Prompt di PolaAI',
            tool: 'PolaAI → AI Perencana (Gemini / ChatGPT)',
            description:
              'Catat material nyata di dalam foto ruangan (plafon kayu, dinding plester, sofa linen), isi di Master Prompt Builder PolaAI, lalu klik "Salin Prompt" untuk membuat arahan tekstur presisi.',
            proTip:
              'Semakin spesifik nama material asli yang Anda sebutkan, semakin kecil risiko AI menciptakan pola palsu pada dinding atau furnitur.',
          },
          {
            stepNumber: 2,
            title: 'Jalankan Upscale 2x–4x di AI Photo Upscaler',
            tool: 'AI Photo Upscaler (Magnific / Upscayl / AI Photo Editor)',
            description:
              'Unggah foto ruangan asli ke AI Upscaler, tempel prompt tekstural dari langkah 1, dan pilih tingkat kreativitas rendah (Resemblance tinggi) agar struktur jendela, pintu, dan furnitur tetap 100% jujur.',
            proTip:
              'Untuk iklan properti jual-beli atau sewa, jangan memakai Creativity tinggi agar kondisi ruangan tidak menyesatkan calon penyewa.',
          },
          {
            stepNumber: 3,
            title: 'Periksa Kelurusan Garis Bangunan & Keaslian Furnitur',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Bandingkan foto sebelum dan sesudah pada zoom 100%: pastikan tiang/kusen tetap lurus, jumlah jendela sama, dan tidak ada objek baru yang dikarang AI sebelum disimpan untuk brosur atau listing.',
            proTip:
              'Selalu simpan file mentah asli sebagai arsip pembuktian keaslian properti.',
          },
        ],
        promptTemplate: `Saya ingin melakukan AI Upscale 4K pada foto interior/properti [Jenis Ruangan] yang saat ini beresolusi rendah dan agak buram.

Detail Nyata di Dalam Foto:
- Material Utama: [Daftar Material]
- Arah Cahaya: [Sumber Cahaya]
- Penggunaan Akhir: [Kebutuhan Cetak / Digital]

Buatkan paket eksekusi AI-only:
1. Prompt tekstural presisi (Bahasa Inggris) untuk AI Photo Upscaler yang menjaga geometri bangunan, garis vertikal, dan furnitur tetap 100% asli.
2. Rekomendasi pengaturan konservatif (Scale, Creativity rendah, Resemblance tinggi) agar tidak ada detail palsu.
3. Checklist verifikasi kejujuran foto properti sebelum publikasi.`,
        defaultVariables: {
          'Jenis Ruangan': 'Ruang tamu properti residensial dengan bukaan jendela besar',
          'Daftar Material': 'Lantai marmer krem, panel kayu oak, sofa kain linen, dan jendela kaca berbingkai hitam.',
          'Sumber Cahaya': 'Cahaya siang alami dari jendela besar sebelah kanan',
          'Kebutuhan Cetak / Digital': 'Listing properti, brosur cetak A4, dan katalog web 4K',
        },
      },
      {
        id: 'upgrade-foto-kuliner-umkm',
        title: 'Restorasi & Tajamkan Foto Kuliner UMKM',
        subtitle: 'Sulap jepretan HP redup menjadi foto menu tajam berbasis AI',
        description:
          'Solusi cepat bagi pemilik bisnis F&B untuk meningkatkan ketajaman tekstur makanan, kesegaran sayur, dan pencahayaan hangat memakai AI Photo Upscaler tanpa editor manual wajib.',
        difficulty: 'Pemula',
        estimatedTime: '10 menit',
        toolStack: [
          'Anda (Foto Menu HP)',
          'AI Perencana (Gemini / ChatGPT)',
          'AI Photo Upscaler / Editor (Eksekusi Foto)',
        ],
        previewType: 'before-after',
        beforeAfter: {
          imageUrl: '/src/assets/images/photo_upgrade_food_1795914626683.jpg',
          imageAlt: 'Perbandingan sebelum dan sesudah peningkatan kualitas foto Nasi Goreng Kampung dan sate',
          beforeLabel: 'Sebelum (Jepretan HP)',
          afterLabel: 'Sesudah (Menu 4K)',
          beforeFilter: 'blur(1.8px) saturate(0.55) contrast(0.84) brightness(0.86)',
          afterFilter: 'saturate(1.16) contrast(1.08) brightness(1.04)',
          beforeCaption: 'Foto ponsel sedikit goyang, pencahayaan redup, dan warna bumbu kurang segar.',
          afterCaption: 'Tekstur butiran nasi, kilau bumbu sate, dan kesegaran lalapan sangat tajam.',
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Catat Komponen Hidangan & Salin Prompt dari PolaAI',
            tool: 'PolaAI — Master Prompt Builder',
            description:
              'Buka Master Prompt Builder di PolaAI, isi nama menu, komponen asli di piring, dan media publikasi (GoFood/GrabFood/Instagram), lalu klik "Salin Prompt".',
            proTip:
              'Sebutkan porsi dan isi asli hidangan agar AI hanya menajamkan tekstur dan cahaya—bukan menambah lauk yang tidak ada di menu nyata.',
          },
          {
            stepNumber: 2,
            title: 'Unggah Foto HP & Jalankan Penajaman di AI Photo Editor',
            tool: 'AI Photo Upscaler / AI Photo Editor',
            description:
              'Unggah foto jepretan HP Anda ke AI Photo Editor/Upscaler lalu tempel prompt dari PolaAI untuk menghilangkan blur ringan, menghangatkan cahaya piring utama, dan menajamkan tekstur bumbu.',
            proTip:
              'Gunakan frasa "natural appetizing sheen, realistic home-cooked texture" agar makanan terlihat segar baru matang, bukan seperti plastik.',
          },
          {
            stepNumber: 3,
            title: 'Cek Kejujuran Porsi & Rasio Menu Sebelum Diunggah',
            tool: 'Anda (Periksa & Simpan)',
            description:
              'Pastikan ukuran porsi, warna kuah/bumbu, dan bentuk lauk tetap sesuai produk yang diterima pembeli. Unduh dalam rasio 1:1 (aplikasi pesan antar) atau 4:5 (Instagram).',
            proTip:
              'Periksa area sendok, garpu, dan pinggiran piring agar tidak ada distorsi kecil hasil upscaling.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Food Photographer & Retoucher untuk bisnis kuliner UMKM Indonesia.

Saya memiliki foto ponsel hidangan [Nama Menu] yang kurang tajam dan pencahayaannya redup. Saya ingin meningkatkannya menjadi foto menu siap pakai untuk [Aplikasi / Media].

Detail Hidangan:
- Komponen Utama: [Komponen Makanan]
- Wadah & Alas: [Piring & Latar]

Berikan paket eksekusi AI-only:
1. Prompt AI Upscale & Lighting Enhancement (Bahasa Inggris) untuk mempertajam tekstur hidangan dan menghangatkan cahaya tanpa mengubah porsi atau bahan asli.
2. Arahan framing/crop rasio 1:1 dan 4:5 agar tingkat klik menu meningkat.
3. Checklist verifikasi kejujuran visual menu sebelum diunggah ke aplikasi pesan antar.`,
        defaultVariables: {
          'Nama Menu': 'Nasi Goreng Kampung Spesial Sate Ayam',
          'Aplikasi / Media': 'Katalog GoFood, GrabFood, dan Buku Menu Cetak',
          'Komponen Makanan': 'Nasi goreng berbumbu, telur mata sapi setengah matang, 2 tusuk sate bumbu kacang, kerupuk, timun segar',
          'Piring & Latar': 'Piring keramik stoneware gelap di atas taplak linen krem',
        },
      },
    ],
  },

  // =========================================================================
  // PILLAR 2: MARKETING & KONTEN
  // =========================================================================
  {
    id: 'poster-selling',
    pillarId: 'marketing-konten',
    title: 'Poster Soft & Hard Selling',
    shortTitle: 'Poster Selling',
    description:
      'Rancang poster produk & promosi berkonversi tinggi (Hard Selling) maupun poster edukasi persuasif (Soft Selling) yang siap cetak & unggah.',
    iconName: 'Megaphone',
    accentTone: 'rose',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Sosmed Analis',
      'Copywriter & Strategist',
      'Desain Grafis',
      'Sales & Business Dev',
    ],
    samples: [
      {
        id: 'poster-hard-selling-promo',
        title: 'Poster Hard Selling Promo Flash Sale',
        subtitle: 'Komposisi visual tajam dengan hierarki Headline → Harga → Urgensi',
        description:
          'Alur kerja cepat membuat poster iklan Meta Ads / Instagram Story yang langsung mendorong klik tanpa terlihat murahan atau terlalu padat teks.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini / Claude', 'Imagen 3 / Ideogram', 'Canva / Figma'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'poster-selling',
          caption: 'Pratinjau hierarki poster promosi 4:5 dengan titik fokus produk, badge diskon, dan CTA tegas.',
          resolutionLabel: 'Poster 4:5 Ads',
          highlights: [
            'Aturan 3 detik: 1 Headline kuat, 1 fokus produk, 1 tombol/teks CTA',
            'Variasi angle copywriting: Diskon Terbatas, Bonus Bundling, dan Jaminan',
            'Ruang bernapas (whitespace) memadai agar tetap elegan di layar ponsel',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Susun Copywriting AIDA & Hierarki Teks',
            tool: 'Gemini / Claude',
            description:
              'Rumuskan 3 opsi Headline (maks 6 kata), 1 Sub-headline penjelas manfaat, label harga coret, dan kalimat CTA yang spesifik.',
            proTip:
              'Jaga teks di dalam poster maksimal 20% luas area agar tetap ramah algoritma Meta Ads dan tidak melelahkan mata.',
          },
          {
            stepNumber: 2,
            title: 'Generate Latar & Komposisi Produk Tanpa Teks Berantakan',
            tool: 'Imagen 3 / Ideogram',
            description:
              'Buat visual hero produk dengan ruang kosong terencana (negative space) di bagian atas atau kiri untuk penempatan tipografi.',
            proTip:
              'Sertakan instruksi "clean negative space at top 35% for headline typography" agar latar tidak bertabrakan dengan teks.',
          },
          {
            stepNumber: 3,
            title: 'Layout Tipografi Presisi & Ekspor Multi-Ukuran',
            tool: 'Canva / Figma',
            description:
              'Pasang teks dengan kontras tinggi, sejajarkan pada grid 8px, lalu buat versi 4:5 (Feed) dan 9:16 (Story/Ads) sekaligus.',
            proTip:
              'Uji baca poster dengan mengecilkan tampilan layar hingga 25%—jika Headline dan Harga masih langsung terbaca, hierarkinya sudah tepat.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Performance Marketing Designer & Copywriter Indonesia.

Buat konsep lengkap Poster [Tipe Pendekatan] ukuran 4:5 untuk produk [Nama Produk] dengan penawaran [Detail Promo] bagi audiens [Target Pembeli].

Susun output siap eksekusi:
1. 3 variasi struktur teks poster (Headline maks 6 kata, Sub-headline, Bukti Sosial / Manfaat, dan CTA tegas).
2. Wireframe tata letak zona visual (Atas, Tengah, Bawah) dan kombinasi warna kontras tinggi.
3. Prompt gambar latar/produk (Bahasa Inggris) untuk Imagen 3 / Ideogram dengan ruang kosong (negative space) terukur untuk teks.`,
        defaultVariables: {
          'Tipe Pendekatan': 'Hard Selling (Promo Akhir Bulan)',
          'Nama Produk': 'Paket Skincare Barrier Repair 3-in-1',
          'Detail Promo': 'Hemat 35% + Gratis Pouch Travel khusus 100 pembeli pertama',
          'Target Pembeli': 'Wanita aktif usia 22–35 tahun dengan kulit sensitif',
        },
      },
      {
        id: 'poster-soft-selling-edukasi',
        title: 'Poster Soft Selling Edukatif & Storytelling',
        subtitle: 'Bangun kepercayaan audiens lewat fakta relevan sebelum menawarkan produk',
        description:
          'Pendekatan halus berbasis masalah sehari-hari audiens yang membuat orang menyimpan (save) dan membagikan poster sebelum klik tautan profil.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Claude / Gemini', 'Imagen 3', 'Canva / Figma'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'poster-selling',
          caption: 'Pratinjau poster editorial soft-selling bergaya majalah dengan 3 poin wawasan dan jembatan produk halus.',
          resolutionLabel: 'Editorial 4:5',
          highlights: [
            'Pendekatan empatik: mulai dari kebiasaan/masalah audiens, bukan langsung harga',
            'Tinggi potensi Save & Share untuk memperluas jangkauan organik',
            'Penyebutan produk hadir alami di bagian akhir sebagai solusi logis',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Gali Sudut Masalah (Pain Point) yang Relatable',
            tool: 'Claude / Gemini',
            description:
              'Ubah keunggulan produk menjadi fakta singkat atau perbandingan "Kebiasaan Lama vs Cara Lebih Cerdas" yang langsung mengena.',
            proTip:
              'Gunakan bahasa percakapan yang sopan dan membumi, hindari klaim berlebihan yang terdengar seperti iklan keras.',
          },
          {
            stepNumber: 2,
            title: 'Ciptakan Visual Editorial Hangat',
            tool: 'Imagen 3',
            description:
              'Buat foto atau ilustrasi editorial bergaya bersih dengan nuansa warna lembut yang membuat audiens berhenti sejenak saat scroll.',
            proTip:
              'Gunakan pencahayaan alami dan palet warna netral agar poster terasa seperti konten majalah gaya hidup.',
          },
          {
            stepNumber: 3,
            title: 'Rakit Tata Letak & Caption Pelengkap',
            tool: 'Canva / Figma',
            description:
              'Susun judul pemantik rasa ingin tahu di atas, 3 poin singkat di tengah, dan ajakan lembut ("Simpan untuk nanti") di bawah.',
            proTip:
              'Biarkan tautan produk atau penawaran ringan hadir di paragraf terakhir caption, bukan memenuhi poster.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Brand Storyteller & Creative Designer.

Buatkan konsep Poster Soft Selling bergaya edukatif untuk brand [Nama Brand] yang mengangkat masalah [Masalah Audiens] dan menghubungkannya secara halus ke solusi [Solusi Produk].

Target Audiens: [Target Audiens]

Hasilkan:
1. 3 opsi judul pemantik rasa ingin tahu (tanpa terkesan memaksa jualan).
2. Isi teks poster (maks 40 kata terstruktur dalam 3 poin mudah dipindai) + penutup halus.
3. Prompt ilustrasi/foto editorial (Bahasa Inggris) serta draf caption Instagram yang mendorong interaksi komentar.`,
        defaultVariables: {
          'Nama Brand': 'Tertidur Nyenyak — Bantal Ergonomis Lokal',
          'Masalah Audiens': 'Bangun tidur leher sering kaku meski sudah tidur 7–8 jam',
          'Solusi Produk': 'Bantal memory foam kontur leher yang menopang tulang servikal',
          'Target Audiens': 'Pekerja kantoran & remote worker usia 25–42 tahun',
        },
      },
    ],
  },
  {
    id: 'poster-carousel',
    pillarId: 'marketing-konten',
    title: 'Poster Carousel',
    shortTitle: 'Poster Carousel',
    description:
      'Susun slide carousel Instagram & LinkedIn 5–8 halaman yang membuat pembaca menggeser sampai slide terakhir.',
    iconName: 'GalleryHorizontalEnd',
    accentTone: 'lavender',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Sosmed Analis',
      'Copywriter & Strategist',
      'Desain Grafis',
      'Mahasiswa',
    ],
    samples: [
      {
        id: 'carousel-edukasi-7-slide',
        title: 'Carousel Edukasi 7 Slide (Hook → Aksi)',
        subtitle: 'Struktur micro-blog visual berkecepatan baca tinggi untuk IG & LinkedIn',
        description:
          'Ubah artikel atau ide kompleks menjadi 7 slide terstruktur dengan jembatan penasaran di tiap tepi slide agar rasio geser (swipe-through rate) melonjak.',
        difficulty: 'Pemula',
        estimatedTime: '25 menit',
        toolStack: ['Gemini / Claude', 'Canva / Figma', 'AI Image Generator'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'poster-carousel',
          caption: 'Pratinjau alur 7 slide carousel: Cover Hook → Masalah → 4 Poin Inti → Ringkasan & CTA.',
          resolutionLabel: 'Carousel 7 Slide',
          highlights: [
            'Maksimal 25–35 kata per slide agar pembaca tidak lelah di layar ponsel',
            'Kalimat jembatan (micro-hook) di sudut bawah untuk mendorong swipe',
            'Konsistensi grid, margin, nomor halaman, dan handle akun di semua slide',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Pecah Topik ke Kerangka 7 Slide Berurutan',
            tool: 'Gemini / Claude',
            description:
              'Tetapkan Slide 1 sebagai Cover Hook, Slide 2 Konteks Masalah, Slide 3–6 Empat Poin Solusi Konkret, dan Slide 7 Ringkasan + CTA Simpan/Bagikan.',
            proTip:
              'Tulis 1 ide tunggal per slide—jika terasa penuh, pecah menjadi 2 slide daripada mengecilkan ukuran huruf.',
          },
          {
            stepNumber: 2,
            title: 'Siapkan Aset Visual Konsisten Antar Slide',
            tool: 'AI Image Generator / Lucide Icons',
            description:
              'Gunakan satu gaya ilustrasi atau paket ikon seragam di seluruh slide agar perpindahan halaman terasa mulus seperti satu cerita utuh.',
            proTip:
              'Letakkan elemen garis atau panah tipis melintasi tepi kanan slide untuk memicu rasa penasaran menggeser.',
          },
          {
            stepNumber: 3,
            title: 'Terapkan Master Template & Uji Keterbacaan',
            tool: 'Canva / Figma',
            description:
              'Kunci posisi header nomor slide (`01/07`) dan footer nama akun, lalu ekspor PDF (untuk LinkedIn) atau PNG 1080×1350 (untuk Instagram).',
            proTip:
              'Untuk LinkedIn, ekspor sebagai dokumen PDF agar tampil sebagai carousel interaktif yang tajam.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Social Media Strategist spesialis konten Carousel berkonversi tinggi di Instagram & LinkedIn.

Buat naskah lengkap Carousel [Jumlah Slide] tentang topik [Topik Carousel] untuk target audiens [Target Audiens].

Tujuan Konten: [Tujuan Konten]
Gaya Bahasa: [Gaya Bahasa]

Format Output Wajib:
1. 3 alternatif teks Cover Slide 1 (maks 8 kata, sangat memicu rasa penasaran).
2. Rincian isi Slide 1 sampai selesai berisi: Judul Slide | Isi Poin Ringkas (maks 30 kata) | Ide Elemen Visual / Diagram | Kalimat Pemicu Geser ke slide berikutnya.
3. Draf caption pelengkap dan 1 pertanyaan pancingan di kolom komentar.`,
        defaultVariables: {
          'Jumlah Slide': '7 Slide (rasio 4:5)',
          'Topik Carousel': '5 Kesalahan Umum Saat Membuat Prompt AI untuk Pekerjaan Kantor',
          'Target Audiens': 'Profesional muda, admin, dan kreator Indonesia',
          'Tujuan Konten': 'Meningkatkan jumlah Save, Share, dan pengikut baru',
          'Gaya Bahasa': 'Ringkas, praktis, langsung pakai contoh nyata',
        },
      },
      {
        id: 'carousel-studi-kasus-klien',
        title: 'Carousel Studi Kasus & Transformasi Klien',
        subtitle: 'Buktikan keahlian lewat cerita Sebelum → Proses → Hasil Terukur',
        description:
          'Format carousel paling ampuh untuk agensi, freelancer, dan konsultan B2B dalam mengubah pembaca LinkedIn/Instagram menjadi prospek serius.',
        difficulty: 'Menengah',
        estimatedTime: '30 menit',
        toolStack: ['Claude', 'Figma / Canva'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'poster-carousel',
          caption: 'Pratinjau carousel studi kasus B2B: Angka Dampak di Cover → Diagnosa → 3 Langkah Eksekusi → Hasil.',
          resolutionLabel: 'B2B Case Study',
          highlights: [
            'Mulai langsung dengan hasil terukur di Slide 1 agar langsung memicu kredibilitas',
            'Tampilkan bukti visual tangkapan grafik atau perbandingan proses',
            'Tutup dengan CTA konsultasi yang rendah friksi ("Komentar AUDIT")',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Strukturkan Data Proyek Jadi Narasi STAR',
            tool: 'Claude',
            description:
              'Rangkum kondisi awal klien, hambatan terbesar, 3 langkah perbaikan kunci yang kamu lakukan, serta hasil terukurnya.',
            proTip:
              'Sertakan rentang waktu yang jelas (mis. "dalam 60 hari") agar angka capaian terasa realistis dan dapat dipercaya.',
          },
          {
            stepNumber: 2,
            title: 'Visualisasikan Grafik & Sorotan Angka',
            tool: 'Figma / Canva',
            description:
              'Gunakan angka besar dengan font monospace/tabular untuk metrik utama dan kurangi paragraf panjang.',
            proTip:
              'Jaga kerahasiaan data sensitif klien dengan menyamarkan nama perusahaan jika belum ada izin publikasi.',
          },
          {
            stepNumber: 3,
            title: 'Tambahkan Slide CTA Diskusi',
            tool: 'Figma / Canva',
            description:
              'Akhiri slide dengan ajakan spesifik bagi pembaca yang menghadapi masalah serupa.',
            proTip:
              'Balas setiap komentar dalam 1 jam pertama setelah publikasi untuk mendorong distribusi organik.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai B2B Content Strategist.

Ubah pengalaman proyek berikut menjadi Carousel Studi Kasus 6 Slide yang kredibel untuk [Platform Target]:
- Bidang Klien: [Bidang Klien]
- Masalah Awal: [Kondisi Sebelum]
- Strategi yang Dilakukan: [Langkah Utama]
- Hasil Terukur: [Hasil & Jangka Waktu]

Berikan naskah slide-per-slide (maks 35 kata/slide), ide visual grafik/mockup per slide, dan CTA penutup untuk menjaring klien baru.`,
        defaultVariables: {
          'Platform Target': 'LinkedIn & Instagram Profesional',
          'Bidang Klien': 'Brand F&B Lokal dengan 4 cabang',
          'Kondisi Sebelum': 'Biaya iklan tinggi namun tingkat repeat order di bawah 15%',
          'Langkah Utama': 'Perbaikan foto menu 4K, penataan ulang katalog WA, dan kampanye konten carousel mingguan',
          'Hasil & Jangka Waktu': 'Repeat order naik menjadi 34% dalam 90 hari',
        },
      },
    ],
  },
  {
    id: 'bank-content',
    pillarId: 'marketing-konten',
    title: 'Bank Content',
    shortTitle: 'Bank Content',
    description:
      'Bangun kalender editorial 30 hari, pilar konten terstruktur, dan sistem repurposing 1 ide jadi 10 format lintas platform.',
    iconName: 'CalendarRange',
    accentTone: 'lilac',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Sosmed Analis',
      'Copywriter & Strategist',
    ],
    samples: [
      {
        id: 'kalender-konten-30-hari',
        title: 'Kalender Editorial & Bank Ide 30 Hari',
        subtitle: 'Sistem 4 pilar konten siap pakai dengan matriks hook, format, dan KPI',
        description:
          'Berhenti bingung mau posting apa besok pagi: hasilkan 30 ide konten terpetakan rapi ke pilar Edukasi, Inspirasi, Bukti Sosial, dan Konversi beserta metrik evaluasinya.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini / Claude', 'Google Sheets / Notion', 'Meta / TikTok Insights'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'bank-content',
          caption: 'Pratinjau matriks Bank Content 30 hari terkelompok berdasarkan pilar, format, status produksi, dan KPI.',
          resolutionLabel: 'Matriks 30 Hari',
          highlights: [
            'Proporsi seimbang: 40% Edukasi, 25% Hiburan/Relate, 20% Trust, 15% Jualan',
            'Siap salin langsung ke tabel Notion atau Google Sheets',
            'Dilengkapi kolom metrik target (Reach, Save, Share, Klik Tautan)',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Tetapkan 4 Pilar Konten & Persona Audiens',
            tool: 'Gemini / Claude',
            description:
              'Definisikan 4 pilar utama agar akun tidak melulu berjualan, lalu petakan pertanyaan paling sering ditanyakan calon pelanggan.',
            proTip:
              'Ambil 5 pertanyaan nyata dari kolom komentar atau chat WhatsApp admin sebagai bahan ide minggu pertama.',
          },
          {
            stepNumber: 2,
            title: 'Generate Tabel 30 Ide Lengkap dengan Hook & Format',
            tool: 'Gemini / Claude',
            description:
              'Minta output dalam format tabel terstruktur: Hari | Pilar | Format (Reels/Carousel/Story) | Hook Pembuka | Pesan Inti | CTA.',
            proTip:
              'Tempel tabel langsung ke Google Sheets atau Notion lalu tambahkan kolom status (Ide → Naskah → Desain → Tayang).',
          },
          {
            stepNumber: 3,
            title: 'Evaluasi Mingguan & Gandakan Format Pemenang',
            tool: 'Meta / TikTok Insights',
            description:
              'Setiap akhir pekan, tandai 3 konten dengan Save/Share tertinggi lalu buat sekuel atau sudut pandang baru dari topik tersebut.',
            proTip:
              'Fokus pada rasio Save per Reach untuk konten edukasi dan klik profil untuk konten konversi.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Head of Social Media & Content Analyst Indonesia.

Buatkan Bank Content & Kalender Editorial 30 Hari untuk brand [Nama Brand & Industri] yang menyasar [Target Audiens].

Parameter Strategi:
- Platform Utama: [Platform Utama]
- Produk / Layanan Unggulan: [Produk Unggulan]
- Frekuensi Posting: [Frekuensi Posting]
- Tujuan Utama Bulan Ini: [KPI Utama]

Susun output dalam bentuk:
1. Definisi 4 Pilar Konten beserta persentase porsinya.
2. Tabel 30 baris siap salin ke Notion/Sheets dengan kolom: No | Pilar | Format Konten | Kalimat Hook Pembuka | Poin Isi Singkat | CTA | Metrik KPI.
3. Rekomendasi jadwal evaluasi mingguan untuk Sosmed Analis.`,
        defaultVariables: {
          'Nama Brand & Industri': 'RuangRapi — Jasa & Produk Organisasi Rumah Minimalis',
          'Target Audiens': 'Keluarga muda & penghuni apartemen usia 25–40 tahun',
          'Platform Utama': 'Instagram (Reels & Carousel) dan TikTok',
          'Produk Unggulan': 'Kotak penyimpanan modular dan jasa decluttering akhir pekan',
          'Frekuensi Posting': '5 konten/minggu (3 Reels + 2 Carousel)',
          'KPI Utama': 'Pertumbuhan jangkauan organik, jumlah Save, dan klik WhatsApp konsultasi',
        },
      },
      {
        id: 'repurposing-1-jadi-10',
        title: 'Sistem Repurposing: 1 Materi Jadi 10 Konten',
        subtitle: 'Pecah 1 artikel/video panjang menjadi paket konten multi-platform',
        description:
          'Maksimalkan efisiensi tim konten dengan memecah satu materi pilar (webinar, artikel blog, atau video YouTube) menjadi 10 aset lintas kanal dalam sekali kerja.',
        difficulty: 'Menengah',
        estimatedTime: '20 menit',
        toolStack: ['NotebookLM', 'Gemini / Claude', 'Notion'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'bank-content',
          caption: 'Pratinjau pohon repurposing: 1 Materi Pilar → 3 Reels, 2 Carousel, 2 Thread, 2 Post LinkedIn, 1 Newsletter.',
          resolutionLabel: 'Content Multiplier',
          highlights: [
            'Hemat hingga 70% waktu riset mingguan tim konten',
            'Gaya bahasa otomatis disesuaikan untuk tiap platform (TikTok vs LinkedIn)',
            'Menjaga pesan kampanye tetap seragam sepanjang minggu',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Ekstrak 5 Insight Terkuat dari Materi Pilar',
            tool: 'NotebookLM',
            description:
              'Masukkan transkrip webinar, PDF panduan, atau tautan video panjang ke NotebookLM untuk menyaring kutipan tajam dan studi kasus kunci.',
            proTip:
              'Pilih insight yang mengandung angka konkret atau mematahkan mitos umum di industrimu.',
          },
          {
            stepNumber: 2,
            title: 'Konversi ke 10 Draf Siap Pakai Lintas Platform',
            tool: 'Gemini / Claude',
            description:
              'Jalankan Master Prompt untuk memecah 5 insight tersebut menjadi 3 skrip video pendek, 2 naskah carousel, 2 utas teks singkat, 2 postingan LinkedIn, dan 1 email newsletter.',
            proTip:
              'Jangan salin-tempel teks identik ke semua platform—sesuaikan tempo pembuka dan gaya bahasa tiap kanal.',
          },
          {
            stepNumber: 3,
            title: 'Jadwalkan Distribusi Bertahap Selama 2 Minggu',
            tool: 'Notion / Scheduler',
            description:
              'Sebar jadwal rilis secara berselang agar audiens menyerap pesan inti dari berbagai sudut tanpa merasa bosan.',
            proTip:
              'Tautkan konten turunan kembali ke materi pilar utama untuk mendorong trafik jangka panjang.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Content Repurposing Specialist.

Saya memiliki 1 materi utama tentang [Topik Materi Utama] untuk audiens [Target Audiens].

Ringkasan Poin Inti Materi:
[Poin Inti Materi]

Pecah materi ini menjadi 10 aset konten siap pakai yang bahasanya disesuaikan tiap platform:
- 3 Skrip Video Pendek 30 detik (TikTok/Reels) dengan hook berbeda.
- 2 Kerangka Poster Carousel 6 slide (Instagram).
- 2 Postingan Profesional Berbasis Insight (LinkedIn).
- 2 Utas Singkat / Threads pemicu diskusi.
- 1 Draf Email Newsletter ringkas dengan subjek menarik.`,
        defaultVariables: {
          'Topik Materi Utama': 'Video edukasi berdurasi 10 menit tentang cara menyusun strategi konten pemasaran untuk bisnis kecil.',
          'Target Audiens': 'Kreator konten, social media specialist, dan tim pemasaran digital pemula',
          'Poin Inti Materi':
            'Menentukan target audiens, memilih pilar konten, membuat hook, menyesuaikan format dengan platform, dan mengukur performa.',
        },
      },
    ],
  },
  {
    id: 'thumbnail-youtube',
    pillarId: 'marketing-konten',
    title: 'Thumbnail YouTube',
    shortTitle: 'Thumbnail YouTube',
    description:
      'Pola komposisi thumbnail YouTube ber-CTR tinggi dengan fokus ekspresi, kontras warna tajam, dan hook 2–4 kata.',
    iconName: 'ImagePlay',
    accentTone: 'iris',
    roles: [
      'Content Creator',
      'Video Editor',
      'Desain Grafis',
      'Digital Marketing',
      'Sosmed Analis',
    ],
    samples: [],
  },
  {
    id: 'video-affiliate',
    pillarId: 'marketing-konten',
    title: 'Video Affiliate',
    shortTitle: 'Video Affiliate',
    description:
      'Kerangka skrip, hook ulasan jujur, dan alur produksi video produk affiliate untuk TikTok Shop, Shopee Video, maupun Reels.',
    iconName: 'ShoppingBag',
    accentTone: 'amethyst',
    roles: [
      'Content Creator',
      'Digital Marketing',
      'Owner UMKM & Bisnis',
      'Copywriter & Strategist',
      'Sales & Business Dev',
    ],
    samples: [],
  },

  // =========================================================================
  // PILLAR 3: PRESENTASI & DECK
  // =========================================================================
  {
    id: 'presentasi-pitching',
    pillarId: 'presentasi-deck',
    title: 'Presentasi Pitching',
    shortTitle: 'Presentasi Pitching',
    description:
      'Rancang pitch deck investor dan proposal tender klien 10–12 slide yang tajam, berbasis data, dan langsung meyakinkan.',
    iconName: 'Presentation',
    accentTone: 'lavender',
    roles: [
      'Digital Marketing',
      'Owner UMKM & Bisnis',
      'Sales & Business Dev',
      'Finance',
      'Copywriter & Strategist',
      'IT Software Dev',
      'Mahasiswa',
    ],
    samples: [
      {
        id: 'pitch-deck-investor-10-slide',
        title: 'Pitch Deck Investor & Klien 10 Slide',
        subtitle: 'Alur narasi Masalah → Solusi → Traksi → Model Bisnis → Ajakan Kerja Sama',
        description:
          'Susun struktur slide presentasi bisnis yang teruji tanpa dinding teks membosankan, lengkap dengan catatan pembicara (speaker notes) dan arahan visual grafik.',
        difficulty: 'Menengah',
        estimatedTime: '30 menit',
        toolStack: ['Gemini / Claude', 'Gamma / Google Slides', 'Canva'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'deck-pitching',
          caption: 'Pratinjau struktur 10 slide Pitch Deck eksekutif dengan sorotan metrik pertumbuhan dan model bisnis.',
          resolutionLabel: 'Slide 16:9 Eksekutif',
          highlights: [
            '1 pesan utama (key takeaway) di judul setiap slide agar mudah dipindai',
            'Dilengkapi Speaker Notes berdurasi tepat 5–7 menit presentasi',
            'Siap diimpor cepat ke Gamma AI, Google Slides, atau PowerPoint',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Kunci Alur Cerita 10 Slide & Angka Kunci',
            tool: 'Gemini / Claude',
            description:
              'Susun kerangka 10 slide berurutan: Cover, Masalah, Solusi, Mengapa Sekarang, Ukuran Pasar, Produk, Traksi, Model Bisnis, Tim, dan Penawaran/Ask.',
            proTip:
              'Tulis judul slide sebagai kalimat kesimpulan (mis. "Biaya Operasional Turun 38% dalam 6 Bulan"), bukan sekadar label umum "Hasil".',
          },
          {
            stepNumber: 2,
            title: 'Bangun Layout Slide Bersih & Visualisasi Data',
            tool: 'Gamma / Google Slides',
            description:
              'Masukkan outline ke Gamma atau Google Slides dengan maksimal 30–40 kata per slide dan tampilkan data dalam grafik sederhana.',
            proTip:
              'Gunakan satu warna aksen dominan untuk menyorot angka terpenting di setiap slide agar mata audiens langsung tertuju ke sana.',
          },
          {
            stepNumber: 3,
            title: 'Latihan Speaker Notes & Antisipasi Pertanyaan Q&A',
            tool: 'Gemini / PolaAI TTS',
            description:
              'Siapkan 5 jawaban ringkas untuk pertanyaan kritis klien/investor (kompetitor, biaya akuisisi, risiko eksekusi) pada slide lampiran (Appendix).',
            proTip:
              'Uji durasi baca Speaker Notes menggunakan fitur Text-to-Speech di PolaAI agar presentasi pas di bawah 7 menit.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Pitch Deck Strategist & Business Consultant.

Susun rancangan Pitch Deck 10 Slide yang sangat meyakinkan untuk [Nama Bisnis / Proyek] yang ditujukan kepada [Target Audiens Pitch].

Data Kunci:
- Masalah yang Dipecahkan: [Masalah Utama]
- Solusi & Keunggulan Unik: [Solusi Utama]
- Bukti Traksi / Capaian: [Data Traksi]
- Tujuan Pitch / Penawaran: [Tujuan Pitch]

Format Output Lengkap:
1. Rincian Slide 1–10 berisi: Judul Kesimpulan (Action Title) | Maks 3 Poin Isi Ringkas | Rekomendasi Visual / Grafik | Speaker Notes Bahasa Indonesia natural (30–45 detik/slide).
2. 5 daftar pertanyaan tersulit saat sesi Q&A beserta kerangka jawaban strategisnya.`,
        defaultVariables: {
          'Nama Bisnis / Proyek': 'LogiTani — Platform Rantai Pasok Sayur Segar B2B',
          'Target Audiens Pitch': 'Investor Seed-Stage & Mitra Restoran Jaringan',
          'Masalah Utama': 'Susut panen petani mencapai 28% dan harga bahan restoran fluktuatif tiap minggu',
          'Solusi Utama': 'Agregasi langsung dari koperasi tani dengan prediksi permintaan harian berbasis data',
          'Data Traksi': '42 restoran aktif, GMV Rp 1,2 Miliar/bulan, repeat order 88%',
          'Tujuan Pitch': 'Pendanaan Rp 3 Miliar untuk perluasan cold-storage dan armada kota kedua',
        },
      },
      {
        id: 'proposal-tender-klien-b2b',
        title: 'Deck Proposal Proyek & Tender Klien B2B',
        subtitle: 'Presentasi ruang lingkup, timeline kerja, dan estimasi ROI klien',
        description:
          'Menangkan proyek agensi atau vendor dengan deck proposal yang memetakan pemahaman masalah klien, metodologi kerja, jadwal milestone, dan paket harga transparan.',
        difficulty: 'Menengah',
        estimatedTime: '25 menit',
        toolStack: ['Claude', 'Google Slides / Pitch'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'deck-pitching',
          caption: 'Pratinjau slide proposal klien B2B berisi ruang lingkup, linimasa minggu-per-minggu, dan opsi investasi.',
          resolutionLabel: 'Proposal 16:9',
          highlights: [
            'Menunjukkan empati mendalam terhadap KPI klien sebelum membahas harga',
            'Tabel linimasa pengerjaan & deliverable jelas menghindari scope creep',
            'Opsi 2–3 paket harga berjenjang untuk memudahkan persetujuan manajemen',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Terjemahkan Brief Klien Menjadi Diagnosa & Solusi',
            tool: 'Claude',
            description:
              'Rangkum tujuan bisnis klien, temuan audit singkat, pendekatan teknis, serta indikator keberhasilan (KPI) yang disepakati bersama.',
            proTip:
              'Buka presentasi dengan halaman "Pemahaman Kami atas Tantangan Anda" agar klien merasa benar-benar didengarkan.',
          },
          {
            stepNumber: 2,
            title: 'Susun Linimasa Milestone & Opsi Paket Investasi',
            tool: 'Google Slides / Pitch',
            description:
              'Visualisasikan Gantt chart sederhana berdurasi proyek dan sajikan 2 pilihan paket (Esensial vs Komprehensif) secara sejajar.',
            proTip:
              'Tampilkan estimasi pengembalian nilai (ROI atau penghematan jam kerja) tepat sebelum slide harga.',
          },
          {
            stepNumber: 3,
            title: 'Ekspor PDF Ringan & Lampirkan Ringkasan 1 Halaman',
            tool: 'Google Slides',
            description:
              'Ekspor deck menjadi PDF di bawah 5MB agar mudah diteruskan oleh PIC klien ke direktur melalui WhatsApp/Email.',
            proTip:
              'Cantumkan langkah berikutnya (Next Steps) yang jelas di slide terakhir beserta tanggal mulai tercepat.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Senior Account Director & Proposal Strategist.

Susun kerangka Deck Proposal 8 Slide untuk mengajukan layanan [Nama Layanan] kepada calon klien [Profil Klien].

Detail Proyek:
- Tantangan Klien: [Tantangan Klien]
- Ruang Lingkup & Deliverable: [Deliverable Utama]
- Durasi Pengerjaan: [Durasi Proyek]
- Kisaran Investasi: [Opsi Harga]

Hasilkan struktur Slide 1–8 lengkap dengan narasi singkat, saran tabel/diagram linimasa, dan draf email pengantar pengiriman proposal.`,
        defaultVariables: {
          'Nama Layanan': 'Pengembangan Website Perusahaan & Sistem Katalog B2B',
          'Profil Klien': 'Perusahaan Manufaktur Kemasan Ramah Lingkungan di Surabaya',
          'Tantangan Klien': 'Situs lama lambat di ponsel dan tim sales kesulitan membagikan katalog spesifikasi terbaru',
          'Deliverable Utama': 'Desain UI/UX baru, Web Responsif Cepat, Katalog Interaktif + Formulir RFQ',
          'Durasi Proyek': '6 Minggu (4 Milestone)',
          'Opsi Harga': 'Paket Core Rp 28 Juta vs Paket Growth Rp 42 Juta',
        },
      },
    ],
  },
  {
    id: 'presentasi-produk',
    pillarId: 'presentasi-deck',
    title: 'Presentasi Produk',
    shortTitle: 'Presentasi Produk',
    description:
      'Tampilkan keunggulan produk, demo fitur, dan perbandingan nilai dalam deck presentasi peluncuran maupun sales enablement.',
    iconName: 'PackageCheck',
    accentTone: 'rose',
    roles: [
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Sales & Business Dev',
      'Desain Grafis',
      'Copywriter & Strategist',
      'IT Software Dev',
    ],
    samples: [
      {
        id: 'deck-peluncuran-produk-baru',
        title: 'Deck Peluncuran & Demo Produk Baru',
        subtitle: 'Presentasi fitur berbasis manfaat pengguna & skenario pemakaian nyata',
        description:
          'Ubah spesifikasi teknis yang kaku menjadi cerita produk yang hidup: soroti siapa yang terbantu, perbandingan Sebelum/Sesudah memakai produk, dan panduan demo langsung.',
        difficulty: 'Pemula',
        estimatedTime: '25 menit',
        toolStack: ['Gemini / Claude', 'Figma / Canva', 'Gamma'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'deck-produk',
          caption: 'Pratinjau slide peluncuran produk dengan sorotan 3 pilar manfaat, matriks perbandingan, dan alur demo.',
          resolutionLabel: 'Product Launch Deck',
          highlights: [
            'Menerjemahkan fitur teknis menjadi manfaat emosional & praktis',
            'Tabel perbandingan jujur vs cara kerja konvensional',
            'Alur transisi mulus menuju sesi demo produk langsung',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Konversi Spesifikasi Fitur Menjadi Peta Manfaat',
            tool: 'Gemini / Claude',
            description:
              'Gunakan kerangka "Fitur → Cara Kerja → Manfaat Nyata" agar audiens non-teknis langsung paham kenapa produk ini penting.',
            proTip:
              'Batasi sorotan utama pada 3 keunggulan pembeda terbesar—terlalu banyak fitur sekaligus justru mengaburkan pesan inti.',
          },
          {
            stepNumber: 2,
            title: 'Rancang Slide Visual Produk & Matriks Perbandingan',
            tool: 'Figma / Canva / Gamma',
            description:
              'Tampilkan foto/mockup produk berukuran besar dengan callout singkat serta slide perbandingan "Cara Lama vs Cara Baru".',
            proTip:
              'Sediakan slide transisi "Mari Lihat Langsung" tepat sebelum beralih ke demo langsung atau video singkat.',
          },
          {
            stepNumber: 3,
            title: 'Siapkan Slide Penawaran Awal & FAQ Pelanggan',
            tool: 'Canva / Google Slides',
            description:
              'Akhiri deck dengan harga peluncuran, bonus pendaftar awal, serta 4 jawaban FAQ paling umum (garansi, onboarding, dukungan).',
            proTip:
              'Sertakan QR Code bersih di slide penutup agar audiens di ruangan bisa langsung mencoba atau mendaftar dari ponsel.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Product Marketing Manager.

Susun Presentasi Peluncuran Produk (9 Slide) untuk memperkenalkan [Nama Produk] kepada [Target Audiens].

Informasi Produk:
- Kategori & Fungsi Utama: [Fungsi Produk]
- 3 Fitur Pembeda Terkuat: [Fitur Unggulan]
- Harga / Skema Paket: [Harga Produk]

Hasilkan:
1. Rincian 9 Slide (Judul Menarik | Poin Manfaat Singkat | Arahan Visual Mockup/Foto | Naskah Presentasi).
2. Tabel perbandingan "Cara Lama vs Menggunakan [Nama Produk]".
3. 4 pertanyaan FAQ pelanggan beserta jawaban singkat yang meyakinkan.`,
        defaultVariables: {
          'Nama Produk': 'PolaKas — Aplikasi Kasir & Pembukuan Ringan',
          'Target Audiens': 'Pemilik kedai kopi, barbershop, dan toko ritel independen',
          'Fungsi Produk': 'Mencatat transaksi QRIS/tunai sekaligus membuat laporan laba otomatis di HP',
          'Fitur Unggulan': 'Bisa dipakai offline, rekap HPP otomatis, dan kirim laporan harian ke WhatsApp pemilik',
          'Harga Produk': 'Gratis untuk 1 gerai dasar, Pro Rp 99.000/bulan',
        },
      },
      {
        id: 'company-profile-sales-deck',
        title: 'Company Profile & Katalog Layanan Modern',
        subtitle: 'Deck perkenalan perusahaan ringkas untuk tim sales & kemitraan',
        description:
          'Ganti brosur PDF kuno penuh teks menjadi Company Profile visual 8 slide yang menonjolkan kapabilitas, portofolio unggulan, dan alur kerja sama.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini', 'Canva / Google Slides'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'deck-produk',
          caption: 'Pratinjau deck Company Profile modern berisi profil singkat, kapabilitas layanan, dan portofolio.',
          resolutionLabel: 'Company Profile',
          highlights: [
            'Ringkas hanya 8 slide—cukup dibaca kurang dari 3 menit oleh pengambil keputusan',
            'Menonjolkan angka kredibilitas (tahun berdiri, proyek selesai, sektor klien)',
            'Dilengkapi alur onboarding klien dalam 3 langkah sederhana',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Padatkan Sejarah & Nilai Perusahaan ke Narasi Tajam',
            tool: 'Gemini',
            description:
              'Ringkas profil perusahaan menjadi 1 kalimat positioning kuat, 3 angka pembuktian, dan daftar layanan inti yang mudah dipahami.',
            proTip:
              'Hindari jargon klise seperti "terbaik dan terpercaya"—ganti dengan bukti konkret seperti jumlah proyek atau SLA layanan.',
          },
          {
            stepNumber: 2,
            title: 'Susun Slide Portofolio & Cara Kerja Sama',
            tool: 'Canva / Google Slides',
            description:
              'Tampilkan 3 contoh hasil kerja paling relevan beserta alur kerja 3 tahap (Konsultasi → Eksekusi → Serah Terima).',
            proTip:
              'Buat 1 slide "Layanan Utama" yang mudah disesuaikan sesuai industri calon klien yang sedang ditemui.',
          },
          {
            stepNumber: 3,
            title: 'Tambahkan Halaman Kontak Interaktif',
            tool: 'Canva / Google Slides',
            description:
              'Pasang tautan aktif (clickable link) pada alamat email, situs web, dan nomor WhatsApp bisnis sebelum ekspor PDF.',
            proTip:
              'Beri nama file profesional seperti `Company-Profile-NamaBrand-2026.pdf` sebelum dikirim.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Corporate Brand Strategist.

Susun teks & tata letak Company Profile 8 Slide untuk perusahaan [Nama Perusahaan] yang bergerak di bidang [Bidang Usaha].

Detail Perusahaan:
- Layanan / Produk Inti: [Daftar Layanan]
- Pencapaian & Kredibilitas: [Bukti Kredibilitas]
- Klien Ideal: [Target Klien]

Berikan rincian lengkap Slide 1–8 beserta rekomendasi foto/ikon pendukung dan kalimat pembuka email perkenalan bisnis.`,
        defaultVariables: {
          'Nama Perusahaan': 'Studio Aksara Visual',
          'Bidang Usaha': 'Agensi Produksi Video Komersial & Motion Graphic',
          'Daftar Layanan': 'Video Iklan Produk, Motion Graphic Reels, Fotografi Katalog Studio',
          'Bukti Kredibilitas': 'Berdiri sejak 2021, 120+ proyek selesai untuk 45 brand lokal & nasional',
          'Target Klien': 'Brand FMCG, skincare, kuliner, dan perusahaan teknologi',
        },
      },
    ],
  },
  {
    id: 'presentasi-bahan-ajar',
    pillarId: 'presentasi-deck',
    title: 'Presentasi Bahan Ajar',
    shortTitle: 'Presentasi Bahan Ajar',
    description:
      'Ubah bab buku atau modul pelatihan menjadi slide mengajar visual, interaktif, dan mudah dipahami peserta didik.',
    iconName: 'BookOpen',
    accentTone: 'lavender',
    roles: [
      'Guru',
      'Dosen & Trainer',
      'Mahasiswa',
      'Content Creator',
      'IT Support',
    ],
    samples: [
      {
        id: 'slide-mengajar-interaktif-kurmer',
        title: 'Slide Mengajar Interaktif Kurikulum Merdeka',
        subtitle: 'Kurasi materi dari PDF buku paket via NotebookLM → slide visual kelas',
        description:
          'Rancang presentasi kelas 10 slide yang memadukan pertanyaan pemantik, penjelasan visual bertahap, mini-kuis diskusi, dan refleksi akhir tanpa membuat siswa mengantuk.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['NotebookLM', 'Gemini', 'Gamma / Canva Education'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'deck-ajar',
          caption: 'Pratinjau slide bahan ajar kelas: Pemantik → Peta Konsep → Studi Kasus → Kuis Cepat & Refleksi.',
          resolutionLabel: 'Slide Kelas 16:9',
          highlights: [
            '100% mengacu pada buku teks/kurikulum resmi lewat NotebookLM',
            'Memuat 2 slide aktivitas diskusi & kuis cepat di tengah sesi',
            'Font besar & kontras tinggi terbaca jelas dari bangku paling belakang',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Ekstrak Konsep Inti & Contoh Nyata dari Buku Paket',
            tool: 'NotebookLM',
            description:
              'Unggah bab PDF buku ajar ke NotebookLM lalu minta pemetaan 4 konsep utama, istilah penting, dan 1 studi kasus kehidupan sehari-hari.',
            proTip:
              'Pastikan definisi kunci di slide tetap persis sama dengan buku teks agar siswa tidak bingung saat ujian.',
          },
          {
            stepNumber: 2,
            title: 'Susun Alur 10 Slide Interaktif (Bukan Dinding Teks)',
            tool: 'Gemini',
            description:
              'Format materi menjadi: Slide 1 Judul & Tujuan, Slide 2 Pertanyaan Pemantik, Slide 3–6 Penjelasan Visual + Analogi, Slide 7–8 Kuis Diskusi Kelompok, Slide 9 Ringkasan, Slide 10 Refleksi.',
            proTip:
              'Gunakan aturan maksimal 5 baris singkat per slide; letakkan penjelasan detail guru di bagian Speaker Notes.',
          },
          {
            stepNumber: 3,
            title: 'Bangun Visual Slide Ramah Proyektor Kelas',
            tool: 'Gamma / Canva Education',
            description:
              'Generate desain slide dengan latar bersih terang, ukuran teks minimal 24pt, dan ilustrasi diagram jelas agar tetap terbaca meski ruang kelas terang.',
            proTip:
              'Sediakan versi PDF ringkas (handout 2 slide per halaman) untuk dibagikan ke siswa setelah jam pelajaran.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Desainer Instruksional & Guru Kreatif Indonesia.

Buat kerangka Presentasi Bahan Ajar Interaktif (10 Slide) untuk mata pelajaran [Mata Pelajaran] jenjang [Jenjang & Kelas] dengan topik [Topik Pelajaran].

Detail Pembelajaran:
- Durasi Pertemuan: [Durasi Kelas]
- Tujuan Pembelajaran: [Tujuan Belajar]
- Sumber Materi Ringkas: [Ringkasan Materi]

Susun output siap eksekusi ke Canva Education / Gamma / Google Slides:
1. Rincian Slide 1–10 (Judul Slide | Teks Singkat Layar maks 35 kata | Ide Diagram/Ilustrasi | Catatan Mengajar Guru).
2. 2 pertanyaan kuis pemantik diskusi kelas beserta kunci pembahasannya.
3. 1 aktivitas refleksi 3 menit di slide penutup.`,
        defaultVariables: {
          'Mata Pelajaran': 'Biologi / IPA Terpadu',
          'Jenjang & Kelas': 'SMA Kelas X (Fase E)',
          'Topik Pelajaran': 'Ekosistem, Rantai Makanan, dan Keseimbangan Alam',
          'Durasi Kelas': '2 × 45 menit',
          'Tujuan Belajar': 'Siswa mampu menjelaskan aliran energi antar tingkat trofik dan menganalisis dampak hilangnya satu spesies',
          'Ringkasan Materi': 'Produsen, konsumen tingkat I-III, dekomposer, piramida energi, dan studi kasus ekosistem sawah Indonesia',
        },
      },
      {
        id: 'deck-pelatihan-workshop-sop',
        title: 'Deck Pelatihan Internal & Workshop SOP',
        subtitle: 'Materi onboarding karyawan baru atau pelatihan teknis IT langkah demi langkah',
        description:
          'Ubah dokumen SOP panjang menjadi presentasi pelatihan praktis lengkap dengan diagram alur, studi kesalahan umum, dan lembar simulasi praktik.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['NotebookLM', 'Gemini', 'Google Slides'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'deck-ajar',
          caption: 'Pratinjau slide pelatihan SOP internal dengan diagram alur kerja, perbandingan Benar vs Salah, dan checklist.',
          resolutionLabel: 'Training Deck',
          highlights: [
            'Mengubah dokumen teks SOP panjang menjadi alur visual 4 langkah',
            'Menampilkan contoh kasus "Yang Harus Dilakukan vs Yang Dihindari"',
            'Dilengkapi mini-simulasi praktik untuk menguji pemahaman peserta',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Ringkas Dokumen SOP & Kebijakan Internal',
            tool: 'NotebookLM',
            description:
              'Masukkan file PDF SOP atau panduan sistem ke NotebookLM untuk menyaring alur wajib, batas waktu (SLA), dan eskalasi masalah.',
            proTip:
              'Kelompokkan prosedur berdasarkan peran peserta agar tidak membuang waktu membahas bagian yang bukan tugas mereka.',
          },
          {
            stepNumber: 2,
            title: 'Susun Slide Pelatihan Berbasis Skenario Nyata',
            tool: 'Gemini',
            description:
              'Buat 8–10 slide berisi tujuan sesi, diagram alur SOP, 3 kesalahan paling sering terjadi, dan 2 studi kasus latihan.',
            proTip:
              'Sisipkan simulasi praktik 10 menit agar peserta langsung mencoba, bukan hanya mendengarkan pasif.',
          },
          {
            stepNumber: 3,
            title: 'Buat Ringkasan 1 Halaman (Cheat Sheet)',
            tool: 'Google Slides',
            description:
              'Jadikan slide terakhir sebagai ringkasan 1 halaman yang bisa dicetak atau ditempel di grup kerja tim.',
            proTip:
              'Tambahkan tanggal pembaruan SOP di pojok bawah slide agar tim selalu mengacu pada versi terbaru.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Corporate Trainer & Technical Writer.

Ubah materi SOP tentang [Topik Pelatihan] menjadi Presentasi Workshop 8 Slide bagi peserta [Target Peserta].

Poin Penting SOP:
[Ringkasan SOP]

Hasilkan:
1. Rincian Slide 1–8 (Judul | Poin Utama | Ide Diagram Alur / Tabel Do & Don't | Catatan Fasilitator).
2. 2 skenario latihan kasus nyata (roleplay/troubleshooting) untuk sesi praktik peserta.
3. Checklist ringkas 5 poin untuk slide Cheat Sheet penutup.`,
        defaultVariables: {
          'Topik Pelatihan': 'Prosedur Penanganan Tiket Gangguan Jaringan & Eskalasi IT Support',
          'Target Peserta': 'Staf IT Support L1 & Admin Operasional Kantor',
          'Ringkasan SOP':
            'Pencatatan tiket maksimal 5 menit, triase prioritas P1-P3, troubleshooting dasar 15 menit, eskalasi ke L2 jika melewati batas waktu',
        },
      },
    ],
  },

  // =========================================================================
  // PILLAR 4: DEV & UI/UX LAB
  // =========================================================================
  {
    id: 'vibe-coding-fullstack',
    pillarId: 'dev-uiux',
    title: 'Vibe Coding — Web & Aplikasi',
    shortTitle: 'Vibe Coding — Web & App',
    description:
      'Metodologi Vibe Coding lintas proyek: pisahkan peran Owner, Agent A (Analyst/Planner), dan Agent B (Executor) agar jenis web atau aplikasi apa pun terbangun rapi dan minim bug.',
    iconName: 'Code2',
    accentTone: 'lilac',
    roles: ['IT Software Dev', 'IT Support', 'UI/UX Designer', 'Mahasiswa'],
    samples: [
      {
        id: 'arsitektur-multi-role-vibe-coding',
        title: 'Arsitektur & Eksekusi Multi-Role Vibe Coding',
        subtitle:
          'Pola netral lintas proyek: Owner → Agent A (Analyst/Planner) → Agent B (Executor)',
        description:
          'Kerangka kerja project-agnostic untuk membangun web atau aplikasi apa pun tanpa terpaku pada satu jenis sistem. Owner memegang kebutuhan & persetujuan, Agent A (Gemini/ChatGPT/Claude) menyusun PRD hingga paket handoff, lalu Agent B mengeksekusi implementasi & pengujian terarah.',
        difficulty: 'Lanjutan',
        estimatedTime: '60–90 menit',
        workflowMode: 'multi-role',
        status: 'published',
        outcomes: [
          'PRD, aturan bisnis, dan user flow terkunci sebelum baris kode pertama ditulis',
          'Model data, arsitektur, dan kriteria penerimaan (acceptance criteria) siap disetujui Owner',
          'Paket Developer Handoff terstruktur yang siap dieksekusi oleh Agent B',
        ],
        toolStack: [
          'Owner / User (Kebutuhan & Approval)',
          'Agent A: Gemini / ChatGPT / Claude (Analyst & Architect)',
          'Agent B: Antigravity / Codex / VS Code + Coding Extension',
        ],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'fullstack-architecture',
          caption:
            'Alur Multi-Role lintas proyek: Discovery → PRD & Arsitektur → Approval Owner → Handoff Agent B.',
          resolutionLabel: 'Pola Multi-Role',
          highlights: [
            'Project-agnostic: berlaku untuk landing page interaktif, tool internal, SaaS, maupun mobile web',
            'Checkpoint approval eksplisit oleh Owner mencegah kode melenceng dari kebutuhan nyata',
            'VS Code berperan sebagai editor yang dipasangkan dengan coding extension/agent — bukan agent mandiri',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Owner / User: Tetapkan Tujuan, Pengguna, & Kriteria Hasil',
            tool: 'Owner / User',
            description:
              'Tuliskan secara ringkas apa yang ingin dibangun, siapa penggunanya, masalah utama yang diselesaikan, batasan penting (waktu, biaya, teknis), serta definisi hasil yang dianggap selesai.',
            proTip:
              'Jangan memaksakan nama framework atau database sejak awal bila belum menjadi syarat wajib—biarkan Agent A membantu mengevaluasi opsi yang paling pas.',
          },
          {
            stepNumber: 2,
            title:
              'Agent A (Analyst / Planner): Discovery, PRD, Arsitektur, & Handoff',
            tool: 'Gemini / ChatGPT / Claude',
            description:
              'Salin Kickoff Master Prompt dari PolaAI ke Agent A. Agent A bertindak sebagai Senior System Analyst, Solution Architect, & Product Planner untuk menyusun PRD, business rules, user flow, NFR, model data, arsitektur, kontrak API (bila diperlukan), dan rencana pengujian.',
            proTip:
              'Instruksikan Agent A bertanya HANYA jika ada gap material yang memengaruhi keputusan arsitektur, dan wajib meminta persetujuan Anda sebelum membuat paket handoff final.',
          },
          {
            stepNumber: 3,
            title: 'Owner Checkpoint: Review & Setujui Spesifikasi Inti',
            tool: 'Owner / User',
            description:
              'Periksa ruang lingkup MVP, daftar non-tujuan (Out of Scope), aturan bisnis, dan kriteria uji yang disusun Agent A. Berikan koreksi singkat bila ada asumsi yang meleset sebelum masuk fase coding.',
            proTip:
              'Mengoreksi satu paragraf di tahap PRD jauh lebih hemat waktu dibandingkan merombak puluhan file kode setelah eksekusi berjalan.',
          },
          {
            stepNumber: 4,
            title:
              'Agent B (Executor): Implementasi Bertahap & Targeted Testing',
            tool: 'Antigravity / Codex / VS Code + Coding Extension',
            description:
              'Serahkan paket handoff final dari Agent A ke coding agent pilihan Anda (Antigravity, Codex, atau VS Code yang dilengkapi coding extension/agent) untuk dikerjakan per modul beserta pengujian terarah. Catatan: VS Code adalah editor, bukan agent mandiri.',
            proTip:
              'PolaAI selesai pada tahap panduan pola kerja dan Kickoff Master Prompt untuk Agent A—Anda bebas memilih coding agent eksekutor sesuai lingkungan kerja Anda.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Agent A — Senior System Analyst, Solution Architect, dan Product Planner.

Saya (Owner/User) ingin merancang spesifikasi dan rencana teknis untuk proyek berikut:
- Tujuan Proyek: [Tujuan Proyek]
- Target Pengguna: [Target Pengguna]
- Masalah Utama yang Diselesaikan: [Masalah Utama]
- Platform Target: [Platform Target]
- Fitur & Ruang Lingkup Awal: [Fitur & Ruang Lingkup]
- Batasan / Constraint (Teknis, Waktu, Biaya, atau Kebijakan): [Batasan & Constraint]
- Kriteria Hasil yang Diinginkan: [Kriteria Hasil]

Aturan Kolaborasi Multi-Role:
1. Peran Saya (Owner/User): pemegang kebutuhan, keputusan produk, dan pemberi persetujuan (approval).
2. Peran Anda (Agent A — Analyst/Planner): melakukan requirement discovery, menyusun PRD, aturan bisnis, arsitektur, kriteria uji, dan paket handoff.
3. Peran Agent B (Executor): coding agent eksternal (seperti Antigravity, Codex, atau VS Code yang dipasangkan dengan coding extension/agent — catatan: VS Code adalah editor, bukan agent mandiri) yang akan menerima paket handoff Anda untuk implementasi dan targeted testing.

Tahapan Kerja yang Wajib Anda Ikuti:
1. Requirement Discovery Terarah: Ajukan pertanyaan klarifikasi HANYA jika ada gap material yang memengaruhi ruang lingkup atau arsitektur. Jika informasi sudah memadai, nyatakan asumsi secara eksplisit.
2. Objective, Context, & Batasan Ruang Lingkup: Kunci tujuan utama, daftar fitur inti (MVP), dan hal yang eksplisit di luar ruang lingkup (Out of Scope).
3. PRD, Business Rules, & User Flow: Jelaskan alur utama pengguna, aturan bisnis, serta skenario edge case dan pesan error yang wajar.
4. Non-Functional Requirements (NFR), Model Data, & Arsitektur: Rancang struktur data, pemisahan modul, serta kontrak API (HANYA jika proyek membutuhkan backend/API; jika cukup client-side/statis, jelaskan alasannya).
5. Rencana Pengujian & Acceptance Criteria: Tetapkan kriteria terukur agar hasil implementasi Agent B dapat diverifikasi secara objektif.
6. Checkpoint Approval Owner: Berhenti di tahap spesifikasi ini dan minta persetujuan saya terlebih dahulu SEBELUM menyusun paket final Developer Handoff untuk Agent B.`,
        prompts: [
          {
            id: 'vibe-kickoff-agent-a',
            title: 'Instruksi Awal — AI Perencana (Analis & Arsitek)',
            intent:
              'Memulai proyek web atau aplikasi apa pun secara netral bersama Agent A hingga menghasilkan PRD, arsitektur, approval checkpoint, dan paket handoff Agent B.',
            kind: 'kickoff',
            keywords: [
              'vibe coding',
              'agent a',
              'analyst',
              'planner',
              'architect',
              'prd',
              'handoff',
              'multi-role',
              'web',
              'aplikasi',
            ],
            status: 'published',
            variables: [
              {
                name: 'Tujuan Proyek',
                placeholder:
                  'Jelaskan hasil utama yang ingin dicapai aplikasi/web Anda',
                multiline: true,
              },
              {
                name: 'Target Pengguna',
                placeholder:
                  'Siapa pengguna utamanya dan dalam konteks apa mereka memakainya',
              },
              {
                name: 'Masalah Utama',
                placeholder:
                  'Hambatan atau proses manual apa yang ingin diselesaikan',
                multiline: true,
              },
              {
                name: 'Platform Target',
                placeholder:
                  'Misal: Web responsif desktop & mobile, PWA, atau aplikasi internal browser',
              },
              {
                name: 'Fitur & Ruang Lingkup',
                placeholder:
                  'Daftar kemampuan utama yang dibutuhkan pada versi pertama',
                multiline: true,
              },
              {
                name: 'Batasan & Constraint',
                placeholder:
                  'Misal: 100% statis tanpa biaya server, wajib mudah dipakai di ponsel, atau target waktu',
              },
              {
                name: 'Kriteria Hasil',
                placeholder:
                  'Tanda konkret bahwa versi pertama siap dipakai atau dirilis',
                multiline: true,
              },
            ],
            template: `Bertindaklah sebagai Agent A — Senior System Analyst, Solution Architect, dan Product Planner.

Saya (Owner/User) ingin merancang spesifikasi dan rencana teknis untuk proyek berikut:
- Tujuan Proyek: [Tujuan Proyek]
- Target Pengguna: [Target Pengguna]
- Masalah Utama yang Diselesaikan: [Masalah Utama]
- Platform Target: [Platform Target]
- Fitur & Ruang Lingkup Awal: [Fitur & Ruang Lingkup]
- Batasan / Constraint (Teknis, Waktu, Biaya, atau Kebijakan): [Batasan & Constraint]
- Kriteria Hasil yang Diinginkan: [Kriteria Hasil]

Aturan Kolaborasi Multi-Role:
1. Peran Saya (Owner/User): pemegang kebutuhan, keputusan produk, dan pemberi persetujuan (approval).
2. Peran Anda (Agent A — Analyst/Planner): melakukan requirement discovery, menyusun PRD, aturan bisnis, arsitektur, kriteria uji, dan paket handoff.
3. Peran Agent B (Executor): coding agent eksternal (seperti Antigravity, Codex, atau VS Code yang dipasangkan dengan coding extension/agent — catatan: VS Code adalah editor, bukan agent mandiri) yang akan menerima paket handoff Anda untuk implementasi dan targeted testing.

Tahapan Kerja yang Wajib Anda Ikuti:
1. Requirement Discovery Terarah: Ajukan pertanyaan klarifikasi HANYA jika ada gap material yang memengaruhi ruang lingkup atau arsitektur. Jika informasi sudah memadai, nyatakan asumsi secara eksplisit.
2. Objective, Context, & Batasan Ruang Lingkup: Kunci tujuan utama, daftar fitur inti (MVP), dan hal yang eksplisit di luar ruang lingkup (Out of Scope).
3. PRD, Business Rules, & User Flow: Jelaskan alur utama pengguna, aturan bisnis, serta skenario edge case dan pesan error yang wajar.
4. Non-Functional Requirements (NFR), Model Data, & Arsitektur: Rancang struktur data, pemisahan modul, serta kontrak API (HANYA jika proyek membutuhkan backend/API; jika cukup client-side/statis, jelaskan alasannya).
5. Rencana Pengujian & Acceptance Criteria: Tetapkan kriteria terukur agar hasil implementasi Agent B dapat diverifikasi secara objektif.
6. Checkpoint Approval Owner: Berhenti di tahap spesifikasi ini dan minta persetujuan saya terlebih dahulu SEBELUM menyusun paket final Developer Handoff untuk Agent B.`,
            defaultVariables: {
              'Tujuan Proyek':
                'Membangun web portal pemesanan layanan bengkel & estimasi biaya transparan bagi pelanggan',
              'Target Pengguna':
                'Pemilik kendaraan pribadi dan admin penerima order bengkel',
              'Masalah Utama':
                'Pelanggan sulit memperkirakan estimasi biaya dan antrean servis tanpa bolak-balik bertanya lewat chat',
              'Platform Target':
                'Web responsif mobile-first (dapat diakses dari browser ponsel & desktop)',
              'Fitur & Ruang Lingkup':
                'Katalog paket servis, kalkulator estimasi biaya, pemilihan slot jadwal, dan ringkasan booking siap kirim',
              'Batasan & Constraint':
                'Fokus pada alur cepat di jaringan seluler, tanpa integrasi pembayaran daring pada versi pertama',
              'Kriteria Hasil':
                'Pelanggan dapat memilih layanan hingga mendapatkan estimasi dan jadwal dalam kurang dari 2 menit tanpa kebingungan',
            },
          },
          {
            id: 'vibe-audit-prd-gap',
            title: 'Audit Gap & Edge Case Sebelum Approval',
            intent:
              'Menguji draf PRD/arsitektur buatan Agent A terhadap potensi ambiguitas, risiko keamanan, dan skenario gagal sebelum dieksekusi Agent B.',
            kind: 'supplementary',
            keywords: ['audit', 'prd', 'edge case', 'review', 'risiko'],
            status: 'published',
            variables: [
              {
                name: 'Ringkasan Spesifikasi Saat Ini',
                placeholder:
                  'Tempel ringkasan PRD atau keputusan arsitektur yang ingin diaudit',
                multiline: true,
              },
              {
                name: 'Area Paling Rawan',
                placeholder:
                  'Misal: validasi input, peran akses, responsivitas mobile, atau sinkronisasi data',
              },
            ],
            template: `Bertindaklah sebagai Technical Reviewer untuk spesifikasi proyek berikut:

Ringkasan Spesifikasi:
[Ringkasan Spesifikasi Saat Ini]

Fokus Audit Prioritas: [Area Paling Rawan]

Lakukan review ringkas dan langsung pada inti:
1. Identifikasi maksimal 5 ambiguitas atau gap material yang bisa membuat Agent B salah menafsirkan kebutuhan.
2. Sorot skenario edge case penting (data kosong, input tidak valid, gagal jaringan/penyimpanan, atau perbedaan perangkat).
3. Berikan usulan revisi konkret agar spesifikasi siap disetujui Owner sebelum handoff.`,
            defaultVariables: {
              'Ringkasan Spesifikasi Saat Ini':
                'Draf PRD portal booking layanan dengan pilihan paket, estimasi harga, dan slot jadwal harian',
              'Area Paling Rawan':
                'Bentrok jadwal pada jam yang sama, pembatalan booking, dan validasi nomor kontak',
            },
          },
          {
            id: 'vibe-qa-acceptance-checklist',
            title: 'Checklist Verifikasi & Targeted QA Pasca-Build',
            intent:
              'Mengubah acceptance criteria proyek menjadi daftar uji terarah untuk memeriksa hasil pekerjaan Agent B.',
            kind: 'supplementary',
            keywords: ['qa', 'testing', 'acceptance', 'verifikasi', 'checklist'],
            status: 'published',
            variables: [
              {
                name: 'Fitur yang Selesai Dibangun',
                placeholder:
                  'Sebutkan modul atau halaman yang baru diselesaikan oleh Agent B',
                multiline: true,
              },
              {
                name: 'Perangkat & Ukuran Layar Target',
                placeholder:
                  'Misal: Mobile 360px, Tablet 768px, Desktop 1280px+',
              },
            ],
            template: `Bertindaklah sebagai QA Engineer untuk memverifikasi hasil implementasi berikut:

Fitur yang Baru Selesai:
[Fitur yang Selesai Dibangun]

Target Perangkat: [Perangkat & Ukuran Layar Target]

Susun rencana targeted QA yang ringkas dan dapat langsung dieksekusi:
1. Daftar skenario Happy Path & Negative/Edge Case utama beserta hasil yang diharapkan.
2. Daftar cek regresi untuk fitur existing yang berdekatan.
3. Daftar pemeriksaan tampilan responsif, aksesibilitas dasar, dan konsistensi data sebelum rilis.`,
            defaultVariables: {
              'Fitur yang Selesai Dibangun':
                'Halaman katalog layanan, formulir pemilihan slot jadwal, dan halaman ringkasan estimasi',
              'Perangkat & Ukuran Layar Target':
                'Mobile 360px, Tablet 768px, dan Desktop 1280px/1440px',
            },
          },
        ],
        defaultVariables: {
          'Tujuan Proyek':
            'Membangun web portal pemesanan layanan bengkel & estimasi biaya transparan bagi pelanggan',
          'Target Pengguna':
            'Pemilik kendaraan pribadi dan admin penerima order bengkel',
          'Masalah Utama':
            'Pelanggan sulit memperkirakan estimasi biaya dan antrean servis tanpa bolak-balik bertanya lewat chat',
          'Platform Target':
            'Web responsif mobile-first (dapat diakses dari browser ponsel & desktop)',
          'Fitur & Ruang Lingkup':
            'Katalog paket servis, kalkulator estimasi biaya, pemilihan slot jadwal, dan ringkasan booking siap kirim',
          'Batasan & Constraint':
            'Fokus pada alur cepat di jaringan seluler, tanpa integrasi pembayaran daring pada versi pertama',
          'Kriteria Hasil':
            'Pelanggan dapat memilih layanan hingga mendapatkan estimasi dan jadwal dalam kurang dari 2 menit tanpa kebingungan',
        },
      },
      {
        id: 'vibe-coding-prototipe-cepat',
        title: 'Vibe Coding Single-Agent untuk Prototipe & Utilitas Cepat',
        subtitle:
          'Pola ringkas tanpa multi-role untuk kalkulator, landing page, atau micro-app statis',
        description:
          'Tidak semua proyek memerlukan pemisahan multi-role yang berat. Untuk prototipe cepat, alat bantu browser, atau halaman statis berlingkup kecil, gunakan pola Single-Agent dengan spesifikasi satu layar yang ketat dan verifikasi langsung.',
        difficulty: 'Pemula',
        estimatedTime: '25–40 menit',
        workflowMode: 'single-agent',
        status: 'published',
        noSamples: true,
        outcomes: [
          'Prototipe atau micro-app berjalan cepat dengan cakupan fitur yang disiplin',
          'Tidak terjebak over-engineering pada kebutuhan sederhana',
        ],
        toolStack: [
          'Owner / User (Brief Ringkas)',
          '1 AI Coding Tool / Canvas (Gemini / Claude / Codex / Antigravity)',
          'Browser Uji Responsif',
        ],
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Batasi Ruang Lingkup Menjadi 1 Tujuan Utama',
            tool: 'Owner / User',
            description:
              'Pastikan proyek cukup kecil untuk dikerjakan dalam 1–2 iterasi (misalnya 1–3 halaman atau 1 utilitas interaktif tanpa database rumit).',
            proTip:
              'Jika proyek mulai memerlukan multi-peran pengguna, database relasional, atau banyak integrasi, pindahlah ke panduan Multi-Role Vibe Coding.',
          },
          {
            stepNumber: 2,
            title: 'Jalankan Kickoff Single-Agent dengan Kriteria Jelas',
            tool: 'AI Coding Tool / Canvas',
            description:
              'Gunakan Kickoff Prompt di tab Master Prompt Builder untuk mendefinisikan tujuan, tampilan, input/output, dan aturan validasi sebelum kode ditulis.',
            proTip:
              'Minta AI menulis rencana 5 poin singkat terlebih dahulu sebelum menghasilkan kode agar Anda bisa memotong fitur yang tidak perlu.',
          },
          {
            stepNumber: 3,
            title: 'Uji Langsung di Desktop & Ponsel Lalu Poles Bertahap',
            tool: 'Browser',
            description:
              'Coba seluruh tombol dengan input kosong, input ekstrem, serta ukuran layar sempit (360px), lalu minta perbaikan terarah per poin.',
            proTip:
              'Sampaikan koreksi secara spesifik per komponen alih-alih meminta AI menulis ulang seluruh halaman.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Product Engineer untuk membangun prototipe cepat secara rapi dan terfokus.

Konteks Proyek:
- Tujuan Utama: [Tujuan Utama]
- Pengguna Target: [Pengguna Target]
- Alur Input → Proses → Output: [Alur Utama]
- Gaya Tampilan & Perangkat: [Gaya & Perangkat]
- Hal yang TIDAK Perlu Dibuat (Out of Scope): [Di Luar Ruang Lingkup]

Instruksi Eksekusi:
1. Tampilkan rencana implementasi singkat (maksimal 5 poin) sebelum menulis kode.
2. Bangun kode yang bersih, responsif untuk mobile & desktop, serta tangani kondisi input kosong/tidak valid.
3. Setelah selesai, tuliskan 5 langkah pemeriksaan mandiri agar saya dapat memverifikasi seluruh fungsi inti.`,
        prompts: [
          {
            id: 'vibe-single-kickoff',
            title: 'Instruksi Awal — Single-Agent Prototipe Cepat',
            intent:
              'Membangun micro-app, kalkulator, atau halaman statis berlingkup kecil secara cepat tanpa over-engineering.',
            kind: 'kickoff',
            keywords: [
              'single-agent',
              'prototipe',
              'micro-app',
              'cepat',
              'vibe coding',
            ],
            status: 'published',
            variables: [
              {
                name: 'Tujuan Utama',
                placeholder:
                  'Apa satu masalah spesifik yang diselesaikan alat/halaman ini',
                multiline: true,
              },
              {
                name: 'Pengguna Target',
                placeholder: 'Siapa yang akan menggunakannya',
              },
              {
                name: 'Alur Utama',
                placeholder:
                  'Jelaskan langkah dari input pengguna hingga hasil yang ditampilkan',
                multiline: true,
              },
              {
                name: 'Gaya & Perangkat',
                placeholder:
                  'Misal: Bersih & minimalis, optimal untuk ponsel 360px dan desktop',
              },
              {
                name: 'Di Luar Ruang Lingkup',
                placeholder:
                  'Misal: Tanpa login, tanpa database, tanpa integrasi pembayaran',
              },
            ],
            template: `Bertindaklah sebagai Product Engineer untuk membangun prototipe cepat secara rapi dan terfokus.

Konteks Proyek:
- Tujuan Utama: [Tujuan Utama]
- Pengguna Target: [Pengguna Target]
- Alur Input → Proses → Output: [Alur Utama]
- Gaya Tampilan & Perangkat: [Gaya & Perangkat]
- Hal yang TIDAK Perlu Dibuat (Out of Scope): [Di Luar Ruang Lingkup]

Instruksi Eksekusi:
1. Tampilkan rencana implementasi singkat (maksimal 5 poin) sebelum menulis kode.
2. Bangun kode yang bersih, responsif untuk mobile & desktop, serta tangani kondisi input kosong/tidak valid.
3. Setelah selesai, tuliskan 5 langkah pemeriksaan mandiri agar saya dapat memverifikasi seluruh fungsi inti.`,
            defaultVariables: {
              'Tujuan Utama':
                'Membuat kalkulator pembagian anggaran bulanan sederhana yang bisa langsung dicetak atau disalin ringkasannya',
              'Pengguna Target': 'Pekerja muda & freelancer',
              'Alur Utama':
                'Pengguna memasukkan pemasukan bulanan → memilih proporsi kebutuhan/tabungan/keinginan → melihat rincian nominal otomatis',
              'Gaya & Perangkat':
                'Bersih, kontras tinggi, nyaman di ponsel 360px maupun desktop',
              'Di Luar Ruang Lingkup':
                'Tanpa akun login, tanpa sinkronisasi cloud, tanpa koneksi rekening bank',
            },
          },
          {
            id: 'vibe-single-polish',
            title: 'Iterasi Perbaikan Terarah (Tanpa Rewrite Total)',
            intent:
              'Memperbaiki bug spesifik atau merapikan tampilan komponen tertentu tanpa merusak bagian yang sudah bekerja.',
            kind: 'supplementary',
            keywords: ['perbaikan', 'iterasi', 'bug', 'polish'],
            status: 'published',
            variables: [
              {
                name: 'Bagian yang Bermasalah',
                placeholder:
                  'Sebutkan halaman, tombol, atau perilaku yang keliru',
              },
              {
                name: 'Perilaku yang Diinginkan',
                placeholder:
                  'Jelaskan hasil yang benar setelah perbaikan diterapkan',
                multiline: true,
              },
            ],
            template: `Lakukan perbaikan terarah HANYA pada bagian berikut tanpa mengubah fitur lain yang sudah berjalan baik:

- Bagian yang Bermasalah: [Bagian yang Bermasalah]
- Perilaku yang Diinginkan: [Perilaku yang Diinginkan]

Jelaskan akar masalah secara singkat, terapkan perubahan minimal pada kode terkait, lalu sebutkan cara menguji bahwa bug tersebut sudah teratasi.`,
            defaultVariables: {
              'Bagian yang Bermasalah':
                'Tombol reset pada layar ponsel 360px melebar keluar dari kartu',
              'Perilaku yang Diinginkan':
                'Tombol membungkus rapi di dalam kartu tanpa menimbulkan scroll horizontal',
            },
          },
        ],
        defaultVariables: {
          'Tujuan Utama':
            'Membuat kalkulator pembagian anggaran bulanan sederhana yang bisa langsung dicetak atau disalin ringkasannya',
          'Pengguna Target': 'Pekerja muda & freelancer',
          'Alur Utama':
            'Pengguna memasukkan pemasukan bulanan → memilih proporsi kebutuhan/tabungan/keinginan → melihat rincian nominal otomatis',
          'Gaya & Perangkat':
            'Bersih, kontras tinggi, nyaman di ponsel 360px maupun desktop',
          'Di Luar Ruang Lingkup':
            'Tanpa akun login, tanpa sinkronisasi cloud, tanpa koneksi rekening bank',
        },
      },
    ],
  },
  {
    id: 'static-web-mobile',
    pillarId: 'dev-uiux',
    title: 'Static Web & Mobile App',
    shortTitle: 'Static Web & Mobile',
    description:
      'Ciptakan situs statis super cepat, portofolio interaktif, hingga web app mobile-first langsung dari satu prompt terstruktur.',
    iconName: 'Smartphone',
    accentTone: 'rose',
    roles: [
      'IT Software Dev',
      'UI/UX Designer',
      'Desain Grafis',
      'Owner UMKM & Bisnis',
      'Digital Marketing',
      'Mahasiswa',
    ],
    samples: [
      {
        id: 'website-portofolio-cv-interaktif',
        title: 'Website Portofolio & CV Interaktif',
        subtitle: 'Personal web responsif dengan studi kasus & mode cetak CV',
        description:
          'Bangun situs portofolio pribadi yang bersih, cepat dimuat tanpa backend, dilengkapi filter proyek dan tampilan cetak CV rapi.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini Canvas / Claude Artifacts / GPT', 'Tailwind CSS', 'Cloudflare Pages'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'portfolio-cv',
          caption: 'Pratinjau halaman portofolio minimalis dengan daftar studi kasus & tombol kontak.',
          resolutionLabel: 'Static Web SPA',
          highlights: [
            'Skor kecepatan tinggi (100% statis tanpa ketergantungan server)',
            'Struktur studi kasus: Tantangan → Peran → Hasil Terukur',
            'Siap ekspor ke PDF bersih lewat media print CSS',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Susun Materi Profil & Studi Kasus Terukur',
            tool: 'Gemini Canvas / Claude Artifacts / GPT',
            description:
              'Konversi pengalaman kerja mentah menjadi ringkasan profil tajam dan 3 studi kasus dengan metrik dampak nyata.',
            proTip:
              'Gunakan rumus "Meningkatkan X sebesar Y% melalui Z" pada setiap proyek agar rekruter langsung menangkap nilai Anda.',
          },
          {
            stepNumber: 2,
            title: 'Generate & Pratinjau Kode Interaktif Secara Langsung',
            tool: 'Gemini Canvas / Claude Artifacts',
            description:
              'Jalankan Master Prompt di Canvas/Artifacts untuk melihat hasil desain secara real-time, lalu revisi jarak, tipografi, dan responsivitas mobile.',
            proTip:
              'Minta dukungan Light/Dark mode serta tombol "Cetak / Unduh CV" berbasis `@media print` dalam satu kali generasi.',
          },
          {
            stepNumber: 3,
            title: 'Deploy Gratis ke Hosting Statis dengan Domain Kustom',
            tool: 'Cloudflare Pages / Vercel',
            description:
              'Unggah folder build atau sambungkan repositori GitHub untuk mendapatkan HTTPS otomatis dan waktu muat di bawah 1 detik.',
            proTip:
              'Lengkapi tag OpenGraph (`og:title`, `og:description`) agar tautan terlihat profesional saat dibagikan di LinkedIn atau WhatsApp.',
          },
        ],
        promptTemplate: `Buat website portofolio & CV interaktif 100% statis (React + Tailwind CSS) dalam Bahasa Indonesia untuk [Nama & Profesi].

Profil Singkat:
- Fokus Keahlian: [Keahlian Utama]
- Pengalaman / Latar Belakang: [Ringkasan Pengalaman]
- 3 Proyek Unggulan: [Daftar Proyek]
- Gaya Desain: [Gaya Desain]

Persyaratan Teknis & UX:
1. Layout bersih berfokus pada tipografi, bebas elemen klise berlebihan, responsif di desktop dan ponsel.
2. Fitur filter kategori proyek, modal detail studi kasus, dan tombol salin email 1-klik.
3. Tombol "Simpan CV (PDF)" yang memicu tampilan cetak bersih melalui CSS print.
4. Semua data profil disimpan rapi dalam satu objek konfigurasi agar mudah saya perbarui kapan saja.`,
        defaultVariables: {
          'Nama & Profesi': 'Raka Pratama — Product Designer & Frontend Engineer',
          'Keahlian Utama': 'Design System, React TypeScript, Prototyping, Riset Usability',
          'Ringkasan Pengalaman': '5 tahun merancang aplikasi fintech dan SaaS B2B di Jakarta',
          'Daftar Proyek': 'Redesign Aplikasi Kasir UMKM, Design System Bank Digital, Dashboard Logistik Nasional',
          'Gaya Desain': 'Editorial minimalis modern dengan aksen Ungu #7C3AED',
        },
      },
      {
        id: 'katalog-mobile-whatsapp',
        title: 'Katalog Produk Mobile-First & Order WhatsApp',
        subtitle: 'Web app toko ringkas dengan keranjang belanja otomatis ke WA',
        description:
          'Solusi cepat bagi UMKM untuk memiliki katalog web berkecepatan kilat yang langsung menyusun format pesanan rapi ke WhatsApp admin.',
        difficulty: 'Pemula',
        estimatedTime: '25 menit',
        toolStack: ['Gemini Canvas / Claude Artifacts / GPT', 'Tailwind CSS', 'Netlify'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'mobile-catalog',
          caption: 'Pratinjau katalog toko mobile-first dengan keranjang & tombol kirim pesanan WhatsApp.',
          resolutionLabel: 'Mobile Web App',
          highlights: [
            'Navigasi jempol ramah layar ponsel dengan tombol tambah cepat',
            'Perhitungan subtotal otomatis dalam format Rupiah (Rp)',
            'Generasi tautan `wa.me` berisi rincian item, jumlah, dan alamat',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Rapikan Daftar Produk & Varian Harga',
            tool: 'Gemini Canvas / Claude Artifacts / GPT',
            description:
              'Ubah daftar harga mentah menjadi array JSON terstruktur berisi kategori, harga Rupiah, deskripsi singkat, dan status stok.',
            proTip:
              'Sertakan label kategori singkat (maks 2 kata) agar tab filter horizontal di layar ponsel tidak terpotong.',
          },
          {
            stepNumber: 2,
            title: 'Bangun Antarmuka Katalog & Logika Keranjang WA',
            tool: 'Gemini Canvas / Claude Artifacts',
            description:
              'Buat halaman mobile-first dengan pencarian produk, drawer keranjang bawah, dan generator pesan WhatsApp ter-encode rapi (`encodeURIComponent`).',
            proTip:
              'Simpan isi keranjang di `localStorage` supaya pesanan pelanggan tidak hilang jika halaman tidak sengaja tertutup.',
          },
          {
            stepNumber: 3,
            title: 'Uji di Ponsel & Publikasikan Tautan Bio',
            tool: 'Netlify / Vercel',
            description:
              'Deploy situs statis, uji klik tombol pesan WhatsApp dari ponsel Android & iOS, lalu pasang tautannya di bio Instagram/TikTok.',
            proTip:
              'Pastikan ukuran gambar produk di bawah 200KB (format WebP/JPG terkompresi) agar katalog cepat dibuka di jaringan seluler.',
          },
        ],
        promptTemplate: `Bangun aplikasi web katalog produk mobile-first (100% client-side React + Tailwind CSS) untuk bisnis [Nama Toko].

Detail Bisnis:
- Kategori Produk: [Kategori Produk]
- Nomor WhatsApp Admin (format 628...): [Nomor WA]
- Jam Operasional & Lokasi: [Lokasi Toko]
- Metode Pengiriman / Ambil di Tempat: [Opsi Pengiriman]

Fitur Wajib:
1. Pencarian produk instan dan tab filter kategori.
2. Keranjang belanja interaktif (tambah/kurang qty, catatan per pesanan, hitung total Rp dengan format tabular).
3. Formulir singkat nama & alamat yang menyusun teks pesanan terformat rapi dan membukanya lewat tautan WhatsApp resmi.
4. Data katalog diletakkan pada satu konstanta terpisah agar pemilik toko mudah mengganti harga.`,
        defaultVariables: {
          'Nama Toko': 'Dapur Roti Pagi Bandung',
          'Kategori Produk': 'Roti Sourdough, Pastry, Paket Hampers, Kopi Susu Botol',
          'Nomor WA': '6281234567890',
          'Lokasi Toko': 'Bandung, buka setiap hari 07.00 – 19.00 WIB',
          'Opsi Pengiriman': 'Kurir Instan Kota & Ambil Langsung di Gerai',
        },
      },
    ],
  },
  {
    id: 'uiux-design-upgrade',
    pillarId: 'dev-uiux',
    title: 'UI/UX Design & Upgrade',
    shortTitle: 'UI/UX Design & Upgrade',
    description:
      'Audit antarmuka lama, susun sistem desain modern, dan hasilkan prototipe UI siap pakai memakai Google Stitch, v0, atau Lovable.',
    iconName: 'LayoutDashboard',
    accentTone: 'lavender',
    roles: ['UI/UX Designer', 'Desain Grafis', 'IT Software Dev'],
    samples: [
      {
        id: 'uiux-universal-website-aplikasi',
        title: 'UI/UX Design & Upgrade untuk Website dan Aplikasi',
        subtitle:
          'Alur universal untuk membuat desain baru, meng-upgrade tampilan lama, atau melakukan audit UI/UX memakai AI Perencana → Approval → Google Stitch / v0 / Lovable',
        description:
          'Gunakan panduan universal ini untuk hampir semua jenis website maupun aplikasi (Landing Page, Company Profile, Dashboard, E-Commerce, Aplikasi Mobile, hingga Web App Internal). Pilih jenis pekerjaanmu (Buat Desain Baru, Upgrade Desain Existing, atau Audit UI/UX), susun rancangan dengan AI Perencana, lalu lanjutkan ke AI Pelaksana bila ingin menghasilkan tampilan visual atau prototipe interaktif.',
        difficulty: 'Pemula',
        estimatedTime: '25 menit',
        workflowMode: 'multi-role',
        noSamples: true,
        outcomes: [
          'Arsitektur informasi, tata letak layar, dan prioritas perbaikan UI/UX siap disetujui',
          'Sistem gaya visual ringkas (warna, tipografi, spasi, tombol utama & responsif HP/desktop)',
          'Prompt eksekusi siap tempel untuk Google Stitch, v0, atau Lovable (opsional pada mode Audit)',
        ],
        toolStack: [
          'AI Perencana (ChatGPT / Gemini / Claude)',
          'Approval Anda',
          'AI Pelaksana (Google Stitch / v0 / Lovable — Opsional saat Audit)',
          'Review & Uji Responsif',
        ],
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Tentukan Jenis Pekerjaan, Jenis Produk & Tujuan Utama',
            tool: 'Anda → PolaAI Prompt Builder',
            description:
              'Buka tab Master Prompt Builder lalu pilih Jenis Pekerjaan (Buat Desain Baru, Upgrade Desain Existing, atau Audit UI/UX). Kolom Permasalahan Existing akan muncul otomatis saat kamu memilih Upgrade atau Audit.',
            proTip:
              'Jika kamu punya tangkapan layar UI lama atau contoh tampilan yang kamu suka, siapkan file gambarnya untuk dilampirkan langsung di aplikasi AI nanti.',
          },
          {
            stepNumber: 2,
            title: 'Susun Rencana UX, Hierarki & Spesifikasi UI di AI Perencana',
            tool: 'AI Perencana (ChatGPT / Gemini / Claude)',
            description:
              'Salin Master Prompt ke ChatGPT, Gemini, atau Claude (lampirkan screenshot UI lama atau referensi bila ada). AI Perencana akan menyusun struktur halaman, daftar perbaikan prioritas, token warna/font, serta draf prompt eksekusi.',
            proTip:
              'Minta AI Perencana memakai contoh label & data nyata dari produkmu (bukan Lorem Ipsum) agar kepadatan layar langsung terasa realistis.',
          },
          {
            stepNumber: 3,
            title: 'Persetujuan Kamu: Tinjau Struktur, Kontras & Alur Pengguna',
            tool: 'Kamu (Persetujuan)',
            description:
              'Baca ulang rencana dari AI Perencana sebelum mengeksekusi desain. Pastikan aksi utama setiap halaman jelas, menu tidak berlebihan, dan alur pengguna mudah dipahami orang awam.',
            proTip:
              'Jika kamu memilih mode Audit UI/UX dan hanya butuh laporan rekomendasi perbaikan, kamu boleh berhenti di tahap ini — AI Pelaksana bersifat opsional.',
          },
          {
            stepNumber: 4,
            title: 'Bangun Desain atau Prototipe Interaktif di AI Pelaksana (Opsional untuk Audit)',
            tool: 'Google Stitch / v0 / Lovable',
            description:
              'Untuk mode Buat Desain Baru atau Upgrade Desain Existing, tempel prompt eksekusi yang sudah disetujui ke Google Stitch (eksplorasi visual UI), v0 (komponen & halaman React/Tailwind), atau Lovable (prototipe web app interaktif).',
            proTip:
              'Lakukan iterasi 1 halaman utama terlebih dahulu agar gaya tombol, kartu, dan jarak spasi konsisten sebelum memperluas ke halaman lain.',
          },
          {
            stepNumber: 5,
            title: 'Review Responsif HP & Desktop Sebelum Digunakan',
            tool: 'Anda (Review Akhir)',
            description:
              'Periksa hasil desain pada ukuran layar HP dan desktop: pastikan tidak ada teks terpotong, kontras tulisan terbaca jelas di Light/Dark mode, dan tombol mudah diklik dengan jempol.',
            proTip:
              'Untuk studi kasus spesifik, kamu juga bisa melihat 2 panduan contoh di bawah: Redesign Dashboard SaaS dan Audit Checkout E-Commerce.',
          },
        ],
        prompts: [
          {
            id: 'uiux-universal-website-aplikasi-kickoff',
            title: 'Instruksi Awal — Desain, Upgrade & Audit UI/UX Universal',
            intent:
              'Satu prompt fleksibel untuk merancang UI baru, meng-upgrade tampilan existing, atau melakukan audit UI/UX website & aplikasi lengkap dengan handoff ke Google Stitch, v0, atau Lovable.',
            kind: 'kickoff',
            status: 'published',
            variables: [
              {
                name: 'Jenis Pekerjaan',
                controlType: 'radio',
                options: [
                  {
                    value: 'Buat Desain Baru',
                    label: { id: 'Buat Desain Baru', en: 'Create New Design' },
                  },
                  {
                    value: 'Upgrade Desain Existing',
                    label: {
                      id: 'Upgrade Desain Existing',
                      en: 'Upgrade Existing Design',
                    },
                  },
                  {
                    value: 'Audit UI/UX',
                    label: { id: 'Audit UI/UX', en: 'UI/UX Audit' },
                  },
                ],
                helperText: {
                  id: 'Pilih tujuan utamamu — kolom Permasalahan Existing akan muncul otomatis untuk Upgrade atau Audit.',
                  en: 'Pick your primary goal — the Existing Issues field appears automatically for Upgrade or Audit.',
                },
              },
              {
                name: 'Jenis Produk',
                controlType: 'select',
                allowCustomOption: true,
                customOptionPlaceholder: {
                  id: 'Tulis jenis website atau aplikasi spesifikmu...',
                  en: 'Type your specific website or app type...',
                },
                options: [
                  { value: 'Landing Page', label: { id: 'Landing Page', en: 'Landing Page' } },
                  { value: 'Company Profile', label: { id: 'Company Profile', en: 'Company Profile' } },
                  { value: 'Dashboard', label: { id: 'Dashboard', en: 'Dashboard' } },
                  { value: 'E-Commerce', label: { id: 'E-Commerce', en: 'E-Commerce' } },
                  { value: 'Aplikasi Mobile', label: { id: 'Aplikasi Mobile', en: 'Mobile App' } },
                  { value: 'Web App / Sistem Internal', label: { id: 'Web App / Sistem Internal', en: 'Web App / Internal System' } },
                  { value: 'Portfolio', label: { id: 'Portfolio', en: 'Portfolio' } },
                  { value: 'Blog / Portal', label: { id: 'Blog / Portal', en: 'Blog / Portal' } },
                ],
              },
              {
                name: 'Tujuan Utama',
                controlType: 'textarea',
                multiline: true,
              },
              {
                name: 'Target Pengguna',
                controlType: 'text',
              },
              {
                name: 'Gaya Desain',
                controlType: 'text',
              },
              {
                name: 'Target Perangkat',
                controlType: 'select',
                options: [
                  {
                    value: 'Responsif (HP & Desktop)',
                    label: {
                      id: 'Responsif (HP & Desktop)',
                      en: 'Responsive (Mobile & Desktop)',
                    },
                  },
                  {
                    value: 'Mobile-First (Utama di HP)',
                    label: {
                      id: 'Mobile-First (Utama di HP)',
                      en: 'Mobile-First',
                    },
                  },
                  {
                    value: 'Desktop Workspace',
                    label: { id: 'Desktop Workspace', en: 'Desktop Workspace' },
                  },
                ],
              },
              {
                name: 'Permasalahan Existing',
                controlType: 'textarea',
                multiline: true,
                visibleWhen: {
                  variableName: 'Jenis Pekerjaan',
                  values: ['Upgrade Desain Existing', 'Audit UI/UX'],
                },
                helperText: {
                  id: 'Jelaskan keluhan tampilan saat ini (mis. terlalu ramai, navigasi membingungkan, tombol kecil di HP).',
                  en: 'Describe current UI/UX pain points (e.g., cluttered screen, confusing navigation, tiny mobile buttons).',
                },
              },
              {
                name: 'Branding & Warna',
                controlType: 'text',
              },
              {
                name: 'Referensi UI',
                controlType: 'text',
              },
              {
                name: 'Hasil yang Diinginkan',
                controlType: 'textarea',
                multiline: true,
              },
            ],
            template: `Bertindaklah sebagai Principal Product Designer & UX Architect (AI Perencana).

Bantu saya mengerjakan proyek UI/UX dengan spesifikasi berikut:
- Jenis Pekerjaan: [Jenis Pekerjaan]
- Jenis Produk: [Jenis Produk]
- Tujuan Utama Produk/Halaman: [Tujuan Utama]
- Target Pengguna: [Target Pengguna]
- Gaya Desain yang Diinginkan: [Gaya Desain]
- Target Perangkat: [Target Perangkat]
- Permasalahan Existing (jika Upgrade atau Audit): [Permasalahan Existing]
- Branding, Warna & Tipografi: [Branding & Warna]
- Referensi UI / Inspirasi Tampilan (opsional): [Referensi UI]
- Hasil yang Diinginkan: [Hasil yang Diinginkan]

SUSUN OUTPUT TERSTRUKTUR SIAP APPROVAL SEBELUM EKSEKUSI:
1. Ringkasan Audit / Strategi UX:
   - Jika Jenis Pekerjaan adalah "Audit UI/UX" atau "Upgrade Desain Existing", daftar temuan prioritas (Tinggi / Sedang / Rendah) lengkap dengan alasan UX dan solusi konkretnya.
   - Jika "Buat Desain Baru", susun alur pengguna inti (user flow) dan prioritas informasi per layar.
2. Arsitektur Layout & Hierarki Komponen:
   - Tata letak desktop & mobile ([Target Perangkat]), 1 aksi utama yang jelas per layar, serta contoh teks/data realistis (tanpa Lorem Ipsum).
3. Panduan Visual Ringkas:
   - Palet warna (latar, permukaan kartu, aksen utama, teks kontras AA), skala tipografi, spasi lega, dan state penting (empty, loading, error).
4. Prompt Eksekusi Siap Tempel untuk AI Pelaksana:
   - Buatkan prompt siap pakai untuk Google Stitch, v0, atau Lovable (catatan: jika mode Audit UI/UX saja, jadikan bagian eksekusi ini sebagai opsi lanjutan opsional setelah saya menyetujui daftar perbaikan).`,
            defaultVariables: {
              'Jenis Pekerjaan': 'Upgrade Desain Existing',
              'Jenis Produk': 'Landing Page',
              'Tujuan Utama':
                'Meningkatkan pemahaman pengunjung dalam 10 detik pertama dan mempermudah klik tombol daftar/konsultasi',
              'Target Pengguna':
                'Pemilik UMKM dan calon klien berusia 24–45 tahun yang mengakses lewat HP maupun laptop',
              'Gaya Desain':
                'Modern bersih, lega, kontras teks tegas, tanpa elemen menumpuk',
              'Target Perangkat': 'Responsif (HP & Desktop)',
              'Permasalahan Existing':
                'Hero terlalu padat teks, tombol aksi utama kurang menonjol, dan susunan kartu berantakan di layar HP',
              'Branding & Warna':
                'Ungu Royal #7C3AED, putih bersih #FFFFFF, abu-abu lembut, nuansa ramah & profesional',
              'Referensi UI':
                'Tampilan bersih berhierarki jelas dengan 1 tombol aksi utama di bagian atas',
              'Hasil yang Diinginkan':
                'Daftar perbaikan prioritas, kerangka layout baru desktop & mobile, dan prompt siap tempel untuk Google Stitch / v0 / Lovable',
            },
          },
        ],
        promptTemplate: `Bertindaklah sebagai Principal Product Designer & UX Architect (AI Perencana). Bantu saya mengerjakan [Jenis Pekerjaan] untuk [Jenis Produk] dengan tujuan [Tujuan Utama] bagi [Target Pengguna].`,
      },
      {
        id: 'redesign-dashboard-saas',
        title: 'Redesign Dashboard SaaS Modern',
        subtitle: 'Studi kasus: transformasi antarmuka padat menjadi dashboard bersih berhierarki jelas',
        description:
          'Ubah tampilan admin lama yang penuh tabel rapat menjadi dashboard modern bergaya minimalis dengan fokus metrik utama dan keterbacaan tinggi.',
        difficulty: 'Menengah',
        estimatedTime: '30 menit',
        toolStack: ['Google Stitch', 'v0 by Vercel / Lovable', 'Tailwind CSS'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'dashboard-redesign',
          caption: 'Pratinjau redesign dashboard SaaS dengan sidebar tipis, kartu KPI bersih, dan tabel rapi.',
          resolutionLabel: 'UI System 1440px',
          highlights: [
            'Hierarki visual 60-30-10 dengan kanvas netral dan aksen fokus',
            'Angka metrik & tabel menggunakan `tabular-nums` sejajar vertikal',
            'Dukungan penuh Light Mode dan Dark Mode dengan kontras WCAG AA',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Audit Masalah UX & Tetapkan Token Desain',
            tool: 'Gemini / Claude',
            description:
              'Unggah tangkapan layar UI lama untuk mengidentifikasi masalah kontras, kepadatan informasi, dan hierarki tombol utama vs sekunder.',
            proTip:
              'Tetapkan aturan "1 Aksi Utama per Halaman" agar pengguna tidak bingung memilih tombol mana yang harus diklik terlebih dahulu.',
          },
          {
            stepNumber: 2,
            title: 'Eksplorasi Layout & Komponen Inti',
            tool: 'Google Stitch',
            description:
              'Masukkan prompt spesifikasi layout, palet warna, dan hierarki informasi ke Google Stitch untuk menghasilkan rancangan layar resolusi tinggi.',
            proTip:
              'Sertakan daftar data nyata (bukan Lorem Ipsum) dalam prompt agar proporsi kolom dan panjang label langsung teruji.',
          },
          {
            stepNumber: 3,
            title: 'Konversi ke Kode Interaktif & Poles Micro-Interaction',
            tool: 'v0 by Vercel / Lovable',
            description:
              'Bangun prototipe React + Tailwind yang bisa diklik, lengkapi state kosong (empty state), loading skeleton, dan perilaku responsif tablet/mobile.',
            proTip:
              'Periksa konsistensi radius sudut (`rounded-lg` untuk tombol, `rounded-xl` untuk kartu) di seluruh komponen.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Staff Product Designer yang fokus pada aplikasi produktivitas B2B.

Saya ingin melakukan redesign halaman dashboard [Nama Dashboard] agar jauh lebih bersih, modern, dan mudah dipindai dalam 5 detik.

Konteks Saat Ini:
- Masalah UI Lama: [Masalah UI Lama]
- 4 Metrik Paling Penting: [Metrik Utama]
- Aksi Harian Pengguna: [Aksi Utama]
- Sistem Warna & Font: [Warna & Font]

Hasilkan spesifikasi UI siap pakai untuk Google Stitch / v0 by Vercel / Lovable:
1. Arsitektur informasi (Sidebar, Top Bar, Area Konten Utama, Panel Samping jika relevan).
2. Spesifikasi komponen lengkap (ukuran spasi, radius, kontras Light/Dark Mode, serta aturan tabular-nums).
3. Prompt desain terstruktur (Bahasa Inggris & Indonesia) yang bisa langsung saya tempel ke Google Stitch atau v0.`,
        defaultVariables: {
          'Nama Dashboard': 'Dashboard Operasional & Analitik Penjualan SaaS',
          'Masalah UI Lama': 'Terlalu banyak warna mencolok, tabel sulit dibaca, dan tidak ada hierarki aksi',
          'Metrik Utama': 'Pendapatan Bulan Ini, Pelanggan Aktif, Tingkat Retensi, Tiket Terbuka',
          'Aksi Utama': 'Memantau tren harian, memfilter transaksi, dan mengekspor laporan',
          'Warna & Font': 'Sidebar #523596, Kanvas #FFFFFF, Inspektor #F6F4FF, Aksen #7C3AED, Font Poppins & JetBrains Mono',
        },
      },
      {
        id: 'audit-upgrade-checkout',
        title: 'Audit & Upgrade Halaman Checkout E-Commerce',
        subtitle: 'Kurangi drop-off keranjang dengan alur pembayaran 1 layar',
        description:
          'Evaluasi friksi formulir checkout dan rancang ulang alur ringkasan pesanan yang transparan serta ramah pengguna ponsel Indonesia.',
        difficulty: 'Menengah',
        estimatedTime: '25 menit',
        toolStack: ['Google Stitch', 'v0 by Vercel / Lovable'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'checkout-upgrade',
          caption: 'Pratinjau halaman checkout 2 kolom dengan metode pembayaran lokal (QRIS/VA) & ringkasan transparan.',
          resolutionLabel: 'Conversion UX',
          highlights: [
            'Formulir alamat ringkas dengan validasi kesalahan seketika',
            'Pilihan pembayaran lokal Indonesia (QRIS, Virtual Account, E-Wallet)',
            'Ringkasan total biaya transparan tanpa biaya tersembunyi',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Identifikasi Titik Friksi Formulir Checkout',
            tool: 'Google Stitch / Gemini',
            description:
              'Pangkas kolom formulir yang tidak perlu dan kelompokkan input menjadi 3 blok logis: Pengiriman, Metode Bayar, dan Ringkasan.',
            proTip:
              'Tampilkan estimasi ongkos kirim dan kode promo sebelum tahap akhir agar pembeli tidak kaget saat melihat total bayar.',
          },
          {
            stepNumber: 2,
            title: 'Rancang Varian Layout Desktop & Mobile Sticky CTA',
            tool: 'Google Stitch',
            description:
              'Buat tata letak 2 kolom di desktop (Formulir 65% + Ringkasan 35%) dan 1 kolom ringkas di mobile dengan ringkasan yang dapat diperluas.',
            proTip:
              'Pastikan tinggi tombol bayar mobile minimal 48px dengan label eksplisit seperti "Bayar Rp 245.000".',
          },
          {
            stepNumber: 3,
            title: 'Implementasi Prototipe Interaktif dengan Validasi Nyata',
            tool: 'v0 by Vercel / Lovable',
            description:
              'Tambahkan interaksi pilih kurir, terapkan voucher diskon, dan pesan error ramah jika nomor ponsel atau alamat belum lengkap.',
            proTip:
              'Sertakan indikator keamanan transaksi yang tenang (ikon gembok + teks singkat), bukan banner mencolok yang mengganggu.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Conversion Rate Optimization (CRO) & UX Designer.

Rancang ulang halaman checkout untuk toko online [Jenis Toko] agar meningkatkan penyelesaian pembayaran bagi pelanggan [Profil Pembeli].

Detail Transaksi:
- Metode Pembayaran Lokal: [Metode Pembayaran]
- Opsi Pengiriman: [Opsi Kurir]
- Keluhan Pengguna Saat Ini: [Keluhan Checkout]

Berikan:
1. Daftar 5 perbaikan UX prioritas beserta alasan psikologisnya.
2. Struktur wireframe komponen untuk desktop (2 kolom) dan mobile.
3. Prompt siap pakai untuk Google Stitch / v0 by Vercel / Lovable lengkap dengan state validasi formulir.`,
        defaultVariables: {
          'Jenis Toko': 'Brand Fashion & Aksesoris Lokal',
          'Profil Pembeli': 'Pembeli mobile usia 20–38 tahun di Indonesia',
          'Metode Pembayaran': 'QRIS Instan, BCA/Mandiri Virtual Account, GoPay, OVO',
          'Opsi Kurir': 'Reguler (2–3 hari), Next Day, dan Instan Same-Day',
          'Keluhan Checkout': 'Terlalu banyak langkah pindah halaman dan kolom voucher tersembunyi',
        },
      },
    ],
  },
  {
    id: 'chatbot-telegram',
    pillarId: 'dev-uiux',
    title: 'Chatbot Telegram',
    shortTitle: 'Chatbot Telegram',
    description:
      'Pola perancangan bot Telegram untuk notifikasi, layanan FAQ, hingga pencatatan otomatis dengan keamanan token yang benar.',
    iconName: 'Bot',
    accentTone: 'iris',
    roles: ['IT Software Dev', 'IT Support', 'Owner UMKM & Bisnis', 'Admin & Operasional'],
    samples: [],
  },
  {
    id: 'google-apps-script-dashboard',
    pillarId: 'dev-uiux',
    title: 'Google Apps Script & Dashboard',
    shortTitle: 'Apps Script & Dashboard',
    description:
      'Otomatisasi Google Sheets, Forms, Gmail, dan dashboard web ringan memanfaatkan Google Apps Script dengan batas kuota yang aman.',
    iconName: 'FileSpreadsheet',
    accentTone: 'lavender',
    roles: ['Admin & Operasional', 'IT Support', 'IT Software Dev', 'Finance', 'Owner UMKM & Bisnis'],
    samples: [],
  },
  {
    id: 'deployment-hosting',
    pillarId: 'dev-uiux',
    title: 'Deployment & Hosting',
    shortTitle: 'Deployment & Hosting',
    description:
      'Panduan publikasi web statis maupun aplikasi modern ke Vercel dan Netlify beserta konfigurasi domain, build, dan environment variable.',
    iconName: 'Rocket',
    accentTone: 'amethyst',
    roles: ['IT Software Dev', 'IT Support', 'Mahasiswa', 'UI/UX Designer'],
    samples: [],
  },
  {
    id: 'dokumen-legal-kebijakan',
    pillarId: 'dev-uiux',
    title: 'Dokumen Legal & Kebijakan',
    shortTitle: 'Dokumen Legal & Kebijakan',
    description:
      'Penyusunan draf awal Privacy Policy, Terms of Service, dan kebijakan penggunaan aplikasi yang siap ditinjau secara hukum.',
    iconName: 'ShieldCheck',
    accentTone: 'rose',
    roles: ['Owner UMKM & Bisnis', 'IT Software Dev', 'Admin & Operasional', 'Sales & Business Dev'],
    samples: [],
  },

  // =========================================================================
  // PILLAR 5: WORK, FINANCE & EDU
  // =========================================================================
  {
    id: 'tugas-harian-excel',
    pillarId: 'work-finance-edu',
    title: 'Tugas Harian & Excel',
    shortTitle: 'Tugas Harian & Excel',
    description:
      'Otomatisasi administrasi kantor, rumus Excel kompleks, penomoran surat otomatis, dan kalkulator bisnis siap pakai.',
    iconName: 'Table2',
    accentTone: 'lilac',
    roles: [
      'Admin & Operasional',
      'Owner UMKM & Bisnis',
      'Akuntan',
      'Finance',
      'Sales & Business Dev',
      'IT Support',
      'Sosmed Analis',
      'Guru',
      'Dosen & Trainer',
      'Mahasiswa',
    ],
    samples: [
      {
        id: 'master-excel-surat-masuk-keluar',
        title: 'Master Excel Surat Masuk/Keluar',
        subtitle: 'Sistem agenda surat kantor dengan penomoran otomatis & pencarian cepat',
        description:
          'Buat buku agenda surat masuk dan keluar bebas salah ketik lengkap dengan rumus nomor surat otomatis, dropdown kategori, dan dasbor rekap bulanan.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini', 'Microsoft Excel / Google Sheets', 'Apps Script'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'excel-surat',
          caption: 'Pratinjau tabel agenda surat masuk/keluar dengan penomoran otomatis dan status disposisi.',
          resolutionLabel: 'Template Spreadsheet',
          highlights: [
            'Rumus nomor surat otomatis berformat `001/ADM/XI/2026`',
            'Validasi data dropdown untuk unit tujuan dan status disposisi',
            'Kotak pencarian surat instan memakai fungsi `FILTER` dinamis',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Rancang Struktur Sheet & Format Kode Surat',
            tool: 'Gemini',
            description:
              'Susun 3 lembar kerja rapi: `Surat_Masuk`, `Surat_Keluar`, dan `Referensi_Kode` agar kode divisi dan bulan Romawi selalu konsisten.',
            proTip:
              'Gunakan Excel Table (`Ctrl + T`) supaya rumus otomatis menyalin ke bawah setiap kali baris surat baru ditambahkan.',
          },
          {
            stepNumber: 2,
            title: 'Pasang Rumus Nomor Otomatis & Rekap Status',
            tool: 'Microsoft Excel / Google Sheets',
            description:
              'Terapkan rumus `TEXT`, `ROMAN`, `COUNTIF`, dan `XLOOKUP` untuk men-generate nomor surat keluar otomatis serta menghitung surat yang belum didisposisi.',
            proTip:
              'Gunakan Conditional Formatting lembut (hijau/amber) pada kolom Status Disposisi agar surat mendesak langsung terlihat.',
          },
          {
            stepNumber: 3,
            title: 'Tambahkan Tautan Arsip PDF & Pencarian Cepat',
            tool: 'Google Sheets / Apps Script',
            description:
              'Sediakan kolom tautan Google Drive untuk pindaian PDF surat serta satu panel pencarian di bagian atas sheet.',
            proTip:
              'Kunci (Protect Range) kolom yang berisi rumus otomatis agar tidak sengaja terhapus oleh staf administrasi lain.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Konsultan Administrasi Perkantoran & Pakar Microsoft Excel / Google Sheets.

Buatkan rancangan lengkap Master Spreadsheet "Agenda Surat Masuk & Surat Keluar" untuk [Nama Instansi / Perusahaan].

Ketentuan Penomoran & Alur:
- Format Nomor Surat Keluar: [Format Nomor Surat]
- Daftar Kode Divisi / Unit: [Kode Divisi]
- Status Tindak Lanjut: [Daftar Status]
- Aplikasi Target: [Excel atau Google Sheets]

Berikan output siap praktik:
1. Susunan kolom lengkap (A sampai K) untuk sheet Surat Masuk, Surat Keluar, dan Rekap Bulanan.
2. Rumus exact siap salin (dalam sintaks koma maupun titik koma) untuk nomor surat otomatis, konversi bulan Romawi, dan rekap jumlah per status.
3. Rumus kotak pencarian cepat berdasarkan perihal atau pengirim surat.`,
        defaultVariables: {
          'Nama Instansi / Perusahaan': 'PT Sinergi Karya Mandiri',
          'Format Nomor Surat': '001/[Kode Divisi]/SKM/[Bulan Romawi]/[Tahun]',
          'Kode Divisi': 'ADM (Administrasi), HRD (SDM), FIN (Keuangan), OPS (Operasional)',
          'Daftar Status': 'Menunggu Disposisi, Diproses, Selesai, Diarsipkan',
          'Excel atau Google Sheets': 'Microsoft Excel 365 & kompatibel Google Sheets',
        },
      },
      {
        id: 'kalkulator-hpp-margin-bisnis',
        title: 'Kalkulator HPP & Margin Bisnis',
        subtitle: 'Hitung biaya bahan, kemasan, potongan marketplace & harga jual ideal',
        description:
          'Pastikan setiap produk yang dijual benar-benar untung dengan memperhitungkan biaya bahan baku, tenaga kerja, kemasan, dan komisi platform secara presisi.',
        difficulty: 'Pemula',
        estimatedTime: '20 menit',
        toolStack: ['Gemini / ChatGPT', 'Microsoft Excel / Google Sheets'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'excel-hpp',
          caption: 'Pratinjau kalkulator HPP, simulasi potongan biaya admin marketplace, dan margin bersih.',
          resolutionLabel: 'Model HPP & Margin',
          highlights: [
            'Perhitungan otomatis biaya resep/BOM per satuan porsi atau unit',
            'Simulasi harga jual Offline vs Marketplace (biaya admin + promo)',
            'Peringatan otomatis jika margin bersih turun di bawah target 25%',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Pecah Komponen Biaya Variabel & Overhead',
            tool: 'Gemini / ChatGPT',
            description:
              'Kelompokkan seluruh biaya produksi menjadi Bahan Utama, Kemasan, Biaya Operasional per Unit, dan Komisi Marketplace.',
            proTip:
              'Selalu masukkan faktor penyusutan bahan (waste 5–10%) pada produk makanan agar HPP tidak terlalu optimistis.',
          },
          {
            stepNumber: 2,
            title: 'Susun Tabel Rumus Margin & Markup Anti-Rugi',
            tool: 'Microsoft Excel / Google Sheets',
            description:
              'Gunakan rumus harga jual berbasis margin target (`=HPP / (1 - TargetMargin - KomisiMarketplace)`) agar laba bersih tetap terjaga meski ada biaya admin.',
            proTip:
              'Bedakan dengan tegas antara "Markup" dan "Margin"—banyak bisnis merugi karena salah memasukkan persentase komisi platform.',
          },
          {
            stepNumber: 3,
            title: 'Buat Simulasi Paket Bundling & Diskon',
            tool: 'Microsoft Excel / Google Sheets',
            description:
              'Tambahkan tabel What-If untuk menguji seberapa besar diskon maksimal yang masih aman diberikan saat kampanye tanggal kembar.',
            proTip:
              'Format semua nilai mata uang dengan Accounting/Rupiah dan gunakan `tabular-nums` agar selisih ribuan mudah dibandingkan.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Analis Bisnis UMKM & Spesialis Pemodelan Excel.

Buatkan template "Kalkulator HPP, Harga Jual & Margin Bersih" untuk bisnis [Jenis Bisnis] dengan produk contoh [Contoh Produk].

Parameter Bisnis:
- Target Margin Bersih Minimum: [Target Margin]
- Kanal Penjualan & Estimasi Biaya Admin: [Kanal & Komisi]
- Komponen Kemasan & Operasional: [Biaya Tambahan]

Susun output lengkap:
1. Struktur 3 tabel (Database Harga Bahan, Lembar HPP per Produk, dan Simulasi Harga per Kanal Penjualan).
2. Rumus Excel presisi untuk menghitung HPP per unit, Harga Jual Rekomendasi per kanal, Laba Bersih (Rp), dan Margin Bersih (%).
3. Rumus indikator otomatis "AMAN" / "MARGIN TIPIS" / "RUGI" serta batas diskon maksimal.`,
        defaultVariables: {
          'Jenis Bisnis': 'Kuliner Minuman Kopi & Camilan Kemasan',
          'Contoh Produk': 'Kopi Susu Gula Aren Botol 500ml',
          'Target Margin': '35% laba bersih setelah semua biaya',
          'Kanal & Komisi': 'Jual Langsung (0%), GoFood/GrabFood (20%), Shopee/Tokopedia (8.5%)',
          'Biaya Tambahan': 'Botol, stiker label, segel, es/listrik, dan biaya tenaga kerja per botol',
        },
      },
      {
        id: 'pencatatan-kas-sederhana',
        title: 'Pencatatan Kas Sederhana',
        subtitle: 'Buku kas masuk & keluar harian otomatis dengan saldo berjalan dan rekap kategori',
        description:
          'Kelola arus uang harian toko, UMKM, maupun kas kecil kantor dengan tabel buku kas anti-selisih lengkap dengan rumus saldo berjalan, kategori pos biaya, dan ringkasan bulanan otomatis.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        toolStack: ['Gemini', 'Google Sheets / Excel', 'Data Validation'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'finance-cashflow',
          caption: 'Pratinjau buku kas sederhana harian dengan kolom Masuk, Keluar, Saldo Berjalan, dan rekap otomatis.',
          resolutionLabel: 'Buku Kas Harian',
          highlights: [
            'Rumus saldo berjalan otomatis tanpa harus menyalin manual tiap baris',
            'Dropdown kategori pemasukan & pengeluaran agar rekap bulanan konsisten',
            'Peringatan visual saat saldo kas mendekati batas minimum operasional',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Tetapkan Daftar Pos Pemasukan, Pengeluaran & Metode Bayar',
            tool: 'Gemini',
            description:
              'Buat daftar singkat kategori kas (Penjualan Tunai, QRIS, Belanja Bahan, Listrik, Operasional) agar setiap transaksi tercatat dengan label seragam.',
            proTip:
              'Batasi jumlah kategori maksimal 8–10 pos inti supaya staf kasir atau admin tidak bingung saat menginput harian.',
          },
          {
            stepNumber: 2,
            title: 'Bangun Tabel Kas Harian & Rumus Saldo Berjalan',
            tool: 'Google Sheets / Excel',
            description:
              'Gunakan rumus `=IF(AND(E5="",F5=""),"",G4+E5-F5)` pada kolom Saldo sehingga baris kosong tetap bersih dan saldo langsung terhitung begitu nominal dimasukkan.',
            proTip:
              'Pasang Data Validation (Dropdown) pada kolom Kategori dan Metode Pembayaran untuk menghindari salah ketik yang merusak rumus `SUMIF`.',
          },
          {
            stepNumber: 3,
            title: 'Buat Kartu Ringkasan & Rekonsiliasi Tutup Hari',
            tool: 'Google Sheets / Excel',
            description:
              'Tambahkan panel ringkasan di bagian atas berisi Total Kas Masuk, Total Kas Keluar, Saldo Akhir, serta kolom selisih cek fisik uang tunai.',
            proTip:
              'Lakukan pengecekan saldo fisik vs catatan spreadsheet tiap akhir hari (tutup kasir) agar selisih kecil segera ketemu.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Konsultan Administrasi & Spesialis Spreadsheet UMKM Indonesia.

Buatkan template lengkap "Buku Pencatatan Kas Sederhana" untuk kebutuhan [Jenis Usaha / Unit] dengan saldo awal kas sebesar [Saldo Awal Kas].

Ketentuan Pencatatan:
- Kategori Pemasukan & Pengeluaran Utama: [Daftar Kategori Kas]
- Metode Pembayaran yang Dipakai: [Metode Pembayaran]
- Periode Rekap Laporan: [Periode Rekap]

Berikan panduan dan rumus siap pakai:
1. Struktur kolom lengkap (Tanggal, Kode Bukti, Uraian, Kategori, Metode, Kas Masuk, Kas Keluar, Saldo Berjalan).
2. Rumus saldo berjalan otomatis yang tetap kosong jika baris belum diisi, plus rumus ` + '`SUMIF`' + ` untuk rekap per kategori dan per metode bayar.
3. Blok cek rekonsiliasi saldo fisik vs saldo sistem beserta status otomatis "SESUAI" / "ADA SELISIH".`,
        defaultVariables: {
          'Jenis Usaha / Unit': 'Kedai Kopi & Roti Harian (Outlet Utama)',
          'Saldo Awal Kas': 'Rp 5.000.000 (modal kembalian & kas operasional)',
          'Daftar Kategori Kas': 'Penjualan Harian, Pembelian Bahan Baku, Kemasan, Listrik & Air, Gaji Harian, Lain-Lain',
          'Metode Pembayaran': 'Tunai Laci Kasir, QRIS, Transfer Bank BCA',
          'Periode Rekap': 'Harian (tutup kasir) dan ringkasan bulanan otomatis',
        },
      },
    ],
  },
  {
    id: 'keuangan-akuntansi',
    pillarId: 'work-finance-edu',
    title: 'Keuangan & Akuntansi',
    shortTitle: 'Keuangan & Akuntansi',
    description:
      'Penyusunan laporan laba rugi standar, analisis rasio arus kas, serta ringkasan eksekutif keuangan yang mudah dipahami.',
    iconName: 'Calculator',
    accentTone: 'rose',
    roles: ['Akuntan', 'Finance', 'Owner UMKM & Bisnis', 'Admin & Operasional'],
    samples: [
      {
        id: 'laporan-laba-rugi-analisis-kas',
        title: 'Laporan Laba Rugi & Dashboard Analisis Kas',
        subtitle: 'Rekap jurnal transaksi menjadi Laba Rugi bulanan & insight arus kas',
        description:
          'Ubah catatan kas harian mentah menjadi Laporan Laba Rugi (P&L) terstruktur lengkap dengan pemetaan akun (COA), rasio kesehatan kas, dan narasi evaluasi bulanan.',
        difficulty: 'Menengah',
        estimatedTime: '30 menit',
        toolStack: ['Gemini', 'Google Sheets / Excel', 'Looker Studio'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'finance-pnl',
          caption: 'Pratinjau Laporan Laba Rugi bulanan beserta grafik tren pendapatan dan beban operasional.',
          resolutionLabel: 'Laporan P&L & Kas',
          highlights: [
            'Struktur Chart of Accounts (COA) rapi sesuai praktik akuntansi UMKM',
            'Perhitungan otomatis Laba Kotor, EBITDA, Laba Bersih, dan Burn Rate',
            'Ringkasan narasi manajemen 3 poin untuk pengambilan keputusan cepat',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Standarisasi Chart of Accounts (COA) & Klasifikasi Transaksi',
            tool: 'Gemini',
            description:
              'Petakan pos pemasukan dan pengeluaran ke kode akun baku (4000 Pendapatan, 5000 HPP, 6000 Beban Operasional) agar laporan konsisten tiap bulan.',
            proTip:
              'Pisahkan transaksi "Prive / Penarikan Pemilik" dan "Pembelian Aset" dari Beban Operasional agar laba usaha tidak terdistorsi.',
          },
          {
            stepNumber: 2,
            title: 'Bangun Sheet Laba Rugi Dinamis dengan SUMIFS',
            tool: 'Google Sheets / Excel',
            description:
              'Hubungkan sheet Jurnal Kas ke Laporan Laba Rugi bulanan menggunakan `SUMIFS` sehingga angka langsung terbarui saat transaksi baru dicatat.',
            proTip:
              'Tambahkan kolom "% terhadap Pendapatan" (Common-Size Analysis) untuk langsung mendeteksi pos biaya yang membengkak.',
          },
          {
            stepNumber: 3,
            title: 'Visualisasi Tren Kas & Ringkasan Eksekutif',
            tool: 'Looker Studio / Gemini',
            description:
              'Tampilkan perbandingan Pendapatan vs Beban per bulan dan minta Gemini menulis ringkasan eksekutif 1 halaman beserta rekomendasi efisiensi.',
            proTip:
              'Selalu bandingkan Laba Bersih dengan Saldo Kas Aktual untuk memantau piutang pelanggan yang belum tertagih.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Konsultan Keuangan & Akuntan Manajerial Indonesia.

Saya ingin menyusun sistem "Laporan Laba Rugi (P&L) & Dashboard Analisis Kas" bulanan untuk perusahaan [Jenis Usaha] dengan skala omzet [Skala Omzet].

Kebutuhan Laporan:
- Sumber Data: [Sumber Transaksi]
- Periode Evaluasi: [Periode Laporan]
- Indikator Utama yang Dipantau: [Rasio Keuangan]

Susun keluaran komprehensif:
1. Daftar Chart of Accounts (COA) ringkas yang sesuai standar SAK EMKM.
2. Struktur tabel Laporan Laba Rugi bulanan lengkap dengan rumus ` + '`SUMIFS`' + ` untuk menghubungkan sheet Jurnal Kas.
3. Rumus analisis rasio (Gross Profit Margin, Net Profit Margin, Operating Expense Ratio, dan Cash Runway).
4. Template ringkasan eksekutif 5 menit untuk rapat evaluasi bulanan bersama pemilik usaha.`,
        defaultVariables: {
          'Jenis Usaha': 'Agensi Kreatif & Produksi Digital',
          'Skala Omzet': 'Rp 150 juta – Rp 500 juta per bulan',
          'Sumber Transaksi': 'Mutasi rekening bank bisnis, kas kecil, dan catatan invoice klien',
          'Periode Laporan': 'Bulanan & perbandingan kuartalan (QoQ)',
          'Rasio Keuangan': 'Gross Margin, Net Margin, Rasio Gaji terhadap Omzet, dan Cash Runway (bulan)',
        },
      },
      {
        id: 'proyeksi-arus-kas-bep',
        title: 'Proyeksi Arus Kas 12 Bulan & Break-Even',
        subtitle: 'Simulasi skenario optimis, moderat, dan konservatif untuk rencana bisnis',
        description:
          'Susun model proyeksi arus kas 1 tahun ke depan dan hitung titik impas (Break-Even Point) sebelum menambah cabang, karyawan, atau alat produksi baru.',
        difficulty: 'Menengah',
        estimatedTime: '35 menit',
        toolStack: ['Claude', 'Microsoft Excel', 'Executive Summary'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'finance-cashflow',
          caption: 'Pratinjau proyeksi arus kas 12 bulan dengan garis titik impas (BEP) dan saldo minimum aman.',
          resolutionLabel: 'Proyeksi 12 Bulan',
          highlights: [
            'Perhitungan BEP dalam satuan unit terjual maupun nominal Rupiah',
            'Simulasi 3 skenario pertumbuhan dengan 1 sel pengatur asumsi',
            'Deteksi dini bulan dengan potensi defisit kas (cash crunch)',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Tetapkan Asumsi Pertumbuhan & Biaya Tetap',
            tool: 'Claude',
            description:
              'Pisahkan seluruh asumsi bisnis (harga rata-rata, volume bulanan, sewa, gaji, cicilan) pada satu panel Asumsi di bagian atas spreadsheet.',
            proTip:
              'Jangan pernah menulis angka keras (hardcode) di dalam rumus proyeksi—selalu referensikan ke sel panel Asumsi.',
          },
          {
            stepNumber: 2,
            title: 'Bangun Model Arus Kas Masuk/Keluar & Rumus BEP',
            tool: 'Microsoft Excel',
            description:
              'Hitung Saldo Awal, Kas Masuk Operasional, Kas Keluar Tetap & Variabel, Saldo Akhir, serta titik impas (`Biaya Tetap / Contribution Margin`).',
            proTip:
              'Perhitungkan jeda pembayaran piutang (mis. termin 30 hari) agar proyeksi kas mencerminkan uang tunai yang benar-benar diterima.',
          },
          {
            stepNumber: 3,
            title: 'Uji Stres Skenario Konservatif',
            tool: 'Claude / Excel',
            description:
              'Simulasikan penurunan penjualan 20% untuk memastikan dana cadangan (buffer kas) minimal mampu menutup 3 bulan biaya tetap.',
            proTip:
              'Tandai otomatis bulan dengan Saldo Akhir di bawah batas aman menggunakan warna peringatan yang jelas.',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Financial Planner & Modeler untuk rencana ekspansi bisnis [Nama Rencana Ekspansi].

Data Awal Bisnis:
- Modal Awal / Saldo Kas Saat Ini: [Saldo Kas Awal]
- Biaya Tetap Bulanan (Fixed Cost): [Biaya Tetap]
- Rata-Rata Harga Jual & Biaya Variabel per Unit: [Harga & Biaya Variabel]
- Target Pertumbuhan Bulanan: [Asumsi Pertumbuhan]

Buatkan panduan & model spreadsheet:
1. Perhitungan rinci Break-Even Point (BEP Unit & BEP Rupiah) lengkap dengan penjelasannya.
2. Struktur tabel Proyeksi Arus Kas 12 Bulan (Bulan 1–12) dengan rumus Excel yang saling terhubung.
3. Tabel perbandingan 3 skenario (Konservatif, Moderat, Optimis) beserta rekomendasi cadangan kas minimum.`,
        defaultVariables: {
          'Nama Rencana Ekspansi': 'Pembukaan Cabang Kedua Kedai Kopi & Roastery',
          'Saldo Kas Awal': 'Rp 180.000.000',
          'Biaya Tetap': 'Rp 32.000.000 / bulan (sewa, 4 barista, listrik, internet)',
          'Harga & Biaya Variabel': 'Harga rata-rata Rp 28.000, biaya variabel Rp 10.500 per transaksi',
          'Asumsi Pertumbuhan': '8% per bulan pada 6 bulan pertama, lalu stabil di 5%',
        },
      },
    ],
  },
  {
    id: 'asisten-guru',
    pillarId: 'work-finance-edu',
    title: 'Asisten Guru',
    shortTitle: 'Asisten Guru',
    description:
      'Susun Modul Ajar Kurikulum Merdeka, bank soal HOTS terkurasi sumber, dan rubrik penilaian objektif secara cepat.',
    iconName: 'GraduationCap',
    accentTone: 'lavender',
    roles: ['Guru', 'Dosen & Trainer', 'Mahasiswa'],
    samples: [
      {
        id: 'modul-ajar-bank-soal-hots',
        title: 'Pembuatan Modul Ajar & Bank Soal HOTS',
        subtitle: 'Kurasi materi PDF kurikulum di NotebookLM → penyusunan soal & rubrik di Gemini',
        description:
          'Alur kerja akurat berbasis sumber resmi: unggah buku teks atau capaian pembelajaran ke NotebookLM agar bebas halusinasi, lalu susun Modul Ajar dan soal HOTS (C4–C6) siap pakai di Gemini.',
        difficulty: 'Pemula',
        estimatedTime: '25 menit',
        toolStack: ['NotebookLM', 'Gemini', 'Google Docs / Quizizz'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'edu-modul',
          caption: 'Pratinjau Modul Ajar Kurikulum Merdeka lengkap dengan kisi-kisi soal HOTS (C4–C6) & kunci jawaban.',
          resolutionLabel: 'Perangkat Ajar',
          highlights: [
            '100% mengacu pada PDF buku teks & CP resmi yang diunggah ke NotebookLM',
            'Soal HOTS berbasis studi kasus kontekstual (Level Kognitif C4–C6)',
            'Dilengkapi kunci jawaban, pembahasan, dan rubrik penilaian terstruktur',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Kurasi Buku Teks & Capaian Pembelajaran (CP)',
            tool: 'NotebookLM',
            description:
              'Unggah PDF buku paket Kemendikbud, silabus, atau catatan materi ke NotebookLM, lalu minta rangkuman konsep inti beserta sitasi halaman aslinya.',
            proTip:
              'Menggunakan NotebookLM memastikan materi dan definisi ilmiah tetap setia pada kurikulum resmi tanpa karangan bebas.',
          },
          {
            stepNumber: 2,
            title: 'Susun Modul Ajar, Aktivitas Kelas & Bank Soal HOTS',
            tool: 'Gemini',
            description:
              'Masukkan rangkuman terkurasi ke Master Prompt di Gemini untuk menyusun skenario pembelajaran terdiferensiasi dan soal penalaran tingkat tinggi (C4–C6).',
            proTip:
              'Minta stimulus soal berbentuk data tabel, kasus sehari-hari, atau grafik singkat agar benar-benar melatih daya analisis siswa.',
          },
          {
            stepNumber: 3,
            title: 'Format ke Lembar Kerja & Kuis Interaktif',
            tool: 'Google Docs / Quizizz',
            description:
              'Salin Modul Ajar ke Google Docs untuk dicetak dan ekspor tabel soal pilihan ganda ke format spreadsheet unggahan Quizizz/Google Forms.',
            proTip:
              'Sertakan 1 pertanyaan pemantik ringan di awal kelas untuk memetakan pemahaman awal siswa (asesmen diagnostik).',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Pengembang Kurikulum & Guru Penggerak Indonesia yang ahli menyusun perangkat ajar Kurikulum Merdeka.

Berdasarkan ringkasan materi terkurasi dari NotebookLM tentang topik [Topik Materi] untuk jenjang [Jenjang & Kelas] (mata pelajaran [Mata Pelajaran]), susun paket lengkap berikut:

Parameter Pembelajaran:
- Alokasi Waktu: [Alokasi Waktu]
- Tujuan Pembelajaran (TP): [Tujuan Pembelajaran]
- Jumlah Soal HOTS: [Jumlah Soal]

Format Output:
1. Modul Ajar Ringkas: Identitas, Pemahaman Bermakna, Pertanyaan Pemantik, serta Langkah Pembelajaran (Pendahuluan, Inti terdiferensiasi, Penutup).
2. Kisi-Kisi & Bank Soal HOTS (Level Kognitif C4 Menganalisis, C5 Mengevaluasi, C6 Mencipta) berbasis stimulus kasus nyata Indonesia.
3. Kunci Jawaban, Pembahasan Singkat, dan Rubrik Penskoran siap pakai.`,
        defaultVariables: {
          'Topik Materi': 'Perubahan Iklim & Energi Terbarukan di Lingkungan Sekitar',
          'Jenjang & Kelas': 'SMP Kelas VIII (Fase D)',
          'Mata Pelajaran': 'Ilmu Pengetahuan Alam (IPA)',
          'Alokasi Waktu': '2 × 40 menit (1 Pertemuan)',
          'Tujuan Pembelajaran': 'Peserta didik mampu menganalisis dampak konsumsi energi fosil dan merancang solusi hemat energi di sekolah',
          'Jumlah Soal': '5 soal pilihan ganda kompleks + 2 soal uraian studi kasus',
        },
      },
      {
        id: 'rubrik-penilaian-proyek-umpan-balik',
        title: 'Rubrik Penilaian Proyek & Umpan Balik Siswa',
        subtitle: 'Standar penilaian objektif P5/proyek kelas dengan komentar konstruktif',
        description:
          'Buat matriks rubrik analitik 4 tingkat capaian yang transparan bagi siswa, sekaligus template umpan balik personal yang memotivasi.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        toolStack: ['NotebookLM', 'Gemini', 'Google Classroom'],
        previewType: 'mockup',
        mockupPreview: {
          kind: 'edu-rubrik',
          caption: 'Pratinjau matriks rubrik penilaian proyek 4 skala beserta bobot kriteria dan contoh umpan balik.',
          resolutionLabel: 'Rubrik Asesmen',
          highlights: [
            '4 tingkat deskriptor konkret (Perlu Bimbingan hingga Sangat Mahir)',
            'Pembobotan kriteria transparan yang mudah dipahami siswa & orang tua',
            'Bank kalimat umpan balik konstruktif berbasis kekuatan & langkah perbaikan',
          ],
        },
        workflowSteps: [
          {
            stepNumber: 1,
            title: 'Kumpulkan Panduan Tugas & Kriteria Kurikulum',
            tool: 'NotebookLM',
            description:
              'Masukkan panduan proyek atau modul P5 ke NotebookLM untuk mengekstrak dimensi kompetensi dan indikator keberhasilan utama.',
            proTip:
              'Batasi kriteria penilaian antara 4–5 aspek inti agar proses koreksi tetap cepat dan konsisten di seluruh kelas.',
          },
          {
            stepNumber: 2,
            title: 'Bangun Matriks Rubrik 4 Skala & Template Feedback',
            tool: 'Gemini',
            description:
              'Hasilkan tabel rubrik dengan kata kerja perilaku yang terukur (bukan kata subjektif seperti "bagus" atau "kurang baik").',
            proTip:
              'Bagikan rubrik ini kepada siswa SEBELUM proyek dimulai agar mereka memahami ekspektasi kualitas sejak hari pertama.',
          },
          {
            stepNumber: 3,
            title: 'Impor ke Google Classroom / Lembar Nilai',
            tool: 'Google Classroom',
            description:
              'Masukkan kriteria dan bobot nilai ke fitur Rubrik Google Classroom supaya perhitungan nilai akhir otomatis dan transparan.',
            proTip:
              'Gunakan pola umpan balik "Apresiasi Spesifik → Area Pengembangan → 1 Langkah Konkret Berikutnya".',
          },
        ],
        promptTemplate: `Bertindaklah sebagai Spesialis Asesmen Pendidikan Indonesia.

Buatkan Rubrik Penilaian Analitik lengkap untuk tugas proyek [Nama Proyek Siswa] pada jenjang [Jenjang & Mapel].

Detail Penilaian:
- Kriteria Utama & Bobot (total 100%): [Kriteria & Bobot]
- Bentuk Produk Akhir Siswa: [Bentuk Karya]

Hasilkan dalam Bahasa Indonesia yang jelas dan objektif:
1. Tabel Rubrik 4 Skala (Skor 1: Perlu Bimbingan, Skor 2: Mulai Berkembang, Skor 3: Cakap, Skor 4: Sangat Mahir) dengan deskriptor terukur di setiap sel.
2. Panduan konversi skor ke nilai akhir (0–100).
3. 3 contoh umpan balik tertulis yang hangat dan membangun untuk masing-masing tingkat capaian siswa.`,
        defaultVariables: {
          'Nama Proyek Siswa': 'Kampanye Poster Infografis Pengelolaan Sampah Sekolah',
          'Jenjang & Mapel': 'SMA Kelas X — Proyek Penguatan Profil Pelajar Pancasila (P5)',
          'Kriteria & Bobot': 'Akurasi Data (30%), Kejelasan Pesan (25%), Kreativitas Visual (25%), Presentasi & Kerja Tim (20%)',
          'Bentuk Karya': 'Poster Infografis A3 & Presentasi Kelompok 5 Menit',
        },
      },
    ],
  },
];

// ============================================================================
// STRUCTURED CAUTIONS ("PERLU DIPERHATIKAN") PER SUB-CATEGORY & GUIDE
// ============================================================================
const SUBCATEGORY_CAUTIONS: Record<CategoryId, GuideCaution[]> = {
  'video-motion-graphic': [
    {
      category: 'batasan-ai',
      title: 'Teks kinetik AI rawan meleset jika terlalu panjang',
      detail:
        'Batasi teks layar maksimal 4–6 kata per scene dan selalu verifikasi ejaan Bahasa Indonesia sebelum ekspor final, karena generator video/render otomatis sering memotong baris atau mengubah imbuhan.',
    },
    {
      category: 'akun-tool',
      title: 'Kebutuhan lingkungan render & aset referensi',
      detail:
        'Jalur Claude Remotion memerlukan Node.js lokal atau sandbox React untuk merender MP4, sedangkan jalur NotebookLM membutuhkan akun Google aktif dan tautan YouTube yang memiliki transkrip publik.',
    },
    {
      category: 'jebakan-umum',
      title: 'Perhatikan zona aman (safe area) UI Reels & TikTok',
      detail:
        'Hindari menaruh headline atau CTA di 15% bagian atas maupun 25% bagian bawah frame 9:16 agar tidak tertutup tombol suka, komentar, dan caption platform.',
    },
  ],
  'video-cinematic': [
    {
      category: 'batasan-ai',
      title: 'Konsistensi wajah, logo & tangan antar klip terbatas',
      detail:
        'Generator video AI (Veo / Google Flow) dapat sedikit mengubah detail logo produk atau proporsi tangan saat sudut kamera berubah drastis. Kunci referensi frame awal (image-to-video) untuk menjaga konsistensi.',
    },
    {
      category: 'akun-tool',
      title: 'Kuota kredit render & lisensi audio komersial',
      detail:
        'Pastikan kuota generasi klip Google Flow mencukupi untuk 3–4 percobaan per adegan, dan gunakan efek suara/musik bebas hak cipta saat menayangkan iklan berbayar.',
    },
    {
      category: 'jebakan-umum',
      title: 'Prompt kamera terlalu padat membuat gerakan tidak natural',
      detail:
        'Fokuskan maksimal 1–2 gerakan kamera utama per klip 5–8 detik (misal dolly-in pelan). Menggabungkan orbit, zoom, dan pan sekaligus sering memicu distorsi visual.',
    },
  ],
  'jingle-musik': [
    {
      category: 'batasan-ai',
      title: 'Pelafalan vokal Bahasa Indonesia perlu beberapa kali iterasi',
      detail:
        'AI musik terkadang menekankan suku kata Bahasa Indonesia dengan aksen asing. Tulis lirik dengan jeda koma/baris jelas dan ejaan fonetik sederhana untuk nama brand.',
    },
    {
      category: 'akun-tool',
      title: 'Cek ketentuan penggunaan komersial pada paket akun',
      detail:
        'Sebelum dipakai untuk iklan TV, radio, atau kampanye berbayar berskala besar, pastikan tier akun Google Flow Music yang dipakai mencakup hak penggunaan komersial.',
    },
    {
      category: 'jebakan-umum',
      title: 'Frekuensi instrumen bertabrakan dengan suara narator',
      detail:
        'Untuk BGM podcast atau voiceover, hindari instrumen melodi vokal dominan di rentang 1–4 kHz dan selalu turunkan volume latar sekitar -16 sampai -20 dB di bawah suara utama.',
    },
  ],
  'edit-photo': [
    {
      category: 'batasan-ai',
      title: 'Label kemasan & teks kecil pada produk bisa berubah',
      detail:
        'Proses inpainting atau penggantian latar dengan AI generatif berisiko mengaburkan tipografi kecil pada kemasan produk. Selalu lakukan masking ketat di area logo/produk asli.',
    },
    {
      category: 'akun-tool',
      title: 'Gunakan foto sumber beresolusi memadai dan pencahayaan rata',
      detail:
        'Hasil retouch studio terbaik berasal dari foto mentah yang tidak pecah ekstrem; siapkan Adobe Lightroom / Photoshop atau editor masking untuk tahap sentuhan akhir.',
    },
    {
      category: 'jebakan-umum',
      title: 'Arah bayangan tidak selaras dengan latar belakang baru',
      detail:
        'Pastikan arah sumber cahaya di prompt latar cocok dengan arah cahaya pada objek asli agar foto tidak terlihat seperti tempelan buatan.',
    },
  ],
  'upgrade-photo': [
    {
      category: 'batasan-ai',
      title: 'Upscaler AI bisa menciptakan tekstur fiktif (over-hallucination)',
      detail:
        'Jika nilai creativity/denoise disetel terlalu tinggi, detail wajah, makanan, atau tekstur kayu bisa berubah dari bentuk aslinya. Jaga creativity tetap rendah (0.2–0.35).',
    },
    {
      category: 'akun-tool',
      title: 'Perhatikan ukuran file & profil warna sebelum cetak',
      detail:
        'Hasil upscale 4K untuk brosur atau menu cetak perlu dikonversi ke 300 DPI dan dicek ketajamannya pada zoom 100% sebelum dikirim ke percetakan.',
    },
    {
      category: 'jebakan-umum',
      title: 'Warna makanan tampak terlalu jenuh atau artifisial',
      detail:
        'Hindari menaikkan saturasi dan ketajaman secara berlebihan pada foto kuliner karena dapat membuat hidangan terlihat seperti plastik atau tidak segar.',
    },
  ],
  'poster-selling': [
    {
      category: 'batasan-ai',
      title: 'Jangan menyerahkan seluruh teks poster ke generator gambar',
      detail:
        'AI gambar masih sering salah mengeja nominal Rupiah, syarat promo, atau nomor WhatsApp. Generate latar/visual bersihnya saja, lalu susun teks presisi di Canva atau Figma.',
    },
    {
      category: 'akun-tool',
      title: 'Siapkan aset logo PNG transparan & panduan font brand',
      detail:
        'Agar poster konsisten dengan identitas bisnis, gunakan Canva Pro / Figma untuk mengunci palet warna, font resmi, dan ukuran cetak/digital (4:5, 9:16, A3).',
    },
    {
      category: 'jebakan-umum',
      title: 'Terlalu banyak elemen membuat mata bingung membaca',
      detail:
        'Pertahankan hierarki maksimal 3 tingkat informasi (Headline → Penawaran/Harga → CTA) dan sisakan ruang kosong (whitespace) agar pesan promosi terbaca dalam 2 detik.',
    },
  ],
  'poster-acara-undangan': [
    {
      category: 'batasan-ai',
      title: 'Selalu cek ulang tanggal, jam, lokasi, dan kontak sebelum dibagikan',
      detail:
        'AI gambar atau generator teks sering salah menuliskan angka tanggal, tautan RSVP, atau nama pembicara. Verifikasi seluruh detail wajib secara manual sebelum cetak atau publikasi.',
    },
    {
      category: 'akun-tool',
      title: 'Susun teks final dan logo asli di Canva atau Figma',
      detail:
        'Gunakan AI untuk merancang konsep visual, susunan teks, atau latar bersih, lalu letakkan teks resmi, QR code, dan logo penyelenggara di editor desain agar tajam dan bebas typo.',
    },
    {
      category: 'jebakan-umum',
      title: 'Informasi acara terlalu padat membuat poster sulit dibaca di HP',
      detail:
        'Jaga hierarki visual yang jelas (Judul Acara → Tanggal/Lokasi → Ajakan Daftar/RSVP) dengan ruang kosong cukup agar pesan langsung tertangkap dalam beberapa detik.',
    },
  ],
  'poster-carousel': [
    {
      category: 'batasan-ai',
      title: 'Klaim angka dan studi kasus wajib diverifikasi manusia',
      detail:
        'AI dapat mengarang statistik atau persentase keberhasilan yang terdengar meyakinkan. Ganti seluruh data mentah dengan angka aktual dari pengalaman atau riset tepercaya.',
    },
    {
      category: 'akun-tool',
      title: 'Gunakan master grid di Canva / Figma untuk konsistensi slide',
      detail:
        'Siapkan template kanvas 1080×1350 px (4:5) dengan margin dan nomor halaman konsisten agar pembaca nyaman menggeser dari slide 1 sampai akhir.',
    },
    {
      category: 'jebakan-umum',
      title: 'Paragraf terlalu padat di layar ponsel',
      detail:
        'Batasi maksimal 25–35 kata per slide dengan ukuran huruf minimum 24–28 pt supaya tetap mudah dibaca tanpa harus di-zoom di Instagram atau LinkedIn.',
    },
  ],
  'bank-content': [
    {
      category: 'batasan-ai',
      title: 'Ide konten AI cenderung generik bila konteks brand minim',
      detail:
        'Tanpa data produk, gaya bicara, dan pertanyaan nyata pelanggan, kalender 30 hari dari AI akan terasa klise. Masukkan 3–5 keluhan asli audiens ke variabel prompt.',
    },
    {
      category: 'akun-tool',
      title: 'Tentukan satu pusat manajemen konten (Notion / Google Sheets)',
      detail:
        'Pilih satu workspace bersama bagi tim agar status ide, naskah, desain, dan jadwal tayang tidak tercecer di berbagai obrolan.',
    },
    {
      category: 'jebakan-umum',
      title: 'Repurposing sekadar salin-tempel tanpa adaptasi platform',
      detail:
        'Setiap platform memiliki ritme berbeda: ubah bahasa thread X/LinkedIn agar tetap natural saat dijadikan skrip lisan Reels/TikTok.',
    },
  ],
  'presentasi-umum': [
    {
      category: 'batasan-ai',
      title: 'Pastikan data, angka, dan klaim penting berasal dari materi nyata',
      detail:
        'AI dapat mengisi angka contoh saat data belum lengkap. Selalu verifikasi fakta, angka, dan nama instansi sebelum presentasi digunakan di depan audiens.',
    },
    {
      category: 'akun-tool',
      title: 'Pindahkan ke PowerPoint, Google Slides, atau Canva untuk sentuhan akhir',
      detail:
        'Tidak semua aplikasi AI dapat langsung mengekspor file .pptx rapi; gunakan hasil outline dan teks per slide sebagai bahan siap susun, lalu cek keterbacaan di layar proyektor.',
    },
    {
      category: 'jebakan-umum',
      title: 'Slide penuh paragraf panjang membuat audiens kehilangan fokus',
      detail:
        'Pertahankan satu pesan utama dengan poin ringkas di setiap slide, lalu pindahkan penjelasan lengkapnya ke catatan pembicara (speaker notes).',
    },
  ],
  'presentasi-pitching': [
    {
      category: 'batasan-ai',
      title: 'Angka ukuran pasar (TAM/SAM/SOM) dari AI perlu dicek ulang',
      detail:
        'Investor langsung menguji validitas asumsi finansial. Pastikan seluruh angka traksi, proyeksi pendapatan, dan sumber riset pasar benar-benar dapat dipertanggungjawabkan.',
    },
    {
      category: 'akun-tool',
      title: 'Ekspor ke PDF & uji tampil di proyektor sebelum presentasi',
      detail:
        'Jika memakai Gamma, Pitch, atau Canva, selalu simpan cadangan PDF offline agar font dan grafik tidak bergeser saat jaringan internet ruangan lambat.',
    },
    {
      category: 'jebakan-umum',
      title: 'Slide berubah menjadi dokumen penuh teks kecil',
      detail:
        'Terapkan prinsip 1 ide utama per slide dengan grafik ringkas; pindahkan rincian tabel panjang ke bagian Lampiran (Appendix).',
    },
  ],
  'presentasi-produk': [
    {
      category: 'batasan-ai',
      title: 'Perbandingan kompetitor harus objektif dan berbasis fakta',
      detail:
        'AI sering menulis klaim keunggulan terlalu bombastis. Periksa ulang fitur yang benar-benar sudah rilis agar tim sales tidak menjanjikan fungsi yang belum tersedia.',
    },
    {
      category: 'akun-tool',
      title: 'Siapkan tangkapan layar produk asli beresolusi tinggi',
      detail:
        'Kombinasikan narasi dari AI dengan screenshot antarmuka atau foto produk aktual agar calon pembeli melihat bukti nyata, bukan ilustrasi generik.',
    },
    {
      category: 'jebakan-umum',
      title: 'Terlalu fokus spesifikasi teknis, lupa manfaat bagi pembeli',
      detail:
        'Terjemahkan setiap fitur teknis menjadi dampak konkret (hemat waktu, kurangi biaya, atau tingkatkan penjualan) yang langsung dipahami pengambil keputusan.',
    },
  ],
  'presentasi-bahan-ajar': [
    {
      category: 'batasan-ai',
      title: 'Verifikasi akurasi konsep ilmiah & istilah kurikulum',
      detail:
        'Meski sangat membantu menyusun alur slide, AI tetap bisa keliru dalam rumus, tanggal sejarah, atau definisi baku. Selalu rujuk buku teks resmi lewat NotebookLM.',
    },
    {
      category: 'akun-tool',
      title: 'Pastikan akses dokumen sumber PDF & perangkat proyektor kelas',
      detail:
        'Unggah silabus/modul asli ke NotebookLM sebelum membuat slide di Gamma atau Canva, dan cek kontras warna untuk ruangan kelas yang terang.',
    },
    {
      category: 'jebakan-umum',
      title: 'Slide ajar tanpa interaksi membuat peserta cepat pasif',
      detail:
        'Sisipkan pertanyaan pemantik, studi kasus singkat, atau kuis cepat setiap 3–4 slide agar kelas tetap aktif berdiskusi.',
    },
  ],
  'vibe-coding-fullstack': [
    {
      category: 'batasan-ai',
      title: 'Jangan pernah menaruh API key rahasia atau logika izin di sisi klien',
      detail:
        'AI terkadang menulis panggilan API atau validasi peran langsung di frontend demi kecepatan. Selalu audit autentikasi, aturan akses data, dan variabel lingkungan (environment variables) sebelum rilis.',
    },
    {
      category: 'akun-tool',
      title: 'Pahami peran Agent A vs Agent B (VS Code adalah editor, bukan agent mandiri)',
      detail:
        'Gunakan Agent A (Gemini/ChatGPT/Claude) untuk PRD & arsitektur, lalu serahkan handoff ke Agent B (Antigravity, Codex, atau VS Code + coding extension/agent) dengan kontrol versi Git yang rapi.',
    },
    {
      category: 'jebakan-umum',
      title: 'Melewati tahap approval Owner & meminta seluruh aplikasi dalam satu prompt',
      detail:
        'Selalu tinjau dan setujui PRD sebelum coding dimulai, lalu pecah pengerjaan menjadi iterasi kecil beserta targeted testing agar mudah dilacak bila muncul regresi.',
    },
  ],
  'static-web-mobile': [
    {
      category: 'batasan-ai',
      title: 'Tautan gambar eksternal & nomor kontak dari AI sering berupa dummy',
      detail:
        'Ganti seluruh foto placeholder, alamat email, dan tautan WhatsApp (`wa.me/62...`) dengan data asli dan uji klik satu per satu sebelum dipublikasikan.',
    },
    {
      category: 'akun-tool',
      title: 'Siapkan layanan hosting statis & uji performa di perangkat ponsel',
      detail:
        'Website statis dapat dideploy gratis ke Vercel, Netlify, atau Cloudflare Pages; pastikan seluruh gambar sudah dikompres agar cepat terbuka di jaringan seluler.',
    },
    {
      category: 'jebakan-umum',
      title: 'Mengabaikan lebar layar kecil (360–390px) dan area sentuh jari',
      detail:
        'Selalu periksa tampilan mobile agar tidak ada teks meluber ke samping, tombol terlalu kecil, atau menu navigasi yang saling menumpuk.',
    },
  ],
  'uiux-design-upgrade': [
    {
      category: 'batasan-ai',
      title: 'Desain dari generator UI belum tentu memenuhi kontras aksesibilitas',
      detail:
        'Uji kontras warna teks terhadap latar belakang (minimal 4.5:1) dan pastikan status fokus keyboard serta pesan error form tetap dirancang dengan jelas.',
    },
    {
      category: 'akun-tool',
      title: 'Siapkan tangkapan layar UI lama & daftar keluhan pengguna nyata',
      detail:
        'Alat seperti Google Stitch, v0, atau Lovable menghasilkan perbaikan jauh lebih tepat sasaran jika diberi konteks masalah pengguna aktual bukan sekadar "buat lebih modern".',
    },
    {
      category: 'jebakan-umum',
      title: 'Mengubah seluruh pola navigasi tanpa mempertimbangkan kebiasaan user',
      detail:
        'Prioritaskan perbaikan hierarki informasi, kejelasan tombol aksi utama, dan penyederhanaan langkah form sebelum mengganti struktur menu secara drastis.',
    },
  ],
  'tugas-harian-excel': [
    {
      category: 'batasan-ai',
      title: 'Perbedaan pemisah argumen rumus Excel (koma `,` vs titik koma `;`)',
      detail:
        'Excel dengan pengaturan regional Indonesia biasanya memakai titik koma (`;`), sedangkan regional US dan beberapa sheet memakai koma (`,`). Sesuaikan pemisah rumus bila muncul error `#PARSE!` atau peringatan sintaks.',
    },
    {
      category: 'akun-tool',
      title: 'Kompatibilitas fungsi modern (`XLOOKUP`, `FILTER`, `LET`)',
      detail:
        'Fungsi modern hanya berjalan di Excel 365, Excel 2021+, dan Google Sheets. Untuk Excel 2016/2019 lama, minta AI menyediakan alternatif `INDEX/MATCH` atau `SUMIFS`.',
    },
    {
      category: 'jebakan-umum',
      title: 'Rumus terhapus tidak sengaja oleh staf & lupa kunci referensi sel',
      detail:
        'Selalu gunakan referensi absolut (`$A$2:$A$50`) untuk tabel kode, aktifkan Protect Range pada kolom rumus, dan uji dengan 3–5 data sampel sebelum dipakai operasional penuh.',
    },
  ],
  'keuangan-akuntansi': [
    {
      category: 'batasan-ai',
      title: 'AI bukan pengganti akuntan berlisensi atau konsultan pajak resmi',
      detail:
        'Gunakan AI untuk mempercepat penyusunan struktur COA, rumus, dan ringkasan awal, namun selalu verifikasi kepatuhan pajak (PPN/PPh) dan standar SAK EMKM bersama akuntan.',
    },
    {
      category: 'akun-tool',
      title: 'Anonimkan data rahasia perusahaan sebelum diunggah ke AI publik',
      detail:
        'Hapus nomor rekening, NPWP, dan nama klien sensitif saat meminta bantuan analisis mutasi transaksi di chatbot AI non-enterprise.',
    },
    {
      category: 'jebakan-umum',
      title: 'Mencampur arus kas pribadi pemilik dengan kas usaha',
      detail:
        'Kesalahan paling umum pada UMKM adalah mencatat prive atau pembelian aset sebagai beban operasional, sehingga laporan laba rugi tampak merugi padahal usaha sehat.',
    },
  ],
  'asisten-guru': [
    {
      category: 'batasan-ai',
      title: 'Selalu kurasi kunci jawaban soal HOTS & perhitungan eksakta',
      detail:
        'LLM terkadang membuat opsi pengecoh ambigu atau keliru di langkah hitung akhir Matematika/IPA. Wajib uji ulang seluruh soal dan kunci jawaban sebelum dibagikan ke siswa.',
    },
    {
      category: 'akun-tool',
      title: 'Unggah PDF buku paket / CP resmi ke NotebookLM sebagai sumber tunggal',
      detail:
        'Akun Google diperlukan untuk NotebookLM; mengunggah materi kurikulum resmi mencegah AI memasukkan istilah atau level kompetensi yang melenceng dari fase kelas.',
    },
    {
      category: 'jebakan-umum',
      title: 'Soal berlabel "HOTS" ternyata masih sekadar hafalan (C1–C2)',
      detail:
        'Pastikan setiap soal HOTS memiliki stimulus (kasus nyata, tabel data, atau grafik) dan menuntut siswa membandingkan, mengevaluasi, atau merancang solusi—bukan menanyakan definisi.',
    },
  ],
  'thumbnail-youtube': [
    {
      category: 'batasan-ai',
      title: 'Teks terlalu panjang di thumbnail sulit terbaca di layar ponsel',
      detail:
        'Batasi teks thumbnail maksimal 2–4 kata berhuruf tebal dengan kontras tinggi, lalu uji keterbacaannya pada ukuran kecil (lebar ~160px).',
    },
    {
      category: 'akun-tool',
      title: 'Pastikan hak penggunaan foto wajah, font, dan elemen grafis',
      detail:
        'Hindari memakai foto figur publik atau aset berlisensi tanpa izin dalam thumbnail komersial agar terhindar dari klaim hak cipta.',
    },
    {
      category: 'jebakan-umum',
      title: 'Clickbait berlebihan yang tidak sesuai isi video',
      detail:
        'Thumbnail yang menyesatkan memang bisa menaikkan klik awal, tetapi menjatuhkan retensi tonton (watch time) dan rekomendasi algoritma YouTube.',
    },
  ],
  'video-affiliate': [
    {
      category: 'batasan-ai',
      title: 'Wajib patuhi aturan hak cipta & disclosure (pengungkapan afiliasi)',
      detail:
        'Jangan mencomot ulang klip video kreator lain tanpa izin, dan cantumkan penanda konten afiliasi/promosi secara jujur sesuai kebijakan platform.',
    },
    {
      category: 'akun-tool',
      title: 'Hindari klaim manfaat produk yang berlebihan atau melanggar aturan',
      detail:
        'Produk kesehatan, kosmetik, dan keuangan memiliki regulasi iklan ketat; selalu verifikasi klaim berdasarkan spesifikasi resmi penjual.',
    },
    {
      category: 'jebakan-umum',
      title: 'Skrip terlalu kaku seperti brosur membuat penonton langsung swipe',
      detail:
        'Buka 3 detik pertama dengan masalah nyata pengguna dan tunjukkan demonstrasi pemakaian produk secara natural sebelum CTA keranjang.',
    },
  ],
  'chatbot-telegram': [
    {
      category: 'batasan-ai',
      title: 'Lindungi Bot Token Telegram — jangan pernah commit ke repositori publik',
      detail:
        'Token dari BotFather memberikan kendali penuh atas bot Anda. Simpan token hanya di environment variable server/worker dan segera revoke jika pernah terekspos.',
    },
    {
      category: 'akun-tool',
      title: 'Pahami perbedaan mode Webhook vs Long Polling serta batas rate limit',
      detail:
        'Webhook memerlukan endpoint HTTPS aktif yang stabil, sedangkan batas kirim pesan Telegram membatasi broadcast massal agar bot tidak diblokir.',
    },
    {
      category: 'jebakan-umum',
      title: 'Tidak membatasi akses perintah admin berdasarkan Chat ID / User ID',
      detail:
        'Selalu validasi daftar user ID yang berwenang sebelum mengeksekusi perintah sensitif seperti rekap data atau penghapusan catatan.',
    },
  ],
  'google-apps-script-dashboard': [
    {
      category: 'batasan-ai',
      title: 'Perhatikan kuota harian, batas waktu eksekusi, dan otorisasi Google',
      detail:
        'Google Apps Script memiliki batas waktu eksekusi per skrip (~6 menit), kuota pengiriman email/fetch harian, serta layar persetujuan izin (OAuth consent) saat pertama dijalankan.',
    },
    {
      category: 'akun-tool',
      title: 'Tinjau cakupan izin (scopes) dan siapa yang boleh mengakses Web App',
      detail:
        'Jangan mempublikasikan Web App dengan opsi "Execute as Me" + "Anyone" jika skrip memodifikasi data internal sensitif tanpa lapisan validasi.',
    },
    {
      category: 'jebakan-umum',
      title: 'Membaca/menulis sel satu per satu di dalam loop membuat skrip lambat',
      detail:
        'Gunakan operasi batch (`getValues()` dan `setValues()`) pada rentang sel sekaligus agar skrip jauh lebih cepat dan tidak menyentuh batas eksekusi.',
    },
  ],
  'deployment-hosting': [
    {
      category: 'batasan-ai',
      title: 'Pisahkan variabel publik (VITE_*) dari rahasia server saat konfigurasi hosting',
      detail:
        'Segala variabel berawalan `VITE_` ikut terbawa ke bundle browser. Jangan pernah menaruh secret key, kredensial database, atau token privat di sana.',
    },
    {
      category: 'akun-tool',
      title: 'Verifikasi build lokal (`npm run build`) dan aturan routing SPA',
      detail:
        'Sebelum deploy ke Vercel atau Netlify, pastikan build lokal bersih tanpa error serta konfigurasi fallback/hash route berjalan konsisten.',
    },
    {
      category: 'jebakan-umum',
      title: 'Langsung deploy ke domain produksi tanpa preview deployment',
      detail:
        'Manfaatkan Preview URL terlebih dahulu untuk menguji tautan, tampilan mobile, dan aset gambar sebelum mempromosikan rilis ke domain utama.',
    },
  ],
  'dokumen-legal-kebijakan': [
    {
      category: 'batasan-ai',
      title: 'Draf AI BUKAN nasihat hukum — wajib ditinjau ulang secara legal',
      detail:
        'Privacy Policy, Terms of Service, dan kebijakan aplikasi yang disusun AI hanyalah kerangka awal. Wajib diperiksa konsultan hukum/pemilik produk agar sesuai regulasi (termasuk UU PDP Indonesia) dan praktik nyata aplikasi Anda.',
    },
    {
      category: 'akun-tool',
      title: 'Sesuaikan dengan data aktual yang benar-benar dikumpulkan aplikasi',
      detail:
        'Jangan menyalin klausul generik yang menyebut cookie, analitik, atau pembayaran pihak ketiga jika aplikasi tidak menggunakannya — atau sebaliknya, melupakan layanan yang sebenarnya dipakai.',
    },
    {
      category: 'jebakan-umum',
      title: 'Mencantumkan kontak fiktif atau tanggal berlaku yang kedaluwarsa',
      detail:
        'Pastikan nama pengelola, alamat email kontak resmi, prosedur permintaan hapus data, dan tanggal pembaruan terakhir diisi data asli sebelum publikasi.',
    },
  ],
  'generasi-gambar-ai': [
    {
      category: 'batasan-ai',
      title: 'Gambar hasil AI bersifat sintetis — bukan dokumentasi nyata',
      detail:
        'Selalu periksa detail anatomi, ejaan teks pada kemasan, serta konsistensi proporsi sebelum dipakai untuk materi komersial, dan jangan mengklaim gambar sintetis sebagai foto asli.',
    },
    {
      category: 'akun-tool',
      title: 'Unggah foto referensi langsung ke AI Image Generator eksternal',
      detail:
        'PolaAI menyediakan Master Prompt dan alur kerja; foto wajah, produk, atau referensi gaya harus diunggah langsung ke tool AI eksternal pilihan Anda (seperti Gemini/Imagen, Midjourney, atau Flux).',
    },
    {
      category: 'jebakan-umum',
      title: 'Pastikan izin wajah, merek, dan hak cipta referensi',
      detail:
        'Hindari meniru logo terdaftar atau memakai foto wajah orang lain tanpa persetujuan tertulis, terutama untuk kebutuhan iklan berbayar atau katalog komersial.',
    },
  ],
  'strategi-bisnis-riset': [
    {
      category: 'batasan-ai',
      title: 'Klaim pasar & harga kompetitor wajib diverifikasi sumber terkini',
      detail:
        'Jangan menerima angka ukuran pasar, tren, atau tarif kompetitor tanpa tautan dan tanggal sumber aktif. Bila tool AI Anda tidak memiliki akses browsing, minta AI menandai data yang perlu dicek manual.',
    },
    {
      category: 'akun-tool',
      title: 'Gunakan fitur Web Search / Deep Research di AI eksternal',
      detail:
        'Untuk riset tren dan harga terbaru, aktifkan pencarian web pada AI eksternal Anda dan simpan bukti sumbernya sebelum dipakai sebagai dasar keputusan bisnis.',
    },
    {
      category: 'jebakan-umum',
      title: 'Jangan jadikan asumsi AI sebagai keputusan final tanpa validasi lapangan',
      detail:
        'Uji hipotesis persona, penawaran, dan positioning langsung ke pelanggan atau data penjualan aktual sebelum mengucurkan anggaran pemasaran besar.',
    },
  ],
  'copywriting-komunikasi': [
    {
      category: 'batasan-ai',
      title: 'Hindari klaim berlebihan yang melanggar aturan iklan atau regulasi',
      detail:
        'Periksa ulang janji hasil instan, klaim kesehatan/keuangan, dan perbandingan kompetitor agar tetap jujur, akurat, dan mematuhi kebijakan platform iklan.',
    },
    {
      category: 'akun-tool',
      title: 'Sesuaikan nada suara dengan identitas brand & kanal pengiriman',
      detail:
        'Berikan 1–2 contoh pesan terbaik brand Anda pada AI eksternal agar gaya bahasa email, landing page, maupun balasan CS terasa konsisten dan manusiawi.',
    },
    {
      category: 'jebakan-umum',
      title: 'Selalu cek ulang tautan, promo, dan data pelanggan sebelum kirim',
      detail:
        'Jangan langsung mengirim massal atau membalas komplain sensitif tanpa verifikasi fakta transaksi, syarat promo, dan tautan tujuan.',
    },
  ],
  'produktivitas-operasional': [
    {
      category: 'batasan-ai',
      title: 'SOP, kebijakan HR, dan jadwal AI adalah draf awal',
      detail:
        'Setiap alur SOP, matriks KPI, maupun dokumen evaluasi kerja wajib disesuaikan dengan aturan ketenagakerjaan, kapasitas tim nyata, dan persetujuan pimpinan.',
    },
    {
      category: 'akun-tool',
      title: 'Jangan menempel data pribadi sensitif karyawan ke AI publik',
      detail:
        'Anonimkan NIK, gaji individu, atau catatan disipliner rahasia saat menyusun template operasional di tool AI eksternal.',
    },
    {
      category: 'jebakan-umum',
      title: 'SOP terlalu panjang tanpa PIC & SLA sulit dijalankan di lapangan',
      detail:
        'Pastikan setiap langkah operasional memiliki penanggung jawab jelas, batas waktu realistis, dan uji coba singkat bersama tim pelaksana.',
    },
  ],
};

// ============================================================================
// HANDCRAFTED SECONDARY / TERTIARY SAMPLES PER GUIDE
// ============================================================================
interface ExtraSampleSpec {
  id: string;
  title: string;
  subtitle: string;
  contextNote: string;
  difficulty?: DifficultyLevel;
  estimatedTime?: string;
  defaultVariables: Record<string, string>;
  captionOverride?: string;
  resolutionOverride?: string;
  highlightsOverride?: string[];
  beforeCaptionOverride?: string;
  afterCaptionOverride?: string;
  beforeFilterOverride?: string;
  afterFilterOverride?: string;
  storyboardNotePrefix?: string;
}

const GUIDE_PRIMARY_SAMPLE_META: Record<
  string,
  { id: string; title: string; subtitle: string; contextNote: string }
> = {
  'reels-promosi-produk': {
    id: 'reels-sneaker-urban',
    title: 'Referensi Gaya Motion Graphic Storytelling — Milyty (YouTube Shorts)',
    subtitle: 'Referensi gaya eksternal oleh Milyty di YouTube untuk mempelajari ritme animasi, teks kinetik, dan transisi',
    contextNote: 'Referensi gaya eksternal (bukan output Master Prompt PolaAI — hasil akhir tergantung alat AI dan revisimu)',
  },
  'explainer-fitur-saas': {
    id: 'explainer-kasir-cloud',
    title: 'Storyboard Motion UI: Aplikasi Kasir & Inventaris',
    subtitle: 'Ilustrasi konsep alur animasi antarmuka 16:9 (Masalah → Demo UI → Manfaat)',
    contextNote: 'Konsep storyboard Motion UI untuk produk digital & aplikasi bisnis',
  },
  'iklan-sinematik-produk': {
    id: 'tvc-kopi-artisan',
    title: 'TVC Sinematik Kopi Artisan',
    subtitle: 'Pencahayaan golden hour hangat dengan makro uap espresso',
    contextNote: 'Iklan komersial F&B bergaya lensa anamorphic',
  },
  'film-pendek-brand-story': {
    id: 'story-pengrajin-tenun',
    title: 'Kisah Pengrajin Tenun Lokal',
    subtitle: 'Narasi emosional 3 babak dari bengkel tradisi ke panggung modern',
    contextNote: 'Brand storytelling budaya & craft Nusantara',
  },
  'short-movie-cinematic': {
    id: 'short-movie-cinematic-referensi',
    title: 'Short Movie Cinematic — Video Referensi Eksternal',
    subtitle: 'Contoh film pendek sinematik bergaya epik & atmosfer layar lebar (16:9)',
    contextNote: 'Video referensi eksternal dari Google Drive untuk inspirasi gaya & ritme sinematik',
  },
  'jingle-brand-iklan': {
    id: 'jingle-kopi-pagi',
    title: 'Jingle Kedai Kopi Pagi 20 Detik',
    subtitle: 'Pop akustik ceria 124 BPM dengan hook vokal mudah diingat',
    contextNote: 'Cocok untuk iklan radio lokal, Reels, dan audio toko',
  },
  'bgm-podcast-broadcast': {
    id: 'bgm-podcast-bisnis',
    title: 'BGM Lo-Fi Podcast Bisnis & Karier',
    subtitle: 'Instrumental hangat 88 BPM bebas tabrakan frekuensi suara',
    contextNote: 'Aman untuk talkshow panjang 30–60 menit',
  },
  'retouch-katalog-kopi': {
    id: 'retouch-kopi-studio',
    title: 'Katalog Kemasan Kopi Meja Batu',
    subtitle: 'Penggantian latar meja natural & pencahayaan softbox studio',
    contextNote: 'Foto katalog marketplace & banner website',
  },
  'color-grading-potret-editorial': {
    id: 'grading-potret-founder',
    title: 'Potret Editorial Founder Hangat',
    subtitle: 'Perapian latar kafe & tone kulit natural bergaya majalah',
    contextNote: 'Profil LinkedIn, press release, dan halaman Tentang Kami',
  },
  'upscale-properti-interior': {
    id: 'upscale-ruang-tamu',
    title: 'Upscale 4K Ruang Tamu Minimalis',
    subtitle: 'Restorasi tekstur kayu & koreksi garis vertikal arsitektur',
    contextNote: 'Siap cetak brosur properti dan listing portal',
  },
  'upgrade-foto-kuliner-umkm': {
    id: 'upgrade-menu-ayam-bakar',
    title: 'Restorasi Foto Menu Ayam Bakar',
    subtitle: 'Perbaikan ketajaman bumbu & warna hangat untuk GoFood/GrabFood',
    contextNote: 'Jepretan kamera ponsel di dapur minim cahaya',
  },
  'poster-hard-selling-promo': {
    id: 'poster-flash-sale-skincare',
    title: 'Poster Flash Sale Skincare 50%',
    subtitle: 'Hierarki Headline → Harga Coret → CTA urgensi tinggi',
    contextNote: 'Kampanye tanggal kembar & iklan Meta Ads',
  },
  'poster-soft-selling-edukasi': {
    id: 'poster-edukasi-nutrisi',
    title: 'Poster Edukasi Pola Tidur & Nutrisi',
    subtitle: 'Pendekatan empati masalah audiens sebelum memperkenalkan produk',
    contextNote: 'Konten bangun kepercayaan & simpan (saveable post)',
  },
  'carousel-edukasi-7-slide': {
    id: 'carousel-ai-marketing',
    title: 'Carousel 7 Slide Strategi Konten AI',
    subtitle: 'Struktur Hook kontras → 5 langkah praktis → Slide CTA simpan',
    contextNote: 'Edukasi cepat Instagram & LinkedIn',
  },
  'carousel-studi-kasus-klien': {
    id: 'carousel-transformasi-roas',
    title: 'Studi Kasus Kenaikan ROAS Klien',
    subtitle: 'Narasi STAR berbasis data Sebelum → Proses → Hasil 90 hari',
    contextNote: 'Portofolio agensi & konsultan digital',
  },
  'kalender-konten-30-hari': {
    id: 'kalender-brand-fashion',
    title: 'Kalender 30 Hari Brand Fashion Lokal',
    subtitle: 'Matriks 4 pilar konten: Edukasi, Bukti Sosial, Behind the Scene, Promo',
    contextNote: 'Jadwal konsisten 5 konten/minggu lintas IG & TikTok',
  },
  'repurposing-1-jadi-10': {
    id: 'repurpose-webinar-bisnis',
    title: '1 Webinar 45 Menit → 10 Aset Konten',
    subtitle: 'Pecah materi panjang menjadi Reels, Carousel, Thread, dan Newsletter',
    contextNote: 'Efisiensi produksi tim konten kecil',
  },
  'pitch-deck-investor-10-slide': {
    id: 'pitch-startup-agritech',
    title: 'Pitch Deck Seed Round Agritech',
    subtitle: '10 slide investor-ready: Masalah, Traksi, Model Bisnis, Ask',
    contextNote: 'Presentasi 7 menit di depan angel investor / VC',
  },
  'proposal-tender-klien-b2b': {
    id: 'proposal-agensi-digital',
    title: 'Proposal Retainer Digital Marketing B2B',
    subtitle: 'Struktur tantangan klien, roadmap 3 bulan, KPI, dan 3 paket harga',
    contextNote: 'Tender korporat & perusahaan menengah',
  },
  'deck-peluncuran-produk-baru': {
    id: 'launch-smartwatch-lokal',
    title: 'Deck Peluncuran Produk Wearable',
    subtitle: 'Sorotan 3 fitur hero, perbandingan nilai, dan paket pre-order',
    contextNote: 'Event peluncuran media & mitra distributor',
  },
  'company-profile-sales-deck': {
    id: 'compro-software-house',
    title: 'Company Profile Software House',
    subtitle: 'Portofolio proyek, testimoni klien, alur kerja, dan layanan inti',
    contextNote: 'Deck perkenalan cepat untuk prospek korporat',
  },
  'slide-mengajar-interaktif-kurmer': {
    id: 'slide-ipa-ekosistem',
    title: 'Slide IPA SMP: Ekosistem & Energi',
    subtitle: 'Dilengkapi pertanyaan pemantik, ilustrasi konsep, dan kuis refleksi',
    contextNote: 'Pertemuan 2×40 menit Kurikulum Merdeka',
  },
  'deck-pelatihan-workshop-sop': {
    id: 'deck-sop-customer-service',
    title: 'Workshop SOP Layanan Pelanggan',
    subtitle: 'Alur eskalasi komplain, simulasi peran, dan daftar periksa mutu',
    contextNote: 'Onboarding karyawan baru & tim operasional',
  },
  'arsitektur-multi-role-vibe-coding': {
    id: 'blueprint-multi-role-vibe-coding',
    title: 'Diagram Alur Multi-Role (Owner → Agent A → Agent B)',
    subtitle: 'Visualisasi tahapan discovery, PRD, approval checkpoint, dan handoff',
    contextNote: 'Contoh ilustrasi proses kerja — bukan template proyek baku',
  },
  'website-portofolio-cv-interaktif': {
    id: 'web-portofolio-designer',
    title: 'Portofolio Interaktif UI/UX Designer',
    subtitle: 'Hero tegas, galeri studi kasus, linimasa pengalaman, dan tombol kontak',
    contextNote: 'Siap deploy statis ke Vercel/Netlify',
  },
  'katalog-mobile-whatsapp': {
    id: 'katalog-kuliner-wa',
    title: 'Katalog Mobile Frozen Food & Order WA',
    subtitle: 'Filter kategori menu, keranjang belanja lokal, dan format chat otomatis',
    contextNote: 'Optimal untuk trafik link bio Instagram & TikTok',
  },
  'redesign-dashboard-saas': {
    id: 'redesign-dashboard-analitik',
    title: 'Redesign Dashboard Analitik Penjualan',
    subtitle: 'Hierarki KPI bersih, pengurangan visual noise, dan aksi cepat',
    contextNote: 'Upgrade tampilan aplikasi B2B lama',
  },
  'audit-upgrade-checkout': {
    id: 'checkout-upgrade-umkm',
    title: 'Upgrade Checkout Toko Fashion Mobile',
    subtitle: 'Alur 1 halaman ringkas dengan pemilih kurir & QRIS/VA instan',
    contextNote: 'Menekan angka batal belanja (cart abandonment)',
  },
  'master-excel-surat-masuk-keluar': {
    id: 'surat-perusahaan-swasta',
    title: 'Agenda Surat Perusahaan Swasta',
    subtitle: 'Format nomor 001/ADM/SKM/XI/2026 lengkap status disposisi direksi',
    contextNote: 'PT / CV dengan beberapa divisi (ADM, HRD, FIN, OPS)',
  },
  'kalkulator-hpp-margin-bisnis': {
    id: 'hpp-kuliner-minuman',
    title: 'HPP Kopi Botol & Kuliner UMKM',
    subtitle: 'Simulasi komisi GoFood/GrabFood (20%) & Shopee/Tokopedia (8.5%)',
    contextNote: 'Bisnis F&B dengan bahan baku & kemasan harian',
  },
  'pencatatan-kas-sederhana': {
    id: 'kas-harian-toko-kedai',
    title: 'Buku Kas Harian Toko & Kedai',
    subtitle: 'Rekap penjualan tunai/QRIS, belanja bahan, dan cek laci tutup kasir',
    contextNote: 'Cocok untuk outlet ritel, kedai kopi, dan warung modern',
  },
  'laporan-laba-rugi-analisis-kas': {
    id: 'pnl-agensi-kreatif',
    title: 'Laba Rugi Bulanan Agensi & Jasa',
    subtitle: 'Pemetaan COA SAK EMKM, rasio gaji terhadap omzet, dan cash runway',
    contextNote: 'Usaha jasa dengan invoice klien & beban operasional tim',
  },
  'proyeksi-arus-kas-bep': {
    id: 'bep-cabang-kedai-kopi',
    title: 'Proyeksi BEP Pembukaan Cabang Baru',
    subtitle: 'Simulasi 12 bulan Konservatif vs Optimis dengan batas buffer kas',
    contextNote: 'Evaluasi kelayakan ekspansi outlet kedua',
  },
  'modul-ajar-bank-soal-hots': {
    id: 'modul-ipa-smp-energi',
    title: 'Modul Ajar & Soal HOTS IPA Kelas VIII',
    subtitle: 'Topik Perubahan Iklim & Energi Terbarukan lengkap kisi-kisi C4–C6',
    contextNote: 'Kurikulum Merdeka Fase D berbasis PDF resmi NotebookLM',
  },
  'rubrik-penilaian-proyek-umpan-balik': {
    id: 'rubrik-p5-poster-sma',
    title: 'Rubrik P5 Poster Infografis SMA',
    subtitle: 'Matriks 4 tingkat capaian dengan bobot 100% & komentar personal',
    contextNote: 'Proyek kolaboratif siswa Fase E',
  },
};

const GUIDE_EXTRA_SAMPLES: Record<string, ExtraSampleSpec[]> = {
  'reels-promosi-produk': [
    {
      id: 'reels-skincare-serum',
      title: 'Contoh Konsep & Isian: Motion Graphic Promosi Serum (9:16)',
      subtitle: 'Variasi penggunaan untuk promosi produk — contoh isian & catatan storyboard (bukan video hasil jadi)',
      contextNote: 'Contoh konsep/storyboard promosi produk (terpisah dari video referensi storytelling Milyty)',
      defaultVariables: {
        'Topik / Judul Cerita': 'Peluncuran Luminara Niacinamide Glow Serum 30ml',
        'Ide & Isi Cerita': 'Perkenalkan 3 keunggulan utama serum (tekstur ringan, membantu menjaga kelembapan, dan pemakaian praktis) dalam alur visual cepat.',
        'Target Penonton': 'Wanita usia 20–35 tahun yang mencari perawatan kulit praktis',
        'Gaya Animasi': 'Motion graphic promosi produk & teks kinetik',
        Durasi: '30 detik',
        Rasio: '9:16',
        'Pesan Utama / Penutup': 'Cek informasi lengkap dan katalog resmi di tautan profil.',
        'Referensi Visual (Opsional)': 'Editorial bersih pastel lembut dengan transisi teks kinetik halus',
        'Palet Warna (Opsional)': 'Lavender lembut #A78BFA dan krem hangat',
        'Detail Karakter / Narasi / Audio (Opsional)': 'Tanpa karakter fiksi — fokus grafis kemasan & ikon manfaat, narasi ramah, subtitle ringkas',
      },
      storyboardNotePrefix: 'Catatan konsep variasi promosi skincare: ',
    },
  ],
  'explainer-fitur-saas': [
    {
      id: 'explainer-hris-absensi',
      title: 'Explainer Aplikasi HRIS & Payroll 16:9',
      subtitle: 'Animasi alur absensi GPS, pengajuan cuti, hingga slip gaji 1 klik',
      contextNote: 'Demo produk HR tech untuk tim HRD & pemilik bisnis',
      defaultVariables: {
        'Nama Aplikasi': 'KerjaRapi HRIS',
        'Masalah Pengguna': 'Rekap absensi manual di spreadsheet dan hitung lembur rawan salah',
        'Daftar Fitur': 'Absensi selfie GPS, persetujuan cuti instan, hitung gaji & PPh 21 otomatis',
        'Gaya Bahasa': 'Profesional ramah, ringkas, dan fokus manfaat operasional',
      },
      storyboardNotePrefix: 'Demo antarmuka HRIS: ',
    },
  ],
  'iklan-sinematik-produk': [
    {
      id: 'tvc-parfum-eksklusif',
      title: 'Iklan Sinematik Parfum Botol Kaca',
      subtitle: 'Pencahayaan moody high-contrast dengan slow-motion percikan embun',
      contextNote: 'Brand fragrance & gaya hidup premium',
      defaultVariables: {
        'Nama Produk': 'Sora Eau de Parfum — Cedar & Bergamot',
        'Mood & Pencahayaan': 'Dramatis elegan dengan rim light keemasan dan refleksi kaca',
        'Lokasi Adegan': 'Meja marmer gelap studio dengan kabut tipis dan kilau cahaya senja',
        'Target Pasar': 'Profesional muda pencinta wewangian tahan lama bergaya modern',
      },
      storyboardNotePrefix: 'Sinematografi parfum moody: ',
    },
  ],
  'film-pendek-brand-story': [
    {
      id: 'story-keluarga-roti',
      title: 'Film Pendek Toko Roti Tiga Generasi',
      subtitle: 'Cerita hangat resep keluarga dari dapur subuh hingga meja sarapan kota',
      contextNote: 'Brand heritage kuliner & bakery lokal',
      defaultVariables: {
        'Nama Brand': 'Roti Klasik 1978',
        'Nilai Brand': 'Kesabaran fermentasi alami, kehangatan keluarga, dan bahan lokal jujur',
        'Profil Tokoh': 'Cucu perempuan usia 27 tahun yang memodernisasi toko roti sang kakek',
        'Latar Tempat': 'Dapur oven kayu tradisional pada pukul 04.30 pagi dan kedai sudut kota',
        'Tagline Brand': 'Hangat dari Dapur Subuh, Menemani Setiap Generasi',
      },
      storyboardNotePrefix: 'Adegan drama keluarga bakery: ',
    },
  ],
  'jingle-brand-iklan': [
    {
      id: 'jingle-laundry-ekspres',
      title: 'Jingle Laundry Ekspres 15 Detik',
      subtitle: 'Irama pop ceria upbeat dengan slogan cepat wangi & antar jemput',
      contextNote: 'Iklan jasa lokal, radio daerah, dan WhatsApp status',
      defaultVariables: {
        'Nama Brand': 'KilatBersih Laundry',
        'Durasi Jingle': '15 detik',
        'Mood Musik': 'Segar, energik, ramah keluarga',
        'Genre Musik': 'Upbeat Pop',
        Instrumen: 'Ukulele, tepuk tangan ritmis, dan synth bell.',
        'Tagline Brand': 'Bersih kilat, wangi seharian, tinggal klik langsung jemput!',
        'Target Audiens': 'Keluarga muda & mahasiswa sibuk di kawasan perkotaan',
      },
      captionOverride: 'Pratinjau aransemen jingle 15 detik tempo 128 BPM dengan hook vokal singkat di akhir.',
      highlightsOverride: [
        'Hook melodi 4 bar langsung menyebut nama brand di detik ke-3',
        'Varian potong 5 detik khusus audio logo pembuka video Reels',
        'Normalisasi -14 LUFS siap tayang di media sosial & speaker gerai',
      ],
    },
  ],
  'bgm-podcast-broadcast': [
    {
      id: 'bgm-dokumenter-edukasi',
      title: 'BGM Ambient Dokumenter & YouTube Edukasi',
      subtitle: 'Tekstur piano lembut & pad atmosferik yang menjaga fokus penjelasan',
      contextNote: 'Video esai YouTube, kelas online, dan narasi dokumenter',
      defaultVariables: {
        'Nama Program': 'Jejak Sains Nusantara',
        'Topik Program': 'Sejarah teknologi, lingkungan, dan kisah inovasi Indonesia',
        'Nuansa Audio': 'Hangat, inspiratif, mengalir tenang tanpa hentakan drum keras',
        'Tempo BPM': '78 BPM (stabil untuk narasi reflektif)',
      },
      captionOverride: 'Pratinjau paket 3 track ambient (Intro, Bed Narasi, Outro) bebas bentrok vokal.',
      highlightsOverride: [
        'Rentang frekuensi tengah (1–3 kHz) dibersihkan untuk suara narator',
        'Loop seamless 2 menit mudah diperpanjang di timeline editor',
        'Termasuk versi bed tipis untuk segmen penjelasan data',
      ],
    },
  ],
  'retouch-katalog-kopi': [
    {
      id: 'retouch-katalog-skincare',
      title: 'Retouch Katalog Botol Serum Pastel',
      subtitle: 'Latar podium minimalis dengan pantulan cahaya lembut & bayangan alami',
      contextNote: 'Katalog e-commerce kecantikan & produk botol kaca',
      defaultVariables: {
        'Jenis Produk': 'Botol kaca dropper serum wajah 30ml dengan label minimalis',
        'Nuansa Pencahayaan': 'Cahaya pagi lembut dari samping kiri dengan sorotan kaca bersih',
        'Masalah Foto': 'Pantulan ruangan pada kaca botol dan latar meja kurang seragam',
        'Latar & Properti': 'Podium batu travertine terang dengan aksen bayangan daun halus',
        'Platform Publikasi': 'Shopee, Tokopedia, dan halaman produk website resmi',
      },
      beforeCaptionOverride: 'Foto mentah botol di meja biasa dengan pantulan lampu kamar',
      afterCaptionOverride: 'Visual studio podium travertine bersih dengan pantulan terkontrol',
      afterFilterOverride: 'contrast(1.09) saturate(1.1) brightness(1.06)',
    },
  ],
  'color-grading-potret-editorial': [
    {
      id: 'grading-potret-tim-kantor',
      title: 'Grading Foto Profil Tim & Korporat',
      subtitle: 'Keseragaman warna kulit, perapian latar kantor, dan tone modern bersih',
      contextNote: 'Halaman Tim Perusahaan, laporan tahunan, dan profil pembicara',
      defaultVariables: {
        'Subjek Foto': 'Tim manajemen 3 orang berpakaian smart-casual di ruang kerja terang',
        'Lokasi Pemotretan': 'Ruang rapat berdinding kaca dengan cahaya matahari tidak langsung',
        'Tujuan Penggunaan': 'Company profile website dan materi publikasi media',
        'Gaya Warna': 'Clean editorial natural, kontras lembut, putih bersih tidak kekuningan',
      },
      beforeCaptionOverride: 'Foto indoor mentah dengan campuran cahaya lampu neon & jendela',
      afterCaptionOverride: 'Tone warna seragam bersih, kulit natural, latar rapi bebas distraksi',
      afterFilterOverride: 'contrast(1.06) saturate(1.08) brightness(1.04)',
    },
  ],
  'upscale-properti-interior': [
    {
      id: 'upscale-fasad-villa',
      title: 'Upscale 4K Fasad Villa & Eksterior',
      subtitle: 'Pulihkan detail atap, tanaman taman, dan langit cerah untuk brosur cetak',
      contextNote: 'Agen properti, developer perumahan, dan pengelola villa',
      defaultVariables: {
        'Jenis Ruangan': 'Fasad eksterior villa tropis modern dengan kolam renang dan taman',
        'Daftar Material': 'Kayu ulin, batu alam andesit, kaca bening, air kolam berkilau',
        'Sumber Cahaya': 'Cahaya sore cerah dengan bayangan alami pepohonan',
        'Kebutuhan Cetak / Digital': 'Brosur A4 300 DPI dan galeri utama Airbnb/Traveloka',
      },
      beforeCaptionOverride: 'Foto kiriman WhatsApp terkompresi dengan detail dedaunan pecah',
      afterCaptionOverride: 'Resolusi 4K tajam dengan tekstur batu alam & garis bangunan presisi',
    },
  ],
  'upgrade-foto-kuliner-umkm': [
    {
      id: 'upgrade-menu-kue-bakery',
      title: 'Restorasi Foto Dessert & Cake Rumahan',
      subtitle: 'Tajamkan tekstur krim & taburan cokelat agar menggugah selera di katalog',
      contextNote: 'Usaha bakery rumahan, katering, dan menu ojek online',
      defaultVariables: {
        'Nama Menu': 'Fudgy Brownies Panggang Potong & Croissant Mentega',
        'Aplikasi / Media': 'Menu GoFood, GrabFood, dan katalog WhatsApp Business',
        'Komponen Makanan': 'Lapisan shiny crust brownies, potongan cokelat lumer, serpihan croissant',
        'Piring & Latar': 'Tatakan kayu hangat dengan serbet linen krem bersih',
      },
      beforeCaptionOverride: 'Jepretan HP cepat di meja dapur redup dengan sedikit motion blur',
      afterCaptionOverride: 'Tekstur crust tajam, pencahayaan hangat alami, siap unggah menu',
    },
  ],
  'poster-hard-selling-promo': [
    {
      id: 'poster-promo-paket-kafe',
      title: 'Poster Promo Bundling Kopi & Sarapan',
      subtitle: 'Penawaran hemat jam pagi dengan badge harga besar & batas waktu jelas',
      contextNote: 'Cetak standing banner kasir dan Instagram Story lokal',
      defaultVariables: {
        'Tipe Pendekatan': 'Hard Selling (Fokus Harga Hemat & Batas Jam Promo)',
        'Nama Produk': 'Paket Morning Boost: Es Kopi Susu + Croissant Hangat',
        'Detail Promo': 'Hanya Rp 35.000 (hemat Rp 14.000), berlaku Senin–Jumat pukul 07.00–10.00',
        'Target Pembeli': 'Karyawan kantoran dan mahasiswa sebelum jam masuk pagi',
      },
      captionOverride: 'Pratinjau tata letak poster promo bundling pagi dengan hierarki harga yang menonjol.',
      highlightsOverride: [
        'Badge harga Rp 35rb menjadi titik fokus utama di 1 detik pertama',
        'Jam berlaku promo diletakkan dekat tombol/arahan lokasi gerai',
        'Tersedia rasio cetak A3 kasir sekaligus 9:16 untuk Story',
      ],
    },
  ],
  'poster-soft-selling-edukasi': [
    {
      id: 'poster-tips-keuangan-keluarga',
      title: 'Poster Edukasi Dana Darurat Keluarga',
      subtitle: 'Infografis ringkas 3 langkah aman finansial dengan CTA konsultasi halus',
      contextNote: 'Perencana keuangan, produk investasi, dan layanan edukasi',
      defaultVariables: {
        'Nama Brand': 'AturKas Finansial',
        'Masalah Audiens': 'Gaji bulanan habis tanpa terasa dan bingung mulai menabung dana darurat',
        'Solusi Produk': 'Template pelacak anggaran otomatis + sesi konsultasi 15 menit gratis',
        'Target Audiens': 'Pasangan muda dan karyawan usia 24–35 tahun',
      },
      captionOverride: 'Pratinjau poster edukasi bersih dengan poin angka mudah disimpan audiens.',
      highlightsOverride: [
        'Visual editorial tenang dengan 3 blok informasi mudah dipindai',
        'CTA halus di bagian bawah tanpa terasa memaksa beli',
        'Dirancang untuk rasio simpan (Save) dan bagikan (Share) tinggi',
      ],
    },
  ],
  'carousel-edukasi-7-slide': [
    {
      id: 'carousel-tips-excel-kerja',
      title: 'Carousel 7 Slide Rumus Excel Hemat Waktu',
      subtitle: 'Hook masalah lembur → 5 rumus favorit kantor → CTA simpan cheat sheet',
      contextNote: 'Konten edukasi karier untuk LinkedIn & Instagram',
      defaultVariables: {
        'Jumlah Slide': '7 slide',
        'Topik Carousel': '5 Rumus Excel yang Memangkas Waktu Rekap Laporan Jadi 10 Menit',
        'Target Audiens': 'Staf admin, analis pemula, dan fresh graduate',
        'Tujuan Konten': 'Meningkatkan simpan (saves) dan kunjungan profil ke link materi',
        'Gaya Bahasa': 'Ringkas, langsung ke contoh nyata, tidak bertele-tele',
      },
      captionOverride: 'Pratinjau alur 7 slide micro-blog dengan contoh rumus monospace yang tajam.',
      highlightsOverride: [
        'Slide 1 pakai headline kontras berbasis waktu yang dihemat',
        'Slide 2–6 memuat 1 rumus + 1 contoh kasus kerja nyata per slide',
        'Slide 7 ajakan komentar kata kunci untuk mendapat file latihan',
      ],
    },
  ],
  'carousel-studi-kasus-klien': [
    {
      id: 'carousel-kasus-redesign-web',
      title: 'Studi Kasus Upgrade Konversi Landing Page',
      subtitle: 'Cerita data nyata: dari tingkat klik 1.4% menjadi 4.1% dalam 30 hari',
      contextNote: 'Studi kasus desainer web, CRO specialist, dan freelancer',
      defaultVariables: {
        'Platform Target': 'LinkedIn & Instagram Feed (4:5)',
        'Bidang Klien': 'Layanan Kursus Bahasa Inggris Online',
        'Kondisi Sebelum': 'Halaman pendaftaran terlalu panjang dan formulir sering ditinggalkan di ponsel',
        'Langkah Utama': 'Audit heatmap, penyederhanaan hero CTA, dan ringkas form jadi 2 langkah',
        'Hasil & Jangka Waktu': 'Konversi pendaftaran naik dari 1.4% ke 4.1% dalam 30 hari',
      },
      captionOverride: 'Pratinjau carousel studi kasus STAR dengan sorotan metrik kenaikan konversi.',
      highlightsOverride: [
        'Perbandingan visual Sebelum vs Sesudah diletakkan di Slide 3',
        'Grafik angka kenaikan konversi menonjol sebagai bukti kredibilitas',
        'Penutup mengajak prospek kirim pesan untuk audit cepat gratis',
      ],
    },
  ],
  'kalender-konten-30-hari': [
    {
      id: 'kalender-klinik-gigi',
      title: 'Kalender 30 Hari Klinik & Jasa Kesehatan',
      subtitle: 'Jadwal konten edukasi pasien, mitos vs fakta, dan promo pemeriksaan',
      contextNote: 'Bisnis jasa lokal berbasis kepercayaan tinggi',
      defaultVariables: {
        'Nama Brand & Industri': 'Klinik Gigi Senyum Sehat — Layanan Kesehatan Gigi Keluarga',
        'Target Audiens': 'Orang tua muda & pekerja profesional di radius 10 km dari klinik',
        'Platform Utama': 'Instagram Reels, Carousel, dan TikTok Lokal',
        'Produk Unggulan': 'Scaling lembut tanpa ngilu, tambal estetik, dan pemeriksaan gigi anak',
        'Frekuensi Posting': '4 konten per minggu (16 konten inti/bulan + Story harian)',
        'KPI Utama': 'Jumlah klik tombol WhatsApp reservasi jadwal pasien',
      },
      captionOverride: 'Pratinjau matriks jadwal konten 30 hari khusus layanan kesehatan & edukasi pasien.',
      highlightsOverride: [
        'Proporsi sehat: 50% Edukasi, 25% Bukti & Testimoni, 15% Tim Dokter, 10% Promo',
        'Setiap ide sudah dilengkapi hook 3 detik pertama & format produksi',
        'Dilengkapi ide Story interaktif untuk menjaga kedekatan dengan audiens lokal',
      ],
    },
  ],
  'repurposing-1-jadi-10': [
    {
      id: 'repurpose-artikel-blog',
      title: '1 Artikel Blog Panjang → 10 Konten Sosmed',
      subtitle: 'Konversi artikel SEO 1.500 kata menjadi skrip video, carousel, dan email',
      contextNote: 'Content strategist & tim pemasaran B2B/UMKM',
      defaultVariables: {
        'Topik Materi Utama': 'Panduan Memilih Sistem Pembayaran Digital untuk Toko Ritel Baru',
        'Target Audiens': 'Pemilik toko ritel dan pengelola UMKM tahap awal',
        'Poin Inti Materi': 'Biaya MDR QRIS, pencairan dana H+1, integrasi nota kasir, dan keamanan transaksi',
      },
      captionOverride: 'Pratinjau peta distribusi 1 artikel pilar menjadi 10 format siap tayang lintas kanal.',
      highlightsOverride: [
        '3 naskah video pendek 30–45 detik dengan sudut hook berbeda',
        '2 kerangka carousel edukatif + 3 utas LinkedIn/X bernilai tinggi',
        '1 ringkasan newsletter email + 1 kuis interaktif Instagram Story',
      ],
    },
  ],
  'pitch-deck-investor-10-slide': [
    {
      id: 'pitch-edutech-b2b',
      title: 'Pitch Deck Platform Pelatihan Vokasi',
      subtitle: 'Narasi gap keterampilan kerja, traksi mitra korporat, dan rencana ekspansi',
      contextNote: 'Presentasi pendanaan tahap awal (Pre-Seed / Seed)',
      defaultVariables: {
        'Nama Bisnis / Proyek': 'KarirSiap — Platform Micro-Learning & Sertifikasi Vokasi',
        'Target Audiens Pitch': 'Venture Capital tahap awal & Impact Investor Asia Tenggara',
        'Masalah Utama': 'Tingginya kesenjangan keterampilan praktis lulusan baru dengan kebutuhan industri',
        'Solusi Utama': 'Kurikulum berbasis proyek nyata bersama praktisi + penyaluran kerja B2B',
        'Data Traksi': '4.800 peserta aktif, 28 perusahaan mitra rekrutmen, retensi 82%',
        'Tujuan Pitch': 'Pendanaan Seed Rp 3,5 Miliar untuk ekspansi katalog kursus & tim B2B',
      },
      captionOverride: 'Pratinjau struktur 10 slide pitch deck EdTech dengan sorotan traksi dan alokasi dana.',
      highlightsOverride: [
        'Urutan alur 10 slide mengikuti ekspektasi standar investor tahap awal',
        'Slide Traksi menampilkan pertumbuhan peserta dan mitra secara ringkas',
        'Slide Ask merinci alokasi dana 18 bulan serta target milestone',
      ],
    },
  ],
  'proposal-tender-klien-b2b': [
    {
      id: 'proposal-pengembangan-sistem',
      title: 'Proposal Pengembangan Aplikasi Kustom B2B',
      subtitle: 'Ruang lingkup teknis, linimasa sprint 12 minggu, SLA, dan opsi paket',
      contextNote: 'Tender IT vendor, software house, dan konsultan sistem',
      defaultVariables: {
        'Nama Layanan': 'Pengembangan Sistem Portal Mitra & Manajemen Pesanan Web',
        'Profil Klien': 'Perusahaan distributor bahan bangunan dengan 120 toko mitra aktif',
        'Tantangan Klien': 'Pemesanan masih lewat chat manual sehingga stok dan tagihan sering selisih',
        'Deliverable Utama': 'Portal pemesanan mitra, dashboard admin gudang, notifikasi status, dan pelatihan',
        'Durasi Proyek': '12 minggu (3 fase pengembangan + 1 bulan pendampingan pasca-rilis)',
        'Opsi Harga': 'Paket Core (MVP 8 minggu), Paket Bisnis (Penuh + Integrasi ERP), Retainer Maintenance',
      },
      captionOverride: 'Pratinjau proposal proyek B2B lengkap dengan matriks ruang lingkup & linimasa kerja.',
      highlightsOverride: [
        'Bagian Diagnosis Masalah menunjukkan pemahaman mendalam atas proses klien',
        '3 opsi paket harga memudahkan klien memilih sesuai anggaran tahunan',
        'Dilengkapi daftar asumsi kerja & SLA dukungan agar ekspektasi jelas',
      ],
    },
  ],
  'deck-peluncuran-produk-baru': [
    {
      id: 'launch-aplikasi-keuangan',
      title: 'Deck Peluncuran Fitur Baru Aplikasi SaaS',
      subtitle: 'Presentasi rilis versi 2.0 untuk webinar pelanggan & tim account executive',
      contextNote: 'Product marketing & sales enablement perangkat lunak',
      defaultVariables: {
        'Nama Produk': 'KasFlow 2.0 — Otomatisasi Rekonsiliasi Rekening',
        'Target Audiens': 'Manajer keuangan, akuntan, dan pemilik bisnis skala menengah',
        'Fungsi Produk': 'Mencocokkan mutasi bank dengan daftar invoice secara otomatis setiap pagi',
        'Fitur Unggulan': 'Deteksi transaksi ganda, laporan arus kas real-time, ekspor jurnal 1 klik',
        'Harga Produk': 'Mulai Rp 299.000/bulan (gratis uji coba 14 hari untuk pengguna lama)',
      },
      captionOverride: 'Pratinjau deck peluncuran fitur SaaS dengan perbandingan alur lama vs baru.',
      highlightsOverride: [
        'Slide Demo Fokus menyorot penghematan waktu kerja 8 jam/minggu',
        'Tabel perbandingan paket transparan tanpa jargon teknis rumit',
        'Slide FAQ menjawab 4 pertanyaan paling sering dari calon pengguna',
      ],
    },
  ],
  'company-profile-sales-deck': [
    {
      id: 'compro-eo-produksi',
      title: 'Company Profile Event Organizer & Produksi',
      subtitle: 'Sorotan portofolio acara korporat, kapasitas tim, dan testimoni klien',
      contextNote: 'Pengenalan perusahaan jasa kreatif & pengadaan acara',
      defaultVariables: {
        'Nama Perusahaan': 'NusaKarya Event & Activation',
        'Bidang Usaha': 'Penyelenggara Acara Korporat, Konferensi Hybrid & Brand Activation',
        'Daftar Layanan': 'Konsep kreatif acara, produksi panggung & AV, manajemen registrasi, dokumentasi',
        'Bukti Kredibilitas': 'Menangani 65+ acara skala 200–3.000 peserta di 8 kota besar Indonesia',
        'Target Klien': 'Tim HRD, Corporate Communication, dan Brand Manager perusahaan nasional',
      },
      captionOverride: 'Pratinjau company profile modern 8 slide siap kirim via email maupun presentasi rapat.',
      highlightsOverride: [
        'Galeri portofolio disusun berdasarkan skala acara dan hasil capaian',
        'Alur kerja 4 tahap meyakinkan klien terhadap ketepatan jadwal tim',
        'Halaman kontak mencakup QR WhatsApp bisnis & katalog layanan ringkas',
      ],
    },
  ],
  'slide-mengajar-interaktif-kurmer': [
    {
      id: 'slide-ekonomi-sma-inflasi',
      title: 'Slide Ekonomi SMA: Inflasi & Daya Beli',
      subtitle: 'Menggunakan contoh harga sembako nyata, grafik tren, dan diskusi kelompok',
      contextNote: 'Materi Ekonomi Kelas XI (Fase F) Kurikulum Merdeka',
      defaultVariables: {
        'Mata Pelajaran': 'Ekonomi',
        'Jenjang & Kelas': 'SMA Kelas XI (Fase F)',
        'Topik Pelajaran': 'Konsep Inflasi, Indeks Harga Konsumen, dan Dampaknya pada Rumah Tangga',
        'Durasi Kelas': '2 × 45 menit',
        'Tujuan Belajar': 'Siswa mampu menghitung laju inflasi sederhana dan mengevaluasi kebijakan pengendaliannya',
        'Ringkasan Materi': 'Definisi inflasi, jenis berdasarkan tingkat keparahan, rumus IHK, serta peran Bank Indonesia',
      },
      captionOverride: 'Pratinjau slide ajar Ekonomi dengan studi kasus harga harian & latihan hitung cepat.',
      highlightsOverride: [
        'Slide pembuka memicu diskusi lewat perbandingan harga jajanan 5 tahun lalu',
        'Contoh perhitungan IHK dipecah langkah demi langkah secara visual',
        'Penutup memuat tiket keluar (exit ticket) 2 pertanyaan refleksi',
      ],
    },
  ],
  'deck-pelatihan-workshop-sop': [
    {
      id: 'deck-sop-gudang-qc',
      title: 'Workshop SOP Penerimaan & QC Gudang',
      subtitle: 'Panduan visual cek barang datang, pelabelan batch, dan pencatatan stok',
      contextNote: 'Pelatihan tim operasional ritel, logistik, dan manufaktur ringan',
      defaultVariables: {
        'Topik Pelatihan': 'Standar Operasional Penerimaan Barang, Quality Control & FIFO Gudang',
        'Target Peserta': 'Staf gudang baru, admin stok, dan kepala shift operasional',
        'Ringkasan SOP': 'Cek surat jalan, inspeksi fisik barang rusak, tempel label tanggal masuk, input stok di hari yang sama',
      },
      captionOverride: 'Pratinjau deck pelatihan SOP dengan diagram alur keputusan & checklist praktik.',
      highlightsOverride: [
        'Diagram alur Terima vs Retur barang mudah dipahami staf lapangan',
        'Studi kasus simulasi salah kirim barang untuk latihan tim 15 menit',
        'Checklist cetak 1 halaman siap ditempel di meja penerimaan gudang',
      ],
    },
  ],
  'sistem-manajemen-fullstack': [
    {
      id: 'app-booking-klinik',
      title: 'Web App Reservasi & Rekam Kunjungan Klinik',
      subtitle: 'Dual-Role blueprint: jadwal dokter, antrean pasien, dan hak akses resepsionis',
      contextNote: 'Aplikasi layanan kesehatan/jasa berbasis jadwal',
      defaultVariables: {
        'Nama Sistem': 'KlinikFlow — Manajemen Antrean & Jadwal Praktik',
        'Masalah Bisnis': 'Jadwal dokter sering bentrok dan pasien menunggu terlalu lama tanpa kepastian nomor antrean',
        'Tech Stack': 'React + TypeScript + Tailwind CSS + Express + PostgreSQL (Drizzle ORM)',
        'Peran Pengguna': 'Admin Klinik, Resepsionis, Dokter, dan Pasien',
        'Fitur Inti': 'Booking slot jadwal, papan antrean live, catatan kunjungan, dan laporan harian',
      },
      captionOverride: 'Pratinjau blueprint arsitektur Dual-Role untuk sistem manajemen jadwal & antrean klinik.',
      highlightsOverride: [
        'Pemisahan tegas antara peran Arsitek (ERD & kontrak API) dan Eksekutor UI',
        'Matriks izin RBAC melindungi data kunjungan pasien per peran',
        'Rencana pengujian end-to-end mencakup pencegahan bentrok slot jadwal',
      ],
    },
  ],
  'aplikasi-kanban-tracking-tim': [
    {
      id: 'app-kanban-sprint-dev',
      title: 'Kanban Sprint & Bug Tracker Produk',
      subtitle: 'Kolom Backlog → Dikerjakan → Uji QA → Rilis dengan label prioritas',
      contextNote: 'Tim developer kecil & product manager',
      defaultVariables: {
        'Nama Aplikasi Kanban': 'SprintBoard — Pelacak Tugas & Bug Rilis',
        'Daftar Kolom': 'Backlog, Sedang Dikerjakan, Menunggu QA, Selesai Rilis',
        'Atribut Kartu': 'Judul tugas, tingkat prioritas, penanggung jawab, estimasi jam, tag modul',
        'Penyimpanan Data': 'LocalStorage dengan fitur ekspor/impor JSON cadangan',
        'Tim Pengguna': 'Tim produk dan software developer 4–10 orang',
      },
      captionOverride: 'Pratinjau papan Kanban sprint produk lengkap dengan filter prioritas & progres.',
      highlightsOverride: [
        'Pindah status kartu mendukung tombol cepat aksesibel selain drag-and-drop',
        'Filter instan berdasarkan PIC dan tingkat urgensi bug',
        'Ringkasan progres rilis di bagian atas papan tanpa mengganggu fokus',
      ],
    },
  ],
  'website-portofolio-cv-interaktif': [
    {
      id: 'web-portofolio-developer',
      title: 'Portofolio Web Frontend & Full-Stack Dev',
      subtitle: 'Showcase proyek live, stack teknologi, pengalaman kerja, dan unduh CV',
      contextNote: 'Fresh graduate IT, software engineer, dan freelancer',
      defaultVariables: {
        'Nama & Profesi': 'Raka Pratama — Frontend & Full-Stack Developer',
        'Keahlian Utama': 'React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, REST API',
        'Ringkasan Pengalaman': '3 tahun membangun aplikasi web bisnis dan dashboard interaktif berkinerja tinggi',
        'Daftar Proyek': 'Sistem Inventaris Gudang, Katalog Mobile UMKM, dan Dashboard Analitik Penjualan',
        'Gaya Desain': 'Minimalis modern berlatar bersih dengan aksen ungu/indigo dan tipografi tajam',
      },
      captionOverride: 'Pratinjau situs portofolio developer responsif dengan kartu studi proyek & kontak.',
      highlightsOverride: [
        'Setiap proyek menyorot Masalah → Solusi Teknis → Dampak Terukur',
        'Responsif rapi dari layar ponsel hingga monitor lebar',
        'Dilengkapi tautan GitHub, LinkedIn, dan tombol salin email 1 klik',
      ],
    },
  ],
  'katalog-mobile-whatsapp': [
    {
      id: 'katalog-hampers-bouquet',
      title: 'Katalog Mobile Hampers & Florist Order WA',
      subtitle: 'Pilih ukuran paket, kartu ucapan kustom, dan kirim pesanan terformat ke WA',
      contextNote: 'Bisnis kado, hampers musiman, dan toko bunga lokal',
      defaultVariables: {
        'Nama Toko': 'RangkaiHati Florist & Hampers',
        'Kategori Produk': 'Buket Bunga Segar, Hampers Lebaran/Wisuda, Paket Kue Kering',
        'Nomor WA': '6281234567890',
        'Lokasi Toko': 'Bandung (pengiriman instan seluruh kota)',
        'Opsi Pengiriman': 'Kurir Instan Same-Day, Ambil di Studio, Jadwal Kirim Tanggal Tertentu',
      },
      captionOverride: 'Pratinjau katalog mobile hampers dengan pilihan varian paket & tombol kirim WA.',
      highlightsOverride: [
        'Filter kategori cepat memudahkan pembeli memilih sesuai anggaran',
        'Ringkasan keranjang otomatis menyusun daftar item & total ke teks WhatsApp',
        'Nyaman dioperasikan dengan satu ibu jari di layar ponsel',
      ],
    },
  ],
  'redesign-dashboard-saas': [
    {
      id: 'redesign-dashboard-hr',
      title: 'Redesign Dashboard Kehadiran & Cuti HR',
      subtitle: 'Rangkuman hadir hari ini, daftar persetujuan mendesak, dan tren bulanan',
      contextNote: 'Aplikasi internal HRIS dan portal manajer tim',
      defaultVariables: {
        'Nama Dashboard': 'Portal HR & Kehadiran Karyawan',
        'Masalah UI Lama': 'Tabel terlalu padat, tombol persetujuan cuti tersembunyi, dan grafik sulit dibaca',
        'Metrik Utama': 'Tingkat Kehadiran Hari Ini, Permintaan Cuti Menunggu, Lembur Bulan Ini',
        'Aksi Utama': 'Setujui/Tolak Cuti dalam 1 klik dan Ekspor Rekap Bulanan',
        'Warna & Font': 'Latar bersih, aksen ungu profesional, dan angka tabular-nums',
      },
      captionOverride: 'Pratinjau hasil redesign dashboard HR dengan kartu KPI jelas & daftar persetujuan cepat.',
      highlightsOverride: [
        'Tindakan prioritas (persetujuan cuti) diletakkan langsung di atas lipatan layar',
        'Status kehadiran menggunakan lencana warna lembut yang ramah mata',
        'Penataan spasi lega menurunkan beban kognitif saat memantau data harian',
      ],
    },
  ],
  'audit-upgrade-checkout': [
    {
      id: 'checkout-upgrade-kelas-online',
      title: 'Upgrade Checkout Pendaftaran Kelas Online',
      subtitle: 'Ringkas formulir jadi 3 kolom inti, kode voucher instan, dan pembayaran QRIS',
      contextNote: 'Platform kursus, tiket webinar, dan produk digital',
      defaultVariables: {
        'Jenis Toko': 'Platform Kursus & Workshop Online',
        'Profil Pembeli': 'Profesional muda yang mendaftar cepat lewat ponsel saat jam istirahat',
        'Metode Pembayaran': 'QRIS Instan, Virtual Account Bank, E-Wallet (GoPay/OVO/DANA)',
        'Opsi Kurir': 'Akses digital otomatis via email & WhatsApp (tanpa alamat pengiriman fisik)',
        'Keluhan Checkout': 'Diminta mengisi alamat rumah lengkap padahal produk digital dan kode promo sulit ditemukan',
      },
      captionOverride: 'Pratinjau halaman checkout produk digital 1 layar bebas kolom alamat tidak relevan.',
      highlightsOverride: [
        'Hapus kolom alamat fisik memangkas waktu checkout jadi di bawah 30 detik',
        'Ringkasan manfaat kelas & jaminan akses selamanya tampil di dekat tombol bayar',
        'QRIS diletakkan sebagai opsi utama karena paling cepat di perangkat mobile',
      ],
    },
  ],
  'master-excel-surat-masuk-keluar': [
    {
      id: 'surat-sekolah-yayasan',
      title: 'Agenda Surat Sekolah & Yayasan Pendidikan',
      subtitle: 'Penomoran surat resmi tata usaha (SK, Undangan Wali Murid, Surat Tugas)',
      contextNote: 'Tata Usaha SD/SMP/SMA, kampus, dan yayasan pendidikan',
      defaultVariables: {
        'Nama Instansi / Perusahaan': 'SMA Harapan Bangsa — Tata Usaha Sekolah',
        'Format Nomor Surat': '001/[Kode Jenis]/SMA-HB/[Bulan Romawi]/[Tahun]',
        'Kode Divisi': 'TU (Tata Usaha), KUR (Kurikulum), KSW (Kesiswaan), HUM (Humas)',
        'Daftar Status': 'Menunggu TTD Kepala Sekolah, Terkirim, Diterima Wali/Dinas, Diarsipkan',
        'Excel atau Google Sheets': 'Google Sheets kolaboratif untuk staf Tata Usaha',
      },
      captionOverride: 'Pratinjau buku agenda surat sekolah dengan kode jenis surat TU/KUR/KSW dan status TTD.',
      highlightsOverride: [
        'Rumus penomoran otomatis mengelompokkan surat berdasarkan unit Kurikulum & Kesiswaan',
        'Status Menunggu TTD Kepala Sekolah disorot agar surat penting tidak tertunda',
        'Arsip tautan pindaian PDF memudahkan persiapan akreditasi sekolah',
      ],
    },
    {
      id: 'surat-dinas-instansi',
      title: 'Agenda Surat Organisasi & Instansi Daerah',
      subtitle: 'Klasifikasi kode arsip dinas, lembar disposisi pimpinan, dan tenggat balas',
      contextNote: 'Sekretariat lembaga, koperasi, NGO, dan unit instansi',
      defaultVariables: {
        'Nama Instansi / Perusahaan': 'Sekretariat Koperasi & Lembaga Pemberdayaan Daerah',
        'Format Nomor Surat': '001/[Kode Klasifikasi]/SEK/[Bulan Romawi]/[Tahun]',
        'Kode Divisi': '005 (Undangan), 400 (Sosial), 800 (Kepegawaian), 900 (Keuangan)',
        'Daftar Status': 'Baru Masuk, Disposisi Pimpinan, Ditindaklanjuti, Selesai & Arsip',
        'Excel atau Google Sheets': 'Microsoft Excel 365 dengan filter pencarian cepat',
      },
      captionOverride: 'Pratinjau agenda surat instansi lengkap kolom nomor klasifikasi arsip & tenggat tindak lanjut.',
      highlightsOverride: [
        'Mendukung kode klasifikasi arsip numerik standar instansi',
        'Kolom Tenggat Balas otomatis menandai surat yang mendekati jatuh tempo',
        'Rekap bulanan otomatis menghitung jumlah surat masuk & keluar per klasifikasi',
      ],
    },
  ],
  'kalkulator-hpp-margin-bisnis': [
    {
      id: 'hpp-skincare-marketplace',
      title: 'HPP Fashion & Skincare Marketplace',
      subtitle: 'Simulasi biaya maklon/jahit, bubble wrap, admin Shopee/TikTok Shop & promo ongkir',
      contextNote: 'Brand ritel online dengan multi-SKU dan kampanye voucher',
      defaultVariables: {
        'Jenis Bisnis': 'Brand Fashion & Skincare Penjualan Online Marketplace',
        'Contoh Produk': 'Tote Bag Kanvas Premium & Pouch Organizer',
        'Target Margin': '30% margin bersih setelah potongan admin, gratis ongkir, dan iklan 5%',
        'Kanal & Komisi': 'Website Langsung (2.5%), Shopee Mall/Star (11.5%), TikTok Shop (10.5%)',
        'Biaya Tambahan': 'Jahit/produk, hangtag, mailer box, bubble wrap, thank you card, dan biaya packing',
      },
      captionOverride: 'Pratinjau kalkulator HPP produk ritel online dengan simulasi biaya admin + voucher toko.',
      highlightsOverride: [
        'Memperhitungkan biaya tersembunyi seperti program Gratis Ongkir Xtra & iklan',
        'Menampilkan harga jual minimum anti-boncos saat ikut Flash Sale',
        'Perbandingan langsung margin bersih antar kanal penjualan',
      ],
    },
  ],
  'pencatatan-kas-sederhana': [
    {
      id: 'kas-kecil-operasional-kantor',
      title: 'Kas Kecil Operasional Kantor (Petty Cash)',
      subtitle: 'Sistem dana tetap (imprest) untuk ATK, konsumsi rapat, kurir, dan pengajuan isi ulang',
      contextNote: 'Admin kantor, bagian umum (GA), dan tim finance internal',
      defaultVariables: {
        'Jenis Usaha / Unit': 'Divisi Umum & Administrasi Kantor (Kas Kecil Bulanan)',
        'Saldo Awal Kas': 'Rp 3.000.000 (plafon kas kecil sistem imprest)',
        'Daftar Kategori Kas': 'ATK & Fotokopi, Konsumsi Rapat, Ongkir Kurir, Transportasi Lapangan, Kebersihan',
        'Metode Pembayaran': 'Tunai Brankas Kantor, Transfer Rekening Operasional',
        'Periode Rekap': 'Mingguan & laporan pengajuan reimbursement akhir bulan',
      },
      captionOverride: 'Pratinjau buku kas kecil kantor lengkap nomor bukti kwitansi & nominal pengajuan isi ulang.',
      highlightsOverride: [
        'Menghitung otomatis jumlah dana yang perlu diajukan agar kas kembali ke plafon',
        'Kolom Nomor Bukti Kwitansi wajib terisi untuk kemudahan audit internal',
        'Rekap pos biaya menampilkan persentase pengeluaran terbesar bulan berjalan',
      ],
    },
  ],
  'laporan-laba-rugi-analisis-kas': [
    {
      id: 'pnl-toko-ritel-umkm',
      title: 'Laba Rugi Bulanan Toko Ritel & Grosir',
      subtitle: 'Pemisahan HPP barang dagang, diskon penjualan, dan rasio beban toko',
      contextNote: 'Toko ritel, distributor, dan bisnis perdagangan barang',
      defaultVariables: {
        'Jenis Usaha': 'Toko Ritel Perlengkapan Rumah Tangga (Offline & Online)',
        'Skala Omzet': 'Rp 80 juta – Rp 250 juta per bulan',
        'Sumber Transaksi': 'Rekap aplikasi kasir POS, pencairan marketplace, dan faktur supplier',
        'Periode Laporan': 'Bulanan dengan perbandingan bulan sebelumnya (MoM)',
        'Rasio Keuangan': 'Gross Profit Margin, Rasio HPP, Beban Sewa & Gaji, serta Net Profit Margin',
      },
      captionOverride: 'Pratinjau Laporan Laba Rugi usaha dagang dengan fokus pemantauan HPP dan margin kotor.',
      highlightsOverride: [
        'Struktur COA memisahkan Penjualan Offline, Marketplace, dan Retur/Diskon',
        'Rasio HPP terhadap omzet otomatis mendeteksi kenaikan harga dari supplier',
        'Ringkasan 3 poin memberi rekomendasi pengendalian stok dan beban toko',
      ],
    },
  ],
  'proyeksi-arus-kas-bep': [
    {
      id: 'bep-studio-produksi',
      title: 'Proyeksi Arus Kas Pembelian Alat Produksi',
      subtitle: 'Hitung balik modal investasi peralatan & simulasi cicilan bulanan 12 bulan',
      contextNote: 'Studio foto/video, percetakan digital, dan usaha jasa alat',
      defaultVariables: {
        'Nama Rencana Ekspansi': 'Pembelian Paket Mesin Cetak Digital & Kamera Studio',
        'Saldo Kas Awal': 'Rp 95.000.000',
        'Biaya Tetap': 'Rp 18.500.000 / bulan (sewa ruko, 2 operator, listrik, perawatan mesin)',
        'Harga & Biaya Variabel': 'Rata-rata order Rp 450.000, biaya bahan & tinta Rp 165.000 per order',
        'Asumsi Pertumbuhan': '10% per bulan pada kuartal awal lalu stabil 5% per bulan',
      },
      captionOverride: 'Pratinjau model BEP & arus kas 12 bulan untuk mengevaluasi balik modal pembelian alat.',
      highlightsOverride: [
        'Menghitung berapa order per bulan agar operasional mencapai titik impas',
        'Memperlihatkan bulan estimasi balik modal (payback period) investasi alat',
        'Uji stres penurunan order 20% menjaga cadangan kas tetap aman',
      ],
    },
  ],
  'modul-ajar-bank-soal-hots': [
    {
      id: 'modul-matematika-sma-statistika',
      title: 'Modul Ajar & Soal HOTS Matematika SMA',
      subtitle: 'Topik Statistika Data Berkelompok dengan stimulus grafik & rubrik skor',
      contextNote: 'Kurikulum Merdeka Fase E/F berbasis buku resmi di NotebookLM',
      defaultVariables: {
        'Topik Materi': 'Statistika: Ukuran Pemusatan & Penyebaran Data dalam Pengambilan Keputusan',
        'Jenjang & Kelas': 'SMA Kelas X (Fase E)',
        'Mata Pelajaran': 'Matematika',
        'Alokasi Waktu': '2 × 45 menit (1 Pertemuan)',
        'Tujuan Pembelajaran': 'Peserta didik mampu membandingkan mean, median, dan simpangan baku untuk mengevaluasi data kasus nyata',
        'Jumlah Soal': '4 soal pilihan ganda berbasis tabel data + 2 soal uraian pemecahan masalah',
      },
      captionOverride: 'Pratinjau Modul Ajar Matematika SMA lengkap stimulus data nyata dan pembahasan langkah.',
      highlightsOverride: [
        'Stimulus soal memakai tabel data penjualan & survei sehari-hari',
        'Kunci jawaban disertai rubrik penskoran bertahap per langkah hitung',
        'Tersedia aktivitas diferensiasi untuk siswa cepat paham dan butuh pendampingan',
      ],
    },
  ],
  'rubrik-penilaian-proyek-umpan-balik': [
    {
      id: 'rubrik-presentasi-eksperimen',
      title: 'Rubrik Laporan Eksperimen & Presentasi SMP',
      subtitle: 'Penilaian objektif metode ilmiah, analisis hasil, dan kolaborasi kelompok',
      contextNote: 'Asesmen formatif & sumatif praktikum IPA/IPS',
      defaultVariables: {
        'Nama Proyek Siswa': 'Praktikum Pengaruh Cahaya terhadap Pertumbuhan Tanaman & Presentasi Hasil',
        'Jenjang & Mapel': 'SMP Kelas VIII — Ilmu Pengetahuan Alam (IPA)',
        'Kriteria & Bobot': 'Ketepatan Prosedur (25%), Pencatatan Data & Grafik (30%), Analisis Kesimpulan (25%), Presentasi Tim (20%)',
        'Bentuk Karya': 'Laporan Praktikum 3 Halaman & Presentasi Kelompok 5 Menit',
      },
      captionOverride: 'Pratinjau matriks rubrik praktikum 4 skala lengkap dengan bank kalimat umpan balik.',
      highlightsOverride: [
        'Deskriptor perilaku jelas membedakan skor 1 hingga 4 tanpa subjektivitas',
        'Mempermudah pembagian nilai individu dalam tugas kelompok',
        'Template umpan balik fokus pada apresiasi dan 1 langkah perbaikan konkret',
      ],
    },
  ],
};

function buildSamplePreview(
  raw: RawGuideSpec,
  variant: ExtraSampleSpec
): Pick<GuideSample, 'previewType' | 'beforeAfter' | 'videoPreview' | 'mockupPreview'> {
  if (raw.previewType === 'before-after' && raw.beforeAfter) {
    return {
      previewType: 'before-after',
      beforeAfter: {
        ...raw.beforeAfter,
        beforeCaption: variant.beforeCaptionOverride ?? raw.beforeAfter.beforeCaption,
        afterCaption: variant.afterCaptionOverride ?? raw.beforeAfter.afterCaption,
        beforeFilter: variant.beforeFilterOverride ?? raw.beforeAfter.beforeFilter,
        afterFilter: variant.afterFilterOverride ?? raw.beforeAfter.afterFilter,
      },
    };
  }
  if (raw.previewType === 'video' && raw.videoPreview) {
    const isInheritedExternalVideo =
      raw.videoPreview.media?.type === 'youtube' ||
      raw.videoPreview.media?.type === 'google-drive';
    return {
      previewType: 'video',
      videoPreview: {
        ...raw.videoPreview,
        provenance: isInheritedExternalVideo
          ? 'unavailable'
          : raw.videoPreview.provenance,
        media: isInheritedExternalVideo
          ? {
              type: 'none',
              title: variant.title,
              provenance: 'unavailable',
              reason:
                'Video contoh khusus variasi ini belum tersedia. Tinjau catatan urutan adegan storyboard di bawah atau pilih sampel pertama untuk melihat video referensi gaya eksternal.',
            }
          : raw.videoPreview.media,
        storyboard: raw.videoPreview.storyboard.map((frame, index) => ({
          ...frame,
          cameraNote:
            index === 0 && variant.storyboardNotePrefix
              ? `${variant.storyboardNotePrefix}${frame.cameraNote.charAt(0).toLowerCase()}${frame.cameraNote.slice(1)}`
              : frame.cameraNote,
        })),
      },
    };
  }
  return {
    previewType: 'mockup',
    mockupPreview: raw.mockupPreview
      ? {
          ...raw.mockupPreview,
          caption: variant.captionOverride ?? raw.mockupPreview.caption,
          resolutionLabel: variant.resolutionOverride ?? raw.mockupPreview.resolutionLabel,
          highlights: variant.highlightsOverride ?? raw.mockupPreview.highlights,
        }
      : undefined,
  };
}

function materializeGuide(
  subCategoryId: CategoryId,
  raw: RawGuideSpec
): PlaybookGuide {
  const samples: GuideSample[] = raw.noSamples
    ? []
    : (() => {
        const primaryMeta = GUIDE_PRIMARY_SAMPLE_META[raw.id];
        const primarySample: GuideSample = {
          id: primaryMeta?.id ?? `${raw.id}-utama`,
          title: primaryMeta?.title ?? raw.title,
          subtitle: primaryMeta?.subtitle ?? raw.subtitle,
          contextNote: primaryMeta?.contextNote,
          difficulty: raw.difficulty,
          estimatedTime: raw.estimatedTime,
          defaultVariables: { ...(raw.defaultVariables ?? {}) },
          previewType: raw.previewType ?? 'mockup',
          beforeAfter: raw.beforeAfter,
          videoPreview: raw.videoPreview,
          mockupPreview: raw.mockupPreview,
        };

        const extraSpecs = GUIDE_EXTRA_SAMPLES[raw.id] ?? [];
        const extraSamples: GuideSample[] = extraSpecs.map((spec) => ({
          id: spec.id,
          title: spec.title,
          subtitle: spec.subtitle,
          contextNote: spec.contextNote,
          difficulty: spec.difficulty ?? raw.difficulty,
          estimatedTime: spec.estimatedTime ?? raw.estimatedTime,
          defaultVariables: { ...spec.defaultVariables },
          ...buildSamplePreview(raw, spec),
        }));

        return [primarySample, ...extraSamples];
      })();

  const prompts: PromptDefinition[] =
    raw.prompts && raw.prompts.length > 0
      ? raw.prompts
      : [
          {
            id: `${raw.id}-kickoff`,
            title: `Instruksi Awal — ${raw.title}`,
            intent: raw.subtitle,
            kind: 'kickoff',
            template: raw.promptTemplate,
            defaultVariables: raw.defaultVariables
              ? { ...raw.defaultVariables }
              : undefined,
            status: raw.status ?? 'published',
          },
        ];

  const primaryKickoff =
    prompts.find((p) => p.kind === 'kickoff') ?? prompts[0];

  return {
    id: raw.id,
    title: raw.title,
    subtitle: raw.subtitle,
    description: raw.description,
    difficulty: raw.difficulty,
    estimatedTime: raw.estimatedTime,
    workflowMode:
      raw.workflowMode ??
      (raw.pathways && raw.pathways.length > 0 ? 'multi-tool' : 'single-agent'),
    status: raw.status ?? 'published',
    outcomes: raw.outcomes,
    toolStack: raw.toolStack,
    workflowSteps: raw.workflowSteps,
    pathways: raw.pathways,
    prompts,
    promptTemplate: primaryKickoff?.template ?? raw.promptTemplate,
    defaultVariables:
      primaryKickoff?.defaultVariables ?? raw.defaultVariables,
    cautions: SUBCATEGORY_CAUTIONS[subCategoryId],
    samples,
  };
}

function toPromptDefinition(entry: V12PromptEntry): PromptDefinition {
  return {
    id: entry.id,
    title: entry.title,
    intent: entry.intent,
    kind: entry.kind,
    template: entry.template,
    variables: entry.variables,
    status: entry.status,
  };
}

const V12_PROMPTS_BY_TARGET = new Map<string, PromptDefinition[]>();
for (const entry of V12_PROMPTS) {
  const key = `${entry.subcategoryId}::${entry.targetGuideId}`;
  const list = V12_PROMPTS_BY_TARGET.get(key) ?? [];
  list.push(toPromptDefinition(entry));
  V12_PROMPTS_BY_TARGET.set(key, list);
}
// Attach 8 v1.3 Cheat Point GPT supplementary prompts cleanly without altering any legacy ID
for (const entry of V13_CHEAT_SHORTCUT_PROMPTS) {
  const key = `${entry.subcategoryId}::${entry.targetGuideId}`;
  const list = V12_PROMPTS_BY_TARGET.get(key) ?? [];
  list.push(entry.prompt);
  V12_PROMPTS_BY_TARGET.set(key, list);
}

const V12_NEW_GUIDES_BY_SUB = new Map<CategoryId, V12NewGuideSpec[]>();
for (const group of V12_NEW_GUIDE_SPECS) {
  V12_NEW_GUIDES_BY_SUB.set(group.subcategoryId, group.guides);
}

function mergeGuideCautions(
  subCategoryId: CategoryId,
  guideCautions: GuideCaution[]
): GuideCaution[] {
  const domainCautions = SUBCATEGORY_CAUTIONS[subCategoryId] ?? [];
  const seen = new Set<string>();
  const merged: GuideCaution[] = [];

  for (const item of [...guideCautions, ...domainCautions]) {
    const normTitle = item.title.trim().toLowerCase();
    if (!seen.has(normTitle)) {
      seen.add(normTitle);
      merged.push(item);
    }
  }

  return merged;
}

function attachSupplementaryPrompts(
  subCategoryId: CategoryId,
  guide: PlaybookGuide
): PlaybookGuide {
  const incoming =
    V12_PROMPTS_BY_TARGET.get(`${subCategoryId}::${guide.id}`) ?? [];
  if (incoming.length === 0) {
    return guide;
  }

  const seenIds = new Set(guide.prompts.map((p) => p.id));
  const extraSupplementary: PromptDefinition[] = [];
  for (const prompt of incoming) {
    if (prompt.kind === 'supplementary' && !seenIds.has(prompt.id)) {
      seenIds.add(prompt.id);
      extraSupplementary.push(prompt);
    }
  }

  if (extraSupplementary.length === 0) {
    return guide;
  }

  return {
    ...guide,
    prompts: [...guide.prompts, ...extraSupplementary],
  };
}

function materializeV12Guide(
  subCategoryId: CategoryId,
  spec: V12NewGuideSpec
): PlaybookGuide {
  const rawPrompts =
    V12_PROMPTS_BY_TARGET.get(`${subCategoryId}::${spec.id}`) ?? [];
  const kickoff = rawPrompts.find((p) => p.kind === 'kickoff');
  const supplementaries = rawPrompts.filter((p) => p.kind !== 'kickoff');
  const orderedPrompts: PromptDefinition[] = kickoff
    ? [kickoff, ...supplementaries]
    : supplementaries;

  const refinement = V13_GUIDE_WORKFLOW_REFINEMENTS[spec.id];
  const combinedCautions = refinement?.extraCautions
    ? [...spec.cautions, ...refinement.extraCautions]
    : spec.cautions;

  return {
    id: spec.id,
    title: spec.title,
    subtitle: spec.intro,
    description: spec.intro,
    difficulty: spec.difficulty,
    estimatedTime: spec.estimatedTime,
    workflowMode: spec.mode,
    status: 'published',
    outcomes: spec.outcomes,
    toolStack: refinement?.toolStack ?? spec.toolStack,
    workflowSteps: refinement?.workflowSteps ?? spec.workflowSteps,
    prompts: orderedPrompts,
    promptTemplate: kickoff?.template ?? '',
    defaultVariables: undefined,
    cautions: mergeGuideCautions(subCategoryId, combinedCautions),
    samples: [],
  };
}

const ALL_SUBCATEGORIES: RawSubCategorySpec[] = (() => {
  const pillarAdditions = new Map<PlaybookPillarId, RawSubCategorySpec[]>();
  for (const add of V12_SUBCATEGORY_ADDITIONS) {
    const list = pillarAdditions.get(add.pillarId) ?? [];
    list.push({
      id: add.id,
      pillarId: add.pillarId,
      title: add.title,
      shortTitle: add.shortTitle,
      description: add.description,
      iconName: add.iconName,
      accentTone: add.accentTone,
      roles: add.roles,
      samples: [],
    });
    pillarAdditions.set(add.pillarId, list);
  }

  const combined: RawSubCategorySpec[] = [];
  for (let i = 0; i < RAW_SUBCATEGORIES.length; i += 1) {
    const sub = RAW_SUBCATEGORIES[i];
    combined.push(sub);
    const nextPillar = RAW_SUBCATEGORIES[i + 1]?.pillarId;
    if (nextPillar !== sub.pillarId) {
      const additions = pillarAdditions.get(sub.pillarId);
      if (additions && additions.length > 0) {
        combined.push(...additions);
      }
    }
  }
  return combined;
})();

const REELS_PATHWAY_PRIORITY_ORDER = [
  'google-gemini-neon',
  'ai-video-generator',
  'claude-code-remotion',
];

const BASE_PLAYBOOK_CATEGORIES: PlaybookCategory[] = ALL_SUBCATEGORIES.map(
  (sub) => {
    const legacyGuides = sub.samples.map((rawGuide) => {
      const built = attachSupplementaryPrompts(
        sub.id,
        materializeGuide(sub.id, rawGuide)
      );
      if (built.id === 'reels-promosi-produk' && built.pathways?.length) {
        const orderedPathways = [...built.pathways].sort((a, b) => {
          const ia = REELS_PATHWAY_PRIORITY_ORDER.indexOf(a.id);
          const ib = REELS_PATHWAY_PRIORITY_ORDER.indexOf(b.id);
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        });
        return { ...built, pathways: orderedPathways };
      }
      return built;
    });
    const newSpecs = V12_NEW_GUIDES_BY_SUB.get(sub.id) ?? [];
    const newGuides = newSpecs.map((spec) => materializeV12Guide(sub.id, spec));

    return {
      id: sub.id,
      pillarId: sub.pillarId,
      title: sub.title,
      shortTitle: sub.shortTitle,
      description: sub.description,
      iconName: sub.iconName,
      accentTone: sub.accentTone,
      roles: sub.roles,
      comingSoon: sub.comingSoon,
      guides: [...legacyGuides, ...newGuides],
    };
  }
);

export const PLAYBOOK_CATEGORIES: PlaybookCategory[] = (() => {
  const presentasiUmum = CREATIVE_PLAYBOOK_CATEGORIES_V21.find(
    (c) => c.id === 'presentasi-umum'
  );
  const posterAcara = CREATIVE_PLAYBOOK_CATEGORIES_V21.find(
    (c) => c.id === 'poster-acara-undangan'
  );
  const result: PlaybookCategory[] = [];
  for (const cat of BASE_PLAYBOOK_CATEGORIES) {
    if (cat.id === 'presentasi-pitching' && presentasiUmum) {
      result.push(presentasiUmum);
    }
    result.push(cat);
    if (cat.id === 'poster-selling' && posterAcara) {
      result.push(posterAcara);
    }
  }
  return result;
})();

export function getCategoryById(id: string): PlaybookCategory | undefined {
  return PLAYBOOK_CATEGORIES.find((cat) => cat.id === id);
}

export function getGuideById(
  subCategoryId: string,
  guideId: string
): PlaybookGuide | undefined {
  const cat = getCategoryById(subCategoryId);
  return cat?.guides.find((g) => g.id === guideId);
}

export function getSubCategoryCautions(
  subCategoryId: CategoryId
): GuideCaution[] {
  return SUBCATEGORY_CAUTIONS[subCategoryId] ?? [];
}

export function getPillarById(pillarId: string): PillarDefinition | undefined {
  return PILLARS.find((pillar) => pillar.id === pillarId);
}

export function getPillarTitle(pillarId: string): string {
  return getPillarById(pillarId)?.title ?? '';
}

export function getSubCategoriesByPillar(
  pillarId: PlaybookPillarId
): PlaybookCategory[] {
  return PLAYBOOK_CATEGORIES.filter((cat) => cat.pillarId === pillarId);
}

export function countSubCategorySamples(category: PlaybookCategory): number {
  return category.guides.reduce((sum, guide) => sum + guide.samples.length, 0);
}


