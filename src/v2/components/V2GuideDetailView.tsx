import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Layers,
  Link2,
  MessageSquarePlus,
  Wrench,
} from 'lucide-react';
import {
  translateDifficulty,
  translateEstimatedTime,
  translateGuideSummary,
  translateOutcome,
  translatePathway,
  translateToolLabel,
} from '../../i18n/catalogTranslationsEn';
import { UI_STRINGS } from '../../i18n/uiTranslations';
import type {
  AppLanguage,
  GuideSample,
  PlaybookCategory,
  PlaybookGuide,
  PromptDefinition,
  PromptVariableDefinition,
  PustakaSectionId,
  ToastTone,
  WorkflowMode,
  WorkflowPathway,
  WorkflowStep,
  WorkspaceTab,
} from '../../types/playbook';
import { CautionsTab } from '../../components/CautionsTab';
import { PromptBuilderTab } from '../../components/PromptBuilderTab';
import { StaticWebToolChoices } from '../../components/StaticWebToolChoices';
import { WorkflowTab } from '../../components/WorkflowTab';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from '../../components/WorkspaceBreadcrumb';
import { V2OptionalSampleSection } from './V2OptionalSampleSection';
import { V2GuideVisualWorkflowSection } from './V2GuideVisualWorkflowSection';

interface V2GuideDetailViewProps {
  subCategory: PlaybookCategory;
  guide: PlaybookGuide;
  workflowKey: string;
  workflowMode?: WorkflowMode;
  workflowSteps: WorkflowStep[];
  toolStack: string[];
  prompts: PromptDefinition[];
  activePathway: WorkflowPathway | null;
  activeSample: GuideSample | null;
  activeTab: WorkspaceTab;
  activePrompt: PromptDefinition;
  variableDefinitions: PromptVariableDefinition[];
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  activePathwayLabel?: string;
  sampleExampleBanner?: { sampleTitle: string; onClear: () => void } | null;
  variableValues: Record<string, string>;
  completedSteps: number[];
  linkCopied: boolean;
  copiedRecently: boolean;
  lang: AppLanguage;
  breadcrumbSegments: BreadcrumbSegment[];
  onCopyLink: () => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onSelectPathway: (pathwayId: string) => void;
  onToggleStep: (stepNumber: number) => void;
  onResetProgress: () => void;
  onSelectSample: (sampleId: string) => void;
  onOpenLightbox: (sample: GuideSample) => void;
  onUseSamplePrompt: (sample: GuideSample) => void;
  onSelectPrompt: (promptId: string) => void;
  onChangeVariable: (varName: string, value: string) => void;
  onFillExample: () => void;
  onResetVariables: () => void;
  onCopySuccess: (message: string, tone: ToastTone) => void;
  onOpenPustaka: (section?: PustakaSectionId, tutorialId?: string) => void;
  onOpenFaq: () => void;
  onOpenFeedback: () => void;
}

export function V2GuideDetailView({
  subCategory,
  guide,
  workflowKey,
  workflowMode,
  workflowSteps,
  toolStack,
  prompts,
  activePathway,
  activeSample,
  activeTab,
  activePrompt,
  variableDefinitions,
  promptTemplate,
  defaultVariables,
  activePathwayLabel,
  sampleExampleBanner,
  variableValues,
  completedSteps,
  linkCopied,
  copiedRecently,
  lang,
  breadcrumbSegments,
  onCopyLink,
  onSelectTab,
  onSelectPathway,
  onToggleStep,
  onResetProgress,
  onSelectSample,
  onOpenLightbox,
  onUseSamplePrompt,
  onSelectPrompt,
  onChangeVariable,
  onFillExample,
  onResetVariables,
  onCopySuccess,
  onOpenPustaka,
  onOpenFaq,
  onOpenFeedback,
}: V2GuideDetailViewProps) {
  const ui = UI_STRINGS[lang];
  const [readingMode, setReadingMode] = useState<'guided' | 'full'>('guided');

  const localizedGuide = translateGuideSummary(guide, lang);
  const effectiveWorkflowMode = workflowMode ?? guide.workflowMode ?? 'single-agent';
  const effectiveToolStack = toolStack;
  const effectiveWorkflowSteps = workflowSteps;
  const workflowModeLabel =
    effectiveWorkflowMode === 'multi-role'
      ? lang === 'en'
        ? 'AI Planner + Executor'
        : 'AI Perencana + Pelaksana'
      : lang === 'en'
        ? '1 AI Directly'
        : '1 AI Langsung';

  // Derive honest preparation items strictly from real guide metadata (never fabricated)
  const preparationItems: string[] = [];
  if (effectiveWorkflowMode === 'multi-role') {
    preparationItems.push(
      lang === 'en'
        ? 'Use 2 roles: an AI Planner (e.g., ChatGPT, Gemini, or Claude) to draft and review the plan, then an AI Executor to produce the final output.'
        : 'Siapkan alur 2 peran: AI Perencana (ChatGPT, Gemini, atau Claude) untuk menyusun rencana, lalu AI Pelaksana untuk membuat hasil akhir.'
    );
  } else {
    preparationItems.push(
      lang === 'en'
        ? 'Prepare your own project context or brief — you will fill it into the instruction form before pasting it into your external AI app.'
        : 'Siapkan informasi dasar kebutuhanmu sendiri untuk diisi ke formulir instruksi sebelum ditempel ke aplikasi AI eksternal.'
    );
  }
  if (guide.pathways && guide.pathways.length > 1) {
    preparationItems.push(
      lang === 'en'
        ? `This guide offers ${guide.pathways.length} workflow pathways — choose the one matching the AI tool you want to use.`
        : `Panduan ini memiliki ${guide.pathways.length} pilihan jalur kerja — pilih jalur yang sesuai dengan tool AI yang ingin kamu pakai.`
    );
  }
  if (
    subCategory.id === 'edit-photo' ||
    subCategory.id === 'upgrade-photo' ||
    subCategory.id === 'poster-selling'
  ) {
    preparationItems.push(
      lang === 'en'
        ? 'If working with your own photo or product image, keep the original file ready to upload directly inside your external AI app.'
        : 'Bila mengolah foto atau gambar produk milikmu, siapkan file aslinya untuk diunggah langsung di aplikasi AI eksternal.'
    );
  }

  const stages: Array<{
    id: WorkspaceTab;
    stepNum: string;
    label: string;
    countHint?: string;
  }> = [
    {
      id: 'workflow',
      stepNum: '1',
      label: lang === 'en' ? 'Workflow' : 'Alur Pekerjaan',
      countHint: `${completedSteps.length}/${effectiveWorkflowSteps.length}`,
    },
    {
      id: 'prompt',
      stepNum: '2',
      label: lang === 'en' ? 'Fill AI Instruction' : 'Isi Instruksi AI',
      countHint: `${guide.prompts.length}`,
    },
    {
      id: 'cautions',
      stepNum: '3',
      label: lang === 'en' ? 'Review & Check' : 'Periksa Hasil',
      countHint: `${guide.cautions.length}`,
    },
  ];

  const handleUseSampleAndJump = (sample: GuideSample) => {
    onUseSamplePrompt(sample);
    if (readingMode === 'guided') {
      onSelectTab('prompt');
    } else {
      document
        .getElementById('v2-guide-section-prompt')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main
      data-testid="v2-guide-detail-page"
      className="mx-auto w-full max-w-[820px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="space-y-8">
        {/* Top Row: Breadcrumb + Share Link */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <WorkspaceBreadcrumb segments={breadcrumbSegments} />
          </div>
          <button
            type="button"
            onClick={onCopyLink}
            aria-label={ui.guide.copyLink}
            className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] cursor-pointer"
          >
            {linkCopied ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span className="text-emerald-700 dark:text-emerald-300">
                  {ui.guide.linkCopied}
                </span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.guide.copyLink}</span>
              </>
            )}
          </button>
        </div>

        {/* 1. Judul Pekerjaan + 2. Hasil yang Ingin Dicapai */}
        <header className="space-y-4 border-b border-[var(--v2-border)] pb-7">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[var(--v2-text-secondary)]">
            <span className="font-semibold text-[var(--v2-brand)]">
              {workflowModeLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{translateDifficulty(guide.difficulty, lang)}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {translateEstimatedTime(guide.estimatedTime, lang)}
            </span>
            {activePathway && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--v2-text)]">
                  {translatePathway(activePathway, lang).label}
                </span>
              </>
            )}
          </div>

          <h1 className="text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {localizedGuide.title}
          </h1>

          <p className="text-[16px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {localizedGuide.description}
          </p>

          {/* Hasil yang ingin dicapai */}
          {guide.outcomes && guide.outcomes.length > 0 && (
            <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
              <h2 className="text-[14px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'What you will achieve'
                  : 'Hasil yang ingin dicapai'}
              </h2>
              <ul className="mt-3 space-y-2">
                {guide.outcomes.map((outcome, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                      aria-hidden="true"
                    />
                    <span>{translateOutcome(outcome, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </header>

        {/* 3. Contoh Hasil Jika Tersedia (Optional — renders null if 0 samples) */}
        <V2OptionalSampleSection
          guide={guide}
          activeSample={activeSample}
          activePrompt={activePrompt}
          kickoffPrompt={prompts.find((p) => p.kind === 'kickoff') ?? prompts[0]}
          currentValues={variableValues}
          lang={lang}
          onSelectSample={onSelectSample}
          onOpenLightbox={onOpenLightbox}
          onUseSamplePrompt={handleUseSampleAndJump}
        />

        {/* 4. Hal yang Perlu Disiapkan & 5. AI Tools yang Digunakan */}
        <section
          aria-label={
            lang === 'en'
              ? 'Preparation and AI tools'
              : 'Persiapan dan AI yang digunakan'
          }
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {/* Hal yang perlu disiapkan */}
          <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--v2-text)]">
              <ClipboardList
                className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <h2>
                {lang === 'en'
                  ? 'What to prepare'
                  : 'Hal yang perlu disiapkan'}
              </h2>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {preparationItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v2-brand)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI tools yang digunakan */}
          <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--v2-text)]">
              <Wrench
                className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <h2>
                {lang === 'en'
                  ? 'AI tools used'
                  : 'AI tools yang digunakan'}
              </h2>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] text-[var(--v2-text)]">
              {effectiveToolStack.map((tool, idx) => (
                <li key={`${tool}-${idx}`} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--v2-soft-accent)] font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">
                    {translateToolLabel(tool, lang)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Platform choices specifically for static-web-mobile */}
        {subCategory.id === 'static-web-mobile' && (
          <StaticWebToolChoices lang={lang} />
        )}

        {/* Phase 6A: Visual Workflow Overview (before practical steps; full poster opens in modal) */}
        <V2GuideVisualWorkflowSection
          guide={guide}
          subCategory={subCategory}
          activePathway={activePathway}
          lang={lang}
        />

        {/* Single Primary Stage Navigation + Guided vs Full View Toggle */}
        <section
          aria-label={
            lang === 'en' ? 'Guide navigation' : 'Navigasi tahapan panduan'
          }
          data-testid="v2-guide-stage-nav"
          className="sticky top-[65px] z-20 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]/95 p-3 shadow-xs backdrop-blur-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Primary 3-Stage Tabs (shown in Guided Mode; become anchor jump buttons in Full View) */}
            <div
              role={readingMode === 'guided' ? 'tablist' : undefined}
              aria-label={
                lang === 'en' ? 'Guide stages' : 'Tahapan panduan'
              }
              className="grid flex-1 grid-cols-3 gap-1.5"
            >
              {stages.map((stage) => {
                const isSelected =
                  readingMode === 'guided' && activeTab === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role={readingMode === 'guided' ? 'tab' : undefined}
                    data-testid={`tab-${stage.id}`}
                    aria-selected={
                      readingMode === 'guided' ? isSelected : undefined
                    }
                    onClick={() => {
                      if (readingMode === 'guided') {
                        onSelectTab(stage.id);
                      } else {
                        document
                          .getElementById(`v2-guide-section-${stage.id}`)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[13px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                      isSelected
                        ? 'bg-[var(--v2-action)] font-semibold text-white'
                        : 'bg-[var(--v2-bg)] font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-80">
                      {stage.stepNum}.
                    </span>
                    <span className="truncate">{stage.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Guided Mode vs Lihat Seluruh Panduan Toggle */}
            <div className="flex shrink-0 items-center justify-end border-t border-[var(--v2-border)] pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
              <button
                type="button"
                data-testid="v2-toggle-full-guide-btn"
                aria-pressed={readingMode === 'full'}
                onClick={() =>
                  setReadingMode((prev) =>
                    prev === 'guided' ? 'full' : 'guided'
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[12px] font-semibold transition-colors cursor-pointer ${
                  readingMode === 'full'
                    ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                    : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {readingMode === 'full'
                    ? lang === 'en'
                      ? 'Back to Guided Mode'
                      : 'Mode Bertahap'
                    : lang === 'en'
                      ? 'View Full Guide'
                      : 'Lihat Seluruh Panduan'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Stage Content: Guided Mode (focused active stage) OR Full View (all 3 stages in order) */}
        <div className="space-y-10">
          {/* Stage 1: Ringkasan Alur Pekerjaan & Langkah Praktik */}
          {(readingMode === 'full' || activeTab === 'workflow') && (
            <section
              id="v2-guide-section-workflow"
              data-testid="v2-guide-section-workflow"
              aria-label={
                lang === 'en' ? 'Workflow and steps' : 'Alur kerja dan langkah'
              }
              className="space-y-4 scroll-mt-36"
            >
              {readingMode === 'full' && (
                <div className="flex items-center gap-2.5 border-b border-[var(--v2-border)] pb-2.5">
                  <span className="font-mono text-[13px] font-semibold text-[var(--v2-brand)]">
                    01
                  </span>
                  <h2 className="text-[20px] font-bold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'Workflow Overview & Practice Steps'
                      : 'Ringkasan Alur Pekerjaan & Langkah Praktik'}
                  </h2>
                </div>
              )}

              <WorkflowTab
                workflowKey={workflowKey}
                subCategoryId={subCategory.id}
                workflowMode={effectiveWorkflowMode}
                steps={effectiveWorkflowSteps}
                completedSteps={completedSteps}
                onToggleStepComplete={onToggleStep}
                onResetProgress={onResetProgress}
                pathways={guide.pathways}
                activePathwayId={activePathway?.id}
                onSelectPathway={onSelectPathway}
                onOpenPromptBuilder={() => {
                  if (readingMode === 'guided') {
                    onSelectTab('prompt');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    document
                      .getElementById('v2-guide-section-prompt')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                onOpenTutorial={(tutorialId) =>
                  onOpenPustaka('tutorial', tutorialId)
                }
              />
            </section>
          )}

          {/* Stage 2: Instruksi AI & Cara Menggunakan Instruksi */}
          {(readingMode === 'full' || activeTab === 'prompt') && (
            <section
              id="v2-guide-section-prompt"
              data-testid="v2-guide-section-prompt"
              aria-label={
                lang === 'en' ? 'AI instruction builder' : 'Isi instruksi AI'
              }
              className="space-y-4 scroll-mt-36"
            >
              {readingMode === 'full' && (
                <div className="flex items-center gap-2.5 border-b border-[var(--v2-border)] pb-2.5">
                  <span className="font-mono text-[13px] font-semibold text-[var(--v2-brand)]">
                    02
                  </span>
                  <h2 className="text-[20px] font-bold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'AI Instruction & How to Use It'
                      : 'Instruksi AI & Cara Menggunakannya'}
                  </h2>
                </div>
              )}

              <PromptBuilderTab
                key={guide.id}
                subCategoryId={subCategory.id}
                guideId={guide.id}
                pathwayId={activePathway?.id}
                workflowMode={effectiveWorkflowMode}
                prompts={prompts}
                activePrompt={activePrompt}
                onSelectPrompt={onSelectPrompt}
                variableDefinitions={variableDefinitions}
                promptTemplate={promptTemplate}
                defaultVariables={defaultVariables}
                activePathwayLabel={activePathwayLabel}
                sampleExampleBanner={sampleExampleBanner}
                values={variableValues}
                onChangeVariable={onChangeVariable}
                onFillExample={onFillExample}
                onResetVariables={onResetVariables}
                onCopySuccess={onCopySuccess}
                onOpenPustaka={onOpenPustaka}
                copiedRecently={copiedRecently}
              />

              {readingMode === 'guided' && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab('workflow');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Back to Workflow & Steps'
                        : 'Kembali ke Alur & Langkah'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab('cautions');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--v2-soft-accent)] px-4 py-2 text-[14px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-brand)] hover:text-white cursor-pointer"
                  >
                    <span>
                      {lang === 'en'
                        ? 'Next: Review & Check Output'
                        : 'Lanjut: Periksa Hasil & Hal Penting'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Stage 3: Cara Memeriksa Hasil & Hal yang Perlu Diperhatikan */}
          {(readingMode === 'full' || activeTab === 'cautions') && (
            <section
              id="v2-guide-section-cautions"
              data-testid="v2-guide-section-cautions"
              aria-label={
                lang === 'en'
                  ? 'Review output and cautions'
                  : 'Periksa hasil dan hal penting'
              }
              className="space-y-4 scroll-mt-36"
            >
              {readingMode === 'full' && (
                <div className="flex items-center gap-2.5 border-b border-[var(--v2-border)] pb-2.5">
                  <span className="font-mono text-[13px] font-semibold text-[var(--v2-brand)]">
                    03
                  </span>
                  <h2 className="text-[20px] font-bold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'How to Review Output & Things to Watch'
                      : 'Cara Memeriksa Hasil & Hal yang Perlu Diperhatikan'}
                  </h2>
                </div>
              )}

              <CautionsTab
                cautions={guide.cautions}
                guideTitle={localizedGuide.title}
              />

              {readingMode === 'guided' && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab('prompt');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Back to Fill AI Instruction'
                        : 'Kembali ke Isi Instruksi AI'}
                    </span>
                  </button>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Quiet Help Footer Strip */}
        <div
          data-testid="guide-help-footer-strip"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-5 py-4 text-[13px]"
        >
          <span className="flex items-center gap-2 text-[var(--v2-text-secondary)]">
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <span>{ui.faq.guideFooterPrompt}</span>
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenFaq}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.faq.homeStripFaqLink}</span>
            </button>
            <button
              type="button"
              onClick={onOpenFeedback}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.faq.homeStripFeedbackLink}</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
