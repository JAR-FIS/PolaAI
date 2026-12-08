import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FileText,
  Sparkles,
  Wrench,
  Package,
} from 'lucide-react';
import type { AppLanguage, GlobalSearchResult } from '../../types/playbook';
import {
  PHASE5_SEARCH_SUGGESTIONS,
  type FormattedSearchItem,
  type GroupedSearchSection,
  type V2SearchGroupId,
} from '../phase5SearchHelpers';

interface V2GroupedSearchResultsProps {
  query: string;
  lang: AppLanguage;
  sections: GroupedSearchSection[];
  totalCount: number;
  activeIndex: number;
  onSelect: (result: GlobalSearchResult) => void;
  onApplySuggestion: (suggestion: string) => void;
  expandedGroups?: ReadonlySet<V2SearchGroupId>;
  onToggleExpandGroup?: (groupId: V2SearchGroupId) => void;
  testIdPrefix?: string;
}

function getGroupIcon(groupId: V2SearchGroupId) {
  switch (groupId) {
    case 'panduan':
      return Briefcase;
    case 'instruksi':
      return FileText;
    case 'belajar':
      return BookOpen;
    case 'referensi':
      return Package;
    case 'pintasan':
      return Sparkles;
    case 'alat-bantu':
      return Wrench;
  }
}

export function V2GroupedSearchResults({
  query,
  lang,
  sections,
  totalCount,
  activeIndex,
  onSelect,
  onApplySuggestion,
  expandedGroups,
  onToggleExpandGroup,
  testIdPrefix = 'v2-search',
}: V2GroupedSearchResultsProps) {
  if (sections.length === 0) {
    const suggestions = PHASE5_SEARCH_SUGGESTIONS[lang].slice(0, 5);
    return (
      <div
        data-testid={`${testIdPrefix}-empty`}
        className="px-4 py-7 text-center"
      >
        <p className="text-[14px] font-semibold text-[var(--v2-text)]">
          {lang === 'en'
            ? `No results found for "${query}".`
            : `Belum ada hasil untuk "${query}".`}
        </p>
        <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
          {lang === 'en'
            ? 'Try a shorter goal keyword (like poster, photo, Excel, video), a learning topic (like prompt), or a shortcut code (like /GOLDENHOUR or TLDR).'
            : 'Coba kata kunci tujuan yang lebih singkat (mis. poster, foto, Excel, video), topik belajar (mis. prompt), atau kode pintasan (mis. /GOLDENHOUR atau TLDR).'}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onApplySuggestion(item)}
              className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2.5 py-1 text-[12px] font-medium text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    );
  }

  let runningIndex = 0;

  return (
    <div data-testid={`${testIdPrefix}-grouped-results`} className="space-y-3">
      <div className="flex items-center justify-between gap-2 px-2.5 pt-1 text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
        <span>
          {lang === 'en'
            ? `${totalCount} results across ${sections.length} ${sections.length === 1 ? 'group' : 'groups'}`
            : `Ditemukan ${totalCount} hasil dalam ${sections.length} kelompok`}
        </span>
        <span className="hidden text-[11px] sm:inline">
          {lang === 'en' ? 'Use ↑↓ & Enter' : 'Pakai ↑↓ & Enter'}
        </span>
      </div>

      <div className="space-y-3">
        {sections.map((section) => {
          const GroupIcon = getGroupIcon(section.id);
          const isGroupExpanded = Boolean(expandedGroups?.has(section.id));
          const hasHiddenItems = section.totalInGroup > section.items.length;
          return (
            <div
              key={section.id}
              data-testid={`${testIdPrefix}-group-${section.id}`}
              className="space-y-1"
            >
              <div className="flex items-center justify-between gap-2 px-2.5 py-1">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--v2-brand)]">
                  <GroupIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{section.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
                    {hasHiddenItems
                      ? lang === 'en'
                        ? `${section.items.length} of ${section.totalInGroup}`
                        : `${section.items.length} dari ${section.totalInGroup}`
                      : section.totalInGroup}
                  </span>
                  {onToggleExpandGroup && (hasHiddenItems || isGroupExpanded) && (
                    <button
                      type="button"
                      data-testid={`${testIdPrefix}-expand-${section.id}`}
                      onClick={() => onToggleExpandGroup(section.id)}
                      className="text-[11px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
                    >
                      {isGroupExpanded
                        ? lang === 'en'
                          ? 'Show less'
                          : 'Ringkas'
                        : lang === 'en'
                          ? `Show all (${section.totalInGroup})`
                          : `Lihat semua (${section.totalInGroup})`}
                    </button>
                  )}
                </div>
              </div>

              <div role="group" aria-label={section.label} className="space-y-0.5">
                {section.items.map((item: FormattedSearchItem) => {
                  const currentIndex = runningIndex;
                  runningIndex += 1;
                  const isActive = currentIndex === activeIndex;

                  return (
                    <button
                      key={`${section.id}:${item.result.id}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-testid={`${testIdPrefix}-item-${item.result.id}`}
                      onClick={() => onSelect(item.result)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                        isActive
                          ? 'bg-[var(--v2-soft-accent)] ring-1 ring-[var(--v2-action)]/35'
                          : 'hover:bg-[var(--v2-soft-accent)]/75'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-[14px] font-semibold text-[var(--v2-text)]">
                            {item.displayTitle}
                          </span>
                          {item.codeBadge && (
                            <span className="shrink-0 rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--v2-text-secondary)]">
                              {item.codeBadge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-[12px] text-[var(--v2-text-secondary)]">
                          {item.displayDescription}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-[var(--v2-brand)]'
                            : 'text-[var(--v2-text-secondary)]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
