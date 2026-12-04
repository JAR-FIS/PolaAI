import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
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
import type { AppLanguage, GlobalSearchResult } from '../../types/playbook';
import {
  getV2FeaturedGuides,
  type V2PreviewSection,
} from '../navigationMap';

interface V2HomePrototypeProps {
  lang: AppLanguage;
  focusSearchSignal: number;
  onOpenSection: (section: V2PreviewSection) => void;
  onOpenBaselineHash: (hash: string) => void;
  onOpenGuidePreview: (caseId: string) => void;
}

const SEARCH_EXAMPLES = {
  id: ['poster promosi', 'edit foto', 'laporan keuangan', 'video animasi'],
  en: ['promo poster', 'edit photo', 'financial report', 'animated video'],
};

function resolveSearchResultHash(result: GlobalSearchResult): string {
  if (result.type === 'shortcut' && result.shortcutTab === 'text') {
    return result.shortcutQuery
      ? `#/cheat-point/teks?q=${encodeURIComponent(result.shortcutQuery)}`
      : '#/cheat-point/teks';
  }
  if (result.type === 'shortcut') return '#/cheat-point';
  if (result.type === 'smart-prompt') {
    return result.smartCategory
      ? `#/smart-prompt/${encodeURIComponent(result.smartCategory)}`
      : '#/smart-prompt';
  }
  if (result.type === 'tutorial') {
    return result.tutorialId
      ? `#/pustaka/tutorial/${encodeURIComponent(result.tutorialId)}`
      : '#/pustaka';
  }
  if (result.type === 'repository') return '#/pustaka/repo';
  if (result.type === 'skill') return '#/pustaka/skills';
  if (result.type === 'utility' && result.utilityId) {
    return `#/tools/${encodeURIComponent(result.utilityId)}`;
  }
  if (result.type === 'subcategory' && result.subCategoryId) {
    return `#/sub/${encodeURIComponent(result.subCategoryId)}`;
  }
  if (result.subCategoryId && result.guideId) {
    const base = `#/panduan/${encodeURIComponent(result.subCategoryId)}/${encodeURIComponent(result.guideId)}`;
    return result.promptId
      ? `${base}?prompt=${encodeURIComponent(result.promptId)}`
      : base;
  }
  return '#/';
}

export function V2HomePrototype({
  lang,
  focusSearchSignal,
  onOpenSection,
  onOpenBaselineHash,
  onOpenGuidePreview,
}: V2HomePrototypeProps) {
  const [query, setQuery] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const featuredGuides = useMemo(() => getV2FeaturedGuides(), []);

  const searchResults = useMemo(
    () => searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, query),
    [query]
  );

  useEffect(() => {
    if (focusSearchSignal > 0) {
      searchInputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      searchInputRef.current?.focus();
      setResultsOpen(true);
    }
  }, [focusSearchSignal]);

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
        onClick: () => onOpenBaselineHash('#/pustaka'),
      },
      {
        id: 'punya-pekerjaan',
        icon: Briefcase,
        title: lang === 'id' ? 'Punya Pekerjaan' : 'Have a Task to Finish',
        description:
          lang === 'id'
            ? 'Pilih panduan langkah demi langkah untuk membuat poster, video, laporan, hingga aplikasi.'
            : 'Pick step-by-step playbooks for posters, videos, reports, and apps.',
        actionLabel: lang === 'id' ? 'Lihat contoh panduan' : 'Explore guide layout',
        onClick: () => onOpenSection('panduan'),
      },
      {
        id: 'butuh-instruksi-ai',
        icon: Wand2,
        title: lang === 'id' ? 'Butuh Instruksi AI' : 'Need an AI Instruction',
        description:
          lang === 'id'
            ? 'Susun instruksi rapi lewat Kompilasi Smart Prompt atau salin pintasan cepat siap pakai.'
            : 'Draft clear instructions with Smart Prompt Composer or copy quick shortcuts.',
        actionLabel:
          lang === 'id' ? 'Buka Kompilasi Smart Prompt' : 'Open Smart Prompt',
        onClick: () => onOpenBaselineHash('#/smart-prompt'),
      },
    ],
    [lang, onOpenBaselineHash, onOpenSection]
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
            ? 'Tempel instruksi ke aplikasi AI pilihanmu seperti ChatGPT, Gemini, atau Claude, lalu cek hasilnya dengan daftar periksa.'
            : 'Paste the instruction into ChatGPT, Gemini, Claude, or your chosen AI app, then check the output.',
      },
    ],
    [lang]
  );

  const handleChooseSearchResult = (item: GlobalSearchResult) => {
    setResultsOpen(false);
    setQuery('');
    onOpenBaselineHash(resolveSearchResultHash(item));
  };

  return (
    <main className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
      {/* Section 2, 3, 4: Hero Headline + Short Description + Goal-First Search */}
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

        {/* Goal Search */}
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
                if (e.key === 'Enter' && searchResults.length > 0) {
                  e.preventDefault();
                  handleChooseSearchResult(searchResults[0]);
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
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (searchResults.length > 0) {
                  handleChooseSearchResult(searchResults[0]);
                } else {
                  setResultsOpen(true);
                  searchInputRef.current?.focus();
                }
              }}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-action)] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
            >
              {lang === 'id' ? 'Cari' : 'Search'}
            </button>
          </div>

          {/* Quiet text suggestions (zero pill clutter) */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] text-[var(--v2-text-secondary)]">
            <span>{lang === 'id' ? 'Coba cari:' : 'Try:'}</span>
            {SEARCH_EXAMPLES[lang].map((example, idx) => (
              <span key={example} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuery(example);
                    setResultsOpen(true);
                    searchInputRef.current?.focus();
                  }}
                  className="underline decoration-[var(--v2-border)] underline-offset-4 transition-colors hover:text-[var(--v2-brand)] hover:decoration-[var(--v2-brand)]"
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

          {/* Live Search Results Dropdown (wired to real baseline searchWorkspace) */}
          {resultsOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label={lang === 'id' ? 'Hasil pencarian' : 'Search results'}
              data-testid="v2-home-search-results"
              className="absolute inset-x-0 top-[62px] z-20 max-h-[340px] overflow-y-auto rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-2 shadow-lg"
            >
              {searchResults.length === 0 ? (
                <div className="px-4 py-6 text-center">
                  <p className="text-[14px] font-medium text-[var(--v2-text)]">
                    {lang === 'id'
                      ? `Belum ada hasil untuk "${query}".`
                      : `No results found for "${query}".`}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--v2-text-secondary)]">
                    {lang === 'id'
                      ? 'Coba kata lebih umum seperti poster, foto, laporan, atau video.'
                      : 'Try broader words like poster, photo, report, or video.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[var(--v2-border)]">
                  <div className="px-3 py-1.5 text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
                    {lang === 'id'
                      ? `${searchResults.length} hasil ditemukan — pilih untuk membuka`
                      : `${searchResults.length} results found — select to open`}
                  </div>
                  {searchResults.slice(0, 7).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={false}
                      onClick={() => handleChooseSearchResult(item)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[var(--v2-soft-accent)]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[var(--v2-text)]">
                          {item.title}
                        </p>
                        <p className="truncate text-[12px] text-[var(--v2-text-secondary)]">
                          {item.categoryTitle} · {item.pillarTitle}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Tiga Jalur (Baru Mengenal AI, Punya Pekerjaan, Butuh Instruksi AI) */}
      <section
        aria-labelledby="v2-pathways-heading"
        className="pb-16 sm:pb-20"
      >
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
              <button
                key={pathway.id}
                type="button"
                onClick={pathway.onClick}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 text-left transition-colors hover:border-[var(--v2-action)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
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

                <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)]">
                  <span>{pathway.actionLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 6: Cara Kerja PolaAI (3 Clean Editorial Steps) */}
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

      {/* Section 7: Maksimal Tiga Panduan Pilihan (Real Data from PLAYBOOK_CATEGORIES) */}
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
                ? 'Tiga contoh panduan populer yang bisa langsung kamu coba hari ini.'
                : 'Three practical guides you can try right away today.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSection('panduan')}
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span>
              {lang === 'id'
                ? 'Lihat arah halaman panduan'
                : 'Preview guide layout direction'}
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
            const previewCaseId =
              item.guideId === 'copywriting-marketing'
                ? 'without-sample-many-prompts'
                : item.guideId === 'reels-promosi-produk'
                  ? 'with-sample-multi-pathway'
                  : null;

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

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-4 text-[13px]">
                  <button
                    type="button"
                    onClick={() => {
                      if (previewCaseId) {
                        onOpenGuidePreview(previewCaseId);
                      } else {
                        onOpenBaselineHash(
                          `#/panduan/${encodeURIComponent(item.subCategoryId)}/${encodeURIComponent(item.guideId)}`
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    <span>
                      {previewCaseId
                        ? lang === 'id'
                          ? 'Lihat pratinjau layout'
                          : 'Preview v2 layout'
                        : lang === 'id'
                          ? 'Buka panduan asli'
                          : 'Open original guide'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {previewCaseId && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBaselineHash(
                          `#/panduan/${encodeURIComponent(item.subCategoryId)}/${encodeURIComponent(item.guideId)}`
                        )
                      }
                      className="text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)]"
                    >
                      {lang === 'id' ? 'Versi v1.5.8' : 'v1.5.8'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
