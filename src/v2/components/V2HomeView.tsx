import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  PackageOpen,
  Search,
  X,
} from 'lucide-react';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../../data/playbooks';
import { searchWorkspace } from '../../utils/promptParser';
import { translateGuideSummary } from '../../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  CategoryId,
  GlobalSearchResult,
  PustakaSectionId,
  SmartPromptCategoryId,
} from '../../types/playbook';
import { getV2FeaturedGuides } from '../navigationMap';
import {
  groupGlobalSearchResults,
  type V2SearchGroupId,
} from '../phase5SearchHelpers';
import { getTutorialVideoById } from '../tutorialVideos';
import { V2GroupedSearchResults } from './V2GroupedSearchResults';
import {
  V2VideoTutorialModal,
  V2VideoTutorialTrigger,
} from './V2VideoTutorialModal';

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
  id: ['vibe coding', 'buat poster', 'tulis caption', 'edit foto', 'buat video'],
  en: ['vibe coding', 'create poster', 'write caption', 'edit photo', 'create video'],
};

export function V2HomeView({
  lang,
  onOpenCatalog,
  onOpenPustaka,
  onOpenGuide,
  onOpenDigitalProducts,
  onSelectSearchResult,
}: V2HomeViewProps) {
  const [query, setQuery] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedSearchGroups, setExpandedSearchGroups] = useState<
    Set<V2SearchGroupId>
  >(() => new Set());
  const [overviewVideoOpen, setOverviewVideoOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const overviewVideo = useMemo(() => getTutorialVideoById('polaai-overview'), []);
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
        expandedGroups: expandedSearchGroups,
      }),
    [rawSearchResults, lang, query, expandedSearchGroups]
  );

  useEffect(() => {
    setActiveIndex(0);
    setExpandedSearchGroups(new Set());
  }, [query, lang]);

  const handleToggleExpandSearchGroup = (groupId: V2SearchGroupId) => {
    setExpandedSearchGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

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

  const howToUseSteps = useMemo(
    () => [
      {
        number: '01',
        title: lang === 'id' ? 'Pilih pekerjaan' : 'Choose your task',
        description:
          lang === 'id'
            ? 'Cari pekerjaan yang ingin kamu selesaikan atau pilih dari daftar Master Prompt.'
            : 'Search for the task you want to complete or browse the Master Prompt list.',
      },
      {
        number: '02',
        title:
          lang === 'id'
            ? 'Isi kebutuhan dan salin instruksi'
            : 'Fill your needs and copy the instruction',
        description:
          lang === 'id'
            ? 'Lengkapi detail pekerjaanmu pada formulir singkat, lalu salin instruksi yang sudah siap dipakai.'
            : 'Fill in your specific details in the short form, then copy the ready-to-use instruction.',
      },
      {
        number: '03',
        title:
          lang === 'id'
            ? 'Gunakan di aplikasi AI dan periksa hasilnya'
            : 'Use in your AI app and review the output',
        description:
          lang === 'id'
            ? 'Tempel instruksi ke aplikasi AI pilihanmu seperti ChatGPT, Gemini, atau Claude, lalu periksa hasilnya sebelum digunakan.'
            : 'Paste the instruction into ChatGPT, Gemini, Claude, or another AI app, then check the result before using it.',
      },
    ],
    [lang]
  );

  const keyBenefits = useMemo(
    () =>
      lang === 'id'
        ? [
            'Membantu AI memahami tujuan, konteks, dan kebutuhanmu sebelum mulai bekerja.',
            'Mendorong AI memberi saran atau pilihan lain saat ada arah yang lebih baik.',
            'Mendorong AI melakukan riset atau pemeriksaan informasi jika diperlukan.',
            'Kamu tetap memegang kendali penuh atas setiap keputusan dan hasil akhirnya.',
          ]
        : [
            'Helps AI understand your goal, context, and requirements before starting work.',
            'Encourages AI to suggest better options or clearer directions when relevant.',
            'Encourages AI to research or verify information whenever needed.',
            'Keeps you fully in control of every decision and final outcome.',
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
      {/* A. Clean Hero & Search */}
      <section
        aria-labelledby="v2-hero-heading"
        data-testid="v2-home-hero"
        className="mx-auto max-w-[720px] pt-14 pb-16 text-center sm:pt-24 sm:pb-20"
      >
        <h1
          id="v2-hero-heading"
          className="text-balance text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--v2-text)] sm:text-[44px] lg:text-[48px]"
        >
          {lang === 'id'
            ? 'Bekerja dengan AI, kini lebih mudah.'
            : 'Working with AI, made simpler.'}
        </h1>

        <p className="mx-auto mt-5 max-w-[580px] text-[16px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[17px]">
          {lang === 'id'
            ? 'Temukan Master Prompt siap pakai dan panduan bekerja dengan AI sesuai kebutuhanmu.'
            : 'Find ready-to-use Master Prompts and practical guides to work with AI for your needs.'}
        </p>

        {/* Primary Action: Search */}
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

          {/* Uniform lowercase clickable search examples */}
          <div
            data-testid="v2-home-search-examples"
            className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-[13px] font-normal text-[var(--v2-text-secondary)]"
          >
            <span>{lang === 'id' ? 'Contoh:' : 'Try:'}</span>
            {SEARCH_EXAMPLES[lang].map((example, idx) => (
              <span key={example} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  data-testid={
                    example === 'vibe coding'
                      ? 'v2-home-search-example-vibe-coding'
                      : `v2-home-search-example-${idx}`
                  }
                  onClick={() => {
                    setQuery(example);
                    setResultsOpen(true);
                    searchInputRef.current?.focus();
                  }}
                  className="text-[13px] font-normal text-[var(--v2-text-secondary)] underline decoration-[var(--v2-border)] underline-offset-4 transition-colors hover:text-[var(--v2-brand)] hover:decoration-[var(--v2-brand)] cursor-pointer"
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
                expandedGroups={expandedSearchGroups}
                onToggleExpandGroup={handleToggleExpandSearchGroup}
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

      {/* B. Cara menggunakan PolaAI */}
      <section
        aria-labelledby="v2-how-heading"
        data-testid="v2-home-how-it-works"
        className="border-t border-[var(--v2-border)] py-14 sm:py-16"
      >
        <div className="max-w-[640px]">
          <h2
            id="v2-how-heading"
            className="text-[22px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[26px]"
          >
            {lang === 'id' ? 'Cara menggunakan PolaAI' : 'How to use PolaAI'}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {lang === 'id'
              ? 'PolaAI menyiapkan instruksi siap pakai untuk kamu jalankan di aplikasi AI pilihanmu — bukan menggantikan aplikasi AI tersebut.'
              : 'PolaAI prepares ready-to-use instructions for you to run in your preferred AI app — it does not replace that AI app.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_200px] lg:items-start lg:gap-10">
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
            {howToUseSteps.map((step) => (
              <li key={step.number} className="space-y-2">
                <div className="font-mono text-[13px] font-semibold text-[var(--v2-brand)] tabular-nums">
                  {step.number}
                </div>
                <h3 className="text-[17px] font-semibold leading-snug text-[var(--v2-text)]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[var(--v2-text-secondary)]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="lg:pt-1">
            <V2VideoTutorialTrigger
              video={overviewVideo}
              lang={lang}
              variant="home-thumbnail"
              testId="v2-home-overview-video-trigger"
              onOpen={() => setOverviewVideoOpen(true)}
            />
          </div>
        </div>
      </section>

      {/* C. Pekerjaan pilihan */}
      <section
        aria-labelledby="v2-featured-heading"
        data-testid="v2-home-featured-tasks"
        className="border-t border-[var(--v2-border)] py-14 sm:py-16"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="v2-featured-heading"
              className="text-[22px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[26px]"
            >
              {lang === 'id' ? 'Pekerjaan pilihan' : 'Selected tasks'}
            </h2>
            <p className="mt-1.5 text-[15px] text-[var(--v2-text-secondary)]">
              {lang === 'id'
                ? 'Beberapa contoh pekerjaan sehari-hari yang bisa langsung kamu buka.'
                : 'A few everyday tasks you can open and try right away.'}
            </p>
          </div>
          <button
            type="button"
            data-testid="v2-featured-all-guides-btn"
            onClick={onOpenCatalog}
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span>
              {lang === 'id' ? 'Lihat semua Master Prompt' : 'Browse all Master Prompts'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          data-testid="v2-featured-guides-grid"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredGuides.map((item) => {
            const copy = translateGuideSummary(item.guide, lang);

            return (
              <article
                key={item.guideId}
                className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 transition-colors hover:border-[var(--v2-action)]/45 sm:p-6"
              >
                <div>
                  <p className="text-[12.5px] font-semibold text-[var(--v2-brand)]">
                    {lang === 'id' ? item.goalLabelId : item.goalLabelEn}
                  </p>

                  <h3 className="mt-2 text-[17px] font-semibold leading-snug text-[var(--v2-text)]">
                    {copy.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                    {copy.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--v2-border)]">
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-[14px]">
          <span className="flex items-center gap-2 text-[var(--v2-text-secondary)]">
            <BookOpen className="h-4 w-4 shrink-0 text-[var(--v2-brand)]" aria-hidden="true" />
            <span>
              {lang === 'id'
                ? 'Baru pertama kali memakai AI dan ingin paham dasarnya dulu?'
                : 'New to AI and want to learn the basics first?'}
            </span>
          </span>
          <button
            type="button"
            data-testid="v2-home-learn-ai-link"
            onClick={() => onOpenPustaka('hub')}
            className="inline-flex items-center gap-1 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
          >
            <span>{lang === 'id' ? 'Buka Belajar AI' : 'Open Learn AI'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* D. Manfaat utama PolaAI */}
      <section
        aria-labelledby="v2-benefits-heading"
        data-testid="v2-home-benefits"
        className="border-t border-[var(--v2-border)] py-14 sm:py-16"
      >
        <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 sm:p-8">
          <div className="max-w-[640px]">
            <h2
              id="v2-benefits-heading"
              className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[24px]"
            >
              {lang === 'id' ? 'Manfaat utama PolaAI' : 'Why use PolaAI'}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.65] text-[var(--v2-text-secondary)]">
              {lang === 'id'
                ? 'Setiap Master Prompt di PolaAI disusun agar AI bekerja bersama kamu secara lebih terarah, bukan sekadar menebak.'
                : 'Every Master Prompt in PolaAI is structured so AI collaborates with you clearly instead of guessing.'}
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {keyBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[var(--v2-text)]"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* E. Produk Digital (Supporting Info) */}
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

      <V2VideoTutorialModal
        open={overviewVideoOpen}
        video={overviewVideo}
        lang={lang}
        onClose={() => setOverviewVideoOpen(false)}
      />
    </main>
  );
}
