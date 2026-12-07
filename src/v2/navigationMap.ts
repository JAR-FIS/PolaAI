import { PLAYBOOK_CATEGORIES, getCategoryById, getGuideById } from '../data/playbooks';
import type {
  CategoryId,
  PlaybookCategory,
  PlaybookGuide,
  PustakaSectionId,
} from '../types/playbook';

export type V2PrimaryMenuId = 'beranda' | 'panduan' | 'belajar-ai' | 'alat-bantu';
export type V2PreviewSection = 'beranda' | 'panduan' | 'arsitektur';

export interface V2NavItem {
  id: V2PrimaryMenuId;
  labelId: string;
  labelEn: string;
  descriptionId: string;
  descriptionEn: string;
  targetBaselineHash: string;
}

export interface V2BelajarAiSubmenuItem {
  id: 'belajar-hub' | 'belajar-tutorial' | 'belajar-repo' | 'belajar-skills';
  section: Extract<PustakaSectionId, 'hub' | 'tutorial' | 'repo' | 'skills'>;
  labelId: string;
  labelEn: string;
  targetHash: string;
}

export const V2_BELAJAR_AI_SUBMENU: readonly V2BelajarAiSubmenuItem[] = [
  {
    id: 'belajar-hub',
    section: 'hub',
    labelId: 'Belajar AI dari nol',
    labelEn: 'Learn AI from scratch',
    targetHash: '#/pustaka',
  },
  {
    id: 'belajar-tutorial',
    section: 'tutorial',
    labelId: 'Tutorial Praktik',
    labelEn: 'Practical Tutorials',
    targetHash: '#/pustaka/tutorial',
  },
  {
    id: 'belajar-repo',
    section: 'repo',
    labelId: 'Referensi Alat',
    labelEn: 'Tool References',
    targetHash: '#/pustaka/repo',
  },
  {
    id: 'belajar-skills',
    section: 'skills',
    labelId: 'Komponen AI & Materi Teknis',
    labelEn: 'AI Components & Technical Materials',
    targetHash: '#/pustaka/skills',
  },
] as const;

export interface V2SecondaryNavItem {
  id: 'produk-digital' | 'faq' | 'kritik-saran' | 'donasi';
  labelId: string;
  labelEn: string;
  baselineHash: string;
}

export interface V2RouteMappingEntry {
  v158Pattern: string;
  v158Location: string;
  v2Menu: 'Beranda' | 'Panduan' | 'Belajar AI' | 'Alat Bantu' | 'Footer / Sekunder';
  v2Placement: string;
  urlCompatibility: 'Dipertahankan 100%' | 'Alias Kompatibel';
  notes: string;
}

export interface V2CuratedFeaturedGuide {
  subCategoryId: CategoryId;
  guideId: string;
  goalLabelId: string;
  goalLabelEn: string;
  category: PlaybookCategory;
  guide: PlaybookGuide;
}

export interface V2GuidePreviewCase {
  id: 'with-sample-many-prompts' | 'without-sample-many-prompts' | 'with-sample-multi-pathway';
  labelId: string;
  labelEn: string;
  summaryId: string;
  summaryEn: string;
  subCategoryId: CategoryId;
  guideId: string;
  category: PlaybookCategory;
  guide: PlaybookGuide;
}

export interface V2PhaseRiskItem {
  id: string;
  severity: 'Tinggi' | 'Sedang' | 'Rendah';
  area: string;
  risk: string;
  mitigation: string;
  dependency: string;
}

/**
 * 4 Main Horizontal Navigation Items for PolaAI v2.0
 */
export const V2_PRIMARY_NAV: V2NavItem[] = [
  {
    id: 'beranda',
    labelId: 'Beranda',
    labelEn: 'Home',
    descriptionId: 'Mulai dari tujuan pekerjaanmu tanpa bingung memilih menu.',
    descriptionEn: 'Start from your work goal without menu overload.',
    targetBaselineHash: '#/',
  },
  {
    id: 'panduan',
    labelId: 'Master Prompt',
    labelEn: 'Master Prompt',
    descriptionId: '56 panduan pekerjaan dan Master Prompt siap pakai dari 5 bidang & 27 topik.',
    descriptionEn: '56 practical task guides and ready-to-use Master Prompts across 5 domains & 27 topics.',
    targetBaselineHash: '#/panduan',
  },
  {
    id: 'belajar-ai',
    labelId: 'Belajar AI',
    labelEn: 'Learn AI',
    descriptionId: 'Pengetahuan dasar, tutorial bertahap, referensi alat, komponen AI, dan pintasan.',
    descriptionEn: 'Foundations, step-by-step tutorials, tool references, AI components, and shortcuts.',
    targetBaselineHash: '#/pustaka',
  },
  {
    id: 'alat-bantu',
    labelId: 'Alat Bantu',
    labelEn: 'Tools',
    descriptionId: 'Kompilasi Smart Prompt terpisah dari Playbook, Text-to-Speech, dan Case Converter.',
    descriptionEn: 'Smart Prompt Composer separated from Playbooks, Text-to-Speech, and Case Converter.',
    targetBaselineHash: '#/smart-prompt',
  },
];

/**
 * Secondary / Footer Navigation Items (moved out of top-level primary navigation)
 */
export const V2_SECONDARY_NAV: V2SecondaryNavItem[] = [
  {
    id: 'produk-digital',
    labelId: 'Produk Digital',
    labelEn: 'Digital Products',
    baselineHash: '#/produk-digital',
  },
  {
    id: 'faq',
    labelId: 'FAQ',
    labelEn: 'FAQ',
    baselineHash: '#/faq',
  },
  {
    id: 'kritik-saran',
    labelId: 'Kritik & Saran',
    labelEn: 'Feedback',
    baselineHash: '#/kritik-saran',
  },
  {
    id: 'donasi',
    labelId: 'Donasi',
    labelEn: 'Donate',
    baselineHash: '#/donasi',
  },
];

/**
 * Complete Factual Map of Existing v1.5.8 Routes -> PolaAI v2.0 Information Architecture
 */
export const V2_EXISTING_ROUTE_MAP: V2RouteMappingEntry[] = [
  {
    v158Pattern: '#/',
    v158Location: 'Beranda 3-kolom (Filter 20 profesi + 27 kategori + panel kanan)',
    v2Menu: 'Beranda',
    v2Placement: 'Beranda terpusat: Hero, Search, 3 Jalur, Cara Kerja, maks 3 Panduan Pilihan',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Semua kategori & filter profesi dipindahkan ke direktori Panduan agar Beranda tenang.',
  },
  {
    v158Pattern: '#/kategori/{pillarId}',
    v158Location: '5 Pilar Playbook di Sidebar Kiri',
    v2Menu: 'Panduan',
    v2Placement: 'Direktori Panduan terfilter menurut 5 pilar & kebutuhan pekerjaan',
    urlCompatibility: 'Dipertahankan 100%',
    notes: '5 pillarId kanonis tetap identik (visual-video-audio, marketing-konten, presentasi-deck, dev-uiux, work-finance-edu).',
  },
  {
    v158Pattern: '#/sub/{subCategoryId}',
    v158Location: '27 Subkategori di Accordion Sidebar',
    v2Menu: 'Panduan',
    v2Placement: 'Halaman Topik Panduan dengan navigasi kontekstual (bukan sidebar permanen)',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Semua 27 subCategoryId dan status comingSoon tetap dipertahankan.',
  },
  {
    v158Pattern: '#/panduan/{sub}/{guide}[/{sample}][?prompt=...&tab=...]',
    v158Location: 'Workspace 3-kolom (Center Tabs + Right SampleInspector)',
    v2Menu: 'Panduan',
    v2Placement: 'Halaman Panduan terpusat; blok Contoh Output hanya tampil jika sampel tersedia; 1 Master Prompt aktif + pemilih cepat untuk >10 prompt',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Deep-link sampleId, ?prompt=, ?tab=, serta legacy #/playbook/{sub}/{guide} dan alias ID lama tetap jalan.',
  },
  {
    v158Pattern: '#/pustaka, #/pustaka/{tutorial|repo|skills|cheat-sheet}, #/pustaka/tutorial/{id}',
    v158Location: 'Menu Sidebar "Tutorial & Referensi (Pustaka Praktis)"',
    v2Menu: 'Belajar AI',
    v2Placement: '4 sub-bagian jelas: Pengetahuan Umum, Tutorial Khusus, Referensi Alat (Repo), dan Komponen AI (Skills/Remotion)',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Memisahkan konten pemula dari referensi teknis agar pengguna awam tidak kewalahan.',
  },
  {
    v158Pattern: '#/cheat-point, #/cheat-point/teks, #/shortcuts',
    v158Location: 'Menu Sidebar "Pintasan AI (Visual & Teks)"',
    v2Menu: 'Belajar AI',
    v2Placement: 'Koleksi Pintasan AI di bawah Belajar AI (juga dapat diakses cepat dari jalur "Butuh Instruksi AI")',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Tab visual (14 kode) & teks (32+ kode) serta parameter ?q= tetap kompatibel.',
  },
  {
    v158Pattern: '#/smart-prompt, #/smart-prompt/{category}',
    v158Location: 'Menu Sidebar "Susun Instruksi AI (Smart Prompt)"',
    v2Menu: 'Alat Bantu',
    v2Placement: 'Kompilasi Smart Prompt dipisahkan tegas dari Playbook sebagai alat penyusun instruksi mandiri',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Preset kategori (vibe-coding, automation-n8n, business-analysis, finance, video-production, neutral) tetap identik.',
  },
  {
    v158Pattern: '#/tools/tts, #/tools/case-converter',
    v158Location: 'Duplikasi di TopBar kanan & Sidebar bawah',
    v2Menu: 'Alat Bantu',
    v2Placement: 'Satu pintu terpusat di menu Alat Bantu (menghilangkan duplikasi tombol TopBar + Sidebar)',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'TTS Development Freeze: engine, suara, preset, cache, ekspor WAV/MP3, dan UI internal TTS tidak diubah.',
  },
  {
    v158Pattern: '#/produk-digital, #/faq, #/kritik-saran, #/donasi',
    v158Location: 'Tersebar di TopBar, Sidebar bawah, dan strip Beranda',
    v2Menu: 'Footer / Sekunder',
    v2Placement: 'Navigasi sekunder & Footer terstruktur (zero duplikasi di header utama)',
    urlCompatibility: 'Dipertahankan 100%',
    notes: 'Alias #/feedback tetap diarahkan ke #/kritik-saran seperti baseline.',
  },
];

/**
 * Pustaka Praktis 4-way separation blueprint under "Belajar AI"
 */
export const V2_PUSTAKA_FOUR_PILLARS = [
  {
    id: 'pengetahuan-umum',
    titleId: 'Pengetahuan Umum',
    titleEn: 'General AI Foundations',
    descId: 'Konsep dasar cara kerja AI, glosarium istilah sederhana, dan koleksi Pintasan AI sehari-hari.',
    descEn: 'Core AI concepts, plain-language glossary, and everyday AI shortcuts.',
    existingSource: '#/pustaka/cheat-sheet & #/cheat-point',
  },
  {
    id: 'tutorial-khusus',
    titleId: 'Tutorial Khusus',
    titleEn: 'Step-by-Step Tutorials',
    descId: 'Panduan instalasi dan praktik bertahap untuk topik spesifik seperti Motion Graphics dan otomasi n8n.',
    descEn: 'Hands-on setup and walkthroughs for specific topics like Motion Graphics and n8n automation.',
    existingSource: '#/pustaka/tutorial/{tutorialId}',
  },
  {
    id: 'referensi-alat',
    titleId: 'Referensi Alat',
    titleEn: 'Curated Tool References',
    descId: 'Direktori repositori & alat eksternal terkurasi beserta syarat penggunaan secara jujur.',
    descEn: 'Curated external tools and repositories with transparent requirements.',
    existingSource: '#/pustaka/repo',
  },
  {
    id: 'komponen-ai',
    titleId: 'Komponen AI',
    titleEn: 'AI Components & Skills',
    descId: 'Daftar skill, library, dan komponen modular untuk pengguna lanjutan tanpa mencampuri halaman pemula.',
    descEn: 'Modular skills, libraries, and reusable components separated from beginner guides.',
    existingSource: '#/pustaka/skills',
  },
] as const;

/**
 * 6 curated real everyday guides for Homepage "Pekerjaan pilihan", pulled directly from PLAYBOOK_CATEGORIES.
 */
const FEATURED_HOME_SELECTIONS: Array<{
  subCategoryId: CategoryId;
  guideId: string;
  goalLabelId: string;
  goalLabelEn: string;
}> = [
  {
    subCategoryId: 'poster-selling',
    guideId: 'poster-hard-selling-promo',
    goalLabelId: 'Desain Poster',
    goalLabelEn: 'Poster Design',
  },
  {
    subCategoryId: 'copywriting-komunikasi',
    guideId: 'copywriting-marketing',
    goalLabelId: 'Konten & Tulisan',
    goalLabelEn: 'Content & Writing',
  },
  {
    subCategoryId: 'edit-photo',
    guideId: 'retouch-katalog-kopi',
    goalLabelId: 'Edit Foto',
    goalLabelEn: 'Photo Editing',
  },
  {
    subCategoryId: 'video-motion-graphic',
    guideId: 'reels-promosi-produk',
    goalLabelId: 'Video & Animasi',
    goalLabelEn: 'Video & Motion',
  },
  {
    subCategoryId: 'vibe-coding-fullstack',
    guideId: 'vibe-coding-prototipe-cepat',
    goalLabelId: 'Website & Aplikasi',
    goalLabelEn: 'Websites & Apps',
  },
  {
    subCategoryId: 'tugas-harian-excel',
    guideId: 'master-excel-surat-masuk-keluar',
    goalLabelId: 'Administrasi & Data',
    goalLabelEn: 'Admin & Spreadsheets',
  },
];

export function getV2FeaturedGuides(): V2CuratedFeaturedGuide[] {
  const resolved: V2CuratedFeaturedGuide[] = [];
  for (const item of FEATURED_HOME_SELECTIONS) {
    const category = getCategoryById(item.subCategoryId);
    const guide = getGuideById(item.subCategoryId, item.guideId);
    if (category && guide) {
      resolved.push({
        ...item,
        category,
        guide,
      });
    }
  }
  return resolved.slice(0, 6);
}

/**
 * Real baseline guides used in Phase 1 Guide Layout Direction Preview:
 * - Case 1: With visual example output AND >10 prompts (19 prompts, 2 samples)
 * - Case 2: Without example output AND >10 prompts (13 prompts, 0 samples)
 * - Case 3: With visual video example AND 3 pathways (2 samples, 3 pathways)
 */
export function getV2GuidePreviewCases(): V2GuidePreviewCase[] {
  const specs: Array<{
    id: V2GuidePreviewCase['id'];
    subCategoryId: CategoryId;
    guideId: string;
    labelId: string;
    labelEn: string;
    summaryId: string;
    summaryEn: string;
  }> = [
    {
      id: 'with-sample-many-prompts',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
      labelId: 'Dengan Contoh Output (19 Prompt)',
      labelEn: 'With Example Output (19 Prompts)',
      summaryId: 'Menampilkan blok contoh visual opsional + 1 Master Prompt aktif dengan pemilih cepat untuk 19 instruksi.',
      summaryEn: 'Shows optional visual example block + 1 active Master Prompt with a quick searchable picker for 19 prompts.',
    },
    {
      id: 'without-sample-many-prompts',
      subCategoryId: 'copywriting-komunikasi',
      guideId: 'copywriting-marketing',
      labelId: 'Tanpa Contoh Output (13 Prompt)',
      labelEn: 'Without Example Output (13 Prompts)',
      summaryId: 'Tidak ada panel kanan kosong atau contoh palsu. Fokus penuh pada alur kerja terpusat dan 1 instruksi aktif.',
      summaryEn: 'Zero empty right panel or fake examples. Full focus on a centered workflow and 1 active prompt.',
    },
    {
      id: 'with-sample-multi-pathway',
      subCategoryId: 'video-motion-graphic',
      guideId: 'reels-promosi-produk',
      labelId: 'Multi-Jalur + Contoh Video',
      labelEn: 'Multi-Pathway + Video Example',
      summaryId: 'Menunjukkan pemilihan jalur kerja (3 opsi) dan pratinjau contoh video tanpa membagi layar jadi 3 kolom sempit.',
      summaryEn: 'Shows pathway switching (3 options) and optional video preview without cramping into 3 columns.',
    },
  ];

  const cases: V2GuidePreviewCase[] = [];
  for (const spec of specs) {
    const category = getCategoryById(spec.subCategoryId);
    const guide = getGuideById(spec.subCategoryId, spec.guideId);
    if (category && guide) {
      cases.push({ ...spec, category, guide });
    }
  }
  return cases;
}

/**
 * Baseline catalog facts computed dynamically from live PLAYBOOK_CATEGORIES (never hardcoded estimates).
 */
export function getBaselineCatalogSnapshot() {
  const totalSubCategories = PLAYBOOK_CATEGORIES.length;
  const allGuides = PLAYBOOK_CATEGORIES.flatMap((c) => c.guides);
  const totalGuides = allGuides.length;
  const guidesWithSamples = allGuides.filter((g) => g.samples.length > 0).length;
  const guidesWithoutSamples = allGuides.filter((g) => g.samples.length === 0).length;
  const guidesOverTenPrompts = allGuides.filter((g) => g.prompts.length > 10).map((g) => ({
    id: g.id,
    title: g.title,
    promptCount: g.prompts.length,
    sampleCount: g.samples.length,
  }));

  return {
    totalSubCategories,
    totalGuides,
    guidesWithSamples,
    guidesWithoutSamples,
    guidesOverTenPrompts,
  };
}

/**
 * Phase 1 Identified Risks & Dependencies for Phase 2+ Redesign
 */
export const V2_PHASE_RISKS: V2PhaseRiskItem[] = [
  {
    id: 'R-01',
    severity: 'Tinggi',
    area: 'Arsitektur App.tsx & Routing (1.994 baris)',
    risk: 'App.tsx saat ini menggabungkan state navigasi, 3-column shell, workspace tab, dan metadata dalam satu file besar sehingga migrasi langsung rawan regresi Back/Forward dan progress tracking.',
    mitigation: 'Pecah shell layout dari state router secara bertahap di Phase 2 (pertahankan hashRouter.ts, localStorage keys polaai-completed-steps & polaai-theme).',
    dependency: 'Persetujuan Owner atas layout shell & 4 menu utama Phase 1.',
  },
  {
    id: 'R-02',
    severity: 'Tinggi',
    area: 'Panduan >10 Prompt (3 panduan: 19, 13, 11 prompt)',
    risk: 'Menampilkan seluruh daftar prompt sekaligus di halaman terpusat akan membuat pengguna awam kewalahan dan halaman terlalu panjang.',
    mitigation: 'Terapkan pola "1 Master Prompt aktif + Pemilih Instruksi Cepat (pencarian & ringkasan)" seperti pada preview Phase 1, dengan dukungan deep-link ?prompt= tetap utuh.',
    dependency: 'Audit ulang urutan kickoff vs supplementary prompt pada 3 panduan besar.',
  },
  {
    id: 'R-03',
    severity: 'Sedang',
    area: 'Pemisahan Pustaka Praktis (4 Kategori di Belajar AI)',
    risk: 'Data pustakaPraktis.ts saat ini menggabungkan tutorial, repo, skills, dan cheat-sheet dalam satu tab strip tanpa pemisahan tingkat pemula vs lanjutan.',
    mitigation: 'Tambahkan lapisan pengelompokan UI (Pengetahuan Umum, Tutorial Khusus, Referensi Alat, Komponen AI) tanpa memutus hash #/pustaka/{section} dan #/pustaka/tutorial/{id}.',
    dependency: 'Pemetaan ulang konten existing tanpa mengubah struktur data inti.',
  },
  {
    id: 'R-04',
    severity: 'Sedang',
    area: 'Transisi Font (Nunito → Plus Jakarta Sans) & Token Warna',
    risk: 'Mengubah font global dan token warna serentak bisa memengaruhi kepadatan teks di komponen utilitas existing (TTS & Case Converter) atau form kompleks.',
    mitigation: 'Saat ini token v2 terisolasi di .polaai-v2. Migrasi global dilakukan per halaman setelah review, sambil menjaga TTS Development Freeze.',
    dependency: 'Validasi visual Light/Dark mode pada desktop 1440px dan mobile 390px.',
  },
  {
    id: 'R-05',
    severity: 'Rendah',
    area: 'TTS Development Freeze & Utilitas di Menu Alat Bantu',
    risk: 'Memindahkan akses TTS dan Case Converter dari TopBar/Sidebar ke menu Alat Bantu perlu tetap menjaga halaman TtsUtility berjalan tanpa modifikasi engine atau UI internal TTS.',
    mitigation: 'Bungkus halaman utilitas dengan shell header v2 di Phase 3 tanpa menyentuh file engine, audio export, maupun kontrol internal TTS.',
    dependency: 'Aturan TTS Development Freeze tetap berlaku penuh.',
  },
];

/**
 * Isolated route detector for Phase 1 Owner Review.
 * Matches ONLY #/v2-preview* or ?preview=v2 so baseline v1.5.8 routes are never affected.
 */
export function parseV2PreviewMode(
  rawHash: string,
  rawSearch: string = ''
): { active: boolean; section: V2PreviewSection } {
  const cleanedHash = rawHash.replace(/^#/, '').trim();
  const [pathPart] = cleanedHash.split('?');
  const normalizedPath = pathPart.replace(/^\/+|\/+$/g, '').toLowerCase();

  if (normalizedPath === 'v2-preview' || normalizedPath.startsWith('v2-preview/')) {
    const sub = normalizedPath.split('/')[1];
    if (sub === 'panduan') return { active: true, section: 'panduan' };
    if (sub === 'arsitektur') return { active: true, section: 'arsitektur' };
    return { active: true, section: 'beranda' };
  }

  const params = new URLSearchParams(rawSearch.replace(/^\?/, ''));
  if (params.get('preview')?.toLowerCase() === 'v2') {
    const sec = params.get('section')?.toLowerCase();
    if (sec === 'panduan') return { active: true, section: 'panduan' };
    if (sec === 'arsitektur') return { active: true, section: 'arsitektur' };
    return { active: true, section: 'beranda' };
  }

  return { active: false, section: 'beranda' };
}
