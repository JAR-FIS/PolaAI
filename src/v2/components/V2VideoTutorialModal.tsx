import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Info, Play, X } from 'lucide-react';
import type { AppLanguage } from '../../types/playbook';
import {
  VIDEO_EN_LANGUAGE_NOTICE,
  VIDEO_ILLUSTRATION_NOTICE,
  type TutorialVideoEntry,
} from '../tutorialVideos';

interface V2VideoTutorialModalProps {
  open: boolean;
  video: TutorialVideoEntry | null;
  lang: AppLanguage;
  contextNote?: string | null;
  onClose: () => void;
}

/**
 * Reusable privacy-enhanced YouTube tutorial modal (click-to-load only).
 * - Renders zero iframes when closed; unmounts iframe immediately on close to stop playback.
 * - Uses youtube-nocookie.com with native 9:16 portrait ratio constrained cleanly to viewport height.
 * - Provides Escape close, focus capture/restore, Indonesian audio notice in EN, illustration note,
 *   and a direct "Tonton di YouTube" / "Watch on YouTube" fallback link.
 */
export function V2VideoTutorialModal({
  open,
  video,
  lang,
  contextNote,
  onClose,
}: V2VideoTutorialModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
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
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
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

  if (!open || !video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-video-tutorial-modal-title"
      data-testid="v2-video-tutorial-modal"
      data-video-id={video.id}
      data-youtube-id={video.youtubeId}
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={
          lang === 'en' ? 'Close tutorial video' : 'Tutup video tutorial'
        }
        onClick={onClose}
        className="animate-backdrop-fade fixed inset-0 bg-slate-950/70 backdrop-blur-xs cursor-pointer"
      />

      {/* Modal Panel (compact portrait-friendly width & viewport-capped height) */}
      <div className="animate-modal-bounce relative z-10 flex max-h-[92dvh] w-full max-w-[440px] flex-col overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--v2-border)] px-4 py-3.5 sm:px-5">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en'
                ? `Short Video Tutorial · ${video.durationLabel.en}`
                : `Video Tutorial Singkat · ${video.durationLabel.id}`}
            </p>
            <h2
              id="v2-video-tutorial-modal-title"
              className="mt-0.5 text-[16px] font-bold leading-snug text-[var(--v2-text)] sm:text-[17px]"
            >
              {video.label[lang]}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            data-testid="v2-video-modal-close-btn"
            onClick={onClose}
            aria-label={
              lang === 'en'
                ? 'Close video tutorial modal'
                : 'Tutup jendela video tutorial'
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body: 9:16 Player + Description & Guardrail Notes */}
        <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto bg-[var(--v2-bg)] px-4 py-4 sm:px-5">
          {lang === 'en' && (
            <div
              data-testid="v2-video-en-language-notice"
              className="flex items-start gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-2 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]"
            >
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>{VIDEO_EN_LANGUAGE_NOTICE}</span>
            </div>
          )}

          {/* Native 9:16 Aspect Ratio Frame capped safely within viewport */}
          <div className="mx-auto flex justify-center">
            <div
              data-testid="v2-video-player-frame"
              className="relative aspect-[9/16] h-[min(56dvh,460px)] max-w-full overflow-hidden rounded-xl border border-[var(--v2-border)] bg-slate-950 shadow-sm"
            >
              <iframe
                data-testid="v2-video-youtube-iframe"
                src={video.embedUrl}
                title={video.label[lang]}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <p className="text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
            {video.description[lang]}
          </p>

          {contextNote && (
            <div
              data-testid="v2-video-context-note"
              className="flex items-start gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-2.5 text-[12px] leading-relaxed text-[var(--v2-text)]"
            >
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>{contextNote}</span>
            </div>
          )}

          <p
            data-testid="v2-video-illustration-notice"
            className="text-[11.5px] leading-relaxed text-[var(--v2-text-secondary)]"
          >
            {VIDEO_ILLUSTRATION_NOTICE[lang]}
          </p>
        </div>

        {/* Footer: Reliable External YouTube Fallback */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 sm:px-5">
          <span className="text-[12px] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'Player not loading?'
              : 'Video tidak muncul di browser?'}
          </span>
          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="v2-video-youtube-fallback"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--v2-brand)]/35 bg-[var(--v2-soft-accent)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span>
              {lang === 'en' ? 'Watch on YouTube' : 'Tonton di YouTube'}
            </span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

interface V2VideoTutorialTriggerProps {
  video: TutorialVideoEntry;
  lang: AppLanguage;
  label?: string;
  variant: 'compact-button' | 'home-thumbnail';
  testId?: string;
  onOpen: () => void;
}

/**
 * Reusable trigger for opening a PolaAI tutorial video modal.
 * - `compact-button`: concise inline button with Play icon, descriptive label, and duration.
 * - `home-thumbnail`: compact right-hand video preview on desktop (with safe fallback if thumbnail
 *   cannot load) and a slim horizontal trigger on mobile to avoid tall portrait bloat.
 */
export function V2VideoTutorialTrigger({
  video,
  lang,
  label,
  variant,
  testId,
  onOpen,
}: V2VideoTutorialTriggerProps) {
  const [thumbFailed, setThumbFailed] = useState(false);

  useEffect(() => {
    setThumbFailed(false);
  }, [video.youtubeId]);

  const resolvedLabel = label ?? video.label[lang];
  const durationText = video.durationLabel[lang];

  if (variant === 'compact-button') {
    return (
      <button
        type="button"
        data-testid={testId ?? `v2-video-trigger-${video.id}`}
        data-video-id={video.id}
        onClick={onOpen}
        className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2 text-left text-[12.5px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-brand)]/45 hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
      >
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
        </span>
        <span>{resolvedLabel}</span>
        <span className="font-mono text-[11px] font-medium text-[var(--v2-text-secondary)]">
          · {durationText}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-testid={testId ?? `v2-video-trigger-${video.id}`}
      data-video-id={video.id}
      onClick={onOpen}
      aria-label={`${resolvedLabel} (${durationText})`}
      className="group w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded-2xl"
    >
      {/* Mobile & Tablet (<lg): slim compact horizontal trigger below the 3 steps */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 transition-colors group-hover:border-[var(--v2-action)]/45 group-hover:bg-[var(--v2-soft-accent)]/40 lg:hidden">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)] transition-colors group-hover:bg-[var(--v2-action)] group-hover:text-white">
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-semibold text-[var(--v2-text)]">
              {resolvedLabel}
            </p>
            <p className="text-[12px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? `Watch short tutorial · ${durationText}`
                : `Tonton tutorial singkat · ${durationText}`}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
          {durationText}
        </span>
      </div>

      {/* Desktop (lg+): restrained compact right-hand video card that does not dominate */}
      <div className="hidden overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-xs transition-colors group-hover:border-[var(--v2-action)]/50 lg:block">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--v2-soft-accent)]">
          {!thumbFailed ? (
            <img
              src={video.thumbnailUrl}
              alt={resolvedLabel}
              loading="lazy"
              onError={() => setThumbFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#523596]/15 to-[#6D42C7]/25 px-3 text-center">
              <span className="text-[11px] font-semibold text-[var(--v2-brand)]">
                PolaAI · {durationText}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-slate-950/25 transition-colors group-hover:bg-slate-950/15" />
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--v2-action)] text-white shadow-md transition-transform group-hover:scale-105">
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          </span>
          <span className="absolute bottom-2 right-2 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
            {durationText}
          </span>
        </div>

        <div className="px-3.5 py-2.5">
          <p className="text-[13px] font-semibold leading-snug text-[var(--v2-text)] group-hover:text-[var(--v2-brand)]">
            {resolvedLabel}
          </p>
          <p className="mt-0.5 text-[11.5px] text-[var(--v2-text-secondary)]">
            {lang === 'en' ? 'Video tutorial (ID)' : 'Video tutorial singkat'}
          </p>
        </div>
      </div>
    </button>
  );
}
