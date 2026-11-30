import { useEffect } from 'react';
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

  useEffect(() => {
    if (!sample) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sample, onClose]);

  if (!sample) return null;

  const localizedSample = translateSample(sample, lang);
  const provenance = resolveSampleProvenance(sample);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${ui.inspector.expand}: ${localizedSample.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={ui.topBar.closeSearch}
        onClick={onClose}
        className="animate-backdrop-fade fixed inset-0 bg-[#130E24]/70 backdrop-blur-xs"
      />

      {/* Modal Container */}
      <div className="animate-modal-bounce relative z-10 max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-purple-100/90 bg-[#FFFFFF] shadow-2xl dark:border-purple-900/50 dark:bg-[#1E1933]">
        <div className="flex items-start justify-between gap-3 border-b border-purple-100/80 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4 dark:border-purple-900/40">
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#7C3AED] dark:text-purple-300">
              {ui.provenance[provenance]}
            </p>
            <h2 className="mt-0.5 truncate text-base font-semibold text-slate-900 dark:text-white">
              {localizedSample.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {localizedSample.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.topBar.closeSearch}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-100 text-slate-500 transition-colors hover:bg-[#F6F4FF] hover:text-[#523596] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:border-purple-900/50 dark:text-slate-400 dark:hover:bg-[#161229] dark:hover:text-white"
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
