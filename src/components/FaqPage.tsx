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

function getActorStyles(actor: ComplexWorkflowStep['actor']) {
  switch (actor) {
    case 'user':
      return {
        pill: 'bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]',
        stepBg: 'bg-[var(--v2-action)] text-white',
      };
    case 'planner':
      return {
        pill: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200',
        stepBg: 'bg-indigo-600 text-white dark:bg-indigo-500',
      };
    case 'executor':
      return {
        pill: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200',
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
    <main
      data-testid="v2-faq-page"
      className="mx-auto w-full max-w-[860px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="space-y-7">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Clean v2 Header + Search + Category Filters */}
        <section
          aria-label={ui.faq.title}
          data-testid="faq-hero"
          className="space-y-5"
        >
          <div className="space-y-2.5">
            <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)]">
              <CircleHelp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.faq.badge}</span>
            </p>
            <h1 className="text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
              {ui.faq.title}
            </h1>
            <p className="max-w-[660px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
              {ui.faq.subtitle}
            </p>
          </div>

          {/* Search Bar & Topic Filter Card */}
          <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 sm:p-5 space-y-4">
            <div>
              <label htmlFor="faq-search-input" className="sr-only">
                {ui.faq.searchPlaceholder}
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
                <input
                  id="faq-search-input"
                  data-testid="faq-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.faq.searchPlaceholder}
                  className="w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] py-2.5 pr-10 pl-10 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 transition-colors focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:ring-2 focus:ring-[#6D42C7]/15 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={ui.faq.clearSearch}
                    className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-[var(--v2-text-secondary)] transition-colors hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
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
              className="flex flex-wrap gap-2"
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
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                      isSelected
                        ? 'bg-[var(--v2-action)] text-white'
                        : 'border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text)] hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-brand)]'
                    }`}
                  >
                    <span>{cat.label[lang]}</span>
                    <span
                      className={`text-[12px] tabular-nums ${
                        isSelected
                          ? 'text-white/85'
                          : 'text-[var(--v2-text-secondary)]'
                      }`}
                    >
                      ({categoryCounts[cat.id]})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Results Count & Accordion Quick Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            data-testid="faq-results-count"
            className="text-[13px] font-medium text-[var(--v2-text-secondary)] tabular-nums"
          >
            {ui.faq.resultsCount(filteredItems.length, FAQ_ITEMS.length)}
          </p>
          {filteredItems.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExpandAll}
                className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                {ui.faq.expandAll}
              </button>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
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
            className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 text-center sm:p-8"
          >
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-[16px] font-semibold text-[var(--v2-text)]">
              {ui.faq.emptyTitle(searchQuery.trim())}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {ui.faq.emptyDesc}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-2 text-[13px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.faq.resetSearchBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTarget('feedback')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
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
                  className={`rounded-2xl border bg-[var(--v2-surface)] transition-colors ${
                    isOpen
                      ? 'border-[var(--v2-action)]/45'
                      : 'border-[var(--v2-border)] hover:border-[var(--v2-action)]/30'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-start justify-between gap-3 rounded-2xl p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:p-5 cursor-pointer"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[12px] font-semibold tabular-nums ${
                            isOpen
                              ? 'bg-[var(--v2-action)] text-white'
                              : 'bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[12px] font-medium text-[var(--v2-brand)]">
                            {catMeta?.label[lang]}
                          </span>
                          <span className="mt-0.5 block text-[15px] font-semibold leading-snug text-[var(--v2-text)] sm:text-[16px]">
                            {item.question[lang]}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[var(--v2-text-secondary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--v2-brand)]' : ''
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
                      className="border-t border-[var(--v2-border)] px-4 pt-4 pb-5 sm:px-5 sm:pl-15"
                    >
                      <div className="max-w-3xl space-y-3 text-[14px] leading-[1.7] text-[var(--v2-text-secondary)] sm:text-[15px]">
                        {content.paragraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}

                        {content.bullets && content.bullets.length > 0 && (
                          <ul className="space-y-2 pt-1">
                            {content.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v2-brand)]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {content.tip && (
                          <div className="flex items-start gap-2.5 rounded-xl bg-[var(--v2-soft-accent)] p-3.5 text-[13px] leading-relaxed text-[var(--v2-text)]">
                            <Lightbulb
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                              aria-hidden="true"
                            />
                            <div>
                              <span className="font-semibold text-[var(--v2-brand)]">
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
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-action)]/45 hover:bg-[var(--v2-soft-accent)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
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
            className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-7"
          >
            <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)]">
              <Workflow className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.faq.diagramBadge}</span>
            </p>
            <h2 className="mt-2 text-[19px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[21px]">
              {ui.faq.diagramTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {ui.faq.diagramSubtitle}
            </p>

            {/* 6-Step Responsive Flow Grid */}
            <ol className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {COMPLEX_WORKFLOW_STEPS.map((step) => {
                const styles = getActorStyles(step.actor);
                return (
                  <li
                    key={step.id}
                    className="flex flex-col justify-between rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[12px] font-semibold tabular-nums ${styles.stepBg}`}
                        >
                          {step.stepNumber}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold ${styles.pill}`}
                        >
                          {renderActorIcon(step.actor)}
                          <span>{getActorLabel(step.actor)}</span>
                        </span>
                      </div>
                      <h3 className="mt-3 text-[14px] font-semibold leading-snug text-[var(--v2-text)]">
                        {step.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                        {step.detail[lang]}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Explicit Approval Loop-Back Callout */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/80 p-3.5 text-[13px] leading-relaxed text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/25 dark:text-amber-100">
              <RotateCcw
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"
                aria-hidden="true"
              />
              <span className="font-medium">{ui.faq.diagramLoopLabel}</span>
            </div>
          </section>
        )}

        {/* Calm Bottom CTA Card to Kritik & Saran */}
        <section
          aria-label={ui.faq.ctaTitle}
          data-testid="faq-feedback-cta"
          className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="max-w-xl">
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--v2-text)]">
              {ui.faq.ctaTitle}
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {ui.faq.ctaDesc}
            </p>
          </div>
          <button
            type="button"
            data-testid="faq-open-feedback-btn"
            onClick={() => onNavigateTarget('feedback')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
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
