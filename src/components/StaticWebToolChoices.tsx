import {
  BookOpen,
  ClipboardCopy,
  ExternalLink,
  Info,
  Sparkles,
} from 'lucide-react';
import type { AppLanguage } from '../types/playbook';

interface StaticWebToolPlatform {
  id: string;
  name: string;
  url: string;
  guideUrl?: string;
  guideLabel?: { id: string; en: string };
  roleTag: { id: string; en: string };
  description: { id: string; en: string };
}

export const STATIC_WEB_AI_TOOLS: StaticWebToolPlatform[] = [
  {
    id: 'gemini-canvas',
    name: 'Gemini Canvas',
    url: 'https://gemini.google.com/',
    roleTag: {
      id: 'Prototipe & Halaman Interaktif',
      en: 'Prototypes & Interactive Pages',
    },
    description: {
      id: 'Cocok untuk menyusun draf kode, mengedit halaman interaktif, dan melihat pratinjau cepat langsung di ruang kerja Canvas.',
      en: 'Great for drafting and editing code, building interactive pages, and previewing prototypes directly inside Canvas.',
    },
  },
  {
    id: 'claude-artifacts',
    name: 'Claude Artifacts',
    url: 'https://claude.ai/',
    roleTag: {
      id: 'Komponen & Pratinjau UI',
      en: 'UI Components & Previews',
    },
    description: {
      id: 'Cocok untuk membuat dan meninjau halaman interaktif, komponen web, atau prototipe ringan yang didukung oleh fitur Artifacts di Claude.',
      en: 'Ideal for creating and previewing interactive pages, web components, or lightweight prototypes supported by Claude Artifacts.',
    },
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    url: 'https://aistudio.google.com/',
    roleTag: {
      id: 'Alur Build Aplikasi Web',
      en: 'App Build Workflow',
    },
    description: {
      id: 'Cocok untuk membangun dan mengembangkan halaman web statis maupun aplikasi ringan menggunakan alur Build yang tersedia.',
      en: 'Well suited for building and iterating on static websites or lightweight apps through the available Build workflow.',
    },
  },
  {
    id: 'chatgpt-sites',
    name: 'ChatGPT Sites',
    url: 'https://chatgpt.com/',
    guideUrl:
      'https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites',
    guideLabel: {
      id: 'Panduan Resmi',
      en: 'Official Guide',
    },
    roleTag: {
      id: 'Situs & Aplikasi Ringan',
      en: 'Lightweight Sites & Apps',
    },
    description: {
      id: 'Dapat digunakan untuk membuat dan mempublikasikan situs atau aplikasi ringan melalui fitur Sites jika fitur ini tersedia pada akun Anda.',
      en: 'Can be used to create and publish lightweight sites or apps via Sites where this feature is available on your account.',
    },
  },
  {
    id: 'chatgpt-general',
    name: 'ChatGPT',
    url: 'https://chatgpt.com/',
    roleTag: {
      id: 'Spesifikasi, Konten & Kode',
      en: 'Specs, Copy & Code Drafting',
    },
    description: {
      id: 'Cocok untuk menyusun spesifikasi halaman, teks konten, struktur HTML/CSS/JS, dan kode langkah demi langkah sebelum dijalankan atau di-deploy.',
      en: 'Helpful for drafting page specifications, copy, layout structure, and step-by-step code before previewing or deploying.',
    },
  },
];

interface StaticWebToolChoicesProps {
  lang: AppLanguage;
  compact?: boolean;
}

export function StaticWebToolChoices({
  lang,
  compact = false,
}: StaticWebToolChoicesProps) {
  const isEn = lang === 'en';

  return (
    <section
      data-testid="static-web-tool-choices"
      aria-label={
        isEn
          ? 'Where can you run this instruction?'
          : 'Di mana instruksi ini bisa dijalankan?'
      }
      className={`rounded-2xl border border-purple-200/85 bg-gradient-to-br from-[#F9F7FF] via-[#FFFFFF] to-[#F5F1FF] shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] dark:border-purple-800/50 dark:from-[#1A1432] dark:via-[#161229] dark:to-[#1E173B] ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#6D28D9] dark:border-purple-700/60 dark:bg-[#231B42] dark:text-purple-200">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isEn ? 'External AI Execution Tools' : 'Pilihan Tool AI Eksternal'}
            </span>
          </div>
          <h2 className="mt-2.5 text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
            {isEn
              ? 'Where can you run this instruction?'
              : 'Di mana instruksi ini bisa dijalankan?'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-300">
            {isEn
              ? 'PolaAI prepares your structured prompt locally. Choose one of the external AI tools below to run it and preview your static page or mobile catalog.'
              : 'PolaAI membantu menyiapkan instruksi secara lokal. Pilih salah satu aplikasi AI eksternal di bawah untuk menjalankan dan melihat hasil halaman statis atau katalog mobile Anda.'}
          </p>
        </div>
      </div>

      {/* Explicit Copy -> Open -> Paste Flow */}
      <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-purple-200/75 bg-white/85 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-purple-800/50 dark:bg-[#120E22] dark:text-slate-200">
        <ClipboardCopy
          className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
          aria-hidden="true"
        />
        <p>
          <span className="font-extrabold text-[#523596] dark:text-purple-200">
            {isEn ? 'How to run: ' : 'Cara menjalankan: '}
          </span>
          {isEn
            ? 'Copy the instruction from PolaAI → click "Open Tool" on your preferred platform → paste the instruction there. PolaAI never transfers prompts or files automatically.'
            : 'Salin instruksi dari PolaAI → klik "Buka Tool" pada platform pilihan Anda → tempel instruksinya di sana. PolaAI tidak pernah mengirim prompt atau file secara otomatis.'}
        </p>
      </div>

      {/* 5 Compact Platform Cards */}
      <div
        className={`mt-4 grid grid-cols-1 gap-3 ${
          compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {STATIC_WEB_AI_TOOLS.map((tool) => (
          <article
            key={tool.id}
            data-testid={`static-web-tool-card-${tool.id}`}
            className="flex flex-col justify-between gap-3 rounded-xl border border-purple-100/90 bg-white p-4 shadow-[0_6px_18px_-10px_rgba(82,53,150,0.12)] transition-colors hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#130F24] dark:hover:border-purple-700"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {tool.name}
                </h3>
                <span className="rounded-md border border-purple-100 bg-[#F6F4FF] px-2 py-0.5 text-[10.5px] font-bold text-[#5B21B6] dark:border-purple-800/60 dark:bg-[#231B42] dark:text-purple-200">
                  {tool.roleTag[lang]}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {tool.description[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-purple-100/70 dark:border-purple-900/40">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
              >
                <span>{isEn ? 'Open Tool' : 'Buka Tool'}</span>
                <ExternalLink className="h-3 w-3 opacity-90" aria-hidden="true" />
              </a>

              {tool.guideUrl && tool.guideLabel && (
                <a
                  href={tool.guideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-purple-200 bg-[#F8F6FF] px-2.5 py-1.5 text-[11px] font-bold text-[#5B21B6] transition-colors hover:bg-purple-100/70 dark:border-purple-800/60 dark:bg-[#1E1738] dark:text-purple-200 dark:hover:bg-[#29204A]"
                >
                  <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{tool.guideLabel[lang]}</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-80" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Honest Availability & Quota Disclaimer */}
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/75 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/25 dark:text-amber-200">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <p>
          {isEn
            ? 'Honest note: Deployment capabilities, feature availability (including Canvas, Artifacts, Build, or Sites), account access, and free quotas vary by platform, region, and user plan.'
            : 'Catatan jujur: Kemampuan publikasi/deploy, ketersediaan fitur (termasuk Canvas, Artifacts, Build, atau Sites), akses akun, dan kuota gratis dapat berbeda tergantung platform, wilayah, serta paket akun masing-masing pengguna.'}
        </p>
      </div>
    </section>
  );
}
