import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { translateDifficulty } from '../../../i18n/catalogTranslationsEn';
import type { AppLanguage, PustakaSectionId } from '../../../types/playbook';
import {
  getFeaturedPustakaTutorials,
  getPustakaPathways,
  searchPustakaHub,
  type PustakaLearningPathwayId,
} from '../../pustakaPhase3Helpers';
import { PustakaInlineText } from './PustakaInlineText';

interface PustakaLearningHubProps {
  lang: AppLanguage;
  onOpenSection: (section: PustakaSectionId, itemId?: string) => void;
  onOpenTutorial: (tutorialId: string) => void;
}

const PATHWAY_ICONS: Record<PustakaLearningPathwayId, typeof BookOpen> = {
  dasar: BookOpen,
  tutorial: Compass,
  repo: Wrench,
  skills: Cpu,
};

const QUICK_TOPICS = {
  id: ['Agent Skill', 'Remotion', 'n8n', 'LocalSend', 'Promaster'],
  en: ['Agent Skill', 'Remotion', 'n8n', 'LocalSend', 'Promaster'],
};

export function PustakaLearningHub({
  lang,
  onOpenSection,
  onOpenTutorial,
}: PustakaLearningHubProps) {
  const [query, setQuery] = useState('');

  const pathways = useMemo(() => getPustakaPathways(), []);
  const featuredTutorials = useMemo(() => getFeaturedPustakaTutorials(), []);
  const searchHits = useMemo(
    () => searchPustakaHub(query, lang),
    [query, lang]
  );

  const hasQuery = query.trim().length > 0;

  return (
    <div data-testid="pustaka-learning-hub" className="space-y-12 pb-6">
      {/* Learning Hub Hero + Search */}
      <section className="mx-auto max-w-[760px] pt-2 text-center">
        <p className="text-[13px] font-semibold tracking-wide text-[var(--v2-brand)]">
          {lang === 'en' ? 'PolaAI Practical Library' : 'Pustaka Praktis PolaAI'}
        </p>

        <h1 className="mt-3 text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--v2-text)] sm:text-[36px]">
          {lang === 'en'
            ? 'Learn AI the simple way.'
            : 'Belajar AI dengan cara yang mudah.'}
        </h1>

        <p className="mx-auto mt-3.5 max-w-[600px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
          {lang === 'en'
            ? 'Learn AI fundamentals, follow step-by-step tutorials, and find tools that support your work.'
            : 'Pelajari dasar-dasar AI, ikuti tutorial praktik, dan temukan alat yang membantu pekerjaanmu.'}
        </p>

        {/* Unified Learning Search */}
        <div className="mx-auto mt-7 max-w-[600px] text-left">
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 shadow-xs transition-colors focus-within:border-[var(--v2-action)] focus-within:ring-2 focus-within:ring-[var(--v2-action)]/20">
            <Search
              className="h-5 w-5 shrink-0 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="text"
              role="searchbox"
              data-testid="pustaka-hub-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'What do you want to learn?'
                  : 'Apa yang ingin kamu pelajari?'
              }
              aria-label={
                lang === 'en'
                  ? 'Search learning materials'
                  : 'Cari materi pembelajaran'
              }
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:outline-none"
            />
            {hasQuery && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'en' ? 'Clear search' : 'Hapus pencarian'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Quick Search Suggestions */}
          {!hasQuery && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[13px] text-[var(--v2-text-secondary)]">
              <span>{lang === 'en' ? 'Try:' : 'Coba cari:'}</span>
              {QUICK_TOPICS[lang].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setQuery(topic)}
                  className="font-medium text-[var(--v2-brand)] underline-offset-4 hover:underline cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>
          )}

          {/* Live Search Results Panel */}
          {hasQuery && (
            <div
              data-testid="pustaka-hub-search-results"
              className="mt-3 overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-sm"
            >
              {searchHits.length === 0 ? (
                <div className="px-5 py-6 text-center">
                  <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? `No learning materials found for "${query}".`
                      : `Belum ada materi untuk "${query}".`}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--v2-text-secondary)]">
                    {lang === 'en'
                      ? 'Try keywords like Skill, Remotion, n8n, LocalSend, or Render.'
                      : 'Coba kata kunci seperti Skill, Remotion, n8n, LocalSend, atau Render.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[var(--v2-border)]">
                  <div className="px-4 py-2.5 text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
                    {lang === 'en'
                      ? `Found ${searchHits.length} matching items`
                      : `Ditemukan ${searchHits.length} materi terkait`}
                  </div>
                  <div className="max-h-[340px] divide-y divide-[var(--v2-border)] overflow-y-auto">
                    {searchHits.slice(0, 12).map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        onClick={() => {
                          if (hit.section === 'tutorial') {
                            onOpenTutorial(hit.itemId);
                          } else {
                            onOpenSection(hit.section, hit.itemId);
                          }
                        }}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-[12px] font-medium text-[var(--v2-brand)]">
                            {hit.categoryLabel}
                          </p>
                          <p className="truncate text-[14px] font-semibold text-[var(--v2-text)]">
                            {hit.title}
                          </p>
                          <p className="truncate text-[13px] text-[var(--v2-text-secondary)]">
                            <PustakaInlineText text={hit.subtitle} />
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4 Structured Learning Pathways */}
      <section aria-labelledby="pustaka-pathways-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="pustaka-pathways-heading"
              className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)]"
            >
              {lang === 'en'
                ? 'Choose Your Learning Path'
                : 'Pilih Jalur Belajarmu'}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Four focused sections so you can start from the right level without feeling overwhelmed.'
                : 'Empat jalur terstruktur supaya kamu bisa mulai dari level yang paling sesuai.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {pathways.map((pathway) => {
            const Icon = PATHWAY_ICONS[pathway.id];
            return (
              <button
                key={pathway.id}
                type="button"
                data-testid={`pustaka-pathway-${pathway.id}`}
                onClick={() => onOpenSection(pathway.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 text-left transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)]/35 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
                      {pathway.itemCountLabel(lang)}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.01em] text-[var(--v2-text)]">
                    {pathway.title[lang]}
                  </h3>

                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--v2-text-secondary)]">
                    {pathway.description[lang]}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-action)]">
                  <span>{pathway.ctaLabel[lang]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Max 3 Featured Tutorials */}
      <section aria-labelledby="pustaka-featured-heading" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="pustaka-featured-heading"
              className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)]"
            >
              {lang === 'en'
                ? 'Recommended Tutorials to Start'
                : 'Tutorial Pilihan untuk Mulai'}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Three practical guides selected from the PolaAI curriculum.'
                : 'Tiga panduan langkah demi langkah yang paling sering membantu pengguna baru.'}
            </p>
          </div>

          <button
            type="button"
            data-testid="pustaka-see-all-tutorials"
            onClick={() => onOpenSection('tutorial')}
            className="inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-[var(--v2-action)] hover:underline sm:self-auto cursor-pointer"
          >
            <span>
              {lang === 'en' ? 'View all tutorials' : 'Lihat semua tutorial'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredTutorials.map((tut) => (
            <button
              key={tut.id}
              type="button"
              data-testid={`pustaka-featured-tutorial-${tut.id}`}
              onClick={() => onOpenTutorial(tut.id)}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              <div>
                <p className="text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
                  {translateDifficulty(tut.difficulty, lang)} ·{' '}
                  {tut.estimatedTime[lang]} ·{' '}
                  {lang === 'en'
                    ? `${tut.steps.length} steps`
                    : `${tut.steps.length} langkah`}
                </p>

                <h3 className="mt-2.5 line-clamp-2 text-[16px] font-semibold leading-[1.4] text-[var(--v2-text)]">
                  <PustakaInlineText text={tut.title[lang]} />
                </h3>

                <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                  <PustakaInlineText text={tut.subtitle[lang]} />
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)]">
                <span>
                  {lang === 'en' ? 'Read tutorial' : 'Baca tutorial'}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
