import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Info,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider';
import { MockupPreviewCard } from '../../components/MockupPreviewCard';
import { resolveSampleProvenance } from '../../components/SampleInspector';
import { VideoPreviewCard } from '../../components/VideoPreviewCard';
import { translateSample } from '../../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  PlaybookGuide,
  GuideSample,
} from '../../types/playbook';
import { getV2ProvenanceMeta } from '../phase2Helpers';

interface V2OptionalSampleSectionProps {
  guide: PlaybookGuide;
  activeSample: GuideSample | null;
  lang: AppLanguage;
  onSelectSample: (sampleId: string) => void;
  onOpenLightbox: (sample: GuideSample) => void;
  onUseSamplePrompt?: (sample: GuideSample) => void;
}

export function V2OptionalSampleSection({
  guide,
  activeSample,
  lang,
  onSelectSample,
  onOpenLightbox,
  onUseSamplePrompt,
}: V2OptionalSampleSectionProps) {
  const [expanded, setExpanded] = useState(true);

  // Zero-sample guides MUST NOT render an empty panel or fake placeholder
  if (guide.samples.length === 0) {
    return null;
  }

  const displayedSample = activeSample ?? guide.samples[0];
  const localizedSample = translateSample(displayedSample, lang);
  const sampleProvenance = resolveSampleProvenance(displayedSample);
  const provenanceMeta = getV2ProvenanceMeta(sampleProvenance, lang);
  const hasExamplePrompt = Boolean(
    displayedSample.promptTemplate || displayedSample.defaultVariables
  );

  const provenanceBadgeClasses =
    provenanceMeta.tone === 'verified'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-700/50'
      : provenanceMeta.tone === 'concept'
        ? 'bg-[var(--v2-soft-accent)] text-[var(--v2-brand)] border-[var(--v2-border)]'
        : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-700/50';

  const sectionHeading =
    lang === 'en' ? 'Visual Example' : 'Contoh Visual';

  return (
    <section
      aria-label={sectionHeading}
      data-testid="v2-optional-sample-section"
      className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
    >
      {/* Header row with honest provenance label + collapse toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {sectionHeading}
          </h2>
          <span
            data-testid="v2-sample-provenance-badge"
            className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-[12px] font-semibold ${provenanceBadgeClasses}`}
          >
            {provenanceMeta.label}
          </span>
          {guide.samples.length > 1 && (
            <span className="text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
              ({guide.samples.length}{' '}
              {lang === 'en' ? 'items available' : 'pilihan tersedia'})
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)] cursor-pointer"
        >
          <span>
            {expanded
              ? lang === 'en'
                ? 'Hide'
                : 'Sembunyikan'
              : lang === 'en'
                ? 'Show'
                : 'Tampilkan'}
          </span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4">
          {/* Multi-sample switcher when >1 sample exists */}
          {guide.samples.length > 1 && (
            <div
              role="tablist"
              aria-label={
                lang === 'en' ? 'Choose example item' : 'Pilih contoh hasil'
              }
              className="flex flex-wrap gap-2"
            >
              {guide.samples.map((sample, idx) => {
                const isSelected = sample.id === displayedSample.id;
                const locTitle = translateSample(sample, lang).title;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    data-testid={`v2-sample-tab-${sample.id}`}
                    aria-selected={isSelected}
                    onClick={() => onSelectSample(sample.id)}
                    className={`rounded-xl border px-3 py-1.5 text-left text-[13px] transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                        : 'border-[var(--v2-border)] bg-[var(--v2-bg)] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-75">
                      0{idx + 1}.{' '}
                    </span>
                    <span>{locTitle}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Media Renderer: Before/After, Video (YouTube + Google Drive), or Mockup */}
          <div className="overflow-hidden rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]">
            {displayedSample.previewType === 'before-after' &&
            displayedSample.beforeAfter ? (
              <BeforeAfterSlider config={displayedSample.beforeAfter} />
            ) : displayedSample.previewType === 'video' &&
              displayedSample.videoPreview ? (
              <VideoPreviewCard config={displayedSample.videoPreview} />
            ) : displayedSample.mockupPreview ? (
              <MockupPreviewCard
                config={displayedSample.mockupPreview}
                sampleTitle={localizedSample.title}
              />
            ) : null}
          </div>

          {/* Caption + Expand + Explicit Opt-in "Gunakan Isian Contoh" */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                {localizedSample.title}
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                {localizedSample.subtitle}
              </p>
              <p className="flex items-start gap-1.5 pt-1 text-[12px] text-[var(--v2-text-secondary)]">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <span>{provenanceMeta.explanation}</span>
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {displayedSample.previewType !== 'video' && (
                <button
                  type="button"
                  data-testid="v2-sample-expand-btn"
                  onClick={() => onOpenLightbox(displayedSample)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-2 text-[13px] font-medium text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/45 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Expand' : 'Perbesar'}</span>
                </button>
              )}

              {hasExamplePrompt && onUseSamplePrompt && (
                <button
                  type="button"
                  data-testid="use-sample-prompt-btn"
                  onClick={() => onUseSamplePrompt(displayedSample)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--v2-action)] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Use Example Inputs'
                      : 'Gunakan Isian Contoh'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Honest scope note when guide has multiple prompts */}
          {hasExamplePrompt && guide.prompts.length > 1 && (
            <p className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Optional: clicking "Use Example Inputs" loads this sample into the instruction form. Guide-level examples do not automatically apply to every other instruction choice.'
                : 'Opsional: klik "Gunakan Isian Contoh" bila ingin mencoba contoh ini pada formulir instruksi. Contoh pada panduan tidak otomatis berlaku untuk seluruh pilihan instruksi lainnya.'}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
