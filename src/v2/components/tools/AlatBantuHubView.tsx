import {
  ArrowRight,
  CaseSensitive,
  Info,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import type {
  AppLanguage,
  SmartPromptCategoryId,
  UtilityId,
} from '../../../types/playbook';
import {
  ALAT_BANTU_HUB_ITEMS,
  type AlatBantuToolId,
} from '../../alatBantuPhase4Helpers';

interface AlatBantuHubViewProps {
  lang: AppLanguage;
  onOpenSmartPrompt: (preset?: SmartPromptCategoryId) => void;
  onOpenCheatPoint: (tab?: 'visual' | 'text') => void;
  onOpenUtility: (utilityId: UtilityId) => void;
}

const TOOL_ICON_MAP = {
  Wand2,
  Sparkles,
  Volume2,
  CaseSensitive,
} as const;

export function AlatBantuHubView({
  lang,
  onOpenSmartPrompt,
  onOpenCheatPoint,
  onOpenUtility,
}: AlatBantuHubViewProps) {
  const handleSelectTool = (toolId: AlatBantuToolId) => {
    switch (toolId) {
      case 'smart-prompt':
        onOpenSmartPrompt();
        return;
      case 'cheat-point':
        onOpenCheatPoint('text');
        return;
      case 'tts':
        onOpenUtility('tts');
        return;
      case 'case-converter':
        onOpenUtility('case-converter');
        return;
    }
  };

  return (
    <div className="space-y-8" data-testid="v2-alat-bantu-hub">
      {/* Calm Page Header */}
      <header className="space-y-3">
        <p className="text-[13px] font-semibold tracking-wide text-[var(--v2-brand)]">
          {lang === 'en' ? 'PolaAI Tools' : 'Alat Bantu PolaAI'}
        </p>
        <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--v2-text)] sm:text-[36px]">
          {lang === 'en'
            ? 'Practical tools to prepare your AI work.'
            : 'Alat bantu praktis untuk menyiapkan pekerjaan AI.'}
        </h1>
        <p className="max-w-[66ch] text-[15px] leading-relaxed text-[var(--v2-text-secondary)] sm:text-[16px]">
          {lang === 'en'
            ? 'Choose the tool you need below—build structured AI instructions, find ready-to-use shortcuts, convert text to speech locally, or format text in one click.'
            : 'Pilih alat yang sesuai kebutuhanmu di bawah ini—susun instruksi AI yang rapi, cari pintasan siap pakai, ubah teks menjadi suara di browser, atau rapikan format tulisan.'}
        </p>
      </header>

      {/* 4 Clean Responsive Tool Cards */}
      <section
        aria-label={lang === 'en' ? 'Available tools' : 'Daftar alat bantu'}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {ALAT_BANTU_HUB_ITEMS.map((item) => {
          const Icon = TOOL_ICON_MAP[item.icon];
          return (
            <article
              key={item.id}
              data-testid={`alat-bantu-card-${item.id}`}
              className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 transition-colors hover:border-[var(--v2-action)]/45 sm:p-7"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h2 className="mt-4 text-[19px] font-bold tracking-[-0.015em] text-[var(--v2-text)]">
                  {item.title[lang]}
                </h2>

                <p className="mt-2 text-[14px] leading-relaxed text-[var(--v2-text-secondary)] sm:text-[15px]">
                  {item.benefit[lang]}
                </p>
              </div>

              <div className="mt-6 pt-1">
                <button
                  type="button"
                  data-testid={`alat-bantu-cta-${item.id}`}
                  onClick={() => handleSelectTool(item.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
                >
                  <span>{item.ctaLabel[lang]}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Honest Scope Note */}
      <aside className="flex items-start gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
          aria-hidden="true"
        />
        <p>
          {lang === 'en'
            ? 'All tools in PolaAI run locally in your browser with no login required. Instructions you build or copy here are meant to be pasted into your preferred external AI app (ChatGPT, Claude, Gemini, and similar tools).'
            : 'Semua alat bantu di PolaAI berjalan langsung di browser tanpa login. Instruksi yang kamu susun atau salin di sini digunakan dengan cara ditempelkan ke aplikasi AI pilihanmu (ChatGPT, Claude, Gemini, dan sejenisnya).'}
        </p>
      </aside>
    </div>
  );
}
