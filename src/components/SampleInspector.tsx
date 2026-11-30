import {
  CheckCircle2,
  Compass,
  Expand,
  Info,
  Layers,
  Sparkles,
  TerminalSquare,
  Wrench,
} from 'lucide-react';
import type {
  GuideSample,
  MediaProvenance,
  PlaybookGuide,
} from '../types/playbook';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { VideoPreviewCard } from './VideoPreviewCard';
import { MockupPreviewCard } from './MockupPreviewCard';
import {
  CollapsibleRightPanel,
  type RightRailItem,
} from './CollapsibleRightPanel';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  translateOutcome,
  translateSample,
  translateToolLabel,
} from '../i18n/catalogTranslationsEn';

interface SampleInspectorProps {
  guide: PlaybookGuide;
  activeSample: GuideSample | null;
  onSelectSample: (sampleId: string) => void;
  onApplySampleExample?: (sample: GuideSample) => void;
  onOpenLightbox: (sample: GuideSample) => void;
  variant: 'desktop' | 'mobile';
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function resolveSampleProvenance(sample: GuideSample): MediaProvenance {
  if (sample.provenance) return sample.provenance;
  if (sample.previewType === 'video' && sample.videoPreview) {
    if (sample.videoPreview.media) return sample.videoPreview.media.provenance;
    if (sample.videoPreview.provenance) return sample.videoPreview.provenance;
    return 'storyboard-concept';
  }
  if (sample.previewType === 'mockup' && sample.mockupPreview) {
    return sample.mockupPreview.provenance ?? 'storyboard-concept';
  }
  if (sample.previewType === 'before-after') {
    return 'storyboard-concept';
  }
  return 'unavailable';
}

export function SampleInspector({
  guide,
  activeSample,
  onSelectSample,
  onApplySampleExample,
  onOpenLightbox,
  variant,
  collapsed = false,
  onToggleCollapse,
}: SampleInspectorProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const hasSamples = guide.samples.length > 0;
  const effectiveSample =
    activeSample ?? (hasSamples ? guide.samples[0] : null);
  const activeIndex = effectiveSample
    ? guide.samples.findIndex((s) => s.id === effectiveSample.id)
    : -1;

  const canApplySamplePrompt = Boolean(
    effectiveSample &&
      onApplySampleExample &&
      (effectiveSample.promptTemplate ||
        (effectiveSample.defaultVariables &&
          Object.keys(effectiveSample.defaultVariables).length > 0))
  );

  // Mobile variant: when a guide has 0 samples, don't render an empty media block above the guide
  if (variant === 'mobile' && !effectiveSample) {
    return null;
  }

  const modeMeta = ui.workflowModes[guide.workflowMode ?? 'single-agent'];

  const renderZeroSampleContextCard = () => (
    <div data-testid="inspector-context-fallback" className="space-y-4">
      <div className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7C3AED] dark:text-purple-300">
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{modeMeta.label}</span>
        </div>
        <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
          {ui.inspector.focusHeading}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {modeMeta.description}
        </p>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-purple-100 bg-[#F6F4FF] p-3 text-xs text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{ui.inspector.zeroSampleNote}</p>
        </div>
      </div>

      {/* Tool Overview */}
      <div className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.14)] dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2">
          <Wrench
            className="h-4 w-4 text-[#7C3AED] dark:text-purple-300"
            aria-hidden="true"
          />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {ui.inspector.toolSummaryHeading}
          </h3>
        </div>
        <ul className="mt-3 space-y-2">
          {guide.toolStack.map((tool, index) => (
            <li
              key={`${tool}-${index}`}
              className="flex items-start gap-2 rounded-xl border border-purple-100/70 bg-[#FAF9FF] px-3 py-2 text-xs font-semibold text-slate-700 dark:border-purple-900/30 dark:bg-[#161229] dark:text-slate-200"
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/15 text-[10px] font-bold text-[#7C3AED] tabular-nums dark:bg-purple-500/20 dark:text-purple-300">
                {index + 1}
              </span>
              <span className="leading-snug">{translateToolLabel(tool, lang)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-purple-100/80 pt-3 text-xs text-slate-500 dark:border-purple-900/30 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <TerminalSquare
              className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
              aria-hidden="true"
            />
            {ui.inspector.promptCatalogLabel}
          </span>
          <span className="font-bold text-slate-800 tabular-nums dark:text-slate-100">
            {ui.inspector.promptsReady(guide.prompts.length)}
          </span>
        </div>
      </div>

      {/* Outcomes Overview */}
      {guide.outcomes && guide.outcomes.length > 0 && (
        <div className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.14)] dark:border-purple-900/40 dark:bg-[#1E1933]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {ui.inspector.outcomesHeading}
          </h3>
          <ul className="mt-3 space-y-2">
            {guide.outcomes.map((outcome, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{translateOutcome(outcome, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const localizedEffectiveSample = effectiveSample
    ? translateSample(effectiveSample, lang)
    : null;

  const renderPreview = (sample: GuideSample) => {
    const localized = translateSample(sample, lang);
    if (sample.previewType === 'before-after' && sample.beforeAfter) {
      return <BeforeAfterSlider config={sample.beforeAfter} />;
    }
    if (sample.previewType === 'video' && sample.videoPreview) {
      return <VideoPreviewCard config={sample.videoPreview} />;
    }
    if (sample.mockupPreview) {
      return (
        <MockupPreviewCard
          config={sample.mockupPreview}
          sampleTitle={localized.title}
        />
      );
    }
    return null;
  };

  const sampleProvenance = effectiveSample
    ? resolveSampleProvenance(effectiveSample)
    : 'unavailable';

  const samplePanelBody = effectiveSample ? (
    <div className="space-y-4 sm:space-y-5">
      {/* Guide Sample Switcher Card */}
      {guide.samples.length > 1 && (
        <div className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-3.5 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] sm:p-4 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#523596] dark:text-purple-300">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.inspector.chooseSample(guide.samples.length)}
            </span>
            <span className="text-[11px] font-medium text-slate-400 tabular-nums dark:text-slate-500">
              {activeIndex >= 0
                ? `${activeIndex + 1}/${guide.samples.length}`
                : ''}
            </span>
          </div>

          <div
            role="tablist"
            aria-label={ui.inspector.panelSamples}
            className="space-y-2"
          >
            {guide.samples.map((rawSample, index) => {
              const sample = translateSample(rawSample, lang);
              const isSelected = sample.id === effectiveSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSample(sample.id)}
                  className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#7C3AED] bg-[#F6F4FF] text-[#523596] shadow-sm dark:border-purple-400 dark:bg-[#2A214A] dark:text-white'
                      : 'border-purple-100/80 bg-[#FAF9FF]/60 text-slate-700 hover:border-purple-200 hover:bg-[#F6F4FF] dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300 dark:hover:border-purple-700/60 dark:hover:bg-[#231B3E]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                      isSelected
                        ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                        : 'bg-purple-100 text-[#523596] dark:bg-purple-950/60 dark:text-purple-300'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-bold leading-snug ${
                        isSelected
                          ? 'text-[#523596] dark:text-white'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {sample.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {sample.contextNote ?? sample.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating White Preview Card inside Soft Lavender Right Inspector */}
      <div className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] sm:p-5 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)]">
        <div className="mb-3.5 flex items-start justify-between gap-2.5 sm:mb-4 sm:gap-3">
          <div className="min-w-0 flex-1">
            <div
              data-testid="sample-provenance-label"
              className="flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] dark:text-purple-300"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{ui.provenance[sampleProvenance]}</span>
            </div>
            <h2 className="mt-1 text-sm font-bold leading-snug text-slate-900 sm:text-base dark:text-white">
              {localizedEffectiveSample?.title ?? effectiveSample.title}
            </h2>
            {(localizedEffectiveSample?.contextNote ?? effectiveSample.contextNote) && (
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {localizedEffectiveSample?.contextNote ?? effectiveSample.contextNote}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onOpenLightbox(effectiveSample)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-purple-100 bg-[#F6F4FF] px-2.5 py-2 text-xs font-semibold text-[#523596] transition-colors hover:bg-purple-100/80 whitespace-nowrap sm:px-3 dark:border-purple-800/50 dark:bg-[#161229] dark:text-purple-200 dark:hover:bg-[#261E45]"
            aria-label={`${ui.inspector.expand} ${localizedEffectiveSample?.title ?? effectiveSample.title}`}
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.inspector.expand}</span>
          </button>
        </div>

        {renderPreview(effectiveSample)}

        {/* Explicit Opt-In Action: Sample NEVER silently overwrites kickoff prompt */}
        {canApplySamplePrompt && (
          <div className="mt-4 border-t border-purple-100/80 pt-3.5 dark:border-purple-900/40">
            <button
              type="button"
              onClick={() => onApplySampleExample?.(effectiveSample)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-200 bg-[#F6F4FF] px-3.5 py-2.5 text-xs font-bold text-[#523596] transition-all hover:border-[#7C3AED] hover:bg-purple-100/80 dark:border-purple-700/50 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-400 dark:hover:bg-[#261E45]"
            >
              <TerminalSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{ui.inspector.useExamplePrompt}</span>
            </button>
            <p className="mt-1.5 text-center text-[11px] leading-snug text-slate-500 dark:text-slate-400">
              {ui.inspector.useExampleHint}
            </p>
          </div>
        )}
      </div>
    </div>
  ) : (
    renderZeroSampleContextCard()
  );

  if (variant === 'mobile') {
    return (
      <section aria-label={ui.inspector.panelSamples} className="lg:hidden">
        {samplePanelBody}
      </section>
    );
  }

  const railItems: RightRailItem[] = hasSamples
    ? guide.samples.map((rawSample, index) => {
        const sample = translateSample(rawSample, lang);
        return {
          id: sample.id,
          label: `${index + 1}: ${sample.title}`,
          icon: (
            <span className="text-xs font-bold tabular-nums">{index + 1}</span>
          ),
          active: effectiveSample?.id === sample.id,
          onClick: () => {
            onSelectSample(sample.id);
            if (collapsed && onToggleCollapse) {
              onToggleCollapse();
            }
          },
        };
      })
    : [
        {
          id: 'context-overview',
          label: ui.inspector.panelContext,
          icon: <Compass className="h-4 w-4" aria-hidden="true" />,
          active: true,
          onClick: onToggleCollapse,
        },
      ];

  return (
    <CollapsibleRightPanel
      ariaLabel={
        hasSamples ? ui.inspector.panelSamples : ui.inspector.panelContext
      }
      panelTitle={
        hasSamples ? ui.inspector.panelSamples : ui.inspector.panelContext
      }
      collapsedLabel={
        hasSamples
          ? ui.inspector.collapsedSamples
          : ui.inspector.collapsedContext
      }
      headerIcon={
        hasSamples ? (
          <Sparkles
            className="h-4 w-4 text-[#7C3AED] dark:text-purple-300"
            aria-hidden="true"
          />
        ) : (
          <Compass
            className="h-4 w-4 text-[#7C3AED] dark:text-purple-300"
            aria-hidden="true"
          />
        )
      }
      collapsed={collapsed}
      onToggleCollapse={onToggleCollapse ?? (() => {})}
      railItems={railItems}
    >
      {samplePanelBody}
    </CollapsibleRightPanel>
  );
}
