import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Lightbulb,
  Search,
  X,
} from 'lucide-react';
import { getPustakaTutorialById } from '../../../data/pustakaPraktis';
import { translateDifficulty } from '../../../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  CategoryId,
  PustakaSectionId,
} from '../../../types/playbook';
import {
  BEGINNER_LEARNING_MODULES,
  getBeginnerGlossaryTermById,
  getBeginnerLearningModuleById,
  getPustakaBasicConceptById,
  getPustakaBasicConcepts,
} from '../../pustakaPhase3Helpers';
import { resolveBeginnerModuleTutorialVideo } from '../../tutorialVideos';
import {
  V2VideoTutorialModal,
  V2VideoTutorialTrigger,
} from '../V2VideoTutorialModal';
import { PustakaInlineText } from './PustakaInlineText';

interface PustakaDasarViewProps {
  lang: AppLanguage;
  activeItemId?: string;
  onBackToHub: () => void;
  onSelectConcept: (conceptId?: string) => void;
  onOpenTutorial: (tutorialId: string) => void;
  onOpenSection: (section: PustakaSectionId, itemId?: string) => void;
  onSelectGuide?: (subCategoryId: CategoryId, guideId: string) => void;
  onOpenCatalog?: () => void;
  onOpenSmartPrompt?: () => void;
  onOpenFaq?: () => void;
}

export function PustakaDasarView({
  lang,
  activeItemId,
  onBackToHub,
  onSelectConcept,
  onOpenTutorial,
  onOpenSection,
  onSelectGuide,
  onOpenCatalog,
  onOpenSmartPrompt,
  onOpenFaq,
}: PustakaDasarViewProps) {
  const [query, setQuery] = useState('');
  const [lessonVideoOpen, setLessonVideoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLessonVideoOpen(false);
  }, [activeItemId]);

  const allConcepts = useMemo(() => getPustakaBasicConcepts(), []);
  const activeLesson = useMemo(
    () => getBeginnerLearningModuleById(activeItemId),
    [activeItemId]
  );
  const activeLessonVideo = useMemo(
    () =>
      activeLesson
        ? resolveBeginnerModuleTutorialVideo(activeLesson.id)
        : null,
    [activeLesson]
  );
  const activeGlossaryTerm = useMemo(
    () => getBeginnerGlossaryTermById(activeItemId),
    [activeItemId]
  );
  const activeConcept = useMemo(
    () => getPustakaBasicConceptById(activeItemId),
    [activeItemId]
  );

  const filteredConcepts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allConcepts;
    return allConcepts.filter((item) => {
      const text = [
        item.title.id,
        item.title.en,
        item.industryTerm ?? '',
        item.shortDescription.id,
        item.shortDescription.en,
        item.explanation.id,
        item.explanation.en,
        item.analogy?.id ?? '',
        item.analogy?.en ?? '',
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [allConcepts, query]);

  const beginnerLessons = filteredConcepts.filter(
    (c) => c.group === 'beginner-lesson'
  );
  const beginnerGlossary = filteredConcepts.filter(
    (c) => c.group === 'beginner-glossary'
  );
  const coreConcepts = filteredConcepts.filter(
    (c) => c.group === 'core-concept'
  );
  const glossaryTerms = filteredConcepts.filter(
    (c) => c.group === 'glossary-term'
  );

  // =========================================================================
  // LEVEL 3A: BEGINNER LEARNING MODULE READING VIEW (01–05)
  // =========================================================================
  if (activeLesson) {
    const currentIndex = BEGINNER_LEARNING_MODULES.findIndex(
      (m) => m.id === activeLesson.id
    );
    const otherModules = BEGINNER_LEARNING_MODULES.filter(
      (m) => m.id !== activeLesson.id
    );
    const nextModule =
      currentIndex >= 0 && currentIndex < BEGINNER_LEARNING_MODULES.length - 1
        ? BEGINNER_LEARNING_MODULES[currentIndex + 1]
        : null;

    return (
      <article
        data-testid="pustaka-dasar-detail"
        data-detail-kind="beginner-lesson"
        className="mx-auto max-w-[780px] space-y-8 pb-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="pustaka-dasar-back-btn"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en' ? 'Back to Learn AI' : 'Kembali ke Belajar AI'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectConcept(undefined)}
            className="text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
          >
            {lang === 'en'
              ? 'All basics & glossary'
              : 'Lihat semua materi dasar'}
          </button>
        </div>

        <header className="space-y-3 border-b border-[var(--v2-border)] pb-6">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--v2-brand)]">
            <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[12px]">
              {activeLesson.order} / 05
            </span>
            <span>
              {lang === 'en' ? 'Beginner Guide' : 'Materi Dasar AI'}
            </span>
          </p>
          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {activeLesson.title[lang]}
          </h1>
          <p className="text-[15.5px] leading-[1.75] text-[var(--v2-text-secondary)]">
            {activeLesson.explanation[lang]}
          </p>

          {activeLessonVideo && (
            <div className="pt-1">
              <V2VideoTutorialTrigger
                video={activeLessonVideo.video}
                lang={lang}
                label={activeLessonVideo.triggerLabel[lang]}
                variant="compact-button"
                testId="belajar-lesson-tutorial-video-btn"
                onOpen={() => setLessonVideoOpen(true)}
              />
            </div>
          )}
        </header>

        {/* Key Points */}
        <section className="space-y-3">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {lang === 'en' ? 'Key points to remember' : 'Hal penting untuk dipahami'}
          </h2>
          <ul className="space-y-2.5">
            {activeLesson.keyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-[14.5px] leading-[1.65] text-[var(--v2-text)]"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <span>{point[lang]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Honestly Labeled Example */}
        <section
          data-testid="belajar-lesson-example"
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-soft-accent)]/60 p-5 sm:p-6"
        >
          <h2 className="flex items-center gap-2 text-[14.5px] font-semibold text-[var(--v2-brand)]">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{activeLesson.example.label[lang]}</span>
          </h2>
          <p className="mt-2.5 whitespace-pre-line text-[14.5px] leading-[1.7] text-[var(--v2-text)]">
            {activeLesson.example.text[lang]}
          </p>
        </section>

        {/* One Simple Practice Direction */}
        <section
          data-testid="belajar-lesson-practice"
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
        >
          <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[var(--v2-text)]">
            <Compass
              className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <span>
              {lang === 'en' ? 'Simple Practice Step' : 'Praktik Sederhana'}
            </span>
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {activeLesson.practiceDirection[lang]}
          </p>

          {activeLesson.relatedActions.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2.5">
              {activeLesson.relatedActions.map((action, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (
                      action.kind === 'guide' &&
                      action.subCategoryId &&
                      action.guideId &&
                      onSelectGuide
                    ) {
                      onSelectGuide(action.subCategoryId, action.guideId);
                    } else if (action.kind === 'smart-prompt' && onOpenSmartPrompt) {
                      onOpenSmartPrompt();
                    } else if (action.kind === 'catalog' && onOpenCatalog) {
                      onOpenCatalog();
                    } else if (action.kind === 'faq' && onOpenFaq) {
                      onOpenFaq();
                    } else if (action.kind === 'tutorial' && action.tutorialId) {
                      onOpenTutorial(action.tutorialId);
                    } else if (action.kind === 'section' && action.section) {
                      onOpenSection(action.section);
                    }
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
                >
                  <span>{action.label[lang]}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Optional Next & Free Jump to Other Topics */}
        <section className="space-y-3 border-t border-[var(--v2-border)] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Explore other basic topics (any order)'
                : 'Materi dasar lainnya (boleh dibaca bebas)'}
            </h2>
            {nextModule && (
              <button
                type="button"
                onClick={() => onSelectConcept(nextModule.id)}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)] hover:underline cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? `Next: ${nextModule.order}. ${nextModule.title.en}`
                    : `Lanjut: ${nextModule.order}. ${nextModule.title.id}`}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {otherModules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectConcept(mod.id)}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-[12px] font-bold text-[var(--v2-brand)]">
                    {mod.order}
                  </span>
                  <span className="truncate text-[14px] font-semibold text-[var(--v2-text)]">
                    {mod.title[lang]}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </section>

        {activeLessonVideo && (
          <V2VideoTutorialModal
            open={lessonVideoOpen}
            video={activeLessonVideo.video}
            lang={lang}
            contextNote={activeLessonVideo.contextNote?.[lang] ?? null}
            onClose={() => setLessonVideoOpen(false)}
          />
        )}
      </article>
    );
  }

  // =========================================================================
  // LEVEL 3B: EVERYDAY BEGINNER GLOSSARY TERM DETAIL
  // =========================================================================
  if (activeGlossaryTerm) {
    return (
      <article
        data-testid="pustaka-dasar-detail"
        data-detail-kind="beginner-glossary"
        className="mx-auto max-w-[760px] space-y-7 pb-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="pustaka-dasar-back-btn"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en' ? 'Back to Learn AI' : 'Kembali ke Belajar AI'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectConcept(undefined)}
            className="text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
          >
            {lang === 'en' ? 'Open full glossary' : 'Lihat semua istilah'}
          </button>
        </div>

        <header className="space-y-3 border-b border-[var(--v2-border)] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en' ? 'AI Glossary' : 'Kamus Istilah AI'}
            </span>
            <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[12px] font-semibold text-[var(--v2-brand)]">
              {activeGlossaryTerm.industryTerm}
            </span>
          </div>
          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {activeGlossaryTerm.term[lang]}
          </h1>
          <p className="text-[16px] leading-[1.7] text-[var(--v2-text-secondary)]">
            {activeGlossaryTerm.plainMeaning[lang]}
          </p>
        </header>

        <section className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 space-y-1.5">
          <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en' ? 'Simple Example' : 'Contoh Sederhana'}
          </h2>
          <p className="text-[14.5px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {activeGlossaryTerm.shortExample[lang]}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'When you will meet this term in PolaAI'
              : 'Kapan istilah ini muncul di PolaAI'}
          </h2>
          <p className="text-[14.5px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {activeGlossaryTerm.whenYouMeetIt[lang]}
          </p>
        </section>
      </article>
    );
  }

  // =========================================================================
  // LEVEL 3C: TECHNICAL CONCEPT / TUTORIAL GLOSSARY DETAIL (EXISTING ROUTES)
  // =========================================================================
  if (activeConcept) {
    const linkedTutorials = activeConcept.sourceTutorialIds
      .map((id) => getPustakaTutorialById(id))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));

    return (
      <article
        data-testid="pustaka-dasar-detail"
        data-detail-kind={activeConcept.group}
        className="mx-auto max-w-[780px] space-y-8 pb-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="pustaka-dasar-back-btn"
            onClick={() => onSelectConcept(undefined)}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Back to Start with Basics'
                : 'Kembali ke Mulai dari Dasar'}
            </span>
          </button>
        </div>

        <header className="space-y-3 border-b border-[var(--v2-border)] pb-6">
          <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
            {activeConcept.group === 'core-concept'
              ? lang === 'en'
                ? 'Advanced Technical Concept'
                : 'Konsep Teknis Lanjutan'
              : lang === 'en'
                ? 'Technical Tutorial Term'
                : 'Istilah Teknis Tutorial'}
          </p>
          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {activeConcept.title[lang]}
          </h1>
          <p className="text-[16px] leading-[1.7] text-[var(--v2-text-secondary)]">
            <PustakaInlineText text={activeConcept.explanation[lang]} />
          </p>
        </header>

        {/* Simple Analogy */}
        {activeConcept.analogy && (
          <section className="rounded-2xl bg-[var(--v2-soft-accent)] p-6">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[var(--v2-brand)]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Simple Analogy' : 'Analogi Sederhana'}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--v2-text)]">
              <PustakaInlineText text={activeConcept.analogy[lang]} />
            </p>
          </section>
        )}

        {/* Concrete Example */}
        {activeConcept.example && (
          <section className="space-y-2">
            <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
              {lang === 'en' ? 'Real Example in PolaAI' : 'Contoh Nyata'}
            </h2>
            <p className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-5 py-4 text-[14.5px] leading-[1.65] text-[var(--v2-text)]">
              <PustakaInlineText text={activeConcept.example[lang]} />
            </p>
          </section>
        )}

        {/* When You Meet It */}
        <section className="space-y-2">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'When You Will Encounter This'
              : 'Kapan Kamu Akan Menemui Istilah Ini'}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[var(--v2-text-secondary)]">
            <PustakaInlineText text={activeConcept.whenYouMeetIt[lang]} />
          </p>
        </section>

        {/* Related Tutorials & Next Step */}
        <section className="space-y-4 border-t border-[var(--v2-border)] pt-6">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {lang === 'en' ? 'Related Materials' : 'Lanjut ke Materi Terkait'}
          </h2>

          {linkedTutorials.length > 0 && (
            <div className="space-y-2.5">
              {linkedTutorials.map((tut) => (
                <button
                  key={tut.id}
                  type="button"
                  onClick={() => onOpenTutorial(tut.id)}
                  className="flex w-full items-center justify-between gap-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-left transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)]/35 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[var(--v2-brand)]">
                      {lang === 'en' ? 'Practical Tutorial' : 'Tutorial Praktik'} ·{' '}
                      {translateDifficulty(tut.difficulty, lang)}
                    </p>
                    <p className="mt-0.5 text-[14.5px] font-semibold text-[var(--v2-text)]">
                      {tut.title[lang]}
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

          {activeConcept.relatedSection &&
            activeConcept.relatedSection !== 'tutorial' && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenSection(activeConcept.relatedSection!)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-action)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
                >
                  <span>
                    {activeConcept.relatedSection === 'repo'
                      ? lang === 'en'
                        ? 'Explore Tool References'
                        : 'Jelajahi Referensi Alat'
                      : lang === 'en'
                        ? 'Explore AI Components & Technical Materials'
                        : 'Jelajahi Komponen AI & Materi Teknis'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
        </section>
      </article>
    );
  }

  // =========================================================================
  // LEVEL 2: CATALOG VIEW (MULAI DARI DASAR — BEGINNER FIRST, TECHNICAL SEPARATED)
  // =========================================================================
  return (
    <div data-testid="pustaka-dasar-catalog" className="space-y-10 pb-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === 'en' ? 'Back to Learn AI' : 'Kembali ke Belajar AI'}
          </span>
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[640px]">
            <h1 className="text-[26px] font-bold tracking-[-0.02em] text-[var(--v2-text)] sm:text-[30px]">
              {lang === 'en' ? 'Start with Basics' : 'Mulai dari Dasar'}
            </h1>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Start with 5 everyday guides and a plain-language AI glossary, then explore advanced technical terms whenever you need them.'
                : 'Mulai dari 5 materi dasar dan kamus istilah sehari-hari, lalu pelajari istilah teknis lanjutan kapan saja saat dibutuhkan.'}
            </p>
          </div>

          <div className="w-full sm:w-[280px]">
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2.5 focus-within:border-[var(--v2-action)] focus-within:ring-2 focus-within:ring-[var(--v2-action)]/20">
              <Search
                className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={
                  lang === 'en' ? 'Filter basic materials' : 'Cari materi atau istilah dasar'
                }
                placeholder={
                  lang === 'en' ? 'Filter basics or terms...' : 'Cari materi atau istilah...'
                }
                className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={lang === 'en' ? 'Clear' : 'Hapus'}
                  className="text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {filteredConcepts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center">
          <p className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? `No basic material or term found for "${query}".`
              : `Tidak ada materi atau istilah yang cocok dengan "${query}".`}
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Group A: 5 Beginner Learning Modules */}
          {beginnerLessons.length > 0 && (
            <section
              data-testid="pustaka-dasar-beginner-intro"
              className="space-y-4"
            >
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? '5 Beginner Guides (Start from Zero)'
                    : '5 Materi Dasar Belajar AI'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Read in any order — each guide includes a clear explanation, example, and one simple practice step.'
                    : 'Boleh dibaca dari mana saja — setiap materi memuat penjelasan singkat, contoh, dan satu praktik sederhana.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {beginnerLessons.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`pustaka-concept-${item.id}`}
                    onClick={() => onSelectConcept(item.id)}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11.5px] font-bold text-[var(--v2-brand)]">
                          {item.lessonOrder}
                        </span>
                        <h3 className="text-[16px] font-semibold text-[var(--v2-text)]">
                          {item.title[lang]}
                        </h3>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                        {item.shortDescription[lang]}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-action)]">
                      <span>{lang === 'en' ? 'Read guide' : 'Baca materi'}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Group B: 10 Everyday Beginner Glossary Terms */}
          {beginnerGlossary.length > 0 && (
            <section className="space-y-4 border-t border-[var(--v2-border)] pt-8">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Everyday AI Glossary (10 Core Terms)'
                    : 'Kamus Istilah AI Sehari-hari (10 Istilah)'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Common words used across PolaAI guides and AI apps, explained in plain language.'
                    : 'Istilah yang sering muncul di panduan PolaAI dan aplikasi AI, dijelaskan dengan bahasa sederhana.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {beginnerGlossary.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`pustaka-concept-${item.id}`}
                    onClick={() => onSelectConcept(item.id)}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
                        {item.title[lang]}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--v2-text-secondary)]">
                        {item.shortDescription[lang]}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--v2-action)]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Group C: Advanced Technical Terms (Clearly separated from Beginner Basics) */}
          {(coreConcepts.length > 0 || glossaryTerms.length > 0) && (
            <div className="space-y-8 border-t border-[var(--v2-border)] pt-8">
              <div>
                <p className="text-[12px] font-semibold tracking-wide text-[var(--v2-brand)]">
                  {lang === 'en' ? 'Advanced Technical Reference' : 'Materi Lanjutan'}
                </p>
                <h2 className="mt-1 text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Technical Concepts: Agent Skill, Plugin/MCP, Library & Repository'
                    : 'Istilah Teknis Lanjutan: Agent Skill, Plugin/MCP, Library & Repository'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Useful when you explore practical project tutorials, GitHub repositories, or AI coding components.'
                    : 'Berguna saat kamu mulai mencoba tutorial proyek, halaman GitHub, atau komponen teknis AI.'}
                </p>
              </div>

              {coreConcepts.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {coreConcepts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`pustaka-concept-${item.id}`}
                      onClick={() => onSelectConcept(item.id)}
                      className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--v2-brand)]">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {lang === 'en' ? 'Technical Concept' : 'Konsep Teknis'}
                          </span>
                        </div>
                        <h3 className="mt-2 text-[17px] font-semibold text-[var(--v2-text)]">
                          {item.title[lang]}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-[14px] leading-[1.6] text-[var(--v2-text-secondary)]">
                          {item.shortDescription[lang]}
                        </p>
                      </div>

                      <div className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)]">
                        <span>
                          {lang === 'en'
                            ? 'Read plain explanation'
                            : 'Baca penjelasan & analogi'}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {glossaryTerms.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-[16px] font-semibold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'Technical Terms from Practical Tutorials'
                      : 'Istilah Teknis dalam Tutorial Praktik'}
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {glossaryTerms.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        data-testid={`pustaka-concept-${item.id}`}
                        onClick={() => onSelectConcept(item.id)}
                        className="group flex items-start justify-between gap-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                      >
                        <div className="min-w-0">
                          <h4 className="text-[15px] font-semibold text-[var(--v2-text)]">
                            {item.title[lang]}
                          </h4>
                          <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--v2-text-secondary)]">
                            {item.shortDescription[lang]}
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--v2-action)]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
