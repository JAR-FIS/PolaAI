import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  ChevronDown,
  ChevronUp,
  Command,
  Info,
  Search,
  Sparkles,
  TerminalSquare,
  X,
} from 'lucide-react';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { getGuideById } from '../data/playbooks';
import type { CategoryId, UtilityId } from '../types/playbook';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { HomeInspectorContent } from './HomeMasterMenu';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

type ShortcutGroupFilter = 'all' | 'camera-angle' | 'visual-style' | 'restoration';

interface CheatPointViewProps {
  breadcrumbSegments: BreadcrumbSegment[];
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
}

export function CheatPointView({
  breadcrumbSegments,
  onOpenPrompt,
  onOpenGuide,
  onOpenUtility,
}: CheatPointViewProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<ShortcutGroupFilter>('all');
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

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
        item.exampleInput,
        item.exampleInputEn,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, group]);

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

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
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/90 px-3 py-0.5 text-[11px] font-bold text-[#7C3AED] dark:border-purple-700/50 dark:bg-[#141026]/80 dark:text-purple-300">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {ui.cheatPoint.badge}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {ui.cheatPoint.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.cheatPoint.subtitle}
              </p>
            </div>
          </div>

          {/* Transparent Non-Native Command Disclaimer */}
          <div
            data-testid="cheat-point-disclaimer"
            className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200/90 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-100"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-bold">{ui.cheatPoint.disclaimerTitle}</p>
              <p className="mt-0.5 leading-relaxed opacity-90">
                {ui.cheatPoint.disclaimerBody}
              </p>
            </div>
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
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.cheatPoint.searchPlaceholder}
                aria-label={ui.cheatPoint.searchPlaceholder}
                className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 pl-9 pr-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={ui.topBar.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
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
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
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

            return (
              <article
                key={item.code}
                data-testid={`cheat-card-${item.code.replace('/', '')}`}
                className="flex flex-col justify-between rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:border-purple-300 dark:border-purple-900/45 dark:bg-[#161229] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#523596] px-2.5 py-1 font-mono text-xs font-extrabold tracking-wide text-white shadow-2xs dark:bg-[#7C3AED]">
                      {item.code}
                    </span>
                    <span className="rounded-full bg-[#F6F4FF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#523596] dark:bg-[#1E1933] dark:text-purple-200">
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

                  <h2 className="mt-3 text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {lang === 'en' ? item.titleEn : item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'en' ? item.summaryEn : item.summary}
                  </p>

                  <dl className="mt-3.5 space-y-2 rounded-xl border border-purple-100/80 bg-[#FAF9FF] p-3 text-[11px] dark:border-purple-900/40 dark:bg-[#1E1933]/80">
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

                  <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-200/70 bg-amber-50/70 px-3 py-2 text-[11px] text-amber-900 dark:border-amber-500/25 dark:bg-amber-950/25 dark:text-amber-200">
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
                    <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-purple-200/80 bg-[#F6F4FF] p-3 font-mono text-[11px] leading-relaxed text-slate-800 dark:border-purple-800/50 dark:bg-[#110D20] dark:text-slate-200">
                      {targetPrompt.template}
                    </pre>
                  )}
                </div>

                {/* Card Action Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-purple-100/80 pt-3.5 dark:border-purple-900/40">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCode(isExpanded ? null : item.code)
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-2 text-[11px] font-bold text-[#523596] transition-colors hover:border-purple-300 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-purple-200"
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    <span>{ui.cheatPoint.usePromptBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
