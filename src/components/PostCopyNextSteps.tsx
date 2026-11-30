import { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Info,
  Sparkles,
} from 'lucide-react';
import type { AppLanguage, CategoryId, WorkflowMode } from '../types/playbook';

export type ExternalAiDomain =
  | 'coding'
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
  workflowMode: WorkflowMode
): ExternalAiToolLink[] {
  const planners: ExternalAiToolLink[] = [
    {
      id: 'chatgpt',
      label: 'ChatGPT',
      roleId: workflowMode === 'multi-role' ? 'AI Perencana' : 'AI Eksternal',
      roleEn: workflowMode === 'multi-role' ? 'AI Planner' : 'External AI',
      url: 'https://chatgpt.com/',
    },
    {
      id: 'gemini',
      label: 'Gemini',
      roleId: workflowMode === 'multi-role' ? 'AI Perencana' : 'AI Eksternal',
      roleEn: workflowMode === 'multi-role' ? 'AI Planner' : 'External AI',
      url: 'https://gemini.google.com/',
    },
    {
      id: 'claude',
      label: 'Claude',
      roleId: workflowMode === 'multi-role' ? 'AI Perencana' : 'AI Eksternal',
      roleEn: workflowMode === 'multi-role' ? 'AI Planner' : 'External AI',
      url: 'https://claude.ai/',
    },
  ];

  if (domain === 'coding') {
    return [
      ...planners,
      {
        id: 'claude-code',
        label: 'Claude Code',
        roleId: 'AI Pelaksana Coding',
        roleEn: 'Coding Executor',
        url: 'https://docs.anthropic.com/en/docs/claude-code/overview',
      },
      {
        id: 'openai-codex',
        label: 'OpenAI Codex',
        roleId: 'AI Pelaksana Coding',
        roleEn: 'Coding Executor',
        url: 'https://openai.com/codex/',
      },
    ];
  }

  if (domain === 'video') {
    return [
      ...planners,
      {
        id: 'remotion',
        label: 'Remotion (Motion Code)',
        roleId: 'AI Pelaksana Motion',
        roleEn: 'Motion Executor',
        url: 'https://www.remotion.dev/',
      },
      {
        id: 'google-flow',
        label: 'Google Flow / Veo',
        roleId: 'AI Video Eksternal',
        roleEn: 'External AI Video',
        url: 'https://labs.google/fx/tools/flow',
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
      },
    ];
  }

  return planners;
}

export function getExecutorExampleText(
  domain: ExternalAiDomain,
  lang: AppLanguage
): string {
  if (lang === 'en') {
    switch (domain) {
      case 'coding':
        return 'Coding tools such as OpenAI Codex, Claude Code, or Antigravity (not plain chat alone).';
      case 'video':
        return 'Compatible AI video/motion tools (e.g., Claude + Remotion for code-based motion graphics, or an external AI video generator such as Google Flow).';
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
    case 'coding':
      return 'Tool coding seperti OpenAI Codex, Claude Code, atau Antigravity (bukan sekadar chat biasa).';
    case 'video':
      return 'Tool video/motion AI yang sesuai (mis. Claude + Remotion untuk motion graphics berbasis kode, atau AI video generator seperti Google Flow).';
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

interface PostCopyNextStepsProps {
  lang: AppLanguage;
  workflowMode?: WorkflowMode;
  domain?: ExternalAiDomain;
  copied?: boolean;
  visible?: boolean;
  needsPhotoUpload?: boolean;
  compact?: boolean;
}

export function PostCopyNextSteps({
  lang,
  workflowMode = 'single-agent',
  domain = 'general',
  copied: copiedProp,
  visible,
  needsPhotoUpload = false,
  compact = false,
}: PostCopyNextStepsProps) {
  const copied = Boolean(copiedProp ?? visible);
  const [manualOpen, setManualOpen] = useState(false);
  const isVisible = copied || manualOpen;
  const links = getExternalAiLinksForDomain(domain, workflowMode);
  const executorExamples = getExecutorExampleText(domain, lang);

  const steps =
    workflowMode === 'multi-role'
      ? lang === 'en'
        ? [
            'Open an AI Planner app (ChatGPT, Gemini, or Claude) and paste the copied instruction.',
            'Review the generated plan, structure, or storyboard. Approve or ask for revisions first.',
            `Hand off the approved execution instruction to a suitable AI Executor: ${executorExamples}`,
            'Inspect the output carefully before saving or publishing.',
          ]
        : [
            'Buka aplikasi AI Perencana (ChatGPT, Gemini, atau Claude), lalu tempel instruksi yang baru disalin.',
            'Baca rencana, struktur, atau storyboard yang dibuat AI. Setujui atau minta revisi sebelum lanjut.',
            `Salin instruksi eksekusi yang sudah disetujui ke AI Pelaksana yang sesuai: ${executorExamples}`,
            'Periksa hasil akhir (teks, angka, atau visual) sebelum dipakai.',
          ]
      : lang === 'en'
        ? [
            'Open your preferred external AI app below (PolaAI never sends your text automatically).',
            needsPhotoUpload
              ? 'Upload your original photo first, then paste the copied instruction.'
              : 'Paste the copied instruction directly into the chat input and send.',
            'Review the result and ask for adjustments if any detail is off.',
          ]
        : [
            'Buka aplikasi AI eksternal pilihanmu di bawah ini (PolaAI tidak mengirim teks secara otomatis).',
            needsPhotoUpload
              ? 'Unggah foto aslimu terlebih dahulu, lalu tempel instruksi yang sudah disalin.'
              : 'Tempel instruksi yang baru disalin ke kolom chat AI lalu jalankan.',
            'Periksa hasil yang muncul dan minta perbaikan bila masih ada bagian yang kurang pas.',
          ];

  return (
    <div
      data-testid="post-copy-next-steps"
      className={`rounded-2xl border transition-all ${
        copied
          ? 'border-emerald-300/90 bg-emerald-50/75 dark:border-emerald-700/55 dark:bg-emerald-950/30'
          : 'border-purple-200/80 bg-[#FAF8FF] dark:border-purple-800/45 dark:bg-[#17122B]'
      } ${compact ? 'p-3.5' : 'p-4 sm:p-5'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          {copied ? (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
          ) : (
            <Sparkles
              className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
              aria-hidden="true"
            />
          )}
          <span
            className={`text-sm font-extrabold ${
              copied
                ? 'text-emerald-900 dark:text-emerald-200'
                : 'text-[#523596] dark:text-purple-200'
            }`}
          >
            {copied
              ? lang === 'en'
                ? 'Instruction copied! What to do next:'
                : 'Instruksi berhasil disalin! Langkah berikutnya:'
              : lang === 'en'
                ? 'How to run this in an external AI app'
                : 'Cara menjalankan instruksi ini di AI eksternal'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setManualOpen((prev) => !prev)}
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

      {isVisible && (
        <div className="mt-3.5 space-y-3.5">
          <ol className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {steps.map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] font-mono text-[11px] font-bold text-white dark:bg-[#8B5CF6]">
                  {idx + 1}
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>

          <div className="border-t border-purple-200/60 pt-3 dark:border-purple-800/40">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
              <Bot className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Open External AI (opens in new tab — paste manually):'
                  : 'Buka AI Eksternal (terbuka di tab baru — tempel instruksi secara manual):'}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {links.map((tool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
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

          <p className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'PolaAI only prepares and copies your instruction. AI generation happens inside the external AI app you choose.'
                : 'PolaAI hanya membantu menyiapkan dan menyalin instruksi. Proses AI dijalankan di aplikasi eksternal yang kamu pilih.'}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
