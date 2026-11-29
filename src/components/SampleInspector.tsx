import { ChevronRight, Eye, Layers } from 'lucide-react';
import type { GuideSample, PlaybookGuide } from '../types/playbook';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { VideoPreviewCard } from './VideoPreviewCard';
import { MockupPreviewCard } from './MockupPreviewCard';
import { CollapsibleRightPanel, type RightRailItem } from './CollapsibleRightPanel';

interface SampleInspectorProps {
  guide: PlaybookGuide;
  activeSample: GuideSample;
  onSelectSample: (sampleId: string) => void;
  onOpenLightbox: (sample: GuideSample) => void;
  variant: 'desktop' | 'mobile';
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function SampleInspector({
  guide,
  activeSample,
  onSelectSample,
  onOpenLightbox,
  variant,
  collapsed = false,
  onToggleCollapse = () => {},
}: SampleInspectorProps) {
  const previewBlock = (
    <div key={activeSample.id}>
      {activeSample.previewType === 'before-after' && activeSample.beforeAfter && (
        <BeforeAfterSlider
          config={activeSample.beforeAfter}
          onExpand={() => onOpenLightbox(activeSample)}
        />
      )}
      {activeSample.previewType === 'video' && activeSample.videoPreview && (
        <VideoPreviewCard
          config={activeSample.videoPreview}
          onExpand={() => onOpenLightbox(activeSample)}
        />
      )}
      {activeSample.previewType === 'mockup' && activeSample.mockupPreview && (
        <MockupPreviewCard
          config={activeSample.mockupPreview}
          sampleTitle={activeSample.title}
          onExpand={() => onOpenLightbox(activeSample)}
        />
      )}
    </div>
  );

  if (variant === 'mobile') {
    return (
      <section
        aria-label="Inspektor Sampel"
        className="space-y-4 rounded-2xl border border-purple-100/90 bg-[#F6F4FF] p-3.5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.14)] sm:space-y-5 sm:p-5 lg:hidden dark:border-purple-900/40 dark:bg-[#161229]"
      >
        {/* Clean Responsive Sample Switcher Grid (1 col mobile, 2 cols tablet) */}
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
            <span>Daftar Sampel Panduan</span>
            <span className="font-normal text-slate-500 tabular-nums dark:text-slate-400">
              {guide.samples.length} sampel
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {guide.samples.map((sample, index) => {
              const isSelected = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => onSelectSample(sample.id)}
                  aria-pressed={isSelected}
                  className={`flex min-w-0 flex-col rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                    isSelected
                      ? 'border-[#7C3AED] bg-[#FFFFFF] text-[#523596] shadow-sm dark:border-[#8B5CF6] dark:bg-[#1E1933] dark:text-purple-200'
                      : 'border-purple-100 bg-[#FFFFFF]/75 text-slate-700 hover:border-purple-300 dark:border-purple-900/40 dark:bg-[#1E1933]/60 dark:text-slate-300'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">
                    Sampel #{index + 1} · {sample.difficulty}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs font-semibold leading-snug">
                    {sample.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Preview inside floating white card */}
        <div className="min-w-0 rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-3.5 shadow-sm sm:p-4 dark:border-purple-900/40 dark:bg-[#1E1933]">
          {previewBlock}
        </div>
      </section>
    );
  }

  const railItems: RightRailItem[] = [
    {
      id: 'preview',
      label: `Perbesar Pratinjau: ${activeSample.title}`,
      icon: <Eye className="h-[17px] w-[17px]" aria-hidden="true" />,
      onClick: () => onOpenLightbox(activeSample),
    },
    ...guide.samples.map((sample, index) => ({
      id: sample.id,
      label: `#${index + 1} · ${sample.title}`,
      active: sample.id === activeSample.id,
      icon: (
        <span className="font-mono text-xs font-bold tabular-nums">
          #{index + 1}
        </span>
      ),
      onClick: () => onSelectSample(sample.id),
    })),
  ];

  return (
    <CollapsibleRightPanel
      ariaLabel="Inspektor Sampel dan Pratinjau"
      panelTitle="Pratinjau & Sampel"
      collapsedLabel="SAMPEL"
      headerIcon={
        <Layers
          className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400"
          aria-hidden="true"
        />
      }
      collapsed={collapsed}
      onToggleCollapse={onToggleCollapse}
      railItems={railItems}
    >
      <div className="space-y-6">
        {/* Top Floating White Card: Visual Preview */}
        <section
          aria-label="Pratinjau Visual Sampel"
          className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] xl:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Pratinjau Visual
            </h2>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {activeSample.previewType === 'before-after'
                ? 'Sebelum / Sesudah'
                : activeSample.previewType === 'video'
                  ? 'Storyboard & Frame'
                  : 'Blueprint Hasil'}
            </span>
          </div>
          {previewBlock}
        </section>

        {/* Bottom Floating White Card: Daftar Sampel */}
        <section
          aria-label="Daftar Sampel Panduan"
          className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] xl:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Daftar Sampel
            </h2>
            <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {guide.samples.length} tersedia
            </span>
          </div>

          <ul className="space-y-3">
            {guide.samples.map((sample, index) => {
              const isSelected = sample.id === activeSample.id;
              return (
                <li key={sample.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSample(sample.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`group flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] xl:p-4 ${
                      isSelected
                        ? 'border-[#7C3AED] bg-[#F6F4FF] shadow-xs dark:border-[#8B5CF6] dark:bg-[#261E45]'
                        : 'border-purple-100/80 bg-[#FFFFFF] hover:border-purple-200 hover:bg-[#F6F4FF]/55 dark:border-purple-900/40 dark:bg-[#161229] dark:hover:border-purple-700/60 dark:hover:bg-[#1F1938]'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-semibold tabular-nums ${
                        isSelected
                          ? 'bg-[#7C3AED] text-white shadow-xs dark:bg-[#8B5CF6]'
                          : 'bg-[#F6F4FF] text-[#523596] dark:bg-[#1E1933] dark:text-purple-300'
                      }`}
                    >
                      #{index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[13px] font-semibold leading-snug ${
                          isSelected
                            ? 'text-[#523596] dark:text-purple-200'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {sample.title}
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                        {sample.subtitle}
                      </p>
                      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                        <span>{sample.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{sample.estimatedTime}</span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? 'translate-x-0.5 text-[#7C3AED] dark:text-purple-300'
                          : 'text-slate-300 group-hover:text-slate-500 dark:text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </CollapsibleRightPanel>
  );
}
