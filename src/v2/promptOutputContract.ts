import type {
  AppLanguage,
  CategoryId,
  PlaybookGuide,
  PromptDefinition,
  WorkflowPathway,
} from '../types/playbook';

export type PromptFunctionalRole =
  | 'kickoff'
  | 'supplementary'
  | 'shortcut'
  | 'revision'
  | 'alternative';

export type OutputContractSource = 'specific' | 'reusable' | 'needs-review';

export type OutputVerificationStatus = 'VERIFIED' | 'NEEDS REVIEW';

export type DeliverableCategory =
  | 'text-draft'
  | 'planning-blueprint'
  | 'execution-prompt'
  | 'code-prototype'
  | 'ui-spec'
  | 'spreadsheet-spec'
  | 'qa-review';

export interface PromptOutputContract {
  promptId: string;
  guideId: string;
  pathwayId?: string;
  promptFunction: PromptFunctionalRole;
  promptFunctionLabel: string;
  /** Primary identity of how this contract was resolved (NEVER blind category/keyword fallback). */
  contractSource: OutputContractSource;
  /** Exact key (`promptId`, `promptId::pathwayId`, `archetypeId`, or `'needs-review-fallback'`). */
  contractKey: string;
  /** Explicit audit status: VERIFIED against effective template, or NEEDS REVIEW if unmapped. */
  verificationStatus: OutputVerificationStatus;
  /** Concrete deliverable class distinguishing text, planning, prompt, code, UI spec, spreadsheet spec, or QA. */
  deliverableType: DeliverableCategory;
  /** Exact, realistic direct deliverable produced by running THIS prompt (never overclaimed). */
  expectedOutput: string;
  /** Specific external AI role/app to paste this prompt into. */
  targetAiApp: string;
  /** Whether additional tools/stages are needed after getting this prompt's output. */
  requiresFollowUpStage: boolean;
  /** Concrete next action after receiving output from the target AI. */
  followUpStageNote: string;
}

interface BilingualContractDefinition {
  deliverableType: DeliverableCategory;
  expectedOutput: { id: string; en: string };
  targetAiApp: { id: string; en: string };
  requiresFollowUpStage: boolean;
  followUpStageNote: { id: string; en: string };
}

/**
 * CR-11: Strictly verified reusable contract archetypes.
 * Only prompts whose effective template has been individually audited and confirmed to share
 * identical deliverable nature, target AI app, and follow-up behavior may bind to an archetype.
 * Category or keyword matching is NEVER used as a fallback.
 */
export type ContractArchetypeId =
  | 'photo-shortcut-english-exec-upload'
  | 'photo-edit-meta-prompt-upload'
  | 'image-gen-concept-meta-prompt'
  | 'poster-copy-layout-blueprint'
  | 'carousel-slide-storyboard-copy'
  | 'web-research-market-analysis'
  | 'business-strategy-plan-doc'
  | 'discovery-clarifying-questions'
  | 'copywriting-marketing-draft'
  | 'customer-email-message-draft'
  | 'excel-workbook-formula-spec'
  | 'finance-scenario-analysis-table'
  | 'teacher-instructional-draft';

export const REUSABLE_CONTRACT_ARCHETYPES: Record<
  ContractArchetypeId,
  BilingualContractDefinition
> = {
  'photo-shortcut-english-exec-upload': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt eksekusi edit foto Bahasa Inggris siap tempel beserta checklist pemeriksaan artefak/proporsi (teks — bukan file foto hasil edit langsung).',
      en: 'Ready-to-paste English photo-edit execution prompt plus an artifact/proportion QA checklist (text — not the edited photo file directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt Bahasa Inggris hasil AI Perencana ke AI Photo Editor bersama foto aslimu, lalu cek wajah, proporsi, dan artefak tepi.',
      en: 'Yes — paste the resulting English prompt into an AI Photo Editor along with your original photo, then verify faces, proportions, and edge artifacts.',
    },
  },
  'photo-edit-meta-prompt-upload': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt edit foto siap tempel, batasan perubahan/negative constraints, dan checklist pemeriksaan keaslian subjek (teks — bukan file foto hasil edit langsung).',
      en: 'Ready-to-paste photo-edit prompt, preservation/negative constraints, and subject-accuracy checklist (text — not the edited photo file directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt hasil AI Perencana ke AI Photo Editor bersama foto unggahanmu, lalu cek kemiripan wajah, tekstur, dan pencahayaan.',
      en: 'Yes — paste the resulting prompt into an AI Photo Editor with your uploaded photo, then inspect facial fidelity, textures, and lighting.',
    },
  },
  'image-gen-concept-meta-prompt': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Konsep/brief visual, prompt siap tempel untuk AI Image Generator, negative constraints, dan catatan cek kualitas (teks — bukan file gambar final langsung).',
      en: 'Visual concept/brief, ready-to-paste prompt for an AI Image Generator, negative constraints, and QA notes (text — not the rendered image file directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt hasil AI Perencana di AI Image Generator eksternal (ChatGPT Images, Gemini Image, Midjourney, atau Ideogram) lalu evaluasi komposisi dan detailnya.',
      en: 'Yes — run the resulting prompt in an external AI Image Generator (ChatGPT Images, Gemini Image, Midjourney, or Ideogram) and inspect composition and details.',
    },
  },
  'poster-copy-layout-blueprint': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Opsi headline & teks poster terstruktur, wireframe tata letak zona visual, dan prompt visual pendukung (teks — bukan file poster PNG/PDF jadi).',
      en: 'Structured poster headline & copy options, visual-zone layout wireframe, and supporting artwork prompt (text — not a final PNG/PDF poster).',
    },
    targetAiApp: {
      id: 'AI Perencana / Copywriter (Gemini, Claude, atau ChatGPT)',
      en: 'AI Planner / Copywriter (Gemini, Claude, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — susun desain akhir di Canva atau Figma (serta buat aset latar di AI Image Generator bila perlu) dan pastikan teks mudah dibaca di layar HP.',
      en: 'Yes — assemble the final design in Canva or Figma (generating background artwork in an AI Image Generator if needed) and check mobile legibility.',
    },
  },
  'carousel-slide-storyboard-copy': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Naskah slide-per-slide (cover hook hingga CTA penutup), arahan visual/grafik tiap slide, dan catatan klaim (teks — bukan file gambar carousel jadi).',
      en: 'Slide-by-slide copy (cover hook through closing CTA), per-slide visual/chart cues, and claim notes (text — not finished carousel image files).',
    },
    targetAiApp: {
      id: 'AI Perencana / Copywriter (Gemini, Claude, atau ChatGPT)',
      en: 'AI Planner / Copywriter (Gemini, Claude, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tata tiap slide di Canva atau Figma berdasarkan naskah ini dan verifikasi semua angka/klaim sebelum diunggah.',
      en: 'Yes — design each slide in Canva or Figma using this copy and verify all numbers and claims before publishing.',
    },
  },
  'web-research-market-analysis': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Tabel analisis pasar/kompetitor berbasis bukti, rujukan sumber bertanggal, pemetaan gap, dan daftar ketidakpastian data (teks/tabel).',
      en: 'Evidence-based market/competitor analysis table, dated source references, gap mapping, and data uncertainty notes (text/table).',
    },
    targetAiApp: {
      id: 'AI Riset Web (Perplexity, Gemini, atau ChatGPT dengan pencarian web aktif)',
      en: 'Web-enabled AI Research tool (Perplexity, Gemini, or ChatGPT with live web search)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — buka sumber asli untuk memverifikasi harga, fitur, dan tanggal data terkini sebelum dijadikan dasar keputusan bisnis.',
      en: 'Yes — verify primary sources, current pricing, features, and dates before using the findings for business decisions.',
    },
  },
  'business-strategy-plan-doc': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Dokumen rencana/strategi terstruktur (prioritas, alternatif skenario, asumsi, risiko, dan eksperimen validasi) dalam format teks/tabel.',
      en: 'Structured strategy/action plan document (priorities, options, explicit assumptions, risks, and validation experiments) in text/table format.',
    },
    targetAiApp: {
      id: 'AI Perencana Bisnis (ChatGPT, Gemini, atau Claude)',
      en: 'AI Business Planner (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tinjau asumsi dengan data bisnis aktualmu, lalu pindahkan rencana yang disetujui ke Notion, Google Docs, atau spreadsheet kerja tim.',
      en: 'Yes — validate assumptions against your real business figures, then move the approved plan into Notion, Google Docs, or your team spreadsheet.',
    },
  },
  'discovery-clarifying-questions': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Maksimal 5 pertanyaan klarifikasi terprioritas, contoh jawaban/asumsi sementara, dan rencana langkah lanjutan (teks — belum menghasilkan materi kampanye/konten final).',
      en: 'Up to 5 prioritized discovery questions, sample answers/working assumptions, and next-step plan (text — does not produce final campaign content yet).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude)',
      en: 'AI Planner (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jawab pertanyaan klarifikasi yang muncul pada sesi chat yang sama, lalu lanjutkan ke instruksi pembuatan strategi atau konten.',
      en: 'Yes — answer the clarifying questions in the same chat session, then proceed to the strategy or content-creation instruction.',
    },
  },
  'copywriting-marketing-draft': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Draf teks copywriting/konten pemasaran (variasi headline, isi, hook, CTA, serta catatan klaim yang perlu dicek) siap sunting.',
      en: 'Editable marketing copywriting draft (headline/body/hook/CTA variations plus notes on claims needing verification).',
    },
    targetAiApp: {
      id: 'AI Penulis (ChatGPT, Claude, atau Gemini)',
      en: 'AI Writer (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — periksa kesesuaian fakta produk, harga, aturan platform, dan gaya bahasa brand sebelum dipublikasikan secara manual.',
      en: 'Yes — check product facts, pricing, platform rules, and brand tone before publishing manually.',
    },
  },
  'customer-email-message-draft': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Draf balasan chat/email profesional (opsi subjek/tone, isi pesan, CTA, dan checklist poin yang wajib dikonfirmasi sebelum kirim).',
      en: 'Professional chat/email reply draft (subject/tone options, message body, CTA, and pre-send verification checklist).',
    },
    targetAiApp: {
      id: 'AI Penulis Komunikasi (ChatGPT, Claude, atau Gemini)',
      en: 'AI Communication Writer (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — verifikasi nominal, status pesanan/invoice, dan kebijakan toko, lalu kirim secara manual melalui WhatsApp atau email (AI tidak mengirim pesan otomatis).',
      en: 'Yes — verify amounts, order/invoice status, and store policy, then send manually via WhatsApp or email (AI does not send messages automatically).',
    },
  },
  'excel-workbook-formula-spec': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Skema sheet/kolom, rumus Excel/Google Sheets siap salin, aturan validasi data, dan panduan penyusunan workbook (teks/tabel — bukan file .xlsx final kecuali tool AI mendukung ekspor file).',
      en: 'Sheet/column schema, ready-to-paste Excel/Google Sheets formulas, data validation rules, and build steps (text/table — not a final .xlsx file unless your AI tool supports file export).',
    },
    targetAiApp: {
      id: 'AI Analis Spreadsheet (ChatGPT, Gemini, atau Claude)',
      en: 'AI Spreadsheet Analyst (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — terapkan struktur dan rumus ke Microsoft Excel atau Google Sheets, uji dengan data sampel, lalu verifikasi seluruh hasil hitung.',
      en: 'Yes — apply the structure and formulas in Microsoft Excel or Google Sheets, test with sample rows, and verify every calculated result.',
    },
  },
  'finance-scenario-analysis-table': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Tabel analisis/proyeksi keuangan, rumus perhitungan eksplisit, asumsi & batasan ketidakpastian, serta rekomendasi prioritas (teks/tabel — bukan file .xlsx final).',
      en: 'Financial analysis/forecast tables, explicit formulas, assumptions & uncertainty bounds, and prioritized actions (text/table — not a final .xlsx file).',
    },
    targetAiApp: {
      id: 'AI Analis Keuangan (ChatGPT, Claude, atau Gemini)',
      en: 'AI Financial Analyst (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — salin ke Excel/Google Sheets, masukkan angka pembukuan aktualmu, dan cek silang setiap subtotal sebelum mengambil keputusan keuangan.',
      en: 'Yes — move into Excel/Google Sheets, insert your actual bookkeeping numbers, and cross-check every subtotal before making financial decisions.',
    },
  },
  'teacher-instructional-draft': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Draf perangkat ajar/evaluasi berbasis sumber materi (modul ajar, soal + kunci + analisis distraktor, rubrik, atau rencana remedial) dalam format teks/tabel.',
      en: 'Source-grounded instructional/assessment draft (lesson module, questions + answer key + distractor audit, rubric, or remedial plan) in text/table format.',
    },
    targetAiApp: {
      id: 'AI Asisten Ajar (Gemini, NotebookLM, ChatGPT, atau Claude)',
      en: 'AI Teaching Assistant (Gemini, NotebookLM, ChatGPT, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — guru wajib meninjau kebenaran fakta, kunci jawaban, dan kesesuaian tingkat kelas sebelum disalin ke Google Docs, Quizizz, atau Classroom.',
      en: 'Yes — the teacher must verify factual accuracy, answer keys, and grade fit before moving into Google Docs, Quizizz, or Classroom.',
    },
  },
};

/**
 * CR-11: Prompt-specific contracts keyed by `promptId` or `promptId::pathwayId`.
 * Every entry reflects the exact deliverable, target AI app, and next step stated
 * in that prompt's actual template.
 */
export const SPECIFIC_PROMPT_CONTRACTS: Record<
  string,
  BilingualContractDefinition
> = {
  // === 1. MULTI-PATHWAY MOTION GRAPHIC (reels-promosi-produk) ===
  'reels-promosi-produk-kickoff::claude-code-remotion': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep cerita & gaya animasi, tabel storyboard per adegan + narasi/teks layar/SFX, titik persetujuan, dan draft prompt eksekusi plain text untuk Claude Code + Remotion (teks — bukan file video MP4 langsung).',
      en: 'Story & animation style concept, scene-by-scene storyboard table + narration/on-screen text/SFX, approval checkpoint, and a ready-to-paste plain-text execution prompt for Claude Code + Remotion (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — setujui storyboard & cek teks layar terlebih dahulu, lalu jalankan prompt eksekusi di Claude Code + Remotion untuk merender MP4.',
      en: 'Yes — approve the storyboard and verify on-screen text first, then run the execution prompt in Claude Code + Remotion to render the MP4.',
    },
  },
  'reels-promosi-produk-kickoff::google-gemini-neon': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep cerita & arah visual 2D/3D, storyboard per adegan + narasi/teks layar/SFX, titik persetujuan, dan prompt eksekusi plain text siap tempel untuk Google Gemini Neon / Gemini Task Model Neon (teks — bukan file video MP4 langsung).',
      en: 'Story concept & 2D/3D visual direction, scene-by-scene storyboard + narration/on-screen text/SFX, approval checkpoint, and a ready-to-paste plain-text execution prompt for Google Gemini Neon / Gemini Task Model Neon (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review storyboard dulu, lalu tempel prompt plain text dari AI Perencana ke Google Gemini Neon / Gemini Task Model Neon dan audit video hasilnya.',
      en: 'Yes — review the storyboard first, then paste the AI Planner’s plain-text prompt into Google Gemini Neon / Gemini Task Model Neon and audit the resulting video.',
    },
  },
  'reels-promosi-produk-kickoff::ai-video-generator': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Pemecahan shot 5–8 detik, storyboard multi-adegan + narasi/subtitle/SFX, titik persetujuan, dan rangkaian prompt generasi video per shot untuk AI Video Generator (teks — bukan file video MP4 langsung).',
      en: '5–8 second shot breakdown, multi-scene storyboard + narration/subtitles/SFX, approval checkpoint, and per-shot video generation prompts for an AI Video Generator (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt per shot di AI Video Generator (Google Flow / Veo / Runway / Kling) dan cek konsistensi tiap klip.',
      en: 'Yes — run the per-shot prompts in your AI Video Generator (Google Flow / Veo / Runway / Kling) and inspect clip consistency.',
    },
  },
  'reels-promosi-produk-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep cerita & gaya animasi, tabel storyboard per adegan + narasi/teks layar/SFX, titik persetujuan, dan prompt eksekusi siap tempel sesuai AI Pelaksana pilihanmu (teks — bukan file video MP4 langsung).',
      en: 'Story & animation style concept, scene-by-scene storyboard + narration/on-screen text/SFX table, approval checkpoint, and ready-to-paste execution prompt for your chosen AI Executor (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — setujui storyboard dulu, lalu jalankan prompt eksekusi di AI Pelaksana yang dipilih (Claude+Remotion, Google Gemini Neon, atau AI Video Generator).',
      en: 'Yes — approve the storyboard first, then run the execution prompt in your chosen AI Executor (Claude+Remotion, Google Gemini Neon, or AI Video Generator).',
    },
  },
  'mp12-reels-edukasi::claude-code-remotion': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep ilustrasi/motion, storyboard 3–5 scene lengkap dengan teks layar/subtitle/SFX, dan prompt eksekusi untuk Claude Code + Remotion (teks — bukan file video MP4 langsung).',
      en: 'Motion/illustration concept, 3–5 scene storyboard with on-screen text/subtitles/SFX, and execution prompt for Claude Code + Remotion (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review naskah & fakta dulu, lalu jalankan prompt eksekusi di Claude Code + Remotion untuk merender video.',
      en: 'Yes — review the script and facts first, then execute the prompt in Claude Code + Remotion to render the video.',
    },
  },
  'mp12-reels-edukasi::google-gemini-neon': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep ilustrasi/motion, storyboard 3–5 scene + subtitle/SFX, dan prompt eksekusi untuk Google Gemini Neon (teks — bukan file video MP4 langsung).',
      en: 'Motion/illustration concept, 3–5 scene storyboard + subtitles/SFX, and execution prompt for Google Gemini Neon (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — cek alur storyboard, lalu tempel prompt eksekusi ke Google Gemini Neon dan audit hasilnya.',
      en: 'Yes — check the storyboard flow, then paste the execution prompt into Google Gemini Neon and audit the result.',
    },
  },
  'mp12-reels-edukasi::ai-video-generator': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep ilustrasi/motion, storyboard 3–5 scene + subtitle/SFX, dan prompt eksekusi untuk AI Video Generator pilihanmu (teks — bukan file video MP4 langsung).',
      en: 'Motion/illustration concept, 3–5 scene storyboard + subtitles/SFX, and execution prompt for your chosen AI Video Generator (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt adegan di AI Video Generator pilihanmu lalu review teks layar dan kelancaran transisi.',
      en: 'Yes — run the scene prompts in your chosen AI Video Generator and verify on-screen text and transition pacing.',
    },
  },
  'mp12-reels-edukasi': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep ilustrasi/motion, tabel storyboard 3–5 scene + teks layar/subtitle + narasi/SFX, dan prompt eksekusi untuk AI Pelaksana (teks — bukan file video MP4 langsung).',
      en: 'Motion/illustration concept, 3–5 scene storyboard + on-screen text/subtitles + narration/SFX, and execution prompt for an AI Executor (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt eksekusi hasil AI Perencana di Claude Code + Remotion, Google Gemini Neon, atau AI Video Generator pilihanmu lalu review hasil videonya.',
      en: 'Yes — run the AI Planner’s execution prompt in Claude Code + Remotion, Google Gemini Neon, or your chosen AI Video Generator and review the output video.',
    },
  },

  // === 2. OTHER VIDEO, SCRIPT & CINEMATIC PROMPTS (explicitly separated!) ===
  'explainer-fitur-saas-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Naskah voiceover + saran SFX, rincian storyboard Motion UI per adegan, dan prompt spesifikasi animasi siap tempel (teks — bukan file video MP4 langsung).',
      en: 'Voiceover script + SFX cues, per-scene Motion UI storyboard, and a ready-to-paste animation specification prompt (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt spesifikasi di Claude + Remotion atau AI Video Generator pilihanmu lalu cek keterbacaan label UI.',
      en: 'Yes — run the specification prompt in Claude + Remotion or your chosen AI Video Generator and verify UI label legibility.',
    },
  },
  'mp12-m01': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Analisis batas identitas logo, 2–3 konsep animasi intro, storyboard detik-per-detik, prompt video execution + negative constraints, dan arahan SFX (teks — bukan file video intro langsung).',
      en: 'Logo identity boundary analysis, 2–3 intro animation concepts, second-by-second storyboard, video execution prompt + negative constraints, and SFX cues (text — not a rendered intro video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner / Agent A (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — setujui konsep & batas transformasi logo terlebih dahulu, lalu jalankan prompt bersama file logo asli di Google Flow / AI Video Generator.',
      en: 'Yes — approve the concept and logo guardrails first, then run the prompt with your original logo file in Google Flow / AI Video Generator.',
    },
  },
  'iklan-sinematik-produk-kickoff': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Konsep visual 4 shot (24 detik), prompt Bahasa Inggris siap salin per shot untuk Google Flow / Veo beserta arahan audio foley, dan checklist QA render (teks — bukan file video MP4 langsung).',
      en: '4-shot (24s) visual concept, per-shot English prompts ready for Google Flow / Veo with foley/ambient audio cues, and render QA checklist (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt per shot ke Google Flow / Veo (dengan foto produk referensi bila perlu) lalu cek fidelitas kemasan dan konsistensi warna.',
      en: 'Yes — paste each shot prompt into Google Flow / Veo (with product reference photos if needed) and verify packaging fidelity and color consistency.',
    },
  },
  'mp12-script-iklan': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Naskah video iklan pendek scene-by-scene, dialog/voiceover, shotlist, arahan SFX, dan brief untuk eksekutor (teks naskah — bukan file video MP4 jadi).',
      en: 'Scene-by-scene short ad script, dialogue/voiceover, shotlist, SFX direction, and executor briefing prompt (script text — not a finished MP4 video).',
    },
    targetAiApp: {
      id: 'AI Penulis Naskah (ChatGPT, Claude, atau Gemini)',
      en: 'AI Scriptwriter (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review keakuratan klaim manfaat dan durasi baca, lalu gunakan naskah & shotlist ini untuk syuting atau produksi di AI Video Generator.',
      en: 'Yes — review benefit accuracy and spoken pacing, then use the script and shotlist for filming or AI video generation.',
    },
  },
  'mp12-shot-cinematic': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Shot brief untuk 1 adegan sinematik tunggal, prompt video siap tempel untuk model video eksternal, negative constraints, dan continuity checks (teks — bukan file video langsung).',
      en: 'Single-scene cinematic shot brief, ready-to-paste external video model prompt, negative constraints, and continuity checks (text — not a rendered video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana Adegan (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Scene Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt shot ke AI Video Generator (Google Flow / Veo / Runway / Kling) lalu cek gerak kamera, pencahayaan, dan kontinuitas.',
      en: 'Yes — paste the shot prompt into an AI Video Generator (Google Flow / Veo / Runway / Kling) and inspect camera motion, lighting, and continuity.',
    },
  },
  'film-pendek-brand-story-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Character & Environment Anchor (Bahasa Inggris), struktur 3 babak (6 shot) lengkap dengan prompt kamera Google Flow / Veo, arahan audio & narasi puitis, serta checklist QA (teks — bukan video MP4 langsung).',
      en: 'Character & Environment Anchor (English), 3-act (6-shot) structure with Google Flow / Veo camera prompts, audio cues & poetic narration, plus QA checklist (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — kunci Character Anchor lalu render 6 shot secara berurutan di Google Flow / Veo dan periksa konsistensi wajah tokoh.',
      en: 'Yes — lock the Character Anchor, render the 6 shots sequentially in Google Flow / Veo, and verify character consistency.',
    },
  },
  // CR-11 CONFIRMED DEFECT FIX: mp12-script-youtube produces educational YouTube script, NOT video storyboard/generator prompt!
  'mp12-script-youtube': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Naskah YouTube edukasi terstruktur berisi outline timecode, teks narasi lengkap, saran B-roll, catatan fakta yang perlu diverifikasi, dan CTA penutup (naskah teks — bukan storyboard atau file video MP4).',
      en: 'Structured educational YouTube script with timecode outline, full narration copy, B-roll suggestions, factual verification notes, and closing CTA (script text — not a storyboard or MP4 video).',
    },
    targetAiApp: {
      id: 'AI Penulis Naskah (ChatGPT, Claude, atau Gemini)',
      en: 'AI Scriptwriter (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — verifikasi setiap catatan fakta pada sumber referensi, sesuaikan gaya bicara, lalu gunakan naskah ini untuk rekaman suara/kamera atau editing B-roll.',
      en: 'Yes — verify every factual note against your source material, adjust spoken tone, then use this script for recording or B-roll editing.',
    },
  },
  'short-movie-cinematic-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Paket perencanaan 14 poin film pendek sinematik (treatment, Character & Environment Anchor, breakdown adegan, dan prompt per shot setelah approval — teks, bukan file film MP4 langsung).',
      en: '14-point cinematic short film planning pack (treatment, Character & Environment Anchor, scene breakdown, and per-shot prompts after approval — text, not a rendered MP4 film directly).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner / Agent A (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review & setujui blueprint 14 poin terlebih dahulu, baru eksekusi prompt shot per adegan di Google Flow / Veo atau AI Video Generator pilihanmu.',
      en: 'Yes — review and approve the 14-point blueprint first, then execute per-scene shot prompts in Google Flow / Veo or your chosen AI Video Generator.',
    },
  },
  'mp12-n02': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Struktur hook→problem→demo→manfaat→CTA, script natural, storyboard scene-per-scene, daftar aset, petunjuk voice/SFX, prompt final per scene untuk Agent B, dan checklist klaim/disclosure (teks — bukan video MP4 langsung).',
      en: 'Hook→problem→demo→benefit→CTA structure, natural script, scene-by-scene storyboard, asset list, voice/SFX cues, final per-scene prompts for Agent B, and claim/disclosure checklist (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (Gemini, Claude, atau ChatGPT) terlebih dahulu',
      en: 'AI Planner / Agent A (Gemini, Claude, or ChatGPT) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review klaim produk & disclosure affiliate terlebih dahulu, lalu jalankan prompt per scene di Google Flow / tool video & susun di editor.',
      en: 'Yes — verify product claims and affiliate disclosure first, then run the per-scene prompts in Google Flow / video tool and assemble in your editor.',
    },
  },
  'mp12-ugc-unboxing': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Script video UGC/unboxing, shotlist, arahan keyframes, prompt video per adegan, dan catatan disclosure affiliate/iklan (teks — bukan file video MP4 langsung).',
      en: 'UGC/unboxing video script, shotlist, keyframe cues, per-scene video prompts, and affiliate/ad disclosure notes (text — not an MP4 video directly).',
    },
    targetAiApp: {
      id: 'AI Perencana / Storyboarder (ChatGPT, Gemini, atau Claude)',
      en: 'AI Planner / Storyboarder (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — cek keakuratan detail produk & label iklan, lalu rekam dengan kamera/HP atau jalankan prompt adegan di AI Video Generator.',
      en: 'Yes — check product detail accuracy and ad disclosure, then film on camera/phone or run the scene prompts in an AI Video Generator.',
    },
  },

  // === 3. AUDIO / JINGLE / BGM ===
  'jingle-brand-iklan-kickoff': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Konsep, opsi lirik jingle (dengan penanda struktur [Intro]/[Hook]/[Tagline]), dan prompt gaya musik Bahasa Inggris untuk Google Flow Music (teks — bukan file audio MP3/WAV langsung).',
      en: 'Concept, jingle lyric options (with [Intro]/[Hook]/[Tagline] structure markers), and an English music style prompt for Google Flow Music (text — not an MP3/WAV audio file directly).',
    },
    targetAiApp: {
      id: 'AI Perencana Audio (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Audio Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan lirik dan prompt gaya musik ke Google Flow Music / Suno untuk merender audio jingle, lalu uji pengucapan nama brand.',
      en: 'Yes — paste the lyrics and music style prompt into Google Flow Music / Suno to render the audio, then check brand-name pronunciation.',
    },
  },
  'bgm-podcast-broadcast-kickoff': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: '3 prompt musik instrumental Bahasa Inggris terpisah untuk Google Flow Music (Intro Bumper, Background Loop, Outro) beserta panduan level dB & EQ untuk OBS/CapCut (teks — bukan file audio langsung).',
      en: '3 separate English instrumental prompts for Google Flow Music (Intro Bumper, Background Loop, Outro) plus dB/EQ mixing notes for OBS/CapCut (text — not audio files directly).',
    },
    targetAiApp: {
      id: 'AI Perencana / Audio Director (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner / Audio Director (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan 3 prompt di Google Flow Music / AI Generator Musik untuk menghasilkan trek audio, lalu terapkan setelan dB & EQ di OBS atau CapCut.',
      en: 'Yes — run the 3 prompts in Google Flow Music / AI Music Generator to render the tracks, then apply the dB & EQ settings in OBS or CapCut.',
    },
  },

  // === 4. SPECIALIZED VISUAL SHORTCUTS, RESTORATION, COLORIZATION & THUMBNAILS ===
  'mp12-owner-golden': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt edit pencahayaan golden hour, arahan kontrol colour grade, dan checklist pemeriksaan wajah/bayangan (teks — bukan file foto hasil edit langsung).',
      en: 'Golden-hour lighting edit prompt, color-grade controls, and face/shadow QA checklist (text — not the edited photo file directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt edit ke AI Photo Editor bersama foto aslimu, lalu cek warna kulit dan arah bayangan agar tetap natural.',
      en: 'Yes — paste the edit prompt into an AI Photo Editor with your original photo, then verify natural skin tones and shadow direction.',
    },
  },
  'mp12-owner-xray': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt efek visual gaya X-Ray artistik beserta penjelasan fiksi/non-medis (teks — bukan citra medis dan bukan file gambar langsung).',
      en: 'Artistic X-Ray visual effect prompt plus a fictional/non-medical clarification note (text — not medical imaging and not a rendered image directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt efek visual di AI Photo Editor / Image Generator bersama foto objek referensi, dan tampilkan hanya sebagai karya seni konseptual.',
      en: 'Yes — run the visual effect prompt in an AI Photo Editor / Image Generator with your object reference photo and present it strictly as conceptual art.',
    },
  },
  'mp12-owner-blueprint': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt visual ilustrasi blueprint artistik, arahan layout, dan catatan label ilustratif non-teknis tanpa dimensi rekayasa fiktif (teks — bukan gambar blueprint atau dokumen teknik CAD).',
      en: 'Artistic blueprint illustration prompt, layout direction, and illustrative non-engineering label notes without fabricated dimensions (text — not a rendered image or CAD engineering drawing).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt di AI Photo Editor / Image Generator bersama foto referensi, dan jangan gunakan labelnya sebagai ukuran teknis konstruksi/manufaktur.',
      en: 'Yes — run the prompt in an AI Photo Editor / Image Generator with your reference photo, and never treat its labels as real engineering dimensions.',
    },
  },
  'mp12-owner-restore': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt restorasi foto konservatif dan daftar bagian rekonstruksi yang tidak pasti/spekulatif (teks — bukan file foto hasil restorasi langsung).',
      en: 'Conservative photo restoration prompt plus a list of uncertain/speculative reconstruction areas (text — not the restored photo file directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt restorasi bersama foto arsip ke AI Photo Editor, lalu bandingkan hasil wajah & detail sejarah dengan foto aslinya.',
      en: 'Yes — paste the restoration prompt with your archival photo into an AI Photo Editor, then compare facial and historical details against the original.',
    },
  },
  'mp12-owner-upscale': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt enhancement/upscale resolusi, checklist artefak & keaslian, serta catatan bahwa tidak semua detail hilang dapat dikembalikan (teks — bukan file foto hasil upscale langsung).',
      en: 'Resolution enhancement/upscale prompt, artifact & authenticity checklist, and a disclaimer that not all lost detail can be recovered (text — not the upscaled photo directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt enhancement bersama foto sumber di AI Photo Editor / Upscaler, lalu cek di zoom 100% agar teks/logo tidak berubah.',
      en: 'Yes — run the enhancement prompt with your source photo in an AI Photo Editor / Upscaler, then inspect at 100% zoom so text/logos remain accurate.',
    },
  },
  'mp12-owner-colorize': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt colorization konservatif, indikasi area warna spekulatif (perkiraan bukan fakta historis), dan preserve original checklist (teks — bukan file foto berwarna langsung).',
      en: 'Conservative colorization prompt, speculative color area indicators (estimates rather than historical facts), and a preserve-original checklist (text — not the colorized photo directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan prompt colorization bersama foto hitam-putih di AI Photo Editor, cek keaslian wajah/detail historis, dan nyatakan warna sebagai rekonstruksi perkiraan bila tanpa referensi asli.',
      en: 'Yes — run the colorization prompt with your black-and-white photo in an AI Photo Editor, verify facial/historical fidelity, and label unverified colors as estimates.',
    },
  },
  'mp13-cheat-handwriter': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt eksekusi Bahasa Inggris siap tempel untuk membuat gambar catatan tulisan tangan di atas kertas + pengingat cek ejaan huruf (teks — bukan file gambar langsung; tidak perlu unggah foto).',
      en: 'Ready-to-paste English execution prompt to generate a handwritten-on-paper visual + exact spelling check reminder (text — not a rendered image directly; no photo upload needed).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt Bahasa Inggris ke AI Image Generator (ChatGPT Images, Gemini Image, Ideogram) lalu periksa ejaan setiap kata pada gambar hasil render.',
      en: 'Yes — paste the English prompt into an AI Image Generator (ChatGPT Images, Gemini Image, Ideogram) and verify exact spelling of every word in the rendered image.',
    },
  },
  'mp13-cheat-360view': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Prompt eksekusi Bahasa Inggris siap tempel untuk lembar tampilan 4 sudut 360° (0°, 45°, 90°, 180°) + checklist validasi proporsi & detail tersembunyi (teks — bukan file gambar turnaround langsung).',
      en: 'Ready-to-paste English execution prompt for a 4-angle 360° turnaround sheet (0°, 45°, 90°, 180°) + proportion & unseen-side checklist (text — not the turnaround image directly).',
    },
    targetAiApp: {
      id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan prompt bersama foto referensi objek ke AI Image Generator/Editor, lalu cek konsistensi skala, warna, dan sisi belakang tanpa logo karangan.',
      en: 'Yes — paste the prompt with your object reference photo into an AI Image Generator/Editor, then verify scale, color consistency, and no fabricated back logos.',
    },
  },
  'mp12-poster-ilustratif': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: '3 komposisi poster edukasi/motivasi, prompt visual untuk AI Image Generator dengan negative space tipografi, teks poster singkat, dan langkah finalisasi di Canva/Figma (teks — bukan file poster jadi).',
      en: '3 educational/motivational poster compositions, AI Image Generator prompt with typography negative space, concise poster copy, and Canva/Figma finalization steps (text — not a finished poster file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Art Director (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner / Art Director (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — buat ilustrasi latar di AI Image Generator eksternal, lalu pasang teks poster dan cek keterbacaan di Canva atau Figma.',
      en: 'Yes — generate the background illustration in an external AI Image Generator, then place typography and verify legibility in Canva or Figma.',
    },
  },
  'presentasi-slide-powerpoint-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Draf struktur presentasi & teks ringkas tiap slide, rekomendasi elemen visual, arahan desain (warna/font/layout), dan catatan pembicara (teks/spesifikasi — file PPTX hanya tersedia jika aplikasi AI eksternal yang dipakai mendukung ekspor PPTX).',
      en: 'Structured slide-by-slide presentation draft, visual element recommendations, design specs (colors/fonts/layout), and optional speaker notes (text/spec — direct PPTX export depends on whether your external AI app supports PPTX generation).',
    },
    targetAiApp: {
      id: 'ChatGPT, Gemini, atau Claude (atau AI presentasi yang mendukung ekspor PPTX)',
      en: 'ChatGPT, Gemini, or Claude (or a presentation AI that supports PPTX export)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — verifikasi seluruh fakta & data aktual, lalu pindahkan ke Microsoft PowerPoint, Google Slides, atau Canva (atau unduh & rapikan file PPTX jika aplikasi AI mendukung).',
      en: 'Yes — verify all facts and actual figures, then move into Microsoft PowerPoint, Google Slides, or Canva (or download and polish the PPTX if supported by your AI app).',
    },
  },
  'desain-poster-acara-undangan-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konsep visual acara, susunan teks poster/undangan sesuai hierarki informasi, panduan tata letak zona atas-tengah-bawah untuk Canva/Figma, prompt ilustrasi latar (opsional), dan checklist pengecekan (teks/spesifikasi — bukan file poster PNG/PDF jadi).',
      en: 'Event visual concept, prioritized poster/invitation copy, top-middle-bottom layout guide for Canva/Figma, optional background illustration prompt, and pre-publish QA checklist (text/spec — not a finished PNG/PDF poster file).',
    },
    targetAiApp: {
      id: 'ChatGPT, Gemini, atau Claude (lalu diselesaikan di Canva, Figma, atau AI Image Generator)',
      en: 'ChatGPT, Gemini, or Claude (then finalized in Canva, Figma, or an AI Image Generator)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tata teks detail (nama pembicara, tanggal, lokasi, kontak, QR/logo) di Canva atau Figma agar 100% bebas salah eja, lalu cek keterbacaan di layar HP maupun cetak.',
      en: 'Yes — typeset exact event details (speaker names, date, venue, contact, QR/logos) in Canva or Figma to avoid AI spelling errors, then check mobile and print legibility.',
    },
  },
  'mp12-n01': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: '3 konsep thumbnail YouTube yang berbeda (tata letak, subjek/ekspresi, teks overlay singkat, palet warna) beserta prompt visual siap pakai (teks — bukan file gambar thumbnail PNG/JPG jadi).',
      en: '3 distinct YouTube thumbnail concepts (layout, subject/expression, short overlay text, color palette) plus ready-to-use visual prompts (text — not final PNG/JPG thumbnail files).',
    },
    targetAiApp: {
      id: 'AI Perencana / Creative Director (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner / Creative Director (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — buat visual di AI Image Generator atau foto asli, lalu susun teks overlay besar di Canva/Photoshop dan cek keterbacaan pada ukuran kecil di HP.',
      en: 'Yes — create the base visual in an AI Image Generator or from real photos, add large overlay text in Canva/Photoshop, and test legibility at mobile thumbnail size.',
    },
  },

  // === 5. CONTENT PLANNING & REPURPOSING ===
  'kalender-konten-30-hari-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Definisi 4 pilar konten (beserta persentase porsi) dan tabel kalender editorial 30 baris siap salin ke Notion/Google Sheets (teks/tabel).',
      en: '4 content pillar definitions (with percentage mix) and a 30-row editorial calendar table ready to copy into Notion/Google Sheets (text/table).',
    },
    targetAiApp: {
      id: 'AI Perencana Konten (ChatGPT, Gemini, atau Claude)',
      en: 'AI Content Planner (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — salin tabel 30 hari ke Notion atau Google Sheets, sesuaikan tanggal promo/event aktual, lalu produksi konten per baris.',
      en: 'Yes — paste the 30-day table into Notion or Google Sheets, align with real campaign dates, and produce each row.',
    },
  },
  'mp12-strategi-sosmed': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Dokumen strategi kanal media sosial berisi persona, peran tiap kanal, pilar editorial, frekuensi tayang (cadence), KPI, dan asumsi eksplisit (teks).',
      en: 'Social media channel strategy document covering personas, channel roles, editorial pillars, posting cadence, KPIs, and explicit assumptions (text).',
    },
    targetAiApp: {
      id: 'AI Strategis Media Sosial (ChatGPT, Gemini, atau Claude)',
      en: 'AI Social Media Strategist (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — sesuaikan frekuensi dan KPI dengan kapasitas tim aktual sebelum diturunkan ke kalender konten bulanan.',
      en: 'Yes — adjust posting cadence and KPIs to match real team capacity before turning them into a monthly content calendar.',
    },
  },
  'mp12-bundle-konten': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Content matrix multikanal, variasi format konten, opsi CTA, dan checklist bukti produk serta perizinan (teks/tabel).',
      en: 'Multi-channel content matrix, format variations, CTA options, and product-proof & permissions checklist (text/table).',
    },
    targetAiApp: {
      id: 'AI Perencana Konten (ChatGPT, Gemini, atau Claude)',
      en: 'AI Content Planner (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pilih ide prioritas, pastikan bukti/izin aset tersedia, lalu kembangkan menjadi naskah atau desain per kanal.',
      en: 'Yes — pick priority ideas, verify proof/asset permissions, then turn each into final channel copy or visuals.',
    },
  },
  'repurposing-1-jadi-10-kickoff': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: '10 draf aset konten multikanal dari 1 materi utama: 3 skrip video pendek 30 detik, 2 kerangka carousel 6 slide, 2 postingan LinkedIn, 2 utas Threads, dan 1 draf email newsletter (teks siap sunting).',
      en: '10 multi-channel content drafts from 1 core piece: 3 short-video scripts (30s), 2 6-slide carousel outlines, 2 LinkedIn insight posts, 2 Threads discussions, and 1 newsletter draft (editable text).',
    },
    targetAiApp: {
      id: 'AI Penulis / Content Repurposer (ChatGPT, Claude, atau Gemini)',
      en: 'AI Writer / Content Repurposer (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tinjau akurasi poin sumber, sunting gaya bahasa tiap kanal, lalu tata desain carousel atau rekam video secara terpisah.',
      en: 'Yes — check accuracy against your source material, refine per-channel tone, and produce carousel designs or video recordings separately.',
    },
  },

  // === 6. PRESENTATIONS & PITCHING (distinct deliverables within same guide!) ===
  'pitch-deck-investor-10-slide-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Struktur & naskah 10 slide pitch deck investor (action title, maks 3 poin/slide, rekomendasi grafik/visual, dan speaker notes — teks, bukan file PPTX final).',
      en: '10-slide investor pitch deck structure & copy (action titles, max 3 bullets/slide, chart/visual cues, and speaker notes — text, not a final PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT)',
      en: 'AI Planner (Gemini, Claude, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — susun visual slide di Gamma, Google Slides, atau PowerPoint dan verifikasi ulang seluruh angka traksi & proyeksi.',
      en: 'Yes — build the visual slides in Gamma, Google Slides, or PowerPoint and double-check all traction and financial numbers.',
    },
  },
  'mp12-creative-pitch-research': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Laporan riset mendalam untuk creative pitch berisi topik kritis, bukti & sumber terkini, dampak pada strategi kreatif, dan outline deck awal (teks riset — bukan file presentasi jadi).',
      en: 'Deep research brief for a creative pitch covering critical topics, current evidence & sources, creative strategy implications, and initial deck outline (research text — not a finished slide file).',
    },
    targetAiApp: {
      id: 'AI Riset Web (Perplexity, Gemini, atau ChatGPT dengan pencarian web aktif)',
      en: 'Web-enabled AI Research tool (Perplexity, Gemini, or ChatGPT with live web search)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — verifikasi seluruh sumber & data terkini sebelum digunakan sebagai bahan menyusun naskah slide pitch.',
      en: 'Yes — verify all sources and current statistics before using them to write your pitch slides.',
    },
  },
  'mp12-simulasi-investor': {
    deliverableType: 'qa-review',
    expectedOutput: {
      id: 'Simulasi sesi tanya-jawab investor berisi urutan pertanyaan kritis, evaluasi kualitas jawabanmu, pemetaan area bukti yang masih lemah, dan saran revisi narasi (teks latihan — bukan slide presentasi).',
      en: 'Investor Q&A simulation with sequenced tough questions, evaluation of your answers, evidence-gap detection, and narrative revision advice (practice text — not presentation slides).',
    },
    targetAiApp: {
      id: 'AI Mitra Simulasi (Claude, ChatGPT, atau Gemini)',
      en: 'AI Simulation Partner (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: false,
    followUpStageNote: {
      id: 'Tidak wajib alat eksternal — lanjutkan tanya-jawab interaktif di chat yang sama, lalu gunakan catatan kelemahan bukti untuk memperkuat pitch deck-mu.',
      en: 'No external tool required — continue the interactive Q&A in the same chat, then use the evidence-gap notes to strengthen your pitch deck.',
    },
  },
  'mp12-deck-dokumen': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Konversi dokumen bisnis menjadi slide-by-slide outline, pesan inti (key message), bukti pendukung, catatan visual, dan daftar pertanyaan terbuka (teks — bukan file PPTX final).',
      en: 'Business document converted into a slide-by-slide outline, key messages, supporting proof, visual notes, and open questions (text — not a final PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Claude, Gemini, atau ChatGPT)',
      en: 'AI Planner (Claude, Gemini, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan kerangka slide ke Google Slides, PowerPoint, atau Gamma dan lengkapi jawaban atas pertanyaan terbuka sebelum dipresentasikan.',
      en: 'Yes — move the outline into Google Slides, PowerPoint, or Gamma and resolve open questions before presenting.',
    },
  },
  'proposal-tender-klien-b2b-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Kerangka & narasi 8 slide proposal, saran tabel/diagram linimasa, dan draf email pengantar (teks — bukan file PPTX final).',
      en: '8-slide proposal outline & narrative, timeline table/diagram suggestions, and cover email draft (text — not a final PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Penulis (Claude, ChatGPT, atau Gemini)',
      en: 'AI Planner / Writer (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan narasi dan desain slide ke Google Slides, PowerPoint, atau Pitch, lalu verifikasi angka harga & jadwal sebelum dikirim.',
      en: 'Yes — build the visual slides in Google Slides, PowerPoint, or Pitch and verify pricing and timeline figures before sending.',
    },
  },
  'deck-peluncuran-produk-baru-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Rincian 9 slide deck peluncuran produk (judul, manfaat singkat, arahan mockup/foto, naskah presentasi) dan tabel perbandingan Cara Lama vs Produk Baru (teks — bukan file presentasi final).',
      en: '9-slide product launch deck breakdown (titles, benefits, mockup/photo cues, speaker script) plus an Old Way vs New Product comparison table (text — not a final slide deck file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT)',
      en: 'AI Planner (Gemini, Claude, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — rancang visual slide di Figma, Canva, atau Gamma dan masukkan foto/screenshot produk asli.',
      en: 'Yes — build the visual deck in Figma, Canva, or Gamma using your real product photos or screenshots.',
    },
  },
  'company-profile-sales-deck-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Struktur & naskah Company Profile 8 slide siap tata letak beserta arahan visual tiap halaman (teks — bukan file PDF/PPTX jadi).',
      en: 'Layout-ready 8-slide Company Profile structure, copy, and visual direction (text — not a final PDF/PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Penulis (Gemini, ChatGPT, atau Claude)',
      en: 'AI Planner / Writer (Gemini, ChatGPT, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tata visual di Canva atau Google Slides lalu lengkapi dengan logo, portofolio nyata, dan kontak resmi.',
      en: 'Yes — design the layout in Canva or Google Slides and insert official logos, real portfolio proof, and contact details.',
    },
  },
  'slide-mengajar-interaktif-kurmer-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Rincian 10 slide mengajar interaktif (judul, teks layar ringkas, ide diagram/ilustrasi, pertanyaan pemantik, dan catatan mengajar — teks, bukan file PPTX final).',
      en: '10-slide interactive teaching deck breakdown (titles, concise screen text, diagram ideas, discussion prompts, and teacher notes — text, not a final PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Asisten Ajar (Gemini, NotebookLM, atau ChatGPT)',
      en: 'AI Planner / Teaching Assistant (Gemini, NotebookLM, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — susun visual slide di Gamma, Canva Education, atau Google Slides dan cek kesesuaiannya dengan capaian pembelajaran kelas.',
      en: 'Yes — build the visual slides in Gamma, Canva Education, or Google Slides and verify curriculum alignment.',
    },
  },
  'deck-pelatihan-workshop-sop-kickoff': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Rincian 8 slide pelatihan/SOP (judul, poin utama, ide diagram alur/tabel Do & Don’t, catatan fasilitator) dan 2 skenario roleplay kasus nyata (teks — bukan file presentasi final).',
      en: '8-slide training/SOP breakdown (titles, key points, flowchart/Do & Don’t cues, facilitator notes) plus 2 realistic roleplay case scenarios (text — not a final slide deck file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, NotebookLM, atau Claude)',
      en: 'AI Planner (Gemini, NotebookLM, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan ke Google Slides atau PowerPoint dan validasi isi SOP dengan kebijakan internal perusahaan.',
      en: 'Yes — move into Google Slides or PowerPoint and validate SOP rules against internal company policy.',
    },
  },

  // === 7. VIBE CODING, WEB, UI/UX, BOT, APPS SCRIPT & DEPLOYMENT ===
  'vibe-kickoff-agent-a': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Dokumen perencanaan Agent A (ringkasan PRD, arsitektur, pembagian fase kerja, dan gerbang persetujuan Owner) sebelum menyusun prompt eksekusi plain text untuk Agent B (bukan kode aplikasi jadi dalam 1 klik).',
      en: 'Agent A planning package (PRD summary, architecture, phased work plan, and Owner approval gate) before generating plain-text execution prompts for Agent B (not a one-click finished app).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner / Agent A (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review dan setujui rencana Agent A terlebih dahulu, minta prompt plain text per fase, lalu jalankan di AI Coding / Agent B (Antigravity, Codex, atau Claude Code).',
      en: 'Yes — review and approve Agent A’s plan first, request phased plain-text prompts, then run them in your AI Coding tool / Agent B (Antigravity, Codex, or Claude Code).',
    },
  },
  'vibe-audit-prd-gap': {
    deliverableType: 'qa-review',
    expectedOutput: {
      id: 'Laporan audit spesifikasi/PRD berisi celah logika, edge cases, risiko keamanan/UX, dan daftar pertanyaan klarifikasi sebelum approval (dokumen review — bukan kode).',
      en: 'PRD/specification audit report listing logic gaps, edge cases, security/UX risks, and pre-approval clarifying questions (review document — not code).',
    },
    targetAiApp: {
      id: 'AI Reviewer Teknis / Agent A (Claude, ChatGPT, atau Gemini)',
      en: 'AI Technical Reviewer / Agent A (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — perbaiki spesifikasi berdasarkan temuan audit yang disetujui sebelum menyerahkan prompt implementasi ke AI Coding.',
      en: 'Yes — refine your specification based on the approved audit findings before handing off implementation prompts to an AI Coding tool.',
    },
  },
  'vibe-qa-acceptance-checklist': {
    deliverableType: 'qa-review',
    expectedOutput: {
      id: 'Daftar checklist targeted QA & skenario uji penerimaan (acceptance testing) untuk fitur yang baru selesai dibangun pada perangkat target (dokumen QA — bukan kode baru).',
      en: 'Targeted QA checklist and acceptance test scenarios for newly built features on your target devices (QA document — not new code).',
    },
    targetAiApp: {
      id: 'AI QA Reviewer / Agent A (Claude, ChatGPT, atau Gemini)',
      en: 'AI QA Reviewer / Agent A (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan setiap poin pengujian secara nyata di browser/perangkat target dan laporkan defect yang ditemukan kembali ke Agent A/Coding.',
      en: 'Yes — execute each test case in your real browser/target device and feed any discovered defects back into Agent A/Coding.',
    },
  },
  'mp12-python-csv': {
    deliverableType: 'code-prototype',
    expectedOutput: {
      id: 'Requirement ringkas, pseudocode, acceptance criteria, dan rancangan/kode skrip Python untuk analisis CSV (perlu dijalankan dan diuji di lingkungan Python lokalmu).',
      en: 'Concise requirements, pseudocode, acceptance criteria, and Python CSV-analysis script design/code (must be run and tested in your local Python environment).',
    },
    targetAiApp: {
      id: 'AI Asisten Coding (ChatGPT, Claude, Gemini, atau Codex)',
      en: 'AI Coding Assistant (ChatGPT, Claude, Gemini, or Codex)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan skrip pada salinan file CSV (bukan data produksi asli), cek hasil hitung, dan verifikasi edge cases kolom kosong.',
      en: 'Yes — run the script on a copy of your CSV file (never raw production data), inspect calculated outputs, and test empty-column edge cases.',
    },
  },
  'mp12-validasi-password': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Spesifikasi aturan validasi password, daftar edge cases, test cases terstruktur, dan catatan handoff untuk developer (spesifikasi teknis — bukan implementasi auth produksi lengkap).',
      en: 'Password validation rule specification, edge cases, structured test cases, and developer handoff notes (technical spec — not a complete production auth implementation).',
    },
    targetAiApp: {
      id: 'AI Perencana / Arsitek Teknis (Claude, ChatGPT, atau Gemini)',
      en: 'AI Planner / Technical Architect (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — teruskan spesifikasi dan test cases ini ke developer atau AI Coding untuk diimplementasikan dan diuji di front-end & back-end.',
      en: 'Yes — hand this spec and test cases to your developer or AI Coding tool for front-end & back-end implementation and testing.',
    },
  },
  'mp12-kontrak-api': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Dokumen API contract REST (endpoint, metode, contoh request/response JSON, status error, security checklist, dan acceptance criteria — spesifikasi, bukan server backend berjalan).',
      en: 'REST API contract document (endpoints, methods, JSON request/response examples, error statuses, security checklist, and acceptance criteria — specification, not a running backend server).',
    },
    targetAiApp: {
      id: 'AI Arsitek Backend / Agent A (Claude, ChatGPT, atau Gemini)',
      en: 'AI Backend Architect / Agent A (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review kontrak endpoint bersama tim/Owner sebelum diserahkan ke AI Coding untuk membangun server dan uji endpoint.',
      en: 'Yes — review the endpoint contract with your team/Owner before handing it off to an AI Coding tool to build and test the server.',
    },
  },
  'mp12-sql': {
    deliverableType: 'code-prototype',
    expectedOutput: {
      id: 'ERD ringkas, definisi kolom PK/FK, query SQL terparameterisasi (parameterized), rekomendasi indeks, dan skenario uji edge-case (skema & query — tidak langsung mengubah database produksi).',
      en: 'Concise ERD, PK/FK column definitions, parameterized SQL queries, index recommendations, and edge-case tests (schema & queries — does not alter a live database automatically).',
    },
    targetAiApp: {
      id: 'AI Arsitek Database / Coding (Claude, ChatGPT, atau Gemini)',
      en: 'AI Database Architect / Coding Assistant (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — uji skema dan query SQL terlebih dahulu di database lokal/staging dengan data uji sebelum diterapkan ke produksi.',
      en: 'Yes — test the SQL schema and queries on a local/staging database with sample data before applying to production.',
    },
  },
  'mp12-debugging': {
    deliverableType: 'qa-review',
    expectedOutput: {
      id: 'Ringkasan defect berbasis reproduksi, hipotesis akar penyebab, usulan perbaikan minimal (minimal fix), targeted test, dan analisis risiko regresi (diagnosis & rencana fix — perlu diterapkan & diuji di kode).',
      en: 'Reproduction-based defect summary, root-cause hypotheses, minimal fix proposal, targeted test plan, and regression risk analysis (diagnosis & fix plan — must be applied and verified in code).',
    },
    targetAiApp: {
      id: 'AI Debugging Reviewer (Claude, ChatGPT, Gemini, atau AI Coding IDE)',
      en: 'AI Debugging Reviewer (Claude, ChatGPT, Gemini, or AI Coding IDE)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — terapkan perbaikan minimal di editor/AI Coding, jalankan targeted test, dan pastikan alur lain tidak mengalami regresi.',
      en: 'Yes — apply the minimal fix in your code editor/AI Coding tool, run the targeted test, and verify no regressions occurred.',
    },
  },
  'vibe-single-kickoff': {
    deliverableType: 'code-prototype',
    expectedOutput: {
      id: 'Rencana ringkas diikuti kode prototipe aplikasi/web sederhana dalam satu sesi AI Coding/Canvas (prototipe awal — bukan sistem produksi tanpa pengujian).',
      en: 'Short plan followed by an initial web/app prototype codebase in one AI Coding/Canvas session (early prototype — not a verified production system).',
    },
    targetAiApp: {
      id: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, ChatGPT, Antigravity, atau Codex)',
      en: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, ChatGPT, Antigravity, or Codex)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan pratinjau aplikasi di desktop & HP, uji setiap tombol/input, lalu gunakan instruksi iterasi terarah bila ada yang perlu diperbaiki.',
      en: 'Yes — preview the app on desktop & mobile, test every button/input, and run targeted polish iterations for any issues found.',
    },
  },
  'vibe-single-polish': {
    deliverableType: 'code-prototype',
    expectedOutput: {
      id: 'Perbaikan kode terarah HANYA pada bagian bermasalah tanpa menulis ulang fitur lain yang sudah berjalan (revisi kode bertahap).',
      en: 'Targeted code patch scoped ONLY to the reported issue without rewriting unrelated working features (incremental code revision).',
    },
    targetAiApp: {
      id: 'AI Coding / Canvas yang sama dengan sesi prototipemu',
      en: 'The same AI Coding / Canvas session holding your prototype',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — uji ulang bagian yang diperbaiki serta pastikan fitur lama tetap berfungsi normal.',
      en: 'Yes — re-test the patched behavior and verify previously working features remain intact.',
    },
  },
  'website-portofolio-cv-interaktif-kickoff': {
    deliverableType: 'code-prototype',
    expectedOutput: {
      id: 'Kode prototipe website portofolio & CV interaktif statis (React + Tailwind CSS) siap dijalankan di pratinjau (bukan situs online live sebelum di-deploy).',
      en: 'Static interactive portfolio & CV website prototype code (React + Tailwind CSS) ready to preview (not a live public site until deployed).',
    },
    targetAiApp: {
      id: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, Antigravity, atau Lovable)',
      en: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, Antigravity, or Lovable)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — ganti konten contoh dengan portofolio & kontak aslimu, uji tampilan HP, lalu deploy ke Vercel/Netlify bila ingin tayang online.',
      en: 'Yes — replace placeholders with your real portfolio & contacts, test on mobile, then deploy to Vercel/Netlify to go live.',
    },
  },
  'mp12-web-landing': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Blueprint landing page statis berisi struktur section, content outline, spesifikasi layout responsif, prompt eksekusi coding, dan checklist QA (perencanaan & prompt — bukan halaman web jadi langsung).',
      en: 'Static landing page blueprint with section structure, content outline, responsive layout spec, coding execution prompt, and QA checklist (plan & prompt — not a finished webpage directly).',
    },
    targetAiApp: {
      id: 'AI Perencana Web (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Web Planner (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review struktur & copy landing page terlebih dahulu, lalu jalankan prompt eksekusinya di AI Coding / Web Builder (v0, Lovable, Antigravity, atau Claude Artifacts).',
      en: 'Yes — review the section structure and copy first, then execute the prompt in an AI Coding / Web Builder (v0, Lovable, Antigravity, or Claude Artifacts).',
    },
  },
  'katalog-mobile-whatsapp-kickoff': {
    deliverableType: 'code-prototype',
    expectedOutput: {
      id: 'Kode prototipe web katalog produk mobile-first (React + Tailwind CSS) dengan keranjang & tautan order WhatsApp siap uji pratinjau (bukan toko online live sebelum di-deploy).',
      en: 'Mobile-first product catalog web prototype code (React + Tailwind CSS) with cart & WhatsApp order links ready to preview (not a live storefront until deployed).',
    },
    targetAiApp: {
      id: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, Antigravity, atau Lovable)',
      en: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, Antigravity, or Lovable)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — cek daftar harga, nomor WhatsApp tujuan, dan uji pesan order otomatis di layar HP sebelum dipublikasikan.',
      en: 'Yes — verify product prices, WhatsApp destination number, and test the pre-filled order message on a phone screen before publishing.',
    },
  },
  'uiux-universal-website-aplikasi-kickoff': {
    deliverableType: 'ui-spec',
    expectedOutput: {
      id: 'Ringkasan audit/strategi UX terstruktur, spesifikasi tampilan/hierarki siap approval, dan (setelah kamu setujui) prompt plain text untuk AI Desain UI (teks spesifikasi — bukan desain visual final langsung).',
      en: 'Structured UX audit/strategy summary, approval-ready layout/hierarchy spec, and (once approved) a plain-text prompt for an AI UI tool (spec text — not final visual screens directly).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner / Agent A (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — setujui strategi & spesifikasi UX dari Agent A, lalu tempel prompt plain text-nya ke Google Stitch, v0, Lovable, atau AI Coding untuk menghasilkan tampilan UI.',
      en: 'Yes — approve Agent A’s UX strategy & spec, then paste the plain-text prompt into Google Stitch, v0, Lovable, or an AI Coding tool to render the UI.',
    },
  },
  'redesign-dashboard-saas-kickoff': {
    deliverableType: 'ui-spec',
    expectedOutput: {
      id: 'Spesifikasi UI dashboard SaaS siap pakai (arsitektur informasi, hierarki KPI, komponen tabel/grafik, dan panduan gaya) untuk diteruskan ke Google Stitch / v0 / Lovable (teks spesifikasi — bukan mockup/kode final langsung).',
      en: 'Ready-to-use SaaS dashboard UI specification (information architecture, KPI hierarchy, table/chart components, and styling rules) for Google Stitch / v0 / Lovable (spec text — not final visual screens directly).',
    },
    targetAiApp: {
      id: 'AI Perencana UI/UX (ChatGPT, Gemini, atau Claude) atau langsung AI Desain UI (Google Stitch, v0, Lovable)',
      en: 'AI UI/UX Planner (ChatGPT, Gemini, or Claude) or directly in an AI UI Builder (Google Stitch, v0, Lovable)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan spesifikasi di Google Stitch, v0, atau Lovable lalu cek keterbacaan tabel dan layout di layar desktop & mobile.',
      en: 'Yes — run the specification in Google Stitch, v0, or Lovable, then verify table readability and layout on desktop & mobile.',
    },
  },
  'audit-upgrade-checkout-kickoff': {
    deliverableType: 'ui-spec',
    expectedOutput: {
      id: 'Analisis friksi halaman checkout, rekomendasi redesign CRO langkah demi langkah, spesifikasi komponen form & trust signals (teks spesifikasi/audit — bukan halaman checkout live).',
      en: 'Checkout friction audit, step-by-step CRO redesign recommendations, and form/trust-signal component specs (audit/spec text — not a live checkout page).',
    },
    targetAiApp: {
      id: 'AI UX/CRO Reviewer (Claude, ChatGPT, atau Gemini)',
      en: 'AI UX/CRO Reviewer (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — implementasikan perubahan desain di Figma / Google Stitch / v0 / kode toko, lalu uji alur pembayaran di perangkat mobile.',
      en: 'Yes — implement the redesign in Figma / Google Stitch / v0 / storefront code, then test the full payment flow on mobile.',
    },
  },
  'mp12-n03': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Dokumen discovery & arsitektur Chatbot Telegram (user stories, command/menu flow, state transition, penanganan error/timeout, batas akses/keamanan, dan handoff prompt untuk Agent B — bukan bot aktif berjalan).',
      en: 'Telegram Chatbot discovery & architecture document (user stories, command/menu flows, state transitions, error/timeout rules, access/security boundaries, and Agent B handoff — not a live running bot).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (Claude, ChatGPT, atau Gemini) terlebih dahulu',
      en: 'AI Planner / Agent A (Claude, ChatGPT, or Gemini) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — setujui spesifikasi & batas keamanan bot terlebih dahulu, lalu serahkan prompt eksekusi ke AI Coding (Agent B) dan uji bot memakai token BotFather di environment aman.',
      en: 'Yes — approve the bot spec and security boundaries first, then hand execution prompts to an AI Coding tool (Agent B) and test with BotFather credentials in a secure environment.',
    },
  },
  'mp12-n04': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Spesifikasi arsitektur Google Apps Script + Dashboard Web App (skema Google Sheets, alur baca/tulis, kontrol akses role, KPI/grafik, dan paket handoff untuk Agent B — bukan Web App terpasang otomatis).',
      en: 'Google Apps Script + Web App Dashboard architecture spec (Google Sheets schema, read/write flow, role access controls, KPI/charts, and Agent B handoff — not an auto-deployed Web App).',
    },
    targetAiApp: {
      id: 'AI Perencana / Agent A (ChatGPT, Gemini, atau Claude) terlebih dahulu',
      en: 'AI Planner / Agent A (ChatGPT, Gemini, or Claude) first',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — review skema sheet & hak akses dulu, lalu generate & pasang skrip di editor Google Apps Script (Extensions → Apps Script) serta uji deploy Web App.',
      en: 'Yes — review the sheet schema and access rules first, then generate & paste the script into Google Apps Script (Extensions → Apps Script) and test the Web App deployment.',
    },
  },
  'mp12-n05': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Panduan deployment website statis langkah demi langkah (persiapan repository, perintah build lokal, konfigurasi output directory & env non-rahasia, dan cek pasca-deploy — teks panduan, tidak otomatis men-deploy).',
      en: 'Step-by-step static website deployment guide (repository prep, local build commands, output directory & non-secret env config, and post-deploy checks — guide text, does not auto-deploy).',
    },
    targetAiApp: {
      id: 'AI Mentor Deployment (ChatGPT, Gemini, atau Claude)',
      en: 'AI Deployment Mentor (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jalankan perintah build lokal secara manual, hubungkan repository di dashboard Vercel/Netlify, dan uji URL publik setelah tayang.',
      en: 'Yes — run the local build manually, connect your repository in Vercel/Netlify, and verify the live public URL after deployment.',
    },
  },
  'mp12-n06': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Draf awal Privacy Policy & kebijakan aplikasi berlabel DRAFT FOR LEGAL REVIEW beserta daftar gap sistem dan pertanyaan legal (draf teks — bukan nasihat hukum final).',
      en: 'Initial Privacy Policy & app policy draft labeled DRAFT FOR LEGAL REVIEW plus a system-gap and legal-questions list (text draft — not final legal advice).',
    },
    targetAiApp: {
      id: 'AI Penulis Draf Kebijakan (ChatGPT, Claude, atau Gemini)',
      en: 'AI Policy Draft Writer (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — wajib ditinjau bersama penasihat hukum/compliance sesuai yurisdiksi dan praktik pengolahan data aktual sebelum dipublikasikan.',
      en: 'Yes — must be reviewed by qualified legal/compliance counsel against your jurisdiction and real data practices before publication.',
    },
  },

  // === 8. SPECIALIZED EXCEL, ACCOUNTING & FINANCE PROMPTS ===
  'mp12-excel-formula-mentor': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Rumus Excel/Sheets siap salin, penjelasan langkah kerja (walkthrough), contoh input-output, dan penanganan edge cases seperti #N/A serta separator koma/titik koma lokal (teks — bukan file .xlsx).',
      en: 'Ready-to-paste Excel/Sheets formula, step-by-step walkthrough, input-output example, and edge-case handling such as #N/A and local delimiter syntax (text — not an .xlsx file).',
    },
    targetAiApp: {
      id: 'AI Mentor Spreadsheet (ChatGPT, Gemini, atau Claude)',
      en: 'AI Spreadsheet Mentor (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tempelkan rumus ke sel Excel/Google Sheets milikmu, sesuaikan separator (, atau ;), dan uji dengan 2–3 baris data nyata.',
      en: 'Yes — paste the formula into your Excel/Google Sheets cell, adjust delimiter (, or ;), and test against 2–3 real rows.',
    },
  },
  'mp12-glosarium-finance': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Penjelasan istilah keuangan dengan bahasa sederhana, rumus dasar, ilustrasi angka berlabel simulasi, dan daftar kesalahan pemahaman umum (materi belajar teks).',
      en: 'Plain-language financial term explanations, core formulas, clearly labeled simulated number examples, and common misconceptions (learning text).',
    },
    targetAiApp: {
      id: 'AI Tutor Keuangan (ChatGPT, Gemini, atau Claude)',
      en: 'AI Finance Tutor (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: false,
    followUpStageNote: {
      id: 'Tidak wajib alat eksternal — baca dan simpan sebagai catatan belajar, lalu tanyakan contoh lanjutan bila masih ada istilah yang kurang jelas.',
      en: 'No external tool required — read and save as study notes, and ask follow-up questions in the same chat if any concept needs clarification.',
    },
  },
  'mp12-f01': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Usulan mapping akun, tabel Jurnal Umum (debit/kredit), Buku Besar, Neraca Saldo dengan cek total debit = kredit, serta daftar transaksi ambigu/UNVERIFIED siap salin ke Excel/Sheets (tabel teks — bukan file .xlsx final).',
      en: 'Account mapping proposal, General Journal (debit/credit), Ledger, Trial Balance with debit = credit check, and ambiguous/UNVERIFIED transaction flags ready for Excel/Sheets (text tables — not a final .xlsx file).',
    },
    targetAiApp: {
      id: 'AI Analis Akuntansi (ChatGPT, Claude, atau Gemini)',
      en: 'AI Accounting Analyst (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan tabel ke Excel/Google Sheets, konfirmasi transaksi ambigu/selisih, dan review bersama akuntan/pembuku sebelum dipakai untuk pelaporan resmi.',
      en: 'Yes — transfer the tables into Excel/Google Sheets, resolve flagged ambiguities/differences, and review with an accountant before official reporting.',
    },
  },
  'mp12-f02': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Daftar input & mapping akun, tabel Laba Rugi, Neraca (cek Aset = Liabilitas + Ekuitas), dan Arus Kas terintegrasi beserta status verifikasi/selisih (tabel teks — bukan laporan keuangan teraudit).',
      en: 'Input & account mapping list, integrated Income Statement, Balance Sheet (Assets = Liabilities + Equity check), and Cash Flow tables with verification flags (text tables — not an audited financial statement).',
    },
    targetAiApp: {
      id: 'AI Analis Akuntansi (ChatGPT, Claude, atau Gemini)',
      en: 'AI Accounting Analyst (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — salin ke Excel/Sheets, periksa setiap rumus subtotal dan keseimbangan neraca, lalu validasi dengan bukti transaksi asli.',
      en: 'Yes — move into Excel/Sheets, verify every subtotal formula and balance-sheet check, and validate against primary transaction records.',
    },
  },
  'mp12-f03': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Tabel rekonsiliasi bank berbasis bukti (MATCHED, POTENTIAL MATCH, UNMATCHED, DUPLICATE), ringkasan saldo awal–akhir, daftar biaya bank/selisih, dan langkah review manual (tabel teks).',
      en: 'Evidence-based bank reconciliation table (MATCHED, POTENTIAL MATCH, UNMATCHED, DUPLICATE), opening–closing balance summary, bank-fee/variance list, and manual review steps (text tables).',
    },
    targetAiApp: {
      id: 'AI Analis Rekonsiliasi (ChatGPT, Claude, atau Gemini)',
      en: 'AI Reconciliation Analyst (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tinjau secara manual seluruh baris POTENTIAL MATCH dan UNMATCHED terhadap mutasi bank asli sebelum membuat jurnal koreksi.',
      en: 'Yes — manually verify all POTENTIAL MATCH and UNMATCHED rows against original bank statements before posting adjusting entries.',
    },
  },
  'mp12-f04': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Definisi maks 8 KPI keuangan + rumus Excel/Sheets, skema sheet data mentah & kalkulasi, tata letak dashboard, aturan quality checks, dan insight berbasis dataset (spesifikasi & rumus — bukan dashboard live).',
      en: 'Up to 8 financial KPI definitions + Excel/Sheets formulas, raw-data & calculation sheet schema, dashboard layout, quality-check rules, and dataset-grounded insights (spec & formulas — not a live dashboard).',
    },
    targetAiApp: {
      id: 'AI Analis FP&A (ChatGPT, Claude, atau Gemini)',
      en: 'AI FP&A Analyst (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — bangun sheet data, rumus KPI, dan grafik di Excel, Google Sheets, atau Looker Studio sesuai spesifikasi ini lalu uji penanganan pembagi nol.',
      en: 'Yes — build the data sheets, KPI formulas, and charts in Excel, Google Sheets, or Looker Studio from this spec and test divide-by-zero guards.',
    },
  },
  'mp12-f06': {
    deliverableType: 'spreadsheet-spec',
    expectedOutput: {
      id: 'Tabel umur piutang/hutang (ageing bucket 0–>90 hari), daftar prioritas penagihan & pembayaran, proyeksi kas sederhana berdasarkan jatuh tempo, rumus spreadsheet, dan warning data tanpa due date (tabel teks).',
      en: 'AR/AP ageing bucket table (current to >90 days), collection & payment priority list, due-date cash projection, spreadsheet formulas, and missing-due-date warnings (text tables).',
    },
    targetAiApp: {
      id: 'AI Analis AR/AP (ChatGPT, Claude, atau Gemini)',
      en: 'AI AR/AP Analyst (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan rumus ke Excel/Sheets, lengkapi invoice tanpa tanggal jatuh tempo, dan lakukan tindak lanjut penagihan secara manual.',
      en: 'Yes — move the formulas into Excel/Sheets, fill in any missing due dates, and follow up on overdue invoices manually.',
    },
  },

  // === 9. OPERATIONAL, SOP, HR, CONTRACT, COMPLIANCE & PRODUCTIVITY (each distinct!) ===
  'mp12-sop-operasional': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Draf dokumen SOP operasional terstruktur (tujuan, cakupan, prasyarat, langkah/checklist, alur eskalasi, bukti kerja, dan nomor versi — teks siap tinjau).',
      en: 'Structured operational SOP draft (purpose, scope, prerequisites, step checklist, escalation path, proof of work, and document version — review-ready text).',
    },
    targetAiApp: {
      id: 'AI Penulis SOP / Operasional (ChatGPT, Claude, atau Gemini)',
      en: 'AI SOP / Operations Writer (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — uji alur langkah bersama tim lapangan, perbaiki detail peran/eskalasi, lalu simpan versi resmi di Google Docs atau Notion.',
      en: 'Yes — walk through the steps with your operations team, adjust roles/escalations, and store the approved version in Google Docs or Notion.',
    },
  },
  'mp12-review-kontrak': {
    deliverableType: 'qa-review',
    expectedOutput: {
      id: 'Ringkasan isi kontrak, matriks kewajiban para pihak, pemetaan klausul berisiko, dan daftar pertanyaan spesifik untuk penasihat hukum (analisis teks awal — bukan nasihat hukum final).',
      en: 'Contract summary, party-obligation matrix, risk-clause mapping, and specific questions for legal counsel (initial text review — not final legal advice).',
    },
    targetAiApp: {
      id: 'AI Analis Dokumen (Claude, ChatGPT, atau Gemini)',
      en: 'AI Document Analyst (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — jangan tanda tangani kontrak hanya berdasarkan ringkasan AI; konsultasikan poin risiko dan daftar pertanyaan tersebut dengan penasihat hukum.',
      en: 'Yes — never sign a contract based solely on an AI summary; review the flagged risks and questions with qualified legal counsel.',
    },
  },
  'mp12-rekrutmen': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Job description brief, rubrik kompetensi kandidat, daftar pertanyaan wawancara open-ended, dan indikator jawaban kuat vs lemah (teks/tabel siap pakai).',
      en: 'Job description brief, candidate competency rubric, open-ended interview questions, and strong-vs-weak answer indicators (ready-to-use text/table).',
    },
    targetAiApp: {
      id: 'AI Asisten HR (ChatGPT, Claude, atau Gemini)',
      en: 'AI HR Assistant (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — sesuaikan kriteria gaji, syarat kerja, dan kebijakan anti-diskriminasi internal sebelum dipublikasikan atau dipakai saat wawancara.',
      en: 'Yes — align compensation, requirements, and internal fair-hiring policies before posting or using in interviews.',
    },
  },
  'mp12-checklist-compliance': {
    deliverableType: 'qa-review',
    expectedOutput: {
      id: 'Checklist persyaratan kepatuhan awal berdasarkan yurisdiksi, rujukan sumber resmi yang harus dicek, penanggung jawab (PIC), dan gap verifikasi (checklist awal — bukan opini hukum/audit resmi).',
      en: 'Initial jurisdiction-based compliance checklist, official sources to verify, responsible owners, and verification gaps (initial checklist — not formal legal/audit sign-off).',
    },
    targetAiApp: {
      id: 'AI Asisten Compliance (Claude, Gemini, atau ChatGPT dengan pencarian web bila tersedia)',
      en: 'AI Compliance Assistant (Claude, Gemini, or ChatGPT with web search if available)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — verifikasi setiap pasal/aturan langsung pada situs regulator resmi atau konsultan hukum/pajak berlisensi.',
      en: 'Yes — verify every regulation directly against official government sources or licensed legal/tax counsel.',
    },
  },
  'mp12-negosiasi-vendor': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Preparation checklist, pemetaan BATNA, draf skrip/email negosiasi profesional, dan matriks skenario penawaran–balasan (teks siap pakai).',
      en: 'Preparation checklist, BATNA mapping, professional negotiation script/email draft, and offer–counteroffer scenario matrix (ready-to-use text).',
    },
    targetAiApp: {
      id: 'AI Strategis Negosiasi (ChatGPT, Claude, atau Gemini)',
      en: 'AI Negotiation Strategist (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — sesuaikan batas harga, SLA, dan termin pembayaran aktual perusahaanmu sebelum menghubungi vendor secara manual.',
      en: 'Yes — tailor target prices, SLAs, and payment terms to your real budget limits before contacting the vendor manually.',
    },
  },
  'mp12-todo': {
    deliverableType: 'planning-blueprint',
    expectedOutput: {
      id: 'Daftar prioritas tugas harian per blok waktu, estimasi durasi realistis, urutan ketergantungan (dependency), dan saran tugas yang ditunda (teks/tabel jadwal).',
      en: 'Time-blocked daily priority task list, realistic duration estimates, task dependencies, and deferral suggestions (text/table schedule).',
    },
    targetAiApp: {
      id: 'AI Asisten Produktivitas (ChatGPT, Gemini, atau Claude)',
      en: 'AI Productivity Assistant (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: false,
    followUpStageNote: {
      id: 'Tidak wajib alat eksternal — kamu bisa langsung menjalankan daftar ini atau menyalinnya ke aplikasi kalender/to-do pilihanmu.',
      en: 'No external tool required — execute the list directly or copy it into your preferred calendar or to-do app.',
    },
  },
  'mp12-notulen': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Ringkasan notulen rapat terstruktur, daftar keputusan, tabel action items (tugas, PIC, tenggat bila tersedia), dan daftar pertanyaan terbuka (teks siap bagikan).',
      en: 'Structured meeting minutes summary, decision log, action-items table (task, owner, due date if stated), and open questions (share-ready text).',
    },
    targetAiApp: {
      id: 'AI Asisten Rapat (ChatGPT, Claude, atau Gemini)',
      en: 'AI Meeting Assistant (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — cek akurasi nama PIC, keputusan, dan tenggat terhadap catatan rapat asli sebelum dibagikan ke peserta.',
      en: 'Yes — verify owner names, decisions, and deadlines against your actual meeting notes before sharing with attendees.',
    },
  },
  'mp12-proofread': {
    deliverableType: 'text-draft',
    expectedOutput: {
      id: 'Teks versi revisi (ejaan, tata bahasa, dan alur lebih rapi tanpa mengubah maksud) beserta ringkasan perubahan substantif (teks siap salin).',
      en: 'Proofread revised text (cleaner spelling, grammar, and flow without changing meaning) plus a concise summary of substantive edits (copy-ready text).',
    },
    targetAiApp: {
      id: 'AI Editor Bahasa (Claude, ChatGPT, atau Gemini)',
      en: 'AI Language Editor (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: false,
    followUpStageNote: {
      id: 'Tidak wajib alat eksternal — baca sekilas ringkasan perubahan untuk memastikan tidak ada fakta yang bergeser, lalu langsung pakai teks revisinya.',
      en: 'No external tool required — skim the change summary to confirm no facts shifted, then use the revised text directly.',
    },
  },
  'mp12-prompt-optimizer': {
    deliverableType: 'execution-prompt',
    expectedOutput: {
      id: 'Diagnosis kekurangan prompt awal (konteks, tujuan, role, format output, batasan) dan versi prompt yang sudah diperbaiki siap tempel ke AI targetmu (teks prompt).',
      en: 'Diagnosis of gaps in your original prompt (context, goal, role, output format, constraints) plus a refined prompt ready to paste into your target AI (prompt text).',
    },
    targetAiApp: {
      id: 'AI Reviewer Prompt (ChatGPT, Claude, atau Gemini)',
      en: 'AI Prompt Reviewer (ChatGPT, Claude, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — salin versi prompt hasil perbaikan tersebut lalu jalankan di aplikasi AI target yang kamu sebutkan untuk mendapatkan hasil tugas utamamu.',
      en: 'Yes — copy the improved prompt and run it in your stated target AI application to produce your actual task output.',
    },
  },
};

/**
 * CR-11: Explicit binding of audited prompts to strictly matching reusable archetypes.
 * Every prompt ID here has been verified against its effective template.
 */
export const PROMPT_ARCHETYPE_BINDINGS: Record<string, ContractArchetypeId> = {
  // 7 photo-upload visual shortcuts that explicitly ask for English execution prompt + QA checklist
  'mp13-cheat-throughobject': 'photo-shortcut-english-exec-upload',
  'mp13-cheat-wormsview': 'photo-shortcut-english-exec-upload',
  'mp13-cheat-freezeaction': 'photo-shortcut-english-exec-upload',
  'mp13-cheat-cloneeffect': 'photo-shortcut-english-exec-upload',
  'mp13-cheat-symmetricalshot': 'photo-shortcut-english-exec-upload',
  'mp13-cheat-24mmwide': 'photo-shortcut-english-exec-upload',

  // Photo-upload retouch/edit meta-prompts (produce edit prompt + preservation/QA checklist)
  'retouch-katalog-kopi-kickoff': 'photo-edit-meta-prompt-upload',
  'color-grading-potret-editorial-kickoff': 'photo-edit-meta-prompt-upload',
  'mp12-pasfoto': 'photo-edit-meta-prompt-upload',
  'mp12-ganti-background': 'photo-edit-meta-prompt-upload',
  'mp12-figur-miniatur': 'photo-edit-meta-prompt-upload',
  'mp12-owner-dslr': 'photo-edit-meta-prompt-upload',
  'mp12-owner-cinematic': 'photo-edit-meta-prompt-upload',
  'mp12-owner-luxury': 'photo-edit-meta-prompt-upload',
  'mp12-owner-travel': 'photo-edit-meta-prompt-upload',
  'mp12-owner-headshot': 'photo-edit-meta-prompt-upload',
  'mp12-owner-creative-angles': 'photo-edit-meta-prompt-upload',
  'upscale-properti-interior-kickoff': 'photo-edit-meta-prompt-upload',
  'upgrade-foto-kuliner-umkm-kickoff': 'photo-edit-meta-prompt-upload',

  // Generative-from-brief AI Image Generator concept & prompt blueprints
  'mp12-potret-editorial': 'image-gen-concept-meta-prompt',
  'mp12-portrait-keluarga': 'image-gen-concept-meta-prompt',
  'mp12-fantasy-karakter': 'image-gen-concept-meta-prompt',
  'mp12-cyborg': 'image-gen-concept-meta-prompt',
  'mp12-owner-life': 'image-gen-concept-meta-prompt',
  'mp12-commercial-product': 'image-gen-concept-meta-prompt',
  'mp12-mockup-produk': 'image-gen-concept-meta-prompt',
  'mp12-food-lifestyle': 'image-gen-concept-meta-prompt',
  'mp12-logo-konsep': 'image-gen-concept-meta-prompt',
  'mp12-maskot': 'image-gen-concept-meta-prompt',
  'mp12-book-cover': 'image-gen-concept-meta-prompt',
  'mp12-panel-manga': 'image-gen-concept-meta-prompt',
  'mp12-landscape': 'image-gen-concept-meta-prompt',
  'mp12-interior-arsitektur': 'image-gen-concept-meta-prompt',
  'mp12-dunia-fantasi': 'image-gen-concept-meta-prompt',
  'mp12-city-lifestyle': 'image-gen-concept-meta-prompt',
  'mp12-cyberpunk-city': 'image-gen-concept-meta-prompt',
  'mp12-stasiun-space': 'image-gen-concept-meta-prompt',
  'mp12-neon-desert': 'image-gen-concept-meta-prompt',
  'mp12-retro-scenes': 'image-gen-concept-meta-prompt',

  // Poster copy & layout blueprints
  'poster-hard-selling-promo-kickoff': 'poster-copy-layout-blueprint',
  'poster-soft-selling-edukasi-kickoff': 'poster-copy-layout-blueprint',

  // Carousel slide-by-slide copy & visual cues
  'carousel-edukasi-7-slide-kickoff': 'carousel-slide-storyboard-copy',
  'mp12-carousel-faq': 'carousel-slide-storyboard-copy',
  'carousel-studi-kasus-klien-kickoff': 'carousel-slide-storyboard-copy',

  // Discovery / requirements clarification before strategy or content
  'mp12-discovery-konten': 'discovery-clarifying-questions',
  'mp12-klarifikasi-promosi': 'discovery-clarifying-questions',

  // Web-grounded market & competitor research
  'mp12-riset-kompetitor': 'web-research-market-analysis',
  'mp12-riset-harga': 'web-research-market-analysis',
  'mp12-tren-pasar': 'web-research-market-analysis',

  // Strategic business & growth plan documents
  'mp12-customer-insight': 'business-strategy-plan-doc',
  'mp12-gtm': 'business-strategy-plan-doc',
  'mp12-kampanye': 'business-strategy-plan-doc',
  'mp12-peluang-ai-bisnis': 'business-strategy-plan-doc',
  'mp12-program-referral': 'business-strategy-plan-doc',
  'mp12-ide-bisnis': 'business-strategy-plan-doc',
  'mp12-matriks-risiko': 'business-strategy-plan-doc',
  'mp12-owner-business-review': 'business-strategy-plan-doc',
  'mp12-owner-revenue': 'business-strategy-plan-doc',
  'mp12-owner-scale': 'business-strategy-plan-doc',
  'mp12-owner-personal-brand': 'business-strategy-plan-doc',

  // Copywriting & marketing text drafts
  'mp12-deskripsi-produk': 'copywriting-marketing-draft',
  'mp12-caption-brand-voice': 'copywriting-marketing-draft',
  'mp12-tagline': 'copywriting-marketing-draft',
  'mp12-judul-seo': 'copywriting-marketing-draft',
  'mp12-ulasan-insight': 'copywriting-marketing-draft',
  'mp12-caption-jualan': 'copywriting-marketing-draft',
  'mp12-hook-video': 'copywriting-marketing-draft',
  'mp12-caption-lintas': 'copywriting-marketing-draft',
  'mp12-artikel-edukasi-seo': 'copywriting-marketing-draft',
  'mp12-caption-sensitif': 'copywriting-marketing-draft',
  'mp12-owner-storytelling': 'copywriting-marketing-draft',
  'mp12-owner-offer': 'copywriting-marketing-draft',
  'mp12-owner-salespage': 'copywriting-marketing-draft',

  // Customer service & business email drafts
  'mp12-komplain': 'customer-email-message-draft',
  'mp12-wa-faq': 'customer-email-message-draft',
  'mp12-followup-klien': 'customer-email-message-draft',
  'mp12-email-penawaran': 'customer-email-message-draft',
  'mp12-email-tagihan': 'customer-email-message-draft',
  'mp12-newsletter': 'customer-email-message-draft',

  // Excel/Google Sheets workbook schemas & formulas
  'master-excel-surat-masuk-keluar-kickoff': 'excel-workbook-formula-spec',
  'mp12-x01': 'excel-workbook-formula-spec',
  'mp12-x02': 'excel-workbook-formula-spec',
  'kalkulator-hpp-margin-bisnis-kickoff': 'excel-workbook-formula-spec',
  'mp12-f07': 'excel-workbook-formula-spec',
  'mp12-f08': 'excel-workbook-formula-spec',
  'pencatatan-kas-sederhana-kickoff': 'excel-workbook-formula-spec',
  'mp12-x03': 'excel-workbook-formula-spec',
  'mp12-x04': 'excel-workbook-formula-spec',

  // Financial P&L, cash-flow, scenario & KPI analysis tables
  'laporan-laba-rugi-analisis-kas-kickoff': 'finance-scenario-analysis-table',
  'mp12-tren-penjualan': 'finance-scenario-analysis-table',
  'mp12-efisiensi-biaya': 'finance-scenario-analysis-table',
  'mp12-kpi-finansial': 'finance-scenario-analysis-table',
  'proyeksi-arus-kas-bep-kickoff': 'finance-scenario-analysis-table',
  'mp12-stress-test': 'finance-scenario-analysis-table',
  'mp12-forecast-finance': 'finance-scenario-analysis-table',
  'mp12-f05': 'finance-scenario-analysis-table',

  // Source-grounded teacher instructional & assessment drafts
  'modul-ajar-bank-soal-hots-kickoff': 'teacher-instructional-draft',
  'mp12-rangkuman-belajar': 'teacher-instructional-draft',
  'mp12-soal-dari-bahan': 'teacher-instructional-draft',
  'mp12-e01': 'teacher-instructional-draft',
  'mp12-e02': 'teacher-instructional-draft',
  'rubrik-penilaian-proyek-umpan-balik-kickoff': 'teacher-instructional-draft',
  'mp12-e03': 'teacher-instructional-draft',
};

const NEEDS_REVIEW_FALLBACK: BilingualContractDefinition = {
  deliverableType: 'text-draft',
  expectedOutput: {
    id: 'Draf teks/rencana awal sesuai isi template instruksi ini — pastikan kesesuaian format output sebelum dipakai di alat eksternal (NEEDS REVIEW).',
    en: 'Initial text/planning draft matching this instruction template — verify output format suitability before use in external tools (NEEDS REVIEW).',
  },
  targetAiApp: {
    id: 'AI Teks / Perencana (ChatGPT, Gemini, atau Claude)',
    en: 'Text / Planning AI (ChatGPT, Gemini, or Claude)',
  },
  requiresFollowUpStage: true,
  followUpStageNote: {
    id: 'Periksa keluaran AI secara manual dan sesuaikan langkah lanjutan dengan tujuan kerjamu.',
    en: 'Review the AI output manually and adapt the next step to your specific task.',
  },
};

export function classifyPromptFunction(
  prompt: PromptDefinition
): PromptFunctionalRole {
  if (prompt.kind === 'kickoff') return 'kickoff';
  const idLower = prompt.id.toLowerCase();
  const titleLower = prompt.title.toLowerCase();

  if (idLower.includes('cheat-') || titleLower.includes('pintasan /')) {
    return 'shortcut';
  }
  if (
    /revisi|audit|qa|review|evaluasi|perbaikan|debug|uji|test|kritik|simulasi|proofread|optimizer/i.test(
      `${prompt.title} ${prompt.intent}`
    )
  ) {
    return 'revision';
  }
  if (/variasi|alternatif|opsi|gaya|style/i.test(`${prompt.title} ${prompt.intent}`)) {
    return 'alternative';
  }
  return 'supplementary';
}

function getPromptFunctionLabel(
  role: PromptFunctionalRole,
  lang: AppLanguage
): string {
  const labels: Record<PromptFunctionalRole, { id: string; en: string }> = {
    kickoff: {
      id: 'Instruksi Awal (Utama)',
      en: 'Initial Instruction (Primary)',
    },
    supplementary: {
      id: 'Instruksi Tambahan / Lanjutan',
      en: 'Supplementary / Follow-up Instruction',
    },
    shortcut: {
      id: 'Master Prompt Pintasan Visual',
      en: 'Visual Shortcut Master Prompt',
    },
    revision: {
      id: 'Instruksi Evaluasi / Revisi',
      en: 'Review / Revision Instruction',
    },
    alternative: {
      id: 'Instruksi Variasi / Alternatif',
      en: 'Alternative / Variation Instruction',
    },
  };
  return labels[role][lang];
}

function resolveContractDefinition(
  prompt: PromptDefinition,
  activePathway?: WorkflowPathway | null
): {
  def: BilingualContractDefinition;
  source: OutputContractSource;
  key: string;
  status: OutputVerificationStatus;
} {
  // 1. Pathway-specific prompt contract first (e.g., multi-pathway Motion Graphic)
  if (activePathway?.id) {
    const pathwayKey = `${prompt.id}::${activePathway.id}`;
    const pathwayContract = SPECIFIC_PROMPT_CONTRACTS[pathwayKey];
    if (pathwayContract) {
      return {
        def: pathwayContract,
        source: 'specific',
        key: pathwayKey,
        status: 'VERIFIED',
      };
    }
  }

  // 2. Exact promptId contract
  const specific = SPECIFIC_PROMPT_CONTRACTS[prompt.id];
  if (specific) {
    return {
      def: specific,
      source: 'specific',
      key: prompt.id,
      status: 'VERIFIED',
    };
  }

  // 3. Explicitly audited reusable archetype bound by promptId (NEVER by category or keyword)
  const archetypeId = PROMPT_ARCHETYPE_BINDINGS[prompt.id];
  if (archetypeId) {
    return {
      def: REUSABLE_CONTRACT_ARCHETYPES[archetypeId],
      source: 'reusable',
      key: archetypeId,
      status: 'VERIFIED',
    };
  }

  // 4. Honest bounded fallback marked NEEDS REVIEW (zero blind category guesswork)
  return {
    def: NEEDS_REVIEW_FALLBACK,
    source: 'needs-review',
    key: 'needs-review-fallback',
    status: 'NEEDS REVIEW',
  };
}

/**
 * Deterministic, promptId- and pathwayId-indexed Expected Output Contract resolver.
 * Covers all 176 Master Prompts without relying on blind category or keyword fallbacks.
 * Reusable in Phase 6B.1 compact context strip and Phase 6B.2 layout redesign.
 */
export function resolvePromptOutputContract(
  guide: PlaybookGuide,
  _subCategoryId: CategoryId,
  prompt: PromptDefinition,
  lang: AppLanguage,
  activePathway?: WorkflowPathway | null
): PromptOutputContract {
  const promptFunction = classifyPromptFunction(prompt);
  const resolved = resolveContractDefinition(prompt, activePathway);

  return {
    promptId: prompt.id,
    guideId: guide.id,
    ...(activePathway?.id ? { pathwayId: activePathway.id } : {}),
    promptFunction,
    promptFunctionLabel: getPromptFunctionLabel(promptFunction, lang),
    contractSource: resolved.source,
    contractKey: resolved.key,
    verificationStatus: resolved.status,
    deliverableType: resolved.def.deliverableType,
    expectedOutput: resolved.def.expectedOutput[lang],
    targetAiApp: resolved.def.targetAiApp[lang],
    requiresFollowUpStage: resolved.def.requiresFollowUpStage,
    followUpStageNote: resolved.def.followUpStageNote[lang],
  };
}
