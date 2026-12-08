import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  CaseSensitive,
  ChevronDown,
  Compass,
  Cpu,
  Layers,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Volume2,
  Wand2,
  Wrench,
  X,
} from 'lucide-react';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../../data/playbooks';
import { searchWorkspace } from '../../utils/promptParser';
import type {
  AppLanguage,
  GlobalSearchResult,
  PustakaSectionId,
  SmartPromptCategoryId,
  UtilityId,
  AppRoute,
} from '../../types/playbook';
import {
  V2_BELAJAR_AI_SUBMENU,
  V2_PRIMARY_NAV,
  V2_SECONDARY_NAV,
  type V2BelajarAiSubmenuItem,
  type V2PrimaryMenuId,
} from '../navigationMap';
import { resolveV2PrimaryMenuFromRoute } from '../phase2Helpers';
import {
  groupGlobalSearchResults,
  PHASE5_SEARCH_SUGGESTIONS,
  type V2SearchGroupId,
} from '../phase5SearchHelpers';
import { V2GroupedSearchResults } from './V2GroupedSearchResults';

interface V2AppHeaderProps {
  route: AppRoute;
  lang: AppLanguage;
  isDark: boolean;
  onChangeLang: (lang: AppLanguage) => void;
  onToggleTheme: () => void;
  onGoHome: () => void;
  onOpenCatalog: () => void;
  onOpenPustaka: (section?: PustakaSectionId, tutorialId?: string) => void;
  onOpenToolsHub: () => void;
  onOpenCheatPoint: (tab?: 'visual' | 'text', query?: string) => void;
  onOpenSmartPrompt: (preset?: SmartPromptCategoryId) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onOpenSecondaryPage: (
    page: 'digital-products' | 'faq' | 'feedback' | 'donation'
  ) => void;
  onSelectSearchResult: (result: GlobalSearchResult) => void;
  externalSearchOpenToken?: number;
}

const SEARCH_QUICK_GOALS = {
  id: [
    'poster promosi',
    'edit foto',
    'laporan keuangan',
    'video animasi',
    'buat website',
    '/GOLDENHOUR',
  ],
  en: [
    'promo poster',
    'edit photo',
    'financial report',
    'animated video',
    'build website',
    '/GOLDENHOUR',
  ],
};

export function V2AppHeader({
  route,
  lang,
  isDark,
  onChangeLang,
  onToggleTheme,
  onGoHome,
  onOpenCatalog,
  onOpenPustaka,
  onOpenToolsHub,
  onOpenCheatPoint,
  onOpenSmartPrompt,
  onOpenUtility,
  onOpenSecondaryPage,
  onSelectSearchResult,
  externalSearchOpenToken,
}: V2AppHeaderProps) {
  const activeMenu = resolveV2PrimaryMenuFromRoute(route);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileBelajarOpen, setMobileBelajarOpen] = useState(
    activeMenu === 'belajar-ai'
  );
  const [openDropdown, setOpenDropdown] = useState<
    'belajar-ai' | 'alat-bantu' | null
  >(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const [expandedSearchGroups, setExpandedSearchGroups] = useState<
    Set<V2SearchGroupId>
  >(() => new Set());

  const dropdownRef = useRef<HTMLDivElement>(null);
  const belajarTriggerRef = useRef<HTMLButtonElement>(null);
  const alatBantuTriggerRef = useRef<HTMLButtonElement>(null);
  const openMenuRef = useRef<HTMLDivElement>(null);
  const focusFirstMenuItemRef = useRef(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const prevSearchOpenRef = useRef(false);

  const rawSearchResults = useMemo(
    () => searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, searchQuery),
    [searchQuery]
  );

  const groupedSearch = useMemo(
    () =>
      groupGlobalSearchResults(rawSearchResults, lang, {
        maxPerGroup: 4,
        query: searchQuery,
        expandedGroups: expandedSearchGroups,
      }),
    [rawSearchResults, lang, searchQuery, expandedSearchGroups]
  );

  useEffect(() => {
    setActiveSearchIndex(0);
    setExpandedSearchGroups(new Set());
  }, [searchQuery, lang, searchModalOpen]);

  const handleToggleExpandSearchGroup = (groupId: V2SearchGroupId) => {
    setExpandedSearchGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setMobileBelajarOpen(activeMenu === 'belajar-ai');
  }, [route, activeMenu]);

  // Focus first menuitem when a dropdown was opened via ArrowDown keyboard navigation
  useEffect(() => {
    if (!openDropdown || !focusFirstMenuItemRef.current) return;
    focusFirstMenuItemRef.current = false;
    const firstItem = openMenuRef.current?.querySelector<HTMLButtonElement>(
      '[role="menuitem"]'
    );
    firstItem?.focus();
  }, [openDropdown]);

  // Global keyboard shortcuts: Cmd/Ctrl+K opens search, Escape closes modals/dropdowns
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchModalOpen(true);
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      } else if (event.key === 'Escape') {
        setSearchModalOpen(false);
        setMobileMenuOpen(false);
        setOpenDropdown((prev) => {
          if (prev === 'belajar-ai') {
            window.setTimeout(() => belajarTriggerRef.current?.focus(), 0);
          } else if (prev === 'alat-bantu') {
            window.setTimeout(() => alatBantuTriggerRef.current?.focus(), 0);
          }
          return null;
        });
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close desktop dropdown on outside click
  useEffect(() => {
    if (!openDropdown) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openDropdown]);

  // Autofocus search modal input on open, and restore focus to trigger on close
  useEffect(() => {
    if (searchModalOpen) {
      prevSearchOpenRef.current = true;
      const id = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(id);
    } else if (prevSearchOpenRef.current) {
      prevSearchOpenRef.current = false;
      searchTriggerRef.current?.focus();
    }
  }, [searchModalOpen]);

  // Open existing Global Search modal when requested by a contextual CTA (e.g., Video Tutorial modal)
  useEffect(() => {
    if (!externalSearchOpenToken) return;
    setSearchModalOpen(true);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [externalSearchOpenToken]);

  const handlePrimaryClick = (menuId: V2PrimaryMenuId) => {
    if (menuId === 'beranda') {
      setOpenDropdown(null);
      onGoHome();
      return;
    }
    if (menuId === 'panduan') {
      setOpenDropdown(null);
      onOpenCatalog();
      return;
    }
    if (menuId === 'belajar-ai') {
      setOpenDropdown((prev) => (prev === 'belajar-ai' ? null : 'belajar-ai'));
      return;
    }
    if (menuId === 'alat-bantu') {
      setOpenDropdown((prev) => (prev === 'alat-bantu' ? null : 'alat-bantu'));
    }
  };

  const handleDropdownTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    menuId: 'belajar-ai' | 'alat-bantu'
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusFirstMenuItemRef.current = true;
      if (openDropdown === menuId) {
        const firstItem = openMenuRef.current?.querySelector<HTMLButtonElement>(
          '[role="menuitem"]'
        );
        firstItem?.focus();
      } else {
        setOpenDropdown(menuId);
      }
    }
  };

  const handleDropdownMenuKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
    menuId: 'belajar-ai' | 'alat-bantu'
  ) => {
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
    );
    if (items.length === 0) return;

    const currentIndex = items.indexOf(
      document.activeElement as HTMLButtonElement
    );

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = currentIndex >= 0 ? (currentIndex + 1) % items.length : 0;
      items[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev =
        currentIndex >= 0
          ? (currentIndex - 1 + items.length) % items.length
          : items.length - 1;
      items[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === 'Tab') {
      setOpenDropdown(null);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpenDropdown(null);
      if (menuId === 'belajar-ai') belajarTriggerRef.current?.focus();
      else alatBantuTriggerRef.current?.focus();
    }
  };

  const isBelajarSubmenuActive = (
    section: V2BelajarAiSubmenuItem['section']
  ): boolean => {
    if (route.view !== 'pustaka') return false;
    if (section === 'hub') {
      return !route.section || route.section === 'hub' || route.section === 'dasar';
    }
    return route.section === section;
  };

  const renderBelajarSubmenuIcon = (
    section: V2BelajarAiSubmenuItem['section']
  ) => {
    switch (section) {
      case 'hub':
        return <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'tutorial':
        return (
          <Compass
            className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
            aria-hidden="true"
          />
        );
      case 'repo':
        return (
          <Wrench
            className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
            aria-hidden="true"
          />
        );
      case 'skills':
        return (
          <Cpu
            className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
            aria-hidden="true"
          />
        );
    }
  };

  const handleSecondaryClick = (id: 'produk-digital' | 'faq' | 'kritik-saran' | 'donasi') => {
    setMobileMenuOpen(false);
    if (id === 'produk-digital') onOpenSecondaryPage('digital-products');
    else if (id === 'faq') onOpenSecondaryPage('faq');
    else if (id === 'kritik-saran') onOpenSecondaryPage('feedback');
    else onOpenSecondaryPage('donation');
  };

  const handleChooseSearchResult = (item: GlobalSearchResult) => {
    setSearchModalOpen(false);
    setSearchQuery('');
    onSelectSearchResult(item);
  };

  return (
    <>
      <header
        data-testid="v2-app-header"
        data-v2-sticky-header="true"
        className="sticky top-0 z-30 border-b border-[var(--v2-border)] bg-[var(--v2-surface)]/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center lg:px-8">
          {/* Brand Wordmark */}
          <button
            type="button"
            data-testid="v2-brand-home-btn"
            onClick={onGoHome}
            className="inline-flex shrink-0 items-center gap-2.5 justify-self-start rounded-lg py-1 text-left transition-opacity hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#523596] text-white">
              <Layers className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-[18px] font-bold tracking-[-0.02em] text-[var(--v2-text)]">
              PolaAI
            </span>
          </button>

          {/* 4 Main Horizontal Navigation Links (truly centered on desktop) */}
          <nav
            ref={dropdownRef}
            data-testid="v2-desktop-primary-nav"
            aria-label={lang === 'id' ? 'Navigasi utama PolaAI' : 'PolaAI main navigation'}
            className="hidden items-center justify-self-center gap-5 md:flex lg:gap-6"
          >
            {V2_PRIMARY_NAV.map((item) => {
              const isActive = activeMenu === item.id;
              const label = lang === 'id' ? item.labelId : item.labelEn;
              const dropdownMenuId: 'belajar-ai' | 'alat-bantu' | null =
                item.id === 'belajar-ai' || item.id === 'alat-bantu'
                  ? item.id
                  : null;
              const hasDropdown = dropdownMenuId !== null;
              const isDropdownOpen = openDropdown === item.id;
              const dropdownId =
                dropdownMenuId === 'belajar-ai'
                  ? 'v2-dropdown-belajar-ai'
                  : dropdownMenuId === 'alat-bantu'
                    ? 'v2-dropdown-alat-bantu'
                    : undefined;

              return (
                <div key={item.id} className="relative">
                  <button
                    ref={
                      dropdownMenuId === 'belajar-ai'
                        ? belajarTriggerRef
                        : dropdownMenuId === 'alat-bantu'
                          ? alatBantuTriggerRef
                          : undefined
                    }
                    type="button"
                    data-testid={`v2-nav-${item.id}`}
                    onClick={() => handlePrimaryClick(item.id)}
                    onKeyDown={
                      dropdownMenuId
                        ? (event) =>
                            handleDropdownTriggerKeyDown(event, dropdownMenuId)
                        : undefined
                    }
                    aria-current={isActive ? 'page' : undefined}
                    aria-expanded={hasDropdown ? isDropdownOpen : undefined}
                    aria-haspopup={hasDropdown ? 'menu' : undefined}
                    aria-controls={hasDropdown ? dropdownId : undefined}
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap py-5 text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                      isActive
                        ? 'font-semibold text-[var(--v2-brand)]'
                        : 'font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                    }`}
                  >
                    <span>{label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--v2-brand)]"
                      />
                    )}
                  </button>

                  {/* Dropdown: Belajar AI (4 compact destinations) */}
                  {item.id === 'belajar-ai' && isDropdownOpen && (
                    <div
                      ref={openMenuRef}
                      id="v2-dropdown-belajar-ai"
                      role="menu"
                      aria-label={
                        lang === 'id' ? 'Submenu Belajar AI' : 'Learn AI submenu'
                      }
                      data-testid="v2-dropdown-belajar-ai"
                      onKeyDown={(event) =>
                        handleDropdownMenuKeyDown(event, 'belajar-ai')
                      }
                      className="absolute left-0 top-[62px] z-40 w-[280px] rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-2 shadow-lg"
                    >
                      {V2_BELAJAR_AI_SUBMENU.map((subItem, idx) => {
                        const subLabel =
                          lang === 'id' ? subItem.labelId : subItem.labelEn;
                        const subActive = isBelajarSubmenuActive(subItem.section);

                        if (idx === 0) {
                          return (
                            <div key={subItem.id}>
                              <button
                                type="button"
                                role="menuitem"
                                data-testid={`v2-menu-${subItem.id}`}
                                aria-current={subActive ? 'page' : undefined}
                                onClick={() => {
                                  setOpenDropdown(null);
                                  onOpenPustaka(subItem.section);
                                }}
                                className="flex w-full items-center justify-between gap-2 rounded-xl bg-[var(--v2-soft-accent)] px-3 py-2.5 text-left text-[13.5px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                              >
                                <span className="inline-flex items-center gap-2.5">
                                  {renderBelajarSubmenuIcon(subItem.section)}
                                  <span>{subLabel}</span>
                                </span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </button>
                              <div className="my-1.5 border-t border-[var(--v2-border)]" />
                            </div>
                          );
                        }

                        return (
                          <button
                            key={subItem.id}
                            type="button"
                            role="menuitem"
                            data-testid={`v2-menu-${subItem.id}`}
                            aria-current={subActive ? 'page' : undefined}
                            onClick={() => {
                              setOpenDropdown(null);
                              onOpenPustaka(subItem.section);
                            }}
                            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                              idx > 1 ? 'mt-0.5' : ''
                            } ${
                              subActive
                                ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                                : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-soft-accent)]'
                            }`}
                          >
                            {renderBelajarSubmenuIcon(subItem.section)}
                            <span className="leading-snug">{subLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Dropdown: Alat Bantu Hub + 4 Tools */}
                  {item.id === 'alat-bantu' && isDropdownOpen && (
                    <div
                      ref={openMenuRef}
                      id="v2-dropdown-alat-bantu"
                      role="menu"
                      aria-label={
                        lang === 'id' ? 'Submenu Alat Bantu' : 'Tools submenu'
                      }
                      data-testid="v2-dropdown-alat-bantu"
                      onKeyDown={(event) =>
                        handleDropdownMenuKeyDown(event, 'alat-bantu')
                      }
                      className="absolute left-0 top-[62px] z-40 w-[332px] rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-2 shadow-lg"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        data-testid="v2-menu-tools-hub"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenToolsHub();
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-xl bg-[var(--v2-soft-accent)] px-3 py-2.5 text-left text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer"
                      >
                        <span>
                          {lang === 'id'
                            ? 'Semua Alat Bantu'
                            : 'All Tools Overview'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <div className="my-1.5 border-t border-[var(--v2-border)]" />

                      <button
                        type="button"
                        role="menuitem"
                        data-testid="v2-menu-smart-prompt"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenSmartPrompt();
                        }}
                        className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer"
                      >
                        <Wand2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]" aria-hidden="true" />
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                            {lang === 'id' ? 'Buat Instruksi AI Sendiri' : 'Build Your Own AI Instruction'}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-snug text-[var(--v2-text-secondary)]">
                            {lang === 'id'
                              ? 'Susun kebutuhan sehari-hari menjadi instruksi AI 6 bagian.'
                              : 'Turn everyday goals into structured 6-part AI instructions.'}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        data-testid="v2-menu-cheat-point"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenCheatPoint('text');
                        }}
                        className="mt-1 flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer"
                      >
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]" aria-hidden="true" />
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                            {lang === 'id' ? 'Pintasan AI' : 'AI Shortcuts'}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-snug text-[var(--v2-text-secondary)]">
                            {lang === 'id'
                              ? 'Pintasan teks kerja sehari-hari dan gaya visual foto.'
                              : 'Everyday text shortcuts and visual photo instructions.'}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        data-testid="v2-menu-tts"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenUtility('tts');
                        }}
                        className="mt-1 flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer"
                      >
                        <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]" aria-hidden="true" />
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                            {lang === 'id' ? 'Ubah Teks Menjadi Suara' : 'Text to Speech'}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-snug text-[var(--v2-text-secondary)]">
                            {lang === 'id'
                              ? 'Dengarkan bacaan naskah dan buat audio lokal di browser.'
                              : 'Listen to voiceover scripts and generate audio locally.'}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        data-testid="v2-menu-case-converter"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenUtility('case-converter');
                        }}
                        className="mt-1 flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer"
                      >
                        <CaseSensitive className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]" aria-hidden="true" />
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                            {lang === 'id' ? 'Pengubah Format Teks' : 'Text Format Converter'}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-snug text-[var(--v2-text-secondary)]">
                            {lang === 'id'
                              ? 'Ubah huruf besar-kecil dan rapikan spasi teks secara instan.'
                              : 'Convert text casing and clean extra spaces instantly.'}
                          </p>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Utility Controls: Search, ID/EN, Theme, Mobile Menu */}
          <div className="flex shrink-0 items-center justify-self-end gap-2">
            <button
              ref={searchTriggerRef}
              type="button"
              data-testid="v2-header-search-btn"
              onClick={() => setSearchModalOpen(true)}
              aria-label={lang === 'id' ? 'Cari panduan atau kebutuhan' : 'Search guides or goals'}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 text-[13px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden whitespace-nowrap sm:inline">
                {lang === 'id' ? 'Cari' : 'Search'}
              </span>
              <kbd className="hidden rounded border border-[var(--v2-border)] bg-[var(--v2-surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--v2-text-secondary)] lg:inline">
                Ctrl K
              </kbd>
            </button>

            <div
              role="group"
              aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
              className="inline-flex h-10 items-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] p-1 text-[12px] font-semibold"
            >
              <button
                type="button"
                data-testid="v2-lang-id"
                aria-pressed={lang === 'id'}
                onClick={() => onChangeLang('id')}
                className={`h-8 rounded-md px-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                  lang === 'id'
                    ? 'bg-[var(--v2-surface)] text-[var(--v2-brand)] shadow-2xs'
                    : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                data-testid="v2-lang-en"
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
                className={`h-8 rounded-md px-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                  lang === 'en'
                    ? 'bg-[var(--v2-surface)] text-[var(--v2-brand)] shadow-2xs'
                    : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              data-testid="v2-theme-toggle"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? lang === 'id'
                    ? 'Ganti ke mode terang'
                    : 'Switch to light mode'
                  : lang === 'id'
                    ? 'Ganti ke mode gelap'
                    : 'Switch to dark mode'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-testid="v2-mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? lang === 'id'
                    ? 'Tutup menu navigasi'
                    : 'Close navigation menu'
                  : lang === 'id'
                    ? 'Buka menu navigasi'
                    : 'Open navigation menu'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            data-testid="v2-mobile-nav-drawer"
            className="border-y border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-4 shadow-lg md:hidden"
          >
            <nav
              aria-label={lang === 'id' ? 'Menu mobile PolaAI' : 'PolaAI mobile menu'}
              className="space-y-1"
            >
              <button
                type="button"
                onClick={onGoHome}
                aria-current={activeMenu === 'beranda' ? 'page' : undefined}
                className={`flex min-h-[44px] w-full items-center rounded-xl px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                  activeMenu === 'beranda'
                    ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                    : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                }`}
              >
                {lang === 'id' ? 'Beranda' : 'Home'}
              </button>

              <button
                type="button"
                onClick={onOpenCatalog}
                aria-current={activeMenu === 'panduan' ? 'page' : undefined}
                className={`flex min-h-[44px] w-full items-center rounded-xl px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                  activeMenu === 'panduan'
                    ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                    : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                }`}
              >
                Master Prompt
              </button>

              {/* Belajar AI mobile expandable submenu */}
              <div>
                <button
                  type="button"
                  data-testid="v2-mobile-belajar-toggle"
                  onClick={() => setMobileBelajarOpen((prev) => !prev)}
                  aria-expanded={mobileBelajarOpen}
                  aria-controls="v2-mobile-belajar-submenu"
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[15px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                    activeMenu === 'belajar-ai'
                      ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                      : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <BookOpen
                      className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                      aria-hidden="true"
                    />
                    <span>{lang === 'id' ? 'Belajar AI' : 'Learn AI'}</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform ${
                      mobileBelajarOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileBelajarOpen && (
                  <div
                    id="v2-mobile-belajar-submenu"
                    data-testid="v2-mobile-belajar-submenu"
                    className="mt-0.5 space-y-0.5 pl-3"
                  >
                    {V2_BELAJAR_AI_SUBMENU.map((subItem) => {
                      const subLabel =
                        lang === 'id' ? subItem.labelId : subItem.labelEn;
                      const subActive = isBelajarSubmenuActive(subItem.section);
                      return (
                        <button
                          key={subItem.id}
                          type="button"
                          data-testid={`v2-mobile-menu-${subItem.id}`}
                          aria-current={subActive ? 'page' : undefined}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenPustaka(subItem.section);
                          }}
                          className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                            subActive
                              ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                              : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                          }`}
                        >
                          <span className="text-[var(--v2-brand)]">
                            {renderBelajarSubmenuIcon(subItem.section)}
                          </span>
                          <span className="min-w-0 leading-snug">{subLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Alat Bantu mobile group */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenToolsHub}
                  aria-current={route.view === 'tools-hub' ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2 text-left text-[15px] transition-colors ${
                    route.view === 'tools-hub'
                      ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                      : 'font-semibold text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                  }`}
                >
                  <span>{lang === 'id' ? 'Alat Bantu' : 'Tools'}</span>
                  <ArrowRight className="h-4 w-4 text-[var(--v2-text-secondary)]" aria-hidden="true" />
                </button>
                <div className="mt-0.5 space-y-0.5 pl-2">
                  <button
                    type="button"
                    onClick={() => onOpenSmartPrompt()}
                    aria-current={route.view === 'smart-prompt' ? 'page' : undefined}
                    className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-[14px] transition-colors ${
                      route.view === 'smart-prompt'
                        ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                        : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                    }`}
                  >
                    <Wand2 className="h-4 w-4 text-[var(--v2-brand)]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Buat Instruksi AI Sendiri' : 'Build Your Own AI Instruction'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCheatPoint('text')}
                    aria-current={route.view === 'cheat-point' ? 'page' : undefined}
                    className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-[14px] transition-colors ${
                      route.view === 'cheat-point'
                        ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                        : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                    }`}
                  >
                    <Sparkles className="h-4 w-4 text-[var(--v2-brand)]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Pintasan AI' : 'AI Shortcuts'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenUtility('tts')}
                    aria-current={
                      route.view === 'utility' && route.utilityId === 'tts'
                        ? 'page'
                        : undefined
                    }
                    className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-[14px] transition-colors ${
                      route.view === 'utility' && route.utilityId === 'tts'
                        ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                        : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                    }`}
                  >
                    <Volume2 className="h-4 w-4 text-[var(--v2-brand)]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Ubah Teks Menjadi Suara' : 'Text to Speech'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenUtility('case-converter')}
                    aria-current={
                      route.view === 'utility' &&
                      route.utilityId === 'case-converter'
                        ? 'page'
                        : undefined
                    }
                    className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-[14px] transition-colors ${
                      route.view === 'utility' &&
                      route.utilityId === 'case-converter'
                        ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                        : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                    }`}
                  >
                    <CaseSensitive className="h-4 w-4 text-[var(--v2-brand)]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Pengubah Format Teks' : 'Text Format Converter'}</span>
                  </button>
                </div>
              </div>
            </nav>

            <div className="mt-4 border-t border-[var(--v2-border)] pt-4">
              <p className="mb-2 px-3.5 text-[12px] font-semibold text-[var(--v2-text-secondary)]">
                {lang === 'id' ? 'Informasi & Dukungan' : 'Resources & Support'}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {V2_SECONDARY_NAV.map((sec) => {
                  const isSecActive =
                    (sec.id === 'produk-digital' && route.view === 'digital-products') ||
                    (sec.id === 'faq' && route.view === 'faq') ||
                    (sec.id === 'kritik-saran' && route.view === 'feedback') ||
                    (sec.id === 'donasi' && route.view === 'donation');
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-current={isSecActive ? 'page' : undefined}
                      onClick={() => handleSecondaryClick(sec.id)}
                      className={`min-h-[44px] rounded-lg px-3.5 py-2 text-left text-[14px] transition-colors ${
                        isSecActive
                          ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                          : 'font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)]'
                      }`}
                    >
                      {lang === 'id' ? sec.labelId : sec.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? 'Pencarian PolaAI' : 'Search PolaAI'}
          data-testid="v2-global-search-modal"
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/55 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="animate-modal-bounce w-full max-w-[640px] overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--v2-border)] px-4 py-3.5">
              <Search
                className="h-5 w-5 shrink-0 text-[var(--v2-text-secondary)]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                role="searchbox"
                aria-label={
                  lang === 'id'
                    ? 'Cari panduan, materi belajar, atau alat bantu PolaAI'
                    : 'Search PolaAI guides, learning topics, or tools'
                }
                data-testid="v2-global-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  const total = groupedSearch.flatVisibleItems.length;
                  if (e.key === 'ArrowDown' && total > 0) {
                    e.preventDefault();
                    setActiveSearchIndex((prev) => (prev + 1) % total);
                  } else if (e.key === 'ArrowUp' && total > 0) {
                    e.preventDefault();
                    setActiveSearchIndex((prev) => (prev - 1 + total) % total);
                  } else if (e.key === 'Enter' && total > 0) {
                    e.preventDefault();
                    const picked =
                      groupedSearch.flatVisibleItems[activeSearchIndex] ??
                      groupedSearch.flatVisibleItems[0];
                    if (picked) handleChooseSearchResult(picked.result);
                  }
                }}
                placeholder={
                  lang === 'id'
                    ? 'Apa yang ingin kamu kerjakan? (mis. poster, edit foto, laporan...)'
                    : 'What do you want to work on? (e.g. poster, photo edit, report...)'
                }
                className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label={lang === 'id' ? 'Hapus pencarian' : 'Clear search'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                className="rounded-lg border border-[var(--v2-border)] px-2.5 py-1 text-[12px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[420px] overflow-y-auto p-3">
              {searchQuery.trim().length === 0 ? (
                <div className="p-2">
                  <p className="text-[12px] font-semibold text-[var(--v2-text-secondary)]">
                    {lang === 'id'
                      ? 'Coba cari berdasarkan kebutuhan atau kode pintasan:'
                      : 'Try searching by goal or shortcut code:'}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {(PHASE5_SEARCH_SUGGESTIONS[lang] ?? SEARCH_QUICK_GOALS[lang]).map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => {
                          setSearchQuery(goal);
                          searchInputRef.current?.focus();
                        }}
                        className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[13px] font-medium text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <V2GroupedSearchResults
                  query={searchQuery}
                  lang={lang}
                  sections={groupedSearch.sections}
                  totalCount={groupedSearch.totalCount}
                  activeIndex={activeSearchIndex}
                  expandedGroups={expandedSearchGroups}
                  onToggleExpandGroup={handleToggleExpandSearchGroup}
                  onSelect={handleChooseSearchResult}
                  onApplySuggestion={(suggestion) => {
                    setSearchQuery(suggestion);
                    searchInputRef.current?.focus();
                  }}
                  testIdPrefix="v2-modal-search"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
