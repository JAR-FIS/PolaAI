import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Command,
  FileText,
  Info,
  ListChecks,
  Search,
  Sparkles,
  TerminalSquare,
  X,
} from 'lucide-react';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { getGuideById } from '../data/playbooks';
import type { CategoryId, ToastTone, UtilityId } from '../types/playbook';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { HomeInspectorContent } from './HomeMasterMenu';
import { PostCopyNextSteps } from './PostCopyNextSteps';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { localizePromptTemplate } from '../i18n/catalogTranslationsEn';

const AiTextShortcutsPanel = lazy(() =>
  import('./AiTextShortcutsPanel').then((mod) => ({
    default: mod.AiTextShortcutsPanel,
  }))
);

type ShortcutGroupFilter = 'all' | 'camera-angle' | 'visual-style' | 'restoration';

interface CheatPointViewProps {
  breadcrumbSegments: BreadcrumbSegment[];
  activeTab: 'visual' | 'text';
  initialQuery?: string;
  onChangeTab: (tab: 'visual' | 'text') => void;
  onOpenPrompt: (
    subCategoryId: CategoryId,
    guideId: string,
    promptId: string
  ) => void;
  onOpenGuide: (
    subCategoryId: CategoryId,
    guideId: string,
    sampleId?: string
  ) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
}

export function CheatPointView({
  breadcrumbSegments,
  activeTab,
  initialQuery,
  onChangeTab,
  onOpenPrompt,
  onOpenGuide,
  onOpenUtility,
  onShowToast,
}: CheatPointViewProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const [query, setQuery] = useState('');
  const [textQuery, setTextQuery] = useState(initialQuery ?? '');
  const [group, setGroup] = useState<ShortcutGroupFilter>('all');
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [lastCopiedNextStepsCode, setLastCopiedNextStepsCode] = useState<string | null>(null);

  useEffect(() => {
    if (typeof initialQuery === 'string' && initialQuery.length > 0) {
      setTextQuery(initialQuery);
    }
  }, [initialQuery]);

  const filteredShortcuts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEAT_POINT_SHORTCUTS.filter((item) => {
      if (group !== 'all' && item.group !== group) return false;
      if (!q) return true;
      const haystack = [
        item.code,
        item.title,
        item.titleEn,
        item.summary,
        item.summaryEn,
        item.shortPrompt,
        item.shortPromptEn,
        item.exampleInput,
        item.exampleInputEn,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, group]);

  const handleCopyShortPrompt = async (code: string, text: string) => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        // Fallback: still reveal next steps guidance cleanly
      }
    }

    setCopiedCode(code);
    setLastCopiedNextStepsCode(code);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2200);
  };

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-5xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Unified Pintasan AI Top Switcher: Visual (14) vs Teks & Kerja (416) */}
        <section
          aria-label={lang === 'en' ? 'AI Shortcuts tabs' : 'Tab Pintasan AI'}
          className="rounded-2xl border border-purple-200/80 bg-[#FAF8FF] p-3 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:p-4 dark:border-purple-800/50 dark:bg-[#161229]"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-purple-300">
                {ui.nav.cheatPointTitle}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {lang === 'en'
                  ? 'Choose between 14 AI photo/visual shortcuts or 416 everyday text & work shortcuts.'
                  : 'Pilih antara 14 pintasan foto/visual AI atau 416 pintasan teks & kerja sehari-hari.'}
              </p>
            </div>
            <div
              role="tablist"
              aria-label={
                lang === 'en'
                  ? 'Choose AI shortcut collection'
                  : 'Pilih koleksi Pintasan AI'
              }
              className="grid grid-cols-2 gap-1.5 rounded-xl bg-white p-1 ring-1 ring-purple-200/80 dark:bg-[#110D20] dark:ring-purple-800/50"
            >
              <button
                type="button"
                role="tab"
                data-testid="shortcuts-tab-visual"
                aria-selected={activeTab === 'visual'}
                onClick={() => onChangeTab('visual')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer sm:text-sm ${
                  activeTab === 'visual'
                    ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]'
                    : 'text-slate-600 hover:bg-[#F6F4FF] hover:text-[#523596] dark:text-slate-300 dark:hover:bg-[#1E1933]'
                }`}
              >
                <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en' ? 'Visual (14)' : 'Pintasan Visual (14)'}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="shortcuts-tab-text"
                aria-selected={activeTab === 'text'}
                onClick={() => onChangeTab('text')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer sm:text-sm ${
                  activeTab === 'text'
                    ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]'
                    : 'text-slate-600 hover:bg-[#F6F4FF] hover:text-[#523596] dark:text-slate-300 dark:hover:bg-[#1E1933]'
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Text & Work (416)'
                    : 'Pintasan Teks & Kerja (416)'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {activeTab === 'text' ? (
          <Suspense
            fallback={
              <div className="space-y-4">
                <div className="h-36 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="h-44 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
                  <div className="h-44 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
                </div>
              </div>
            }
          >
            <AiTextShortcutsPanel
              lang={lang}
              query={textQuery}
              onChangeQuery={setTextQuery}
              onShowToast={onShowToast}
            />
          </Suspense>
        ) : (
          <>
        {/* Hero Card */}
        <section
          aria-label="Cheat Point GPT"
          className="rounded-2xl border border-purple-200/80 bg-gradient-to-br from-[#F4F0FF] via-[#F7F4FF] to-[#EFEAFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] sm:p-7 dark:border-purple-700/45 dark:bg-gradient-to-br dark:from-[#211A3B] dark:via-[#1D1735] dark:to-[#18132E] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.5)]"
        >
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-[#7C3AED] shadow-xs ring-1 ring-purple-200/80 dark:bg-[#141026]/85 dark:text-purple-300 dark:ring-purple-700/50">
              <Command className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/90 px-3 py-0.5 text-xs font-bold text-[#7C3AED] dark:border-purple-700/50 dark:bg-[#141026]/80 dark:text-purple-300">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {ui.cheatPoint.badge}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {ui.cheatPoint.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.cheatPoint.subtitle}
              </p>
            </div>
          </div>

          {/* Transparent Non-Native Command Disclaimer */}
          <div
            data-testid="cheat-point-disclaimer"
            className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200/90 bg-amber-50/90 px-4 py-3.5 text-sm text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-100"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-bold">{ui.cheatPoint.disclaimerTitle}</p>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed opacity-90">
                {ui.cheatPoint.disclaimerBody}
              </p>
            </div>
          </div>

          {/* 6-Step Novice Usage Guide */}
          <div className="mt-4 rounded-xl border border-purple-200/75 bg-white/90 p-4 dark:border-purple-800/50 dark:bg-[#141026]/85">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#523596] dark:text-purple-200">
              <ListChecks className="h-4 w-4 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
              <span>{ui.cheatPoint.quickGuideTitle}</span>
            </h2>
            <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ui.cheatPoint.quickGuideSteps.map((stepText, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg bg-[#FAF8FF] px-3 py-2 text-xs sm:text-[13px] text-slate-700 dark:bg-[#1C1633] dark:text-slate-200"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-[11px] font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{stepText}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Search + Group Filter Card */}
        <section
          aria-label="Filter Cheat Point GPT"
          className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-4 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:p-5 dark:border-purple-900/40 dark:bg-[#161229]"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.cheatPoint.searchPlaceholder}
                aria-label={ui.cheatPoint.searchPlaceholder}
                className="h-11 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 pl-10 pr-9 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={ui.topBar.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <span className="text-xs sm:text-sm font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              {ui.cheatPoint.countLabel(
                filteredShortcuts.length,
                CHEAT_POINT_SHORTCUTS.length
              )}
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter grup pintasan"
            className="mt-3 flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'all', label: ui.cheatPoint.groupAll },
                { id: 'camera-angle', label: ui.cheatPoint.groupCamera },
                { id: 'visual-style', label: ui.cheatPoint.groupStyle },
                { id: 'restoration', label: ui.cheatPoint.groupRestore },
              ] as const
            ).map((btn) => {
              const active = group === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGroup(btn.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]'
                      : 'border border-purple-100 bg-[#F6F4FF] text-slate-700 hover:border-purple-300 hover:text-[#523596] dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-300'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* 14 Shortcuts Grid */}
        <section
          aria-label="Daftar 14 Pintasan Cheat Point GPT"
          data-testid="cheat-point-grid"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {filteredShortcuts.map((item) => {
            const targetGuide = getGuideById(
              item.subcategoryId,
              item.guideId
            );
            const targetPrompt = targetGuide?.prompts.find(
              (p) => p.id === item.promptId
            );
            const isExpanded = expandedCode === item.code;
            const isCopied = copiedCode === item.code;
            const showNextSteps = lastCopiedNextStepsCode === item.code;
            const activeShortPrompt =
              lang === 'en' ? item.shortPromptEn : item.shortPrompt;

            return (
              <article
                key={item.code}
                data-testid={`cheat-card-${item.code.replace('/', '')}`}
                className="flex flex-col justify-between rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:border-purple-300 dark:border-purple-900/45 dark:bg-[#161229] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#523596] px-2.5 py-1 font-mono text-xs font-extrabold tracking-wide text-white shadow-2xs dark:bg-[#7C3AED]">
                      {item.code}
                    </span>
                    <span className="rounded-full bg-[#F6F4FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#523596] dark:bg-[#1E1933] dark:text-purple-200">
                      {item.group === 'camera-angle'
                        ? lang === 'en'
                          ? 'Camera Angle'
                          : 'Sudut Kamera'
                        : item.group === 'visual-style'
                          ? lang === 'en'
                            ? 'Visual Style'
                            : 'Gaya Visual'
                          : lang === 'en'
                            ? 'Restore & Upgrade'
                            : 'Restorasi & Upgrade'}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base sm:text-[17px] font-extrabold leading-snug text-slate-900 dark:text-white">
                    {lang === 'en' ? item.titleEn : item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'en' ? item.summaryEn : item.summary}
                  </p>

                  {/* Short Ready-to-Use Instruction Box */}
                  <div className="mt-3.5 rounded-xl border border-purple-200/80 bg-[#F7F4FF] p-3.5 dark:border-purple-800/55 dark:bg-[#1B1533]">
                    <p className="text-xs font-extrabold text-[#523596] dark:text-purple-200">
                      {ui.cheatPoint.shortPromptLabel}
                    </p>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                      {activeShortPrompt}
                    </p>
                    <p className="mt-2 border-t border-purple-200/60 pt-2 text-xs text-slate-600 dark:border-purple-800/50 dark:text-slate-300">
                      <span className="font-bold text-slate-800 dark:text-slate-100">
                        {ui.cheatPoint.howToUseLabel}:{' '}
                      </span>
                      {lang === 'en' ? item.howToUseEn : item.howToUse}
                    </p>
                  </div>

                  <dl className="mt-3 space-y-2 rounded-xl border border-purple-100/80 bg-[#FAF9FF] p-3 text-xs dark:border-purple-900/40 dark:bg-[#1E1933]/80">
                    <div className="flex items-start gap-2">
                      <Camera
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="inline font-bold text-slate-700 dark:text-slate-200">
                          {ui.cheatPoint.photoReqLabel}:{' '}
                        </dt>
                        <dd className="inline text-slate-600 dark:text-slate-300">
                          {lang === 'en'
                            ? item.photoRequirementsEn
                            : item.photoRequirements}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <TerminalSquare
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="inline font-bold text-slate-700 dark:text-slate-200">
                          {ui.cheatPoint.exampleInputLabel}:{' '}
                        </dt>
                        <dd className="inline text-slate-600 dark:text-slate-300">
                          {lang === 'en'
                            ? item.exampleInputEn
                            : item.exampleInput}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-200/70 bg-amber-50/70 px-3 py-2.5 text-xs text-amber-900 dark:border-amber-500/25 dark:bg-amber-950/25 dark:text-amber-200">
                    <AlertTriangle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <p className="leading-snug">
                      {lang === 'en' ? item.cautionEn : item.caution}
                    </p>
                  </div>

                  {/* Collapsible Full Prompt Preview */}
                  {isExpanded && targetPrompt && (
                    <pre className="mt-3 max-h-52 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-purple-200/80 bg-[#F6F4FF] p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-purple-800/50 dark:bg-[#110D20] dark:text-slate-200">
                      {localizePromptTemplate(targetPrompt, lang)}
                    </pre>
                  )}

                  {/* Inline Post-Copy Next Steps after copying short prompt */}
                  {showNextSteps && (
                    <div className="mt-3">
                      <PostCopyNextSteps
                        lang={lang}
                        visible
                        domain="image"
                        workflowMode="single-agent"
                        needsPhotoUpload={item.code !== '/HANDWRITER'}
                        compact
                      />
                    </div>
                  )}
                </div>

                {/* Card Action Footer: Primary = Copy Short Instruction, Secondary = Open Full Prompt */}
                <div className="mt-4 space-y-2.5 border-t border-purple-100/80 pt-3.5 dark:border-purple-900/40">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-testid={`copy-short-${item.code.replace('/', '')}`}
                      onClick={() =>
                        handleCopyShortPrompt(item.code, activeShortPrompt)
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#6D28D9] cursor-pointer dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>{ui.cheatPoint.shortPromptCopiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                          <span>{ui.cheatPoint.copyShortPromptBtn}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      data-testid={`use-cheat-${item.code.replace('/', '')}`}
                      onClick={() =>
                        onOpenPrompt(
                          item.subcategoryId,
                          item.guideId,
                          item.promptId
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-[#F6F4FF] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#523596] transition-colors hover:border-purple-400 hover:bg-[#EFEAFF] cursor-pointer dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:bg-[#282047]"
                    >
                      <span>{ui.cheatPoint.usePromptBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCode(isExpanded ? null : item.code)
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#523596] cursor-pointer dark:text-slate-400 dark:hover:text-purple-200"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ui.cheatPoint.hidePromptBtn}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ui.cheatPoint.previewPromptBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}

          {filteredShortcuts.length === 0 && (
            <div className="col-span-full rounded-2xl border border-purple-100 bg-[#F6F4FF]/70 p-8 text-center text-sm text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
              {ui.cheatPoint.noResults(query)}
            </div>
          )}
        </section>
          </>
        )}

        {/* Mobile/Tablet Quick Picks */}
        <div className="lg:hidden">
          <HomeInspectorContent
            onOpenGuide={onOpenGuide}
            onOpenUtility={onOpenUtility}
          />
        </div>
      </div>
    </main>
  );
}
