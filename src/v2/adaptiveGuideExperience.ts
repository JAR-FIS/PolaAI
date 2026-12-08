import type {
  AppLanguage,
  CategoryId,
  PlaybookGuide,
  PromptDefinition,
  PromptVariableDefinition,
  WorkflowMode,
  WorkflowPathway,
} from '../types/playbook';
import {
  resolvePromptOutputContract,
  type PromptFunctionalRole,
  type PromptOutputContract,
} from './promptOutputContract';

/**
 * Original 4 Phase 2 Pilot guides (preserved as visual & functional baseline
 * for the Phase 3A global 56-guide rollout).
 */
export const PHASE2_PILOT_GUIDE_IDS = [
  'copywriting-marketing',
  'color-grading-potret-editorial',
  'reels-promosi-produk',
  'arsitektur-multi-role-vibe-coding',
] as const;

export type Phase2PilotGuideId = (typeof PHASE2_PILOT_GUIDE_IDS)[number];

export type GuideExperiencePattern =
  | 'quick-start'
  | 'guided-workflow'
  | 'legacy-default';

export type CopyFreshnessState = 'idle' | 'copied' | 'stale';

/**
 * Distinguishes how the active Master Prompt is actually used in external AI apps:
 * - 'direct': single-AI direct drafting (text/copy/notes/templates)
 * - 'planning': planning / storyboard / blueprint / architecture first in AI Planner before execution
 * - 'execution': direct execution prompt for coding/canvas/UI/spreadsheet/image/audio executor
 * - 'review-revision': auditing, checking, or revising an existing draft, plan, or output
 */
export type InstructionExecutionMode =
  | 'direct'
  | 'planning'
  | 'execution'
  | 'review-revision';

export interface GuideAdaptiveProfile {
  pattern: Exclude<GuideExperiencePattern, 'legacy-default'>;
  rationaleId: string;
  rationaleEn: string;
  materialPrepNoteId?: string;
  materialPrepNoteEn?: string;
  needsSourceAssetUpload?: boolean;
  /** Flagged transparently when a single-agent guide sits near the Quick Start / Guided boundary. */
  needsOwnerConfirmation?: boolean;
  ownerDecisionNote?: string;
}

export interface AdaptiveGuideExperienceResolution {
  pattern: GuideExperiencePattern;
  isPilot: boolean;
  /** True when the guide benefits from showing workflow orientation before the form. */
  showWorkflowBeforeForm: boolean;
  /** True when the user needs to prepare/upload a source photo or image in the external AI app. */
  needsSourceAssetUpload: boolean;
  /** How the active Master Prompt should be executed in external AI tools. */
  executionMode: InstructionExecutionMode;
  /** Concise single-sentence rationale grounded in actual prompt/pathway/dependency metadata. */
  rationaleId: string;
  rationaleEn: string;
  /** Concise material prep note shown inline ONLY when genuinely needed (e.g. photo, source doc, web search, sheet). */
  materialPrepNoteId: string | null;
  materialPrepNoteEn: string | null;
}

export interface AdaptiveClassificationInput {
  guide: PlaybookGuide;
  subCategoryId: CategoryId;
  activePrompt?: PromptDefinition | null;
  activePathway?: WorkflowPathway | null;
  outputContract?: PromptOutputContract | null;
  lang?: AppLanguage;
}

const PILOT_GUIDE_ID_SET = new Set<string>(PHASE2_PILOT_GUIDE_IDS);

export function isPhase2PilotGuide(guideId: string): boolean {
  return PILOT_GUIDE_ID_SET.has(guideId);
}

const PREP_PHOTO_ID =
  'Siapkan foto aslimu untuk diunggah langsung saat menjalankan instruksi di aplikasi AI eksternal.';
const PREP_PHOTO_EN =
  'Keep your original photo ready to upload directly inside your external AI app.';

const PREP_PRODUCT_PHOTO_ID =
  'Siapkan foto produk asli serta detail harga/promo nyata sebelum menempelkan instruksi ke AI.';
const PREP_PRODUCT_PHOTO_EN =
  'Keep your original product photo and real offer details ready before pasting into AI.';

const PREP_WEB_RESEARCH_ID =
  'Aktifkan fitur pencarian web (Web Search) di Gemini, ChatGPT, atau Perplexity agar data riset lebih mutakhir.';
const PREP_WEB_RESEARCH_EN =
  'Enable web search in Gemini, ChatGPT, or Perplexity so research findings stay current.';

const PREP_SLIDES_ID =
  'Siapkan poin data/materi asli; hasil AI berupa kerangka & teks per slide untuk dipindahkan ke Google Slides, Canva, atau Gamma.';
const PREP_SLIDES_EN =
  'Prepare your real source points; AI outputs slide-by-slide structure and copy to transfer into Google Slides, Canva, or Gamma.';

const PREP_SPREADSHEET_ID =
  'Siapkan Microsoft Excel atau Google Sheets beserta contoh data/biaya asli untuk menguji rumus yang dihasilkan.';
const PREP_SPREADSHEET_EN =
  'Keep Microsoft Excel or Google Sheets and your real numbers ready to test the generated formulas.';

/**
 * Explicit, auditable Phase 3B final classification table covering ALL 56 PolaAI guides.
 *
 * Final Owner-approved distribution: 34 Quick Start guides + 22 Guided Workflow guides.
 * Classification is grounded in effective prompt, Output Contract, workflow mode,
 * pathways, technical dependencies, approval gates, and material risk — NEVER by
 * category or AI count alone (10 single-agent guides with multi-stage technical,
 * audio/pitch pipeline, financial, or legal review dependencies use 'guided-workflow').
 */
export const ADAPTIVE_GUIDE_PROFILES: Record<string, GuideAdaptiveProfile> = {
  // =========================================================================
  // GUIDED WORKFLOW — Multi-Role & Multi-Tool Production Workflows (12 guides)
  // =========================================================================
  'reels-promosi-produk': {
    pattern: 'guided-workflow',
    rationaleId:
      'Memiliki 2 tahap AI (merencanakan → mengerjakan), 3 pilihan cara kerja dengan setup berbeda, dan titik persetujuan storyboard.',
    rationaleEn:
      'Involves a 2-stage AI workflow (plan → execute), 3 distinct pathways with different setup needs, and a storyboard approval gate.',
  },
  'explainer-fitur-saas': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur multi-tool dari AI Perencana ke Remotion/AI Video dengan persiapan daftar fitur dan tangkapan layar UI.',
    rationaleEn:
      'Multi-tool workflow from AI Planner to Remotion/AI Video requiring feature list and UI capture preparation.',
  },
  'intro-logo-dari-gambar-statis': {
    pattern: 'guided-workflow',
    needsSourceAssetUpload: true,
    rationaleId:
      'Alur multi-role dengan unggah logo resmi, storyboard Agent A, persetujuan, lalu eksekusi video di Agent B.',
    rationaleEn:
      'Multi-role workflow requiring official logo upload, Agent A storyboard approval, then Agent B video execution.',
  },
  'iklan-sinematik-produk': {
    pattern: 'guided-workflow',
    needsSourceAssetUpload: true,
    rationaleId:
      'Alur multi-tool dari foto produk & brief di AI Perencana ke Google Flow / Veo dengan kontrol konsistensi visual.',
    rationaleEn:
      'Multi-tool workflow from product photo and AI Planner prompts into Google Flow / Veo with visual consistency checks.',
  },
  'film-pendek-brand-story': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur bertahap multi-tool menyusun cerita & shot list di AI Perencana sebelum eksekusi adegan di AI Video Generator.',
    rationaleEn:
      'Staged multi-tool workflow drafting story and shot list in AI Planner before generating scenes in an AI Video Generator.',
  },
  'short-movie-cinematic': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur multi-role kompleks (11 variabel) dengan gerbang persetujuan cerita sebelum produksi adegan video AI.',
    rationaleEn:
      'Complex multi-role workflow (11 variables) with explicit story approval gate before AI video generation.',
  },
  'video-affiliate-berbasis-produk': {
    pattern: 'guided-workflow',
    needsSourceAssetUpload: true,
    rationaleId:
      'Alur multi-role (8 variabel) dengan gerbang persetujuan skrip & kepatuhan klaim produk sebelum produksi video.',
    rationaleEn:
      'Multi-role workflow (8 variables) with script approval and product claim compliance checks before video generation.',
  },
  'arsitektur-multi-role-vibe-coding': {
    pattern: 'guided-workflow',
    rationaleId:
      'Kolaborasi 2 AI (Owner → Agent A arsitektur & PRD → persetujuan → Agent B coding) disertai peringatan keamanan wajib.',
    rationaleEn:
      '2-AI collaboration (Owner → Agent A architecture & PRD → approval → Agent B coding) with mandatory security checks.',
  },
  'uiux-universal-website-aplikasi': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur multi-role (10 variabel) dari audit/spesifikasi Agent A, persetujuan desain, hingga eksekusi UI di Stitch/v0/Lovable.',
    rationaleEn:
      'Multi-role workflow (10 variables) from Agent A specification and design approval to UI execution in Stitch/v0/Lovable.',
  },
  'chatbot-telegram-pengembangan': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur multi-role teknis dengan pendaftaran BotFather, keamanan token bot, arsitektur Agent A, lalu implementasi Agent B.',
    rationaleEn:
      'Technical multi-role workflow involving BotFather setup, bot token security, Agent A architecture, and Agent B coding.',
  },
  'apps-script-dan-dashboard': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur multi-role teknis menghubungkan struktur Google Sheets, rancangan Agent A, dan kode Google Apps Script Agent B.',
    rationaleEn:
      'Technical multi-role workflow connecting Google Sheets schema, Agent A design, and Agent B Google Apps Script code.',
  },
  'hosting-web-statis': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur multi-tool teknis melibatkan repository, build lokal, variabel lingkungan aman, dan publikasi ke Vercel/Netlify.',
    rationaleEn:
      'Technical multi-tool deployment workflow involving repository build, secret handling, and Vercel/Netlify hosting.',
  },

  // =========================================================================
  // GUIDED WORKFLOW — Single-Agent BUT Technical / Multi-Stage / High-Risk (10 guides)
  // =========================================================================
  'vibe-coding-prototipe-cepat': {
    pattern: 'guided-workflow',
    rationaleId:
      'Walau 1 AI, tetap membutuhkan pembatasan ruang lingkup, peringatan keamanan klien, dan pengujian desktop/ponsel bertahap.',
    rationaleEn:
      'Although single-AI, it requires scope boundaries, client-side security precautions, and staged desktop/mobile testing.',
    ownerDecisionNote:
      'Ditetapkan Owner (Phase 3B): dipertahankan sebagai Guided Workflow.',
  },
  'website-portofolio-cv-interaktif': {
    pattern: 'guided-workflow',
    rationaleId:
      'Pekerjaan teknis bertahap: menyusun kode web, memilih platform canvas/editor, lalu publikasi statis (Cloudflare Pages).',
    rationaleEn:
      'Staged technical build: generating web code, selecting a canvas/coding tool, and deploying statically (Cloudflare Pages).',
  },
  'katalog-mobile-whatsapp': {
    pattern: 'guided-workflow',
    rationaleId:
      'Pekerjaan teknis bertahap: merancang katalog mobile, menautkan alur pesanan WhatsApp, lalu publikasi web statis.',
    rationaleEn:
      'Staged technical build: designing a mobile catalog, wiring WhatsApp order links, and publishing as a static site.',
  },
  'redesign-dashboard-saas': {
    pattern: 'guided-workflow',
    rationaleId:
      'Memerlukan persiapan tangkapan layar UI lama, audit UX, lalu handoff ke tool UI (Google Stitch / v0 / Lovable).',
    rationaleEn:
      'Requires old UI screenshots, UX audit, and handoff into UI generation tools (Google Stitch / v0 / Lovable).',
  },
  'audit-upgrade-checkout': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur bertahap audit friksi checkout dari screenshot nyata menuju varian desktop/mobile dan implementasi tervalidasi.',
    rationaleEn:
      'Staged checkout friction audit from real screenshots to desktop/mobile variants and validated prototype implementation.',
  },
  'draft-privacy-policy': {
    pattern: 'guided-workflow',
    rationaleId:
      'Dokumen kepatuhan berisiko tinggi: wajib memetakan alur data aplikasi nyata terlebih dahulu dan melalui tinjauan hukum.',
    rationaleEn:
      'High-stakes compliance document: requires mapping real app data flows upfront and mandatory legal review before publishing.',
  },
  'laporan-laba-rugi-analisis-kas': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur akuntansi bertahap (9 instruksi dari COA, jurnal, rekonsiliasi hingga dashboard) dengan aturan anonimisasi data rahasia.',
    rationaleEn:
      'Multi-stage accounting pipeline (9 instructions from COA and journals to reconciliation and KPIs) with data anonymization rules.',
  },
  'proyeksi-arus-kas-bep': {
    pattern: 'guided-workflow',
    rationaleId:
      'Pemodelan keuangan bertahap (asumsi → arus kas & BEP → stress test skenario) yang wajib diverifikasi terhadap data riil.',
    rationaleEn:
      'Staged financial modeling (assumptions → cashflow & BEP → stress testing) requiring strict verification against real figures.',
  },

  'jingle-brand-iklan': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur 2 tahap (AI Perencana menyusun lirik & arahan gaya musik → review → tempel ke Suno atau Google Flow Music).',
    rationaleEn:
      'Two-stage audio flow (AI Planner drafts lyrics and music style prompt → review → paste into Suno or Google Flow Music).',
    ownerDecisionNote:
      'Ditetapkan Owner (Phase 3B): dipindahkan ke Guided Workflow ringkas.',
  },

  // =========================================================================
  // QUICK START — Direct & Preset Single-AI Tasks (34 guides)
  // =========================================================================
  'bgm-podcast-broadcast': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun brief tempo, instrumen, dan prompt musik latar untuk Suno atau Google Flow Music.',
    rationaleEn:
      'Single-AI drafting tempo, instrumentation, and background music prompt for Suno or Google Flow Music.',
    materialPrepNoteId:
      'Hasil instruksi berupa spesifikasi dan prompt musik latar (teks) untuk kamu jalankan di Suno atau Google Flow Music.',
    materialPrepNoteEn:
      'This outputs background-music specifications and prompt text to run in Suno or Google Flow Music.',
  },
  'retouch-katalog-kopi': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent langsung menyusun instruksi retouch foto produk dengan unggah foto asli di AI Photo Editor.',
    rationaleEn:
      'Single-AI product photo retouching instruction with direct original photo upload in your AI Photo Editor.',
    materialPrepNoteId: PREP_PHOTO_ID,
    materialPrepNoteEn: PREP_PHOTO_EN,
  },
  'color-grading-potret-editorial': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Instruksi 1 AI mandiri untuk 19 skenario edit foto & pintasan visual — langsung pilih skenario, isi singkat, dan salin.',
    rationaleEn:
      'Independent single-AI photo-editing presets (19 options + visual shortcuts) — pick a scenario, fill short needs, and copy immediately.',
    materialPrepNoteId: PREP_PHOTO_ID,
    materialPrepNoteEn: PREP_PHOTO_EN,
  },
  'upscale-properti-interior': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent peningkatan ketajaman foto interior tanpa mengubah struktur ruang — langsung isi detail foto dan salin.',
    rationaleEn:
      'Single-AI interior photo upscaling preserving architecture — fill photo context and copy directly.',
    materialPrepNoteId: PREP_PHOTO_ID,
    materialPrepNoteEn: PREP_PHOTO_EN,
  },
  'upgrade-foto-kuliner-umkm': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent peningkatan visual foto menu HP agar lebih menggugah tanpa memalsukan porsi makanan asli.',
    rationaleEn:
      'Single-AI food photo enhancement keeping authentic portions — fill menu details and copy directly.',
    materialPrepNoteId: PREP_PHOTO_ID,
    materialPrepNoteEn: PREP_PHOTO_EN,
  },
  'restorasi-dan-colorize-foto': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent restorasi dan pewarnaan foto lama (3 skenario mandiri) dengan guardrail keaslian wajah & warna historis.',
    rationaleEn:
      'Single-AI photo restoration and colorization (3 standalone scenarios) with facial and historical authenticity guardrails.',
    materialPrepNoteId: PREP_PHOTO_ID,
    materialPrepNoteEn: PREP_PHOTO_EN,
  },
  'potret-dan-karakter': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun prompt visual potret & karakter (5 skenario mandiri) siap pakai di AI Image Generator.',
    rationaleEn:
      'Single-AI portrait and character prompt builder (5 standalone presets) ready for AI Image Generators.',
    materialPrepNoteId:
      'Siapkan referensi gaya visual (bila ada); hasil AI berupa prompt gambar siap tempel ke AI Image Generator.',
    materialPrepNoteEn:
      'Prepare visual style references (if any); AI outputs ready-to-paste prompts for your AI Image Generator.',
  },
  'foto-produk-dan-komersial': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent menyusun prompt visual produk komersial (4 skenario) dengan persiapan foto produk asli.',
    rationaleEn:
      'Single-AI commercial product visual prompt builder (4 presets) paired with original product photo upload.',
    materialPrepNoteId: PREP_PRODUCT_PHOTO_ID,
    materialPrepNoteEn: PREP_PRODUCT_PHOTO_EN,
  },
  'identitas-visual-dan-ilustrasi': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun konsep ilustrasi & gaya visual brand (6 skenario mandiri) tanpa ketergantungan setup teknis.',
    rationaleEn:
      'Single-AI visual identity and illustration prompt builder (6 standalone presets) without technical setup dependencies.',
    materialPrepNoteId:
      'Siapkan warna brand atau referensi gaya (bila ada); hasil berupa prompt visual untuk AI Image Generator.',
    materialPrepNoteEn:
      'Prepare brand colors or style references (if any); outputs visual prompts for your AI Image Generator.',
  },
  'lingkungan-dan-concept-art': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun prompt latar ruang & concept art (8 skenario mandiri) langsung ke formulir kebutuhan.',
    rationaleEn:
      'Single-AI environment and concept-art prompt builder (8 standalone presets) opening directly to the form.',
    materialPrepNoteId:
      'Hasil berupa prompt deskripsi ruang/suasana siap tempel ke AI Image Generator pilihanmu.',
    materialPrepNoteEn:
      'Outputs detailed environment/mood prompts ready to paste into your AI Image Generator.',
  },
  'poster-hard-selling-promo': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent menyusun konsep copy promo & prompt visual poster langsung tanpa tahapan teknis rumit.',
    rationaleEn:
      'Single-AI promo poster copy and visual concept drafting without complex technical stages.',
    materialPrepNoteId: PREP_PRODUCT_PHOTO_ID,
    materialPrepNoteEn: PREP_PRODUCT_PHOTO_EN,
  },
  'poster-soft-selling-edukasi': {
    pattern: 'quick-start',
    needsSourceAssetUpload: true,
    rationaleId:
      'Single-agent menyusun konsep poster edukatif & tata letak teks siap pindah ke Canva/Figma atau AI Gambar.',
    rationaleEn:
      'Single-AI educational poster concept and copy structure ready for Canva/Figma or AI image tools.',
    materialPrepNoteId:
      'Siapkan fakta produk/materi edukasi asli; hasil berupa konsep teks & arahan visual untuk Canva/Figma atau AI Gambar.',
    materialPrepNoteEn:
      'Prepare real product/educational facts; outputs copy and visual direction for Canva/Figma or AI image tools.',
  },
  'carousel-edukasi-7-slide': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun alur 7 slide carousel edukasi siap salin ke Canva atau Figma.',
    rationaleEn:
      'Single-AI drafting a 7-slide educational carousel script ready to lay out in Canva or Figma.',
    materialPrepNoteId:
      'Hasil berupa naskah dan arahan visual per slide untuk kamu susun di Canva atau Figma.',
    materialPrepNoteEn:
      'Outputs slide-by-slide copy and visual notes to assemble in Canva or Figma.',
  },
  'carousel-studi-kasus-klien': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun narasi studi kasus klien per slide berdasarkan hasil nyata tanpa mengarang data.',
    rationaleEn:
      'Single-AI drafting a client case-study carousel grounded in real results without fabricated metrics.',
    materialPrepNoteId:
      'Siapkan fakta hasil/testimoni asli yang diizinkan klien sebelum mengisi formulir.',
    materialPrepNoteEn:
      'Prepare real client outcomes/testimonials with permission before filling the form.',
  },
  'kalender-konten-30-hari': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun rencana kalender konten 30 hari (4 skenario mandiri) siap simpan ke Sheets/Notion.',
    rationaleEn:
      'Single-AI drafting a 30-day content calendar (4 standalone scenarios) ready for Sheets or Notion.',
  },
  'repurposing-1-jadi-10': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent mengolah 1 konten sumber menjadi 10 format turunan secara langsung.',
    rationaleEn:
      'Single-AI directly repurposing 1 source piece into 10 channel-ready formats.',
    materialPrepNoteId:
      'Siapkan 1 teks artikel, skrip, atau transkrip sumber yang akan kamu olah ulang.',
    materialPrepNoteEn:
      'Prepare 1 source article, script, or transcript that you want to repurpose.',
  },
  'thumbnail-youtube-berbasis-tujuan': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun konsep visual & teks singkat thumbnail 16:9 yang jujur sesuai isi video.',
    rationaleEn:
      'Single-AI drafting honest 16:9 thumbnail concepts and short focal text matching the actual video.',
    materialPrepNoteId:
      'Siapkan judul video dan janji utama isi video; hasil berupa konsep & prompt thumbnail untuk AI Gambar/Canva.',
    materialPrepNoteEn:
      'Prepare your video title and main takeaway; outputs thumbnail concepts and prompts for AI image tools/Canva.',
  },
  'riset-kompetitor-dan-audiens': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent riset kompetitor & audiens (3 instruksi mandiri) di AI dengan pencarian web.',
    rationaleEn:
      'Single-AI competitor and audience research (3 standalone instructions) using web-enabled AI.',
    materialPrepNoteId: PREP_WEB_RESEARCH_ID,
    materialPrepNoteEn: PREP_WEB_RESEARCH_EN,
  },
  'tren-pasar-dan-peluang': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent memetakan tren industri dan peluang berbasis sumber web yang dapat diverifikasi.',
    rationaleEn:
      'Single-AI mapping industry trends and opportunities using verifiable web sources.',
    materialPrepNoteId: PREP_WEB_RESEARCH_ID,
    materialPrepNoteEn: PREP_WEB_RESEARCH_EN,
  },
  'strategi-peluncuran-dan-pertumbuhan': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent dengan 11 template strategi bisnis mandiri — pengguna cukup memilih 1 kebutuhan yang relevan.',
    rationaleEn:
      'Single-AI with 11 standalone business strategy templates — pick just the 1 scenario you need.',
  },
  'copywriting-marketing': {
    pattern: 'quick-start',
    rationaleId:
      'Instruksi 1 AI langsung menghasilkan draf copy siap sunting (13 skenario mandiri) tanpa tahapan teknis lintas AI.',
    rationaleEn:
      'Direct single-AI copywriting drafts (13 standalone scenarios) with no technical setup or cross-AI handoff.',
  },
  'layanan-pelanggan-dan-email': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent langsung menyusun draf balasan pelanggan & email profesional (6 skenario mandiri).',
    rationaleEn:
      'Direct single-AI customer support and professional email drafting (6 standalone scenarios).',
  },
  'pitch-deck-investor-10-slide': {
    pattern: 'guided-workflow',
    rationaleId:
      'Alur bertahap menyusun narasi 10 slide, pemeriksaan data bisnis, QA perspektif investor, lalu penyusunan slide di Slides/Gamma.',
    rationaleEn:
      'Staged investor-deck flow covering 10-slide narrative, real metrics check, investor QA review, and assembly in Slides/Gamma.',
    ownerDecisionNote:
      'Ditetapkan Owner (Phase 3B): dipindahkan ke Guided Workflow ringkas.',
  },
  'proposal-tender-klien-b2b': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun struktur proposal penawaran B2B berbasis ruang lingkup dan fakta layanan nyata.',
    rationaleEn:
      'Single-AI drafting a structured B2B tender proposal grounded in real scope and deliverables.',
    materialPrepNoteId: PREP_SLIDES_ID,
    materialPrepNoteEn: PREP_SLIDES_EN,
  },
  'deck-peluncuran-produk-baru': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun struktur presentasi peluncuran produk per slide secara langsung.',
    rationaleEn:
      'Single-AI directly drafting a slide-by-slide product launch presentation.',
    materialPrepNoteId: PREP_SLIDES_ID,
    materialPrepNoteEn: PREP_SLIDES_EN,
  },
  'company-profile-sales-deck': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun alur company profile & sales deck siap dipindahkan ke Canva/Google Slides.',
    rationaleEn:
      'Single-AI drafting company profile and sales deck copy ready for Canva or Google Slides.',
    materialPrepNoteId: PREP_SLIDES_ID,
    materialPrepNoteEn: PREP_SLIDES_EN,
  },
  'slide-mengajar-interaktif-kurmer': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun struktur slide mengajar interaktif Kurikulum Merdeka siap pakai di kelas.',
    rationaleEn:
      'Single-AI drafting interactive classroom teaching slide outlines ready to assemble.',
    materialPrepNoteId: PREP_SLIDES_ID,
    materialPrepNoteEn: PREP_SLIDES_EN,
  },
  'deck-pelatihan-workshop-sop': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun materi slide pelatihan & workshop SOP berbasis proses kerja aktual.',
    rationaleEn:
      'Single-AI drafting training and SOP workshop slide outlines grounded in actual processes.',
    materialPrepNoteId: PREP_SLIDES_ID,
    materialPrepNoteEn: PREP_SLIDES_EN,
  },
  'master-excel-surat-masuk-keluar': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun struktur kolom & rumus pencatatan surat (3 skenario mandiri) untuk Excel/Sheets.',
    rationaleEn:
      'Single-AI drafting spreadsheet columns and formulas for mail logging (3 standalone presets) in Excel/Sheets.',
    materialPrepNoteId: PREP_SPREADSHEET_ID,
    materialPrepNoteEn: PREP_SPREADSHEET_EN,
    ownerDecisionNote:
      'Ditetapkan Owner (Phase 3B): dipertahankan sebagai Quick Start.',
  },
  'kalkulator-hpp-margin-bisnis': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun tabel rumus HPP, margin, dan harga jual (4 instruksi mandiri) untuk Excel/Sheets.',
    rationaleEn:
      'Single-AI drafting COGS, margin, and pricing formulas (4 standalone presets) for Excel/Sheets.',
    materialPrepNoteId: PREP_SPREADSHEET_ID,
    materialPrepNoteEn: PREP_SPREADSHEET_EN,
  },
  'pencatatan-kas-sederhana': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun template pencatatan kas masuk/keluar harian (3 instruksi mandiri) di Excel/Sheets.',
    rationaleEn:
      'Single-AI drafting simple daily cashbook templates and formulas (3 standalone presets) in Excel/Sheets.',
    materialPrepNoteId: PREP_SPREADSHEET_ID,
    materialPrepNoteEn: PREP_SPREADSHEET_EN,
  },
  'modul-ajar-bank-soal-hots': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun draf modul ajar & bank soal HOTS (5 skenario mandiri) siap ditinjau guru.',
    rationaleEn:
      'Single-AI drafting lesson modules and HOTS question banks (5 standalone presets) for teacher review.',
    materialPrepNoteId:
      'Siapkan topik/CP/TP materi ajar asli; jangan memasukkan data pribadi siswa ke chat AI.',
    materialPrepNoteEn:
      'Prepare your curriculum goals and source topic; never paste student personal data into AI chat.',
  },
  'rubrik-penilaian-proyek-umpan-balik': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun rubrik penilaian proyek dan draf umpan balik siswa (2 skenario mandiri).',
    rationaleEn:
      'Single-AI drafting project grading rubrics and student feedback templates (2 standalone presets).',
    materialPrepNoteId:
      'Siapkan kriteria tugas proyek; samarkan nama atau identitas pribadi siswa sebelum menempel ke AI.',
    materialPrepNoteEn:
      'Prepare your project criteria; anonymize student names or personal data before pasting into AI.',
  },
  'operasional-sop-dan-hr': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent dengan 5 template dokumen operasional/HR mandiri disertai peringatan privasi data di bagian atas.',
    rationaleEn:
      'Single-AI with 5 standalone operations/HR document templates with upfront data-privacy notice.',
    materialPrepNoteId:
      'Siapkan alur kerja nyata & PIC tim; jangan menempel data pribadi karyawan atau rahasia perusahaan ke AI publik.',
    materialPrepNoteEn:
      'Prepare real process steps and owners; never paste employee personal data or company secrets into public AI.',
    ownerDecisionNote:
      'Ditetapkan Owner (Phase 3B): dipertahankan sebagai Quick Start.',
  },
  'produktivitas-dan-kegiatan': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent langsung mengolah catatan mentah, rapat, dan daftar tugas harian (4 skenario mandiri).',
    rationaleEn:
      'Single-AI directly turning raw notes, meetings, and daily tasks into structured outputs (4 standalone presets).',
    materialPrepNoteId:
      'Siapkan catatan mentah, daftar tugas, atau transkrip singkat yang ingin dirapikan (hindari menempel data sensitif).',
    materialPrepNoteEn:
      'Prepare your raw notes, task list, or short transcript to structure (avoid pasting sensitive data).',
  },
  'presentasi-slide-powerpoint': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun outline, isi slide ringkas, saran visual, arahan desain, dan catatan pembicara untuk topik presentasi bebas.',
    rationaleEn:
      'Single-AI structuring outlines, concise slide content, visual cues, design direction, and speaker notes for any presentation topic.',
    materialPrepNoteId:
      'Siapkan poin materi, data/angka asli (jika ada), dan tujuan presentasimu — dokumen sumber dapat dilampirkan langsung di aplikasi AI eksternal.',
    materialPrepNoteEn:
      'Prepare your main topic points, verified figures (if any), and presentation goal — source files can be attached directly inside your external AI app.',
  },
  'desain-poster-acara-undangan': {
    pattern: 'quick-start',
    rationaleId:
      'Single-agent menyusun konsep visual, hierarki teks poster/undangan, panduan layout Canva/Figma, dan prompt latar visual secara jujur.',
    rationaleEn:
      'Single-AI creating visual concepts, event copy hierarchy, Canva/Figma layout specs, and optional background visual prompts honestly.',
    materialPrepNoteId:
      'Siapkan informasi acara yang sudah pasti (nama acara, tanggal/waktu, lokasi/tautan bila ada). Kosongkan kolom yang tidak relevan agar AI tidak mengarang detail.',
    materialPrepNoteEn:
      'Prepare confirmed event details (event name, date/time, venue/link if relevant). Leave inapplicable fields blank so AI never invents event facts.',
  },
};

const PLANNER_FIRST_PATTERN =
  /terlebih dahulu|\bfirst\b|ai perencana|agent a|ai untuk merencanakan/i;

/**
 * Classifies how the active Master Prompt is meant to be executed in external AI tools,
 * so Post-Copy guidance NEVER sends a planning prompt straight to an executor app
 * and clearly distinguishes Direct vs Planning vs Execution vs Review/Revision instructions.
 */
export function resolveInstructionExecutionMode(
  workflowMode: WorkflowMode,
  outputContract?: PromptOutputContract | null
): InstructionExecutionMode {
  if (
    outputContract?.promptFunction === 'revision' ||
    outputContract?.deliverableType === 'qa-review'
  ) {
    return 'review-revision';
  }

  if (
    workflowMode === 'multi-role' ||
    workflowMode === 'multi-tool' ||
    outputContract?.deliverableType === 'planning-blueprint' ||
    (outputContract?.targetAiApp &&
      PLANNER_FIRST_PATTERN.test(outputContract.targetAiApp))
  ) {
    return 'planning';
  }

  if (
    outputContract?.deliverableType === 'execution-prompt' ||
    outputContract?.deliverableType === 'code-prototype' ||
    outputContract?.deliverableType === 'ui-spec' ||
    outputContract?.deliverableType === 'spreadsheet-spec'
  ) {
    return 'execution';
  }

  return 'direct';
}

/**
 * Internal adaptive experience classifier (NEVER exposed as a user-facing mode toggle).
 * Phase 3A global rollout: resolves every guide across all 56 PolaAI guides into
 * 'quick-start' or 'guided-workflow' based on verified guide profile + active prompt/pathway context.
 */
export function resolveAdaptiveGuideExperience(
  input: AdaptiveClassificationInput
): AdaptiveGuideExperienceResolution {
  const { guide, subCategoryId, activePrompt, activePathway } = input;
  const lang = input.lang ?? 'id';

  const effectiveWorkflowMode = guide.workflowMode ?? 'single-agent';
  const hasMultiplePathways = Boolean(guide.pathways && guide.pathways.length > 1);
  const promptForContract = activePrompt ?? guide.prompts[0] ?? null;
  const contract =
    input.outputContract ??
    (promptForContract
      ? resolvePromptOutputContract(
          guide,
          subCategoryId,
          promptForContract,
          lang,
          activePathway ?? null
        )
      : null);

  const executionMode = resolveInstructionExecutionMode(
    effectiveWorkflowMode,
    contract
  );

  const explicitProfile = ADAPTIVE_GUIDE_PROFILES[guide.id];
  const defaultNeedsPhoto =
    subCategoryId === 'edit-photo' ||
    subCategoryId === 'upgrade-photo' ||
    subCategoryId === 'poster-selling';

  if (explicitProfile) {
    const isGuided =
      explicitProfile.pattern === 'guided-workflow' || hasMultiplePathways;
    const needsSourceAssetUpload =
      explicitProfile.needsSourceAssetUpload ?? defaultNeedsPhoto;

    return {
      pattern: isGuided ? 'guided-workflow' : 'quick-start',
      isPilot: isPhase2PilotGuide(guide.id),
      showWorkflowBeforeForm: isGuided,
      needsSourceAssetUpload,
      executionMode,
      rationaleId: explicitProfile.rationaleId,
      rationaleEn: explicitProfile.rationaleEn,
      materialPrepNoteId: isGuided
        ? null
        : explicitProfile.materialPrepNoteId ?? null,
      materialPrepNoteEn: isGuided
        ? null
        : explicitProfile.materialPrepNoteEn ?? null,
    };
  }

  // Deterministic fallback for any future guide added outside the explicit 56-guide table
  const isGuidedFallback =
    effectiveWorkflowMode === 'multi-role' ||
    effectiveWorkflowMode === 'multi-tool' ||
    hasMultiplePathways;

  if (isGuidedFallback) {
    return {
      pattern: 'guided-workflow',
      isPilot: isPhase2PilotGuide(guide.id),
      showWorkflowBeforeForm: true,
      needsSourceAssetUpload: defaultNeedsPhoto,
      executionMode,
      rationaleId:
        'Panduan bertahap multi-peran atau multi-alat dengan alur perencanaan dan eksekusi terpisah.',
      rationaleEn:
        'Staged multi-role or multi-tool guide with separated planning and execution steps.',
      materialPrepNoteId: null,
      materialPrepNoteEn: null,
    };
  }

  return {
    pattern: 'quick-start',
    isPilot: isPhase2PilotGuide(guide.id),
    showWorkflowBeforeForm: false,
    needsSourceAssetUpload: defaultNeedsPhoto,
    executionMode,
    rationaleId:
      'Instruksi 1 AI langsung menghasilkan draf atau prompt siap pakai tanpa tahapan teknis lintas AI.',
    rationaleEn:
      'Direct single-AI drafting or prompt generation without cross-AI technical setup.',
    materialPrepNoteId: defaultNeedsPhoto ? PREP_PHOTO_ID : null,
    materialPrepNoteEn: defaultNeedsPhoto ? PREP_PHOTO_EN : null,
  };
}

export interface PartitionedVariables {
  coreVariables: PromptVariableDefinition[];
  optionalVariables: PromptVariableDefinition[];
}

const OPTIONAL_LABEL_PATTERN = /\((opsional|optional)\)|\bopsional\b|\boptional\b/i;

/**
 * Partitions visible variable definitions strictly by verified optionality:
 * - Required / core fields ALWAYS stay directly visible in the main form (NEVER arbitrarily capped).
 * - Only genuinely optional fields (`required === false` or explicitly marked `(Opsional)` / `(Optional)`)
 *   may be grouped into the collapsible "Informasi Tambahan (Opsional)" section.
 */
export function partitionVariablesByOptionality(
  variableDefinitions: PromptVariableDefinition[]
): PartitionedVariables {
  const coreVariables: PromptVariableDefinition[] = [];
  const optionalVariables: PromptVariableDefinition[] = [];

  for (const varDef of variableDefinitions) {
    if (varDef.section === 'core') {
      coreVariables.push(varDef);
      continue;
    }

    const isExplicitlyOptional =
      varDef.section === 'optional' ||
      varDef.required === false ||
      OPTIONAL_LABEL_PATTERN.test(varDef.name) ||
      Boolean(varDef.label && OPTIONAL_LABEL_PATTERN.test(varDef.label));

    if (isExplicitlyOptional) {
      optionalVariables.push(varDef);
    } else {
      coreVariables.push(varDef);
    }
  }

  return { coreVariables, optionalVariables };
}

export interface PromptRoleBadgeMeta {
  role: PromptFunctionalRole;
  label: string;
  whenToUse: string;
  tone: 'primary' | 'secondary' | 'shortcut' | 'revision' | 'alternative';
}

/**
 * Resolves honest, plain-language role badges for each instruction in the selector
 * using verified Output Contract metadata (`kickoff`, `supplementary`, `alternative`, `revision`, `shortcut`).
 */
export function resolvePromptRoleBadge(
  guide: PlaybookGuide | null | undefined,
  subCategoryId: CategoryId | undefined,
  prompt: PromptDefinition,
  lang: AppLanguage,
  activePathway?: WorkflowPathway | null
): PromptRoleBadgeMeta {
  const contract =
    guide && subCategoryId
      ? resolvePromptOutputContract(
          guide,
          subCategoryId,
          prompt,
          lang,
          activePathway ?? null
        )
      : null;

  const role: PromptFunctionalRole =
    contract?.promptFunction ??
    (prompt.kind === 'kickoff' ? 'kickoff' : 'supplementary');

  switch (role) {
    case 'kickoff':
      return {
        role,
        label: lang === 'en' ? 'Initial Instruction' : 'Instruksi Awal',
        whenToUse:
          lang === 'en'
            ? 'Start here if this is your first step in this guide.'
            : 'Mulai dari sini jika ini langkah pertamamu pada panduan ini.',
        tone: 'primary',
      };
    case 'alternative':
      return {
        role,
        label: lang === 'en' ? 'Alternative' : 'Alternatif',
        whenToUse:
          lang === 'en'
            ? 'Use instead of the initial instruction when this angle fits your goal better.'
            : 'Gunakan sebagai pilihan pengganti jika pendekatan ini lebih cocok dengan kebutuhanmu.',
        tone: 'alternative',
      };
    case 'revision':
      return {
        role,
        label: lang === 'en' ? 'Revision & Review' : 'Revisi & Audit',
        whenToUse:
          lang === 'en'
            ? 'Use when you already have a draft, plan, or output that needs checking or improvement.'
            : 'Gunakan saat kamu sudah punya draf, rencana, atau hasil awal yang perlu diperiksa atau diperbaiki.',
        tone: 'revision',
      };
    case 'shortcut':
      return {
        role,
        label: lang === 'en' ? 'Visual Shortcut' : 'Pintasan Visual',
        whenToUse:
          lang === 'en'
            ? 'Use when you want this specific camera angle or visual effect.'
            : 'Gunakan saat kamu menginginkan sudut kamera atau efek visual khusus ini.',
        tone: 'shortcut',
      };
    default:
      return {
        role: 'supplementary',
        label: lang === 'en' ? 'Additional Instruction' : 'Instruksi Tambahan',
        whenToUse:
          lang === 'en'
            ? 'Use when your specific scenario matches this purpose (no need to run every instruction).'
            : 'Gunakan jika skenario spesifikmu sesuai tujuan ini (tidak perlu menjalankan semua instruksi).',
        tone: 'secondary',
      };
  }
}

/**
 * Pure state resolver for clipboard freshness.
 * Ensures the UI NEVER falsely shows "Instruksi berhasil disalin" after the user
 * edits variables, switches prompt, switches pathway, or switches language.
 */
export function resolveCopyFreshnessState(
  lastCopiedPrompt: string | null,
  currentCompiledPrompt: string
): CopyFreshnessState {
  if (lastCopiedPrompt === null) {
    return 'idle';
  }
  return lastCopiedPrompt === currentCompiledPrompt ? 'copied' : 'stale';
}
