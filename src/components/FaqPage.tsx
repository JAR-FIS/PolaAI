import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  ChevronDown,
  CircleHelp,
  Cpu,
  Lightbulb,
  MessageSquareHeart,
  RotateCcw,
  Search,
  User,
  Workflow,
  X,
} from 'lucide-react';
import {
  COMPLEX_WORKFLOW_STEPS,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  filterFaqItems,
  type ComplexWorkflowStep,
  type FaqCategoryId,
  type FaqLinkTarget,
} from '../data/faqData';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';

interface FaqPageProps {
  breadcrumbSegments: BreadcrumbSegment[];
  onNavigateTarget: (target: FaqLinkTarget) => void;
}

function getActorBadgeStyles(actor: ComplexWorkflowStep['actor']) {
  switch (actor) {
    case 'user':
      return {
        pill: 'bg-purple-100 text-[#523596] dark:bg-purple-900/60 dark:text-purple-200',
        border: 'border-purple-200/80 dark:border-purple-800/60',
        stepBg: 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]',
      };
    case 'planner':
      return {
        pill: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200',
        border: 'border-indigo-200/80 dark:border-indigo-800/60',
        stepBg: 'bg-indigo-600 text-white dark:bg-indigo-500',
      };
    case 'executor':
      return {
        pill: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200',
        border: 'border-emerald-200/80 dark:border-emerald-800/60',
        stepBg: 'bg-emerald-600 text-white dark:bg-emerald-500',
      };
  }
}

export function FaqPage({
  breadcrumbSegments,
  onNavigateTarget,
}: FaqPageProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-01': true,
  });

  const filteredItems = useMemo(
    () => filterFaqItems(FAQ_ITEMS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<FaqCategoryId, number> = {
      all: FAQ_ITEMS.length,
      mengenal: 0,
      'prompt-ai': 0,
      'kompleks-agent': 0,
      'keamanan-bantuan': 0,
    };
    for (const item of FAQ_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExpandAll = () => {
    const next: Record<string, boolean> = {};
    for (const item of filteredItems) {
      next[item.id] = true;
    }
    setOpenIds(next);
  };

  const handleCollapseAll = () => {
    setOpenIds({});
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  const getActorLabel = (actor: ComplexWorkflowStep['actor']) => {
    if (actor === 'planner') return ui.faq.diagramActorPlanner;
    if (actor === 'executor') return ui.faq.diagramActorExecutor;
    return ui.faq.diagramActorUser;
  };

  const renderActorIcon = (actor: ComplexWorkflowStep['actor']) => {
    if (actor === 'planner') {
      return <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
    if (actor === 'executor') {
      return <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
    return <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  };

  const showStandaloneDiagram =
    filteredItems.length > 0 &&
    (filteredItems.some((item) => item.showComplexDiagram) ||
      (!searchQuery.trim() &&
        (activeCategory === 'all' || activeCategory === 'kompleks-agent')));

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6 sm:space-y-7">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Compact Hero */}
        <section
          aria-label={ui.faq.title}
          data-testid="faq-hero"
          className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-[#F7F4FF] via-[#FBF9FF] to-[#F1EBFF] p-5 shadow-[0_12px_34px_-12px_rgba(82,53,150,0.16)] sm:p-7 dark:border-purple-800/45 dark:bg-gradient-to-br dark:from-[#1B1433] dark:via-[#16112A] dark:to-[#1E173B]"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#7C3AED] shadow-2xs ring-1 ring-purple-200/80 dark:bg-[#141026] dark:text-purple-300 dark:ring-purple-800/60">
            <CircleHelp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{ui.faq.badge}</span>
          </div>
          <h1 className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {ui.faq.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {ui.faq.subtitle}
          </p>

          {/* Search Bar */}
          <div className="mt-5">
            <label htmlFor="faq-search-input" className="sr-only">
              {ui.faq.searchPlaceholder}
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400 dark:text-purple-300/70"
                aria-hidden="true"
              />
              <input
                id="faq-search-input"
                data-testid="faq-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.faq.searchPlaceholder}
                className="w-full rounded-xl border border-purple-200/90 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-800 placeholder:text-slate-400 shadow-xs transition-all focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 focus:outline-none dark:border-purple-800/60 dark:bg-[#120E22] dark:text-slate-100 dark:placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={ui.faq.clearSearch}
                  className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-purple-100 hover:text-[#523596] dark:hover:bg-purple-900/50 dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* 4 Topic Filters + All */}
          <div
            role="group"
            aria-label={ui.faq.title}
            className="mt-4 flex flex-wrap gap-2"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-testid={`faq-cat-${cat.id}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] cursor-pointer ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                      : 'border border-purple-200/80 bg-white/90 text-slate-700 hover:border-[#7C3AED]/60 hover:text-[#523596] dark:border-purple-800/60 dark:bg-[#141026] dark:text-slate-200 dark:hover:border-purple-500 dark:hover:text-white'
                  }`}
                >
                  <span>{cat.label[lang]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-purple-100/80 text-[#523596] dark:bg-purple-900/60 dark:text-purple-200'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Count & Accordion Quick Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p
            data-testid="faq-results-count"
            className="text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300"
          >
            {ui.faq.resultsCount(filteredItems.length, FAQ_ITEMS.length)}
          </p>
          {filteredItems.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExpandAll}
                className="rounded-lg border border-purple-200/80 bg-[#F7F4FF] px-2.5 py-1 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/70 cursor-pointer dark:border-purple-800/60 dark:bg-[#161229] dark:text-purple-200 dark:hover:bg-[#211A3D]"
              >
                {ui.faq.expandAll}
              </button>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="rounded-lg border border-purple-200/80 bg-white px-2.5 py-1 text-xs font-bold text-slate-600 transition-colors hover:border-purple-300 hover:text-slate-900 cursor-pointer dark:border-purple-800/60 dark:bg-[#120E22] dark:text-slate-300 dark:hover:text-white"
              >
                {ui.faq.collapseAll}
              </button>
            </div>
          )}
        </div>

        {/* Accessible Accordion List OR Friendly Empty State */}
        {filteredItems.length === 0 ? (
          <section
            data-testid="faq-empty-state"
            className="rounded-2xl border border-purple-200/80 bg-[#F8F6FF] p-6 text-center shadow-[0_10px_28px_-12px_rgba(82,53,150,0.12)] sm:p-8 dark:border-purple-800/50 dark:bg-[#161229]"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#7C3AED] shadow-xs dark:bg-[#231C40] dark:text-purple-300">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">
              {ui.faq.emptyTitle(searchQuery.trim())}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {ui.faq.emptyDesc}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-4 py-2 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] cursor-pointer dark:border-purple-700/60 dark:bg-[#120E22] dark:text-purple-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.faq.resetSearchBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTarget('feedback')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6D28D9] cursor-pointer dark:bg-[#8B5CF6]"
              >
                <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.faq.ctaButton}</span>
              </button>
            </div>
          </section>
        ) : (
          <section
            aria-label={ui.faq.title}
            data-testid="faq-accordion"
            className="space-y-3"
          >
            {filteredItems.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              const catMeta = FAQ_CATEGORIES.find((c) => c.id === item.category);
              const content = item.answer[lang];
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-trigger`;

              return (
                <article
                  key={item.id}
                  data-testid={`faq-item-${item.number}`}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-[#7C3AED]/45 bg-[#FFFFFF] shadow-[0_12px_30px_-12px_rgba(82,53,150,0.18)] dark:border-purple-500/45 dark:bg-[#161229]'
                      : 'border-purple-100/90 bg-[#FFFFFF] shadow-[0_6px_20px_-12px_rgba(82,53,150,0.1)] hover:border-purple-300/80 dark:border-purple-900/50 dark:bg-[#131022] dark:hover:border-purple-700/70'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-start justify-between gap-3 rounded-2xl p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-5 cursor-pointer"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                            isOpen
                              ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                              : 'bg-[#F4F0FF] text-[#523596] dark:bg-[#231B40] dark:text-purple-200'
                          }`}
                        >
                          {item.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold text-[#7C3AED] dark:text-purple-300">
                            {catMeta?.label[lang]}
                          </span>
                          <span className="mt-0.5 block text-sm font-extrabold leading-snug text-slate-900 sm:text-[15px] dark:text-white">
                            {item.question[lang]}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 dark:text-purple-300 ${
                          isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-purple-100/80 px-4 pt-4 pb-5 sm:px-5 sm:pl-15 dark:border-purple-900/50"
                    >
                      <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {content.paragraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}

                        {content.bullets && content.bullets.length > 0 && (
                          <ul className="space-y-2 pt-1">
                            {content.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED] dark:bg-purple-400"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {content.tip && (
                          <div className="flex items-start gap-2.5 rounded-xl border border-purple-200/75 bg-[#F8F6FF] p-3.5 text-xs sm:text-[13px] text-[#4C1D95] dark:border-purple-800/55 dark:bg-[#1E173B] dark:text-purple-200">
                            <Lightbulb
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
                              aria-hidden="true"
                            />
                            <div>
                              <span className="font-extrabold">
                                {ui.faq.tipLabel}:{' '}
                              </span>
                              <span>{content.tip}</span>
                            </div>
                          </div>
                        )}

                        {item.relatedLinks && item.relatedLinks.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {item.relatedLinks.map((link) => (
                              <button
                                key={`${item.id}-${link.target}`}
                                type="button"
                                onClick={() => onNavigateTarget(link.target)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-[#F7F4FF] px-3 py-1.5 text-xs font-bold text-[#523596] transition-all hover:border-[#7C3AED] hover:bg-[#EFEAFF] cursor-pointer dark:border-purple-700/60 dark:bg-[#1E173B] dark:text-purple-200 dark:hover:border-purple-400"
                              >
                                <span>{link.label[lang]}</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}

        {/* Responsive Complex Workflow Diagram (6 Steps + Approval Loop-back) */}
        {showStandaloneDiagram && (
          <section
            aria-label={ui.faq.diagramTitle}
            data-testid="faq-complex-diagram"
            className="rounded-3xl border border-purple-200/85 bg-[#F8F6FF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.14)] sm:p-7 dark:border-purple-800/50 dark:bg-[#161229]"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#7C3AED] ring-1 ring-purple-200/80 dark:bg-[#221A3D] dark:text-purple-300 dark:ring-purple-700/60">
              <Workflow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{ui.faq.diagramBadge}</span>
            </div>
            <h2 className="mt-3 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl dark:text-white">
              {ui.faq.diagramTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {ui.faq.diagramSubtitle}
            </p>

            {/* 6-Step Responsive Flow Grid */}
            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {COMPLEX_WORKFLOW_STEPS.map((step) => {
                const styles = getActorBadgeStyles(step.actor);
                return (
                  <li
                    key={step.id}
                    className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs dark:bg-[#120E22] ${styles.border}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${styles.stepBg}`}
                        >
                          {step.stepNumber}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${styles.pill}`}
                        >
                          {renderActorIcon(step.actor)}
                          <span>{getActorLabel(step.actor)}</span>
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-extrabold leading-snug text-slate-900 dark:text-white">
                        {step.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {step.detail[lang]}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Explicit Approval Loop-Back Callout */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200/90 bg-amber-50/90 p-3.5 text-xs leading-relaxed text-amber-900 sm:text-[13px] dark:border-amber-500/35 dark:bg-amber-950/30 dark:text-amber-200">
              <RotateCcw
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"
                aria-hidden="true"
              />
              <span className="font-semibold">{ui.faq.diagramLoopLabel}</span>
            </div>
          </section>
        )}

        {/* Bottom CTA Card to Kritik & Saran */}
        <section
          aria-label={ui.faq.ctaTitle}
          data-testid="faq-feedback-cta"
          className="flex flex-col justify-between gap-4 rounded-3xl border border-purple-200/85 bg-gradient-to-r from-[#523596] to-[#6D28D9] p-6 text-white shadow-[0_14px_34px_-12px_rgba(82,53,150,0.4)] sm:flex-row sm:items-center sm:p-7 dark:border-purple-700/50 dark:from-[#2B1B59] dark:to-[#4C1D95]"
        >
          <div className="max-w-xl">
            <h2 className="text-lg font-extrabold tracking-tight text-white">
              {ui.faq.ctaTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-purple-100">
              {ui.faq.ctaDesc}
            </p>
          </div>
          <button
            type="button"
            data-testid="faq-open-feedback-btn"
            onClick={() => onNavigateTarget('feedback')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#523596] shadow-sm transition-all hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <MessageSquareHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{ui.faq.ctaButton}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </section>
      </div>
    </main>
  );
}
