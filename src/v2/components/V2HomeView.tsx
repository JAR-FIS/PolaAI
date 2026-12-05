import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  PackageOpen,
  Search,
  Wand2,
  X,
} from 'lucide-react';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../../data/playbooks';
import { searchWorkspace } from '../../utils/promptParser';
import {
  translateDifficulty,
  translateEstimatedTime,
  translateGuideSummary,
} from '../../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  CategoryId,
  GlobalSearchResult,
  PustakaSectionId,
  SmartPromptCategoryId,
} from '../../types/playbook';
import { getV2FeaturedGuides } from '../navigationMap';
import { groupGlobalSearchResults } from '../phase5SearchHelpers';
import { V2GroupedSearchResults } from './V2GroupedSearchResults';

interface V2HomeViewProps {
  lang: AppLanguage;
  onOpenCatalog: () => void;
  onOpenPustaka: (section?: PustakaSectionId, tutorialId?: string) => void;
  onOpenSmartPrompt: (preset?: SmartPromptCategoryId) => void;
  onOpenCheatPoint: (tab?: 'visual' | 'text', query?: string) => void;
  onOpenGuide: (
    subCategoryId: CategoryId,
    guideId: string,
    sampleId?: string,
    promptId?: string
  ) => void;
  onOpenDigitalProducts: () => void;
  onSelectSearchResult: (result: GlobalSearchResult) => void;
}

const SEARCH_EXAMPLES = {
  id: ['Vibe Coding', 'poster promosi', 'edit foto', 'laporan keuangan', 'video animasi'],
  en: ['Vibe Coding', 'promo poster', 'edit photo', 'financial report', 'animated video'],
};

export function V2HomeView({
  lang,
  onOpenCatalog,
  onOpenPustaka,
  onOpenSmartPrompt,
  onOpenCheatPoint,
  onOpenGuide,
  onOpenDigitalProducts,
  onSelectSearchResult,
}: V2HomeViewProps) {
  const [query, setQuery] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const featuredGuides = useMemo(() => getV2FeaturedGuides(), []);

  const rawSearchResults = useMemo(
    () => searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, query),
    [query]
  );

  const groupedSearch = useMemo(
    () =>
      groupGlobalSearchResults(rawSearchResults, lang, {
        maxPerGroup: 3,
        query,
      }),
    [rawSearchResults, lang, query]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, lang]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setResultsOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResultsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const pathways = useMemo(
    () => [
      {
        id: 'baru-mengenal-ai',
        icon: BookOpen,
        title: lang === 'id' ? 'Baru Mengenal AI' : 'New to AI',
        description:
          lang === 'id'
            ? 'Pelajari dasar cara kerja AI, tutorial bertahap, dan istilah penting dengan bahasa sederhana.'
            : 'Learn how AI works, step-by-step tutorials, and key terms in plain language.',
        actionLabel: lang === 'id' ? 'Mulai di Belajar AI' : 'Start in Learn AI',
        onClick: () => onOpenPustaka('hub'),
      },
      {
        id: 'punya-pekerjaan',
        icon: Briefcase,
        title: lang === 'id' ? 'Punya Pekerjaan' : 'Have a Task to Finish',
        description:
          lang === 'id'
            ? 'Pilih panduan langkah demi langkah untuk membuat poster, video, laporan, presentasi, hingga aplikasi.'
            : 'Pick step-by-step guides for posters, videos, reports, presentations, and apps.',
        actionLabel: lang === 'id' ? 'Jelajahi Katalog Panduan' : 'Explore Guide Catalog',
        onClick: onOpenCatalog,
      },
      {
        id: 'butuh-instruksi-ai',
        icon: Wand2,
        title: lang === 'id' ? 'Butuh Instruksi AI' : 'Need an AI Instruction',
        description:
          lang === 'id'
            ? 'Susun instruksi rapi lewat Penyusun Instruksi AI atau salin pintasan cepat siap pakai.'
            : 'Build clear instructions with AI Instruction Builder or copy ready-to-use shortcuts.',
        actionLabel:
          lang === 'id' ? 'Buka Penyusun Instruksi AI' : 'Open AI Instruction Builder',
        onClick: () => onOpenSmartPrompt(),
        secondaryLabel:
          lang === 'id' ? 'Atau buka Pintasan AI' : 'Or browse AI Shortcuts',
        onSecondaryClick: () => onOpenCheatPoint('text'),
      },
    ],
    [lang, onOpenCatalog, onOpenCheatPoint, onOpenPustaka, onOpenSmartPrompt]
  );

  const howItWorksSteps = useMemo(
    () => [
      {
        number: '01',
        title: lang === 'id' ? 'Pilih tujuan' : 'Pick your goal',
        description:
          lang === 'id'
            ? 'Cari pekerjaan yang ingin diselesaikan atau mulai dari salah satu jalur di atas.'
            : 'Search for the task you want to finish or start from one of the three paths above.',
      },
      {
        number: '02',
        title: lang === 'id' ? 'Ikuti panduan' : 'Follow the guide',
        description:
          lang === 'id'
            ? 'Baca urutan langkah singkatnya, isi detail kebutuhanmu, lalu salin instruksi siap pakai.'
            : 'Follow the short steps, fill in your own details, and copy the ready-to-use instruction.',
      },
      {
        number: '03',
        title:
          lang === 'id'
            ? 'Gunakan AI eksternal dan periksa hasil'
            : 'Use your external AI and verify results',
        description:
          lang === 'id'
            ? 'Tempel instruksi ke aplikasi AI pilihanmu seperti ChatGPT, Gemini, atau Claude, lalu cek hasilnya dengan catatan periksa.'
            : 'Paste the instruction into ChatGPT, Gemini, Claude, or your chosen AI app, then review the output.',
      },
    ],
    [lang]
  );

  const handleChooseSearchResult = (item: GlobalSearchResult) => {
    setResultsOpen(false);
    setQuery('');
    onSelectSearchResult(item);
  };

  return (
    <main
      data-testid="v2-home-page"
      className="mx-auto w-full max-w-[1040px] flex-1 px-4 sm:px-6 lg:px-8"
    >
      {/* Hero + Positioning + Goal-Based Search */}
      <section
        aria-labelledby="v2-hero-heading"
        className="mx-auto max-w-[740px] pt-12 pb-12 text-center sm:pt-20 sm:pb-16"
      >
        <h1
          id="v2-hero-heading"
          className="text-balance text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--v2-text)] sm:text-[42px] lg:text-[48px]"
        >
          {lang === 'id'
            ? 'Bekerja dengan AI, kini lebih mudah.'
            : 'Working with AI, made simpler.'}
        </h1>

        <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[17px]">
          {lang === 'id'
            ? 'PolaAI adalah panduan praktis untuk merancang, memahami, menjalankan, dan memeriksa hasil kerja dengan AI — gratis dan tanpa perlu akun.'
            : 'PolaAI is a practical guide to plan, understand, run, and check your work with AI — free to use with no account needed.'}
        </p>

        {/* Goal-Based Search */}
        <div
          ref={searchContainerRef}
          className="relative mx-auto mt-8 max-w-[620px] text-left"
        >
          <label htmlFor="v2-home-search" className="sr-only">
            {lang === 'id'
              ? 'Apa yang ingin kamu kerjakan?'
              : 'What do you want to work on?'}
          </label>
          <div className="flex h-14 items-center gap-2 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] pl-4 pr-2 transition-colors focus-within:border-[var(--v2-action)] focus-within:ring-4 focus-within:ring-[#6D42C7]/12">
            <Search
              className="h-5 w-5 shrink-0 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="v2-home-search"
              data-testid="v2-home-search-input"
              type="text"
              role="searchbox"
              inputMode="search"
              value={query}
              onFocus={() => setResultsOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setResultsOpen(true);
              }}
              onKeyDown={(e) => {
                const total = groupedSearch.flatVisibleItems.length;
                if (e.key === 'ArrowDown' && total > 0) {
                  e.preventDefault();
                  setResultsOpen(true);
                  setActiveIndex((prev) => (prev + 1) % total);
                } else if (e.key === 'ArrowUp' && total > 0) {
                  e.preventDefault();
                  setResultsOpen(true);
                  setActiveIndex((prev) => (prev - 1 + total) % total);
                } else if (e.key === 'Enter' && total > 0) {
                  e.preventDefault();
                  const picked =
                    groupedSearch.flatVisibleItems[activeIndex] ??
                    groupedSearch.flatVisibleItems[0];
                  if (picked) handleChooseSearchResult(picked.result);
                }
              }}
              placeholder={
                lang === 'id'
                  ? 'Apa yang ingin kamu kerjakan?'
                  : 'What do you want to work on?'
              }
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label={lang === 'id' ? 'Hapus pencarian' : 'Clear search'}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (groupedSearch.flatVisibleItems.length > 0) {
                  const picked =
                    groupedSearch.flatVisibleItems[activeIndex] ??
                    groupedSearch.flatVisibleItems[0];
                  if (picked) handleChooseSearchResult(picked.result);
                } else {
                  setResultsOpen(true);
                  searchInputRef.current?.focus();
                }
              }}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-action)] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
            >
              {lang === 'id' ? 'Cari' : 'Search'}
            </button>
          </div>

          {/* Quiet text suggestions including Vibe Coding with beginner-friendly label */}
          <div className="mt-3 flex flex-col items-center gap-1.5 text-[13px] text-[var(--v2-text-secondary)]">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>{lang === 'id' ? 'Coba cari:' : 'Try:'}</span>
              {SEARCH_EXAMPLES[lang].map((example, idx) => (
                <span key={example} className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    data-testid={
                      example === 'Vibe Coding'
                        ? 'v2-home-search-example-vibe-coding'
                        : undefined
                    }
                    onClick={() => {
                      setQuery(example);
                      setResultsOpen(true);
                      searchInputRef.current?.focus();
                    }}
                    className={`underline decoration-[var(--v2-border)] underline-offset-4 transition-colors hover:text-[var(--v2-brand)] hover:decoration-[var(--v2-brand)] cursor-pointer ${
                      example === 'Vibe Coding'
                        ? 'font-medium text-[var(--v2-text)]'
                        : ''
                    }`}
                  >
                    {example}
                  </button>
                  {idx < SEARCH_EXAMPLES[lang].length - 1 && (
                    <span aria-hidden="true" className="opacity-50">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="text-[12px] text-[var(--v2-text-secondary)]/90">
              <button
                type="button"
                data-testid="v2-home-vibe-coding-hint"
                onClick={() => {
                  setQuery('Vibe Coding');
                  setResultsOpen(true);
                  searchInputRef.current?.focus();
                }}
                className="transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
              >
                <span className="font-semibold text-[var(--v2-text)]">
                  Vibe Coding
                </span>
                <span>
                  {lang === 'id'
                    ? ' — Membuat website & aplikasi dengan AI'
                    : ' — Build websites & apps with AI'}
                </span>
              </button>
            </p>
          </div>

          {/* Live Grouped Search Results Dropdown */}
          {resultsOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label={lang === 'id' ? 'Hasil pencarian' : 'Search results'}
              data-testid="v2-home-search-results"
              className="absolute inset-x-0 top-[62px] z-20 max-h-[380px] overflow-y-auto rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-2.5 shadow-lg"
            >
              <V2GroupedSearchResults
                query={query}
                lang={lang}
                sections={groupedSearch.sections}
                totalCount={groupedSearch.totalCount}
                activeIndex={activeIndex}
                onSelect={handleChooseSearchResult}
                onApplySuggestion={(suggestion) => {
                  setQuery(suggestion);
                  setResultsOpen(true);
                  searchInputRef.current?.focus();
                }}
                testIdPrefix="v2-home-search"
              />
            </div>
          )}
        </div>
      </section>

      {/* Three Usage Pathways */}
      <section aria-labelledby="v2-pathways-heading" className="pb-16 sm:pb-20">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="v2-pathways-heading"
            className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[22px]"
          >
            {lang === 'id'
              ? 'Mulai sesuai kebutuhanmu'
              : 'Start based on what you need'}
          </h2>
          <p className="text-[14px] text-[var(--v2-text-secondary)]">
            {lang === 'id'
              ? 'Pilih satu jalur agar tidak bingung harus mulai dari mana.'
              : 'Pick one path so you know exactly where to begin.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pathways.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <div
                key={pathway.id}
                data-testid={`v2-pathway-${pathway.id}`}
                className="flex h-full flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 transition-colors hover:border-[var(--v2-action)]/45"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[18px] font-semibold text-[var(--v2-text)]">
                    {pathway.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col items-start gap-2">
                  <button
                    type="button"
                    onClick={pathway.onClick}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    <span>{pathway.actionLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  {pathway.secondaryLabel && pathway.onSecondaryClick && (
                    <button
                      type="button"
                      onClick={pathway.onSecondaryClick}
                      className="text-[13px] font-medium text-[var(--v2-text-secondary)] underline decoration-[var(--v2-border)] underline-offset-4 transition-colors hover:text-[var(--v2-text)] cursor-pointer"
                    >
                      {pathway.secondaryLabel}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How PolaAI Works */}
      <section
        aria-labelledby="v2-how-heading"
        className="border-t border-[var(--v2-border)] py-16 sm:py-20"
      >
        <div className="max-w-[640px]">
          <h2
            id="v2-how-heading"
            className="text-[22px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[26px]"
          >
            {lang === 'id' ? 'Cara kerja PolaAI' : 'How PolaAI works'}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
            {lang === 'id'
              ? 'PolaAI tidak menggantikan aplikasi AI pilihanmu. PolaAI membantu kamu bekerja lebih terarah dalam tiga langkah sederhana.'
              : 'PolaAI does not replace your AI app. It helps you work with clear structure in three simple steps.'}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {howItWorksSteps.map((step) => (
            <li key={step.number} className="space-y-2.5">
              <div className="font-mono text-[13px] font-semibold text-[var(--v2-brand)] tabular-nums">
                {step.number}
              </div>
              <h3 className="text-[18px] font-semibold leading-snug text-[var(--v2-text)]">
                {step.title}
              </h3>
              <p className="text-[15px] leading-[1.65] text-[var(--v2-text-secondary)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Max 3 Featured Guides */}
      <section
        aria-labelledby="v2-featured-heading"
        className="border-t border-[var(--v2-border)] py-16 sm:py-20"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="v2-featured-heading"
              className="text-[22px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[26px]"
            >
              {lang === 'id' ? 'Panduan pilihan' : 'Featured guides'}
            </h2>
            <p className="mt-1.5 text-[15px] text-[var(--v2-text-secondary)]">
              {lang === 'id'
                ? 'Tiga panduan praktis yang bisa langsung kamu coba hari ini.'
                : 'Three practical guides you can try right away today.'}
            </p>
          </div>
          <button
            type="button"
            data-testid="v2-featured-all-guides-btn"
            onClick={onOpenCatalog}
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span>
              {lang === 'id' ? 'Lihat semua panduan' : 'Browse all guides'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          data-testid="v2-featured-guides-grid"
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {featuredGuides.map((item) => {
            const copy = translateGuideSummary(item.guide, lang);
            const difficulty = translateDifficulty(item.guide.difficulty, lang);
            const estTime = translateEstimatedTime(
              item.guide.estimatedTime,
              lang
            );

            return (
              <article
                key={item.guideId}
                className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 transition-colors hover:border-[var(--v2-action)]/45"
              >
                <div>
                  <p className="text-[13px] font-medium text-[var(--v2-text-secondary)]">
                    <span>
                      {lang === 'id' ? item.goalLabelId : item.goalLabelEn}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{difficulty}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{estTime}</span>
                  </p>

                  <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[var(--v2-text)]">
                    {copy.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
                    {copy.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--v2-border)] pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenGuide(item.subCategoryId, item.guideId)}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    <span>
                      {lang === 'id' ? 'Buka panduan' : 'Open guide'}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Phase 6A: Compact Digital Products Highlight (after Featured Guides, before Footer) */}
      <section
        aria-labelledby="v2-home-digital-products-heading"
        data-testid="v2-home-digital-products-section"
        className="border-t border-[var(--v2-border)] py-14 sm:py-16"
      >
        <div className="flex flex-col gap-5 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
              <PackageOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h2
                id="v2-home-digital-products-heading"
                className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[22px]"
              >
                {lang === 'id'
                  ? 'Jelajahi 999++ Produk Digital'
                  : 'Explore 999++ Digital Products'}
              </h2>
              <p className="max-w-[540px] text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
                {lang === 'id'
                  ? 'Temukan berbagai koleksi produk digital gratis yang dapat membantu kebutuhan dan pekerjaanmu.'
                  : 'Discover a curated collection of free digital products to support your needs and daily work.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="v2-home-digital-products-cta"
            onClick={onOpenDigitalProducts}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[var(--v2-action)] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] sm:self-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
          >
            <span>
              {lang === 'id' ? 'Lihat Produk Digital' : 'View Digital Products'}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
