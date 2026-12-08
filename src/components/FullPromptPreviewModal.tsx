import { useEffect, useRef } from 'react';
import { Check, Copy, Info, TerminalSquare, X } from 'lucide-react';
import type { AppLanguage } from '../types/playbook';
import type { PromptSegment } from '../utils/promptParser';

export interface FullPromptPreviewModalProps {
  open: boolean;
  lang: AppLanguage;
  /** Concise context subtitle (active guide or active prompt title) */
  contextTitle?: string;
  /** Exact compiled Master Prompt plain text (single source of truth with clipboard & preview) */
  compiledPrompt: string;
  /** Parsed presentation segments from composeMasterPromptFinal so unfilled placeholders stay highlighted */
  segments?: PromptSegment[];
  /** Shared copy state from PromptBuilderTab */
  copyStatus: string;
  isCopyCurrent: boolean;
  copiedRecently: boolean;
  isCopyStale: boolean;
  /** Optional guidance notice shown when user copied with missing main fields */
  missingRequiredCount?: number;
  attemptedCopyWithMissing?: boolean;
  copiedLabel: string;
  onCopy: () => void;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  'a[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Accessible Full Master Prompt Preview Modal.
 *
 * - Displays the exact `compiledPrompt` string without truncation.
 * - Uses the exact shared `onCopy` handler so clipboard content, validation,
 *   copied/stale state, and PostCopyNextSteps stay 100% in sync.
 * - Implements dialog semantics, Escape close, Tab/Shift+Tab focus trap,
 *   body scroll lock, focus restoration on close, and zero stacking conflict
 *   with Cmd/Ctrl+K Global Search.
 */
export function FullPromptPreviewModal({
  open,
  lang,
  contextTitle,
  compiledPrompt,
  segments,
  copyStatus,
  isCopyCurrent,
  copiedRecently,
  isCopyStale,
  missingRequiredCount = 0,
  attemptedCopyWithMissing = false,
  copiedLabel,
  onCopy,
  onClose,
}: FullPromptPreviewModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent stacking conflict if user triggers Global Search shortcut (Cmd/Ctrl+K)
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        onClose();
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const modalTitle =
    lang === 'en' ? 'Full AI Instructions' : 'Instruksi AI Lengkap';

  return (
    <div
      data-testid="full-prompt-preview-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs transition-opacity duration-150 sm:p-6 motion-reduce:transition-none"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="full-prompt-preview-modal-title"
        data-testid="full-prompt-preview-modal"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-2xl"
      >
        {/* Sticky Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
              <TerminalSquare className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="full-prompt-preview-modal-title"
                className="text-[15.5px] font-bold leading-snug text-[var(--v2-text)] sm:text-[17px]"
              >
                {modalTitle}
              </h2>
              {contextTitle && (
                <p className="mt-0.5 truncate text-[12.5px] text-[var(--v2-text-secondary)]">
                  {contextTitle}
                </p>
              )}
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            data-testid="full-prompt-modal-close-x"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close modal' : 'Tutup dialog'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-brand)]/40 hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Optional required-field guidance banner (parity with inline preview) */}
        {attemptedCopyWithMissing && missingRequiredCount > 0 && (
          <div
            data-testid="full-prompt-modal-required-guidance"
            className="flex shrink-0 items-start gap-2 border-b border-amber-200/70 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-800 sm:px-6 dark:border-amber-500/25 dark:bg-amber-950/35 dark:text-amber-200"
          >
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              {lang === 'en'
                ? `Instruction copied. Tip: ${missingRequiredCount} main field(s) are still empty — fill them in for a sharper result, or replace the bracketed placeholders directly in your AI app.`
                : `Instruksi sudah disalin. Tips: masih ada ${missingRequiredCount} kolom utama yang kosong — isi agar hasil AI lebih tepat sasaran, atau ganti langsung saat menempel di aplikasi AI.`}
            </p>
          </div>
        )}

        {/* Scrollable Full Master Prompt Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <pre
            data-testid="full-prompt-modal-text"
            className="whitespace-pre-wrap break-words font-mono text-[13px] leading-7 text-[var(--v2-text)] select-text"
          >
            {segments && segments.length > 0
              ? segments.map((segment, index) => {
                  if (segment.type === 'variable' && !segment.filled) {
                    return (
                      <mark
                        key={index}
                        data-testid="full-prompt-modal-unfilled-placeholder"
                        data-placeholder-state="unfilled"
                        className="rounded-md bg-amber-100/90 px-1.5 py-0.5 font-semibold text-amber-950 ring-1 ring-amber-300/80 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-500/40"
                      >
                        {segment.content}
                      </mark>
                    );
                  }
                  if (segment.type === 'variable' && segment.filled) {
                    return (
                      <span key={index} data-placeholder-state="filled">
                        {segment.content}
                      </span>
                    );
                  }
                  return <span key={index}>{segment.content}</span>;
                })
              : compiledPrompt}
          </pre>
        </div>

        {/* Sticky Always-Reachable Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3 sm:px-6 sm:py-3.5">
          <p className="hidden text-[12px] text-[var(--v2-text-secondary)] sm:block">
            {lang === 'en'
              ? 'Exact text ready to paste into your AI app.'
              : 'Teks lengkap ini sama persis dengan yang akan disalin ke aplikasi AI.'}
          </p>
          <div className="flex w-full items-center justify-end gap-2.5 sm:w-auto">
            <button
              type="button"
              data-testid="full-prompt-modal-close-btn"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2 text-[13px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-brand)]/40 hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              {lang === 'en' ? 'Close' : 'Tutup'}
            </button>
            <button
              type="button"
              data-testid="full-prompt-modal-copy-btn"
              data-copy-status={copyStatus}
              onClick={onCopy}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
            >
              {isCopyCurrent && copiedRecently ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{copiedLabel}</span>
                </>
              ) : isCopyStale ? (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Copy Latest Version'
                      : 'Salin Versi Terbaru'}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Copy AI Instruction'
                      : 'Salin Instruksi AI'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
