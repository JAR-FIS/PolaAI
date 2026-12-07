import { useEffect, useRef, useState } from 'react';
import {
  BookOpenText,
  Info,
  Lightbulb,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
  Image as ImageIcon,
} from 'lucide-react';
import type { AppLanguage } from '../../types/playbook';
import {
  WORKFLOW_EN_POSTER_NOTICE,
  WORKFLOW_ROLE_LABELS,
  type ResolvedGuideVisualWorkflow,
} from '../workflowVisualMapping';

interface V2WorkflowPosterModalProps {
  open: boolean;
  workflow: ResolvedGuideVisualWorkflow;
  lang: AppLanguage;
  onClose: () => void;
}

const ZOOM_STEPS = [1, 1.25, 1.5, 2] as const;

export function V2WorkflowPosterModal({
  open,
  workflow,
  lang,
  onClose,
}: V2WorkflowPosterModalProps) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const [activeView, setActiveView] = useState<'diagram' | 'transcript'>(
    'diagram'
  );
  const [imageError, setImageError] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Reset modal view state whenever opened or poster changes
  useEffect(() => {
    if (!open || !workflow.poster) return;
    setZoomIndex(0);
    setActiveView('diagram');
    setImageError(false);
  }, [open, workflow.poster?.id]);

  // Focus management, body scroll lock, and keyboard controls (Escape, +, -, 0)
  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === '+' || event.key === '=') {
        setZoomIndex((prev) => Math.min(prev + 1, ZOOM_STEPS.length - 1));
      } else if (event.key === '-' || event.key === '_') {
        setZoomIndex((prev) => Math.max(prev - 1, 0));
      } else if (event.key === '0') {
        setZoomIndex(0);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open || !workflow.poster) return null;

  const { poster } = workflow;
  const zoomLevel = ZOOM_STEPS[zoomIndex];
  const zoomPercent = Math.round(zoomLevel * 100);
  const canZoomOut = zoomIndex > 0;
  const canZoomIn = zoomIndex < ZOOM_STEPS.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-workflow-poster-modal-title"
      data-testid="v2-workflow-poster-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={
          lang === 'en' ? 'Close workflow diagram' : 'Tutup diagram pola kerja'
        }
        onClick={onClose}
        className="animate-backdrop-fade fixed inset-0 bg-slate-950/70 backdrop-blur-xs cursor-pointer"
      />

      {/* Modal Panel */}
      <div className="animate-modal-bounce relative z-10 flex max-h-[92dvh] w-full max-w-[960px] flex-col overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--v2-border)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[var(--v2-brand)]">
              {workflow.attributionText}
            </p>
            <h2
              id="v2-workflow-poster-modal-title"
              className="mt-0.5 text-[16px] font-bold leading-snug text-[var(--v2-text)] sm:text-[18px]"
            >
              {poster.title[lang]}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--v2-text-secondary)]">
              {poster.subtitle[lang]}
            </p>
            {workflow.posterRelevance === 'alternative-reference' &&
              workflow.posterRelationNote && (
                <p
                  data-testid="v2-poster-modal-alt-ref-note"
                  className="mt-2 inline-flex items-start gap-1.5 rounded-lg border border-amber-300/60 bg-amber-50/80 px-2.5 py-1.5 text-[12px] leading-snug text-amber-950 dark:border-amber-700/40 dark:bg-amber-950/30 dark:text-amber-100"
                >
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{workflow.posterRelationNote}</span>
                </p>
              )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            data-testid="v2-workflow-poster-close-btn"
            onClick={onClose}
            aria-label={
              lang === 'en'
                ? 'Close workflow diagram modal'
                : 'Tutup jendela diagram pola kerja'
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Toolbar: Diagram / Text Transcript Switch + Zoom Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--v2-border)] bg-[var(--v2-bg)]/80 px-4 py-2.5 sm:px-6">
          <div
            role="tablist"
            aria-label={
              lang === 'en' ? 'Diagram display mode' : 'Mode tampilan diagram'
            }
            className="inline-flex items-center rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-1 text-[13px]"
          >
            <button
              type="button"
              role="tab"
              data-testid="v2-poster-tab-diagram"
              aria-selected={activeView === 'diagram'}
              onClick={() => setActiveView('diagram')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                activeView === 'diagram'
                  ? 'bg-[var(--v2-action)] text-white'
                  : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Visual Diagram' : 'Diagram Visual'}</span>
            </button>
            <button
              type="button"
              role="tab"
              data-testid="v2-poster-tab-transcript"
              aria-selected={activeView === 'transcript'}
              onClick={() => setActiveView('transcript')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                activeView === 'transcript'
                  ? 'bg-[var(--v2-action)] text-white'
                  : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Accessible Text' : 'Versi Teks Langkah'}
              </span>
            </button>
          </div>

          {activeView === 'diagram' && (
            <div
              className="flex items-center gap-1.5"
              aria-label={lang === 'en' ? 'Zoom controls' : 'Kontrol perbesaran'}
            >
              <button
                type="button"
                data-testid="v2-poster-zoom-out"
                disabled={!canZoomOut}
                onClick={() =>
                  setZoomIndex((prev) => Math.max(prev - 1, 0))
                }
                aria-label={lang === 'en' ? 'Zoom out' : 'Perkecil diagram'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/45 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                data-testid="v2-poster-zoom-value"
                className="min-w-[52px] text-center font-mono text-[12px] font-semibold text-[var(--v2-text)] tabular-nums"
              >
                {zoomPercent}%
              </span>
              <button
                type="button"
                data-testid="v2-poster-zoom-in"
                disabled={!canZoomIn}
                onClick={() =>
                  setZoomIndex((prev) =>
                    Math.min(prev + 1, ZOOM_STEPS.length - 1)
                  )
                }
                aria-label={lang === 'en' ? 'Zoom in' : 'Perbesar diagram'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/45 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-testid="v2-poster-zoom-reset"
                disabled={zoomIndex === 0}
                onClick={() => setZoomIndex(0)}
                aria-label={lang === 'en' ? 'Reset zoom' : 'Reset ukuran'}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-2.5 text-[12px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Content Body */}
        <div className="min-h-0 flex-1 overflow-auto bg-[var(--v2-bg)] p-3 sm:p-5">
          {lang === 'en' && activeView === 'diagram' && (
            <div
              data-testid="v2-poster-en-notice"
              className="mx-auto mb-4 flex max-w-[740px] flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-[13px] text-[var(--v2-text-secondary)]"
            >
              <span className="flex items-start gap-2">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <span>{WORKFLOW_EN_POSTER_NOTICE}</span>
              </span>
              <button
                type="button"
                onClick={() => setActiveView('transcript')}
                className="shrink-0 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
              >
                Read English steps
              </button>
            </div>
          )}

          {activeView === 'diagram' ? (
            <div className="mx-auto flex justify-center">
              {imageError ? (
                <div className="max-w-md rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 text-center">
                  <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'Could not load the diagram image.'
                      : 'Gambar diagram tidak dapat dimuat.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveView('transcript')}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
                  >
                    <BookOpenText className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Open Accessible Text Version'
                        : 'Buka Versi Teks Langkah'}
                    </span>
                  </button>
                </div>
              ) : (
                <div
                  className="rounded-xl border border-[var(--v2-border)] bg-white p-1.5 shadow-sm transition-all"
                  style={{
                    width:
                      zoomLevel === 1
                        ? 'min(100%, 720px)'
                        : `${Math.round(720 * zoomLevel)}px`,
                  }}
                >
                  <img
                    src={poster.assetPath}
                    alt={poster.alt[lang]}
                    width={poster.width}
                    height={poster.height}
                    data-testid="v2-workflow-poster-img"
                    onError={() => setImageError(true)}
                    className="block h-auto w-full rounded-lg select-none"
                  />
                </div>
              )}
            </div>
          ) : (
            <div
              data-testid="v2-workflow-poster-transcript"
              className="mx-auto max-w-[740px] space-y-4"
            >
              <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
                <p className="text-[13px] font-medium text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? `Full text version of "${poster.title.en}" (${poster.transcriptSteps.length} steps)`
                    : `Versi teks lengkap dari "${poster.title.id}" (${poster.transcriptSteps.length} langkah)`}
                </p>
                <ol className="mt-4 space-y-3">
                  {poster.transcriptSteps.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="flex items-start gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] font-mono text-[12px] font-bold text-[var(--v2-brand)]">
                        {step.stepNumber}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md border border-[var(--v2-border)] bg-[var(--v2-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--v2-brand)]">
                            {WORKFLOW_ROLE_LABELS[step.role][lang]}
                          </span>
                          <h3 className="text-[14px] font-semibold text-[var(--v2-text)]">
                            {step.title[lang]}
                          </h3>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                          {step.detail[lang]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[var(--v2-soft-accent)] px-4 py-3 text-[13px] text-[var(--v2-text)]">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="font-semibold text-[var(--v2-brand)]">
                      {poster.tipsLabel[lang]}:
                    </strong>{' '}
                    {poster.tipsText[lang]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Notes */}
        <div className="border-t border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 sm:px-6">
          <div className="space-y-1 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
            {workflow.toolFlexibilityNote && (
              <p className="text-[var(--v2-text)]">
                {workflow.toolFlexibilityNote}
              </p>
            )}
            <p>{workflow.reviewGuardrailNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
