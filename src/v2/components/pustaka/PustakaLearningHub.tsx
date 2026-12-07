import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Cpu,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import type { AppLanguage, PustakaSectionId } from '../../../types/playbook';
import {
  BEGINNER_GLOSSARY_TERMS,
  BEGINNER_LEARNING_MODULES,
  getPustakaPathways,
  searchPustakaHub,
  type PustakaLearningPathwayId,
} from '../../pustakaPhase3Helpers';
import { getTutorialVideoById } from '../../tutorialVideos';
import {
  V2VideoTutorialModal,
  V2VideoTutorialTrigger,
} from '../V2VideoTutorialModal';
import { PustakaInlineText } from './PustakaInlineText';

interface PustakaLearningHubProps {
  lang: AppLanguage;
  onOpenSection: (section: PustakaSectionId, itemId?: string) => void;
  onOpenTutorial: (tutorialId: string) => void;
}

const ADVANCED_PATHWAY_ICONS: Record<
  Exclude<PustakaLearningPathwayId, 'dasar'>,
  typeof Compass
> = {
  tutorial: Compass,
  repo: Wrench,
  skills: Cpu,
};

const BEGINNER_SEARCH_EXAMPLES = {
  id: [
    'Apa itu AI?',
    'Apa itu prompt?',
    'Cara menggunakan ChatGPT',
    'Cara memeriksa hasil AI',
  ],
  en: [
    'What is AI?',
    'What is a prompt?',
    'How to use ChatGPT',
    'How to check AI results',
  ],
};

const COMPACT_GLOSSARY_COUNT = 6;

export function PustakaLearningHub({
  lang,
  onOpenSection,
  onOpenTutorial,
}: PustakaLearningHubProps) {
  const [query, setQuery] = useState('');
  const [showAllGlossary, setShowAllGlossary] = useState(false);
  const [overviewVideoOpen, setOverviewVideoOpen] = useState(false);

  const overviewVideo = useMemo(() => getTutorialVideoById('polaai-overview'), []);
  const pathways = useMemo(() => getPustakaPathways(), []);
  const advancedPathways = useMemo(
    () =>
      pathways.filter(
        (p): p is typeof p & { id: Exclude<PustakaLearningPathwayId, 'dasar'> } =>
          p.id !== 'dasar'
      ),
    [pathways]
  );

  const searchHits = useMemo(
    () => searchPustakaHub(query, lang),
    [query, lang]
  );

  const hasQuery = query.trim().length > 0;
  const visibleGlossary = showAllGlossary
    ? BEGINNER_GLOSSARY_TERMS
    : BEGINNER_GLOSSARY_TERMS.slice(0, COMPACT_GLOSSARY_COUNT);
  const remainingGlossaryCount =
    BEGINNER_GLOSSARY_TERMS.length - COMPACT_GLOSSARY_COUNT;

  return (
    <div data-testid="pustaka-learning-hub" className="space-y-12 pb-6">
      {/* Beginner-First Hero + Unified Learning Search */}
      <section className="mx-auto max-w-[760px] pt-2 text-center">
        <p className="text-[13px] font-semibold tracking-wide text-[var(--v2-brand)]">
          {lang === 'en' ? 'Learn AI · PolaAI' : 'Belajar AI · PolaAI'}
        </p>

        <h1 className="mt-3 text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--v2-text)] sm:text-[36px]">
          {lang === 'en' ? 'Learn AI from scratch' : 'Belajar AI dari nol'}
        </h1>

        <p className="mx-auto mt-3.5 max-w-[600px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
          {lang === 'en'
            ? 'Learn how to use AI to help with your everyday work.'
            : 'Kenali cara menggunakan AI untuk membantu pekerjaan sehari-hari.'}
        </p>

        {/* Unified Learning Search (material search — NOT a chatbot or AI generator) */}
        <div className="mx-auto mt-7 max-w-[620px] text-left">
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
                  ? 'Search beginner guides, terms, tutorials, or tools...'
                  : 'Cari materi dasar, istilah AI, tutorial, atau alat...'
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="mt-2 text-center text-[12px] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'Searches PolaAI learning materials directly — not a chatbot or AI answer generator.'
              : 'Pencarian ini menampilkan materi belajar di PolaAI — bukan chatbot atau pembuat jawaban AI.'}
          </p>

          {/* Beginner-Oriented Quick Search Suggestions */}
          {!hasQuery && (
            <>
              <div
                data-testid="pustaka-beginner-search-examples"
                className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[13px] text-[var(--v2-text-secondary)]"
              >
                <span>{lang === 'en' ? 'Examples:' : 'Contoh:'}</span>
                {BEGINNER_SEARCH_EXAMPLES[lang].map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setQuery(topic)}
                    className="font-medium text-[var(--v2-brand)] underline-offset-4 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex justify-center">
                <V2VideoTutorialTrigger
                  video={overviewVideo}
                  lang={lang}
                  label={
                    lang === 'en'
                      ? 'Watch how to use PolaAI'
                      : 'Tonton cara menggunakan PolaAI'
                  }
                  variant="compact-button"
                  testId="pustaka-hub-overview-video-btn"
                  onOpen={() => setOverviewVideoOpen(true)}
                />
              </div>
            </>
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
                      ? 'Try keywords like Prompt, ChatGPT, Revision, Agent Skill, Remotion, or n8n.'
                      : 'Coba kata kunci seperti Prompt, ChatGPT, Revisi, Agent Skill, Remotion, atau n8n.'}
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
                    {searchHits.slice(0, 14).map((hit) => (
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
                        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-[var(--v2-soft-accent)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--v2-action)]"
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

      {/* 1. FIVE BEGINNER LEARNING PATH MODULES (Readable directly, no forced order) */}
      <section
        aria-labelledby="belajar-ai-path-heading"
        data-testid="belajar-ai-learning-path"
        className="space-y-4"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="belajar-ai-path-heading"
              className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[22px]"
            >
              {lang === 'en'
                ? '5 Basics to Get Started with AI'
                : '5 Materi Dasar untuk Pemula'}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Read straight away in any order — no account, quiz, or locked steps.'
                : 'Langsung baca topik mana saja sesuai kebutuhanmu — tanpa akun, kuis, atau urutan wajib.'}
            </p>
          </div>

          <button
            type="button"
            data-testid="pustaka-pathway-dasar"
            onClick={() => onOpenSection('dasar')}
            className="inline-flex items-center gap-1.5 self-start text-[13.5px] font-semibold text-[var(--v2-action)] hover:underline sm:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
          >
            <span>
              {lang === 'en'
                ? 'View all basics & terms'
                : 'Lihat semua materi dasar'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {BEGINNER_LEARNING_MODULES.map((mod, idx) => {
            const isLastOdd =
              BEGINNER_LEARNING_MODULES.length % 2 === 1 &&
              idx === BEGINNER_LEARNING_MODULES.length - 1;
            return (
              <li
                key={mod.id}
                className={isLastOdd ? 'md:col-span-2' : undefined}
              >
                <button
                  type="button"
                  data-testid={`belajar-module-${mod.id}`}
                  onClick={() => onOpenSection('dasar', mod.id)}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)]/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:p-6"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-7 min-w-[32px] items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] px-2 font-mono text-[12px] font-bold text-[var(--v2-brand)]">
                        {mod.order}
                      </span>
                      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--v2-text)]">
                        {mod.title[lang]}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--v2-text-secondary)]">
                      {mod.shortSummary[lang]}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)]">
                    <span>{lang === 'en' ? 'Read guide' : 'Baca materi'}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 2. COMPACT BEGINNER AI GLOSSARY (Everyday terms only; technical terms stay in advanced materials) */}
      <section
        aria-labelledby="belajar-ai-glossary-heading"
        data-testid="belajar-ai-glossary"
        className="space-y-4 border-t border-[var(--v2-border)] pt-8"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="belajar-ai-glossary-heading"
              className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)]"
            >
              {lang === 'en' ? 'Quick AI Glossary' : 'Kamus Istilah AI'}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Everyday words you will see while working with AI, explained plainly while keeping their original industry names.'
                : 'Istilah yang paling sering ditemui saat mulai memakai AI, dijelaskan dengan bahasa sehari-hari tanpa menghilangkan nama aslinya.'}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visibleGlossary.map((item) => (
            <div
              key={item.id}
              data-testid={`belajar-glossary-item-${item.id}`}
              className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4"
            >
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenSection('dasar', item.id)}
                  className="text-left text-[15px] font-semibold text-[var(--v2-text)] hover:text-[var(--v2-brand)] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
                >
                  {item.term[lang]}
                </button>
                <span className="font-mono text-[11px] font-medium text-[var(--v2-brand)]">
                  {item.industryTerm}
                </span>
              </dt>
              <dd className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                {item.plainMeaning[lang]}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            data-testid="belajar-glossary-toggle-btn"
            aria-expanded={showAllGlossary}
            onClick={() => setShowAllGlossary((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2 text-[13.5px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span>
              {showAllGlossary
                ? lang === 'en'
                  ? 'Show fewer terms'
                  : 'Tampilkan lebih ringkas'
                : lang === 'en'
                  ? `Show ${remainingGlossaryCount} more everyday terms`
                  : `Lihat ${remainingGlossaryCount} istilah dasar lainnya`}
            </span>
            {showAllGlossary ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <p className="text-[12.5px] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'Looking for Agent Skill, Plugin/MCP, Library, or Repository? See Technical Materials below.'
              : 'Mencari istilah Agent Skill, Plugin/MCP, Library, atau Repository? Tersedia di Materi Teknis di bawah.'}
          </p>
        </div>
      </section>

      {/* 3. ADVANCED & PRACTICAL MATERIALS (Clearly separated from beginner basics) */}
      <section
        aria-labelledby="belajar-ai-advanced-heading"
        data-testid="belajar-ai-advanced-groups"
        className="space-y-4 border-t border-[var(--v2-border)] pt-8"
      >
        <div>
          <p className="text-[12px] font-semibold tracking-wide text-[var(--v2-brand)]">
            {lang === 'en' ? 'Next Level & References' : 'Materi Praktik & Lanjutan'}
          </p>
          <h2
            id="belajar-ai-advanced-heading"
            className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)]"
          >
            {lang === 'en'
              ? 'Practical Tutorials, Tool References & Technical Materials'
              : 'Tutorial Praktik, Referensi Alat & Materi Teknis'}
          </h2>
          <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'Ready to go deeper? Explore hands-on tutorials, verified tools, and technical AI components such as Agent Skills, Plugins/MCP, Libraries, and Repositories.'
              : 'Sudah nyaman dengan dasar AI? Jelajahi tutorial proyek langkah demi langkah, referensi aplikasi terverifikasi, serta materi teknis seperti Agent Skill, Plugin/MCP, Library, dan Repository.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {advancedPathways.map((pathway) => {
            const Icon = ADVANCED_PATHWAY_ICONS[pathway.id];
            return (
              <button
                key={pathway.id}
                type="button"
                data-testid={`pustaka-pathway-${pathway.id}`}
                onClick={() => onOpenSection(pathway.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)]/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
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

                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-[var(--v2-text)]">
                    {pathway.title[lang]}
                  </h3>

                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                    {pathway.description[lang]}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)]">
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

        {/* Quiet direct jump to technical terms glossary inside Mulai dari Dasar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-[13px] text-[var(--v2-text-secondary)]">
          <span className="inline-flex items-center gap-2">
            <BookOpen
              className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <span>
              {lang === 'en'
                ? 'Want plain explanations for Agent Skill, Plugin/MCP, Library, and Repository?'
                : 'Ingin memahami istilah lanjutan seperti Agent Skill, Plugin/MCP, Library, dan Repository?'}
            </span>
          </span>
          <button
            type="button"
            data-testid="belajar-open-technical-concepts-btn"
            onClick={() => onOpenSection('dasar', 'concept-skill')}
            className="inline-flex items-center gap-1 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
          >
            <span>
              {lang === 'en' ? 'Read technical concepts' : 'Baca istilah teknis'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      <V2VideoTutorialModal
        open={overviewVideoOpen}
        video={overviewVideo}
        lang={lang}
        onClose={() => setOverviewVideoOpen(false)}
      />
    </div>
  );
}
