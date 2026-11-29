import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines,
  CaseSensitive,
  FileText,
  FolderOpen,
  Menu,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../data/playbooks';
import { searchWorkspace } from '../utils/promptParser';
import type { GlobalSearchResult, UtilityId } from '../types/playbook';

interface TopBarProps {
  activeUtilityId: UtilityId | null;
  isDigitalProductsActive: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onOpenDigitalProducts: () => void;
  onSelectSearchResult: (result: GlobalSearchResult) => void;
}

const SEARCH_PLACEHOLDER = 'Cari panduan/prompt apa?';

export function TopBar({
  activeUtilityId,
  isDigitalProductsActive,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenUtility,
  onOpenDigitalProducts,
  onSelectSearchResult,
}: TopBarProps) {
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

  useEffect(() => {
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
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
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

  const handleOpenMobileSearch = () => {
    setMobileSearchOpen(true);
    setIsOpen(true);
    window.setTimeout(() => {
      mobileSearchInputRef.current?.focus();
    }, 30);
  };

  const isTtsActive = activeUtilityId === 'tts';
  const isCaseActive = activeUtilityId === 'case-converter';

  const renderResultsList = () =>
    results.length === 0 ? (
      <div className="px-4 py-6 text-center">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Tidak ada hasil untuk &ldquo;{query}&rdquo;
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Coba kata kunci lain seperti Excel, Google Flow, Remotion, Poster, Pitching, atau TTS.
        </p>
      </div>
    ) : (
      <div className="space-y-1">
        <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
          Ditemukan {results.length} hasil
        </div>
        {results.map((item) => (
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
              ) : (
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[13px] font-bold text-slate-900 dark:text-white">
                  {item.title}
                </span>
                {item.comingSoon && (
                  <span className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                    Segera Hadir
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
              {SEARCH_PLACEHOLDER}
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
              placeholder={SEARCH_PLACEHOLDER}
              className="h-10 w-full rounded-full border border-[#7C3AED] bg-[#F6F4FF]/85 pl-10 pr-9 text-[13px] font-medium text-slate-900 placeholder:text-slate-400 focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-[#8B5CF6] dark:bg-[#1A1530] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:bg-[#221C3D]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  mobileSearchInputRef.current?.focus();
                }}
                aria-label="Hapus kata pencarian"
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
            aria-label="Tutup pencarian"
            className="flex h-9 shrink-0 items-center justify-center rounded-full border border-purple-100 bg-[#F6F4FF] px-3 text-xs font-semibold text-[#523596] transition-colors hover:bg-purple-100/80 dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-purple-200"
          >
            Tutup
          </button>

          {isOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Hasil pencarian global"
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
          aria-label="Buka menu navigasi"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-100 bg-[#F6F4FF] text-[#523596] transition-colors hover:bg-purple-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:h-10 sm:w-10 lg:hidden dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-purple-200"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Mobile Compact Search Pill Trigger (<sm) */}
        <button
          type="button"
          onClick={handleOpenMobileSearch}
          title={SEARCH_PLACEHOLDER}
          aria-label="Buka pencarian global"
          className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full border border-purple-100/90 bg-[#F6F4FF]/85 px-3 text-left text-xs font-medium text-slate-400 transition-colors hover:border-purple-300 hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:hidden dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-slate-400"
        >
          <Search className="h-3.5 w-3.5 shrink-0 text-purple-400" aria-hidden="true" />
          <span className="truncate">{SEARCH_PLACEHOLDER}</span>
        </button>

        {/* Tablet & Desktop Global Search Input (sm+) positioned cleanly on Left/Center */}
        <div
          ref={containerRef}
          className="relative hidden min-w-0 flex-1 max-w-md sm:block"
        >
          <label htmlFor="global-workspace-search" className="sr-only">
            {SEARCH_PLACEHOLDER}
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
            placeholder={SEARCH_PLACEHOLDER}
            className="h-10 w-full rounded-full border border-purple-100/90 bg-[#F6F4FF]/85 pl-10 pr-8 text-[13px] font-medium text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#1A1530] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#8B5CF6] dark:focus:bg-[#221C3D]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              aria-label="Hapus kata pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {!mobileSearchOpen && isOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Hasil pencarian global"
              className="animate-modal-bounce origin-top-left absolute left-0 top-full z-40 mt-2 max-h-80 w-full min-w-[300px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-purple-100 bg-[#FFFFFF] p-2 shadow-[0_18px_40px_-12px_rgba(82,53,150,0.24)] dark:border-purple-900/50 dark:bg-[#1E1933] dark:shadow-2xl"
            >
              {renderResultsList()}
            </div>
          )}
        </div>
      </div>

      {/* Right: Produk Digital (xl+) + Utility Text Pills + Divider + Theme Toggle */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {/* Compact Desktop Produk Digital Shortcut (xl+ so Search/TTS/Case are never crowded; also in Sidebar & mobile drawer) */}
        <button
          type="button"
          onClick={onOpenDigitalProducts}
          title="Produk Digital Gratis"
          aria-label="Produk Digital"
          aria-pressed={isDigitalProductsActive}
          className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] xl:inline-flex ${
            isDigitalProductsActive
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#7C3AED] dark:bg-[#7C3AED] dark:text-white'
              : 'border-purple-100 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60'
          }`}
        >
          <FolderOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Produk Digital</span>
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
          className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:gap-2 sm:px-3.5 ${
            isCaseActive
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#7C3AED] dark:bg-[#7C3AED] dark:text-white'
              : 'border-purple-100 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60'
          }`}
        >
          <CaseSensitive className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Case Converter</span>
          <span className="sm:hidden">Case</span>
        </button>

        {/* Vertical divider between utility pills and Dark/Light toggle */}
        <div
          aria-hidden="true"
          className="h-5 w-px bg-slate-200 dark:bg-slate-700"
        />

        {/* Circular Dark / Light Theme Toggle */}
        <div className="group relative">
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? 'Ubah ke Mode Terang' : 'Ubah ke Dark Mode'}
            aria-label={isDark ? 'Ubah ke Mode Terang' : 'Ubah ke Dark Mode'}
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
            {isDark ? 'Mode Terang' : 'Dark Mode'}
          </span>
        </div>
      </div>
    </header>
  );
}
