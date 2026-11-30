import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  GitBranch,
  Hourglass,
  Layers,
  Search,
  Signal,
  TerminalSquare,
  X,
} from 'lucide-react';
import {
  countSubCategorySamples,
  getPillarById,
  getSubCategoryCautions,
} from '../data/playbooks';
import { findShortcutByPromptId } from '../data/cheatPointShortcuts';
import type { PlaybookCategory, UtilityId } from '../types/playbook';
import { CategoryIcon } from './CategoryIcon';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { HomeInspectorContent } from './HomeMasterMenu';
import { StaticWebToolChoices } from './StaticWebToolChoices';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  translateCaution,
  translateDifficulty,
  translateEstimatedTime,
  translateGuideSummary,
  translatePillar,
  translatePromptMeta,
  translateSubCategory,
  translateToolLabel,
} from '../i18n/catalogTranslationsEn';

interface SubCategoryDirectoryViewProps {
  subCategory: PlaybookCategory;
  breadcrumbSegments: BreadcrumbSegment[];
  onOpenGuide: (
    subCategoryId: PlaybookCategory['id'],
    guideId: string,
    sampleId?: string,
    promptId?: string
  ) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onGoHome: () => void;
}

type DirectoryMode = 'guides' | 'prompts';

export function SubCategoryDirectoryView({
  subCategory,
  breadcrumbSegments,
  onOpenGuide,
  onOpenUtility,
  onGoHome,
}: SubCategoryDirectoryViewProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const [mode, setMode] = useState<DirectoryMode>('guides');
  const [promptQuery, setPromptQuery] = useState('');
  const [selectedGuideFilter, setSelectedGuideFilter] = useState<string>('all');

  // Reset local filter when switching sub-categories
  useEffect(() => {
    setMode('guides');
    setPromptQuery('');
    setSelectedGuideFilter('all');
  }, [subCategory.id]);

  const localizedSub = translateSubCategory(subCategory, lang);
  const rawPillar = getPillarById(subCategory.pillarId);
  const pillarTitle = rawPillar
    ? translatePillar(rawPillar, lang).title
    : '';
  const totalSamples = countSubCategorySamples(subCategory);
  const isComingSoon =
    Boolean(subCategory.comingSoon) && subCategory.guides.length === 0;
  const subCautions = getSubCategoryCautions(subCategory.id);

  // Flatten ALL Master Prompts across every guide in this sub-category (F02)
  const allPrompts = useMemo(() => {
    return subCategory.guides.flatMap((guide) => {
      const gSummary = translateGuideSummary(guide, lang);
      return guide.prompts.map((prompt) => {
        const shortcut = findShortcutByPromptId(prompt.id);
        const locMeta = translatePromptMeta(prompt, lang);
        return {
          guide,
          guideTitle: gSummary.title,
          prompt,
          localizedTitle: locMeta.title,
          localizedIntent: locMeta.intent,
          shortcut,
        };
      });
    });
  }, [subCategory, lang]);

  const filteredPrompts = useMemo(() => {
    const q = promptQuery.trim().toLowerCase();
    return allPrompts.filter((entry) => {
      if (
        selectedGuideFilter !== 'all' &&
        entry.guide.id !== selectedGuideFilter
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        entry.prompt.title,
        entry.prompt.intent,
        entry.localizedTitle,
        entry.localizedIntent,
        entry.guideTitle,
        entry.shortcut?.code ?? '',
        ...(entry.prompt.keywords ?? []),
        ...(entry.shortcut?.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allPrompts, promptQuery, selectedGuideFilter]);

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Sub-Category Header Card */}
        <section
          aria-label={ui.subCategory.guideListLabel}
          className="rounded-2xl border border-purple-200/80 bg-gradient-to-br from-[#F4F0FF] via-[#F7F4FF] to-[#EFEAFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] sm:p-7 dark:border-purple-700/45 dark:bg-gradient-to-br dark:from-[#211A3B] dark:via-[#1D1735] dark:to-[#18132E] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.5)]"
        >
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-[#7C3AED] shadow-xs ring-1 ring-purple-200/80 dark:bg-[#141026]/85 dark:text-purple-300 dark:ring-purple-700/50">
              <CategoryIcon name={subCategory.iconName} className="h-6 w-6" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold text-[#7C3AED] dark:text-purple-300">
                  {pillarTitle} ·{' '}
                  {isComingSoon
                    ? ui.subCategory.upcomingLabel
                    : ui.subCategory.guideListLabel}
                </p>
                {isComingSoon && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300">
                    <Hourglass className="h-3 w-3" aria-hidden="true" />
                    {ui.nav.comingSoon}
                  </span>
                )}
              </div>
              <h1 className="mt-1 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {localizedSub.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {localizedSub.description}
              </p>

              {!isComingSoon && (
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/75 bg-white/90 px-3 py-1 text-[#523596] shadow-xs dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                    <BookOpen
                      className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                      aria-hidden="true"
                    />
                    <span>
                      {ui.subCategory.guidesAvailable(subCategory.guides.length)}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/75 bg-white/90 px-3 py-1 text-[#523596] shadow-xs dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                    <TerminalSquare
                      className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                      aria-hidden="true"
                    />
                    <span>
                      {ui.subCategory.promptsAvailable(allPrompts.length)}
                    </span>
                  </span>
                  {totalSamples > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/75 bg-white/90 px-3 py-1 text-[#523596] shadow-xs dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                      <Layers
                        className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                        aria-hidden="true"
                      />
                      <span>{ui.subCategory.samplesAvailable(totalSamples)}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CR-04: AI platform choices exclusively for static-web-mobile */}
        {subCategory.id === 'static-web-mobile' && (
          <StaticWebToolChoices lang={lang} />
        )}

        {/* Visible Content Discovery Switcher: Guides vs All Master Prompts (F02) */}
        {!isComingSoon && (
          <section
            aria-label="Mode penelusuran sub-kategori"
            className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-2 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.12)] dark:border-purple-900/40 dark:bg-[#161229]"
          >
            <div
              role="tablist"
              aria-label="Pilih tampilan panduan atau koleksi prompt"
              className="grid grid-cols-1 gap-1.5 rounded-xl bg-[#F6F4FF] p-1.5 sm:grid-cols-2 dark:bg-[#1E1933]"
            >
              <button
                type="button"
                role="tab"
                data-testid="subdir-tab-guides"
                aria-selected={mode === 'guides'}
                onClick={() => setMode('guides')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                  mode === 'guides'
                    ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                    : 'text-slate-600 hover:bg-white/75 hover:text-[#523596] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.subCategory.tabGuides(subCategory.guides.length)}</span>
              </button>

              <button
                type="button"
                role="tab"
                data-testid="subdir-tab-prompts"
                aria-selected={mode === 'prompts'}
                onClick={() => setMode('prompts')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                  mode === 'prompts'
                    ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                    : 'text-slate-600 hover:bg-white/75 hover:text-[#523596] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                <TerminalSquare
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{ui.subCategory.tabPrompts(allPrompts.length)}</span>
              </button>
            </div>
          </section>
        )}

        {/* Coming Soon Screen OR Guides Directory OR Prompt Collection */}
        {isComingSoon ? (
          <section
            aria-label={ui.nav.comingSoon}
            data-testid="coming-soon-panel"
            className="space-y-5"
          >
            <div className="rounded-2xl border border-purple-100/90 bg-[#F6F4FF]/70 p-6 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] sm:p-7 dark:border-purple-900/40 dark:bg-[#161229]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                  <Hourglass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {ui.subCategory.comingSoonHeading}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {ui.subCategory.comingSoonBody(localizedSub.title)}
                  </p>
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.subCategory.backHome}</span>
                  </button>
                </div>
              </div>
            </div>

            {subCautions.length > 0 && (
              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-5 sm:p-6 dark:border-amber-500/30 dark:bg-amber-950/25">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ui.subCategory.principlesHeading}</span>
                </div>
                <ul className="mt-3.5 space-y-3">
                  {subCautions.map((caution, i) => {
                    const locCaution = translateCaution(caution, lang);
                    return (
                      <li
                        key={i}
                        className="rounded-xl border border-amber-200/70 bg-white/90 p-3.5 dark:border-amber-500/20 dark:bg-[#161229]"
                      >
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          {locCaution.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {locCaution.detail}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </section>
        ) : mode === 'guides' ? (
          <section aria-label={ui.subCategory.chooseGuideHeading}>
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {ui.subCategory.chooseGuideHeading}
              </h2>
              <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                {ui.subCategory.guideCountShort(subCategory.guides.length)}
              </span>
            </div>

            <div
              data-testid="subcategory-guides-grid"
              className="grid grid-cols-1 gap-4"
            >
              {subCategory.guides.map((guide, index) => {
                const gSummary = translateGuideSummary(guide, lang);
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => onOpenGuide(subCategory.id, guide.id)}
                    className="group flex flex-col rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 text-left shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/50 hover:shadow-[0_16px_36px_-12px_rgba(82,53,150,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-6 dark:border-purple-900/45 dark:bg-[#161229] dark:hover:border-purple-500/60 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)]"
                  >
                    {/* Top metadata row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="rounded-lg bg-[#F6F4FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#523596] tabular-nums dark:bg-[#241C42] dark:text-purple-200">
                          {ui.subCategory.guideLabel(index)}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#7C3AED] dark:text-purple-300">
                          <Signal className="h-3.5 w-3.5" aria-hidden="true" />
                          {translateDifficulty(guide.difficulty, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {translateEstimatedTime(guide.estimatedTime, lang)}
                        </span>
                        {guide.pathways && guide.pathways.length > 1 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#7C3AED] dark:text-purple-300">
                              <GitBranch
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {ui.subCategory.pathwayOptions(
                                guide.pathways.length
                              )}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-purple-200/80 bg-[#F6F4FF] px-3 py-1 text-[11px] font-bold text-[#523596] tabular-nums dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200">
                          <TerminalSquare
                            className="h-3 w-3 text-[#7C3AED] dark:text-purple-300"
                            aria-hidden="true"
                          />
                          <span>{ui.guide.promptsCount(guide.prompts.length)}</span>
                        </span>
                        {guide.samples.length > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-purple-200/80 bg-[#F6F4FF] px-3 py-1 text-[11px] font-bold text-[#523596] tabular-nums dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200">
                            <Layers
                              className="h-3 w-3 text-[#7C3AED] dark:text-purple-300"
                              aria-hidden="true"
                            />
                            <span>{ui.guide.samplesCount(guide.samples.length)}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#523596] dark:text-white dark:group-hover:text-purple-200">
                      {gSummary.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {gSummary.description}
                    </p>

                    {/* Tool Stack Badges + CTA Footer */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-purple-100/80 pt-4 dark:border-purple-900/40">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {guide.toolStack.map((tool, toolIdx) => (
                          <span
                            key={`${tool}-${toolIdx}`}
                            className="rounded-lg border border-purple-100 bg-[#F6F4FF] px-2.5 py-1 text-[11px] font-semibold text-[#523596] dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200"
                          >
                            {translateToolLabel(tool, lang)}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] transition-transform group-hover:translate-x-0.5 whitespace-nowrap dark:text-purple-300">
                        <span>{ui.subCategory.openGuide}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          /* Koleksi Master Prompt Directory View (F02) */
          <section
            aria-label={ui.subCategory.promptCatalogHeading}
            data-testid="subcategory-prompt-catalog"
            className="space-y-4"
          >
            <div className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-4 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:p-5 dark:border-purple-900/40 dark:bg-[#161229]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={promptQuery}
                    onChange={(e) => setPromptQuery(e.target.value)}
                    placeholder={ui.subCategory.promptSearchPlaceholder}
                    aria-label={ui.subCategory.promptSearchPlaceholder}
                    className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 pl-9 pr-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-100"
                  />
                  {promptQuery && (
                    <button
                      type="button"
                      onClick={() => setPromptQuery('')}
                      aria-label={ui.topBar.clearSearch}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                  {filteredPrompts.length} / {allPrompts.length} prompt
                </span>
              </div>

              {subCategory.guides.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedGuideFilter('all')}
                    aria-pressed={selectedGuideFilter === 'all'}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                      selectedGuideFilter === 'all'
                        ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                        : 'border border-purple-100 bg-[#F6F4FF] text-slate-600 hover:border-purple-300 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-300'
                    }`}
                  >
                    {ui.subCategory.allGoals}
                  </button>
                  {subCategory.guides.map((guide) => {
                    const gTitle = translateGuideSummary(guide, lang).title;
                    const active = selectedGuideFilter === guide.id;
                    return (
                      <button
                        key={guide.id}
                        type="button"
                        onClick={() => setSelectedGuideFilter(guide.id)}
                        aria-pressed={active}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                          active
                            ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                            : 'border border-purple-100 bg-[#F6F4FF] text-slate-600 hover:border-purple-300 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-300'
                        }`}
                      >
                        {gTitle} ({guide.prompts.length})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {filteredPrompts.map(
                ({
                  guide,
                  guideTitle,
                  prompt,
                  localizedTitle,
                  localizedIntent,
                  shortcut,
                }) => (
                  <article
                    key={`${guide.id}-${prompt.id}`}
                    data-testid={`subdir-prompt-card-${prompt.id}`}
                    className="flex flex-col justify-between rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-4 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:border-[#7C3AED]/50 sm:p-5 dark:border-purple-900/45 dark:bg-[#161229]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                            prompt.kind === 'kickoff'
                              ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                              : 'bg-[#F6F4FF] text-[#523596] dark:bg-[#231B3E] dark:text-purple-200'
                          }`}
                        >
                          {prompt.kind === 'kickoff'
                            ? ui.subCategory.kickoffBadge
                            : ui.subCategory.supplementaryBadge}
                        </span>
                        {shortcut && (
                          <span className="rounded-md bg-[#523596] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-[#7C3AED]">
                            {shortcut.code}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {localizedTitle}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {localizedIntent}
                      </p>
                    </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-purple-100/80 pt-3 dark:border-purple-900/40">
                    <span className="min-w-0 truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {ui.subCategory.fromGuide}: {guideTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenGuide(
                          subCategory.id,
                          guide.id,
                          undefined,
                          prompt.id
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#6D28D9] whitespace-nowrap dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                    >
                      <span>{ui.subCategory.usePrompt}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}

              {filteredPrompts.length === 0 && (
                <div className="col-span-full rounded-2xl border border-purple-100 bg-[#F6F4FF]/70 p-8 text-center text-sm text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
                  {ui.subCategory.noPromptMatch(promptQuery)}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Mobile/Tablet Quick Picks (below lg) */}
        <div className="lg:hidden">
          <HomeInspectorContent
            onOpenGuide={(subId, guideId, sampleId) =>
              onOpenGuide(subId, guideId, sampleId)
            }
            onOpenUtility={onOpenUtility}
          />
        </div>
      </div>
    </main>
  );
}
