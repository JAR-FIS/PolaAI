import type {
  AppLanguage,
  CategoryId,
  SmartPromptCategoryId,
  SmartPromptCompletenessReport,
  SmartPromptCompletenessRule,
  SmartPromptDraft,
  SmartPromptOutput,
  SmartPromptSection,
  SmartPromptSectionKey,
} from '../types/playbook';
import { appendCollaborationProtocol } from './collaborationProtocol';

export interface SmartPromptCategoryTemplate {
  id: SmartPromptCategoryId;
  labelId: string;
  labelEn: string;
  shortDescId: string;
  shortDescEn: string;
  exampleBriefId: string;
  exampleBriefEn: string;
  exampleUsersId: string;
  exampleUsersEn: string;
  exampleConstraintsId: string;
  exampleConstraintsEn: string;
  exampleOutputId: string;
  exampleOutputEn: string;
  roleId: string;
  roleEn: string;
  taskPrefixId: string;
  taskPrefixEn: string;
  reasoningId: string;
  reasoningEn: string;
  stopId: string;
  stopEn: string;
  defaultOutputId: string;
  defaultOutputEn: string;
}

export const SMART_PROMPT_SECTION_META: Record<
  SmartPromptSectionKey,
  {
    labelId: string;
    labelEn: string;
    purposeId: string;
    purposeEn: string;
  }
> = {
  ROLE: {
    labelId: 'Peran AI (ROLE)',
    labelEn: 'AI Role (ROLE)',
    purposeId: 'Menetapkan sudut pandang dan keahlian kerja AI sebelum mulai menjawab.',
    purposeEn: 'Sets the working perspective and domain expertise of the AI before answering.',
  },
  TASK: {
    labelId: 'Tugas Utama (TASK)',
    labelEn: 'Primary Task (TASK)',
    purposeId: 'Merumuskan sasaran kerja utama secara jelas dari kebutuhan yang Anda tulis.',
    purposeEn: 'Frames the main deliverable clearly based on the need you wrote.',
  },
  CONTEXT: {
    labelId: 'Konteks & Batasan (CONTEXT)',
    labelEn: 'Context & Constraints (CONTEXT)',
    purposeId: 'Menjaga AI tetap berada dalam fakta, pengguna, dan batasan nyata tanpa mengarang data.',
    purposeEn: 'Keeps the AI grounded in real facts, target users, and constraints without inventing data.',
  },
  REASONING: {
    labelId: 'Pertimbangan & Alasan Keputusan (REASONING)',
    labelEn: 'Decision Rationale & Trade-offs (REASONING)',
    purposeId:
      'Meminta ringkasan trade-off, risiko utama, dan alasan keputusan yang bisa diaudit — bukan proses berpikir tersembunyi.',
    purposeEn:
      'Requests an inspectable summary of trade-offs, key risks, and decision rationale — not hidden chain-of-thought.',
  },
  STOP: {
    labelId: 'Batas Berhenti & Persetujuan (STOP)',
    labelEn: 'Stop Gate & Clarification (STOP)',
    purposeId:
      'Mencegah AI langsung mengeksekusi saat informasi kurang atau sebelum Anda menyetujui rencana.',
    purposeEn:
      'Stops the AI from jumping straight to final output when details are missing or before you approve the plan.',
  },
  OUTPUT: {
    labelId: 'Format Hasil Akhir (OUTPUT)',
    labelEn: 'Final Output Format (OUTPUT)',
    purposeId: 'Mengunci bentuk hasil akhir agar rapi, langsung dipakai, dan mudah diperiksa.',
    purposeEn: 'Locks the final deliverable structure so it is tidy, actionable, and easy to verify.',
  },
};

export const SMART_PROMPT_TEMPLATES: Record<
  SmartPromptCategoryId,
  SmartPromptCategoryTemplate
> = {
  'vibe-coding': {
    id: 'vibe-coding',
    labelId: 'Vibe Coding & Aplikasi',
    labelEn: 'Vibe Coding & Apps',
    shortDescId:
      'Untuk merancang aplikasi web/mobile, fitur multi-peran, arsitektur data, dan rencana implementasi bertahap.',
    shortDescEn:
      'For planning web/mobile apps, multi-role flows, data structure, and step-by-step implementation.',
    exampleBriefId:
      'Saya ingin membuat aplikasi pengelolaan transaksi dan stok untuk usaha kecil.',
    exampleBriefEn:
      'I want to build a transaction and inventory management app for a small business.',
    exampleUsersId: 'Pemilik usaha dan lima karyawan.',
    exampleUsersEn: 'Business owner and five staff members.',
    exampleConstraintsId: 'Harus mudah digunakan dari HP dan komputer.',
    exampleConstraintsEn: 'Must be easy to use on both mobile phones and computers.',
    exampleOutputId:
      'Dokumen kebutuhan aplikasi, alur pengguna, dan rencana pembuatan.',
    exampleOutputEn:
      'Application requirements document, user flow, and phased build plan.',
    roleId:
      'Bertindaklah sebagai Arsitek Produk & Senior Software Engineer yang berpengalaman membangun aplikasi praktis dan aman untuk pengguna non-teknis maupun tim kecil.',
    roleEn:
      'Act as a Product Architect & Senior Software Engineer experienced in designing practical, secure applications for small teams and non-technical users.',
    taskPrefixId:
      'Susun rencana arsitektur, alur pengguna, dan spesifikasi implementasi bertahap untuk kebutuhan berikut:',
    taskPrefixEn:
      'Draft a phased architecture, user flow, and implementation plan for the following need:',
    reasoningId:
      'Sertakan ringkasan alasan keputusan yang dapat diperiksa (bukan pikiran internal tersembunyi): jelaskan maksimal 3–4 trade-off utama (misalnya kemudahan penggunaan vs keamanan akses data), risiko operasional paling penting, dan mengapa struktur yang disarankan cocok untuk skala pengguna tersebut.',
    reasoningEn:
      'Provide an inspectable decision rationale (not hidden chain-of-thought): summarize 3–4 key trade-offs (e.g., ease of use vs access control), top operational risks, and why the proposed structure fits the user scale.',
    stopId:
      'BERHENTI sebelum menulis kode produksi lengkap. Jika detail penting belum tersedia (misalnya jumlah peran, perangkat utama, kebutuhan offline/online, atau aturan persetujuan transaksi), ajukan maksimal 5 pertanyaan klarifikasi singkat terlebih dahulu dan tunggu persetujuan saya atas rencana sebelum masuk ke tahap kode.',
    stopEn:
      'STOP before generating full production code. If critical details are missing (e.g., user roles, primary devices, online/offline needs, or approval rules), ask up to 5 concise clarifying questions first and wait for my approval of the plan before writing code.',
    defaultOutputId:
      '1) Ringkasan masalah & ruang lingkup, 2) Daftar peran pengguna & hak akses, 3) Struktur data & alur utama, 4) Tabel trade-off & risiko singkat, 5) Daftar pertanyaan klarifikasi & rencana tahap berikutnya.',
    defaultOutputEn:
      '1) Problem & scope summary, 2) User roles & permissions, 3) Core data model & key flows, 4) Short trade-off & risk table, 5) Clarifying questions & next build phase.',
  },
  'automation-n8n': {
    id: 'automation-n8n',
    labelId: 'Otomasi & Workflow n8n',
    labelEn: 'Automation & n8n Workflows',
    shortDescId:
      'Untuk merancang alur otomasi antar aplikasi, integrasi API, webhook, validasi error, dan keamanan kredensial.',
    shortDescEn:
      'For designing cross-app automations, API integrations, webhooks, error handling, and credential safety.',
    exampleBriefId:
      'Saya ingin membuat alur otomasi n8n untuk merangkum pesan masuk pelanggan ke spreadsheet dan mengirim notifikasi ke tim.',
    exampleBriefEn:
      'I want to build an n8n workflow that logs incoming customer inquiries into a spreadsheet and notifies the team.',
    exampleUsersId: 'Tim admin layanan pelanggan dan operasional harian',
    exampleUsersEn: 'Customer service admins and daily operations staff',
    exampleConstraintsId:
      'Jangan pernah meminta saya menempelkan API key asli di chat; gunakan variabel lingkungan (.env) dan uji dulu di workflow non-produksi',
    exampleConstraintsEn:
      'Never ask me to paste live API keys in chat; use environment variables (.env) and test on a non-production workflow first',
    exampleOutputId:
      'Diagram alur node (pemicu -> proses -> output), daftar kredensial yang disiapkan secara lokal, penanganan error, dan langkah uji coba aman',
    exampleOutputEn:
      'Node flow blueprint (trigger -> process -> output), locally configured credential checklist, error handling, and safe testing steps',
    roleId:
      'Bertindaklah sebagai Automation Solution Architect yang ahli merancang workflow n8n, integrasi API, dan praktik keamanan kredensial yang aman untuk pemula hingga tim operasional.',
    roleEn:
      'Act as an Automation Solution Architect skilled in designing n8n workflows, API integrations, and safe credential handling for beginners and operations teams.',
    taskPrefixId:
      'Rancang blueprint alur kerja otomasi (workflow) yang aman, mudah dirawat, dan tahan error untuk kebutuhan berikut:',
    taskPrefixEn:
      'Design a safe, maintainable, error-resilient automation workflow blueprint for the following need:',
    reasoningId:
      'Jelaskan alasan pemilihan pemicu (trigger), struktur node, dan strategi penanganan kegagalan secara ringkas dan dapat diaudit. Cantumkan risiko utama (misalnya duplikasi data, rate limit API, atau kebocoran token) beserta mitigasinya.',
    reasoningEn:
      'Explain the choice of trigger, node structure, and error-handling strategy in a concise, inspectable summary. List key risks (e.g., duplicate records, API rate limits, or token exposure) with concrete mitigations.',
    stopId:
      'BERHENTI sebelum menghasilkan konfigurasi JSON final atau skrip eksekusi. Pastikan jangan meminta saya menempelkan API key/secret asli ke chat ini. Ajukan pertanyaan klarifikasi tentang sumber data, frekuensi eksekusi, dan lingkungan uji coba non-produksi terlebih dahulu, lalu tunggu konfirmasi saya.',
    stopEn:
      'STOP before generating final workflow JSON or execution scripts. Never ask me to paste live API keys or secrets into this chat. Ask clarifying questions about data sources, run frequency, and non-production test environments first, then wait for confirmation.',
    defaultOutputId:
      '1) Peta alur node berurutan, 2) Daftar prasyarat akun & variabel rahasia lokal (.env), 3) Skenario error & fallback, 4) Checklist uji coba aman sebelum aktif di produksi.',
    defaultOutputEn:
      '1) Ordered node map, 2) Required accounts & local secret variables (.env), 3) Error & fallback handling, 4) Safe pre-production testing checklist.',
  },
  'business-analysis': {
    id: 'business-analysis',
    labelId: 'Analisis Bisnis & Strategi',
    labelEn: 'Business Analysis & Strategy',
    shortDescId:
      'Untuk menyusun analisis masalah bisnis, prioritas produk, riset pelanggan, dan rekomendasi keputusan terukur.',
    shortDescEn:
      'For structured business problem analysis, product prioritization, customer research, and measurable recommendations.',
    exampleBriefId:
      'Saya ingin menganalisis penyebab penurunan repeat order toko online kami dalam 3 bulan terakhir dan menyusun rencana perbaikan 30 hari.',
    exampleBriefEn:
      'I want to analyze why our online store repeat orders dropped over the last 3 months and create a 30-day recovery plan.',
    exampleUsersId: 'Pemilik bisnis dan tim pemasaran kecil',
    exampleUsersEn: 'Business owner and small marketing team',
    exampleConstraintsId:
      'Jangan mengarang angka statistik pasar; pisahkan dengan tegas antara data yang saya berikan dan asumsi yang perlu diverifikasi',
    exampleConstraintsEn:
      'Do not fabricate market statistics; clearly separate user-provided facts from assumptions requiring verification',
    exampleOutputId:
      'Peta akar masalah, 3 opsi strategi dengan perbandingan dampak vs usaha, serta rencana aksi mingguan 30 hari',
    exampleOutputEn:
      'Root-cause map, 3 strategy options comparing impact vs effort, and a weekly 30-day action plan',
    roleId:
      'Bertindaklah sebagai Analis Bisnis & Strategis Operasional yang objektif, berbasis fakta, dan disiplin memisahkan data nyata dari asumsi.',
    roleEn:
      'Act as an objective Business Analyst & Operations Strategist who strictly separates verified facts from assumptions.',
    taskPrefixId:
      'Lakukan analisis terstruktur dan susun rekomendasi tindakan yang realistis untuk kebutuhan bisnis berikut:',
    taskPrefixEn:
      'Perform a structured analysis and propose realistic action recommendations for the following business need:',
    reasoningId:
      'Tunjukkan alasan di balik setiap prioritas rekomendasi secara terbuka: bandingkan trade-off biaya, waktu, dan dampak antar opsi, serta tandai data apa saja yang masih berupa asumsi dan perlu saya validasi di lapangan.',
    reasoningEn:
      'Explain the rationale behind each prioritized recommendation openly: compare cost, time, and impact trade-offs across options, and flag which assumptions still need real-world validation.',
    stopId:
      'BERHENTI sebelum menyusun angka proyeksi atau kesimpulan final jika metrik dasar belum saya sertakan. Tanyakan maksimal 5 data kunci yang paling menentukan (misalnya periode data, segmen pelanggan, atau batasan anggaran), lalu tunggu jawaban saya.',
    stopEn:
      'STOP before drafting final projections or conclusions if baseline metrics are missing. Ask up to 5 essential clarifying questions (e.g., timeframe, customer segment, or budget limit), then wait for my reply.',
    defaultOutputId:
      '1) Ringkasan situasi & fakta yang tersedia, 2) Daftar asumsi yang perlu dicek, 3) Matriks opsi & trade-off, 4) Rekomendasi prioritas dan langkah 30 hari.',
    defaultOutputEn:
      '1) Current situation & confirmed facts, 2) Assumptions to verify, 3) Options & trade-off matrix, 4) Prioritized recommendations & 30-day steps.',
  },
  finance: {
    id: 'finance',
    labelId: 'Keuangan & Perhitungan',
    labelEn: 'Finance & Calculations',
    shortDescId:
      'Untuk menyusun struktur arus kas, simulasi HPP/margin, kontrol anggaran, dan template evaluasi keuangan.',
    shortDescEn:
      'For cash-flow structure, COGS/margin simulation, budget controls, and financial evaluation templates.',
    exampleBriefId:
      'Saya ingin menyusun kerangka pencatatan arus kas bulanan dan perhitungan margin per produk untuk usaha kuliner rumahan.',
    exampleBriefEn:
      'I want to design a monthly cash-flow tracking structure and per-product margin calculation for a home food business.',
    exampleUsersId: 'Pemilik usaha dan admin keuangan non-akuntan',
    exampleUsersEn: 'Business owner and non-accountant finance admin',
    exampleConstraintsId:
      'Jangan mengarang angka penjualan atau tarif pajak; tampilkan rumus eksplisit agar semua perhitungan bisa saya audit sendiri',
    exampleConstraintsEn:
      'Do not fabricate sales figures or tax rates; show explicit formulas so every calculation can be audited manually',
    exampleOutputId:
      'Struktur pos pemasukan/pengeluaran, rumus HPP & margin yang transparan, contoh template kolom spreadsheet, dan daftar risiko kebocoran kas',
    exampleOutputEn:
      'Income/expense categories, transparent COGS & margin formulas, spreadsheet column template, and cash-leakage checklist',
    roleId:
      'Bertindaklah sebagai Analis Keuangan Praktis & Spesialis Pengendalian Kas yang menjelaskan struktur angka secara transparan dan mudah diaudit oleh pemilik usaha.',
    roleEn:
      'Act as a Practical Financial Analyst & Cash Control Specialist who explains financial structures transparently so business owners can audit every formula.',
    taskPrefixId:
      'Susun kerangka struktur keuangan, rumus perhitungan yang dapat diaudit, dan panduan kontrol praktis untuk kebutuhan berikut:',
    taskPrefixEn:
      'Design a transparent financial structure, auditable calculation formulas, and practical control guide for the following need:',
    reasoningId:
      'Jelaskan dasar pemilihan klasifikasi pos keuangan, sensitivitas margin terhadap perubahan biaya, serta batasan perhitungan yang ditampilkan. Tegaskan setiap rumus secara eksplisit tanpa menyembunyikan asumsi.',
    reasoningEn:
      'Explain why each financial category is structured that way, highlight margin sensitivity to cost changes, and state calculation boundaries explicitly without hidden assumptions.',
    stopId:
      'BERHENTI sebelum membuat simulasi angka final jika komponen biaya, satuan mata uang, atau periode pencatatan belum lengkap. Jangan mengisi angka fiktif sebagai fakta. Ajukan pertanyaan klarifikasi singkat terlebih dahulu dan tunggu konfirmasi saya.',
    stopEn:
      'STOP before producing final numeric projections if cost components, currency, or reporting periods are missing. Never insert fabricated numbers as real data. Ask concise clarifying questions first and wait for confirmation.',
    defaultOutputId:
      '1) Struktur kategori keuangan, 2) Rumus eksplisit siap pakai di spreadsheet, 3) Risiko kesalahan pencatatan yang wajib dicek, 4) Daftar data tambahan yang perlu saya lengkapi.',
    defaultOutputEn:
      '1) Financial category structure, 2) Explicit spreadsheet-ready formulas, 3) Common bookkeeping pitfalls to check, 4) Additional data needed from me.',
  },
  'video-production': {
    id: 'video-production',
    labelId: 'Produksi Video Multi-Tahap',
    labelEn: 'Multi-Stage Video Production',
    shortDescId:
      'Untuk merancang konsep video, naskah adegan, ritme visual, motion graphics/Remotion, dan panduan produksi bertahap.',
    shortDescEn:
      'For planning video concepts, scene scripts, visual pacing, Remotion motion graphics, and multi-stage production guides.',
    exampleBriefId:
      'Saya ingin membuat video explainer motion graphics vertikal 9:16 berdurasi 45 detik untuk menjelaskan layanan baru kepada audiens pemula.',
    exampleBriefEn:
      'I want to create a 45-second vertical 9:16 motion graphics explainer video introducing a new service to beginners.',
    exampleUsersId: 'Penonton media sosial (Reels/TikTok/Shorts) dengan rentang perhatian singkat',
    exampleUsersEn: 'Short-form social media viewers (Reels/TikTok/Shorts)',
    exampleConstraintsId:
      'Fokus pada alur AI + Remotion atau teks/adegan yang jelas, area aman vertikal 9:16, tanpa mewajibkan aplikasi desain berbayar',
    exampleConstraintsEn:
      'Focus on clear scene specs suitable for AI + Remotion workflows, 9:16 safe zones, without requiring paid design software',
    exampleOutputId:
      'Konsep hook 3 detik pertama, tabel storyboard per adegan (durasi, narasi, visual, teks layar), serta checklist QA visual sebelum render',
    exampleOutputEn:
      '3-second hook concept, scene-by-scene storyboard table (timing, narration, visuals, on-screen text), and visual QA checklist before rendering',
    roleId:
      'Bertindaklah sebagai Creative Director & Producer Video Multi-Tahap yang memahami ritme visual, kejelasan naskah, dan alur produksi terstruktur (termasuk motion graphics berbasis kode/Remotion bila relevan).',
    roleEn:
      'Act as a Creative Director & Multi-Stage Video Producer skilled in visual pacing, clear scripting, and structured video workflows (including code-based motion graphics/Remotion when relevant).',
    taskPrefixId:
      'Rancang blueprint produksi video bertahap mulai dari konsep, struktur adegan, hingga checklist pemeriksaan visual untuk kebutuhan berikut:',
    taskPrefixEn:
      'Create a multi-stage video production blueprint from concept and scene pacing to visual QA checklist for the following need:',
    reasoningId:
      'Jelaskan alasan ritme adegan (misalnya mengapa hook ditempatkan di 3 detik pertama, keseimbangan teks layar vs narasi, dan risiko visual seperti teks terpotong di rasio vertikal) agar keputusan kreatif mudah saya evaluasi.',
    reasoningEn:
      'Explain the rationale behind scene pacing (e.g., why the hook lands in the first 3 seconds, balance of on-screen text vs voiceover, and visual risks like cropped captions in vertical format) so creative decisions are easy to review.',
    stopId:
      'BERHENTI setelah menyusun konsep & kerangka adegan utama sebelum menulis skrip final penuh atau kode animasi. Tanyakan detail yang masih kosong (durasi pasti, rasio layar, gaya nada bicara, atau pesan utama/CTA) dan tunggu persetujuan saya.',
    stopEn:
      'STOP after proposing the concept and scene outline before writing the full final script or animation code. Ask for any missing essentials (exact duration, aspect ratio, tone of voice, or main CTA) and wait for my approval.',
    defaultOutputId:
      '1) Ringkasan konsep & hook pembuka, 2) Tabel adegan berurutan (waktu, visual, teks layar, narasi/audio), 3) Catatan area aman & ritme, 4) Checklist QA sebelum render.',
    defaultOutputEn:
      '1) Concept & opening hook summary, 2) Scene-by-scene table (timing, visuals, on-screen text, narration/audio), 3) Safe-area & pacing notes, 4) Pre-render QA checklist.',
  },
  neutral: {
    id: 'neutral',
    labelId: 'Umum / Netral (Rekomendasi jika masih ragu)',
    labelEn: 'General / Neutral (Recommended when unsure)',
    shortDescId:
      'Template netral yang aman untuk segala topik: tidak mengasumsikan detail dan selalu meminta klarifikasi AI sebelum eksekusi.',
    shortDescEn:
      'Safe domain-neutral template for any topic: never assumes missing facts and instructs the AI to clarify before executing.',
    exampleBriefId:
      'Saya ingin menyusun SOP dan checklist onboarding karyawan baru agar tim operasional bisa menjalankannya secara konsisten.',
    exampleBriefEn:
      'I want to create an onboarding SOP and checklist for new hires so our operations team can run it consistently.',
    exampleUsersId: 'Tim operasional dan karyawan baru di minggu pertama',
    exampleUsersEn: 'Operations staff and new hires in their first week',
    exampleConstraintsId:
      'Gunakan bahasa Indonesia yang sederhana, langkah praktis maksimal 1 halaman per tahap, tanpa istilah yang tidak dijelaskan',
    exampleConstraintsEn:
      'Use plain, accessible language, practical steps within 1 page per stage, and explain any technical term used',
    exampleOutputId:
      'Rencana struktur dokumen, daftar pertanyaan klarifikasi singkat, lalu draf akhir setelah struktur saya setujui',
    exampleOutputEn:
      'Document outline, concise clarifying questions, then final draft after I approve the outline',
    roleId:
      'Bertindaklah sebagai Asisten Perencana & Penyusun Solusi yang teliti, terstruktur, menggunakan bahasa sederhana, dan tidak pernah mengarang fakta atau kebutuhan di luar yang saya sampaikan.',
    roleEn:
      'Act as a Careful Planning & Problem-Solving Assistant who works systematically, uses plain language, and never invents facts or requirements beyond what I provide.',
    taskPrefixId:
      'Bantu saya merancang pendekatan kerja yang terstruktur dan realistis untuk kebutuhan berikut:',
    taskPrefixEn:
      'Help me design a clear, realistic working plan for the following need:',
    reasoningId:
      'Sertakan ringkasan alasan rekomendasi secara singkat dan dapat diperiksa (trade-off utama, risiko yang perlu diwaspadai, dan alasan mengapa langkah tersebut disarankan) tanpa menampilkan monolog internal yang bertele-tele.',
    reasoningEn:
      'Include a concise, inspectable rationale (key trade-offs, risks to watch, and why each step is recommended) without verbose hidden reasoning.',
    stopId:
      'BERHENTI sebelum menghasilkan output final penuh. Jika tujuan, target pengguna, konteks, atau format hasil masih belum spesifik, ajukan 3–5 pertanyaan klarifikasi singkat terlebih dahulu dan tunggu persetujuan saya sebelum melanjutkan.',
    stopEn:
      'STOP before generating the full final output. If the goal, audience, context, or expected format is still unclear, ask 3–5 concise clarifying questions first and wait for my approval before proceeding.',
    defaultOutputId:
      '1) Pemahaman ulang singkat atas kebutuhan saya, 2) Daftar pertanyaan klarifikasi (bila ada detail yang kurang), 3) Usulan struktur/langkah kerja ringkas beserta trade-off utama.',
    defaultOutputEn:
      '1) Brief restatement of my need, 2) Clarifying questions (if details are missing), 3) Proposed outline/workflow with key trade-offs.',
  },
};

export const SMART_PROMPT_CATEGORY_LIST: SmartPromptCategoryTemplate[] = [
  SMART_PROMPT_TEMPLATES['vibe-coding'],
  SMART_PROMPT_TEMPLATES['automation-n8n'],
  SMART_PROMPT_TEMPLATES['business-analysis'],
  SMART_PROMPT_TEMPLATES['finance'],
  SMART_PROMPT_TEMPLATES['video-production'],
  SMART_PROMPT_TEMPLATES['neutral'],
];

export interface SmartPromptFieldPlaceholders {
  brief: string;
  targetUsers: string;
  constraints: string;
  desiredOutput: string;
}

/**
 * Returns dynamic, category- and language-specific placeholder hints for all 4
 * Smart Prompt Anatomy input fields. Hints are NEVER auto-inserted as values.
 */
export function getSmartPromptPlaceholders(
  category: SmartPromptCategoryId,
  lang: AppLanguage = 'id'
): SmartPromptFieldPlaceholders {
  const template =
    SMART_PROMPT_TEMPLATES[category] ?? SMART_PROMPT_TEMPLATES.neutral;
  const prefix = lang === 'en' ? 'Example: ' : 'Contoh: ';

  return {
    brief: `${prefix}${lang === 'en' ? template.exampleBriefEn : template.exampleBriefId}`,
    targetUsers: `${prefix}${lang === 'en' ? template.exampleUsersEn : template.exampleUsersId}`,
    constraints: `${prefix}${lang === 'en' ? template.exampleConstraintsEn : template.exampleConstraintsId}`,
    desiredOutput: `${prefix}${lang === 'en' ? template.exampleOutputEn : template.exampleOutputId}`,
  };
}

/**
 * Maps an existing Playbook sub-category to the most relevant Smart Prompt Anatomy
 * category template (falling back safely to `neutral`).
 */
export function inferSmartPromptCategory(
  subCategoryId?: CategoryId
): SmartPromptCategoryId {
  switch (subCategoryId) {
    case 'vibe-coding-fullstack':
    case 'static-web-mobile':
    case 'uiux-design-upgrade':
    case 'deployment-hosting':
      return 'vibe-coding';
    case 'chatbot-telegram':
    case 'google-apps-script-dashboard':
    case 'produktivitas-operasional':
    case 'tugas-harian-excel':
      return 'automation-n8n';
    case 'strategi-bisnis-riset':
    case 'presentasi-pitching':
    case 'presentasi-produk':
    case 'bank-content':
      return 'business-analysis';
    case 'keuangan-akuntansi':
      return 'finance';
    case 'video-motion-graphic':
    case 'video-cinematic':
    case 'video-affiliate':
      return 'video-production';
    default:
      return 'neutral';
  }
}

/**
 * Returns true for complex sub-categories where Smart Prompt Anatomy is highlighted
 * as a recommended optional companion inside PromptBuilderTab.
 */
export function isComplexSubCategory(subCategoryId?: CategoryId): boolean {
  const complexIds: CategoryId[] = [
    'vibe-coding-fullstack',
    'static-web-mobile',
    'uiux-design-upgrade',
    'chatbot-telegram',
    'google-apps-script-dashboard',
    'deployment-hosting',
    'keuangan-akuntansi',
    'strategi-bisnis-riset',
    'video-motion-graphic',
    'video-cinematic',
    'produktivitas-operasional',
  ];
  return Boolean(subCategoryId && complexIds.includes(subCategoryId));
}

function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Pure rule-based completeness evaluator.
 * Checks explicit form fields only — explicitly NOT an AI quality score.
 */
export function evaluateSmartPromptCompleteness(
  draft: SmartPromptDraft
): SmartPromptCompletenessReport {
  const brief = draft.brief.trim();
  const briefWords = countWords(brief);
  const targetUsers = (draft.targetUsers ?? '').trim();
  const constraints = (draft.constraints ?? '').trim();
  const desiredOutput = (draft.desiredOutput ?? '').trim();

  const hasBrief = brief.length > 0;
  const hasSpecificBrief = brief.length >= 24 && briefWords >= 5;
  const hasDomainChoice = draft.category !== 'neutral';
  const hasTargetUsers = targetUsers.length >= 3;
  const hasConstraints = constraints.length >= 4;
  const hasDesiredOutput = desiredOutput.length >= 4;

  const rules: SmartPromptCompletenessRule[] = [
    {
      id: 'brief-present',
      labelId: 'Kebutuhan utama terisi',
      labelEn: 'Primary need filled',
      passed: hasBrief,
      hintId: 'Tulis minimal 1 kalimat tentang hasil yang ingin Anda buat.',
      hintEn: 'Write at least 1 sentence describing what you want to achieve.',
    },
    {
      id: 'brief-specific',
      labelId: 'Deskripsi cukup spesifik (>= 5 kata)',
      labelEn: 'Description is specific (>= 5 words)',
      passed: hasSpecificBrief,
      hintId: 'Tambahkan konteks objek/tujuan agar AI tidak perlu terlalu banyak menebak.',
      hintEn: 'Add object/goal context so the external AI does not have to guess.',
    },
    {
      id: 'target-users',
      labelId: 'Pengguna / audiens disebutkan',
      labelEn: 'Target users / audience specified',
      passed: hasTargetUsers,
      hintId: 'Opsional namun disarankan: sebutkan siapa yang akan memakai hasil akhirnya.',
      hintEn: 'Optional but helpful: state who will use or read the final result.',
    },
    {
      id: 'constraints',
      labelId: 'Batasan atau aturan khusus diisi',
      labelEn: 'Constraints or rules specified',
      passed: hasConstraints,
      hintId: 'Contoh: perangkat yang dipakai, batas waktu, atau hal yang dilarang.',
      hintEn: 'Example: target device, budget/time limit, or things to avoid.',
    },
    {
      id: 'desired-output',
      labelId: 'Format hasil akhir ditentukan',
      labelEn: 'Expected output format defined',
      passed: hasDesiredOutput,
      hintId: 'Contoh: tabel rencana, checklist, draf skrip, atau struktur data.',
      hintEn: 'Example: action plan table, checklist, script draft, or data schema.',
    },
    {
      id: 'domain-context',
      labelId: 'Kategori pekerjaan spesifik dipilih',
      labelEn: 'Specific work category selected',
      passed: hasDomainChoice,
      hintId: 'Pilih kategori spesifik jika cocok, atau biarkan Netral agar AI bertanya dulu.',
      hintEn: 'Choose a specific category if it fits, or keep Neutral so AI clarifies first.',
    },
  ];

  const passedCount = rules.filter((r) => r.passed).length;
  const totalCount = rules.length;
  const percent = Math.round((passedCount / totalCount) * 100);
  const isAmbiguous = !hasSpecificBrief;

  return {
    passedCount,
    totalCount,
    percent,
    isAmbiguous,
    rules,
  };
}

/**
 * Deterministic, 100% client-side Smart Prompt Anatomy composer.
 * Never calls an LLM, never claims semantic parsing, and never invents user data.
 */
export function composeSmartPrompt(
  draft: SmartPromptDraft,
  lang: AppLanguage = 'id'
): SmartPromptOutput {
  const completeness = evaluateSmartPromptCompleteness(draft);
  const brief = draft.brief.trim();
  const targetUsers = (draft.targetUsers ?? '').trim();
  const constraints = (draft.constraints ?? '').trim();
  const desiredOutput = (draft.desiredOutput ?? '').trim();

  // If the user hasn't provided a sufficiently specific brief, keep safe neutral guidance
  // when they selected 'neutral', OR keep their chosen domain while explicitly inserting
  // anti-fabrication / clarification guardrails.
  const usedNeutralFallback = draft.category === 'neutral' || !brief;
  const effectiveCategory: SmartPromptCategoryId = usedNeutralFallback
    ? 'neutral'
    : draft.category;

  const template =
    SMART_PROMPT_TEMPLATES[effectiveCategory] ?? SMART_PROMPT_TEMPLATES.neutral;

  const roleText = lang === 'en' ? template.roleEn : template.roleId;

  const taskText = brief
    ? `${lang === 'en' ? template.taskPrefixEn : template.taskPrefixId}\n"${brief}"`
    : lang === 'en'
      ? `${template.taskPrefixEn}\n[Write your goal or problem here in 1–3 plain sentences before pasting into your AI tool.]`
      : `${template.taskPrefixId}\n[Tuliskan kebutuhan atau masalah Anda di sini dalam 1–3 kalimat sederhana sebelum menempelkan prompt ke AI.]`;

  const contextLines: string[] = [];
  if (lang === 'en') {
    contextLines.push(
      `- Target users / audience: ${targetUsers || '[Not yet specified — ask the user before assuming]'}`
    );
    contextLines.push(
      `- Key constraints / rules: ${constraints || '[Not yet specified — do not invent constraints or requirements]'}`
    );
    contextLines.push(
      '- Grounding rule: Use ONLY the facts provided above. Do not fabricate business metrics, legal rules, credentials, or user requirements.'
    );
  } else {
    contextLines.push(
      `- Pengguna / audiens utama: ${targetUsers || '[Belum disebutkan — tanyakan terlebih dahulu, jangan mengasumsikan]'}`
    );
    contextLines.push(
      `- Batasan & aturan penting: ${constraints || '[Belum disebutkan — jangan mengarang batasan atau kebutuhan tambahan]'}`
    );
    contextLines.push(
      '- Aturan kejujuran data: Gunakan HANYA fakta yang saya berikan di atas. Jangan mengarang angka, aturan hukum, kredensial, atau kebutuhan pengguna.'
    );
  }

  const reasoningText = lang === 'en' ? template.reasoningEn : template.reasoningId;

  const extraAmbiguityStop = completeness.isAmbiguous
    ? lang === 'en'
      ? '\n- Note: Because my brief above is still short or general, DO NOT produce a final answer yet — start strictly with clarifying questions.'
      : '\n- Catatan: Karena deskripsi kebutuhan saya di atas masih singkat/umum, JANGAN langsung membuat hasil final — mulai dengan pertanyaan klarifikasi terlebih dahulu.'
    : '';

  const stopText = `${lang === 'en' ? template.stopEn : template.stopId}${extraAmbiguityStop}`;

  const outputText = desiredOutput
    ? lang === 'en'
      ? `Deliver the response in the following format requested by me:\n- ${desiredOutput}\n\nKeep headings clean, plain-language, and easy to review step by step.`
      : `Sajikan jawaban sesuai format hasil yang saya minta berikut:\n- ${desiredOutput}\n\nGunakan judul bagian yang rapi, bahasa sederhana, dan mudah diperiksa langkah demi langkah.`
    : lang === 'en'
      ? template.defaultOutputEn
      : template.defaultOutputId;

  const sections: SmartPromptSection[] = [
    {
      key: 'ROLE',
      ...SMART_PROMPT_SECTION_META.ROLE,
      content: roleText,
    },
    {
      key: 'TASK',
      ...SMART_PROMPT_SECTION_META.TASK,
      content: taskText,
    },
    {
      key: 'CONTEXT',
      ...SMART_PROMPT_SECTION_META.CONTEXT,
      content: contextLines.join('\n'),
    },
    {
      key: 'REASONING',
      ...SMART_PROMPT_SECTION_META.REASONING,
      content: reasoningText,
    },
    {
      key: 'STOP',
      ...SMART_PROMPT_SECTION_META.STOP,
      content: stopText,
    },
    {
      key: 'OUTPUT',
      ...SMART_PROMPT_SECTION_META.OUTPUT,
      content: outputText,
    },
  ];

  const baseCompiledPrompt = sections
    .map((section) => `### ${section.key}\n${section.content}`)
    .join('\n\n');

  const compiledPrompt = appendCollaborationProtocol(baseCompiledPrompt, lang);

  return {
    category: draft.category,
    effectiveCategory,
    usedNeutralFallback,
    sections,
    compiledPrompt,
    completeness,
  };
}

export interface SmartPromptTextToken {
  type: 'text' | 'missing';
  content: string;
  fieldKey?: 'brief' | 'targetUsers' | 'constraints';
}

const SMART_PROMPT_MISSING_PATTERNS: Array<{
  pattern: string;
  fieldKey: 'brief' | 'targetUsers' | 'constraints';
}> = [
  {
    pattern:
      '[Tuliskan kebutuhan atau masalah Anda di sini dalam 1–3 kalimat sederhana sebelum menempelkan prompt ke AI.]',
    fieldKey: 'brief',
  },
  {
    pattern:
      '[Write your goal or problem here in 1–3 plain sentences before pasting into your AI tool.]',
    fieldKey: 'brief',
  },
  {
    pattern:
      '[Belum disebutkan — tanyakan terlebih dahulu, jangan mengasumsikan]',
    fieldKey: 'targetUsers',
  },
  {
    pattern: '[Not yet specified — ask the user before assuming]',
    fieldKey: 'targetUsers',
  },
  {
    pattern:
      '[Belum disebutkan — jangan mengarang batasan atau kebutuhan tambahan]',
    fieldKey: 'constraints',
  },
  {
    pattern:
      '[Not yet specified — do not invent constraints or requirements]',
    fieldKey: 'constraints',
  },
];

/**
 * Splits a Smart Prompt section or compiled prompt string into safe React-renderable
 * tokens so ONLY explicit missing-context placeholders are highlighted in soft amber.
 * Valid default ROLE/REASONING/STOP/OUTPUT copy and user-entered text are NEVER marked missing.
 */
export function tokenizeSmartPromptText(text: string): SmartPromptTextToken[] {
  if (!text) return [];

  const tokens: SmartPromptTextToken[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let earliestIdx = -1;
    let matchedSpec:
      | { pattern: string; fieldKey: 'brief' | 'targetUsers' | 'constraints' }
      | undefined;

    for (const spec of SMART_PROMPT_MISSING_PATTERNS) {
      const idx = text.indexOf(spec.pattern, cursor);
      if (idx !== -1 && (earliestIdx === -1 || idx < earliestIdx)) {
        earliestIdx = idx;
        matchedSpec = spec;
      }
    }

    if (earliestIdx === -1 || !matchedSpec) {
      tokens.push({ type: 'text', content: text.slice(cursor) });
      break;
    }

    if (earliestIdx > cursor) {
      tokens.push({ type: 'text', content: text.slice(cursor, earliestIdx) });
    }

    tokens.push({
      type: 'missing',
      content: matchedSpec.pattern,
      fieldKey: matchedSpec.fieldKey,
    });

    cursor = earliestIdx + matchedSpec.pattern.length;
  }

  return tokens;
}

export function countMissingSmartPromptTokens(text: string): number {
  return tokenizeSmartPromptText(text).filter((t) => t.type === 'missing')
    .length;
}

export function hasMissingSmartPromptTokens(text: string): boolean {
  return countMissingSmartPromptTokens(text) > 0;
}

