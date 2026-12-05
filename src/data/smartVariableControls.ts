import type {
  AppLanguage,
  CategoryId,
  PromptVariableControlType,
  PromptVariableDefinition,
  PromptVariableOption,
} from '../types/playbook';

export interface CuratedVariableControlSpec {
  controlType: PromptVariableControlType;
  options?: PromptVariableOption[];
  minSelections?: number;
  maxSelections?: number;
  allowCustomOption?: boolean;
  customOptionPlaceholder?: Record<AppLanguage, string>;
  helperText?: Record<AppLanguage, string>;
}

const ASPECT_RATIO_OPTIONS: PromptVariableOption[] = [
  { value: '1:1', label: { id: '1:1 (Persegi / Feed)', en: '1:1 (Square / Feed)' } },
  { value: '4:5', label: { id: '4:5 (Potret Instagram)', en: '4:5 (Instagram Portrait)' } },
  { value: '9:16', label: { id: '9:16 (Vertikal Reels/TikTok/Shorts)', en: '9:16 (Vertical Reels/TikTok/Shorts)' } },
  { value: '16:9', label: { id: '16:9 (Lanskap YouTube/Slide)', en: '16:9 (Landscape YouTube/Slide)' } },
  { value: '3:4', label: { id: '3:4 (Poster / Katalog)', en: '3:4 (Poster / Catalog)' } },
];

const PLATFORM_MULTI_OPTIONS: PromptVariableOption[] = [
  { value: 'Instagram', label: { id: 'Instagram', en: 'Instagram' } },
  { value: 'TikTok', label: { id: 'TikTok', en: 'TikTok' } },
  { value: 'YouTube', label: { id: 'YouTube', en: 'YouTube' } },
  { value: 'LinkedIn', label: { id: 'LinkedIn', en: 'LinkedIn' } },
  { value: 'Facebook', label: { id: 'Facebook', en: 'Facebook' } },
  { value: 'WhatsApp', label: { id: 'WhatsApp', en: 'WhatsApp' } },
  { value: 'Website / Landing Page', label: { id: 'Website / Landing Page', en: 'Website / Landing Page' } },
  { value: 'Email Newsletter', label: { id: 'Email Newsletter', en: 'Email Newsletter' } },
];

const DURATION_OPTIONS: PromptVariableOption[] = [
  { value: '15 detik', label: { id: '15 detik (Sangat singkat / Hook cepat)', en: '15 seconds (Ultra-short / Quick hook)' } },
  { value: '30 detik', label: { id: '30 detik (Reels / Iklan ringkas)', en: '30 seconds (Reels / Short ad)' } },
  { value: '60 detik', label: { id: '60 detik (Storytelling / Edukasi)', en: '60 seconds (Storytelling / Explainer)' } },
  { value: '90 detik', label: { id: '90 detik (Demo fitur / Penjelasan utuh)', en: '90 seconds (Feature demo / Full walkthrough)' } },
  { value: '2–3 menit', label: { id: '2–3 menit (Video presentasi / Profil)', en: '2–3 minutes (Presentation / Brand film)' } },
];

const LIGHTING_OPTIONS: PromptVariableOption[] = [
  { value: 'Golden Hour (hangat matahari sore)', label: { id: 'Golden Hour (Hangat matahari sore)', en: 'Golden Hour (Warm sunset glow)' } },
  { value: 'Studio Softbox (bersih & merata)', label: { id: 'Studio Softbox (Bersih & merata)', en: 'Studio Softbox (Clean & even)' } },
  { value: 'Natural Window Light (cahaya jendela lembut)', label: { id: 'Cahaya Jendela Alami (Lembut)', en: 'Natural Window Light (Soft daylight)' } },
  { value: 'Dramatic Low-Key (kontras sinematik)', label: { id: 'Dramatic Low-Key (Kontras sinematik)', en: 'Dramatic Low-Key (Cinematic contrast)' } },
  { value: 'Bright & Airy Daylight (cerah segar)', label: { id: 'Bright & Airy (Cerah segar)', en: 'Bright & Airy Daylight (Fresh & bright)' } },
  { value: 'Neon / Rim Light Modern', label: { id: 'Neon / Rim Light Modern', en: 'Modern Neon / Rim Light' } },
];

const MOOD_OPTIONS: PromptVariableOption[] = [
  { value: 'Clean & Minimalis', label: { id: 'Clean & Minimalis', en: 'Clean & Minimalist' } },
  { value: 'Hangat & Natural', label: { id: 'Hangat & Natural', en: 'Warm & Natural' } },
  { value: 'Elegan & Premium', label: { id: 'Elegan & Premium', en: 'Elegant & Premium' } },
  { value: 'Sinematik & Dramatis', label: { id: 'Sinematik & Dramatis', en: 'Cinematic & Dramatic' } },
  { value: 'Energik & Modern', label: { id: 'Energik & Modern', en: 'Energetic & Modern' } },
  { value: 'Playful & Cerah', label: { id: 'Playful & Cerah', en: 'Playful & Bright' } },
];

const VISUAL_STYLE_OPTIONS: PromptVariableOption[] = [
  { value: 'Fotorealistis Editorial', label: { id: 'Fotorealistis Editorial', en: 'Editorial Photorealistic' } },
  { value: 'Minimalis Modern', label: { id: 'Minimalis Modern', en: 'Modern Minimalist' } },
  { value: '3D Render Clean', label: { id: '3D Render Bersih', en: 'Clean 3D Render' } },
  { value: 'Ilustrasi Vektor Flat', label: { id: 'Ilustrasi Vektor Flat', en: 'Flat Vector Illustration' } },
  { value: 'Sinematik Film', label: { id: 'Sinematik Film', en: 'Cinematic Film' } },
  { value: 'Infografis Korporat', label: { id: 'Infografis Korporat', en: 'Corporate Infographic' } },
];

const MOTION_ANIMATION_STYLE_OPTIONS: PromptVariableOption[] = [
  {
    value: 'Animasi karakter 2D dengan infografis sederhana',
    label: {
      id: 'Animasi karakter 2D dengan infografis sederhana',
      en: '2D character animation with simple infographics',
    },
  },
  {
    value: 'Infografis data & teks kinetik bersih',
    label: {
      id: 'Infografis data & teks kinetik bersih',
      en: 'Clean data infographic & kinetic typography',
    },
  },
  {
    value: 'Video penjelasan ilustratif (Explainer 2D)',
    label: {
      id: 'Video penjelasan ilustratif (Explainer 2D)',
      en: 'Illustrative explainer animation (2D)',
    },
  },
  {
    value: 'Motion graphic 3D modern bersih',
    label: {
      id: 'Motion graphic 3D modern bersih',
      en: 'Clean modern 3D motion graphics',
    },
  },
  {
    value: 'Motion graphic promosi produk & teks kinetik',
    label: {
      id: 'Motion graphic promosi produk & teks kinetik',
      en: 'Product promo motion graphics & kinetic text',
    },
  },
  {
    value: 'Ilustrasi 3D sinematik lembut',
    label: {
      id: 'Ilustrasi 3D sinematik lembut',
      en: 'Soft cinematic 3D illustration',
    },
  },
];

const BACKGROUND_OPTIONS: PromptVariableOption[] = [
  { value: 'Studio Polos Minimalis', label: { id: 'Studio Polos Minimalis', en: 'Minimalist Solid Studio' } },
  { value: 'Meja Kayu Natural', label: { id: 'Meja Kayu Natural', en: 'Natural Wooden Table' } },
  { value: 'Marmer / Batu Premium', label: { id: 'Marmer / Batu Premium', en: 'Premium Marble / Stone' } },
  { value: 'Outdoor Alami', label: { id: 'Outdoor Alami', en: 'Natural Outdoor Setting' } },
  { value: 'Gradient Modern Lembut', label: { id: 'Gradient Modern Lembut', en: 'Soft Modern Gradient' } },
  { value: 'Ruangan Lifestyle Nyata', label: { id: 'Ruangan Lifestyle Nyata', en: 'Real Lifestyle Interior' } },
];

const CAMERA_ANGLE_OPTIONS: PromptVariableOption[] = [
  { value: 'Eye-Level (Sejajar mata)', label: { id: 'Eye-Level (Sejajar mata)', en: 'Eye-Level' } },
  { value: 'Low-Angle (Dari bawah / Megah)', label: { id: 'Low-Angle (Dari bawah / Megah)', en: 'Low-Angle (Heroic)' } },
  { value: 'High-Angle (Dari atas)', label: { id: 'High-Angle (Dari atas)', en: 'High-Angle' } },
  { value: 'Top-Down / Flat Lay (90 derajat)', label: { id: 'Top-Down / Flat Lay (90°)', en: 'Top-Down / Flat Lay (90°)' } },
  { value: 'Close-Up Macro (Detail tekstur)', label: { id: 'Close-Up Macro (Detail tekstur)', en: 'Close-Up Macro (Texture detail)' } },
  { value: 'Wide Shot 24mm (Ruang luas)', label: { id: 'Wide Shot 24mm (Ruang luas)', en: '24mm Wide Shot (Expansive)' } },
];

const CAMPAIGN_GOAL_OPTIONS: PromptVariableOption[] = [
  { value: 'Brand Awareness', label: { id: 'Brand Awareness (Kenalkan merek)', en: 'Brand Awareness' } },
  { value: 'Edukasi Audiens', label: { id: 'Edukasi Audiens', en: 'Audience Education' } },
  { value: 'Lead Generation', label: { id: 'Lead Generation (Kumpulkan calon pembeli)', en: 'Lead Generation' } },
  { value: 'Konversi Penjualan', label: { id: 'Konversi Penjualan', en: 'Sales Conversion' } },
  { value: 'Peluncuran Produk Baru', label: { id: 'Peluncuran Produk Baru', en: 'New Product Launch' } },
  { value: 'Retensi & Loyalitas', label: { id: 'Retensi & Loyalitas Pelanggan', en: 'Customer Retention & Loyalty' } },
];

const TONE_OPTIONS: PromptVariableOption[] = [
  { value: 'Profesional & Jelas', label: { id: 'Profesional & Jelas', en: 'Professional & Clear' } },
  { value: 'Ramah & Percakapan', label: { id: 'Ramah & Percakapan', en: 'Friendly & Conversational' } },
  { value: 'Persuasif & Tegas', label: { id: 'Persuasif & Tegas', en: 'Persuasive & Confident' } },
  { value: 'Edukatif & Terstruktur', label: { id: 'Edukatif & Terstruktur', en: 'Educational & Structured' } },
  { value: 'Santai & Ringkas', label: { id: 'Santai & Ringkas', en: 'Casual & Concise' } },
  { value: 'Storytelling Emosional', label: { id: 'Storytelling Emosional', en: 'Emotional Storytelling' } },
];

const LANGUAGE_OPTIONS: PromptVariableOption[] = [
  { value: 'Bahasa Indonesia', label: { id: 'Bahasa Indonesia', en: 'Indonesian (Bahasa Indonesia)' } },
  { value: 'English', label: { id: 'English (Bahasa Inggris)', en: 'English' } },
  { value: 'Bilingual (Indonesia & English)', label: { id: 'Bilingual (Indonesia & English)', en: 'Bilingual (Indonesian & English)' } },
];

const OUTPUT_FORMAT_OPTIONS: PromptVariableOption[] = [
  { value: 'Tabel Terstruktur', label: { id: 'Tabel Terstruktur', en: 'Structured Table' } },
  { value: 'Poin Ringkas (Bullet Points)', label: { id: 'Poin Ringkas (Bullet Points)', en: 'Concise Bullet Points' } },
  { value: 'Langkah Bertahap (Step-by-Step)', label: { id: 'Langkah Bertahap (Step-by-Step)', en: 'Step-by-Step Guide' } },
  { value: 'Naskah Siap Pakai', label: { id: 'Naskah Siap Pakai', en: 'Ready-to-Use Copy' } },
  { value: 'Markdown Terstruktur', label: { id: 'Markdown Terstruktur', en: 'Structured Markdown' } },
];

const CURRENCY_OPTIONS: PromptVariableOption[] = [
  { value: 'IDR (Rp)', label: { id: 'IDR (Rp)', en: 'IDR (Rp)' } },
  { value: 'USD ($)', label: { id: 'USD ($)', en: 'USD ($)' } },
  { value: 'SGD (S$)', label: { id: 'SGD (S$)', en: 'SGD (S$)' } },
  { value: 'EUR (€)', label: { id: 'EUR (€)', en: 'EUR (€)' } },
];

const SPREADSHEET_APP_OPTIONS: PromptVariableOption[] = [
  { value: 'Microsoft Excel', label: { id: 'Microsoft Excel', en: 'Microsoft Excel' } },
  { value: 'Google Sheets', label: { id: 'Google Sheets', en: 'Google Sheets' } },
  { value: 'Excel & Google Sheets', label: { id: 'Keduanya (Excel & Google Sheets)', en: 'Both (Excel & Google Sheets)' } },
];

const ACCOUNTING_BASIS_OPTIONS: PromptVariableOption[] = [
  { value: 'Accrual Basis', label: { id: 'Accrual Basis (Standar usaha)', en: 'Accrual Basis' } },
  { value: 'Cash Basis', label: { id: 'Cash Basis (Kas masuk/keluar)', en: 'Cash Basis' } },
  { value: 'SAK EMKM', label: { id: 'SAK EMKM (UMKM Indonesia)', en: 'SAK EMKM (Indonesian SME Standard)' } },
];

const SLIDE_COUNT_OPTIONS: PromptVariableOption[] = [
  { value: '5 slide', label: { id: '5 Slide (Ringkas)', en: '5 Slides (Concise)' } },
  { value: '7 slide', label: { id: '7 Slide (Standar Carousel / Pitch)', en: '7 Slides (Standard Carousel / Pitch)' } },
  { value: '10 slide', label: { id: '10 Slide (Presentasi Utama)', en: '10 Slides (Main Presentation)' } },
  { value: '12–15 slide', label: { id: '12–15 Slide (Materi Lengkap)', en: '12–15 Slides (Comprehensive)' } },
];

const PERIOD_OPTIONS: PromptVariableOption[] = [
  { value: 'Harian', label: { id: 'Harian', en: 'Daily' } },
  { value: 'Mingguan', label: { id: 'Mingguan', en: 'Weekly' } },
  { value: 'Bulanan', label: { id: 'Bulanan', en: 'Monthly' } },
  { value: 'Kuartalan (Q1–Q4)', label: { id: 'Kuartalan (Q1–Q4)', en: 'Quarterly (Q1–Q4)' } },
  { value: 'Tahunan', label: { id: 'Tahunan', en: 'Annual' } },
];

const EDUCATION_LEVEL_OPTIONS: PromptVariableOption[] = [
  { value: 'SD / MI', label: { id: 'SD / MI', en: 'Elementary School (SD)' } },
  { value: 'SMP / MTs', label: { id: 'SMP / MTs', en: 'Middle School (SMP)' } },
  { value: 'SMA / SMK / MA', label: { id: 'SMA / SMK / MA', en: 'High School (SMA/SMK)' } },
  { value: 'Mahasiswa / Perguruan Tinggi', label: { id: 'Mahasiswa / Perguruan Tinggi', en: 'University / College' } },
  { value: 'Umum / Pelatihan Kerja', label: { id: 'Umum / Pelatihan Kerja', en: 'Adult / Professional Training' } },
];

const DIFFICULTY_LEVEL_OPTIONS: PromptVariableOption[] = [
  { value: 'Pemula / Dasar', label: { id: 'Pemula / Dasar', en: 'Beginner / Basic' } },
  { value: 'Menengah', label: { id: 'Menengah', en: 'Intermediate' } },
  { value: 'Lanjutan / HOTS', label: { id: 'Lanjutan / HOTS', en: 'Advanced / HOTS' } },
];

const QUESTION_TYPE_OPTIONS: PromptVariableOption[] = [
  { value: 'Pilihan Ganda', label: { id: 'Pilihan Ganda', en: 'Multiple Choice' } },
  { value: 'Isian Singkat', label: { id: 'Isian Singkat', en: 'Short Answer' } },
  { value: 'Uraian / Esai', label: { id: 'Uraian / Esai', en: 'Essay' } },
  { value: 'Studi Kasus', label: { id: 'Studi Kasus', en: 'Case Study' } },
  { value: 'Benar / Salah', label: { id: 'Benar / Salah', en: 'True / False' } },
];

const TECH_STACK_OPTIONS: PromptVariableOption[] = [
  { value: 'HTML + CSS + Vanilla JavaScript', label: { id: 'HTML + CSS + Vanilla JS (Tanpa build)', en: 'HTML + CSS + Vanilla JS (Zero build)' } },
  { value: 'React + TypeScript + Tailwind CSS', label: { id: 'React + TypeScript + Tailwind CSS', en: 'React + TypeScript + Tailwind CSS' } },
  { value: 'Next.js + TypeScript + Tailwind CSS', label: { id: 'Next.js + TypeScript + Tailwind CSS', en: 'Next.js + TypeScript + Tailwind CSS' } },
  { value: 'Vue + Tailwind CSS', label: { id: 'Vue + Tailwind CSS', en: 'Vue + Tailwind CSS' } },
  { value: 'Flutter (Mobile)', label: { id: 'Flutter (Mobile Android/iOS)', en: 'Flutter (Mobile Android/iOS)' } },
];

const TARGET_DEVICE_OPTIONS: PromptVariableOption[] = [
  { value: 'Responsif (HP & Desktop)', label: { id: 'Responsif (HP & Desktop)', en: 'Responsive (Mobile & Desktop)' } },
  { value: 'Mobile-First (Utama di HP)', label: { id: 'Mobile-First (Utama di HP)', en: 'Mobile-First' } },
  { value: 'Desktop Workspace', label: { id: 'Desktop Workspace', en: 'Desktop Workspace' } },
];

const MUSIC_GENRE_OPTIONS: PromptVariableOption[] = [
  { value: 'Pop', label: { id: 'Pop', en: 'Pop' } },
  { value: 'Akustik', label: { id: 'Akustik', en: 'Acoustic' } },
  { value: 'Jazz', label: { id: 'Jazz', en: 'Jazz' } },
  { value: 'Electronic', label: { id: 'Electronic', en: 'Electronic' } },
  { value: 'Cinematic', label: { id: 'Cinematic', en: 'Cinematic' } },
  { value: 'Lo-Fi', label: { id: 'Lo-Fi', en: 'Lo-Fi' } },
  { value: 'Rock', label: { id: 'Rock', en: 'Rock' } },
];

const MUSIC_INSTRUMENT_OPTIONS: PromptVariableOption[] = [
  { value: 'Piano', label: { id: 'Piano', en: 'Piano' } },
  { value: 'Gitar', label: { id: 'Gitar', en: 'Guitar' } },
  { value: 'Drum / Percussion', label: { id: 'Drum / Percussion', en: 'Drums / Percussion' } },
  { value: 'Bass', label: { id: 'Bass', en: 'Bass' } },
  { value: 'Synth', label: { id: 'Synth', en: 'Synth' } },
  { value: 'Strings', label: { id: 'Strings', en: 'Strings' } },
];

const MUSIC_MOOD_OPTIONS: PromptVariableOption[] = [
  { value: 'Ceria', label: { id: 'Ceria', en: 'Cheerful' } },
  { value: 'Hangat', label: { id: 'Hangat', en: 'Warm' } },
  { value: 'Santai', label: { id: 'Santai', en: 'Relaxed' } },
  { value: 'Semangat', label: { id: 'Semangat', en: 'Energetic' } },
  { value: 'Dramatis', label: { id: 'Dramatis', en: 'Dramatic' } },
  { value: 'Elegan', label: { id: 'Elegan', en: 'Elegant' } },
  { value: 'Emosional', label: { id: 'Emosional', en: 'Emotional' } },
];

const UIUX_WORK_TYPE_OPTIONS: PromptVariableOption[] = [
  { value: 'Buat Desain Baru', label: { id: 'Buat Desain Baru', en: 'Create New Design' } },
  { value: 'Upgrade Desain Existing', label: { id: 'Upgrade Desain Existing', en: 'Upgrade Existing Design' } },
  { value: 'Audit UI/UX', label: { id: 'Audit UI/UX', en: 'UI/UX Audit' } },
];

const UIUX_PRODUCT_TYPE_OPTIONS: PromptVariableOption[] = [
  { value: 'Website', label: { id: 'Website', en: 'Website' } },
  { value: 'Mobile App', label: { id: 'Mobile App', en: 'Mobile App' } },
  { value: 'SaaS', label: { id: 'SaaS', en: 'SaaS' } },
  { value: 'Dashboard', label: { id: 'Dashboard', en: 'Dashboard' } },
  { value: 'E-Commerce', label: { id: 'E-Commerce', en: 'E-Commerce' } },
  { value: 'Landing Page', label: { id: 'Landing Page', en: 'Landing Page' } },
];

const SOFTWARE_PLATFORM_OPTIONS: PromptVariableOption[] = [
  { value: 'Web Responsif (HP & Desktop)', label: { id: 'Web Responsif (HP & Desktop)', en: 'Responsive Web (Mobile & Desktop)' } },
  { value: 'Web Desktop', label: { id: 'Web Desktop', en: 'Desktop Web App' } },
  { value: 'Mobile App (Android / iOS)', label: { id: 'Mobile App (Android / iOS)', en: 'Mobile App (Android / iOS)' } },
  { value: 'PWA (Installable Web)', label: { id: 'PWA (Installable Web)', en: 'PWA (Installable Web)' } },
  { value: 'Internal Admin / Dashboard', label: { id: 'Internal Admin / Dashboard', en: 'Internal Admin / Dashboard' } },
];

const TEACHING_DURATION_OPTIONS: PromptVariableOption[] = [
  { value: '1 x 45 menit (1 JP)', label: { id: '1 x 45 menit (1 JP)', en: '1 x 45 minutes (1 period)' } },
  { value: '2 x 45 menit (1 Pertemuan)', label: { id: '2 x 45 menit (1 Pertemuan)', en: '2 x 45 minutes (1 session)' } },
  { value: '60–90 menit (Praktikum / Diskusi)', label: { id: '60–90 menit (Praktikum / Diskusi)', en: '60–90 minutes (Lab / Workshop)' } },
  { value: '1 Minggu (Proyek Mini)', label: { id: '1 Minggu (Proyek Mini)', en: '1 Week (Mini Project)' } },
];

const PROJECT_HORIZON_OPTIONS: PromptVariableOption[] = [
  { value: '30 Hari (Sprint Cepat)', label: { id: '30 Hari (Sprint Cepat)', en: '30 Days (Quick Sprint)' } },
  { value: '90 Hari (1 Kuartal)', label: { id: '90 Hari (1 Kuartal)', en: '90 Days (1 Quarter)' } },
  { value: '6 Bulan', label: { id: '6 Bulan', en: '6 Months' } },
  { value: '12 Bulan (Tahunan)', label: { id: '12 Bulan (Tahunan)', en: '12 Months (Annual)' } },
];

const UIUX_APP_CATEGORIES = new Set<CategoryId>([
  'uiux-design-upgrade',
  'vibe-coding-fullstack',
  'static-web-mobile',
  'deployment-hosting',
]);

const MARKETING_GOAL_CATEGORIES = new Set<CategoryId>([
  'poster-selling',
  'poster-carousel',
  'bank-content',
  'copywriting-komunikasi',
  'video-affiliate',
  'video-motion-graphic',
  'thumbnail-youtube',
]);

const VIDEO_AUDIO_DURATION_CATEGORIES = new Set<CategoryId>([
  'video-motion-graphic',
  'video-cinematic',
  'video-affiliate',
  'jingle-musik',
  'presentasi-pitching',
  'presentasi-produk',
]);

/**
 * Curated structured input controls (CR-03) keyed by normalized lowercase variable name.
 * Only variables with genuine, bounded option sets receive radio/checkbox/select controls.
 * Free-text entities (brand names, topics, prices, audiences, uploads) remain text/textarea.
 */
export const CURATED_VARIABLE_CONTROLS: Record<string, CuratedVariableControlSpec> = {
  // Visual, Photo & Video
  rasio: {
    controlType: 'radio',
    options: ASPECT_RATIO_OPTIONS,
    helperText: {
      id: 'Pilih rasio ukuran gambar atau video sesuai platform publikasi.',
      en: 'Pick the aspect ratio matching your target publishing platform.',
    },
  },
  'rasio aspek': {
    controlType: 'radio',
    options: ASPECT_RATIO_OPTIONS,
    helperText: {
      id: 'Pilih rasio ukuran gambar atau video sesuai platform publikasi.',
      en: 'Pick the aspect ratio matching your target publishing platform.',
    },
  },
  durasi: {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis durasi khusus, mis. 45 detik atau 2 x 45 menit',
      en: 'Enter custom duration, e.g. 45 seconds or 2 x 45 minutes',
    },
    options: DURATION_OPTIONS,
    helperText: {
      id: 'Pilih perkiraan durasi agar tempo naskah dan adegan proporsional.',
      en: 'Choose target duration so pacing and scenes stay balanced.',
    },
  },
  'durasi video': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis durasi video lain, mis. 20 detik atau 45 detik',
      en: 'Enter custom video duration, e.g. 20s or 45s',
    },
    options: DURATION_OPTIONS,
  },
  'durasi jingle': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Contoh: 20 detik atau 45 detik',
      en: 'Example: 20 seconds or 45 seconds',
    },
    options: [
      { value: '10 detik (Sonic logo / Bumper)', label: { id: '10 detik (Sonic logo / Bumper)', en: '10 seconds (Sonic logo / Bumper)' } },
      { value: '15 detik (Iklan singkat)', label: { id: '15 detik (Iklan singkat)', en: '15 seconds (Short ad)' } },
      { value: '30 detik (Jingle standar)', label: { id: '30 detik (Jingle standar)', en: '30 seconds (Standard jingle)' } },
      { value: '60 detik (Full theme song)', label: { id: '60 detik (Full theme song)', en: '60 seconds (Full theme song)' } },
    ],
  },
  'genre musik': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis genre lain, mis. Dangdut Modern, Indie Folk, Funk',
      en: 'Enter another genre, e.g. Indie Folk, Funk, Bossanova',
    },
    options: MUSIC_GENRE_OPTIONS,
    helperText: {
      id: 'Pilih genre utama atau pilih Lainnya untuk menulis genre kustom.',
      en: 'Pick a primary genre or choose Other to enter a custom genre.',
    },
  },
  instrumen: {
    controlType: 'checkbox',
    options: MUSIC_INSTRUMENT_OPTIONS,
    minSelections: 1,
    maxSelections: 5,
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tambahkan instrumen lain, mis. Angklung, Saxophone, Ukulele',
      en: 'Add custom instrument, e.g. Saxophone, Ukulele, Violin',
    },
    helperText: {
      id: 'Pilih satu atau beberapa instrumen utama (bisa tambah instrumen kustom di Lainnya).',
      en: 'Select one or more lead instruments (or add a custom instrument via Other).',
    },
  },
  'mood musik': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis mood musik lain, mis. Nostalgia hangat & penuh harap',
      en: 'Enter another music mood, e.g. Warm nostalgic & uplifting',
    },
    options: MUSIC_MOOD_OPTIONS,
    helperText: {
      id: 'Pilih nuansa emosi musik yang paling cocok dengan karakter brand.',
      en: 'Pick the emotional vibe that best fits your brand character.',
    },
  },
  'suasana cahaya': {
    controlType: 'select',
    allowCustomOption: true,
    options: LIGHTING_OPTIONS,
  },
  pencahayaan: {
    controlType: 'select',
    allowCustomOption: true,
    options: LIGHTING_OPTIONS,
  },
  mood: {
    controlType: 'select',
    allowCustomOption: true,
    options: MOOD_OPTIONS,
  },
  'mood visual': {
    controlType: 'select',
    allowCustomOption: true,
    options: MOOD_OPTIONS,
  },
  nuansa: {
    controlType: 'select',
    allowCustomOption: true,
    options: MOOD_OPTIONS,
  },
  'gaya visual': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis gaya visual spesifik, mis. Motion graphic 2D kinetik + infografis',
      en: 'Enter custom visual style, e.g. 2D kinetic motion graphics + infographic',
    },
    options: VISUAL_STYLE_OPTIONS,
  },
  'gaya desain': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis gaya desain spesifik, mis. Editorial minimalis aksen Ungu Royal',
      en: 'Enter custom design style, e.g. Minimalist editorial with Royal Violet accents',
    },
    options: VISUAL_STYLE_OPTIONS,
  },
  'gaya animasi': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis gaya animasi lain, mis. Animasi papan tulis, kolase kertas, atau 3D clay',
      en: 'Enter another animation style, e.g. whiteboard animation, paper cut-out, or 3D clay',
    },
    helperText: {
      id: 'Pilih gaya animasi yang sesuai dengan cerita atau tujuan videomu (bisa tulis sendiri lewat Lainnya).',
      en: 'Choose the animation style that matches your story or video goal (or enter your own via Other).',
    },
    options: MOTION_ANIMATION_STYLE_OPTIONS,
  },
  'latar belakang': {
    controlType: 'select',
    allowCustomOption: true,
    options: BACKGROUND_OPTIONS,
  },
  'sudut kamera': {
    controlType: 'select',
    allowCustomOption: true,
    options: CAMERA_ANGLE_OPTIONS,
  },

  // Marketing & Content
  platform: {
    controlType: 'checkbox',
    options: PLATFORM_MULTI_OPTIONS,
    minSelections: 1,
    maxSelections: 4,
    helperText: {
      id: 'Pilih 1 hingga 4 platform target. Hasil pilihan akan digabung rapi secara berurutan.',
      en: 'Select 1 to 4 target platforms. Selected choices are joined cleanly in consistent order.',
    },
  },
  'platform target': {
    controlType: 'checkbox',
    options: PLATFORM_MULTI_OPTIONS,
    minSelections: 1,
    maxSelections: 4,
    helperText: {
      id: 'Pilih 1 hingga 4 platform target.',
      en: 'Select 1 to 4 target platforms.',
    },
  },
  channel: {
    controlType: 'checkbox',
    options: PLATFORM_MULTI_OPTIONS,
    minSelections: 1,
    maxSelections: 4,
    helperText: {
      id: 'Pilih 1 hingga 4 kanal distribusi utama.',
      en: 'Select 1 to 4 primary distribution channels.',
    },
  },
  tujuan: {
    controlType: 'select',
    allowCustomOption: true,
    options: CAMPAIGN_GOAL_OPTIONS,
  },
  'tujuan kampanye': {
    controlType: 'select',
    allowCustomOption: true,
    options: CAMPAIGN_GOAL_OPTIONS,
  },
  'tujuan utama': {
    controlType: 'select',
    allowCustomOption: true,
    options: CAMPAIGN_GOAL_OPTIONS,
  },
  tone: {
    controlType: 'select',
    allowCustomOption: true,
    options: TONE_OPTIONS,
  },
  'gaya bahasa': {
    controlType: 'select',
    allowCustomOption: true,
    options: TONE_OPTIONS,
  },
  'nada komunikasi': {
    controlType: 'select',
    allowCustomOption: true,
    options: TONE_OPTIONS,
  },
  'gaya narasi': {
    controlType: 'select',
    allowCustomOption: true,
    options: TONE_OPTIONS,
  },
  bahasa: {
    controlType: 'radio',
    options: LANGUAGE_OPTIONS,
  },
  'bahasa output': {
    controlType: 'radio',
    options: LANGUAGE_OPTIONS,
  },
  'format output': {
    controlType: 'select',
    options: OUTPUT_FORMAT_OPTIONS,
  },

  // Web & Apps
  stack: {
    controlType: 'select',
    options: TECH_STACK_OPTIONS,
  },
  'tech stack': {
    controlType: 'select',
    options: TECH_STACK_OPTIONS,
  },
  'target perangkat': {
    controlType: 'radio',
    options: TARGET_DEVICE_OPTIONS,
  },
  'jenis pekerjaan': {
    controlType: 'radio',
    options: UIUX_WORK_TYPE_OPTIONS,
    helperText: {
      id: 'Pilih apakah kamu membuat desain baru, meningkatkan desain lama, atau melakukan audit UI/UX.',
      en: 'Choose whether you are creating a new design, upgrading an existing UI, or running a UI/UX audit.',
    },
  },
  'jenis produk': {
    controlType: 'select',
    allowCustomOption: true,
    customOptionPlaceholder: {
      id: 'Tulis jenis produk lain, mis. Portal Sekolah, POS Kasir, Web App Internal',
      en: 'Enter another product type, e.g. School Portal, POS App, Internal Tool',
    },
    options: UIUX_PRODUCT_TYPE_OPTIONS,
  },

  // Work, Presentation, Finance & Education
  'mata uang': {
    controlType: 'radio',
    options: CURRENCY_OPTIONS,
  },
  'excel atau google sheets': {
    controlType: 'radio',
    options: SPREADSHEET_APP_OPTIONS,
  },
  'basis akuntansi': {
    controlType: 'radio',
    options: ACCOUNTING_BASIS_OPTIONS,
  },
  'jumlah slide': {
    controlType: 'select',
    allowCustomOption: true,
    options: SLIDE_COUNT_OPTIONS,
  },
  periode: {
    controlType: 'select',
    allowCustomOption: true,
    options: PERIOD_OPTIONS,
  },
  'periode laporan': {
    controlType: 'select',
    allowCustomOption: true,
    options: PERIOD_OPTIONS,
  },
  kelas: {
    controlType: 'select',
    allowCustomOption: true,
    options: EDUCATION_LEVEL_OPTIONS,
  },
  jenjang: {
    controlType: 'select',
    allowCustomOption: true,
    options: EDUCATION_LEVEL_OPTIONS,
  },
  'tingkat pendidikan': {
    controlType: 'select',
    allowCustomOption: true,
    options: EDUCATION_LEVEL_OPTIONS,
  },
  'tingkat kesulitan': {
    controlType: 'radio',
    options: DIFFICULTY_LEVEL_OPTIONS,
  },
  'jenis soal': {
    controlType: 'checkbox',
    options: QUESTION_TYPE_OPTIONS,
    minSelections: 1,
    maxSelections: 4,
    helperText: {
      id: 'Pilih 1 hingga 4 jenis soal yang ingin disertakan.',
      en: 'Select 1 to 4 question formats to include.',
    },
  },

  // Multiline textareas for genuinely long-form context fields
  'teks asli': { controlType: 'textarea' },
  'tempel ringkasan notebooklm': { controlType: 'textarea' },
  'fitur & ruang lingkup': { controlType: 'textarea' },
  'masalah utama': { controlType: 'textarea' },
  'masalah pengguna': { controlType: 'textarea' },
  'masalah ui lama': { controlType: 'textarea' },
  'permasalahan existing': { controlType: 'textarea' },
  'keluhan checkout': { controlType: 'textarea' },
  'referensi ui': { controlType: 'textarea' },
  'hasil yang diinginkan': { controlType: 'textarea' },
  'deskripsi subjek': { controlType: 'textarea' },
  'deskripsi produk': { controlType: 'textarea' },
  aktivitas: { controlType: 'textarea' },
  'konteks bisnis': { controlType: 'textarea' },
  'data mentah': { controlType: 'textarea' },
  'ringkasan materi': { controlType: 'textarea' },
  'ide & isi cerita': { controlType: 'textarea' },
  'detail karakter / narasi / audio (opsional)': { controlType: 'textarea' },
  'catatan tambahan': { controlType: 'textarea' },
  'daftar materi': { controlType: 'textarea' },
  naskah: { controlType: 'textarea' },
  skrip: { controlType: 'textarea' },
};

const LONG_TEXT_NAME_REGEX =
  /(permasalahan|masalah|deskripsi|konteks|fitur|referensi|daftar|catatan|ringkasan|naskah|skrip|keluhan|kebutuhan|hasil yang diinginkan|detail|alasan|tujuan utama|brief|proses bisnis|proses saat ini|alur data|alur utama|kondisi sebelum|langkah utama|ide bisnis|bisnis saat ini|keputusan bisnis|deliverable|output diinginkan|informasi yang belum pasti|batasan|constraint|aturan akses|aturan data|kode\/log|expected behavior|actual behavior|cara reproduksi|kumpulan ulasan|pertanyaan pelanggan|kebijakan|materi sumber|data transaksi|data penjualan|data historis|data budget|data realisasi|neraca saldo|asumsi|prompt awal|komponen makanan|skenario|konten utama|bagian yang bermasalah|poin inti|data kinerja|data produk|klaim yang terbukti|kriteria perbandingan|sumber daya|portofolio\/bukti|bukti manfaat|caption sumber|manfaat terverifikasi|fakta pesanan|opsi solusi|keunggulan terverifikasi|solusi utama|data traksi|bukti kredibilitas|contoh skema|keterbatasan lingkungan|error ux|entitas\/tabel|skema google sheets|struktur kolom|data tersedia|data bank|data buku kas|harga & biaya variabel|data asesmen|kompetensi wajib|target negosiasi)/i;

/**
 * Resolves curated control spec with category-aware overrides so variable names
 * that carry different meanings across Playbooks (e.g., "Jenis Produk", "Durasi",
 * "Platform Target", "Tujuan Utama") always get the right input control.
 */
function resolveContextAwareControlSpec(
  key: string,
  categoryId?: CategoryId
): CuratedVariableControlSpec | undefined {
  if (categoryId) {
    if (key === 'jenis produk' && !UIUX_APP_CATEGORIES.has(categoryId)) {
      return { controlType: 'text' };
    }

    if (
      (key === 'platform target' || key === 'platform') &&
      UIUX_APP_CATEGORIES.has(categoryId)
    ) {
      return {
        controlType: 'checkbox',
        options: SOFTWARE_PLATFORM_OPTIONS,
        minSelections: 1,
        maxSelections: 3,
        allowCustomOption: true,
        customOptionPlaceholder: {
          id: 'Tambahkan platform lain, mis. Chrome Extension atau Desktop Electron',
          en: 'Add another platform, e.g. Chrome Extension or Desktop Electron',
        },
        helperText: {
          id: 'Pilih 1 hingga 3 target platform aplikasi (bisa tambah di Lainnya).',
          en: 'Select 1 to 3 target application platforms (or add via Other).',
        },
      };
    }

    if (
      (key === 'tujuan utama' || key === 'tujuan') &&
      !MARKETING_GOAL_CATEGORIES.has(categoryId)
    ) {
      return { controlType: 'textarea' };
    }

    if (key === 'durasi') {
      if (categoryId === 'asisten-guru') {
        return {
          controlType: 'select',
          allowCustomOption: true,
          options: TEACHING_DURATION_OPTIONS,
          customOptionPlaceholder: {
            id: 'Tulis alokasi waktu lain, mis. 3 x 40 menit',
            en: 'Enter custom class duration, e.g. 3 x 40 minutes',
          },
          helperText: {
            id: 'Pilih durasi sesi belajar atau ketik alokasi waktu khusus.',
            en: 'Pick session duration or enter custom class timing.',
          },
        };
      }
      if (!VIDEO_AUDIO_DURATION_CATEGORIES.has(categoryId)) {
        return {
          controlType: 'select',
          allowCustomOption: true,
          options: PROJECT_HORIZON_OPTIONS,
          customOptionPlaceholder: {
            id: 'Tulis rentang waktu khusus, mis. 14 hari atau 2 kuartal',
            en: 'Enter custom timeframe, e.g. 14 days or 2 quarters',
          },
          helperText: {
            id: 'Pilih rentang waktu evaluasi/rencana atau tulis sendiri di Lainnya.',
            en: 'Choose planning horizon or type a custom timeframe via Other.',
          },
        };
      }
    }
  }

  return CURATED_VARIABLE_CONTROLS[key];
}

/**
 * Enriches a PromptVariableDefinition with curated smart input control metadata
 * WITHOUT altering canonical variable `name` or auto-selecting any default value.
 */
export function applyCuratedVariableControl(
  def: PromptVariableDefinition,
  lang: AppLanguage = 'id',
  categoryId?: CategoryId
): PromptVariableDefinition {
  // Respect explicit controlType already declared on the definition
  if (def.controlType) {
    return def;
  }

  const key = def.name.trim().toLowerCase();
  const curated = resolveContextAwareControlSpec(key, categoryId);
  if (!curated) {
    const isLongField = def.multiline || LONG_TEXT_NAME_REGEX.test(key);
    return {
      ...def,
      controlType: isLongField ? 'textarea' : 'text',
      multiline: isLongField ? true : def.multiline,
    };
  }

  return {
    ...def,
    controlType: curated.controlType,
    multiline: curated.controlType === 'textarea' ? true : def.multiline,
    options: curated.options ?? def.options,
    minSelections: curated.minSelections ?? def.minSelections,
    maxSelections: curated.maxSelections ?? def.maxSelections,
    allowCustomOption: def.allowCustomOption ?? curated.allowCustomOption,
    customOptionPlaceholder:
      def.customOptionPlaceholder ?? curated.customOptionPlaceholder,
    helperText: def.helperText ?? curated.helperText?.[lang],
  };
}

/**
 * Parses a comma-separated multi-select string into an ordered array of option values
 * matching the canonical option definition order.
 */
export function parseCheckboxSelections(
  rawValue: string,
  options: readonly PromptVariableOption[]
): string[] {
  if (!rawValue.trim()) return [];
  const rawParts = new Set(
    rawValue
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );
  // Preserve canonical option order so prompt output is always deterministic
  return options
    .map((opt) => opt.value)
    .filter((val) => rawParts.has(val));
}

/**
 * Toggles a single option in a checkbox multi-select group, preserving deterministic
 * option order and respecting `maxSelections`.
 */
export function toggleCheckboxSelection(
  currentRawValue: string,
  optionValue: string,
  options: readonly PromptVariableOption[],
  maxSelections?: number
): { nextValue: string; blockedByMax: boolean } {
  const currentSelected = parseCheckboxSelections(currentRawValue, options);
  const exists = currentSelected.includes(optionValue);

  if (exists) {
    const remaining = currentSelected.filter((v) => v !== optionValue);
    return { nextValue: remaining.join(', '), blockedByMax: false };
  }

  if (
    typeof maxSelections === 'number' &&
    maxSelections > 0 &&
    currentSelected.length >= maxSelections
  ) {
    return { nextValue: currentSelected.join(', '), blockedByMax: true };
  }

  const nextSet = new Set([...currentSelected, optionValue]);
  const ordered = options
    .map((opt) => opt.value)
    .filter((val) => nextSet.has(val));
  return { nextValue: ordered.join(', '), blockedByMax: false };
}

export interface CheckboxValidationState {
  selectedCount: number;
  atMax: boolean;
  belowMin: boolean;
  message?: string;
}

/**
 * Evaluates min/max selection rules for checkbox multi-select fields.
 */
export function getCheckboxValidationState(
  rawValue: string,
  def: PromptVariableDefinition,
  lang: AppLanguage
): CheckboxValidationState {
  const options = def.options ?? [];
  const selected = parseCheckboxSelections(rawValue, options);
  const count = selected.length;
  const max = def.maxSelections;
  const min = def.minSelections;
  const atMax = typeof max === 'number' && max > 0 && count >= max;
  const belowMin = typeof min === 'number' && min > 0 && count > 0 && count < min;

  let message: string | undefined;
  if (belowMin && min) {
    message =
      lang === 'en'
        ? `Select at least ${min} option(s).`
        : `Pilih minimal ${min} opsi.`;
  } else if (atMax && max) {
    message =
      lang === 'en'
        ? `Maximum of ${max} selections reached. Uncheck one to pick another.`
        : `Batas maksimal ${max} pilihan tercapai. Hapus centang salah satu untuk mengganti.`;
  }

  return {
    selectedCount: count,
    atMax,
    belowMin,
    message,
  };
}
