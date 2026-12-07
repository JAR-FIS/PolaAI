import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  ExternalLink,
  Info,
  MessageCircleQuestion,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type {
  AppLanguage,
  CategoryId,
  PustakaSectionId,
  WorkflowMode,
} from '../types/playbook';
import type { PromptOutputContract } from '../v2/promptOutputContract';
import {
  resolveInstructionExecutionMode,
  type CopyFreshnessState,
} from '../v2/adaptiveGuideExperience';

export type ExternalAiDomain =
  | 'coding'
  | 'automation'
  | 'video'
  | 'image'
  | 'audio'
  | 'spreadsheet'
  | 'general';

export interface ExternalAiToolLink {
  id: string;
  label: string;
  roleId: string;
  roleEn: string;
  url: string;
  stage?: 'planner' | 'executor';
}

export function inferExternalAiDomain(
  subCategoryId?: CategoryId
): ExternalAiDomain {
  switch (subCategoryId) {
    case 'vibe-coding-fullstack':
    case 'static-web-mobile':
    case 'uiux-design-upgrade':
    case 'chatbot-telegram':
    case 'google-apps-script-dashboard':
    case 'deployment-hosting':
      return 'coding';
    case 'video-motion-graphic':
    case 'video-cinematic':
    case 'video-affiliate':
      return 'video';
    case 'edit-photo':
    case 'upgrade-photo':
    case 'generasi-gambar-ai':
    case 'poster-selling':
    case 'poster-carousel':
    case 'thumbnail-youtube':
      return 'image';
    case 'jingle-musik':
      return 'audio';
    case 'tugas-harian-excel':
    case 'keuangan-akuntansi':
      return 'spreadsheet';
    default:
      return 'general';
  }
}

export function getExternalAiLinksForDomain(
  domain: ExternalAiDomain,
  workflowMode: WorkflowMode,
  pathwayId?: string,
  subCategoryId?: CategoryId
): ExternalAiToolLink[] {
  const isPlannerRole =
    workflowMode === 'multi-role' || workflowMode === 'multi-tool';
  const planners: ExternalAiToolLink[] = [
    {
      id: 'chatgpt',
      label: 'ChatGPT',
      roleId: isPlannerRole ? 'AI untuk merencanakan' : 'AI Eksternal',
      roleEn: isPlannerRole ? 'AI for planning' : 'External AI',
      url: 'https://chatgpt.com/',
      stage: 'planner',
    },
    {
      id: 'gemini',
      label: 'Gemini',
      roleId: isPlannerRole ? 'AI untuk merencanakan' : 'AI Eksternal',
      roleEn: isPlannerRole ? 'AI for planning' : 'External AI',
      url: 'https://gemini.google.com/',
      stage: 'planner',
    },
    {
      id: 'claude',
      label: 'Claude',
      roleId: isPlannerRole ? 'AI untuk merencanakan' : 'AI Eksternal',
      roleEn: isPlannerRole ? 'AI for planning' : 'External AI',
      url: 'https://claude.ai/',
      stage: 'planner',
    },
  ];

  if (domain === 'automation') {
    return [
      ...planners,
      {
        id: 'n8n',
        label: 'n8n',
        roleId: 'Platform Pelaksana Workflow',
        roleEn: 'Workflow Executor Platform',
        url: 'https://n8n.io/',
        stage: 'executor',
      },
    ];
  }

  if (domain === 'coding') {
    if (subCategoryId === 'uiux-design-upgrade') {
      return [
        ...planners,
        {
          id: 'v0',
          label: 'v0 by Vercel',
          roleId: 'AI Desain UI',
          roleEn: 'UI Design Executor',
          url: 'https://v0.dev/',
          stage: 'executor',
        },
        {
          id: 'lovable',
          label: 'Lovable',
          roleId: 'AI Desain UI',
          roleEn: 'UI Design Executor',
          url: 'https://lovable.dev/',
          stage: 'executor',
        },
      ];
    }
    return [
      ...planners,
      {
        id: 'claude-code',
        label: 'Claude Code',
        roleId: 'AI Pelaksana Coding',
        roleEn: 'Coding Executor',
        url: 'https://docs.anthropic.com/en/docs/claude-code/overview',
        stage: 'executor',
      },
      {
        id: 'openai-codex',
        label: 'OpenAI Codex',
        roleId: 'AI Pelaksana Coding',
        roleEn: 'Coding Executor',
        url: 'https://openai.com/codex/',
        stage: 'executor',
      },
    ];
  }

  if (domain === 'video') {
    if (pathwayId === 'claude-code-remotion') {
      return [
        ...planners,
        {
          id: 'claude-code',
          label: 'Claude Code',
          roleId: 'Coding Agent Pelaksana',
          roleEn: 'Coding Agent Executor',
          url: 'https://docs.anthropic.com/en/docs/claude-code/overview',
          stage: 'executor',
        },
        {
          id: 'remotion',
          label: 'Remotion',
          roleId: 'Framework Produksi Video',
          roleEn: 'Video Production Framework',
          url: 'https://www.remotion.dev/',
          stage: 'executor',
        },
      ];
    }
    if (pathwayId === 'google-gemini-neon') {
      return planners;
    }
    if (
      pathwayId === 'ai-video-generator' ||
      subCategoryId === 'video-cinematic' ||
      subCategoryId === 'video-affiliate'
    ) {
      return [
        ...planners,
        {
          id: 'google-flow',
          label: 'Google Flow / Veo',
          roleId: 'AI Video Eksternal',
          roleEn: 'External AI Video',
          url: 'https://labs.google/fx/tools/flow',
          stage: 'executor',
        },
      ];
    }
    return [
      ...planners,
      {
        id: 'claude-code',
        label: 'Claude Code',
        roleId: 'Coding Agent Pelaksana',
        roleEn: 'Coding Agent Executor',
        url: 'https://docs.anthropic.com/en/docs/claude-code/overview',
        stage: 'executor',
      },
      {
        id: 'remotion',
        label: 'Remotion',
        roleId: 'Framework Produksi Video',
        roleEn: 'Video Production Framework',
        url: 'https://www.remotion.dev/',
        stage: 'executor',
      },
      {
        id: 'google-flow',
        label: 'Google Flow / Veo',
        roleId: 'AI Video Eksternal',
        roleEn: 'External AI Video',
        url: 'https://labs.google/fx/tools/flow',
        stage: 'executor',
      },
    ];
  }

  if (domain === 'audio') {
    return [
      ...planners,
      {
        id: 'suno',
        label: 'Suno',
        roleId: 'AI Audio / Musik',
        roleEn: 'AI Audio / Music',
        url: 'https://suno.com/',
        stage: 'executor',
      },
    ];
  }

  return planners;
}

export function getExecutorExampleText(
  domain: ExternalAiDomain,
  lang: AppLanguage,
  pathwayId?: string
): string {
  if (domain === 'video' && pathwayId) {
    if (pathwayId === 'claude-code-remotion') {
      return lang === 'en'
        ? 'Claude Code + Remotion — Claude Code (a coding agent on your computer that writes and runs project code) together with Remotion (a code-based video production framework) to render the approved storyboard into an MP4 video, not by opening the Remotion website alone.'
        : 'Claude Code + Remotion — Claude Code (coding agent di komputermu yang menulis dan menjalankan kode proyek) bersama Remotion (framework produksi video berbasis kode) untuk merender storyboard yang sudah disetujui menjadi video MP4, bukan dengan membuka situs Remotion saja.';
    }
    if (pathwayId === 'google-gemini-neon') {
      return lang === 'en'
        ? 'Google Gemini Neon / Gemini Task Model Neon using the plain-text prompt from your AI Planner.'
        : 'Google Gemini Neon / Gemini Task Model Neon menggunakan prompt plain text dari AI untuk merencanakan.';
    }
    if (pathwayId === 'ai-video-generator') {
      return lang === 'en'
        ? 'Your chosen AI Video Generator (such as Google Flow / Veo, Runway, or Kling) shot by shot.'
        : 'AI Video Generator pilihanmu (seperti Google Flow / Veo, Runway, atau Kling) per adegan.';
    }
  }

  if (lang === 'en') {
    switch (domain) {
      case 'automation':
        return 'n8n (a workflow automation platform, not a chatbot) at https://n8n.io/ — build nodes step by step or import compatible JSON blueprints from your AI Planner.';
      case 'coding':
        return 'Coding tools such as OpenAI Codex, Claude Code, or Antigravity (not plain chat alone).';
      case 'video':
        return 'Compatible AI video/motion tools (e.g., Claude + Remotion for code-based motion graphics, or an external AI video generator such as Google Flow / Veo).';
      case 'image':
        return 'Compatible AI image editors/generators (e.g., ChatGPT image mode, Gemini image generation, or dedicated AI image tools).';
      case 'audio':
        return 'Dedicated AI audio/music tools (e.g., Suno or Udio) after scripting lyrics/mood in your AI Planner.';
      case 'spreadsheet':
        return 'Your spreadsheet app (Microsoft Excel / Google Sheets) or Apps Script editor using the verified formulas.';
      default:
        return 'The external AI app or workspace tool that supports your target deliverable.';
    }
  }

  switch (domain) {
    case 'automation':
      return 'n8n (platform otomasi workflow, bukan chatbot) di https://n8n.io/ — susun node secara bertahap atau impor draf JSON yang kompatibel dari AI Perencana.';
    case 'coding':
      return 'Tool coding seperti OpenAI Codex, Claude Code, atau Antigravity (bukan sekadar chat biasa).';
    case 'video':
      return 'Tool video/motion AI yang sesuai (mis. Claude + Remotion untuk motion graphics berbasis kode, atau AI video generator seperti Google Flow / Veo).';
    case 'image':
      return 'Tool gambar/edit foto AI yang mendukung unggah foto & generasi visual (mis. mode gambar ChatGPT, Gemini, atau AI image editor pilihan Anda).';
    case 'audio':
      return 'Tool audio/musik AI (mis. Suno atau Udio) setelah lirik & mood disusun di AI Perencana.';
    case 'spreadsheet':
      return 'Aplikasi spreadsheet (Microsoft Excel / Google Sheets) untuk menerapkan rumus yang sudah dicek.';
    default:
      return 'Aplikasi AI eksternal atau alat kerja yang sesuai dengan format hasil akhir Anda.';
  }
}

export function getPostCopySteps(
  domain: ExternalAiDomain,
  workflowMode: WorkflowMode,
  lang: AppLanguage,
  needsPhotoUpload = false,
  pathwayId?: string,
  outputContract?: PromptOutputContract | null
): string[] {
  if (domain === 'automation') {
    return lang === 'en'
      ? [
          'AI Planner (ChatGPT, Claude, or Gemini): Paste this copied instruction to design the workflow architecture, node list, data mapping, and optional n8n JSON draft.',
          'Review & Approval: Inspect every trigger, conditional branch, retry/error path, and required node settings. Ask the AI Planner for revisions before building.',
          'Execute Workflow in n8n (https://n8n.io/): Note that n8n is a workflow automation platform, NOT a chatbot. Assemble the nodes in n8n or import the JSON blueprint while verifying n8n and node version compatibility.',
          'Testing & Credential Safety: Enter API keys, tokens, or passwords ONLY inside n8n Credentials (never paste secrets into AI chat). Test with sample data via manual run before activating the live workflow.',
        ]
      : [
          'AI Perencana (ChatGPT, Claude, atau Gemini): Tempel instruksi ini untuk menyusun arsitektur workflow, daftar node, pemetaan data, serta draf JSON n8n bila diperlukan.',
          'Review & Persetujuan: Periksa alur trigger, logika percabangan, penanganan error, dan konfigurasi node. Minta revisi ke AI Perencana terlebih dahulu sebelum dieksekusi.',
          'Jalankan Workflow di n8n (https://n8n.io/): Ingat, n8n adalah platform otomasi workflow, bukan chatbot. Susun node di workspace n8n atau impor draf JSON dengan tetap memeriksa kompatibilitas versi n8n dan node.',
          'Testing & Keamanan Kredensial: Masukkan API key, token, atau password hanya di fitur Credentials milik n8n (jangan pernah menempel rahasia ke chat AI). Uji dengan data percobaan melalui manual run sebelum mengaktifkan workflow.',
        ];
  }

  const executorExamples = getExecutorExampleText(domain, lang, pathwayId);
  const executionMode = resolveInstructionExecutionMode(
    workflowMode,
    outputContract
  );

  // 1. Review / Revision Instruction
  if (executionMode === 'review-revision') {
    return lang === 'en'
      ? [
          'Open the AI app where you are working (ChatGPT, Gemini, or Claude), then paste this review/revision instruction together with your existing draft, plan, screenshot, or error note.',
          'Read the AI’s critique and suggested fixes carefully before accepting any change.',
          'Apply only the revisions that match your real goals and double-check the updated output.',
        ]
      : [
          'Buka aplikasi AI tempatmu bekerja (ChatGPT, Gemini, atau Claude), lalu tempel instruksi revisi ini bersama draf, rencana, tangkapan layar, atau catatan masalah yang sudah ada.',
          'Baca temuan audit dan saran perbaikan dari AI dengan teliti sebelum menyetujui perubahan.',
          'Terapkan hanya revisi yang sesuai tujuanmu, lalu periksa kembali hasil terbarunya.',
        ];
  }

  // 2. Photo-edit execution prompt drafted via AI Planner first
  if (outputContract?.deliverableType === 'execution-prompt' && needsPhotoUpload) {
    return lang === 'en'
      ? [
          'Open ChatGPT, Gemini, or Claude below, paste the copied instruction, and send it (if the AI asks clarifying questions first, reply briefly).',
          'Take the resulting photo-edit prompt and paste it into your AI Photo Editor along with your original uploaded photo.',
          'Inspect facial identity, skin texture, proportions, and lighting before saving or sharing.',
        ]
      : [
          'Buka ChatGPT, Gemini, atau Claude di bawah, tempel instruksi yang disalin, lalu kirim (jika AI bertanya klarifikasi dulu, jawab singkat).',
          'Gunakan prompt edit foto hasil AI tersebut di AI Photo Editor sambil mengunggah foto aslimu.',
          'Periksa kemiripan wajah, tekstur alami, proporsi, dan pencahayaan sebelum hasil dipakai.',
        ];
  }

  // 3. Planning Instruction (multi-role, multi-tool, planning-blueprint, or planner-first target)
  if (executionMode === 'planning') {
    return lang === 'en'
      ? [
          'Open an AI app for planning (ChatGPT, Gemini, or Claude), paste the copied instruction, and send it.',
          'If the AI asks clarifying questions first, answer briefly so the plan or storyboard matches your needs.',
          'Review and approve the plan/output carefully before moving to execution.',
          `Once approved, continue in your execution tool: ${executorExamples}`,
        ]
      : [
          'Buka aplikasi AI untuk merencanakan (ChatGPT, Gemini, atau Claude), tempel instruksi yang disalin, lalu kirim.',
          'Jika AI menanyakan klarifikasi lebih dulu, jawab singkat agar rencana atau storyboard sesuai kebutuhanmu.',
          'Periksa dan setujui rencana/hasilnya terlebih dahulu sebelum melanjutkan ke tahap eksekusi.',
          `Setelah disetujui, lanjutkan di alat pelaksana: ${executorExamples}`,
        ];
  }

  // 4. Direct Execution Instruction (code prototype, UI spec, spreadsheet formulas, direct image/audio prompt)
  if (executionMode === 'execution') {
    return lang === 'en'
      ? [
          'Open your target external AI or workspace tool below, paste the copied instruction, and send it.',
          'If the AI asks brief clarifying questions first, reply in the same chat before it generates the output.',
          `Test and verify the generated result directly in your target environment (${executorExamples}) before using or publishing.`,
        ]
      : [
          'Buka aplikasi AI eksternal atau alat kerja yang sesuai di bawah, tempel instruksi yang disalin, lalu kirim.',
          'Jika AI mengajukan pertanyaan klarifikasi singkat, jawab di chat yang sama sebelum hasil akhir dibuat.',
          `Uji dan periksa hasil yang dibuat langsung di lingkungan kerjamu (${executorExamples}) sebelum dipakai atau dipublikasikan.`,
        ];
  }

  // 5. Direct Instruction (text drafting, copywriting, communication, teaching, operations)
  return lang === 'en'
    ? [
        'Open your preferred external AI app below (PolaAI never opens apps or sends your text automatically).',
        needsPhotoUpload
          ? 'Upload your original photo first, then paste the copied instruction and send.'
          : 'Paste the copied instruction into the AI chat box and send.',
        'Answer briefly if the AI asks clarifying questions, then review the result before using it.',
      ]
    : [
        'Buka aplikasi AI eksternal pilihanmu di bawah ini (PolaAI tidak membuka aplikasi atau mengirim teks secara otomatis).',
        needsPhotoUpload
          ? 'Unggah foto aslimu terlebih dahulu, lalu tempel instruksi yang sudah disalin dan kirim.'
          : 'Tempel instruksi yang baru disalin ke kolom chat AI lalu kirim.',
        'Jawab singkat bila AI mengajukan pertanyaan klarifikasi, lalu periksa hasilnya sebelum dipakai.',
      ];
}

interface PostCopyNextStepsProps {
  lang: AppLanguage;
  subCategoryId?: CategoryId;
  workflowMode?: WorkflowMode;
  domain?: ExternalAiDomain;
  pathwayId?: string;
  copied?: boolean;
  copyStatus?: CopyFreshnessState;
  visible?: boolean;
  defaultExpanded?: boolean;
  needsPhotoUpload?: boolean;
  compact?: boolean;
  outputContract?: PromptOutputContract | null;
  onRecopy?: () => void;
  onGoToReview?: () => void;
  onBackToForm?: () => void;
  onOpenPustaka?: (section?: PustakaSectionId, tutorialId?: string) => void;
}

export function PostCopyNextSteps({
  lang,
  subCategoryId,
  workflowMode = 'single-agent',
  domain = 'general',
  pathwayId,
  copied: copiedProp,
  copyStatus,
  visible,
  defaultExpanded = false,
  needsPhotoUpload = false,
  compact = false,
  outputContract = null,
  onRecopy,
  onGoToReview,
  onBackToForm,
  onOpenPustaka,
}: PostCopyNextStepsProps) {
  const effectiveStatus: CopyFreshnessState =
    copyStatus ?? (Boolean(copiedProp ?? visible) ? 'copied' : 'idle');
  const isCopied = effectiveStatus === 'copied';
  const isStale = effectiveStatus === 'stale';

  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const isVisible =
    manualToggle !== null ? manualToggle : isCopied || isStale || defaultExpanded;

  const links = getExternalAiLinksForDomain(
    domain,
    workflowMode,
    pathwayId,
    subCategoryId
  );
  const steps = getPostCopySteps(
    domain,
    workflowMode,
    lang,
    needsPhotoUpload,
    pathwayId,
    outputContract
  );

  const executionMode = resolveInstructionExecutionMode(
    workflowMode,
    outputContract
  );
  const isPlanningFirst = executionMode === 'planning';
  const plannerLinks = links.filter((l) => l.stage !== 'executor');
  const executorLinks = links.filter((l) => l.stage === 'executor');

  const containerToneClass = isCopied
    ? 'border-emerald-300/90 bg-emerald-50/75 dark:border-emerald-700/55 dark:bg-emerald-950/30'
    : isStale
      ? 'border-amber-300/90 bg-amber-50/75 dark:border-amber-600/45 dark:bg-amber-950/25'
      : 'border-purple-200/80 bg-[#FAF8FF] dark:border-purple-800/45 dark:bg-[#17122B]';

  return (
    <div
      data-testid="post-copy-next-steps"
      data-domain={domain}
      data-copy-status={effectiveStatus}
      data-execution-mode={executionMode}
      tabIndex={-1}
      className={`rounded-2xl border transition-all focus:outline-none ${containerToneClass} ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          {isCopied ? (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
          ) : isStale ? (
            <AlertCircle
              className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
          ) : (
            <Sparkles
              className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
              aria-hidden="true"
            />
          )}
          <span
            data-testid="post-copy-status-heading"
            className={`text-sm font-extrabold ${
              isCopied
                ? 'text-emerald-900 dark:text-emerald-200'
                : isStale
                  ? 'text-amber-950 dark:text-amber-200'
                  : 'text-[#523596] dark:text-purple-200'
            }`}
          >
            {isCopied
              ? lang === 'en'
                ? 'Instruction copied! What to do next:'
                : 'Instruksi berhasil disalin! Langkah berikutnya:'
              : isStale
                ? lang === 'en'
                  ? 'Your inputs changed — copy the latest instruction again'
                  : 'Isian atau pilihan berubah — salin ulang versi terbaru'
                : domain === 'automation'
                  ? lang === 'en'
                    ? 'How to plan with AI and run in n8n'
                    : 'Cara merancang di AI Perencana dan menjalankan di n8n'
                  : lang === 'en'
                    ? 'How to run this in an external AI app'
                    : 'Cara menjalankan instruksi ini di AI eksternal'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setManualToggle(!isVisible)}
          aria-expanded={isVisible}
          className="inline-flex items-center gap-1 rounded-xl border border-purple-200/80 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:bg-purple-50 cursor-pointer dark:border-purple-800/60 dark:bg-[#1E1838] dark:text-purple-200"
        >
          <span>
            {isVisible
              ? lang === 'en'
                ? 'Hide Next Steps'
                : 'Sembunyikan Langkah'
              : lang === 'en'
                ? 'View Next Steps'
                : 'Lihat Langkah Berikutnya'}
          </span>
          {isVisible ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Stale-copy calm prompt to refresh clipboard */}
      {isStale && onRecopy && (
        <div
          data-testid="post-copy-stale-banner"
          className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-amber-300/80 bg-white/85 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-600/40 dark:bg-[#1E1833] dark:text-amber-100"
        >
          <p className="leading-relaxed">
            {lang === 'en'
              ? 'Your clipboard still holds the previous version. Copy again before pasting into AI.'
              : 'Clipboard masih menyimpan versi sebelumnya. Salin lagi agar yang kamu tempel ke AI sudah terbaru.'}
          </p>
          <button
            type="button"
            data-testid="post-copy-stale-recopy-btn"
            onClick={onRecopy}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[var(--v2-action)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Copy Latest Version'
                : 'Salin Ulang Versi Terbaru'}
            </span>
          </button>
        </div>
      )}

      {isVisible && (
        <div className="mt-3.5 space-y-3.5">
          {outputContract && (
            <dl
              data-testid="post-copy-contract-summary"
              className="grid grid-cols-1 gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-3.5 text-xs sm:grid-cols-3"
            >
              <div>
                <dt className="font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Paste into AI app' : 'Tempel di aplikasi AI'}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-[var(--v2-text-secondary)]">
                  {outputContract.targetAiApp}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Expected output' : 'Hasil yang akan keluar'}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-[var(--v2-text-secondary)]">
                  {outputContract.expectedOutput}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Next action & review'
                    : 'Tindakan lanjut & review'}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-[var(--v2-text-secondary)]">
                  {(() => {
                    const cleaned = outputContract.followUpStageNote
                      .replace(/^(Ya|Yes)\s*[—–-]\s*/i, '')
                      .trim();
                    return cleaned
                      ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
                      : outputContract.followUpStageNote;
                  })()}
                </dd>
              </div>
            </dl>
          )}

          <ol className="space-y-2 text-sm leading-relaxed text-[var(--v2-text)]">
            {steps.map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--v2-action)] font-mono text-[11px] font-bold text-white">
                  {idx + 1}
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>

          {/* Collaboration Protocol Expectation Note */}
          <p
            data-testid="post-copy-clarification-note"
            className="flex items-start gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--v2-text-secondary)]"
          >
            <MessageCircleQuestion
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <span>
              {lang === 'en'
                ? 'Tip: Because this instruction uses PolaAI’s collaboration guidelines, the AI may ask 1–3 short clarifying questions first before giving the final output. Answer briefly in the same chat.'
                : 'Catatan: AI mungkin mengajukan pertanyaan klarifikasi singkat terlebih dahulu sebelum memberikan hasil akhir agar jawabannya lebih tepat. Cukup jawab langsung di chat yang sama.'}
            </span>
          </p>

          {domain === 'automation' && (
            <div
              data-testid="n8n-credential-safety-banner"
              className="flex flex-col gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/85 p-3 text-xs text-amber-950 dark:border-amber-600/40 dark:bg-amber-950/35 dark:text-amber-100"
            >
              <div className="flex items-start gap-2">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <p className="leading-relaxed font-semibold">
                  {lang === 'en'
                    ? 'Security reminder: Never paste real API keys, webhook secrets, OAuth tokens, or passwords into AI chat. Configure credentials directly inside n8n.'
                    : 'Pengingat keamanan: Jangan pernah menempel API key asli, token, rahasia webhook, atau password ke chat AI. Simpan seluruh kredensial langsung di dalam n8n.'}
                </p>
              </div>
              {onOpenPustaka && (
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    data-testid="open-n8n-tutorial-btn"
                    onClick={() =>
                      onOpenPustaka('tutorial', 'otomasi-workflow-n8n-mcp')
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F6F4FF] cursor-pointer dark:border-purple-700/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-400"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Read n8n & MCP Workflow Guide in Pustaka Praktis'
                        : 'Buka Tutorial Otomasi Workflow n8n & MCP di Pustaka Praktis'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* External AI links: strictly user-clicked (never auto-opened), with clear Stage 1 vs Stage 2 separation */}
          <div className="space-y-3 border-t border-purple-200/60 pt-3 dark:border-purple-800/40">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                <Bot className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
                <span>
                  {isPlanningFirst
                    ? lang === 'en'
                      ? 'Step 1 — Open an AI app for planning (opens in new tab — paste manually):'
                      : 'Tahap 1 — Buka AI untuk merencanakan (terbuka di tab baru — tempel manual):'
                    : domain === 'automation'
                      ? lang === 'en'
                        ? 'Open AI Planner or n8n Platform (opens in new tab):'
                        : 'Buka AI Perencana atau Platform n8n (terbuka di tab baru):'
                      : lang === 'en'
                        ? 'Open External AI (opens in new tab — paste manually):'
                        : 'Buka AI Eksternal (terbuka di tab baru — tempel instruksi secara manual):'}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {(isPlanningFirst ? plannerLinks : links).map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`external-tool-link-${tool.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/90 bg-white px-3 py-2 text-xs font-bold text-[#523596] shadow-2xs transition-colors hover:border-[#7C3AED] hover:bg-[#F6F4FF] dark:border-purple-700/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-400"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
                    <span>{tool.label}</span>
                    <span className="rounded-md bg-[#F6F4FF] px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-[#130E24] dark:text-slate-300">
                      {lang === 'en' ? tool.roleEn : tool.roleId}
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {isPlanningFirst && executorLinks.length > 0 && (
              <div data-testid="post-copy-stage2-executors">
                <p className="mb-1.5 text-[11.5px] font-semibold text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Step 2 — Use only AFTER you review & approve the plan above:'
                    : 'Tahap 2 — Gunakan baru SETELAH rencana dari Tahap 1 kamu periksa & setujui:'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {executorLinks.map((tool) => (
                    <a
                      key={tool.id}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`external-tool-link-${tool.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-brand)]/45 hover:text-[var(--v2-text)]"
                    >
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{tool.label}</span>
                      <span className="rounded-md bg-[var(--v2-bg)] px-1.5 py-0.5 text-[10.5px] font-medium">
                        {lang === 'en' ? tool.roleEn : tool.roleId}
                      </span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  ))}
                </div>
                {pathwayId === 'claude-code-remotion' && (
                  <p
                    data-testid="post-copy-remotion-role-note"
                    className="mt-2 text-[11.5px] leading-relaxed text-[var(--v2-text-secondary)]"
                  >
                    {lang === 'en'
                      ? 'Role split: Claude Code is the coding agent that writes and renders your project locally; Remotion is the video production framework it builds with (opening Remotion alone does not run the full instruction).'
                      : 'Pembagian peran: Claude Code adalah coding agent yang menulis dan menjalankan proyek di komputermu, sedangkan Remotion adalah framework produksi videonya (membuka situs Remotion saja tidak menjalankan seluruh instruksi).'}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Post-Copy Action Continuity Bar (Salin Lagi · Periksa Hasil · Kembali ke Isian) */}
          {(isCopied || isStale) && (onRecopy || onGoToReview || onBackToForm) && (
            <div
              data-testid="post-copy-actions"
              className="flex flex-wrap items-center gap-2 border-t border-purple-200/60 pt-3 dark:border-purple-800/40"
            >
              {onRecopy && (
                <button
                  type="button"
                  data-testid="post-copy-recopy-btn"
                  onClick={onRecopy}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-brand)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Copy Again' : 'Salin Lagi'}</span>
                </button>
              )}

              {onGoToReview && (
                <button
                  type="button"
                  data-testid="post-copy-review-btn"
                  onClick={onGoToReview}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--v2-soft-accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-brand)] hover:text-white cursor-pointer"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? 'Review Output' : 'Periksa Hasil'}
                  </span>
                </button>
              )}

              {onBackToForm && (
                <button
                  type="button"
                  data-testid="post-copy-back-to-form-btn"
                  onClick={onBackToForm}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? 'Back to Inputs' : 'Kembali ke Isian'}
                  </span>
                </button>
              )}
            </div>
          )}

          <p className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'PolaAI only prepares and copies your instruction. Execution happens inside the external AI or workflow tool you choose.'
                : 'PolaAI hanya membantu menyiapkan dan menyalin instruksi. Proses eksekusi dijalankan di aplikasi AI atau platform workflow yang kamu pilih.'}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
