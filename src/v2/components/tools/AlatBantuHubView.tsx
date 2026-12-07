import {
  ArrowRight,
  CaseSensitive,
  HelpCircle,
  Info,
  Package,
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
  onOpenDigitalProducts?: () => void;
  onOpenFaq?: () => void;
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
  onOpenDigitalProducts,
  onOpenFaq,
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

  const coreTool = ALAT_BANTU_HUB_ITEMS[0];
  const secondaryTools = ALAT_BANTU_HUB_ITEMS.slice(1);
  const CoreIcon = TOOL_ICON_MAP[coreTool.icon];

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
            ? 'Build your own structured AI instruction, browse ready-to-use shortcuts, convert text to speech locally, or format text in one click.'
            : 'Buat instruksi AI sendiri secara terstruktur, temukan pintasan siap pakai, ubah teks menjadi suara di browser, atau rapikan format tulisan.'}
        </p>
      </header>

      {/* Primary Core Tool (Visually Prioritized, Without Unsubstantiated Popularity Badges) */}
      <section
        aria-label={lang === 'en' ? 'Core PolaAI tool' : 'Alat inti PolaAI'}
        className="space-y-5"
      >
        <article
          data-testid={`alat-bantu-card-${coreTool.id}`}
          data-core-tool="true"
          className="flex flex-col justify-between gap-6 rounded-2xl border-2 border-[var(--v2-action)]/35 bg-[var(--v2-surface)] p-6 transition-colors hover:border-[var(--v2-action)]/60 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
              <CoreIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--v2-brand)]">
                {lang === 'en' ? 'Core PolaAI Tool' : 'Alat Inti PolaAI'}
              </p>
              <h2 className="mt-1 text-[21px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[23px]">
                {coreTool.title[lang]}
              </h2>
              <p className="mt-1.5 max-w-[58ch] text-[14px] leading-relaxed text-[var(--v2-text-secondary)] sm:text-[15px]">
                {coreTool.benefit[lang]}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              data-testid={`alat-bantu-cta-${coreTool.id}`}
              onClick={() => handleSelectTool(coreTool.id)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer sm:w-auto"
            >
              <span>{coreTool.ctaLabel[lang]}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Remaining 3 Practical Tools */}
        <div
          aria-label={
            lang === 'en' ? 'Supporting utility tools' : 'Alat bantu pendukung'
          }
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {secondaryTools.map((item) => {
            const Icon = TOOL_ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                data-testid={`alat-bantu-card-${item.id}`}
                className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 transition-colors hover:border-[var(--v2-action)]/45"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h2 className="mt-4 text-[18px] font-bold tracking-[-0.015em] text-[var(--v2-text)]">
                    {item.title[lang]}
                  </h2>

                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                    {item.benefit[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-1">
                  <button
                    type="button"
                    data-testid={`alat-bantu-cta-${item.id}`}
                    onClick={() => handleSelectTool(item.id)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-2 text-[14px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
                  >
                    <span>{item.ctaLabel[lang]}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Compact Supporting Links: Produk Digital & FAQ (Kritik & Saran + Donasi stay in Footer) */}
      {(onOpenDigitalProducts || onOpenFaq) && (
        <section
          data-testid="alat-bantu-supporting-links"
          aria-label={
            lang === 'en' ? 'Additional resources' : 'Tautan pendukung'
          }
          className="space-y-3 border-t border-[var(--v2-border)] pt-6"
        >
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[var(--v2-text-secondary)]">
            {lang === 'en' ? 'Supporting Resources' : 'Tautan Pendukung'}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {onOpenDigitalProducts && (
              <button
                type="button"
                data-testid="alat-bantu-link-digital-products"
                onClick={onOpenDigitalProducts}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-left transition-colors hover:border-[var(--v2-action)]/45 cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <Package className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                      {lang === 'en'
                        ? 'Explore 999++ Digital Products'
                        : 'Jelajahi 999++ Produk Digital'}
                    </span>
                    <span className="block text-[12.5px] text-[var(--v2-text-secondary)]">
                      {lang === 'en'
                        ? 'Additional templates and digital resource collections.'
                        : 'Kumpulan template dan produk digital tambahan.'}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
              </button>
            )}

            {onOpenFaq && (
              <button
                type="button"
                data-testid="alat-bantu-link-faq"
                onClick={onOpenFaq}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-left transition-colors hover:border-[var(--v2-action)]/45 cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                      {lang === 'en'
                        ? 'Frequently Asked Questions (FAQ)'
                        : 'Pertanyaan Umum (FAQ)'}
                    </span>
                    <span className="block text-[12.5px] text-[var(--v2-text-secondary)]">
                      {lang === 'en'
                        ? 'Quick answers about how PolaAI works and safe usage.'
                        : 'Jawaban singkat tentang cara kerja dan penggunaan PolaAI.'}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </section>
      )}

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
