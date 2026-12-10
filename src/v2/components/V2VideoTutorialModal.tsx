import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  Play,
  Search,
  X,
} from 'lucide-react';
import type { AppLanguage } from '../../types/playbook';
import {
  TUTORIAL_VIDEO_LIST,
  VIDEO_EN_LANGUAGE_NOTICE,
  VIDEO_GEMINI_NEON_LIMITATION_NOTE,
  VIDEO_ILLUSTRATION_NOTICE,
  formatTutorialVideoPosition,
  getNextTutorialVideo,
  getPreviousTutorialVideo,
  getTutorialVideoById,
  getTutorialVideoIndex,
  resolveTutorialVideoCta,
  type TutorialVideoEntry,
  type TutorialVideoGuideDestination,
  type TutorialVideoId,
  type TutorialVideoOriginContext,
} from '../tutorialVideos';
import { useVideoTutorialActions } from '../VideoTutorialActionContext';

interface V2VideoTutorialModalProps {
  open: boolean;
  video: TutorialVideoEntry | null;
  lang: AppLanguage;
  contextNote?: string | null;
  /** Origin page/guide context preserved independently of activeVideoId during Previous/Next browsing */
  originContext?: TutorialVideoOriginContext | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Reusable privacy-enhanced YouTube tutorial modal (click-to-load only).
 * - Renders zero iframes when closed; unmounts iframe immediately on close or video switch to stop playback.
 * - Allows non-looping Previous/Next browsing across all 3 official videos without mutating underlying page state.
 * - Sticky footer provides a contextual primary CTA matching the active video plus a direct YouTube link.
 * - Implements Tab/Shift+Tab focus trap, Escape close, and destination-safe focus management on CTA actions.
 */
export function V2VideoTutorialModal({
  open,
  video,
  lang,
  contextNote,
  originContext,
  onClose,
}: V2VideoTutorialModalProps) {
  const {
    openGlobalSearch,
    openGuide,
    openGuideWithPathway,
    openSmartPrompt,
  } = useVideoTutorialActions();
  const [activeVideoId, setActiveVideoId] = useState<TutorialVideoId | null>(
    video?.id ?? null
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);

  // Sync initial video whenever modal opens or caller changes video prop
  useEffect(() => {
    if (open && video) {
      setActiveVideoId(video.id);
    }
  }, [open, video]);

  // Reset modal body scroll position cleanly when switching videos
  useEffect(() => {
    if (!open || !activeVideoId) return;
    bodyScrollRef.current?.scrollTo({ top: 0 });
  }, [open, activeVideoId]);

  useEffect(() => {
    if (!open) return;

    skipRestoreFocusRef.current = false;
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
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !panelRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          !active ||
          active === last ||
          !panelRef.current.contains(active)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (!skipRestoreFocusRef.current) {
        previousFocusRef.current?.focus();
      }
    };
  }, [open, onClose]);

  if (!open || !video) return null;

  const activeVideo = activeVideoId
    ? getTutorialVideoById(activeVideoId)
    : video;
  const currentIndex = getTutorialVideoIndex(activeVideo.id);
  const prevVideo = getPreviousTutorialVideo(activeVideo.id);
  const nextVideo = getNextTutorialVideo(activeVideo.id);
  const positionLabel = formatTutorialVideoPosition(
    currentIndex,
    TUTORIAL_VIDEO_LIST.length,
    lang
  );

  // Preserve caller's contextual note on the initially opened video;
  // when browsing to Video 02 from another video, always surface its Gemini Neon limitation note.
  const activeContextNote =
    activeVideo.id === video.id
      ? (contextNote ?? null)
      : activeVideo.id === 'gemini-neon-workflow'
        ? VIDEO_GEMINI_NEON_LIMITATION_NOTE[lang]
        : null;

  const resolvedCta = resolveTutorialVideoCta(activeVideo, originContext);

  const handleSingleCta = () => {
    if (resolvedCta.mode !== 'single') return;
    skipRestoreFocusRef.current = true;
    onClose();
    if (resolvedCta.kind === 'open-global-search') {
      openGlobalSearch();
    } else if (resolvedCta.kind === 'open-guide') {
      openGuide(resolvedCta.destination);
    } else if (resolvedCta.kind === 'open-guide-pathway') {
      openGuideWithPathway(resolvedCta.destination);
    } else if (resolvedCta.kind === 'open-smart-prompt') {
      openSmartPrompt();
    }
  };

  const handleChoiceCta = (destination: TutorialVideoGuideDestination) => {
    skipRestoreFocusRef.current = true;
    onClose();
    openGuide(destination);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-video-tutorial-modal-title"
      data-testid="v2-video-tutorial-modal"
      data-video-id={activeVideo.id}
      data-youtube-id={activeVideo.youtubeId}
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
    >
      {/* Backdrop */}
      <button
        type="button"
        tabIndex={-1}
        aria-label={
          lang === 'en' ? 'Close tutorial video' : 'Tutup video tutorial'
        }
        onClick={onClose}
        className="animate-backdrop-fade fixed inset-0 bg-slate-950/70 backdrop-blur-xs cursor-pointer"
      />

      {/* Modal Panel (compact portrait-friendly width & viewport-capped height) */}
      <div
        ref={panelRef}
        className="animate-modal-bounce relative z-10 flex max-h-[92dvh] w-full max-w-[440px] flex-col overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--v2-border)] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[var(--v2-brand)]">
              {activeVideo.durationLabel
                ? lang === 'en'
                  ? `Short Video Tutorial · ${activeVideo.durationLabel.en}`
                  : `Video Tutorial Singkat · ${activeVideo.durationLabel.id}`
                : 'Video tutorial'}
            </p>
            <h2
              id="v2-video-tutorial-modal-title"
              className="mt-0.5 text-[16px] font-bold leading-snug text-[var(--v2-text)] sm:text-[17px]"
            >
              {activeVideo.label[lang]}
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

        {/* Scrollable Body: 9:16 Player + Compact Navigation + Description & Guardrail Notes */}
        <div
          ref={bodyScrollRef}
          className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[var(--v2-bg)] px-4 py-3.5 sm:px-5 sm:py-4"
        >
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
              className="relative aspect-[9/16] h-[min(50dvh,420px)] max-w-full overflow-hidden rounded-xl border border-[var(--v2-border)] bg-slate-950 shadow-sm"
            >
              <iframe
                key={activeVideo.youtubeId}
                data-testid="v2-video-youtube-iframe"
                src={activeVideo.embedUrl}
                title={activeVideo.label[lang]}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>

          {/* Compact Previous / Position / Next Navigation (non-looping) */}
          <nav
            aria-label={
              lang === 'en' ? 'Tutorial video navigation' : 'Navigasi video tutorial'
            }
            data-testid="v2-video-nav"
            className="flex items-center justify-between gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-2 py-1.5"
          >
            <button
              type="button"
              data-testid="v2-video-nav-prev"
              disabled={!prevVideo}
              onClick={() => {
                if (prevVideo) setActiveVideoId(prevVideo.id);
              }}
              aria-label={
                lang === 'en' ? 'Previous video' : 'Video sebelumnya'
              }
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-[var(--v2-text)] transition-colors hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--v2-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Previous' : 'Sebelumnya'}
              </span>
            </button>

            <span
              data-testid="v2-video-nav-position"
              aria-live="polite"
              className="font-mono text-[12px] font-semibold text-[var(--v2-text-secondary)]"
            >
              {positionLabel}
            </span>

            <button
              type="button"
              data-testid="v2-video-nav-next"
              disabled={!nextVideo}
              onClick={() => {
                if (nextVideo) setActiveVideoId(nextVideo.id);
              }}
              aria-label={lang === 'en' ? 'Next video' : 'Video berikutnya'}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-[var(--v2-text)] transition-colors hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--v2-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Next' : 'Berikutnya'}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </nav>

          <p
            data-testid="v2-video-description"
            className="text-[13px] leading-relaxed text-[var(--v2-text-secondary)]"
          >
            {activeVideo.description[lang]}
          </p>

          {activeContextNote && (
            <div
              data-testid="v2-video-context-note"
              className="flex items-start gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-2.5 text-[12px] leading-relaxed text-[var(--v2-text)]"
            >
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>{activeContextNote}</span>
            </div>
          )}

          <p
            data-testid="v2-video-illustration-notice"
            className="text-[11.5px] leading-relaxed text-[var(--v2-text-secondary)]"
          >
            {VIDEO_ILLUSTRATION_NOTICE[lang]}
          </p>
        </div>

        {/* Sticky Footer: Contextual Primary CTA (or compact dual choice) + Understated YouTube Link */}
        <div
          data-testid="v2-video-modal-footer"
          className="flex shrink-0 flex-col gap-2 border-t border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 sm:px-5"
        >
          {resolvedCta.mode === 'choice' ? (
            <div
              data-testid="v2-video-dual-cta"
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {resolvedCta.choices.map((choice, idx) => (
                <button
                  key={choice.destination.guideId}
                  type="button"
                  data-testid={`v2-video-cta-choice-${idx}`}
                  data-target-guide-id={choice.destination.guideId}
                  onClick={() => handleChoiceCta(choice.destination)}
                  className={
                    idx === 0
                      ? 'inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--v2-action)] px-3 py-2 text-center text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--v2-surface)]'
                      : 'inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--v2-action)]/45 bg-[var(--v2-soft-accent)] px-3 py-2 text-center text-[12.5px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--v2-surface)]'
                  }
                >
                  <span>{choice.label[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              data-testid="v2-video-primary-cta"
              data-cta-kind={resolvedCta.kind}
              onClick={handleSingleCta}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--v2-surface)]"
            >
              {resolvedCta.kind === 'open-global-search' ? (
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : null}
              <span>{resolvedCta.label[lang]}</span>
              {resolvedCta.kind === 'open-guide' ||
              resolvedCta.kind === 'open-guide-pathway' ||
              resolvedCta.kind === 'open-smart-prompt' ? (
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : null}
            </button>
          )}

          <div className="flex justify-center">
            <a
              href={activeVideo.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="v2-video-youtube-fallback"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              <span>
                {lang === 'en' ? 'Watch on YouTube' : 'Tonton di YouTube'}
              </span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface V2VideoTutorialTriggerProps {
  video: TutorialVideoEntry;
  lang: AppLanguage;
  label?: string;
  variant: 'compact-button' | 'home-thumbnail' | 'guide-header';
  /** Optional short eyebrow/subtitle label (e.g., "Tutorial umum" for Video 01 fallback) */
  categoryBadge?: string | null;
  testId?: string;
  onOpen: () => void;
}

/**
 * Reusable trigger for opening a PolaAI tutorial video modal.
 * - `compact-button`: concise inline button with Play icon, descriptive label, and duration.
 * - `home-thumbnail`: compact right-hand video preview on desktop (with safe fallback if thumbnail
 *   cannot load) and a slim horizontal trigger on mobile to avoid tall portrait bloat.
 * - `guide-header`: restrained right-hand video card for guide headers (180-240px desktop width)
 *   matching the Home visual style, stacking as a compact horizontal row on mobile/tablet.
 */
export function V2VideoTutorialTrigger({
  video,
  lang,
  label,
  variant,
  categoryBadge,
  testId,
  onOpen,
}: V2VideoTutorialTriggerProps) {
  const [thumbFailed, setThumbFailed] = useState(false);

  useEffect(() => {
    setThumbFailed(false);
  }, [video.youtubeId]);

  const resolvedLabel = label ?? video.label[lang];
  const durationText = video.durationLabel ? video.durationLabel[lang] : null;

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
        {durationText && (
          <span
            data-testid="v2-video-duration-badge"
            className="font-mono text-[11px] font-medium text-[var(--v2-text-secondary)]"
          >
            · {durationText}
          </span>
        )}
      </button>
    );
  }

  const isGuideHeader = variant === 'guide-header';
  const mobileSubline = categoryBadge
    ? durationText
      ? `${categoryBadge} · ${durationText}`
      : categoryBadge
    : durationText
      ? lang === 'en'
        ? `Watch short tutorial · ${durationText}`
        : `Tonton tutorial singkat · ${durationText}`
      : 'Video tutorial';
  const desktopSubline = categoryBadge
    ? categoryBadge
    : durationText
      ? lang === 'en'
        ? 'Short video tutorial (ID)'
        : 'Video tutorial singkat'
      : lang === 'en'
        ? 'Video tutorial (ID)'
        : 'Video tutorial';

  return (
    <button
      type="button"
      data-testid={testId ?? `v2-video-trigger-${video.id}`}
      data-video-id={video.id}
      data-video-fallback={categoryBadge ? 'general' : 'contextual'}
      onClick={onOpen}
      aria-label={`${resolvedLabel}${categoryBadge ? ` — ${categoryBadge}` : ''}${durationText ? ` (${durationText})` : ''}`}
      className="group w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] rounded-2xl"
    >
      {/* Mobile & Tablet (<lg): slim compact horizontal trigger */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2.5 transition-colors group-hover:border-[var(--v2-action)]/45 group-hover:bg-[var(--v2-soft-accent)]/40 lg:hidden">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)] transition-colors group-hover:bg-[var(--v2-action)] group-hover:text-white">
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-[var(--v2-text)]">
              {resolvedLabel}
            </p>
            <p className="truncate text-[12px] text-[var(--v2-text-secondary)]">
              {mobileSubline}
            </p>
          </div>
        </div>
        {durationText && (
          <span
            data-testid="v2-video-duration-badge"
            className="shrink-0 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--v2-brand)]"
          >
            {durationText}
          </span>
        )}
      </div>

      {/* Desktop (lg+): restrained compact right-hand video card that does not dominate */}
      <div className="hidden overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-xs transition-colors group-hover:border-[var(--v2-action)]/50 lg:block">
        <div
          className={`relative w-full overflow-hidden bg-[var(--v2-soft-accent)] ${
            isGuideHeader ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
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
                {durationText ? `PolaAI · ${durationText}` : 'PolaAI · Video'}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-slate-950/25 transition-colors group-hover:bg-slate-950/15" />
          <span
            className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--v2-action)] text-white shadow-md transition-transform group-hover:scale-105 ${
              isGuideHeader ? 'h-9 w-9' : 'h-11 w-11'
            }`}
          >
            <Play
              className={`ml-0.5 fill-current ${isGuideHeader ? 'h-4 w-4' : 'h-5 w-5'}`}
              aria-hidden="true"
            />
          </span>
          {durationText && (
            <span
              data-testid="v2-video-duration-badge"
              className="absolute bottom-2 right-2 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-white"
            >
              {durationText}
            </span>
          )}
        </div>

        <div className={isGuideHeader ? 'px-3 py-2' : 'px-3.5 py-2.5'}>
          <p
            className={`font-semibold leading-snug text-[var(--v2-text)] group-hover:text-[var(--v2-brand)] ${
              isGuideHeader ? 'line-clamp-2 text-[12.5px]' : 'text-[13px]'
            }`}
          >
            {resolvedLabel}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--v2-text-secondary)]">
            {desktopSubline}
          </p>
        </div>
      </div>
    </button>
  );
}

