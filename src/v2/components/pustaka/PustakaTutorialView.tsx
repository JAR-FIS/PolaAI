import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCopy,
  Info,
  RotateCcw,
  Search,
  ShieldAlert,
  Terminal,
  X,
} from 'lucide-react';
import {
  PUSTAKA_TUTORIALS,
  getPustakaTutorialById,
} from '../../../data/pustakaPraktis';
import { translateDifficulty } from '../../../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  PustakaCrossLink,
  PustakaTutorial,
  PustakaTutorialTrack,
} from '../../../types/playbook';
import { getTutorialProgressMetrics } from '../../pustakaPhase3Helpers';
import { PustakaInlineText } from './PustakaInlineText';

interface PustakaTutorialViewProps {
  lang: AppLanguage;
  activeTutorialId?: string;
  checklists: Record<string, number[]>;
  copiedKey: string | null;
  onToggleChecklist: (tutorialId: string, itemIdx: number) => void;
  onResetChecklist: (tutorialId: string) => void;
  onCopySnippet: (copyKey: string, text: string) => void;
  onBackToHub: () => void;
  onSelectTutorial: (tutorialId?: string) => void;
  onOpenDasar: (conceptId?: string) => void;
  onCrossLink: (link: PustakaCrossLink) => void;
}

const COST_STATUS_TEXT: Record<
  'free-open-source' | 'paid-account-needed' | 'check-official',
  { id: string; en: string; className: string }
> = {
  'free-open-source': {
    id: 'Gratis / Open-Source',
    en: 'Free / Open-Source',
    className: 'text-emerald-700 dark:text-emerald-300',
  },
  'paid-account-needed': {
    id: 'Perlu Akun Berbayar',
    en: 'Paid Plan Required',
    className: 'text-amber-700 dark:text-amber-300',
  },
  'check-official': {
    id: 'Cek Ketentuan Resmi',
    en: 'Check Official Terms',
    className: 'text-[var(--v2-text-secondary)]',
  },
};

function getTrackLabel(track: PustakaTutorialTrack, lang: AppLanguage): string {
  if (track === 'motion-graphics') {
    return lang === 'en'
      ? 'Motion Graphics & Remotion'
      : 'Motion Graphics & Remotion';
  }
  return lang === 'en'
    ? 'Claude Code, Skills & n8n'
    : 'Claude Code, Skills & n8n';
}

export function PustakaTutorialView({
  lang,
  activeTutorialId,
  checklists,
  copiedKey,
  onToggleChecklist,
  onResetChecklist,
  onCopySnippet,
  onBackToHub,
  onSelectTutorial,
  onOpenDasar,
  onCrossLink,
}: PustakaTutorialViewProps) {
  const [trackFilter, setTrackFilter] = useState<'all' | PustakaTutorialTrack>(
    'all'
  );
  const [query, setQuery] = useState('');
  const [expandedCommands, setExpandedCommands] = useState<
    Record<string, boolean>
  >({});
  const [showGlossary, setShowGlossary] = useState(false);
  const [showTroubleshooting, setShowTroubleshooting] = useState(false);

  const activeTutorial: PustakaTutorial | undefined = useMemo(
    () => getPustakaTutorialById(activeTutorialId),
    [activeTutorialId]
  );

  const filteredTutorials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUSTAKA_TUTORIALS.filter((tut) => {
      if (trackFilter !== 'all' && tut.track !== trackFilter) return false;
      if (!q) return true;
      const haystack = [
        tut.title.id,
        tut.title.en,
        tut.subtitle.id,
        tut.subtitle.en,
        tut.expectedOutcome.id,
        tut.expectedOutcome.en,
        ...tut.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [trackFilter, query]);

  const toggleCommandDisclosure = (key: string) => {
    setExpandedCommands((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // =========================================================================
  // LEVEL 3: EDITORIAL TUTORIAL DETAIL VIEW
  // =========================================================================
  if (activeTutorial) {
    const doneIndices = checklists[activeTutorial.id] ?? [];
    const metrics = getTutorialProgressMetrics(activeTutorial, doneIndices);

    return (
      <article
        data-testid="pustaka-tutorial-detail"
        className="mx-auto max-w-[780px] space-y-10 pb-10"
      >
        {/* Back Link */}
        <div>
          <button
            type="button"
            data-testid="pustaka-tutorial-back-btn"
            onClick={() => onSelectTutorial(undefined)}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Back to Practical Tutorials'
                : 'Kembali ke Tutorial Praktik'}
            </span>
          </button>
        </div>

        {/* 1. Editorial Header */}
        <header className="space-y-3 border-b border-[var(--v2-border)] pb-7">
          <p className="text-[13px] font-medium text-[var(--v2-brand)] tabular-nums">
            {getTrackLabel(activeTutorial.track, lang)} ·{' '}
            {translateDifficulty(activeTutorial.difficulty, lang)} ·{' '}
            {activeTutorial.estimatedTime[lang]}
          </p>

          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            <PustakaInlineText text={activeTutorial.title[lang]} />
          </h1>

          <p className="text-[16px] leading-[1.65] text-[var(--v2-text-secondary)]">
            <PustakaInlineText text={activeTutorial.subtitle[lang]} />
          </p>

          {/* Explicit separation: Tutorial Steps vs Final Verification Checklist */}
          <div
            data-testid="tutorial-step-vs-checklist-meta"
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 text-[13px] font-medium text-[var(--v2-text-secondary)] tabular-nums"
          >
            <span>
              {lang === 'en'
                ? `Practice steps: ${metrics.stepCount} steps`
                : `Tahapan praktik: ${metrics.stepCount} langkah`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'en'
                ? `Final verification: ${metrics.checklistCompleted}/${metrics.checklistTotal} items`
                : `Verifikasi akhir: ${metrics.checklistCompleted}/${metrics.checklistTotal} poin`}
            </span>
          </div>
        </header>

        {/* 2. Hasil yang Ingin Dicapai & Cocok untuk Siapa */}
        <section className="space-y-5">
          <div className="rounded-2xl bg-[var(--v2-soft-accent)] p-6">
            <h2 className="text-[15px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en'
                ? 'Expected Outcome'
                : 'Hasil yang Ingin Dicapai'}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-[var(--v2-text)]">
              <PustakaInlineText text={activeTutorial.expectedOutcome[lang]} />
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Who This Tutorial Is For'
                : 'Cocok untuk Siapa'}
            </h2>
            <ul className="space-y-2 text-[15px] leading-[1.65] text-[var(--v2-text-secondary)]">
              {activeTutorial.suitableFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v2-brand)]"
                  />
                  <span>
                    <PustakaInlineText text={item[lang]} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Hal yang Perlu Disiapkan & Tools/Akun */}
        <section className="space-y-6 border-t border-[var(--v2-border)] pt-7">
          <div className="space-y-2.5">
            <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Before You Start'
                : 'Hal yang Perlu Disiapkan'}
            </h2>
            <ul className="space-y-2 text-[15px] leading-[1.65] text-[var(--v2-text-secondary)]">
              {activeTutorial.prerequisites.map((pre, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v2-text-secondary)]"
                  />
                  <span>
                    <PustakaInlineText text={pre[lang]} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Required Tools & Accounts'
                : 'Alat & Akun yang Digunakan'}
            </h3>
            <div className="divide-y divide-[var(--v2-border)] rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]">
              {activeTutorial.requiredToolsAndAccounts.map((tool, idx) => {
                const status = COST_STATUS_TEXT[tool.costStatus];
                return (
                  <div
                    key={idx}
                    className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold text-[var(--v2-text)]">
                        <PustakaInlineText text={tool.name} />
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-[1.55] text-[var(--v2-text-secondary)]">
                        <PustakaInlineText text={tool.note[lang]} />
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[12.5px] font-semibold ${status.className}`}
                    >
                      {status[lang]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. MANDATORY SECURITY CALLOUT (ALWAYS VISIBLE BEFORE STEPS!) */}
        {activeTutorial.securityCallout && (
          <section
            role="alert"
            data-testid="tutorial-security-callout"
            className="rounded-2xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-700/70 dark:bg-amber-950/35"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h2 className="text-[15px] font-bold text-amber-950 dark:text-amber-200">
                  {lang === 'en'
                    ? 'Important Security Warning — Read Before Starting'
                    : 'Peringatan Keamanan — Baca Sebelum Memulai'}
                </h2>
                <p className="text-[14.5px] leading-[1.65] text-amber-900 dark:text-amber-100">
                  <PustakaInlineText text={activeTutorial.securityCallout[lang]} />
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Optional Tutorial Glossary (Progressive Disclosure) + Link to Mulai dari Dasar */}
        {activeTutorial.glossary.length > 0 && (
          <section className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]">
            <button
              type="button"
              onClick={() => setShowGlossary((prev) => !prev)}
              aria-expanded={showGlossary}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer"
            >
              <span className="flex items-center gap-2.5 text-[14.5px] font-semibold text-[var(--v2-text)]">
                <BookOpen
                  className="h-4 w-4 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <span>
                  {lang === 'en'
                    ? `Key terms in this tutorial (${activeTutorial.glossary.length})`
                    : `Istilah penting dalam tutorial ini (${activeTutorial.glossary.length})`}
                </span>
              </span>
              {showGlossary ? (
                <ChevronUp
                  className="h-4 w-4 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
              ) : (
                <ChevronDown
                  className="h-4 w-4 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
              )}
            </button>

            {showGlossary && (
              <div className="space-y-4 border-t border-[var(--v2-border)] px-5 py-4">
                <dl className="space-y-3">
                  {activeTutorial.glossary.map((g, idx) => (
                    <div key={idx}>
                      <dt className="text-[14px] font-semibold text-[var(--v2-text)]">
                        {g.term}
                      </dt>
                      <dd className="mt-0.5 text-[14px] leading-[1.6] text-[var(--v2-text-secondary)]">
                        {g.meaning[lang]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  onClick={() => onOpenDasar()}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'Browse all basic AI concepts in Start with Basics'
                      : 'Pelajari semua istilah dasar di Mulai dari Dasar'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* 5. Langkah Praktik */}
        <section className="space-y-6 border-t border-[var(--v2-border)] pt-7">
          <div>
            <h2 className="text-[20px] font-bold tracking-[-0.015em] text-[var(--v2-text)]">
              {lang === 'en'
                ? `Practice Steps (${metrics.stepCount} Steps)`
                : `Langkah Praktik (${metrics.stepCount} Langkah)`}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Follow each step in order and check the expected result before moving on.'
                : 'Ikuti urutan langkah di bawah ini dan pastikan hasil yang diharapkan sesuai sebelum lanjut.'}
            </p>
          </div>

          <ol className="space-y-6">
            {activeTutorial.steps.map((step) => {
              const snippetKey = `tut-${activeTutorial.id}-step-${step.stepNumber}`;
              const isLongSnippet =
                Boolean(step.commandOrPrompt) &&
                (step.commandOrPrompt!.includes('\n') ||
                  step.commandOrPrompt!.length > 90);
              const isSnippetOpen =
                !isLongSnippet || Boolean(expandedCommands[snippetKey]);

              return (
                <li
                  key={step.stepNumber}
                  className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--v2-soft-accent)] text-[13px] font-bold text-[var(--v2-brand)] tabular-nums">
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0 flex-1 space-y-3.5">
                      <h3 className="text-[17px] font-semibold leading-[1.4] text-[var(--v2-text)]">
                        <PustakaInlineText text={step.title[lang]} />
                      </h3>

                      <p className="text-[15px] leading-[1.7] text-[var(--v2-text-secondary)]">
                        <PustakaInlineText text={step.explanation[lang]} />
                      </p>

                      {/* Visible step-level security warning BEFORE command */}
                      {step.securityNote && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] leading-[1.6] text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/35 dark:text-amber-100"
                        >
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"
                            aria-hidden="true"
                          />
                          <span>
                            <PustakaInlineText text={step.securityNote[lang]} />
                          </span>
                        </div>
                      )}

                      {/* Command / Prompt Block with Progressive Disclosure for long snippets */}
                      {step.commandOrPrompt && (
                        <div className="overflow-hidden rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]">
                          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                            <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[var(--v2-text)]">
                              <Terminal
                                className="h-3.5 w-3.5 text-[var(--v2-brand)]"
                                aria-hidden="true"
                              />
                              <span>
                                {step.commandLabel?.[lang] ??
                                  (lang === 'en'
                                    ? 'Command / Prompt'
                                    : 'Perintah / Contoh Prompt')}
                              </span>
                            </span>

                            <div className="flex items-center gap-2">
                              {isLongSnippet && (
                                <button
                                  type="button"
                                  data-testid={`toggle-snippet-step-${step.stepNumber}`}
                                  onClick={() =>
                                    toggleCommandDisclosure(snippetKey)
                                  }
                                  aria-expanded={isSnippetOpen}
                                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[12px] font-semibold text-[var(--v2-text-secondary)] hover:bg-[var(--v2-surface)] hover:text-[var(--v2-text)] cursor-pointer"
                                >
                                  <span>
                                    {isSnippetOpen
                                      ? lang === 'en'
                                        ? 'Hide details'
                                        : 'Sembunyikan'
                                      : lang === 'en'
                                        ? 'View snippet'
                                        : 'Lihat detail'}
                                  </span>
                                  {isSnippetOpen ? (
                                    <ChevronUp
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <ChevronDown
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>
                              )}

                              <button
                                type="button"
                                data-testid={`copy-snippet-step-${step.stepNumber}`}
                                onClick={() =>
                                  onCopySnippet(
                                    snippetKey,
                                    step.commandOrPrompt!
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-2.5 py-1 text-[12px] font-semibold text-[var(--v2-action)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
                              >
                                {copiedKey === snippetKey ? (
                                  <>
                                    <Check
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>
                                      {lang === 'en' ? 'Copied' : 'Tersalin'}
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <ClipboardCopy
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>
                                      {lang === 'en' ? 'Copy' : 'Salin'}
                                    </span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {isSnippetOpen && (
                            <pre className="overflow-x-auto border-t border-[var(--v2-border)] px-4 py-3.5 font-mono text-[13px] leading-[1.6] text-[var(--v2-text)] whitespace-pre-wrap break-words">
                              <code>{step.commandOrPrompt}</code>
                            </pre>
                          )}
                        </div>
                      )}

                      {/* Expected Result */}
                      <div className="border-t border-[var(--v2-border)]/70 pt-3 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                        <span className="font-semibold text-[var(--v2-text)]">
                          {lang === 'en'
                            ? 'Expected result: '
                            : 'Hasil yang diharapkan: '}
                        </span>
                        <PustakaInlineText text={step.expectedResult[lang]} />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 6. Troubleshooting (Progressive Disclosure) */}
        {activeTutorial.troubleshooting.length > 0 && (
          <section className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]">
            <button
              type="button"
              onClick={() => setShowTroubleshooting((prev) => !prev)}
              aria-expanded={showTroubleshooting}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer"
            >
              <span className="text-[15px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? `Troubleshooting common issues (${activeTutorial.troubleshooting.length})`
                  : `Jika menemui kendala (${activeTutorial.troubleshooting.length} solusi)`}
              </span>
              {showTroubleshooting ? (
                <ChevronUp
                  className="h-4 w-4 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
              ) : (
                <ChevronDown
                  className="h-4 w-4 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
              )}
            </button>

            {showTroubleshooting && (
              <div className="divide-y divide-[var(--v2-border)] border-t border-[var(--v2-border)]">
                {activeTutorial.troubleshooting.map((tr, idx) => (
                  <div key={idx} className="space-y-1.5 px-5 py-4">
                    <p className="text-[14.5px] font-semibold text-[var(--v2-text)]">
                      {tr.symptom[lang]}
                    </p>
                    <p className="text-[14px] leading-[1.65] text-[var(--v2-text-secondary)]">
                      {tr.solution[lang]}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 7. Final Verification Checklist (explicitly separated from steps) */}
        <section
          data-testid="tutorial-verification-checklist"
          className="space-y-4 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[17px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'Final Verification Checklist'
                  : 'Verifikasi Akhir'}
              </h2>
              <p className="mt-0.5 text-[13.5px] text-[var(--v2-text-secondary)] tabular-nums">
                {lang === 'en'
                  ? `${metrics.checklistCompleted} of ${metrics.checklistTotal} verification checks completed (saved in this browser)`
                  : `${metrics.checklistCompleted} dari ${metrics.checklistTotal} poin verifikasi selesai (tersimpan di browser ini)`}
              </p>
            </div>

            {metrics.checklistCompleted > 0 && (
              <button
                type="button"
                onClick={() => onResetChecklist(activeTutorial.id)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-brand)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'Reset' : 'Ulangi'}</span>
              </button>
            )}
          </div>

          <div className="space-y-2">
            {activeTutorial.checklist.map((item, idx) => {
              const checked = doneIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  data-testid={`tutorial-checklist-item-${idx}`}
                  onClick={() => onToggleChecklist(activeTutorial.id, idx)}
                  className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/25'
                      : 'border-[var(--v2-border)] bg-[var(--v2-bg)] hover:border-[var(--v2-action)]/40'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-[14.5px] leading-[1.55] ${
                      checked
                        ? 'text-[var(--v2-text-secondary)] line-through'
                        : 'text-[var(--v2-text)]'
                    }`}
                  >
                    <PustakaInlineText text={item[lang]} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 8. Honest Note & Related Materials */}
        <section className="space-y-5 border-t border-[var(--v2-border)] pt-6">
          <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
            <p>{activeTutorial.honestSampleNote[lang]}</p>
          </div>

          {activeTutorial.relatedLinks.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
                {lang === 'en' ? 'Next Related Steps' : 'Materi Terkait'}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {activeTutorial.relatedLinks.map((link, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onCrossLink(link)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-action)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
                  >
                    <span>{link.label[lang]}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </article>
    );
  }

  // =========================================================================
  // LEVEL 2: TUTORIAL CATALOG VIEW
  // =========================================================================
  return (
    <div data-testid="pustaka-tutorial-catalog" className="space-y-8 pb-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === 'en' ? 'Back to Learn AI' : 'Kembali ke Belajar AI'}
          </span>
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[640px]">
            <h1 className="text-[26px] font-bold tracking-[-0.02em] text-[var(--v2-text)] sm:text-[30px]">
              {lang === 'en' ? 'Practical Tutorials' : 'Tutorial Praktik'}
            </h1>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Step-by-step hands-on guides with prerequisites, security reminders, and a verification checklist.'
                : 'Panduan langkah demi langkah lengkap dengan persiapan awal, catatan keamanan, dan daftar verifikasi akhir.'}
            </p>
          </div>

          <div className="w-full sm:w-[280px]">
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2.5 focus-within:border-[var(--v2-action)]">
              <Search
                className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={
                  lang === 'en' ? 'Filter practical tutorials' : 'Cari tutorial praktik'
                }
                placeholder={
                  lang === 'en' ? 'Filter tutorials...' : 'Cari tutorial...'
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

      {/* Track Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            {
              id: 'all',
              label:
                lang === 'en'
                  ? `All (${PUSTAKA_TUTORIALS.length})`
                  : `Semua (${PUSTAKA_TUTORIALS.length})`,
            },
            {
              id: 'motion-graphics',
              label: 'Motion Graphics & Remotion (3)',
            },
            {
              id: 'claude-n8n',
              label: 'Claude Code, Skills & n8n (3)',
            },
          ] as const
        ).map((tab) => {
          const active = trackFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTrackFilter(tab.id)}
              aria-pressed={active}
              className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                  : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Compact Scannable Tutorial Cards */}
      {filteredTutorials.length === 0 ? (
        <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center">
          <p className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? `No tutorial matches "${query}".`
              : `Tidak ada tutorial yang cocok dengan "${query}".`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTutorials.map((tut) => {
            const metrics = getTutorialProgressMetrics(
              tut,
              checklists[tut.id] ?? []
            );
            return (
              <button
                key={tut.id}
                type="button"
                data-testid={`pustaka-tutorial-card-${tut.id}`}
                onClick={() => onSelectTutorial(tut.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
              >
                <div>
                  <p className="text-[12.5px] font-medium text-[var(--v2-brand)]">
                    {getTrackLabel(tut.track, lang)} ·{' '}
                    {translateDifficulty(tut.difficulty, lang)} ·{' '}
                    {tut.estimatedTime[lang]}
                  </p>

                  <h2 className="mt-2.5 text-[17px] font-semibold leading-[1.4] text-[var(--v2-text)]">
                    <PustakaInlineText text={tut.title[lang]} />
                  </h2>

                  <p className="mt-2 line-clamp-2 text-[14px] leading-[1.6] text-[var(--v2-text-secondary)]">
                    <PustakaInlineText text={tut.subtitle[lang]} />
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)]/80 pt-4 text-[13px] tabular-nums">
                  <span className="text-[var(--v2-text-secondary)]">
                    {lang === 'en'
                      ? `${metrics.stepCount} steps · Checklist ${metrics.checklistCompleted}/${metrics.checklistTotal}`
                      : `${metrics.stepCount} langkah · Verifikasi ${metrics.checklistCompleted}/${metrics.checklistTotal}`}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--v2-action)]">
                    <span>
                      {lang === 'en' ? 'Open tutorial' : 'Buka tutorial'}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
