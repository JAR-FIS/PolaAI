import type {
  AppLanguage,
  CategoryId,
  PlaybookCategory,
  PlaybookGuide,
  WorkflowMode,
  WorkflowPathway,
} from '../types/playbook';

export type WorkflowPosterId = 'A' | 'B' | 'C' | 'D';

export type WorkflowRoleId = 'user' | 'polaai' | 'planner' | 'executor';

export type WorkflowStepIconId =
  | 'lightbulb'
  | 'clipboard-list'
  | 'file-text'
  | 'bot'
  | 'code'
  | 'palette'
  | 'film'
  | 'search-check'
  | 'refresh'
  | 'check-circle';

export type AttributionKind = 'owner-practice' | 'adapted-guide';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface WorkflowPosterTranscriptStep {
  stepNumber: number;
  role: WorkflowRoleId;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface WorkflowPosterDefinition {
  id: WorkflowPosterId;
  assetPath: string;
  width: number;
  height: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  alt: LocalizedText;
  tipsLabel: LocalizedText;
  tipsText: LocalizedText;
  transcriptSteps: WorkflowPosterTranscriptStep[];
}

export interface VisualWorkflowStepSummary {
  stepNumber: number;
  role: WorkflowRoleId;
  icon: WorkflowStepIconId;
  title: LocalizedText;
  detail: LocalizedText;
}

export type PosterRelevanceKind = 'primary' | 'alternative-reference';

export interface GuideVisualWorkflowMappingEntry {
  posterId: WorkflowPosterId;
  posterRelevance?: PosterRelevanceKind;
  posterButtonLabel?: LocalizedText;
  posterRelationNote?: LocalizedText;
  attributionKind: AttributionKind;
  patternTitle: LocalizedText;
  patternSummary: LocalizedText;
  toolFlexibilityNote?: LocalizedText;
  steps: VisualWorkflowStepSummary[];
}

export interface ResolvedGuideVisualWorkflow {
  guideId: string;
  subCategoryId: CategoryId;
  workflowMode: WorkflowMode;
  poster: WorkflowPosterDefinition | null;
  showPosterCta: boolean;
  posterRelevance: PosterRelevanceKind;
  posterButtonLabel: string | null;
  posterRelationNote: string | null;
  attributionKind: AttributionKind;
  attributionText: string;
  patternTitle: string;
  patternSummary: string;
  toolFlexibilityNote: string | null;
  reviewGuardrailNote: string;
  steps: Array<{
    stepNumber: number;
    role: WorkflowRoleId;
    roleLabel: string;
    icon: WorkflowStepIconId;
    title: string;
    detail: string;
  }>;
}

export const WORKFLOW_ROLE_LABELS: Record<WorkflowRoleId, LocalizedText> = {
  user: { id: 'Kamu', en: 'You' },
  polaai: { id: 'PolaAI', en: 'PolaAI' },
  planner: { id: 'AI untuk merencanakan', en: 'AI for planning' },
  executor: { id: 'AI untuk mengerjakan', en: 'AI for execution' },
};

export const WORKFLOW_ATTRIBUTION_COPY: Record<AttributionKind, LocalizedText> = {
  'owner-practice': {
    id: 'Berdasarkan pengalaman praktik pengembang PolaAI.',
    en: "Based on the PolaAI developer's hands-on workflow experience.",
  },
  'adapted-guide': {
    id: 'Pola kerja yang disesuaikan dengan panduan ini.',
    en: 'Workflow adapted to this guide.',
  },
};

export const WORKFLOW_REVIEW_GUARDRAIL: LocalizedText = {
  id: 'PolaAI membantu menyusun instruksi awal yang rapi. Hasil AI tetap perlu kamu periksa, evaluasi, dan revisi sampai benar-benar sesuai kebutuhanmu.',
  en: 'PolaAI helps prepare clear initial instructions. Always review, verify, and revise AI outputs until they genuinely fit your needs.',
};

export const WORKFLOW_EN_POSTER_NOTICE =
  'The original visual diagram image is in Indonesian. Every step from the diagram is translated in the accessible text version below.';

export const WORKFLOW_POSTERS: Record<WorkflowPosterId, WorkflowPosterDefinition> = {
  A: {
    id: 'A',
    assetPath: '/media/workflows/workflow-motion-graphic.webp',
    width: 1055,
    height: 1491,
    title: {
      id: 'Flow Membuat Video Motion Graphic Viral dengan AI',
      en: 'Workflow for Creating Viral AI Motion Graphic Videos',
    },
    subtitle: {
      id: 'Pola kerja yang sudah teruji dan mudah dipahami.',
      en: 'A proven, easy-to-follow multi-step motion graphic workflow.',
    },
    alt: {
      id: 'Diagram 10 langkah pola kerja membuat video motion graphic dengan AI: mulai dari menyiapkan video referensi, menentukan konsep, menyusun instruksi di PolaAI, mengirim ke AI Agent A untuk storyboard dan prompt plain text, menempel ke Gemini Task Model Neon, hingga audit dan revisi berulang sampai hasil sesuai.',
      en: '10-step visual workflow diagram for creating AI motion graphic videos: preparing reference videos, defining the concept, drafting the main brief in PolaAI, sending to AI Agent A for storyboard and plain-text prompt, running in Gemini Task Model Neon, and iterating with audits and revisions until approved.',
    },
    tipsLabel: { id: 'Tips', en: 'Tip' },
    tipsText: {
      id: 'Cek hasil dengan teliti dan revisi seperlunya.',
      en: 'Inspect each video carefully and revise as needed.',
    },
    transcriptSteps: [
      {
        stepNumber: 1,
        role: 'user',
        title: { id: 'Siapkan video referensi', en: 'Prepare a reference video' },
        detail: {
          id: 'Gunakan video yang kamu sukai sebagai contoh gaya, ritme, dan kualitas.',
          en: 'Pick a video you like as an example of visual style, pacing, and quality.',
        },
      },
      {
        stepNumber: 2,
        role: 'user',
        title: {
          id: 'Tentukan konsep video yang kamu inginkan',
          en: 'Define your target video concept',
        },
        detail: {
          id: 'Tentukan tema, pesan utama, serta gaya video (misalnya: edukasi, promosi, atau cerita singkat).',
          en: 'Decide the topic, core message, and video style (e.g. educational, promotional, or short story).',
        },
      },
      {
        stepNumber: 3,
        role: 'polaai',
        title: {
          id: 'Susun instruksi utama dengan PolaAI',
          en: 'Draft the main instruction with PolaAI',
        },
        detail: {
          id: 'Gunakan PolaAI untuk membantu menyusun instruksi (brief) yang jelas, lengkap, dan terstruktur.',
          en: 'Use PolaAI to compose a clear, complete, and structured initial brief.',
        },
      },
      {
        stepNumber: 4,
        role: 'planner',
        title: {
          id: 'Kirim instruksi ke AI Agent A (Gemini / Claude / GPT)',
          en: 'Send the instruction to AI Agent A (Gemini / Claude / GPT)',
        },
        detail: {
          id: 'Tempel instruksi utama dari PolaAI ke AI Agent A, lalu kirim.',
          en: 'Paste the initial instruction from PolaAI into AI Agent A and submit it.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        title: {
          id: 'Review storyboard dan konsep video dari Agent A',
          en: 'Review the storyboard and concept from Agent A',
        },
        detail: {
          id: 'Cek alur cerita (storyboard), scene, narasi, dan konsep videonya.',
          en: 'Inspect the storyline, scenes, narration, and overall video concept.',
        },
      },
      {
        stepNumber: 6,
        role: 'planner',
        title: {
          id: 'Jika sudah sesuai, minta Agent A membuat prompt plain text untuk Gemini Task Model Neon',
          en: 'Once approved, ask Agent A for a plain-text prompt for Gemini Task Model Neon',
        },
        detail: {
          id: 'Minta Agent A menuliskan prompt final dalam bentuk plain text (khusus untuk Gemini Task Model Neon).',
          en: 'Have Agent A write the final execution prompt in plain text tailored for Gemini Task Model Neon.',
        },
      },
      {
        stepNumber: 7,
        role: 'executor',
        title: {
          id: 'Tempel prompt tersebut ke Gemini Task Model Neon',
          en: 'Paste the prompt into Gemini Task Model Neon',
        },
        detail: {
          id: 'Salin (copy) prompt plain text dari Agent A, lalu tempel (paste) ke Gemini Task Model Neon.',
          en: 'Copy the plain-text prompt from Agent A and paste it into Gemini Task Model Neon.',
        },
      },
      {
        stepNumber: 8,
        role: 'executor',
        title: { id: 'Tunggu hasil video', en: 'Wait for the video result' },
        detail: {
          id: 'Biarkan sistem memproses instruksi dan membuat video motion graphic untukmu.',
          en: 'Let the executor generate the motion graphic video from your prompt.',
        },
      },
      {
        stepNumber: 9,
        role: 'user',
        title: {
          id: 'Jika perlu revisi, unggah hasil video ke Agent A lalu minta audit dan revisi',
          en: 'If revisions are needed, upload the video to Agent A for audit and fixes',
        },
        detail: {
          id: 'Jika hasilnya belum sesuai, unggah videonya ke Agent A, lalu minta audit (evaluasi) dan revisi dengan catatan yang jelas.',
          en: 'When the output needs changes, share the generated video with Agent A and request a structured audit and revised prompt.',
        },
      },
      {
        stepNumber: 10,
        role: 'user',
        title: {
          id: 'Ulangi dari langkah review sampai hasil sesuai',
          en: 'Repeat from review until the video matches your standard',
        },
        detail: {
          id: 'Ulangi proses review -> revisi -> generate lagi sampai video motion graphic-nya sudah sesuai dengan yang kamu inginkan.',
          en: 'Iterate through review, revision, and regeneration until the motion graphic video meets your expectations.',
        },
      },
    ],
  },
  B: {
    id: 'B',
    assetPath: '/media/workflows/workflow-vibe-coding.webp',
    width: 1055,
    height: 1491,
    title: {
      id: 'Flow Membuat Aplikasi / Website dengan Vibe Coding',
      en: 'Workflow for Building Apps & Websites with Vibe Coding',
    },
    subtitle: {
      id: 'Pola kerja yang terarah untuk hasil yang lebih rapi.',
      en: 'A structured planning-to-coding workflow for cleaner builds.',
    },
    alt: {
      id: 'Diagram 9 langkah pola kerja membuat aplikasi atau website dengan Vibe Coding: menyiapkan ide dan konsep, menyusun instruksi di PolaAI, mengirim ke AI Agent A, meninjau dokumen output, membuat prompt plain text untuk AI Vibe Coding (Antigravity / Codex / Code), menjalankan eksekusi, melaporkan hasil ke Agent A, dan mengulang review hingga selesai.',
      en: '9-step visual workflow diagram for building apps or websites with Vibe Coding: preparing ideas, drafting the initial brief in PolaAI, sending to AI Agent A, reviewing concept documents, generating a plain-text prompt for an AI coding executor (Antigravity / Codex / Code), running it, reporting results back to Agent A, and iterating until complete.',
    },
    tipsLabel: { id: 'Tips', en: 'Tip' },
    tipsText: {
      id: 'Kerjakan bertahap, review rutin, lalu lanjut ke langkah berikutnya.',
      en: 'Work in small stages, review regularly, then move to the next step.',
    },
    transcriptSteps: [
      {
        stepNumber: 1,
        role: 'user',
        title: { id: 'Siapkan ide dan konsep dasar', en: 'Prepare your idea and core concept' },
        detail: {
          id: 'Tentukan ide, tujuan, dan fitur utama aplikasi atau website yang ingin dibangun.',
          en: 'Outline the idea, main goal, and core features of your app or website.',
        },
      },
      {
        stepNumber: 2,
        role: 'polaai',
        title: {
          id: 'Susun instruksi utama dengan PolaAI',
          en: 'Draft the main instruction with PolaAI',
        },
        detail: {
          id: 'Gunakan Master Prompt di PolaAI untuk menyusun brief awal yang jelas dan terstruktur.',
          en: 'Use PolaAI to compose a clear, structured kickoff brief.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        title: {
          id: 'Kirim instruksi ke AI Agent A (Gemini / Claude / GPT)',
          en: 'Send the instruction to AI Agent A (Gemini / Claude / GPT)',
        },
        detail: {
          id: 'Serahkan instruksi utama ke AI Perencana (Agent A) untuk membantu mematangkan rencana dan arsitektur.',
          en: 'Send the initial brief to your AI Planner (Agent A) to refine requirements and architecture.',
        },
      },
      {
        stepNumber: 4,
        role: 'user',
        title: {
          id: 'Review ide, konsep, dan dokumen output dari Agent A',
          en: 'Review the idea, concept, and documents from Agent A',
        },
        detail: {
          id: 'Periksa kembali ide, konsep, serta dokumen spesifikasi dari Agent A sebelum mulai menulis kode.',
          en: 'Check the plan, feature scope, and specification documents produced by Agent A before coding.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        title: {
          id: 'Jika sudah sesuai, lanjutkan ke tahap berikutnya sesuai arahan Agent A',
          en: 'Once approved, proceed to the next phase guided by Agent A',
        },
        detail: {
          id: 'Setujui hasil tahap sebelumnya agar pembangunan berjalan bertahap dan terkendali.',
          en: 'Approve the current stage before advancing so development stays controlled.',
        },
      },
      {
        stepNumber: 6,
        role: 'planner',
        title: {
          id: 'Saat siap coding, minta Agent A membuat prompt plain text untuk AI Vibe Coding (Antigravity / Codex / Code)',
          en: 'When ready to code, ask Agent A for a plain-text prompt for your AI Coding tool (Antigravity / Codex / Code)',
        },
        detail: {
          id: 'Minta AI Agent A menyusun instruksi eksekusi plain text yang fokus dan siap dijalankan di alat coding.',
          en: 'Have Agent A generate a focused plain-text implementation prompt for your coding executor.',
        },
      },
      {
        stepNumber: 7,
        role: 'executor',
        title: {
          id: 'Jalankan prompt di AI Vibe Coding (Antigravity / Codex / Code)',
          en: 'Run the prompt in your AI Vibe Coding tool (Antigravity / Codex / Code)',
        },
        detail: {
          id: 'Tempel dan jalankan prompt eksekusi pada alat Vibe Coding pilihanmu.',
          en: 'Paste and execute the implementation prompt in your chosen AI coding tool.',
        },
      },
      {
        stepNumber: 8,
        role: 'user',
        title: {
          id: 'Laporkan hasil eksekusi ke Agent A',
          en: 'Report execution results back to Agent A',
        },
        detail: {
          id: 'Sampaikan hasil build, error, atau tangkapan layar ke Agent A agar bisa dievaluasi bersama.',
          en: 'Share build outputs, bugs, or screenshots with Agent A for review and next-step planning.',
        },
      },
      {
        stepNumber: 9,
        role: 'user',
        title: {
          id: 'Ulangi review dan perbaikan sampai aplikasi / website selesai',
          en: 'Repeat review and fixes until the app or website is complete',
        },
        detail: {
          id: 'Lakukan siklus review, perbaikan, dan pengujian ulang sampai seluruh fitur siap dipakai.',
          en: 'Repeat the review, fix, and verification cycle until all features work as expected.',
        },
      },
    ],
  },
  C: {
    id: 'C',
    assetPath: '/media/workflows/workflow-uiux-design.webp',
    width: 1055,
    height: 1491,
    title: {
      id: 'Flow Membuat atau Upgrade Desain UI/UX dengan AI',
      en: 'Workflow for Creating or Upgrading UI/UX Design with AI',
    },
    subtitle: {
      id: 'Cocok untuk desain baru maupun perbaikan desain yang sudah ada.',
      en: 'Suitable for new product interfaces and upgrading existing screens.',
    },
    alt: {
      id: 'Diagram 10 langkah pola kerja membuat atau upgrade desain UI/UX dengan AI: menyiapkan PRD atau penjelasan singkat, menyiapkan gambar referensi, menyusun instruksi di PolaAI, mengirim ke AI Agent A, meninjau arahan awal, meminta prompt plain text untuk Agent Pelaksana (Google Stitch / v0 / Lovable), menjalankan desain, menunggu hasil, mengunggah screenshot revisi ke Agent A, dan mengulang sampai sesuai.',
      en: '10-step visual workflow diagram for creating or upgrading UI/UX designs with AI: preparing a brief or PRD, gathering reference images, drafting the main instruction in PolaAI, sending to AI Agent A, reviewing initial direction, requesting a plain-text prompt for a UI executor (Google Stitch / v0 / Lovable), running it, uploading screenshots to Agent A for revisions, and repeating until approved.',
    },
    tipsLabel: { id: 'Tips', en: 'Tip' },
    tipsText: {
      id: 'Gunakan referensi yang jelas agar hasil desain lebih sesuai.',
      en: 'Use clear visual references so the resulting design matches your expectations.',
    },
    transcriptSteps: [
      {
        stepNumber: 1,
        role: 'user',
        title: {
          id: 'Siapkan dokumen PRD atau penjelasan singkat tentang aplikasi',
          en: 'Prepare a PRD or short description of the product',
        },
        detail: {
          id: 'Ringkas fungsi utama aplikasi, target pengguna, dan halaman yang ingin dirancang atau diperbaiki.',
          en: 'Summarize what the app does, who uses it, and which screens you are designing or upgrading.',
        },
      },
      {
        stepNumber: 2,
        role: 'user',
        title: { id: 'Siapkan gambar referensi', en: 'Prepare visual reference images' },
        detail: {
          id: 'Kumpulkan contoh tampilan, tata letak, atau tangkapan layar desain lama yang ingin ditingkatkan.',
          en: 'Gather style references, layout examples, or screenshots of the existing UI to improve.',
        },
      },
      {
        stepNumber: 3,
        role: 'polaai',
        title: {
          id: 'Susun instruksi utama dengan PolaAI',
          en: 'Draft the main instruction with PolaAI',
        },
        detail: {
          id: 'Gunakan panduan UI/UX di PolaAI untuk menyusun brief desain awal yang terstruktur.',
          en: 'Use PolaAI to structure your initial UI/UX brief clearly.',
        },
      },
      {
        stepNumber: 4,
        role: 'planner',
        title: {
          id: 'Kirim instruksi ke AI Agent A (Gemini / Claude / GPT)',
          en: 'Send the instruction to AI Agent A (Gemini / Claude / GPT)',
        },
        detail: {
          id: 'Tempel instruksi utama beserta konteks aplikasi ke AI Perencana (Agent A).',
          en: 'Send the brief and product context to your AI Planner (Agent A).',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        title: {
          id: 'Review arahan dan hasil awal dari Agent A',
          en: 'Review the direction and initial structure from Agent A',
        },
        detail: {
          id: 'Periksa struktur halaman, hierarki informasi, dan catatan perbaikan UX dari Agent A.',
          en: 'Check the proposed layout hierarchy, flow, and UX recommendations from Agent A.',
        },
      },
      {
        stepNumber: 6,
        role: 'planner',
        title: {
          id: 'Jika sudah sesuai, minta Agent A membuat prompt plain text untuk Agent Pelaksana (Google Stitch / v0 / Lovable)',
          en: 'Once approved, ask Agent A for a plain-text prompt for the UI Executor (Google Stitch / v0 / Lovable)',
        },
        detail: {
          id: 'Minta Agent A mengubah spesifikasi desain menjadi prompt eksekusi plain text yang siap dijalankan.',
          en: 'Ask Agent A to turn the approved design spec into a clean plain-text UI prompt.',
        },
      },
      {
        stepNumber: 7,
        role: 'executor',
        title: {
          id: 'Jalankan prompt di Agent Pelaksana (Google Stitch / v0 / Lovable)',
          en: 'Run the prompt in your UI Executor (Google Stitch / v0 / Lovable)',
        },
        detail: {
          id: 'Tempel prompt dari Agent A ke alat desain UI pilihanmu untuk menghasilkan tampilan.',
          en: 'Paste the prompt into your chosen UI design executor to generate the interface.',
        },
      },
      {
        stepNumber: 8,
        role: 'executor',
        title: { id: 'Tunggu hasil desain', en: 'Wait for the design output' },
        detail: {
          id: 'Tunggu hingga Agent Pelaksana selesai membangun tampilan atau prototipe UI.',
          en: 'Wait for the executor to finish generating the UI screens or prototype.',
        },
      },
      {
        stepNumber: 9,
        role: 'user',
        title: {
          id: 'Jika perlu revisi, unggah screenshot hasil desain ke Agent A dan sampaikan revisimu',
          en: 'If revisions are needed, upload a screenshot to Agent A with your feedback',
        },
        detail: {
          id: 'Tunjukkan bagian yang perlu diubah (misalnya: ubah warna utama, rapikan layout, atau tambah tombol) agar Agent A menyiapkan revisi prompt.',
          en: 'Specify exact adjustments (e.g. primary color, spacing, layout cleanup, or added actions) so Agent A prepares targeted revisions.',
        },
      },
      {
        stepNumber: 10,
        role: 'user',
        title: {
          id: 'Ulangi dari langkah review sampai hasil sesuai',
          en: 'Repeat from review until the design matches your goal',
        },
        detail: {
          id: 'Ulangi review dan revisi secara bertahap sampai desain nyaman dipakai di desktop maupun HP.',
          en: 'Iterate through review and refinement until the interface feels clear on desktop and mobile.',
        },
      },
    ],
  },
  D: {
    id: 'D',
    assetPath: '/media/workflows/workflow-general.webp',
    width: 1055,
    height: 1491,
    title: {
      id: 'Pola Kerja AI untuk Hasil yang Maksimal',
      en: 'Core AI Workflow for Better Results',
    },
    subtitle: {
      id: 'Langkah sederhana agar hasil AI lebih sesuai harapan.',
      en: 'Simple steps to make AI outputs clearer and more reliable.',
    },
    alt: {
      id: 'Diagram 5 langkah pola kerja AI untuk hasil maksimal: matangkan ide dan konsep, susun instruksi utama dengan PolaAI agar tidak ambigu, salin ke Agent AI pelaksana (Gemini / Claude / GPT), review hasil secara detail (kesesuaian, kualitas, kelengkapan), dan lanjutkan percakapan serta revisi berulang sampai hasil sesuai harapan.',
      en: '5-step core AI workflow diagram: refine your idea and goal, draft a clear brief in PolaAI, copy it into your AI executor (Gemini / Claude / GPT), inspect the result for accuracy, quality, and completeness, and iterate through follow-up revisions until satisfied.',
    },
    tipsLabel: { id: 'Kunci utama', en: 'Key takeaway' },
    tipsText: {
      id: 'Brief yang jelas + review yang teliti + revisi yang terarah.',
      en: 'Clear brief + careful review + focused revisions.',
    },
    transcriptSteps: [
      {
        stepNumber: 1,
        role: 'user',
        title: {
          id: 'Matangkan ide, tujuan, dan konsep',
          en: 'Clarify your idea, goal, and context',
        },
        detail: {
          id: 'Pahami dulu hasil akhir apa yang kamu butuhkan, untuk siapa, dan data apa yang sudah kamu punya.',
          en: 'Define the outcome you need, who it is for, and the facts or materials you already have.',
        },
      },
      {
        stepNumber: 2,
        role: 'polaai',
        title: {
          id: 'Susun instruksi utama dengan PolaAI agar jelas dan tidak ambigu',
          en: 'Compose your initial instruction with PolaAI so it is clear and unambiguous',
        },
        detail: {
          id: 'Isi variabel panduan di PolaAI untuk menyiapkan brief awal yang terstruktur.',
          en: 'Fill in the guide fields in PolaAI to generate a structured initial prompt.',
        },
      },
      {
        stepNumber: 3,
        role: 'executor',
        title: {
          id: 'Salin instruksi ke Agent AI pelaksana (Gemini / Claude / GPT)',
          en: 'Copy the instruction into your AI executor (Gemini / Claude / GPT)',
        },
        detail: {
          id: 'Tempel instruksi dari PolaAI ke aplikasi AI pilihanmu dan jalankan.',
          en: 'Paste the prompt from PolaAI into your chosen AI app and run it.',
        },
      },
      {
        stepNumber: 4,
        role: 'user',
        title: {
          id: 'Review hasil dari AI secara detail dan teratur',
          en: 'Review the AI output carefully and thoroughly',
        },
        detail: {
          id: 'Periksa kesesuaian dengan tujuan, kualitas isi, dan kelengkapan datanya.',
          en: 'Check alignment with your goal, overall quality, and completeness.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        title: {
          id: 'Lanjutkan percakapan, revisi, dan eksekusi sampai hasil sesuai harapan',
          en: 'Continue the conversation and revise until the output meets your expectation',
        },
        detail: {
          id: 'Berikan catatan koreksi yang spesifik dan ulangi siklus Review <-> Revisi seperlunya hingga selesai.',
          en: 'Give specific correction notes and repeat the Review <-> Revision loop until ready.',
        },
      },
    ],
  },
};

// Reusable contextual builders for Poster D domains so every single one of the 56 guides
// has honest, domain-specific steps without inventing fake tools or forcing 2 AIs on single-agent guides.

function buildSingleAgentPattern(params: {
  patternTitle: LocalizedText;
  patternSummary: LocalizedText;
  step1Title: LocalizedText;
  step1Detail: LocalizedText;
  step1Icon?: WorkflowStepIconId;
  step2Detail: LocalizedText;
  step3Title: LocalizedText;
  step3Detail: LocalizedText;
  step3Icon?: WorkflowStepIconId;
  step4Detail: LocalizedText;
  step5Detail: LocalizedText;
  toolFlexibilityNote?: LocalizedText;
  posterId?: WorkflowPosterId;
  attributionKind?: AttributionKind;
}): GuideVisualWorkflowMappingEntry {
  return {
    posterId: params.posterId ?? 'D',
    attributionKind: params.attributionKind ?? 'adapted-guide',
    patternTitle: params.patternTitle,
    patternSummary: params.patternSummary,
    toolFlexibilityNote: params.toolFlexibilityNote,
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: params.step1Icon ?? 'lightbulb',
        title: params.step1Title,
        detail: params.step1Detail,
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun instruksi di PolaAI', en: 'Build brief in PolaAI' },
        detail: params.step2Detail,
      },
      {
        stepNumber: 3,
        role: 'executor',
        icon: params.step3Icon ?? 'bot',
        title: params.step3Title,
        detail: params.step3Detail,
      },
      {
        stepNumber: 4,
        role: 'user',
        icon: 'search-check',
        title: { id: 'Periksa hasil AI', en: 'Inspect AI output' },
        detail: params.step4Detail,
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Revisi sampai sesuai', en: 'Revise until ready' },
        detail: params.step5Detail,
      },
    ],
  };
}

function buildMultiRoleVideoPattern(params: {
  posterId: WorkflowPosterId;
  attributionKind: AttributionKind;
  patternTitle: LocalizedText;
  patternSummary: LocalizedText;
  step1Title: LocalizedText;
  step1Detail: LocalizedText;
  plannerDetail: LocalizedText;
  executorTitle: LocalizedText;
  executorDetail: LocalizedText;
  reviewDetail: LocalizedText;
  toolFlexibilityNote?: LocalizedText;
}): GuideVisualWorkflowMappingEntry {
  return {
    posterId: params.posterId,
    attributionKind: params.attributionKind,
    patternTitle: params.patternTitle,
    patternSummary: params.patternSummary,
    toolFlexibilityNote: params.toolFlexibilityNote,
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: 'lightbulb',
        title: params.step1Title,
        detail: params.step1Detail,
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun brief awal', en: 'Draft kickoff brief' },
        detail: {
          id: 'Isi detail kebutuhan di PolaAI untuk membuat instruksi awal yang rapi.',
          en: 'Fill in the guide fields in PolaAI to prepare a structured kickoff brief.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        icon: 'bot',
        title: { id: 'Storyboard & prompt final', en: 'Storyboard & final prompt' },
        detail: params.plannerDetail,
      },
      {
        stepNumber: 4,
        role: 'executor',
        icon: 'film',
        title: params.executorTitle,
        detail: params.executorDetail,
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Audit & revisi berulang', en: 'Audit & iterate' },
        detail: params.reviewDetail,
      },
    ],
  };
}

function buildMultiRoleCodingPattern(params: {
  attributionKind: AttributionKind;
  patternTitle: LocalizedText;
  patternSummary: LocalizedText;
  step1Title: LocalizedText;
  step1Detail: LocalizedText;
  plannerDetail: LocalizedText;
  executorTitle: LocalizedText;
  executorDetail: LocalizedText;
  reviewDetail: LocalizedText;
  toolFlexibilityNote?: LocalizedText;
}): GuideVisualWorkflowMappingEntry {
  return {
    posterId: 'B',
    attributionKind: params.attributionKind,
    patternTitle: params.patternTitle,
    patternSummary: params.patternSummary,
    toolFlexibilityNote: params.toolFlexibilityNote,
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: 'lightbulb',
        title: params.step1Title,
        detail: params.step1Detail,
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun instruksi utama', en: 'Prepare kickoff brief' },
        detail: {
          id: 'Gunakan PolaAI untuk menyusun brief awal arsitektur dan batasan proyek.',
          en: 'Use PolaAI to draft a structured initial architecture and scope brief.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        icon: 'bot',
        title: { id: 'Rencana & prompt eksekusi', en: 'Plan & execution prompt' },
        detail: params.plannerDetail,
      },
      {
        stepNumber: 4,
        role: 'executor',
        icon: 'code',
        title: params.executorTitle,
        detail: params.executorDetail,
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Uji, laporkan & perbaiki', en: 'Test, report & refine' },
        detail: params.reviewDetail,
      },
    ],
  };
}

// Explicit mapping for ALL 56 existing guides (verified by guide ID).
// Poster A (3 guides): Motion Graphic workflows
// Poster B (3 guides): Multi-Role Vibe Coding / Bot / Apps Script workflows
// Poster C (3 guides): UI/UX Design & Upgrade workflows
// Poster D (47 guides): General AI workflow adapted to each domain
export const GUIDE_WORKFLOW_VISUAL_MAP: Record<
  string,
  GuideVisualWorkflowMappingEntry
> = {
  // =========================================================================
  // POSTER A — MOTION GRAPHIC (3 GUIDES)
  // =========================================================================
  'reels-promosi-produk': buildMultiRoleVideoPattern({
    posterId: 'A',
    attributionKind: 'owner-practice',
    patternTitle: {
      id: 'Pola Kerja Motion Graphic Multi-Peran',
      en: 'Multi-Role Motion Graphic Workflow',
    },
    patternSummary: {
      id: 'Kamu menyiapkan referensi & konsep, AI Perencana menyusun storyboard serta prompt plain text, lalu AI Pelaksana merender video sebelum kamu audit dan revisi.',
      en: 'You prepare the reference and concept, AI Planner builds the storyboard and plain-text prompt, and AI Executor renders the video before you audit and revise.',
    },
    step1Title: { id: 'Referensi & konsep', en: 'Reference & concept' },
    step1Detail: {
      id: 'Siapkan video referensi gaya, tema, serta pesan utama video.',
      en: 'Gather a style reference video, theme, and core message.',
    },
    plannerDetail: {
      id: 'AI Perencana membuat storyboard untuk kamu review, lalu menuliskan prompt plain text untuk pelaksana.',
      en: 'AI Planner drafts the storyboard for your review, then writes the plain-text execution prompt.',
    },
    executorTitle: { id: 'Render video', en: 'Generate video' },
    executorDetail: {
      id: 'Jalankan prompt di AI Pelaksana (Gemini Task Model Neon, Remotion, atau AI Video sesuai jalurmu).',
      en: 'Run the prompt in your chosen AI Executor (Gemini Task Model Neon, Remotion, or AI Video).',
    },
    reviewDetail: {
      id: 'Cek hasil video; jika perlu perbaikan, kirim ke AI Perencana untuk audit dan revisi ulang.',
      en: 'Review the output; if fixes are needed, send it back to AI Planner for audit and revision.',
    },
    toolFlexibilityNote: {
      id: 'Diagram lengkap mencontohkan jalur Gemini Task Model Neon. Kamu tetap bebas memakai jalur Claude Code + Remotion atau AI Video Generator sesuai pilihan di panduan ini.',
      en: 'The full diagram illustrates the Gemini Task Model Neon pathway. You can substitute Claude Code + Remotion or another AI Video Generator matching your chosen pathway.',
    },
  }),

  'explainer-fitur-saas': buildMultiRoleVideoPattern({
    posterId: 'A',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Animasi Penjelasan Produk (Motion UI)',
      en: 'Product Feature Explainer (Motion UI) Workflow',
    },
    patternSummary: {
      id: 'Alur dua tahap: AI Perencana memetakan alur fitur menjadi storyboard, lalu AI Pelaksana membangun animasi Motion UI untuk kamu tinjau.',
      en: 'Two-stage flow: AI Planner maps product features into a storyboard, then AI Executor builds the Motion UI animation for your review.',
    },
    step1Title: { id: 'Daftar fitur & UI', en: 'Features & UI shots' },
    step1Detail: {
      id: 'Siapkan urutan fitur utama, tangkapan layar UI, dan contoh gaya gerak.',
      en: 'Prepare the key feature sequence, UI screenshots, and motion style references.',
    },
    plannerDetail: {
      id: 'AI Perencana menyusun storyboard scene-by-scene dan prompt eksekusi setelah kamu setujui.',
      en: 'AI Planner creates a scene-by-scene storyboard and final execution prompt once approved.',
    },
    executorTitle: { id: 'Eksekusi animasi', en: 'Build animation' },
    executorDetail: {
      id: 'Jalankan prompt di Claude + Remotion atau AI Video Generator pilihanmu.',
      en: 'Run the prompt in Claude + Remotion or your chosen AI Video Generator.',
    },
    reviewDetail: {
      id: 'Cek keterbacaan teks, transisi UI, dan tempo; minta revisi ke AI Perencana bila perlu.',
      en: 'Verify text legibility, UI transitions, and pacing; iterate with AI Planner as needed.',
    },
    toolFlexibilityNote: {
      id: 'Setelah storyboard disetujui di AI untuk merencanakan, kamu dapat mengeksekusinya lewat Claude Code + Remotion maupun AI Video Generator lain sesuai perangkatmu.',
      en: 'Once you approve the storyboard in your AI for planning, you can execute it with Claude Code + Remotion or another AI Video Generator matching your setup.',
    },
  }),

  'intro-logo-dari-gambar-statis': buildMultiRoleVideoPattern({
    posterId: 'A',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Intro Logo Animasi Multi-Peran',
      en: 'Multi-Role Animated Logo Intro Workflow',
    },
    patternSummary: {
      id: 'AI Perencana menerjemahkan logo resmimu menjadi rencana gerak yang aman, lalu AI Pelaksana video merender animasinya sebelum kamu evaluasi.',
      en: 'AI Planner turns your official logo into a clear motion plan, then the video executor renders the animation for your review.',
    },
    step1Title: { id: 'Siapkan logo resmi', en: 'Prepare official logo' },
    step1Detail: {
      id: 'Siapkan file logo resolusi tinggi beserta gaya gerak yang diinginkan.',
      en: 'Prepare your high-resolution logo file and desired motion direction.',
    },
    plannerDetail: {
      id: 'AI Perencana merancang konsep gerak agar bentuk logo tetap konsisten, lalu membuat prompt final.',
      en: 'AI Planner designs motion cues that preserve logo integrity, then writes the final prompt.',
    },
    executorTitle: { id: 'Render intro logo', en: 'Render logo intro' },
    executorDetail: {
      id: 'Unggah logo dan tempel prompt di Google Flow atau AI Video Generator pilihanmu.',
      en: 'Upload your logo and paste the prompt into Google Flow or your chosen AI Video Generator.',
    },
    reviewDetail: {
      id: 'Pastikan huruf dan proporsi logo tidak berubah; revisi lewat AI Perencana jika masih meleset.',
      en: 'Check that logo lettering and proportions stay intact; iterate with AI Planner if needed.',
    },
    toolFlexibilityNote: {
      id: 'Setelah konsep gerak logo disetujui, jalankan instruksi eksekusi di Google Flow atau AI Video Generator lain yang mendukung unggah gambar referensi.',
      en: 'Once the logo motion plan is approved, run the execution prompt in Google Flow or another AI Video Generator that supports reference image upload.',
    },
  }),

  // =========================================================================
  // POSTER B — VIBE CODING / MULTI-ROLE DEVELOPMENT (3 GUIDES)
  // =========================================================================
  'arsitektur-multi-role-vibe-coding': buildMultiRoleCodingPattern({
    attributionKind: 'owner-practice',
    patternTitle: {
      id: 'Pola Kerja Multi-Role Vibe Coding',
      en: 'Multi-Role Vibe Coding Workflow',
    },
    patternSummary: {
      id: 'Pisahkan peran: AI Perencana (Agent A) mematangkan spesifikasi dan prompt eksekusi, sementara AI Vibe Coding (Agent B) menulis kode yang kamu uji dan laporkan kembali.',
      en: 'Separate roles cleanly: AI Planner (Agent A) refines specs and execution prompts while AI Vibe Coding (Agent B) writes code that you test and report back.',
    },
    step1Title: { id: 'Ide & konsep dasar', en: 'Idea & core scope' },
    step1Detail: {
      id: 'Tentukan tujuan aplikasi, pengguna utama, dan daftar fitur inti.',
      en: 'Define the app goal, target users, and essential feature list.',
    },
    plannerDetail: {
      id: 'Agent A mematangkan arsitektur, dokumen rencana, dan prompt plain text per tahap untuk kamu setujui.',
      en: 'Agent A drafts architecture, specs, and stage-by-stage plain-text prompts for your approval.',
    },
    executorTitle: { id: 'Eksekusi Vibe Coding', en: 'Run Vibe Coding' },
    executorDetail: {
      id: 'Jalankan prompt plain text di Antigravity, Codex, atau VS Code + Coding Agent.',
      en: 'Execute the plain-text prompt in Antigravity, Codex, or VS Code + Coding Agent.',
    },
    reviewDetail: {
      id: 'Uji hasil aplikasi, laporkan error atau catatan ke Agent A, lalu ulangi hingga selesai.',
      en: 'Test the build, report results or bugs to Agent A, and repeat until complete.',
    },
  }),

  'chatbot-telegram-pengembangan': buildMultiRoleCodingPattern({
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Pengembangan Chatbot Telegram',
      en: 'Telegram Chatbot Development Workflow',
    },
    patternSummary: {
      id: 'Kamu mendaftarkan token bot secara privat, AI Perencana menyusun alur perintah dan batasan keamanan, lalu AI Coding Pelaksana membangun kode botnya.',
      en: 'You keep bot tokens private, AI Planner designs commands and security boundaries, and the Coding Executor builds the bot code.',
    },
    step1Title: { id: 'Tujuan bot & token', en: 'Bot goal & token' },
    step1Detail: {
      id: 'Tentukan perintah utama bot dan daftarkan token di Telegram BotFather secara privat.',
      en: 'Define main bot commands and register the token privately via Telegram BotFather.',
    },
    plannerDetail: {
      id: 'Agent A merancang alur percakapan, batas keamanan data, serta prompt implementasi untuk kamu setujui.',
      en: 'Agent A drafts command flows, security guardrails, and implementation prompts for your approval.',
    },
    executorTitle: { id: 'Bangun kode bot', en: 'Build bot code' },
    executorDetail: {
      id: 'Jalankan prompt implementasi di AI Coding Agent pilihanmu tanpa membagikan token rahasia.',
      en: 'Run the implementation prompt in your chosen AI Coding Agent without exposing secret tokens.',
    },
    reviewDetail: {
      id: 'Uji setiap perintah di Telegram, laporkan kendala ke Agent A, lalu perbaiki hingga stabil.',
      en: 'Test every command in Telegram, report issues to Agent A, and refine until stable.',
    },
    toolFlexibilityNote: {
      id: 'Pola Vibe Coding di diagram lengkap juga berlaku untuk membangun chatbot Telegram dengan Coding Agent pilihanmu.',
      en: 'The Vibe Coding pattern in the full diagram applies directly to building Telegram bots with your preferred Coding Agent.',
    },
  }),

  'apps-script-dan-dashboard': buildMultiRoleCodingPattern({
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Google Apps Script & Dashboard',
      en: 'Google Apps Script & Dashboard Workflow',
    },
    patternSummary: {
      id: 'AI Perencana memetakan struktur Google Sheets dan KPI yang kamu butuhkan, lalu AI Coding Pelaksana menyusun kode Apps Script dan tampilan dashboard-nya.',
      en: 'AI Planner maps your Google Sheets columns and KPIs, then the Coding Executor writes the Apps Script and dashboard code.',
    },
    step1Title: { id: 'Struktur Sheets & KPI', en: 'Sheets schema & KPIs' },
    step1Detail: {
      id: 'Catat nama sheet, kolom data, dan indikator utama yang ingin ditampilkan.',
      en: 'List sheet names, column headers, and core KPIs to display.',
    },
    plannerDetail: {
      id: 'Agent A menyusun spesifikasi skrip, batas izin akses, serta prompt eksekusi untuk kamu tinjau.',
      en: 'Agent A drafts script specifications, access boundaries, and execution prompts for your review.',
    },
    executorTitle: { id: 'Buat skrip & dashboard', en: 'Build script & UI' },
    executorDetail: {
      id: 'Jalankan prompt di AI Coding Agent, lalu pasang kode ke Google Apps Script.',
      en: 'Run the prompt in your AI Coding Agent, then apply the code in Google Apps Script.',
    },
    reviewDetail: {
      id: 'Uji angka pada data contoh, cek izin sharing, dan laporkan perbaikan ke Agent A.',
      en: 'Verify calculations on sample data, check sharing permissions, and iterate with Agent A.',
    },
    toolFlexibilityNote: {
      id: 'Pola Vibe Coding pada diagram lengkap dapat dipakai dengan Coding Agent pilihanmu lalu ditempel ke editor Google Apps Script.',
      en: 'You can follow the full Vibe Coding diagram with your preferred Coding Agent and deploy the result to Google Apps Script.',
    },
  }),

  // =========================================================================
  // POSTER C — UI/UX DESIGN & UPGRADE (3 GUIDES)
  // =========================================================================
  'uiux-universal-website-aplikasi': {
    posterId: 'C',
    attributionKind: 'owner-practice',
    patternTitle: {
      id: 'Pola Kerja Desain & Upgrade UI/UX Multi-Peran',
      en: 'Multi-Role UI/UX Design & Upgrade Workflow',
    },
    patternSummary: {
      id: 'Kamu menyiapkan konteks produk dan referensi, AI Perencana menyusun struktur UX dan prompt plain text, lalu Agent Pelaksana UI menghasilkan tampilan untuk kamu review.',
      en: 'You provide product context and references, AI Planner drafts UX structure and a plain-text prompt, and the UI Executor generates screens for your review.',
    },
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: 'clipboard-list',
        title: { id: 'PRD & gambar referensi', en: 'Brief & visual references' },
        detail: {
          id: 'Siapkan penjelasan singkat aplikasi serta gambar referensi atau screenshot layar lama.',
          en: 'Prepare a concise product brief along with style references or current UI screenshots.',
        },
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun brief di PolaAI', en: 'Draft brief in PolaAI' },
        detail: {
          id: 'Gunakan PolaAI untuk menyusun instruksi awal desain atau audit UX.',
          en: 'Use PolaAI to compose a structured UI/UX design or audit kickoff prompt.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        icon: 'bot',
        title: { id: 'Arahan UX & prompt UI', en: 'UX plan & UI prompt' },
        detail: {
          id: 'AI Perencana menyusun struktur layout dan prompt plain text setelah kamu setujui.',
          en: 'AI Planner produces layout hierarchy and a plain-text prompt once approved.',
        },
      },
      {
        stepNumber: 4,
        role: 'executor',
        icon: 'palette',
        title: { id: 'Bangun desain UI', en: 'Generate UI design' },
        detail: {
          id: 'Jalankan prompt di Google Stitch, v0, atau Lovable untuk membangun tampilan.',
          en: 'Run the prompt in Google Stitch, v0, or Lovable to generate the interface.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Review screenshot & revisi', en: 'Review screenshot & iterate' },
        detail: {
          id: 'Unggah screenshot hasil desain ke AI Perencana dengan catatan revisi sampai rapi di desktop & HP.',
          en: 'Upload screenshots to AI Planner with specific tweaks until desktop and mobile views feel clear.',
        },
      },
    ],
  },

  'redesign-dashboard-saas': buildSingleAgentPattern({
    posterId: 'C',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Redesign Dashboard SaaS',
      en: 'SaaS Dashboard Redesign Workflow',
    },
    patternSummary: {
      id: 'Panduan ini dapat langsung dijalankan di 1 AI Desain UI (Google Stitch / v0 / Lovable) menggunakan brief rapi dari PolaAI, lalu kamu evaluasi dan revisi bertahap.',
      en: 'Run this guide directly in a single UI design AI (Google Stitch / v0 / Lovable) using a clear PolaAI brief, then review and refine iteratively.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan screenshot & metrik', en: 'Gather UI & key metrics' },
    step1Detail: {
      id: 'Catat masalah dashboard lama, metrik utama, dan referensi tampilan modern.',
      en: 'List current dashboard pain points, core metrics, and clean layout references.',
    },
    step2Detail: {
      id: 'Isi konteks produk dan komponen inti di PolaAI agar instruksi desain tidak melebar.',
      en: 'Fill in product context and core components in PolaAI for a focused redesign brief.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Desain UI', en: 'Run in UI Design AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Google Stitch, v0, atau Lovable untuk eksplorasi layout dan komponen.',
      en: 'Paste the brief into Google Stitch, v0, or Lovable to generate layout and component drafts.',
    },
    step4Detail: {
      id: 'Cek keterbacaan angka, kontras, hierarki navigasi, dan responsif di layar kecil.',
      en: 'Inspect data legibility, contrast, navigation hierarchy, and mobile responsiveness.',
    },
    step5Detail: {
      id: 'Sampaikan revisi spesifik (warna, jarak, tabel, atau tombol) sampai dashboard nyaman dipakai.',
      en: 'Request targeted adjustments (colors, spacing, tables, actions) until ready.',
    },
    toolFlexibilityNote: {
      id: 'Panduan ini dapat langsung dijalankan di 1 AI Desain UI (Google Stitch, v0, atau Lovable). Jika ingin audit UX/PRD lebih mendalam terlebih dahulu, kamu tetap boleh memulai di AI untuk merencanakan (ChatGPT, Gemini, atau Claude).',
      en: 'This guide can run directly in 1 UI Design AI (Google Stitch, v0, or Lovable). If you want a deeper UX audit or PRD first, you can optionally start in an AI for planning (ChatGPT, Gemini, or Claude).',
    },
  }),

  'audit-upgrade-checkout': buildSingleAgentPattern({
    posterId: 'C',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Audit & Upgrade Halaman Checkout',
      en: 'Checkout Page Audit & Upgrade Workflow',
    },
    patternSummary: {
      id: 'Susun temuan friksi checkout di PolaAI, jalankan perbaikan tampilan di AI Desain UI pilihanmu, lalu uji alur formulir hingga mudah dipakai di HP.',
      en: 'Structure checkout friction points in PolaAI, generate improved screens in your UI Design AI, and verify form usability on mobile.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Catat titik friksi checkout', en: 'List checkout friction' },
    step1Detail: {
      id: 'Siapkan tangkapan layar checkout saat ini dan kendala yang paling sering bikin pembeli batal.',
      en: 'Gather current checkout screenshots and top drop-off issues.',
    },
    step2Detail: {
      id: 'Susun brief perbaikan alur formulir, ringkasan biaya, dan CTA di PolaAI.',
      en: 'Draft a clear upgrade brief for form fields, price summary, and CTAs in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Desain UI', en: 'Run in UI Design AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Google Stitch, v0, atau Lovable untuk menghasilkan varian desktop & mobile.',
      en: 'Paste the prompt into Google Stitch, v0, or Lovable to produce desktop and mobile layouts.',
    },
    step4Detail: {
      id: 'Periksa kejelasan total harga, validasi input, kepercayaan pembayaran, dan tombol utama di HP.',
      en: 'Check price clarity, input validation states, trust cues, and mobile primary CTA reachability.',
    },
    step5Detail: {
      id: 'Lakukan revisi bertahap sampai alur checkout terasa ringkas dan bebas kebingungan.',
      en: 'Iterate until the checkout experience feels effortless and unambiguous.',
    },
    toolFlexibilityNote: {
      id: 'Panduan ini dapat langsung dijalankan di 1 AI Desain UI (Google Stitch, v0, atau Lovable), atau diawali di AI untuk merencanakan bila ingin memetakan audit friksi checkout lebih dulu.',
      en: 'This guide can run directly in 1 UI Design AI (Google Stitch, v0, or Lovable), or start in an AI for planning if you want to map checkout friction first.',
    },
  }),

  // =========================================================================
  // POSTER D — GENERAL AI WORKFLOW ADAPTED TO EACH DOMAIN (47 GUIDES)
  // =========================================================================

  // --- Video Cinematic (multi-tool / multi-role under Poster D) ---
  'iklan-sinematik-produk': buildMultiRoleVideoPattern({
    posterId: 'D',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Iklan Sinematik Produk',
      en: 'Cinematic Product Ad Workflow',
    },
    patternSummary: {
      id: 'Kamu siapkan foto produk dan konsep, AI Perencana menyusun shot sinematik, lalu AI Video Generator merender klip untuk kamu review.',
      en: 'You provide product photos and brief, AI Planner scripts cinematic shots, and the AI Video Generator renders clips for your review.',
    },
    step1Title: { id: 'Foto produk & brief', en: 'Product photo & brief' },
    step1Detail: {
      id: 'Siapkan foto produk jelas, keunggulan utama, serta nuansa visual iklan.',
      en: 'Prepare crisp product photos, key selling points, and desired ad mood.',
    },
    plannerDetail: {
      id: 'AI Perencana (Gemini) menyusun naskah shot, pencahayaan, dan prompt video.',
      en: 'AI Planner (Gemini) writes shot descriptions, lighting cues, and video prompts.',
    },
    executorTitle: { id: 'Render video sinematik', en: 'Generate video clips' },
    executorDetail: {
      id: 'Jalankan prompt di Google Flow / Veo atau generator video pilihanmu.',
      en: 'Run the prompts in Google Flow / Veo or your chosen AI video tool.',
    },
    reviewDetail: {
      id: 'Periksa konsistensi bentuk produk, gerak kamera, dan revisi klip yang kurang pas.',
      en: 'Inspect product fidelity and camera motion, then refine any off-target shots.',
    },
  }),

  'film-pendek-brand-story': buildMultiRoleVideoPattern({
    posterId: 'D',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Film Pendek Brand Story',
      en: 'Brand Storytelling Short Film Workflow',
    },
    patternSummary: {
      id: 'Ubah nilai brand menjadi cerita visual: AI Perencana merangkai alur adegan dan prompt, lalu AI Video Generator merender klipnya untuk kamu seleksi.',
      en: 'Turn brand values into visual storytelling: AI Planner structures scenes and prompts, then the AI Video Generator renders clips for review.',
    },
    step1Title: { id: 'Nilai brand & cerita', en: 'Brand values & story' },
    step1Detail: {
      id: 'Tentukan pesan emosional, karakter utama, dan suasana cerita brand.',
      en: 'Define the emotional message, protagonist, and visual tone of the story.',
    },
    plannerDetail: {
      id: 'AI Perencana menyusun alur adegan, narasi, dan prompt visual yang konsisten.',
      en: 'AI Planner drafts scene flow, narration, and visually consistent prompts.',
    },
    executorTitle: { id: 'Render adegan video', en: 'Generate video scenes' },
    executorDetail: {
      id: 'Jalankan prompt per adegan di Google Flow / Veo atau tool video AI pilihanmu.',
      en: 'Generate each scene in Google Flow / Veo or your preferred AI video tool.',
    },
    reviewDetail: {
      id: 'Tinjau alur emosi dan kesinambungan antar-adegan, lalu perbaiki bagian yang kurang menyatu.',
      en: 'Review emotional pacing and continuity between scenes, revising clips where needed.',
    },
  }),

  'short-movie-cinematic': buildMultiRoleVideoPattern({
    posterId: 'D',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Short Movie Cinematic Multi-Peran',
      en: 'Multi-Role Cinematic Short Movie Workflow',
    },
    patternSummary: {
      id: 'AI Perencana menyusun naskah dan shotlist untuk kamu setujui dulu, sebelum AI Video Generator merender setiap adegan film pendek.',
      en: 'AI Planner drafts the script and shotlist for your approval before the AI Video Generator renders each scene.',
    },
    step1Title: { id: 'Premis & suasana film', en: 'Premise & film mood' },
    step1Detail: {
      id: 'Tentukan ide cerita, konflik singkat, tokoh, dan nuansa sinematik.',
      en: 'Outline the premise, short conflict, characters, and cinematic mood.',
    },
    plannerDetail: {
      id: 'AI Perencana membangun naskah, storyboard, dan prompt shot yang kamu review dulu.',
      en: 'AI Planner creates the script, storyboard, and shot prompts for your approval.',
    },
    executorTitle: { id: 'Render adegan film', en: 'Generate film scenes' },
    executorDetail: {
      id: 'Jalankan prompt yang sudah disetujui di Google Flow / Veo atau generator video kompatibel.',
      en: 'Run approved prompts in Google Flow / Veo or a compatible AI video generator.',
    },
    reviewDetail: {
      id: 'Evaluasi konsistensi tokoh, cahaya, dan transisi; revisi prompt jika perlu render ulang.',
      en: 'Check character consistency, lighting, and transitions; revise prompts as needed.',
    },
  }),

  // --- Jingle & Musik (single-agent) ---
  'jingle-brand-iklan': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Jingle Brand & Iklan',
      en: 'Brand Jingle & Ad Audio Workflow',
    },
    patternSummary: {
      id: 'Susun karakter brand dan lirik singkat lewat PolaAI, buat audio di AI pilihanmu, lalu dengarkan ulang ritme dan kejelasan pesannya.',
      en: 'Define brand tone and short lyrics in PolaAI, generate audio in your chosen AI tool, then review rhythm and message clarity.',
    },
    step1Title: { id: 'Pesan & mood jingle', en: 'Message & jingle mood' },
    step1Detail: {
      id: 'Tentukan nama brand, tagline utama, durasi 15-30 detik, dan genre musik.',
      en: 'Decide the brand name, tagline, 15-30s duration, and music genre.',
    },
    step2Detail: {
      id: 'Isi detail brand di PolaAI untuk menghasilkan brief lirik dan aransemen yang fokus.',
      en: 'Fill in brand details in PolaAI to produce a clear lyric and music brief.',
    },
    step3Title: { id: 'Hasilkan konsep & audio', en: 'Generate lyrics & audio' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini / AI Musik (mis. Google Flow Music) untuk membuat draf jingle.',
      en: 'Paste the brief into Gemini or your AI music tool (e.g. Google Flow Music) to create drafts.',
    },
    step4Detail: {
      id: 'Dengarkan kejelasan pelafalan brand, tempo, serta kesesuaian energi dengan iklanmu.',
      en: 'Listen for brand pronunciation clarity, pacing, and energy fit.',
    },
    step5Detail: {
      id: 'Sesuaikan lirik atau gaya instrumen, lalu rapikan potongan akhir di editor audio bila perlu.',
      en: 'Adjust lyrics or instrument cues and polish the final cut in your audio editor if needed.',
    },
  }),

  'bgm-podcast-broadcast': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Musik Latar (BGM) Podcast & Siaran',
      en: 'Podcast & Broadcast BGM Workflow',
    },
    patternSummary: {
      id: 'Rancang suasana audio yang tidak mengganggu suara pembicara, jalankan di AI pilihanmu, lalu uji langsung bersama rekaman vokal.',
      en: 'Design non-intrusive background mood, generate drafts in your AI tool, and test directly underneath spoken vocals.',
    },
    step1Title: { id: 'Tema & nuansa siaran', en: 'Show topic & mood' },
    step1Detail: {
      id: 'Tentukan jenis acara, segmen (intro, latar, outro), serta tingkat ketenangan musik.',
      en: 'Pick your show type, segment (intro, bed, outro), and desired calm/energy level.',
    },
    step2Detail: {
      id: 'Susun instruksi tempo, instrumen, dan batas dinamika audio melalui PolaAI.',
      en: 'Draft tempo, instrument, and loudness cues cleanly with PolaAI.',
    },
    step3Title: { id: 'Buat draf musik latar', en: 'Generate BGM drafts' },
    step3Detail: {
      id: 'Jalankan instruksi di Gemini / Google Flow Music untuk mendapatkan variasi trek latar.',
      en: 'Run the brief in Gemini / Google Flow Music to generate background track options.',
    },
    step4Detail: {
      id: 'Uji putar bersama suara pembicara agar musik tidak menutupi vokal.',
      en: 'Test playback under spoken voice to confirm the music never competes with speech.',
    },
    step5Detail: {
      id: 'Minta penyesuaian tempo atau instrumen sampai nyaman didengar dalam durasi panjang.',
      en: 'Refine tempo or instrumentation until comfortable for full-episode listening.',
    },
  }),

  // --- Edit Photo (single-agent) ---
  'retouch-katalog-kopi': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Retouch Foto Produk Studio',
      en: 'Studio Product Photo Retouch Workflow',
    },
    patternSummary: {
      id: 'Siapkan foto produk mentahmu, susun instruksi retouch yang menjaga bentuk asli produk di PolaAI, lalu evaluasi detailnya sebelum dipakai.',
      en: 'Start with your raw product photo, craft a faithful retouch brief in PolaAI, and verify product accuracy before publishing.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan foto produk asli', en: 'Prepare raw product photo' },
    step1Detail: {
      id: 'Pilih foto produk tajam dan tentukan bagian yang boleh vs tidak boleh diubah.',
      en: 'Pick a clear product photo and decide what must stay unchanged.',
    },
    step2Detail: {
      id: 'Isi pencahayaan, latar studio, dan detail label di PolaAI agar instruksi spesifik.',
      en: 'Specify lighting, studio backdrop, and label preservation in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Photo Editor', en: 'Run in AI Photo Editor' },
    step3Detail: {
      id: 'Unggah foto asli dan tempel instruksi ke aplikasi AI edit foto pilihanmu.',
      en: 'Upload the original photo and paste the instruction into your AI photo tool.',
    },
    step4Detail: {
      id: 'Periksa bentuk kemasan, teks label, warna produk, serta bayangan agar tetap realistis.',
      en: 'Inspect packaging shape, label text, true color, and natural shadows.',
    },
    step5Detail: {
      id: 'Perbaiki bagian pencahayaan atau detail kecil secara bertahap sampai siap katalog.',
      en: 'Refine lighting or minor artifacts iteratively until catalog-ready.',
    },
  }),

  'color-grading-potret-editorial': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Edit & Retouch Potret',
      en: 'Portrait Edit & Retouch Workflow',
    },
    patternSummary: {
      id: 'Jaga kemiripan wajah asli dengan instruksi terarah dari PolaAI, jalankan di AI edit foto pilihanmu, lalu periksa hasil detail kulit dan latar.',
      en: 'Preserve facial identity using a structured PolaAI brief, run it in your AI photo editor, and check skin texture and background quality.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan foto & gaya edit', en: 'Prepare photo & edit goal' },
    step1Detail: {
      id: 'Pilih foto sumber yang jelas dan tentukan perubahan warna, latar, atau gaya visual.',
      en: 'Choose a clear source photo and define color, backdrop, or style goals.',
    },
    step2Detail: {
      id: 'Pilih jenis instruksi di PolaAI lalu lengkapi detail suasana dan batasan edit.',
      en: 'Pick the matching prompt in PolaAI and fill in mood and edit boundaries.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Photo Editor', en: 'Run in AI Photo Editor' },
    step3Detail: {
      id: 'Unggah foto unggahanmu beserta instruksi dari PolaAI ke aplikasi AI edit foto.',
      en: 'Upload your photo with the PolaAI prompt into your AI photo editor.',
    },
    step4Detail: {
      id: 'Cek kemiripan wajah, tekstur alami, batas rambut/bahu, dan keserasian warna.',
      en: 'Verify likeness, natural skin texture, clean edges, and balanced colors.',
    },
    step5Detail: {
      id: 'Ubah intensitas warna atau pencahayaan lewat revisi singkat hingga pas.',
      en: 'Fine-tune color intensity or lighting through focused follow-up revisions.',
    },
  }),

  // --- Upgrade Photo (single-agent) ---
  'upscale-properti-interior': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Upscale Foto Properti & Interior',
      en: 'Property & Interior Photo Upscale Workflow',
    },
    patternSummary: {
      id: 'Tingkatkan ketajaman foto ruangan tanpa mengubah struktur bangunan: susun batas edit di PolaAI, proses di AI Upscaler, lalu cek kejujuran material.',
      en: 'Sharpen interior photos without altering room geometry: set strict boundaries in PolaAI, run in your AI upscaler, and verify materials.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Foto asli & catatan ruang', en: 'Original photo & room notes' },
    step1Detail: {
      id: 'Siapkan foto ruangan asli serta daftar material yang wajib dipertahankan.',
      en: 'Gather the original room photo and materials that must remain accurate.',
    },
    step2Detail: {
      id: 'Susun instruksi ketajaman, koreksi cahaya, dan larangan ubah struktur di PolaAI.',
      en: 'Draft sharpening, lighting balance, and no-alteration rules in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Proses di AI Photo Upscaler', en: 'Run in AI Photo Upscaler' },
    step3Detail: {
      id: 'Unggah foto dan jalankan instruksi di AI Photo Upscaler / Editor pilihanmu.',
      en: 'Upload the photo and run the brief in your AI photo upscaler or editor.',
    },
    step4Detail: {
      id: 'Periksa garis dinding, tekstur lantai, jendela, dan pastikan tidak ada objek palsu.',
      en: 'Inspect straight lines, flooring texture, windows, and confirm zero hallucinated objects.',
    },
    step5Detail: {
      id: 'Turunkan kekuatan edit atau revisi instruksi bila hasil terlihat berlebihan.',
      en: 'Dial back strength or adjust the prompt if textures look over-processed.',
    },
  }),

  'upgrade-foto-kuliner-umkm': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Upgrade Foto Kuliner UMKM',
      en: 'UMKM Culinary Photo Upgrade Workflow',
    },
    patternSummary: {
      id: 'Ubah foto menu HP jadi lebih menggugah tanpa menipu bentuk makanan asli lewat brief PolaAI, eksekusi AI foto, dan pengecekan porsi.',
      en: 'Improve smartphone food photos appetizingly without misrepresenting actual dishes via a PolaAI brief, AI editor, and honesty check.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan foto menu HP', en: 'Prepare smartphone menu photo' },
    step1Detail: {
      id: 'Pilih foto hidangan terbaik beserta informasi porsi dan penyajian aslinya.',
      en: 'Pick your clearest dish photo and note real portion and garnish details.',
    },
    step2Detail: {
      id: 'Isi jenis makanan, pencahayaan hangat, dan batas kejujuran visual di PolaAI.',
      en: 'Fill in dish type, warm lighting cues, and authenticity guardrails in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Photo Editor', en: 'Run in AI Photo Editor' },
    step3Detail: {
      id: 'Unggah foto makanan dan tempel instruksi ke AI Photo Upscaler / Editor pilihanmu.',
      en: 'Upload the food photo and paste the instruction into your AI photo tool.',
    },
    step4Detail: {
      id: 'Pastikan tampilan makanan tetap sesuai produk nyata yang diterima pembeli.',
      en: 'Check that the enhanced dish still accurately represents what customers receive.',
    },
    step5Detail: {
      id: 'Revisi pencahayaan atau kebersihan latar meja hingga siap untuk menu dan marketplace.',
      en: 'Refine lighting or tabletop cleanliness until ready for menus and listings.',
    },
  }),

  'restorasi-dan-colorize-foto': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Restorasi & Pewarnaan Foto',
      en: 'Photo Restoration & Colorization Workflow',
    },
    patternSummary: {
      id: 'Perbaiki goresan, pudar, atau warna foto lama secara hati-hati dengan batas pelestarian wajah dari PolaAI lalu cek kemiripan aslinya.',
      en: 'Repair scratches, fading, or color carefully with likeness-preservation rules from PolaAI, then compare closely with the original.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Scan foto & batas edit', en: 'Scan photo & edit limits' },
    step1Detail: {
      id: 'Siapkan hasil scan foto lama dan catatan warna pakaian/latar jika diketahui.',
      en: 'Prepare a clean scan and any known color notes for clothing or setting.',
    },
    step2Detail: {
      id: 'Susun instruksi restorasi dan pelestarian ekspresi asli di PolaAI.',
      en: 'Build restoration and facial-preservation instructions in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Proses di AI Photo Editor', en: 'Run in AI Photo Editor' },
    step3Detail: {
      id: 'Unggah foto lama bersama instruksi PolaAI ke aplikasi AI edit foto pilihanmu.',
      en: 'Upload the old photo with the PolaAI prompt into your AI photo tool.',
    },
    step4Detail: {
      id: 'Bandingkan berdampingan dengan foto asli untuk mengecek wajah, detail, dan kewajaran warna.',
      en: 'Compare side-by-side with the original to check faces, details, and natural colors.',
    },
    step5Detail: {
      id: 'Minta koreksi warna kulit atau area rusak yang masih tersisa hingga rapi.',
      en: 'Request targeted corrections on skin tones or remaining blemishes until clean.',
    },
  }),

  // --- Generasi Gambar AI (single-agent) ---
  'potret-dan-karakter': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Generasi Potret & Karakter AI',
      en: 'AI Portrait & Character Generation Workflow',
    },
    patternSummary: {
      id: 'Susun ciri karakter, komposisi, dan pencahayaan di PolaAI sebelum dijalankan di AI Image Generator, lalu seleksi dan revisi detailnya.',
      en: 'Define character traits, framing, and lighting in PolaAI before running in an AI Image Generator, then inspect and refine details.',
    },
    step1Title: { id: 'Konsep karakter & gaya', en: 'Character & style concept' },
    step1Detail: {
      id: 'Tentukan tampilan tokoh, ekspresi, pakaian, rasio gambar, dan nuansa visual.',
      en: 'Define character appearance, expression, attire, aspect ratio, and mood.',
    },
    step2Detail: {
      id: 'Isi detail visual terstruktur di PolaAI agar hasil gambar tidak acak.',
      en: 'Fill structured visual variables in PolaAI so the generated image stays focused.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Image Generator', en: 'Run in AI Image Generator' },
    step3Detail: {
      id: 'Tempel instruksi ke AI Image Generator pilihanmu untuk membuat beberapa variasi.',
      en: 'Paste the prompt into your chosen AI Image Generator to create visual options.',
    },
    step4Detail: {
      id: 'Periksa anatomi tangan/wajah, pencahayaan, dan kesesuaian gaya karakter.',
      en: 'Check hands, facial details, lighting, and character style consistency.',
    },
    step5Detail: {
      id: 'Perbaiki deskripsi pose atau suasana lalu generate ulang hingga sesuai.',
      en: 'Adjust pose or lighting cues and regenerate until it matches your vision.',
    },
  }),

  'foto-produk-dan-komersial': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Foto Produk & Mockup AI',
      en: 'Commercial Product & Mockup AI Workflow',
    },
    patternSummary: {
      id: 'Siapkan foto produk dan nuansa komersial, susun prompt di PolaAI, jalankan di AI Image Generator, lalu pastikan keakuratan produknya.',
      en: 'Combine product context and commercial styling in PolaAI, generate visuals in your AI image tool, and verify product accuracy.',
    },
    step1Title: { id: 'Produk & skenario visual', en: 'Product & visual scene' },
    step1Detail: {
      id: 'Siapkan referensi produk, suasana latar, properti pendukung, dan target audiens.',
      en: 'Prepare product references, backdrop mood, props, and target audience.',
    },
    step2Detail: {
      id: 'Susun instruksi komposisi komersial dan pencahayaan di PolaAI.',
      en: 'Draft commercial composition and lighting instructions in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Jalankan di AI Image Generator', en: 'Run in AI Image Generator' },
    step3Detail: {
      id: 'Tempel instruksi (dan foto produk jika didukung) di AI Image Generator pilihanmu.',
      en: 'Paste the prompt (with product reference if supported) in your AI image tool.',
    },
    step4Detail: {
      id: 'Periksa proporsi produk, pantulan cahaya, dan ruang kosong untuk teks promosi.',
      en: 'Inspect product proportions, reflections, and clean space for promotional copy.',
    },
    step5Detail: {
      id: 'Revisi latar atau sudut kamera sampai gambar layak dipakai di iklan atau katalog.',
      en: 'Refine backdrop or camera angle until ready for ads or catalogs.',
    },
  }),

  'identitas-visual-dan-ilustrasi': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Konsep Logo, Maskot & Ilustrasi',
      en: 'Logo Concept, Mascot & Illustration Workflow',
    },
    patternSummary: {
      id: 'Eksplorasi arah visual brand lewat brief terstruktur di PolaAI, buat variasi konsep di AI Image Generator, lalu evaluasi keunikan dan keterbacaannya.',
      en: 'Explore brand visual direction via a structured PolaAI brief, generate options in an AI Image Generator, and evaluate clarity.',
    },
    step1Title: { id: 'Brief brand & karakter visual', en: 'Brand brief & visual traits' },
    step1Detail: {
      id: 'Tentukan kepribadian brand, palet warna, gaya ilustrasi, dan media pemakaian.',
      en: 'Define brand personality, color palette, illustration style, and usage context.',
    },
    step2Detail: {
      id: 'Susun instruksi bentuk, gaya garis, dan batasan elemen di PolaAI.',
      en: 'Compose shape, line style, and visual constraint instructions in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Eksplorasi di AI Image Generator', en: 'Explore in AI Image Generator' },
    step3Detail: {
      id: 'Tempel instruksi ke AI Image Generator pilihanmu untuk membandingkan beberapa konsep.',
      en: 'Paste the prompt into your AI Image Generator to compare visual directions.',
    },
    step4Detail: {
      id: 'Cek keterbacaan dalam ukuran kecil, kesederhanaan bentuk, dan kecocokan dengan brand.',
      en: 'Check legibility at small sizes, visual simplicity, and brand fit.',
    },
    step5Detail: {
      id: 'Sempurnakan arah konsep terpilih sebelum dirapikan ke format vektor/final.',
      en: 'Refine the chosen direction before finalizing into vector or production assets.',
    },
  }),

  'lingkungan-dan-concept-art': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Landscape, Interior & Concept Art',
      en: 'Landscape, Interior & Concept Art Workflow',
    },
    patternSummary: {
      id: 'Rancang ruang, atmosfer, dan sudut pandang kamera melalui PolaAI, render di AI Image Generator, lalu koreksi perspektif dan detail ruangnya.',
      en: 'Define space, atmosphere, and camera framing in PolaAI, render in your AI Image Generator, and inspect perspective and detail.',
    },
    step1Title: { id: 'Konsep ruang & suasana', en: 'Space & atmosphere concept' },
    step1Detail: {
      id: 'Tentukan jenis lingkungan, waktu/cahaya, gaya arsitektur, dan titik fokus.',
      en: 'Define setting type, time of day, architectural style, and focal point.',
    },
    step2Detail: {
      id: 'Isi detail komposisi, palet warna, dan kedalaman ruang di PolaAI.',
      en: 'Fill composition, color palette, and depth details in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Render di AI Image Generator', en: 'Render in AI Image Generator' },
    step3Detail: {
      id: 'Jalankan instruksi di AI Image Generator pilihanmu untuk membuat visual scene.',
      en: 'Run the brief in your chosen AI Image Generator to render the scene.',
    },
    step4Detail: {
      id: 'Periksa perspektif, skala objek, dan pencahayaan agar terasa meyakinkan.',
      en: 'Verify perspective, object scale, and lighting coherence.',
    },
    step5Detail: {
      id: 'Sesuaikan detail elemen atau mood cahaya lalu generate ulang hingga tepat.',
      en: 'Adjust scene elements or lighting mood and regenerate until satisfied.',
    },
  }),

  // --- Marketing & Konten ---
  'poster-hard-selling-promo': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Poster Promo Hard Selling',
      en: 'Hard-Selling Promo Poster Workflow',
    },
    patternSummary: {
      id: 'Kumpulkan fakta promo yang akurat, susun konsep & teks poster di PolaAI, eksekusi di AI pilihanmu, lalu cek harga dan CTA sebelum terbit.',
      en: 'Gather verified promo facts, draft poster structure and copy in PolaAI, run in your AI tool, and verify pricing and CTA before publishing.',
    },
    step1Title: { id: 'Detail promo & penawaran', en: 'Promo facts & offer' },
    step1Detail: {
      id: 'Siapkan nama produk, harga/diskon nyata, batas waktu promo, dan cara beli.',
      en: 'Prepare product name, real discount/price, deadline, and how to order.',
    },
    step2Detail: {
      id: 'Susun instruksi headline, hierarki visual, dan CTA tegas lewat PolaAI.',
      en: 'Build headline, visual hierarchy, and strong CTA instructions in PolaAI.',
    },
    step3Title: { id: 'Buat konsep & visual di AI', en: 'Draft copy & visual in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke AI pilihanmu (Gemini/Claude + AI Visual/Canva) untuk menghasilkan draf poster.',
      en: 'Paste into your AI tool (Gemini/Claude + visual tool/Canva) to generate poster drafts.',
    },
    step4Detail: {
      id: 'Cek ulang angka harga, ejaan teks, kontras baca, dan kejelasan tombol ajakan.',
      en: 'Double-check prices, spelling, text contrast, and CTA clarity.',
    },
    step5Detail: {
      id: 'Rapikan tata letak dan teks final di editor desain (Canva/Figma) sampai siap unggah.',
      en: 'Polish final typography and layout in Canva/Figma before posting.',
    },
  }),

  'poster-soft-selling-edukasi': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Poster Edukatif & Soft Selling',
      en: 'Educational Soft-Selling Poster Workflow',
    },
    patternSummary: {
      id: 'Ubah manfaat produk menjadi pesan edukatif yang nyaman dibaca: susun di PolaAI, olah dengan AI pilihanmu, lalu cek alur pesan dan visualnya.',
      en: 'Turn product benefits into helpful educational messaging via PolaAI and your chosen AI tool, then verify message flow and readability.',
    },
    step1Title: { id: 'Topik edukasi & audiens', en: 'Topic & audience' },
    step1Detail: {
      id: 'Tentukan masalah audiens, poin edukasi utama, dan kaitan halus ke produk.',
      en: 'Identify audience pain points, core takeaway, and subtle product tie-in.',
    },
    step2Detail: {
      id: 'Susun kerangka pesan storytelling dan arahan visual poster di PolaAI.',
      en: 'Structure storytelling copy and poster visual cues in PolaAI.',
    },
    step3Title: { id: 'Hasilkan draf di AI', en: 'Generate draft in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Claude / Gemini dan alat visual pilihanmu.',
      en: 'Run the brief in Claude / Gemini and your preferred visual tool.',
    },
    step4Detail: {
      id: 'Pastikan isi bermanfaat, tidak terasa memaksa, dan mudah dipindai dalam 3 detik.',
      en: 'Confirm the message feels helpful, natural, and scannable in seconds.',
    },
    step5Detail: {
      id: 'Perhalus kalimat dan tata letak akhir sebelum dibagikan ke audiens.',
      en: 'Refine wording and final layout before publishing.',
    },
  }),

  'carousel-edukasi-7-slide': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Carousel Edukasi 7 Slide',
      en: '7-Slide Educational Carousel Workflow',
    },
    patternSummary: {
      id: 'Rancang alur hook sampai ajakan aksi per slide menggunakan PolaAI dan AI penulis pilihanmu, lalu cek kepadatan teks agar nyaman dibaca di HP.',
      en: 'Map slide-by-slide flow from hook to CTA using PolaAI and your AI assistant, then trim text for crisp mobile reading.',
    },
    step1Title: { id: 'Topik & tujuan carousel', en: 'Topic & carousel goal' },
    step1Detail: {
      id: 'Tentukan topik inti, target pembaca, serta aksi yang diharapkan di slide terakhir.',
      en: 'Choose the main topic, audience, and desired final-slide action.',
    },
    step2Detail: {
      id: 'Isi konteks materi di PolaAI untuk menyusun brief naskah 7 slide terstruktur.',
      en: 'Fill in content context in PolaAI for a structured 7-slide script brief.',
    },
    step3Title: { id: 'Susun naskah 7 slide di AI', en: 'Draft 7 slides in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini / Claude untuk menghasilkan hook, isi per slide, dan arahan visual.',
      en: 'Paste into Gemini / Claude to generate hooks, per-slide copy, and layout cues.',
    },
    step4Detail: {
      id: 'Periksa agar tiap slide ringkas, alur antar-slide nyambung, dan bebas informasi keliru.',
      en: 'Ensure each slide is concise, flows smoothly, and stays factually accurate.',
    },
    step5Detail: {
      id: 'Revisi hook atau panjang kalimat sebelum dipindahkan ke Canva / Figma.',
      en: 'Tighten hooks and phrasing before laying out slides in Canva / Figma.',
    },
  }),

  'carousel-studi-kasus-klien': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Carousel Studi Kasus Klien',
      en: 'Client Case Study Carousel Workflow',
    },
    patternSummary: {
      id: 'Susun cerita transformasi klien berdasarkan data nyata di PolaAI, rangkai naskah slide di AI pilihanmu, lalu verifikasi angka dan izin privasi.',
      en: 'Frame real client transformations in PolaAI, draft slide copy in your AI tool, and verify every metric and privacy permission.',
    },
    step1Title: { id: 'Data nyata studi kasus', en: 'Verified case facts' },
    step1Detail: {
      id: 'Kumpulkan kondisi awal, langkah solusi, hasil nyata, dan persetujuan klien.',
      en: 'Gather real baseline metrics, actions taken, outcomes, and client consent.',
    },
    step2Detail: {
      id: 'Susun brief alur Masalah -> Proses -> Hasil secara jujur lewat PolaAI.',
      en: 'Structure an honest Problem -> Process -> Result brief in PolaAI.',
    },
    step3Title: { id: 'Rangkai naskah di AI', en: 'Draft case slides in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Claude / AI pilihanmu untuk menyusun cerita per slide.',
      en: 'Run the brief in Claude or your chosen AI to draft slide storytelling.',
    },
    step4Detail: {
      id: 'Cocokkan seluruh angka dengan bukti nyata dan hindari klaim berlebihan.',
      en: 'Verify all numbers against real records and remove exaggerated claims.',
    },
    step5Detail: {
      id: 'Sesuaikan nada bahasa brand lalu tata visualnya di Figma / Canva.',
      en: 'Align tone with your brand voice before designing in Figma / Canva.',
    },
  }),

  'kalender-konten-30-hari': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Kalender Konten 30 Hari',
      en: '30-Day Content Calendar Workflow',
    },
    patternSummary: {
      id: 'Tentukan pilar konten dan kapasitas tim di PolaAI, susun jadwal 30 hari bersama AI pilihanmu, lalu evaluasi realistis tidaknya eksekusi harian.',
      en: 'Set content pillars and team capacity in PolaAI, generate a 30-day plan with AI, and check daily execution realism.',
    },
    step1Title: { id: 'Tujuan & kapasitas konten', en: 'Goals & team capacity' },
    step1Detail: {
      id: 'Catat kanal publikasi, jadwal unggah realistis, produk fokus, dan momen penting bulan ini.',
      en: 'List channels, realistic posting frequency, focus offers, and key dates.',
    },
    step2Detail: {
      id: 'Isi parameter kampanye di PolaAI untuk menyusun instruksi kalender editorial.',
      en: 'Fill campaign parameters in PolaAI for a structured editorial calendar brief.',
    },
    step3Title: { id: 'Susun kalender di AI', en: 'Generate calendar in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini / Claude untuk menghasilkan tabel ide dan jadwal 30 hari.',
      en: 'Paste into Gemini / Claude to produce a 30-day topic and schedule table.',
    },
    step4Detail: {
      id: 'Periksa variasi format, keseimbangan edukasi vs promo, dan kecocokan dengan tim.',
      en: 'Review format variety, education-to-promo mix, and workload feasibility.',
    },
    step5Detail: {
      id: 'Revisi topik yang kurang relevan lalu pindahkan ke Google Sheets atau Notion.',
      en: 'Swap weak ideas and transfer the approved schedule into Sheets or Notion.',
    },
  }),

  'repurposing-1-jadi-10': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Repurposing 1 Materi Jadi 10 Konten',
      en: '1-to-10 Content Repurposing Workflow',
    },
    patternSummary: {
      id: 'Ambil 1 materi utama yang sudah kuat, pecah menjadi beberapa format kanal lewat PolaAI dan AI pilihanmu, lalu sesuaikan gaya tiap platform.',
      en: 'Start from one strong source piece, adapt it across formats via PolaAI and your AI tool, and tailor each output to its channel.',
    },
    step1Title: { id: 'Siapkan 1 materi utama', en: 'Prepare 1 core source' },
    step1Detail: {
      id: 'Siapkan artikel, transkrip video, atau catatan webinar yang ingin diolah ulang.',
      en: 'Gather the article, video transcript, or webinar notes to repurpose.',
    },
    step2Detail: {
      id: 'Tentukan daftar kanal tujuan dan format turunan melalui brief PolaAI.',
      en: 'Specify target channels and output formats in the PolaAI brief.',
    },
    step3Title: { id: 'Olahan turunan di AI', en: 'Generate derivatives in AI' },
    step3Detail: {
      id: 'Tempel materi dan instruksi ke NotebookLM / Gemini / Claude untuk memecah ide konten.',
      en: 'Paste the source and prompt into NotebookLM / Gemini / Claude to draft channel pieces.',
    },
    step4Detail: {
      id: 'Periksa agar makna materi asli tidak melenceng dan tiap format tidak terasa salin-tempel.',
      en: 'Verify core facts remain accurate and each format feels native to its platform.',
    },
    step5Detail: {
      id: 'Revisi hook dan panjang naskah tiap platform lalu simpan ke bank kontenmu.',
      en: 'Refine platform hooks and lengths, then save into your content hub.',
    },
  }),

  'thumbnail-youtube-berbasis-tujuan': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Thumbnail YouTube Berbasis Tujuan',
      en: 'Goal-Driven YouTube Thumbnail Workflow',
    },
    patternSummary: {
      id: 'Selaraskan judul dan janji video di PolaAI sebelum membuat konsep visual di AI Image Generator, lalu uji keterbacaannya pada ukuran kecil.',
      en: 'Align video title and promise in PolaAI before generating concepts in your AI Image Generator, then test small-screen legibility.',
    },
    step1Title: { id: 'Judul & janji video', en: 'Video title & promise' },
    step1Detail: {
      id: 'Siapkan judul video, emosi utama yang ingin dibangun, dan maksimal 2-4 kata di thumbnail.',
      en: 'Prepare the title, core emotion, and a concise 2-4 word thumbnail hook.',
    },
    step2Detail: {
      id: 'Susun brief fokus subjek, ekspresi, kontras, dan rasio 16:9 di PolaAI.',
      en: 'Draft subject focus, expression, contrast, and 16:9 framing cues in PolaAI.',
    },
    step3Icon: 'palette',
    step3Title: { id: 'Buat visual di AI', en: 'Generate visual in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di AI pilihanmu untuk membuat variasi konsep visual thumbnail.',
      en: 'Run the brief in your AI image tool to produce thumbnail visual concepts.',
    },
    step4Detail: {
      id: 'Uji tampilan saat diperkecil seperti di layar HP: pastikan fokus jelas dan tidak ramai.',
      en: 'Test at small mobile thumbnail size to confirm clarity and low clutter.',
    },
    step5Detail: {
      id: 'Revisi komposisi atau tambahkan teks tajam di editor grafis hingga siap unggah.',
      en: 'Refine framing or add crisp typography in a design editor before upload.',
    },
  }),

  'video-affiliate-berbasis-produk': buildMultiRoleVideoPattern({
    posterId: 'D',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Video Affiliate Multi-Peran',
      en: 'Multi-Role Product Affiliate Video Workflow',
    },
    patternSummary: {
      id: 'AI Perencana menyusun skrip dan rencana adegan produk yang jujur untuk kamu setujui, lalu AI Pelaksana video merender klip sebelum kamu gabung dan review.',
      en: 'AI Planner writes honest product scripts and shot plans for your approval, then the video executor renders clips for your review.',
    },
    step1Title: { id: 'Brief & fakta produk', en: 'Product facts & brief' },
    step1Detail: {
      id: 'Siapkan keunggulan nyata produk, target pembeli, dan foto/video referensi produk.',
      en: 'Gather real product benefits, buyer persona, and reference media.',
    },
    plannerDetail: {
      id: 'Agent A menyusun hook, naskah singkat, dan prompt visual produk yang kamu cek terlebih dahulu.',
      en: 'Agent A drafts the hook, short script, and visual prompts for your review.',
    },
    executorTitle: { id: 'Render klip video', en: 'Generate video clips' },
    executorDetail: {
      id: 'Jalankan prompt yang disetujui di Google Flow atau AI Video Generator pilihanmu.',
      en: 'Run approved prompts in Google Flow or your chosen AI Video Generator.',
    },
    reviewDetail: {
      id: 'Pastikan klaim produk jujur, visual produk akurat, dan revisi klip yang kurang pas.',
      en: 'Verify honest product claims and visual accuracy; revise off-target clips.',
    },
  }),

  'riset-kompetitor-dan-audiens': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Riset Kompetitor & Audiens',
      en: 'Competitor & Audience Research Workflow',
    },
    patternSummary: {
      id: 'Batasi ruang lingkup riset di PolaAI, jalankan di AI dengan akses penelusuran web, lalu verifikasi sumber dan angka sebelum mengambil keputusan.',
      en: 'Scope research questions in PolaAI, run in a web-capable AI, and verify primary sources before making business decisions.',
    },
    step1Title: { id: 'Konteks bisnis & fokus riset', en: 'Business context & focus' },
    step1Detail: {
      id: 'Tentukan produkmu, daftar kompetitor relevan, dan pertanyaan utama tentang audiens.',
      en: 'Define your offering, key competitors, and core audience questions.',
    },
    step2Detail: {
      id: 'Susun kerangka tabel perbandingan dan permintaan kutipan sumber di PolaAI.',
      en: 'Set comparison dimensions and source-citation requirements in PolaAI.',
    },
    step3Title: { id: 'Jalankan di AI Riset Web', en: 'Run in Web Research AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini, ChatGPT, atau Perplexity untuk merangkum temuan pasar.',
      en: 'Paste into Gemini, ChatGPT, or Perplexity to gather structured market insights.',
    },
    step4Detail: {
      id: 'Verifikasi harga, fitur kompetitor, dan tautan sumber asli agar tidak mengandalkan asumsi.',
      en: 'Verify prices, competitor features, and original links rather than trusting assumptions.',
    },
    step5Detail: {
      id: 'Minta pendalaman pada celah pasar yang ditemukan lalu simpan ringkasan ke dokumenmu.',
      en: 'Probe promising gaps further and save verified findings to your workspace.',
    },
  }),

  'tren-pasar-dan-peluang': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Analisis Tren Pasar & Peluang',
      en: 'Market Trend & Opportunity Workflow',
    },
    patternSummary: {
      id: 'Tentukan industri dan rentang waktu di PolaAI, telusuri sinyal pasar dengan AI Riset Web, lalu saring peluang yang realistis dengan kapasitasmu.',
      en: 'Define industry and timeframe in PolaAI, explore market signals with Web Research AI, and filter opportunities against your capacity.',
    },
    step1Title: { id: 'Industri & rentang waktu', en: 'Industry & timeframe' },
    step1Detail: {
      id: 'Tetapkan kategori industri, wilayah pasar, dan rentang waktu tren yang diamati.',
      en: 'Specify industry segment, target region, and timeframe to examine.',
    },
    step2Detail: {
      id: 'Susun brief pemetaan tren, risiko, dan kriteria evaluasi peluang di PolaAI.',
      en: 'Structure trend mapping, risk checks, and opportunity criteria in PolaAI.',
    },
    step3Title: { id: 'Analisis di AI Riset Web', en: 'Analyze in Web Research AI' },
    step3Detail: {
      id: 'Jalankan prompt di Gemini, ChatGPT, atau Perplexity untuk menghimpun sinyal tren.',
      en: 'Run the brief in Gemini, ChatGPT, or Perplexity to synthesize trend signals.',
    },
    step4Detail: {
      id: 'Cek kevalidan data, bedakan tren jangka pendek vs kebutuhan nyata pelanggan.',
      en: 'Validate sources and distinguish short-lived hype from durable demand.',
    },
    step5Detail: {
      id: 'Minta prioritas 2-3 peluang paling masuk akal lalu simpan ke catatan strategimu.',
      en: 'Narrow down the top 2-3 realistic opportunities into your strategy notes.',
    },
  }),

  'strategi-peluncuran-dan-pertumbuhan': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Strategi Peluncuran & Pertumbuhan',
      en: 'Launch & Growth Strategy Workflow',
    },
    patternSummary: {
      id: 'Masukkan target dan batas sumber daya tim di PolaAI, susun peta rencana bersama AI pilihanmu, lalu sesuaikan prioritas aksi agar bisa dieksekusi.',
      en: 'Provide real goals and team limits in PolaAI, draft an action roadmap with AI, and trim priorities so your team can execute.',
    },
    step1Title: { id: 'Tujuan & kapasitas tim', en: 'Goals & team capacity' },
    step1Detail: {
      id: 'Catat target peluncuran, anggaran, kanal utama, dan ketersediaan waktu tim.',
      en: 'Outline launch goals, budget, primary channels, and team bandwidth.',
    },
    step2Detail: {
      id: 'Pilih varian strategi di PolaAI lalu lengkapi kondisi bisnis nyatamu.',
      en: 'Select the matching strategy prompt in PolaAI and fill real business inputs.',
    },
    step3Title: { id: 'Susun rencana di AI', en: 'Draft roadmap in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Gemini / ChatGPT / Claude untuk menyusun tahapan aksi.',
      en: 'Run the brief in Gemini / ChatGPT / Claude to generate a phased plan.',
    },
    step4Detail: {
      id: 'Evaluasi apakah jadwal, metrik, dan langkah aksi realistis untuk dijalankan tim.',
      en: 'Check whether timelines, metrics, and tasks are realistic for your team.',
    },
    step5Detail: {
      id: 'Revisi bagian yang terlalu kompleks lalu simpan rencana final ke dokumen kerja.',
      en: 'Simplify overly complex steps and save the final action plan.',
    },
  }),

  'copywriting-marketing': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Copywriting & Komunikasi Brand',
      en: 'Marketing Copywriting Workflow',
    },
    patternSummary: {
      id: 'Berikan fakta produk dan gaya bahasa brand di PolaAI, hasilkan draf naskah di AI pilihanmu, lalu sunting agar terasa manusiawi dan sesuai brand.',
      en: 'Feed real product facts and brand voice into PolaAI, draft copy in your AI tool, and edit so it sounds authentic and accurate.',
    },
    step1Title: { id: 'Fakta produk & gaya bahasa', en: 'Product facts & tone' },
    step1Detail: {
      id: 'Siapkan manfaat nyata produk, target pembaca, gaya bahasa, dan tujuan ajakan.',
      en: 'List real product benefits, audience, brand voice, and desired action.',
    },
    step2Detail: {
      id: 'Pilih format copywriting di PolaAI lalu isi variabel kebutuhanmu.',
      en: 'Select your copy format in PolaAI and fill in the campaign fields.',
    },
    step3Title: { id: 'Hasilkan draf di AI Penulis', en: 'Draft copy in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini, ChatGPT, atau Claude untuk membuat beberapa variasi naskah.',
      en: 'Paste into Gemini, ChatGPT, or Claude to generate copy variations.',
    },
    step4Detail: {
      id: 'Baca ulang dengan suara keras: cek ketepatan fakta, kejelasan pesan, dan hindari bahasa kaku.',
      en: 'Read aloud to check factual accuracy, clarity, and natural phrasing.',
    },
    step5Detail: {
      id: 'Minta revisi nada atau panjang teks sampai pas sebelum dipublikasikan.',
      en: 'Adjust tone or length through quick follow-ups before publishing.',
    },
  }),

  'layanan-pelanggan-dan-email': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Balasan Pelanggan & Email Profesional',
      en: 'Customer Support & Email Workflow',
    },
    patternSummary: {
      id: 'Siapkan konteks pesan dan kebijakan usahamu di PolaAI, susun draf balasan sopan di AI pilihanmu, lalu periksa kembali sebelum dikirim manual.',
      en: 'Combine message context and company policy in PolaAI, draft a polite reply in AI, and double-check details before sending manually.',
    },
    step1Title: { id: 'Konteks pesan & kebijakan', en: 'Message context & policy' },
    step1Detail: {
      id: 'Ringkas pertanyaan/keluhan pelanggan dan solusi nyata sesuai kebijakanmu (tanpa data sensitif).',
      en: 'Summarize the customer request and policy-compliant solution without exposing sensitive data.',
    },
    step2Detail: {
      id: 'Susun instruksi empati, kejelasan solusi, dan nada profesional lewat PolaAI.',
      en: 'Draft empathy, clear resolution, and professional tone cues in PolaAI.',
    },
    step3Title: { id: 'Susun draf balasan di AI', en: 'Draft reply in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini, ChatGPT, atau Claude untuk menyiapkan draf balasan.',
      en: 'Paste into Gemini, ChatGPT, or Claude to generate a clean response draft.',
    },
    step4Detail: {
      id: 'Periksa nama penerima, janji solusi, dan sopan santun agar tidak ada salah janji.',
      en: 'Verify recipient details, promised actions, and polite tone before sending.',
    },
    step5Detail: {
      id: 'Sesuaikan kalimat seperlunya lalu kirim manual lewat email atau WhatsApp kamu.',
      en: 'Make final human edits and send manually through your email or WhatsApp.',
    },
  }),

  // --- Presentasi & Deck (single-agent) ---
  'pitch-deck-investor-10-slide': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Pitch Deck Investor & Klien',
      en: 'Investor & Client Pitch Deck Workflow',
    },
    patternSummary: {
      id: 'Matangkan angka traksi dan cerita bisnis di PolaAI, susun struktur 10 slide bersama AI, lalu verifikasi setiap data sebelum dipresentasikan.',
      en: 'Prepare real traction numbers and story in PolaAI, structure the 10 slides with AI, and verify every figure before pitching.',
    },
    step1Title: { id: 'Data bisnis & traksi nyata', en: 'Business data & traction' },
    step1Detail: {
      id: 'Kumpulkan masalah pasar, solusi, model bisnis, traksi aktual, dan kebutuhan dana/kerja sama.',
      en: 'Gather market problem, solution, business model, real traction, and ask.',
    },
    step2Detail: {
      id: 'Isi konteks bisnis di PolaAI untuk menyusun kerangka narasi 10 slide yang runtut.',
      en: 'Fill business context in PolaAI for a clear 10-slide narrative brief.',
    },
    step3Title: { id: 'Susun kerangka slide di AI', en: 'Draft slide outline in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Gemini / Claude untuk menghasilkan poin per slide dan saran visual.',
      en: 'Run the brief in Gemini / Claude to draft slide points and visual cues.',
    },
    step4Detail: {
      id: 'Pastikan seluruh angka valid, pesan per slide ringkas, dan alur meyakinkan.',
      en: 'Verify every metric, keep slides concise, and confirm logical flow.',
    },
    step5Detail: {
      id: 'Revisi narasi lalu pindahkan ke Gamma, Google Slides, atau Canva untuk dipoles.',
      en: 'Refine copy and assemble final slides in Gamma, Google Slides, or Canva.',
    },
  }),

  'proposal-tender-klien-b2b': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Proposal Proyek & Tender B2B',
      en: 'B2B Project & Tender Proposal Workflow',
    },
    patternSummary: {
      id: 'Petakan syarat klien dan ruang lingkup kerja di PolaAI, rangkai draf deck proposal bersama AI, lalu cek jadwal, biaya, dan batasan pekerjaan.',
      en: 'Map client requirements and scope in PolaAI, draft the proposal deck with AI, and verify timeline, pricing, and boundaries.',
    },
    step1Title: { id: 'Kebutuhan klien & ruang lingkup', en: 'Client brief & scope' },
    step1Detail: {
      id: 'Catat syarat RFP/klien, ruang lingkup, estimasi waktu, dan keunggulan timmu.',
      en: 'List client requirements, deliverables, timeline, and team strengths.',
    },
    step2Detail: {
      id: 'Susun instruksi struktur proposal profesional dan nilai bisnis melalui PolaAI.',
      en: 'Draft a structured B2B proposal brief in PolaAI.',
    },
    step3Title: { id: 'Susun draf proposal di AI', en: 'Draft proposal in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Claude / AI pilihanmu untuk membuat isi deck per bagian.',
      en: 'Paste into Claude or your AI tool to generate slide-by-slide proposal copy.',
    },
    step4Detail: {
      id: 'Periksa kesesuaian dengan syarat tender, angka biaya, dan batasan deliverable.',
      en: 'Audit alignment with RFP requirements, pricing figures, and scope limits.',
    },
    step5Detail: {
      id: 'Sempurnakan bahasa formal lalu tata presentasinya di Google Slides atau Pitch.',
      en: 'Polish formal wording and lay out the deck in Google Slides or Pitch.',
    },
  }),

  'deck-peluncuran-produk-baru': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Deck Peluncuran Produk Baru',
      en: 'Product Launch Deck Workflow',
    },
    patternSummary: {
      id: 'Ubah fitur produk menjadi manfaat nyata bagi pengguna lewat PolaAI dan AI pilihanmu, lalu tata alur demo yang mudah dipahami.',
      en: 'Translate product features into clear user benefits with PolaAI and AI, then refine a smooth demo flow.',
    },
    step1Title: { id: 'Fitur utama & alur demo', en: 'Key features & demo flow' },
    step1Detail: {
      id: 'Siapkan manfaat inti produk, tangkapan layar demo, dan pertanyaan yang sering muncul.',
      en: 'Gather core product benefits, demo visuals, and common buyer questions.',
    },
    step2Detail: {
      id: 'Susun instruksi alur cerita peluncuran dan struktur slide di PolaAI.',
      en: 'Structure the launch story and slide outline brief in PolaAI.',
    },
    step3Title: { id: 'Susun naskah deck di AI', en: 'Draft deck copy in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Gemini / Claude untuk membuat teks slide dan catatan presenter.',
      en: 'Run in Gemini / Claude to generate slide text and speaker notes.',
    },
    step4Detail: {
      id: 'Pastikan fokus pada manfaat bagi audiens, bukan sekadar daftar istilah teknis.',
      en: 'Confirm the narrative highlights user value instead of jargon.',
    },
    step5Detail: {
      id: 'Revisi bagian demo lalu susun tampilan final di Gamma, Canva, atau Figma.',
      en: 'Refine demo transitions and finalize visuals in Gamma, Canva, or Figma.',
    },
  }),

  'company-profile-sales-deck': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Company Profile & Sales Deck',
      en: 'Company Profile & Sales Deck Workflow',
    },
    patternSummary: {
      id: 'Kumpulkan profil usaha dan layanan unggulan di PolaAI, susun narasi ringkas di AI pilihanmu, lalu cek kelengkapan kontak dan portofolio.',
      en: 'Organize company facts and core services in PolaAI, draft crisp narrative with AI, and verify portfolio and contact details.',
    },
    step1Title: { id: 'Profil usaha & portofolio', en: 'Company facts & portfolio' },
    step1Detail: {
      id: 'Siapkan sejarah singkat, daftar layanan, klien/proyek nyata, dan info kontak.',
      en: 'Gather company overview, services, real projects, and contact info.',
    },
    step2Detail: {
      id: 'Susun instruksi deck profil yang ringkas dan mudah dipindai lewat PolaAI.',
      en: 'Build a scannable company profile deck brief in PolaAI.',
    },
    step3Title: { id: 'Susun isi deck di AI', en: 'Draft deck in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini / AI pilihanmu untuk menyusun isi setiap slide.',
      en: 'Paste into Gemini or your AI assistant to draft every slide.',
    },
    step4Detail: {
      id: 'Periksa keakuratan layanan, nama klien, dan kejelasan cara menghubungi timmu.',
      en: 'Check service accuracy, client credentials, and contact clarity.',
    },
    step5Detail: {
      id: 'Perbaiki gaya bahasa lalu desain finalnya di Canva atau Google Slides.',
      en: 'Refine tone and assemble final slides in Canva or Google Slides.',
    },
  }),

  'slide-mengajar-interaktif-kurmer': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Slide Mengajar Interaktif',
      en: 'Interactive Teaching Slides Workflow',
    },
    patternSummary: {
      id: 'Gunakan sumber buku ajar dan capaian pembelajaran di PolaAI, susun draf slide interaktif di AI, lalu cek kesesuaian usia dan kurikulum.',
      en: 'Ground your lesson brief in curriculum goals via PolaAI, draft interactive slides with AI, and verify grade-level appropriateness.',
    },
    step1Title: { id: 'Materi & capaian belajar', en: 'Lesson source & goals' },
    step1Detail: {
      id: 'Siapkan topik pelajaran, fase/kelas siswa, dan sumber buku teks utama.',
      en: 'Prepare the topic, student grade level, and core textbook material.',
    },
    step2Detail: {
      id: 'Susun instruksi alur mengajar, pertanyaan pemantik, dan kuis singkat di PolaAI.',
      en: 'Draft lesson flow, warm-up prompts, and quick checks in PolaAI.',
    },
    step3Title: { id: 'Susun materi slide di AI', en: 'Draft teaching slides in AI' },
    step3Detail: {
      id: 'Jalankan di NotebookLM / Gemini agar materi tetap mengacu pada bahan ajar resmi.',
      en: 'Run in NotebookLM / Gemini so slides stay grounded in your source materials.',
    },
    step4Detail: {
      id: 'Verifikasi kebenaran konsep pelajaran, tingkat bahasa, dan alokasi waktu kelas.',
      en: 'Verify subject accuracy, student-friendly wording, and class pacing.',
    },
    step5Detail: {
      id: 'Revisi aktivitas kelas lalu format slide di Gamma atau Canva Education.',
      en: 'Refine activities and format slides in Gamma or Canva Education.',
    },
  }),

  'deck-pelatihan-workshop-sop': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Deck Pelatihan & Workshop SOP',
      en: 'Training & SOP Workshop Deck Workflow',
    },
    patternSummary: {
      id: 'Ubah dokumen SOP internal menjadi materi pelatihan praktis lewat PolaAI dan AI pilihanmu, lalu cek kesesuaiannya dengan aturan kerja nyata.',
      en: 'Turn internal SOP docs into practical workshop slides via PolaAI and AI, then verify alignment with real workplace rules.',
    },
    step1Title: { id: 'Dokumen SOP & peserta', en: 'SOP doc & trainees' },
    step1Detail: {
      id: 'Siapkan SOP resmi, peran peserta pelatihan, dan contoh kasus lapangan.',
      en: 'Gather the official SOP, trainee roles, and real operational scenarios.',
    },
    step2Detail: {
      id: 'Susun instruksi struktur materi, latihan praktik, dan rangkuman di PolaAI.',
      en: 'Draft training structure, hands-on drills, and recap cues in PolaAI.',
    },
    step3Title: { id: 'Susun draf pelatihan di AI', en: 'Draft workshop deck in AI' },
    step3Detail: {
      id: 'Jalankan di NotebookLM / Gemini berdasarkan dokumen SOP agar tidak mengarang aturan.',
      en: 'Run in NotebookLM / Gemini grounded on your SOP so no rules are invented.',
    },
    step4Detail: {
      id: 'Cocokkan setiap langkah dengan prosedur aktual dan aturan kepatuhan perusahaan.',
      en: 'Verify every step against actual workflows and compliance policies.',
    },
    step5Detail: {
      id: 'Revisi studi kasus lalu susun slide siap pakai di Google Slides.',
      en: 'Refine workshop exercises and build the final deck in Google Slides.',
    },
  }),

  // --- Dev & Web (Single-Agent & Multi-Tool under Poster D) ---
  'vibe-coding-prototipe-cepat': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Vibe Coding Single-Agent (Prototipe Cepat)',
      en: 'Single-Agent Vibe Coding (Fast Prototype) Workflow',
    },
    patternSummary: {
      id: 'Khusus prototipe dan alat kecil: cukup gunakan 1 AI Coding langsung dengan brief jelas dari PolaAI, lalu uji di browser dan revisi bertahap.',
      en: 'For quick prototypes and small tools: work directly with 1 AI Coding tool using a crisp PolaAI brief, test in browser, and iterate.',
    },
    step1Title: { id: 'Brief ringkas prototipe', en: 'Concise prototype brief' },
    step1Detail: {
      id: 'Tentukan 1 fungsi utama, tampilan yang diinginkan, dan data contoh sederhana.',
      en: 'Define one core function, desired layout, and simple sample data.',
    },
    step2Detail: {
      id: 'Susun instruksi terarah di PolaAI agar AI langsung membangun fitur yang tepat.',
      en: 'Compose a focused prompt in PolaAI so the coding AI builds the right scope.',
    },
    step3Icon: 'code',
    step3Title: { id: 'Bangun di 1 AI Coding Tool', en: 'Build in 1 AI Coding Tool' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini Canvas, Claude Artifacts, Codex, atau Antigravity.',
      en: 'Paste into Gemini Canvas, Claude Artifacts, Codex, or Antigravity.',
    },
    step4Detail: {
      id: 'Klik semua tombol, uji di tampilan desktop & HP, dan catat perilaku yang janggal.',
      en: 'Test every button on desktop and mobile and note any broken behavior.',
    },
    step5Detail: {
      id: 'Kirim catatan perbaikan singkat satu per satu sampai prototipe bekerja rapi.',
      en: 'Send concise fixes one by one until the prototype runs cleanly.',
    },
    toolFlexibilityNote: {
      id: 'Panduan ini memakai pola 1 AI langsung agar cepat. Jika proyek berkembang menjadi aplikasi kompleks, gunakan panduan Arsitektur Multi-Role Vibe Coding.',
      en: 'This guide uses a direct single-AI flow for speed. For larger multi-feature apps, switch to the Multi-Role Vibe Coding Architecture guide.',
    },
  }),

  'website-portofolio-cv-interaktif': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Website Portofolio & CV Interaktif',
      en: 'Interactive Portfolio & CV Website Workflow',
    },
    patternSummary: {
      id: 'Siapkan data diri dan karya aslimu di PolaAI, bangun halaman web dengan 1 AI pilihanmu, lalu uji tampilan desktop dan HP sebelum dipublikasikan.',
      en: 'Put your real bio and projects into PolaAI, generate the site in 1 AI tool, and verify desktop and mobile views before publishing.',
    },
    step1Title: { id: 'Data CV & daftar karya', en: 'CV details & projects' },
    step1Detail: {
      id: 'Siapkan profil singkat, pengalaman nyata, proyek pilihan, dan tautan kontak.',
      en: 'Prepare your short bio, real experience, selected work, and contact links.',
    },
    step2Detail: {
      id: 'Susun struktur halaman, gaya visual, dan responsivitas melalui PolaAI.',
      en: 'Define page sections, visual style, and responsive rules in PolaAI.',
    },
    step3Icon: 'code',
    step3Title: { id: 'Bangun web di 1 AI', en: 'Build site in 1 AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Gemini Canvas, Claude Artifacts, atau GPT untuk menghasilkan website.',
      en: 'Run the brief in Gemini Canvas, Claude Artifacts, or GPT to build the site.',
    },
    step4Detail: {
      id: 'Cek kebenaran seluruh teks profil, tautan kontak, dan kerapian di layar HP.',
      en: 'Verify every bio detail, contact link, and mobile layout alignment.',
    },
    step5Detail: {
      id: 'Revisi warna, teks, atau bagian proyek sebelum di-deploy ke layanan hosting statis.',
      en: 'Refine colors, copy, or project cards before deploying to static hosting.',
    },
  }),

  'katalog-mobile-whatsapp': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Katalog Produk & Order WhatsApp',
      en: 'Mobile Product Catalog & WhatsApp Order Workflow',
    },
    patternSummary: {
      id: 'Siapkan daftar produk dan nomor WhatsApp aktif di PolaAI, bangun katalog mobile-first dengan 1 AI, lalu uji klik pesan sebelum dibagikan ke pembeli.',
      en: 'List real products and active WhatsApp number in PolaAI, build the mobile-first catalog with 1 AI, and test the order flow before sharing.',
    },
    step1Title: { id: 'Daftar produk & nomor WA', en: 'Product list & WhatsApp' },
    step1Detail: {
      id: 'Siapkan nama produk, harga asli, kategori, dan format nomor WhatsApp yang benar.',
      en: 'Gather product names, real prices, categories, and active WhatsApp number.',
    },
    step2Detail: {
      id: 'Susun instruksi katalog ringan, pencarian produk, dan tombol pesan WA di PolaAI.',
      en: 'Structure product cards, filters, and WhatsApp order buttons in PolaAI.',
    },
    step3Icon: 'code',
    step3Title: { id: 'Bangun katalog di 1 AI', en: 'Build catalog in 1 AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini Canvas, Claude Artifacts, atau GPT untuk membuat halaman katalog.',
      en: 'Paste into Gemini Canvas, Claude Artifacts, or GPT to generate the catalog.',
    },
    step4Detail: {
      id: 'Uji langsung di layar HP: cek harga, kategori, dan pastikan tautan WhatsApp membuka pesan yang benar.',
      en: 'Test on mobile: confirm prices, filters, and pre-filled WhatsApp order messages.',
    },
    step5Detail: {
      id: 'Perbaiki tampilan atau daftar produk sebelum dipublikasikan ke Netlify/hosting statis.',
      en: 'Polish layout or product entries before publishing to Netlify or static hosting.',
    },
  }),

  'hosting-web-statis': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Deploy Website Statis',
      en: 'Static Website Deployment Workflow',
    },
    patternSummary: {
      id: 'Pastikan proyekmu bebas kunci rahasia dan lulus build lokal, gunakan PolaAI + AI Asisten untuk memandu konfigurasi deploy, lalu lakukan smoke-test di URL publik.',
      en: 'Ensure your repo is clean and builds locally, use PolaAI + your AI assistant for deploy setup, then smoke-test the live URL.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Cek repo & build lokal', en: 'Verify repo & local build' },
    step1Detail: {
      id: 'Pastikan kode lulus build lokal dan tidak ada API key atau rahasia yang ikut terunggah.',
      en: 'Confirm clean local build and zero leaked secrets in the repository.',
    },
    step2Detail: {
      id: 'Susun daftar cek konfigurasi build, output folder, dan routing di PolaAI.',
      en: 'Prepare build command, output directory, and routing checks in PolaAI.',
    },
    step3Icon: 'code',
    step3Title: { id: 'Panduan deploy bersama AI', en: 'Configure deploy with AI' },
    step3Detail: {
      id: 'Gunakan AI Asisten untuk memeriksa setting Vercel / Netlify sesuai framework proyekmu.',
      en: 'Use your AI assistant to verify Vercel or Netlify settings for your stack.',
    },
    step4Detail: {
      id: 'Buka URL publik hasil deploy di desktop & HP untuk memastikan halaman dan aset termuat bersih.',
      en: 'Open the live URL on desktop and mobile to confirm pages and assets load cleanly.',
    },
    step5Detail: {
      id: 'Jika muncul error build atau 404, laporkan log ke AI Asisten dan catat langkah rollback.',
      en: 'If build or routing errors occur, share logs with AI and verify rollback steps.',
    },
  }),

  'draft-privacy-policy': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Draft Dokumen Legal & Kebijakan',
      en: 'Legal & Policy Draft Workflow',
    },
    patternSummary: {
      id: 'Catat praktik data aplikasimu yang sebenarnya, susun draf awal dengan PolaAI dan AI penulis, lalu wajib tinjau bersama pihak berwenang atau peninjau hukum.',
      en: 'Document your real data practices, generate an initial draft with PolaAI and AI, and always review with qualified legal counsel before publishing.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Fakta alur data aplikasi', en: 'Real data-flow facts' },
    step1Detail: {
      id: 'Catat data apa yang benar-benar dikumpulkan, disimpan, atau tidak dikumpulkan aplikasimu.',
      en: 'List what data your product genuinely collects, stores, or does not collect.',
    },
    step2Detail: {
      id: 'Isi rincian layanan, kontak pengelola, dan cakupan kebijakan di PolaAI.',
      en: 'Fill service scope, operator contact, and policy coverage in PolaAI.',
    },
    step3Title: { id: 'Buat draf awal di AI', en: 'Generate initial draft in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini, ChatGPT, atau Claude untuk menyusun draf kebijakan terstruktur.',
      en: 'Paste into Gemini, ChatGPT, or Claude to prepare a structured policy draft.',
    },
    step4Detail: {
      id: 'Cocokkan setiap pasal dengan fitur nyata aplikasi dan tinjau kesesuaian regulasi yang berlaku.',
      en: 'Match every clause to real product behavior and review against applicable regulations.',
    },
    step5Detail: {
      id: 'Minta verifikasi peninjau hukum sebelum terbit dan cantumkan tanggal efektifnya.',
      en: 'Have legal counsel review before publishing and add an effective date.',
    },
  }),

  // --- Pekerjaan, Keuangan & Pendidikan (single-agent) ---
  'master-excel-surat-masuk-keluar': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Master Excel Surat Masuk & Keluar',
      en: 'Incoming/Outgoing Mail Excel Workflow',
    },
    patternSummary: {
      id: 'Tetapkan format penomoran surat instansimu di PolaAI, minta AI menyusun struktur kolom dan rumus Excel/Sheets, lalu uji dengan data contoh.',
      en: 'Define your office numbering rules in PolaAI, have AI generate sheet columns and formulas, then test with sample records.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Format kode & kolom surat', en: 'Mail code & columns' },
    step1Detail: {
      id: 'Siapkan aturan nomor surat, unit kerja, status disposisi, dan tautan arsip.',
      en: 'Prepare numbering format, department codes, status fields, and archive links.',
    },
    step2Detail: {
      id: 'Isi kebutuhan administrasi di PolaAI agar struktur tabel dan rumus tidak keliru.',
      en: 'Fill administrative requirements in PolaAI for accurate table and formula specs.',
    },
    step3Title: { id: 'Susun rumus di AI', en: 'Generate formulas in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini untuk membuat struktur sheet, rumus otomatis, dan rekap status.',
      en: 'Paste into Gemini to generate sheet layout, auto-numbering formulas, and summaries.',
    },
    step4Detail: {
      id: 'Uji coba input 5-10 surat contoh di Excel / Google Sheets untuk memeriksa hasil rumus.',
      en: 'Test with 5-10 sample entries in Excel / Google Sheets to validate every formula.',
    },
    step5Detail: {
      id: 'Jika rumus error atau beda pemisah (koma vs titik koma), minta AI menyesuaikan.',
      en: 'If formula syntax or locale separators fail, ask AI to adjust and retest.',
    },
  }),

  'kalkulator-hpp-margin-bisnis': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Kalkulator HPP & Margin Bisnis',
      en: 'COGS & Margin Calculator Workflow',
    },
    patternSummary: {
      id: 'Kumpulkan seluruh biaya bahan dan overhead nyata, susun rumus kalkulator lewat PolaAI dan AI, lalu cek ulang angka margin secara manual.',
      en: 'Gather real ingredient and overhead costs, build calculator formulas via PolaAI and AI, and manually verify margin math.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Rincian biaya nyata', en: 'Actual cost breakdown' },
    step1Detail: {
      id: 'Catat biaya bahan, kemasan, tenaga kerja, biaya admin platform, dan overhead.',
      en: 'List raw materials, packaging, labor, platform fees, and fixed overhead.',
    },
    step2Detail: {
      id: 'Susun instruksi tabel HPP, margin, markup, dan simulasi diskon di PolaAI.',
      en: 'Compose a structured COGS, margin, markup, and discount brief in PolaAI.',
    },
    step3Title: { id: 'Buat struktur rumus di AI', en: 'Build formulas in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini / ChatGPT untuk menghasilkan tabel dan rumus Excel/Sheets.',
      en: 'Paste into Gemini / ChatGPT to generate Excel/Sheets layout and formulas.',
    },
    step4Detail: {
      id: 'Uji hitung manual 1 produk contoh untuk memastikan rumus margin tidak tertukar dengan markup.',
      en: 'Manually check 1 sample product to confirm margin and markup formulas are exact.',
    },
    step5Detail: {
      id: 'Sesuaikan komponen biaya tambahan hingga simulasi harga jual aman dari rugi.',
      en: 'Adjust extra cost lines until pricing simulations protect your profit.',
    },
  }),

  'pencatatan-kas-sederhana': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Pencatatan Kas Harian Sederhana',
      en: 'Simple Daily Cash Book Workflow',
    },
    patternSummary: {
      id: 'Tetapkan pos pemasukan dan pengeluaran usahamu di PolaAI, susun tabel kas dan saldo berjalan di AI, lalu uji dengan transaksi harian.',
      en: 'Define income and expense categories in PolaAI, generate the cash ledger and running balance with AI, and test with daily entries.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Pos kas & metode bayar', en: 'Cash categories & methods' },
    step1Detail: {
      id: 'Daftarkan pos masuk/keluar, metode bayar (tunai/transfer/QRIS), dan saldo awal.',
      en: 'List income/expense categories, payment channels, and opening balance.',
    },
    step2Detail: {
      id: 'Susun instruksi buku kas harian, validasi dropdown, dan ringkasan saldo di PolaAI.',
      en: 'Draft ledger columns, dropdown validation, and summary specs in PolaAI.',
    },
    step3Title: { id: 'Susun template di AI', en: 'Generate template in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Gemini untuk membuat struktur Google Sheets / Excel beserta rumusnya.',
      en: 'Run in Gemini to generate Google Sheets / Excel columns and running-balance formulas.',
    },
    step4Detail: {
      id: 'Cocokkan saldo berjalan dengan uang kas nyata pada simulasi tutup hari.',
      en: 'Reconcile the running balance against real cash totals on a test day.',
    },
    step5Detail: {
      id: 'Sederhanakan kolom yang jarang dipakai agar mudah diisi rutin setiap hari.',
      en: 'Simplify unused fields so daily bookkeeping stays quick and consistent.',
    },
  }),

  'laporan-laba-rugi-analisis-kas': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Laporan Laba Rugi & Analisis Kas',
      en: 'Profit & Loss and Cash Analysis Workflow',
    },
    patternSummary: {
      id: 'Standarisasi akun transaksi bisnismu di PolaAI, rancang rumus SUMIFS dan ringkasan kas bersama AI, lalu audit setiap totalnya secara teliti.',
      en: 'Standardize transaction accounts in PolaAI, design SUMIFS and cash summaries with AI, and carefully audit every subtotal.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Daftar akun (COA) & periode', en: 'Accounts (COA) & period' },
    step1Detail: {
      id: 'Siapkan klasifikasi pendapatan, HPP, beban operasional, dan periode pelaporan.',
      en: 'Prepare revenue, COGS, operating expense classifications, and reporting period.',
    },
    step2Detail: {
      id: 'Susun instruksi tabel Laba Rugi dinamis dan poin analisis kas melalui PolaAI.',
      en: 'Draft dynamic P&L layout and cash-trend analysis requirements in PolaAI.',
    },
    step3Title: { id: 'Susun model laporan di AI', en: 'Build report model in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini untuk merancang rumus Google Sheets / Excel dan ringkasan eksekutif.',
      en: 'Paste into Gemini to build Google Sheets / Excel formulas and executive summary prompts.',
    },
    step4Detail: {
      id: 'Periksa rekonsiliasi saldo, klasifikasi akun, dan pastikan tidak ada transaksi terhitung ganda.',
      en: 'Verify balance reconciliation, account mapping, and zero double-counted rows.',
    },
    step5Detail: {
      id: 'Revisi rumus atau kategori akun sebelum laporan dipakai untuk pengambilan keputusan.',
      en: 'Adjust formulas or categories before using the report for financial decisions.',
    },
  }),

  'proyeksi-arus-kas-bep': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Proyeksi Arus Kas 12 Bulan & BEP',
      en: '12-Month Cash Flow & Break-Even Workflow',
    },
    patternSummary: {
      id: 'Tetapkan asumsi pertumbuhan dan biaya tetap yang realistis di PolaAI, bangun model proyeksi dengan AI, lalu uji skenario konservatifnya.',
      en: 'Define realistic growth and fixed-cost assumptions in PolaAI, build the projection model with AI, and stress-test conservative cases.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Asumsi biaya & target', en: 'Cost & growth assumptions' },
    step1Detail: {
      id: 'Siapkan biaya tetap bulanan, estimasi penjualan, modal awal, dan batas kas aman.',
      en: 'Gather monthly fixed costs, sales assumptions, starting cash, and safety buffer.',
    },
    step2Detail: {
      id: 'Susun instruksi proyeksi 12 bulan, rumus BEP, dan uji skenario di PolaAI.',
      en: 'Draft 12-month cash flow, BEP formula, and scenario stress-test specs in PolaAI.',
    },
    step3Title: { id: 'Bangun model proyeksi di AI', en: 'Build projection in AI' },
    step3Detail: {
      id: 'Jalankan instruksi di Claude / AI pilihanmu untuk membuat model Excel dan ringkasannya.',
      en: 'Run in Claude or your AI tool to design the spreadsheet model and summary.',
    },
    step4Detail: {
      id: 'Cek sensitivitas angka saat penjualan turun dan pastikan semua rumus BEP benar.',
      en: 'Check downside cash runway and verify every break-even calculation.',
    },
    step5Detail: {
      id: 'Sesuaikan asumsi terlalu optimistis agar proyeksi tetap realistis untuk usaha.',
      en: 'Dial back overly optimistic assumptions so the forecast stays grounded.',
    },
  }),

  'modul-ajar-bank-soal-hots': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Modul Ajar & Bank Soal HOTS',
      en: 'Teaching Module & HOTS Question Bank Workflow',
    },
    patternSummary: {
      id: 'Kumpulkan buku teks dan Capaian Pembelajaran (CP), susun draf modul dan soal HOTS melalui PolaAI + AI, lalu cek kunci jawaban dan kelayakan soal.',
      en: 'Ground your brief in textbooks and learning outcomes via PolaAI + AI, then verify answer keys and cognitive difficulty.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'CP & sumber buku ajar', en: 'Curriculum goals & texts' },
    step1Detail: {
      id: 'Siapkan Capaian Pembelajaran, mata pelajaran, jenjang kelas, dan referensi resmi.',
      en: 'Gather official learning outcomes, subject, grade level, and source chapters.',
    },
    step2Detail: {
      id: 'Isi rincian modul ajar, aktivitas kelas, dan jumlah/level soal HOTS di PolaAI.',
      en: 'Fill module structure, class activities, and HOTS question targets in PolaAI.',
    },
    step3Title: { id: 'Susun modul & soal di AI', en: 'Draft module & items in AI' },
    step3Detail: {
      id: 'Jalankan di NotebookLM / Gemini berbasis materi ajar agar isi tetap akurat.',
      en: 'Run in NotebookLM / Gemini grounded on your teaching texts for accuracy.',
    },
    step4Detail: {
      id: 'Periksa kebenaran setiap kunci jawaban, kejelasan stimulus soal, dan kesesuaian level siswa.',
      en: 'Check every answer key, question prompt clarity, and grade appropriateness.',
    },
    step5Detail: {
      id: 'Revisi soal yang ambigu lalu salin ke Google Docs, lembar kerja, atau Quizizz.',
      en: 'Revise ambiguous questions and export to Google Docs, worksheets, or Quizizz.',
    },
  }),

  'rubrik-penilaian-proyek-umpan-balik': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Rubrik Penilaian & Umpan Balik Siswa',
      en: 'Project Rubric & Student Feedback Workflow',
    },
    patternSummary: {
      id: 'Tetapkan kriteria tugas proyek di PolaAI, susun matriks rubrik 4 skala dan template umpan balik di AI, lalu sesuaikan agar adil dan konstruktif.',
      en: 'Define project criteria in PolaAI, generate a 4-level rubric and feedback templates with AI, and verify fairness and clarity.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Panduan tugas & kriteria', en: 'Assignment & criteria' },
    step1Detail: {
      id: 'Siapkan deskripsi tugas proyek, bobot nilai, dan aspek keterampilan yang dinilai.',
      en: 'Prepare project guidelines, grading weights, and target skills.',
    },
    step2Detail: {
      id: 'Susun instruksi rubrik 4 skala yang terukur dan gaya umpan balik positif di PolaAI.',
      en: 'Draft measurable 4-level rubric and constructive feedback specs in PolaAI.',
    },
    step3Title: { id: 'Susun rubrik di AI', en: 'Draft rubric in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke NotebookLM / Gemini untuk membuat tabel rubrik dan contoh komentar.',
      en: 'Paste into NotebookLM / Gemini to generate the rubric matrix and sample notes.',
    },
    step4Detail: {
      id: 'Pastikan perbedaan tiap level penilaian jelas, objektif, dan mudah dipahami siswa.',
      en: 'Verify each scoring band is clear, objective, and easy for students to understand.',
    },
    step5Detail: {
      id: 'Sesuaikan bobot dan bahasa lalu impor ke Google Classroom atau lembar nilai.',
      en: 'Adjust weights and wording, then add to Google Classroom or your grade sheet.',
    },
  }),

  'operasional-sop-dan-hr': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Dokumen SOP, HR & Operasional',
      en: 'SOP, HR & Operational Docs Workflow',
    },
    patternSummary: {
      id: 'Catat alur kerja dan aturan internal yang berlaku, susun draf terstruktur lewat PolaAI dan AI, lalu uji bersama tim sebelum disahkan.',
      en: 'Capture real workflows and internal rules, draft structured docs with PolaAI and AI, and validate with your team before sign-off.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Alur kerja & peran tim', en: 'Real process & roles' },
    step1Detail: {
      id: 'Catat langkah kerja nyata, penanggung jawab tiap tahap, dan kasus pengecualian di lapangan.',
      en: 'Outline actual steps, role owners, and real-world edge cases.',
    },
    step2Detail: {
      id: 'Pilih jenis dokumen SOP/HR di PolaAI dan lengkapi konteks organisasimu.',
      en: 'Choose the SOP/HR document variant in PolaAI and fill organization context.',
    },
    step3Title: { id: 'Susun draf dokumen di AI', en: 'Draft document in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke Gemini, ChatGPT, atau Claude untuk menghasilkan draf yang sistematis.',
      en: 'Paste into Gemini, ChatGPT, or Claude to generate a structured draft.',
    },
    step4Detail: {
      id: 'Uji keterbacaan bersama pelaksana di lapangan agar tidak bertentangan dengan praktik nyata.',
      en: 'Walk through the draft with staff to confirm it matches day-to-day reality.',
    },
    step5Detail: {
      id: 'Revisi bagian yang rancu lalu mintakan persetujuan pihak berwenang sebelum berlaku.',
      en: 'Clarify ambiguous rules and obtain leadership approval before rollout.',
    },
  }),

  'produktivitas-dan-kegiatan': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Produktivitas, Notulen & Optimasi Prompt',
      en: 'Productivity, Minutes & Prompt Refinement Workflow',
    },
    patternSummary: {
      id: 'Kumpulkan catatan mentah atau hasil rapat, rapikan menjadi ringkasan dan daftar tindak lanjut dengan PolaAI dan AI, lalu verifikasi penanggung jawabnya.',
      en: 'Gather raw notes or meeting transcripts, turn them into crisp action lists via PolaAI and AI, and verify owners and deadlines.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan catatan mentah', en: 'Gather raw notes' },
    step1Detail: {
      id: 'Kumpulkan poin rapat, daftar tugas berantakan, atau draf prompt yang ingin dirapikan.',
      en: 'Collect meeting notes, messy task lists, or rough prompts to clean up.',
    },
    step2Detail: {
      id: 'Pilih format keluaran (notulen, jadwal, atau optimasi) di PolaAI.',
      en: 'Pick the desired output format (minutes, schedule, or optimization) in PolaAI.',
    },
    step3Title: { id: 'Olahan terstruktur di AI', en: 'Structure output in AI' },
    step3Detail: {
      id: 'Tempel instruksi beserta catatan mentah ke Gemini, ChatGPT, atau Claude.',
      en: 'Paste the prompt and raw notes into Gemini, ChatGPT, or Claude.',
    },
    step4Detail: {
      id: 'Verifikasi nama penanggung jawab, tenggat waktu, dan keputusan penting agar tidak meleset.',
      en: 'Double-check task owners, due dates, and key decisions for accuracy.',
    },
    step5Detail: {
      id: 'Perbaiki rincian seperlunya lalu simpan ke Notion, Google Docs, atau Sheets kamu.',
      en: 'Make quick edits and save into your Notion, Google Docs, or Sheets.',
    },
  }),

  'presentasi-slide-powerpoint': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Presentasi, Slide & PowerPoint',
      en: 'Presentation, Slide & PowerPoint Workflow',
    },
    patternSummary: {
      id: 'Isi topik dan poin materi utama di PolaAI, susun alur slide serta arahan visual bersama AI, lalu pindahkan ke PowerPoint, Google Slides, atau Canva (atau ekspor PPTX jika AI mendukung).',
      en: 'Enter your topic and key points in PolaAI, draft slide flow and visual direction with AI, then build in PowerPoint, Google Slides, or Canva (or export PPTX if your AI supports it).',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan topik & materi', en: 'Prepare topic & points' },
    step1Detail: {
      id: 'Catat topik presentasi, ide utama, tujuan, audiens, serta data aktual yang ingin ditampilkan.',
      en: 'Gather your presentation topic, core ideas, goal, audience, and verified figures.',
    },
    step2Detail: {
      id: 'Isi formulir di PolaAI dan sesuaikan preferensi desain visual bila diinginkan.',
      en: 'Fill the PolaAI form and customize optional visual design preferences if needed.',
    },
    step3Title: { id: 'Susun draf slide di AI', en: 'Draft slide structure in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke ChatGPT, Gemini, atau Claude untuk mendapatkan outline, isi tiap slide, dan saran visual.',
      en: 'Paste into ChatGPT, Gemini, or Claude to generate the outline, slide copy, and visual cues.',
    },
    step4Detail: {
      id: 'Tinjau alur cerita dan lengkapi bagian yang ditandai membutuhkan data aktual.',
      en: 'Review the storyline and fill any placeholders flagged as needing real data.',
    },
    step5Detail: {
      id: 'Susun di PowerPoint, Google Slides, atau Canva (atau rapikan file PPTX jika AI mendukung ekspor).',
      en: 'Assemble in PowerPoint, Google Slides, or Canva (or polish the exported PPTX if supported).',
    },
  }),

  'desain-poster-acara-undangan': buildSingleAgentPattern({
    patternTitle: {
      id: 'Pola Kerja Desain Poster Acara & Undangan',
      en: 'Event Poster & Invitation Design Workflow',
    },
    patternSummary: {
      id: 'Masukkan informasi acara resmi di PolaAI, dapatkan konsep visual, hierarki teks, dan panduan tata letak dari AI, lalu selesaikan teks detail dan QR/logo secara presisi di Canva atau Figma.',
      en: 'Enter confirmed event details in PolaAI, generate visual concepts, copy hierarchy, and layout specs in AI, then finalize exact typography and logos in Canva or Figma.',
    },
    step1Icon: 'clipboard-list',
    step1Title: { id: 'Siapkan info acara pasti', en: 'Gather confirmed details' },
    step1Detail: {
      id: 'Kumpulkan nama acara, konsep, informasi utama, tanggal/lokasi (bila relevan), dan logo resmi.',
      en: 'Collect event name, concept, main highlights, date/venue (if relevant), and official logos.',
    },
    step2Detail: {
      id: 'Isi formulir di PolaAI serta atur preferensi gaya, warna, font, dan rasio sesuai kebutuhan.',
      en: 'Fill the PolaAI form and optionally tune style, color palette, typography, and ratio.',
    },
    step3Title: { id: 'Susun konsep & layout di AI', en: 'Draft concept & layout in AI' },
    step3Detail: {
      id: 'Tempel instruksi ke ChatGPT, Gemini, atau Claude untuk memperoleh hierarki teks, panduan tata letak, dan prompt visual.',
      en: 'Paste into ChatGPT, Gemini, or Claude for copy hierarchy, layout zones, and background prompt.',
    },
    step4Detail: {
      id: 'Susun poster/undangan di Canva atau Figma agar ejaan nama, tanggal, kontak, dan QR 100% akurat.',
      en: 'Typeset exact names, dates, contacts, and QR/logos in Canva or Figma to avoid AI spelling mistakes.',
    },
    step5Detail: {
      id: 'Cek keterbacaan di layar HP, kecocokan hari & tanggal, serta margin aman sebelum sebar/cetak.',
      en: 'Verify mobile legibility, day-date accuracy, and print margins before sharing or printing.',
    },
  }),
};

const REELS_PATHWAY_OVERRIDES: Record<
  string,
  {
    posterRelevance: PosterRelevanceKind;
    attributionKind: AttributionKind;
    patternTitle: LocalizedText;
    patternSummary: LocalizedText;
    posterButtonLabel: LocalizedText;
    posterRelationNote: LocalizedText | null;
    toolFlexibilityNote: LocalizedText;
    steps: VisualWorkflowStepSummary[];
  }
> = {
  'google-gemini-neon': {
    posterRelevance: 'primary',
    attributionKind: 'owner-practice',
    patternTitle: {
      id: 'Pola Kerja Motion Graphic — Jalur Google Gemini Neon',
      en: 'Motion Graphic Workflow — Google Gemini Neon Pathway',
    },
    patternSummary: {
      id: 'Kamu siapkan referensi & konsep, AI Perencana membuat storyboard dan prompt plain text, lalu Gemini Task Model Neon merender video untuk kamu audit dan revisi.',
      en: 'Prepare your reference and concept, AI Planner builds the storyboard and plain-text prompt, and Gemini Task Model Neon renders the video for your audit and revision.',
    },
    posterButtonLabel: {
      id: 'Lihat Diagram Pola Kerja Lengkap',
      en: 'View Full Workflow Diagram',
    },
    posterRelationNote: null,
    toolFlexibilityNote: {
      id: 'Jalur aktifmu (Google Gemini Neon) sesuai langsung dengan diagram pola kerja utama.',
      en: 'Your active pathway (Google Gemini Neon) matches the exact executor shown in the full diagram.',
    },
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: 'lightbulb',
        title: { id: 'Referensi & konsep', en: 'Reference & concept' },
        detail: {
          id: 'Siapkan topik/cerita, pesan utama video, serta referensi gaya (opsional).',
          en: 'Prepare your story topic, key video message, and an optional style reference.',
        },
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun instruksi di PolaAI', en: 'Draft instruction in PolaAI' },
        detail: {
          id: 'Isi variabel panduan di PolaAI untuk menyiapkan brief motion graphic terstruktur.',
          en: 'Fill guide fields in PolaAI to prepare a structured motion graphic brief.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        icon: 'bot',
        title: { id: 'Storyboard & prompt plain text', en: 'Storyboard & plain-text prompt' },
        detail: {
          id: 'AI Perencana menyusun storyboard untuk kamu review, lalu menuliskan prompt plain text khusus Gemini Task Model Neon.',
          en: 'AI Planner drafts the storyboard for your review, then writes the plain-text prompt for Gemini Task Model Neon.',
        },
      },
      {
        stepNumber: 4,
        role: 'executor',
        icon: 'film',
        title: { id: 'Render di Gemini Neon', en: 'Render in Gemini Neon' },
        detail: {
          id: 'Tempel prompt plain text dari AI Perencana ke Gemini Task Model Neon lalu tunggu hasil render video.',
          en: 'Paste the plain-text prompt from AI Planner into Gemini Task Model Neon and wait for the rendered video.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Audit & revisi berulang', en: 'Audit & iterate' },
        detail: {
          id: 'Periksa hasil video; jika perlu perbaikan, unggah video ke AI Perencana untuk audit dan revisi.',
          en: 'Inspect the output video; if fixes are needed, upload it back to AI Planner for audit and revision.',
        },
      },
    ],
  },
  'claude-code-remotion': {
    posterRelevance: 'alternative-reference',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Motion Graphic — Jalur Claude Code + Remotion',
      en: 'Motion Graphic Workflow — Claude Code + Remotion Pathway',
    },
    patternSummary: {
      id: 'Kamu siapkan konsep & aset, AI Perencana menyusun storyboard dan spesifikasi scene, lalu Claude Code + Remotion membangun animasi berbasis kode di lokal hingga siap render MP4.',
      en: 'Prepare your concept and assets, AI Planner drafts the storyboard and scene specs, and Claude Code + Remotion builds code-based motion locally until ready to render MP4.',
    },
    posterButtonLabel: {
      id: 'Lihat Referensi Diagram Alternatif (Jalur Gemini Neon)',
      en: 'View Alternative Diagram Reference (Gemini Neon Pathway)',
    },
    posterRelationNote: {
      id: 'Poster bergambar menampilkan referensi jalur alternatif Gemini Task Model Neon. Ringkasan 5 langkah di atas sudah disesuaikan khusus untuk jalur aktifmu: Claude Code + Remotion.',
      en: 'The illustrated poster shows the alternative Gemini Task Model Neon pathway. The 5-step flow above is tailored specifically to your active Claude Code + Remotion pathway.',
    },
    toolFlexibilityNote: {
      id: 'Cara kerja aktif ini memakai Claude Code + Remotion (berbasis kode React/Remotion di VS Code atau Terminal).',
      en: 'This active pathway uses Claude Code + Remotion (React/Remotion code in VS Code or Terminal).',
    },
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: 'lightbulb',
        title: { id: 'Konsep, aset & proyek Remotion', en: 'Concept, assets & Remotion project' },
        detail: {
          id: 'Siapkan konsep promosi, logo/aset produk, dan folder proyek Remotion di komputer.',
          en: 'Prepare your promo concept, product assets, and local Remotion project folder.',
        },
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun instruksi di PolaAI', en: 'Draft instruction in PolaAI' },
        detail: {
          id: 'Isi variabel panduan di PolaAI untuk menyusun brief motion graphic jalur Claude Code + Remotion.',
          en: 'Fill guide fields in PolaAI to prepare a motion graphic brief for Claude Code + Remotion.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        icon: 'bot',
        title: { id: 'Storyboard & spesifikasi animasi', en: 'Storyboard & animation specs' },
        detail: {
          id: 'AI Perencana menyusun storyboard per detik, teks layar, dan prompt eksekusi untuk Claude Code + Remotion.',
          en: 'AI Planner writes the second-by-second storyboard, on-screen copy, and execution prompt for Claude Code + Remotion.',
        },
      },
      {
        stepNumber: 4,
        role: 'executor',
        icon: 'code',
        title: { id: 'Bangun & render di Claude Code + Remotion', en: 'Build & render in Claude Code + Remotion' },
        detail: {
          id: 'Jalankan prompt di Claude Code untuk menulis komponen animasi Remotion, pratinjau di Remotion Studio, lalu render MP4.',
          en: 'Run the prompt in Claude Code to generate Remotion components, preview in Remotion Studio, and render MP4.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Pratinjau & revisi per adegan', en: 'Preview & refine per scene' },
        detail: {
          id: 'Cek keterbacaan teks, tempo transisi, dan audio di Remotion Studio, lalu minta perbaikan terarah.',
          en: 'Check typography legibility, pacing, and audio in Remotion Studio, then request targeted refinements.',
        },
      },
    ],
  },
  'ai-video-generator': {
    posterRelevance: 'alternative-reference',
    attributionKind: 'adapted-guide',
    patternTitle: {
      id: 'Pola Kerja Motion Graphic — Jalur AI Video Generator',
      en: 'Motion Graphic Workflow — AI Video Generator Pathway',
    },
    patternSummary: {
      id: 'Kamu siapkan konsep & foto referensi, AI Perencana menulis storyboard dan prompt video per adegan, lalu AI Video Generator merender klip yang kamu seleksi dan gabungkan.',
      en: 'Prepare your concept and reference visuals, AI Planner drafts the storyboard and per-scene video prompts, and your AI Video Generator renders clips for review and assembly.',
    },
    posterButtonLabel: {
      id: 'Lihat Referensi Diagram Alternatif (Jalur Gemini Neon)',
      en: 'View Alternative Diagram Reference (Gemini Neon Pathway)',
    },
    posterRelationNote: {
      id: 'Poster bergambar menampilkan referensi jalur alternatif Gemini Task Model Neon. Alur 5 langkah di atas sudah disesuaikan untuk jalur AI Video Generator.',
      en: 'The illustrated poster shows the alternative Gemini Task Model Neon pathway. The 5-step flow above is tailored to your active AI Video Generator pathway.',
    },
    toolFlexibilityNote: {
      id: 'Cara kerja aktif ini memakai AI Video Generator seperti Google Flow, Veo, Runway, atau aplikasi video pilihanmu.',
      en: 'This active pathway uses an AI Video Generator such as Google Flow, Veo, Runway, or your preferred video app.',
    },
    steps: [
      {
        stepNumber: 1,
        role: 'user',
        icon: 'lightbulb',
        title: { id: 'Konsep & gambar referensi', en: 'Concept & visual references' },
        detail: {
          id: 'Siapkan tujuan video, gaya visual, dan gambar referensi produk bila diperlukan.',
          en: 'Prepare the video goal, visual style, and product reference images if needed.',
        },
      },
      {
        stepNumber: 2,
        role: 'polaai',
        icon: 'file-text',
        title: { id: 'Susun instruksi di PolaAI', en: 'Draft instruction in PolaAI' },
        detail: {
          id: 'Isi variabel panduan di PolaAI agar brief storyboard dan gaya video terarah.',
          en: 'Fill guide fields in PolaAI to keep storyboard and visual style aligned.',
        },
      },
      {
        stepNumber: 3,
        role: 'planner',
        icon: 'bot',
        title: { id: 'Storyboard & prompt per adegan', en: 'Storyboard & per-scene prompts' },
        detail: {
          id: 'AI Perencana menyusun storyboard dan prompt video terpisah untuk setiap adegan.',
          en: 'AI Planner drafts the storyboard and separate video prompts for each scene.',
        },
      },
      {
        stepNumber: 4,
        role: 'executor',
        icon: 'film',
        title: { id: 'Render klip di AI Video Generator', en: 'Render clips in AI Video Generator' },
        detail: {
          id: 'Jalankan prompt per adegan di Google Flow / Veo / tool video pilihanmu, lalu susun klip di editor.',
          en: 'Run each scene prompt in Google Flow / Veo / your chosen AI video tool, then assemble in your editor.',
        },
      },
      {
        stepNumber: 5,
        role: 'user',
        icon: 'refresh',
        title: { id: 'Evaluasi klip & revisi', en: 'Review clips & iterate' },
        detail: {
          id: 'Periksa konsistensi warna, bentuk produk, dan ejaan teks; ulangi adegan yang kurang rapi.',
          en: 'Inspect color consistency, product fidelity, and on-screen text; regenerate any off-target scenes.',
        },
      },
    ],
  },
};

const ALTERNATIVE_REFERENCE_GUIDE_META: Record<
  string,
  {
    posterButtonLabel: LocalizedText;
    posterRelationNote: LocalizedText;
  }
> = {
  'explainer-fitur-saas': {
    posterButtonLabel: {
      id: 'Lihat Referensi Diagram Motion Graphic (Jalur Gemini Neon)',
      en: 'View Motion Graphic Reference Diagram (Gemini Neon Pathway)',
    },
    posterRelationNote: {
      id: 'Poster bergambar memperlihatkan pola umum Motion Graphic dengan Gemini Task Model Neon sebagai referensi tambahan; panduan ini tetap fleksibel untuk Claude + Remotion atau AI Video Generator.',
      en: 'The illustrated poster shows a general Motion Graphic example using Gemini Task Model Neon as an optional reference; this guide remains tailored for Claude + Remotion or an AI Video Generator.',
    },
  },
  'intro-logo-dari-gambar-statis': {
    posterButtonLabel: {
      id: 'Lihat Referensi Diagram Motion Graphic (Jalur Gemini Neon)',
      en: 'View Motion Graphic Reference Diagram (Gemini Neon Pathway)',
    },
    posterRelationNote: {
      id: 'Poster bergambar mencontohkan jalur Gemini Task Model Neon sebagai referensi pola kerja; panduan intro logo ini dijalankan dengan Google Flow atau AI Video Generator pilihanmu.',
      en: 'The illustrated poster uses Gemini Task Model Neon as an example reference; this logo intro guide runs with Google Flow or your preferred AI Video Generator.',
    },
  },
  'redesign-dashboard-saas': {
    posterButtonLabel: {
      id: 'Lihat Referensi Diagram UI/UX 2-Agen (Opsional)',
      en: 'View Optional 2-Agent UI/UX Reference Diagram',
    },
    posterRelationNote: {
      id: 'Panduan ini cukup dijalankan dengan 1 AI Desain UI. Poster bergambar menunjukkan opsi pola 2-agen bila kamu ingin memakai AI Perencana terlebih dahulu.',
      en: 'This guide runs directly with 1 UI Design AI. The illustrated poster shows an optional 2-agent approach if you want an AI Planner first.',
    },
  },
  'audit-upgrade-checkout': {
    posterButtonLabel: {
      id: 'Lihat Referensi Diagram UI/UX 2-Agen (Opsional)',
      en: 'View Optional 2-Agent UI/UX Reference Diagram',
    },
    posterRelationNote: {
      id: 'Panduan ini cukup dijalankan dengan 1 AI Desain UI. Poster bergambar menunjukkan opsi pola 2-agen bila kamu ingin audit UX lebih dulu di AI Perencana.',
      en: 'This guide runs directly with 1 UI Design AI. The illustrated poster shows an optional 2-agent flow when pairing with an AI Planner first.',
    },
  },
};

export function resolveGuideVisualWorkflow(
  guide: PlaybookGuide,
  subCategory: PlaybookCategory,
  lang: AppLanguage,
  activePathway?: WorkflowPathway | null
): ResolvedGuideVisualWorkflow {
  const effectiveWorkflowMode: WorkflowMode =
    guide.workflowMode ?? 'single-agent';

  const mapped =
    GUIDE_WORKFLOW_VISUAL_MAP[guide.id] ??
    buildSingleAgentPattern({
      patternTitle: {
        id: 'Pola Kerja AI untuk Panduan Ini',
        en: 'AI Workflow for This Guide',
      },
      patternSummary: {
        id: 'Siapkan kebutuhanmu, susun instruksi jelas di PolaAI, jalankan di aplikasi AI pilihanmu, lalu periksa dan revisi sampai hasilnya sesuai.',
        en: 'Prepare your brief, compose a clear instruction in PolaAI, run it in your chosen AI app, then inspect and revise until ready.',
      },
      step1Title: { id: 'Siapkan kebutuhan & bahan', en: 'Prepare goal & inputs' },
      step1Detail: {
        id: 'Tentukan tujuan pekerjaan, audiens, dan bahan pendukung yang kamu punya.',
        en: 'Define your task goal, audience, and supporting materials.',
      },
      step2Detail: {
        id: 'Isi variabel panduan di PolaAI untuk menyiapkan instruksi awal yang rapi.',
        en: 'Fill guide fields in PolaAI to prepare a structured initial prompt.',
      },
      step3Title: { id: 'Jalankan di aplikasi AI', en: 'Run in your AI app' },
      step3Detail: {
        id: 'Salin instruksi ke aplikasi AI pilihanmu untuk membuat hasil awal.',
        en: 'Copy the instruction into your chosen AI app to generate initial output.',
      },
      step4Detail: {
        id: 'Cek kesesuaian, kelengkapan, dan ketepatan isi sebelum digunakan.',
        en: 'Check alignment, completeness, and accuracy before using the result.',
      },
      step5Detail: {
        id: 'Lanjutkan percakapan dan revisi seperlunya sampai benar-benar sesuai.',
        en: 'Iterate with focused follow-ups until the output meets your standard.',
      },
    });

  const mappedPoster = WORKFLOW_POSTERS[mapped.posterId];

  // Pathway-aware override for multi-pathway reels-promosi-produk
  const reelsOverride =
    guide.id === 'reels-promosi-produk' && activePathway
      ? REELS_PATHWAY_OVERRIDES[activePathway.id]
      : undefined;

  const altRefMeta = ALTERNATIVE_REFERENCE_GUIDE_META[guide.id];

  const posterRelevance: PosterRelevanceKind = reelsOverride
    ? reelsOverride.posterRelevance
    : altRefMeta
      ? 'alternative-reference'
      : mapped.posterRelevance ?? 'primary';

  // Strictly only show diagram poster + CTA when it genuinely matches the active guide AND active pathway
  const showPosterCta = posterRelevance === 'primary';
  const poster = showPosterCta ? mappedPoster : null;

  const attributionKind: AttributionKind = reelsOverride
    ? reelsOverride.attributionKind
    : mapped.attributionKind;

  const patternTitle = reelsOverride
    ? reelsOverride.patternTitle[lang]
    : mapped.patternTitle[lang];

  const patternSummary = reelsOverride
    ? reelsOverride.patternSummary[lang]
    : mapped.patternSummary[lang];

  const posterButtonLabel = showPosterCta
    ? reelsOverride
      ? reelsOverride.posterButtonLabel[lang]
      : mapped.posterButtonLabel
        ? mapped.posterButtonLabel[lang]
        : lang === 'en'
          ? 'View Full Workflow Diagram'
          : 'Lihat Diagram Pola Kerja'
    : null;

  const posterRelationNote = showPosterCta
    ? reelsOverride
      ? reelsOverride.posterRelationNote
        ? reelsOverride.posterRelationNote[lang]
        : null
      : mapped.posterRelationNote
        ? mapped.posterRelationNote[lang]
        : null
    : null;

  let toolFlexibilityNote = reelsOverride
    ? reelsOverride.toolFlexibilityNote[lang]
    : mapped.toolFlexibilityNote
      ? mapped.toolFlexibilityNote[lang]
      : null;

  if (
    guide.id === 'reels-promosi-produk' &&
    activePathway &&
    !reelsOverride
  ) {
    toolFlexibilityNote =
      lang === 'en'
        ? `For your active pathway (${activePathway.label}), run the instruction from AI for planning inside ${activePathway.label}.`
        : `Untuk pilihan cara kerja aktif (${activePathway.label}), jalankan instruksi dari AI untuk merencanakan pada ${activePathway.label}.`;
  }

  const resolvedStepsSource = reelsOverride ? reelsOverride.steps : mapped.steps;

  return {
    guideId: guide.id,
    subCategoryId: subCategory.id,
    workflowMode: effectiveWorkflowMode,
    poster,
    showPosterCta,
    posterRelevance,
    posterButtonLabel,
    posterRelationNote,
    attributionKind,
    attributionText: WORKFLOW_ATTRIBUTION_COPY[attributionKind][lang],
    patternTitle,
    patternSummary,
    toolFlexibilityNote,
    reviewGuardrailNote: WORKFLOW_REVIEW_GUARDRAIL[lang],
    steps: resolvedStepsSource.map((step) => ({
      stepNumber: step.stepNumber,
      role: step.role,
      roleLabel: WORKFLOW_ROLE_LABELS[step.role][lang],
      icon: step.icon,
      title: step.title[lang],
      detail: step.detail[lang],
    })),
  };
}
