import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines,
  BookOpen,
  CaseSensitive,
  CircleHelp,
  Code2,
  Command,
  FileText,
  FolderGit2,
  FolderOpen,
  Menu,
  Moon,
  Search,
  Sun,
  Wand2,
  Wrench,
  X,
} from 'lucide-react';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../data/playbooks';
import { searchWorkspace } from '../utils/promptParser';
import type { GlobalSearchResult, UtilityId } from '../types/playbook';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

interface TopBarProps {
  activeUtilityId: UtilityId | null;
  isDigitalProductsActive: boolean;
  isFaqActive: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onOpenDigitalProducts: () => void;
  onOpenFaq: () => void;
  onSelectSearchResult: (result: GlobalSearchResult) => void;
}

const GOAL_SUGGESTIONS = {
  id: [
    'Membuat poster promosi',
    'Mengedit foto',
    'Membuat aplikasi',
    'Menyusun laporan keuangan',
    'Membuat video animasi',
    'Membuat soal sekolah',
  ],
  en: [
    'Promo poster',
    'Edit photo',
    'Build an app',
    'Financial report',
    'Animated video',
    'School quiz',
  ],
};

export function TopBar({
  activeUtilityId,
  isDigitalProductsActive,
  isFaqActive,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenUtility,
  onOpenDigitalProducts,
  onOpenFaq,
  onSelectSearchResult,
}: TopBarProps) {
  const { lang, setLang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, query),
    [query]
  );

  const groupedResults = useMemo(() => {
    const groups: Array<{
      id: string;
      label: string;
      items: GlobalSearchResult[];
    }> = [
      { id: 'shortcuts', label: ui.topBar.groupShortcuts, items: [] },
      { id: 'guides', label: ui.topBar.groupGuides, items: [] },
      { id: 'prompts', label: ui.topBar.groupPrompts, items: [] },
      { id: 'tutorials', label: ui.topBar.groupTutorials, items: [] },
      { id: 'repos', label: ui.topBar.groupRepos, items: [] },
      { id: 'utilities', label: ui.topBar.groupUtilities, items: [] },
    ];
    for (const item of results) {
      if (item.type === 'shortcut') groups[0].items.push(item);
      else if (item.type === 'guide' || item.type === 'subcategory')
        groups[1].items.push(item);
      else if (item.type === 'prompt') groups[2].items.push(item);
      else if (item.type === 'tutorial') groups[3].items.push(item);
      else if (item.type === 'repository' || item.type === 'skill')
        groups[4].items.push(item);
      else groups[5].items.push(item);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [results, ui.topBar]);

  useEffect(() => {
    const handleExternalFocus = (event: Event) => {
      const detail = (event as CustomEvent<{ query?: string }>).detail;
      if (detail && typeof detail.query === 'string') {
        setQuery(detail.query);
      }
      const isDesktopBar = window.innerWidth >= 640;
      if (isDesktopBar) {
        setIsOpen(true);
        window.setTimeout(() => {
          searchInputRef.current?.focus();
        }, 20);
      } else {
        setMobileSearchOpen(true);
        setIsOpen(true);
        window.setTimeout(() => {
          mobileSearchInputRef.current?.focus();
        }, 30);
      }
    };

    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inDesktopSearch = containerRef.current?.contains(target) ?? false;
      const inMobileSearch = mobileSearchRef.current?.contains(target) ?? false;
      if (!inDesktopSearch && !inMobileSearch) {
        setIsOpen(false);
        setMobileSearchOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        const isDesktopBar = window.innerWidth >= 640;
        if (isDesktopBar) {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
          setIsOpen(true);
        } else {
          setMobileSearchOpen(true);
          setIsOpen(true);
          window.setTimeout(() => {
            mobileSearchInputRef.current?.focus();
            mobileSearchInputRef.current?.select();
          }, 30);
        }
        return;
      }
      if (event.key === 'Escape') {
        setIsOpen(false);
        setMobileSearchOpen(false);
        if (document.activeElement === searchInputRef.current) {
          searchInputRef.current?.blur();
        }
        if (document.activeElement === mobileSearchInputRef.current) {
          mobileSearchInputRef.current?.blur();
        }
      }
    };
    window.addEventListener('polaai:focus-search', handleExternalFocus);
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('polaai:focus-search', handleExternalFocus);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleChoose = (item: GlobalSearchResult) => {
    onSelectSearchResult(item);
    setQuery('');
    setIsOpen(false);
    setMobileSearchOpen(false);
  };

  const handleApplyGoalChip = (goalText: string) => {
    setQuery(goalText);
    setIsOpen(true);
    if (window.innerWidth >= 640) {
      searchInputRef.current?.focus();
    } else {
      mobileSearchInputRef.current?.focus();
    }
  };

  const handleOpenMobileSearch = () => {
    setMobileSearchOpen(true);
    setIsOpen(true);
    window.setTimeout(() => {
      mobileSearchInputRef.current?.focus();
    }, 30);
  };

  const isTtsActive = activeUtilityId === 'tts';
  const isCaseActive = activeUtilityId === 'case-converter';

  const renderEmptySuggestions = () => (
    <div className="p-2.5 space-y-2.5" data-testid="search-goal-suggestions">
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {ui.topBar.suggestedGoalsLabel}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {GOAL_SUGGESTIONS[lang].map((goal) => (
          <button
            key={goal}
            type="button"
            onClick={() => handleApplyGoalChip(goal)}
            className="rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/80 dark:border-purple-800/60 dark:bg-[#17122B] dark:text-purple-200 dark:hover:bg-[#231B40]"
          >
            {goal}
          </button>
        ))}
      </div>
    </div>
  );

  const renderResultsList = () =>
    query.trim().length === 0 ? (
      renderEmptySuggestions()
    ) : results.length === 0 ? (
      <div className="px-4 py-6 text-center">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {ui.topBar.noResults(query)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {ui.topBar.searchHint}
        </p>
      </div>
    ) : (
      <div className="space-y-3" data-testid="search-grouped-results">
        <div className="px-2.5 pt-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
          {ui.topBar.resultsFound(results.length)}
        </div>
        {groupedResults.map((group) => (
          <div key={group.id} className="space-y-1">
            <div className="px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300 bg-[#F8F6FF] dark:bg-[#17122B] rounded-lg">
              {group.label} ({group.items.length})
            </div>
            {group.items.slice(0, 8).map((item) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={false}
                onClick={() => handleChoose(item)}
                className="flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-[#F6F4FF] dark:hover:bg-purple-950/60"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F6F4FF] text-[#7C3AED] dark:bg-purple-950/80 dark:text-purple-300">
                  {item.type === 'utility' ? (
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : item.type === 'shortcut' ? (
                    <Command className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : item.type === 'tutorial' ? (
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : item.type === 'repository' ? (
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : item.type === 'skill' ? (
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : item.type === 'smart-prompt' ? (
                    <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[13px] font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </span>
                    {item.type === 'shortcut' && (
                      <span className="shrink-0 rounded-full bg-[#523596] px-1.5 py-0.5 text-[10px] font-bold text-white dark:bg-[#7C3AED]">
                        {ui.topBar.shortcutBadge}
                      </span>
                    )}
                    {item.type === 'tutorial' && (
                      <span className="shrink-0 rounded-full bg-[#7C3AED]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#5B21B6] dark:bg-purple-500/25 dark:text-purple-200">
                        Tutorial
                      </span>
                    )}
                    {item.type === 'repository' && (
                      <span className="shrink-0 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                        GitHub
                      </span>
                    )}
                    {item.type === 'skill' && (
                      <span className="shrink-0 rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-200">
                        Skill
                      </span>
                    )}
                    {item.type === 'smart-prompt' && (
                      <span className="shrink-0 rounded-full bg-[#523596] px-1.5 py-0.5 text-[10px] font-bold text-white dark:bg-[#7C3AED]">
                        {ui.nav.smartPromptBadge}
                      </span>
                    )}
                    {item.comingSoon && (
                      <span className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                        {ui.nav.comingSoon}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{item.categoryTitle}</span>
                    {item.matchedTools && item.matchedTools.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">
                          {item.matchedTools.slice(0, 2).join(' → ')}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ))}
      </div>
    );

  return (
    <header className="relative z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-purple-100/80 bg-[#FFFFFF] px-3 shadow-[0_4px_20px_-8px_rgba(82,53,150,0.10)] sm:gap-4 sm:px-6 lg:px-8 dark:border-purple-900/40 dark:bg-[#110D20] dark:shadow-[0_4px_20px_-8px_rgba(0,0,0,0.45)]">
      {/* Mobile Expandable Full-Width Search Overlay (<sm) */}
      {mobileSearchOpen && (
        <div
          ref={mobileSearchRef}
          className="absolute inset-0 z-30 flex items-center gap-2 bg-[#FFFFFF] px-3 sm:hidden dark:bg-[#110D20]"
        >
          <div className="relative flex-1">
            <label htmlFor="mobile-workspace-search" className="sr-only">
              {ui.topBar.searchPlaceholder}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400 dark:text-purple-400/80"
              aria-hidden="true"
            />
            <input
              ref={mobileSearchInputRef}
              id="mobile-workspace-search"
              type="text"
              role="searchbox"
              inputMode="search"
              value={query}
              onFocus={() => setIsOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results.length > 0) {
                  e.preventDefault();
                  handleChoose(results[0]);
                }
              }}
              placeholder={ui.topBar.searchPlaceholder}
              className="h-10 w-full rounded-full border border-[#7C3AED] bg-[#F6F4FF]/85 pl-10 pr-9 text-[13px] font-medium text-slate-900 placeholder:text-slate-400 focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-[#8B5CF6] dark:bg-[#1A1530] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:bg-[#221C3D]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  mobileSearchInputRef.current?.focus();
                }}
                aria-label={ui.topBar.clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setMobileSearchOpen(false);
              setIsOpen(false);
            }}
            aria-label={ui.topBar.closeSearch}
            className="flex h-9 shrink-0 items-center justify-center rounded-full border border-purple-100 bg-[#F6F4FF] px-3 text-xs font-semibold text-[#523596] transition-colors hover:bg-purple-100/80 dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-purple-200"
          >
            {ui.topBar.closeSearch}
          </button>

          {isOpen && (
            <div
              role="listbox"
              aria-label="Global search results"
              className="animate-modal-bounce origin-top fixed inset-x-3 top-[68px] z-40 max-h-[65vh] overflow-y-auto rounded-2xl border border-purple-100 bg-[#FFFFFF] p-2 shadow-[0_18px_40px_-12px_rgba(82,53,150,0.24)] dark:border-purple-900/50 dark:bg-[#1E1933] dark:shadow-2xl"
            >
              {renderResultsList()}
            </div>
          )}
        </div>
      )}

      {/* Left / Center: Mobile Menu Trigger + Global Search Bar */}
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label={ui.nav.openNav}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-100 bg-[#F6F4FF] text-[#523596] transition-colors hover:bg-purple-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:h-10 sm:w-10 lg:hidden dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-purple-200"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Mobile Compact Search Pill Trigger (<sm) */}
        <button
          type="button"
          onClick={handleOpenMobileSearch}
          title={ui.topBar.searchPlaceholder}
          aria-label={ui.topBar.openSearch}
          className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full border border-purple-100/90 bg-[#F6F4FF]/85 px-3 text-left text-xs font-medium text-slate-400 transition-colors hover:border-purple-300 hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:hidden dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-slate-400"
        >
          <Search
            className="h-3.5 w-3.5 shrink-0 text-purple-400"
            aria-hidden="true"
          />
          <span className="truncate">{ui.topBar.searchPlaceholder}</span>
        </button>

        {/* Tablet & Desktop Global Search Input (sm+) */}
        <div
          ref={containerRef}
          className="relative hidden min-w-0 flex-1 max-w-md sm:block"
        >
          <label htmlFor="global-workspace-search" className="sr-only">
            {ui.topBar.searchPlaceholder}
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400 dark:text-purple-400/80"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="global-workspace-search"
            type="text"
            role="searchbox"
            inputMode="search"
            aria-keyshortcuts="Control+K Meta+K"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault();
                handleChoose(results[0]);
              }
            }}
            placeholder={ui.topBar.searchPlaceholder}
            className="h-10 w-full rounded-full border border-purple-100/90 bg-[#F6F4FF]/85 pl-10 pr-8 text-[13px] font-medium text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#8B5CF6] dark:focus:bg-[#221C3D]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              aria-label={ui.topBar.clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {!mobileSearchOpen && isOpen && (
            <div
              role="listbox"
              aria-label="Global search results"
              className="animate-modal-bounce origin-top-left absolute left-0 top-full z-40 mt-2 max-h-96 w-full min-w-[320px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-purple-100 bg-[#FFFFFF] p-2 shadow-[0_18px_40px_-12px_rgba(82,53,150,0.24)] dark:border-purple-900/50 dark:bg-[#1E1933] dark:shadow-2xl"
            >
              {renderResultsList()}
            </div>
          )}
        </div>
      </div>

      {/* Right: Produk Digital + Utilities + ID/EN Switcher + Theme Toggle */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenDigitalProducts}
          title={ui.nav.digitalProducts}
          aria-label={ui.nav.digitalProducts}
          aria-pressed={isDigitalProductsActive}
          className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] xl:inline-flex ${
            isDigitalProductsActive
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#7C3AED] dark:bg-[#7C3AED] dark:text-white'
              : 'border-purple-100 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60'
          }`}
        >
          <FolderOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{ui.nav.digitalProducts}</span>
        </button>

        {/* Utility Pill 1: Text-to-Speech (TTS) */}
        <button
          type="button"
          onClick={() => onOpenUtility('tts')}
          title="Text-to-Speech (TTS)"
          aria-label="Text-to-Speech (TTS)"
          aria-pressed={isTtsActive}
          className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:gap-2 sm:px-3.5 ${
            isTtsActive
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#7C3AED] dark:bg-[#7C3AED] dark:text-white'
              : 'border-purple-100 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60'
          }`}
        >
          <AudioLines className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>TTS</span>
        </button>

        {/* Utility Pill 2: Case Converter */}
        <button
          type="button"
          onClick={() => onOpenUtility('case-converter')}
          title="Case Converter"
          aria-label="Case Converter"
          aria-pressed={isCaseActive}
          className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:flex sm:gap-2 sm:px-3.5 ${
            isCaseActive
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#7C3AED] dark:bg-[#7C3AED] dark:text-white'
              : 'border-purple-100 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60'
          }`}
        >
          <CaseSensitive className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Case Converter</span>
        </button>

        {/* CR-01: Header FAQ Button (Desktop: icon + "FAQ"; Mobile: compact icon-only with aria-label="FAQ") */}
        <button
          type="button"
          data-testid="topbar-faq-btn"
          onClick={onOpenFaq}
          title={ui.nav.faq}
          aria-label={ui.nav.faq}
          aria-current={isFaqActive ? 'page' : undefined}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:px-3 cursor-pointer ${
            isFaqActive
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#7C3AED] dark:bg-[#7C3AED] dark:text-white'
              : 'border-purple-100 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60'
          }`}
        >
          <CircleHelp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{ui.nav.faq}</span>
        </button>

        {/* Compact Bilingual ID | EN Switcher (F11) */}
        <div
          role="group"
          aria-label={ui.nav.languageLabel}
          data-testid="topbar-lang-switcher"
          className="inline-flex items-center rounded-full border border-purple-200/80 bg-[#F6F4FF] p-0.5 text-[11px] font-bold dark:border-purple-800/60 dark:bg-[#1A1530]"
        >
          <button
            type="button"
            data-testid="lang-btn-id"
            aria-pressed={lang === 'id'}
            onClick={() => setLang('id')}
            className={`rounded-full px-2 py-1 transition-all ${
              lang === 'id'
                ? 'bg-[#7C3AED] text-white shadow-2xs dark:bg-[#8B5CF6]'
                : 'text-slate-600 hover:text-[#523596] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            data-testid="lang-btn-en"
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
            className={`rounded-full px-2 py-1 transition-all ${
              lang === 'en'
                ? 'bg-[#7C3AED] text-white shadow-2xs dark:bg-[#8B5CF6]'
                : 'text-slate-600 hover:text-[#523596] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            EN
          </button>
        </div>

        {/* Vertical divider */}
        <div
          aria-hidden="true"
          className="hidden h-5 w-px bg-slate-200 sm:block dark:bg-slate-700"
        />

        {/* Circular Dark / Light Theme Toggle */}
        <div className="group relative">
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? ui.topBar.switchToLight : ui.topBar.switchToDark}
            aria-label={
              isDark ? ui.topBar.switchToLight : ui.topBar.switchToDark
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-100/90 bg-[#F6F4FF] text-[#523596] transition-all hover:border-purple-300 hover:bg-purple-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:h-10 sm:w-10 dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-amber-300 dark:hover:border-purple-600 dark:hover:bg-[#241D42]"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
          <span
            role="tooltip"
            className="pointer-events-none absolute right-0 top-full z-40 mt-2 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:bg-[#2A224A]"
          >
            {isDark ? ui.topBar.lightMode : ui.topBar.darkMode}
          </span>
        </div>
      </div>
    </header>
  );
}
