import { useEffect, useState } from 'react';
import {
  AlertTriangle,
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
  PromptDefinition,
} from '../../types/playbook';
import { getV2ProvenanceMeta } from '../phase2Helpers';
import {
  describeSampleApplyImpact,
  resolveSamplePromptAssociation,
} from '../promptSampleAssociation';

interface V2OptionalSampleSectionProps {
  guide: PlaybookGuide;
  activeSample: GuideSample | null;
  activePrompt?: PromptDefinition;
  kickoffPrompt?: PromptDefinition;
  currentValues?: Record<string, string>;
  lang: AppLanguage;
  onSelectSample: (sampleId: string) => void;
  onOpenLightbox: (sample: GuideSample) => void;
  onUseSamplePrompt?: (sample: GuideSample) => void;
}

export function V2OptionalSampleSection({
  guide,
  activeSample,
  activePrompt,
  kickoffPrompt,
  currentValues = {},
  lang,
  onSelectSample,
  onOpenLightbox,
  onUseSamplePrompt,
}: V2OptionalSampleSectionProps) {
  const [expanded, setExpanded] = useState(true);
  const [pendingApplySampleId, setPendingApplySampleId] = useState<string | null>(
    null
  );

  // Reset confirmation dialog whenever active sample or active prompt changes
  useEffect(() => {
    setPendingApplySampleId(null);
  }, [activeSample?.id, activePrompt?.id, guide.id]);

  // Zero-sample guides MUST NOT render an empty panel or fake placeholder
  if (guide.samples.length === 0) {
    return null;
  }

  const displayedSample = activeSample ?? guide.samples[0];
  const localizedSample = translateSample(displayedSample, lang);
  const sampleProvenance = resolveSampleProvenance(displayedSample);
  const provenanceMeta = getV2ProvenanceMeta(sampleProvenance, lang);
  const resolvedKickoff =
    kickoffPrompt ??
    guide.prompts.find((p) => p.kind === 'kickoff') ??
    guide.prompts[0];
  const resolvedActive = activePrompt ?? resolvedKickoff;
  const association = resolveSamplePromptAssociation(
    guide,
    displayedSample,
    resolvedActive,
    lang
  );
  const applyImpact =
    resolvedActive && resolvedKickoff
      ? describeSampleApplyImpact({
          guide,
          sample: displayedSample,
          activePrompt: resolvedActive,
          kickoffPrompt: resolvedKickoff,
          currentValues,
          lang,
        })
      : null;

  const hasExamplePrompt = Boolean(
    displayedSample.promptTemplate ||
      (displayedSample.defaultVariables &&
        Object.keys(displayedSample.defaultVariables).length > 0)
  );

  const needsConfirmation = Boolean(
    applyImpact &&
      (applyImpact.willSwitchPrompt ||
        applyImpact.willReplaceTemplate ||
        applyImpact.willOverwriteUserInputs ||
        applyImpact.unmatchedSampleVarKeys.length > 0)
  );

  const isConfirmOpen = pendingApplySampleId === displayedSample.id;

  const provenanceBadgeClasses =
    association.kind === 'active-prompt-output'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-700/50'
      : association.kind === 'guide-general-visual'
        ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-700/50'
        : provenanceMeta.tone === 'concept'
          ? 'bg-[var(--v2-soft-accent)] text-[var(--v2-brand)] border-[var(--v2-border)]'
          : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-700/50';

  const sectionHeading =
    lang === 'en' ? 'Visual Example' : 'Contoh Visual';

  const handleRequestUseSample = () => {
    if (!onUseSamplePrompt) return;
    if (needsConfirmation) {
      setPendingApplySampleId(displayedSample.id);
      return;
    }
    onUseSamplePrompt(displayedSample);
  };

  return (
    <section
      aria-label={sectionHeading}
      data-testid="v2-optional-sample-section"
      className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
    >
      {/* Header row with honest prompt-sample association label + collapse toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {sectionHeading}
          </h2>
          <span
            data-testid="v2-sample-provenance-badge"
            data-association-kind={association.kind}
            className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-[12px] font-semibold ${provenanceBadgeClasses}`}
          >
            {association.badgeLabel}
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
                <span>{association.explanation}</span>
              </p>
              {association.formInputExampleNote && (
                <p className="pl-5 text-[12px] text-[var(--v2-text-secondary)]">
                  {association.formInputExampleNote}
                </p>
              )}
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
                  onClick={handleRequestUseSample}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--v2-action)] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Use Form Example'
                      : 'Gunakan Isian Contoh'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Non-blocking pre-apply confirmation whenever switching prompt / overwriting user inputs */}
          {isConfirmOpen && applyImpact && onUseSamplePrompt && (
            <div
              role="alertdialog"
              aria-live="polite"
              data-testid="sample-apply-confirm-panel"
              className="space-y-3 rounded-xl border border-amber-300/80 bg-amber-50/85 p-4 text-[13px] text-amber-950 dark:border-amber-600/45 dark:bg-amber-950/35 dark:text-amber-100"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="font-semibold">
                    {lang === 'en'
                      ? 'Confirm before loading this form example:'
                      : 'Konfirmasi sebelum menerapkan contoh isian ini:'}
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-[12px] leading-relaxed">
                    {applyImpact.summaryPoints.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pl-6">
                <button
                  type="button"
                  data-testid="sample-apply-confirm-yes"
                  onClick={() => {
                    setPendingApplySampleId(null);
                    onUseSamplePrompt(displayedSample);
                  }}
                  className="rounded-lg bg-[var(--v2-action)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
                >
                  {lang === 'en'
                    ? 'Yes, Load Example'
                    : 'Ya, Terapkan Contoh'}
                </button>
                <button
                  type="button"
                  data-testid="sample-apply-confirm-cancel"
                  onClick={() => setPendingApplySampleId(null)}
                  className="rounded-lg border border-amber-300 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-amber-900 transition-colors hover:bg-amber-100/70 cursor-pointer dark:border-amber-600/50 dark:bg-[#1E1933] dark:text-amber-200"
                >
                  {lang === 'en' ? 'Cancel' : 'Batal'}
                </button>
              </div>
            </div>
          )}

          {/* Honest scope note when guide has multiple prompts */}
          {hasExamplePrompt && guide.prompts.length > 1 && !isConfirmOpen && (
            <p className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Note: "Use Form Example" applies to this guide’s Initial Instruction only. It never silently switches your active instruction or overwrites your inputs without confirmation.'
                : 'Catatan: "Gunakan Isian Contoh" berlaku untuk Instruksi Awal panduan ini. PolaAI tidak memindahkan instruksi aktif atau menimpa isianmu tanpa konfirmasi.'}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

