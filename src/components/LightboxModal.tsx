import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { PlaybookSample } from '../types/playbook';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { VideoPreviewCard } from './VideoPreviewCard';
import { MockupPreviewCard } from './MockupPreviewCard';
import { resolveSampleProvenance } from './SampleInspector';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { translateSample } from '../i18n/catalogTranslationsEn';

interface LightboxModalProps {
  sample: PlaybookSample | null;
  onClose: () => void;
}

export function LightboxModal({ sample, onClose }: LightboxModalProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sample) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [sample, onClose]);

  if (!sample) return null;

  const localizedSample = translateSample(sample, lang);
  const provenance = resolveSampleProvenance(sample);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${ui.inspector.expand}: ${localizedSample.title}`}
      data-testid="v2-lightbox-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={ui.topBar.closeSearch}
        onClick={onClose}
        className="animate-backdrop-fade fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
      />

      {/* Modal Container */}
      <div className="animate-modal-bounce relative z-10 max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--v2-border)] px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[var(--v2-brand)]">
              {ui.provenance[provenance]}
            </p>
            <h2 className="mt-0.5 truncate text-[16px] font-semibold text-[var(--v2-text)]">
              {localizedSample.title}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--v2-text-secondary)]">
              {localizedSample.subtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={ui.topBar.closeSearch}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          {sample.previewType === 'before-after' && sample.beforeAfter && (
            <BeforeAfterSlider config={sample.beforeAfter} expanded />
          )}
          {sample.previewType === 'video' && sample.videoPreview && (
            <VideoPreviewCard config={sample.videoPreview} expanded />
          )}
          {sample.previewType === 'mockup' && sample.mockupPreview && (
            <MockupPreviewCard
              config={sample.mockupPreview}
              sampleTitle={localizedSample.title}
              expanded
            />
          )}
        </div>
      </div>
    </div>
  );
}
