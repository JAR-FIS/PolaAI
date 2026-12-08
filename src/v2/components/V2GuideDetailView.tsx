import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardList,
  Layers,
  Link2,
  MessageSquarePlus,
  Route,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  translateCaution,
  translateGuideSummary,
  translateOutcome,
  translatePathway,
  translatePromptMeta,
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
import {
  extractPreActionEssentials,
  GUIDE_COMPLETE_HEADING_IDS,
  GUIDE_STAGE_HEADING_IDS,
  scrollToAndFocusGuideTarget,
  type StageNavigationReason,
} from '../guideNavigationHelpers';
import { resolvePromptOutputContract } from '../promptOutputContract';
import { resolveAdaptiveGuideExperience } from '../adaptiveGuideExperience';
import { V2OptionalSampleSection } from './V2OptionalSampleSection';
import { V2GuideVisualWorkflowSection } from './V2GuideVisualWorkflowSection';
import { isUnifiedWorkspacePilotGuide } from '../unifiedWorkspaceHelpers';
import { V2UnifiedGuideWorkspace } from './V2UnifiedGuideWorkspace';

export interface GuideStageFocusRequest {
  stage: WorkspaceTab;
  reason: StageNavigationReason;
  token: number;
}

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
  deepLinkStageRequest?: GuideStageFocusRequest | null;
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
  deepLinkStageRequest,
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
  const [prepOpen, setPrepOpen] = useState(false);
  const [workflowDetailsOpen, setWorkflowDetailsOpen] = useState(false);
  const lastHandledDeepLinkTokenRef = useRef<number | null>(null);

  const localizedGuide = translateGuideSummary(guide, lang);
  const effectiveWorkflowMode =
    workflowMode ?? guide.workflowMode ?? 'single-agent';
  const effectiveToolStack = toolStack;
  const effectiveWorkflowSteps = workflowSteps;

  // Active Master Prompt output contract (CR-11) — used to distinguish final work outcome
  // from what this exact Master Prompt produces directly.
  const activeOutputContract = useMemo(
    () =>
      resolvePromptOutputContract(
        guide,
        subCategory.id,
        activePrompt,
        lang,
        activePathway
      ),
    [guide, subCategory.id, activePrompt, lang, activePathway]
  );

  // Phase 3A Adaptive Experience Classifier (internal — zero user-facing mode toggle).
  // Active across all 56 PolaAI guides ('quick-start' or 'guided-workflow').
  const adaptiveExperience = useMemo(
    () =>
      resolveAdaptiveGuideExperience({
        guide,
        subCategoryId: subCategory.id,
        activePrompt,
        activePathway,
        outputContract: activeOutputContract,
        lang,
      }),
    [guide, subCategory.id, activePrompt, activePathway, activeOutputContract, lang]
  );

  const isQuickStart = adaptiveExperience.pattern === 'quick-start';

  const workflowModeLabel =
    effectiveWorkflowMode === 'multi-role'
      ? lang === 'en'
        ? '2 AI apps (for planning & execution)'
        : '2 Aplikasi AI (merencanakan & mengerjakan)'
      : effectiveWorkflowMode === 'multi-tool'
        ? lang === 'en'
          ? 'Multi-tool workflow (plan → execute)'
          : 'Beberapa tahap & alat (merencanakan → mengerjakan)'
        : !isQuickStart
          ? lang === 'en'
            ? '1 AI app · Staged workflow'
            : '1 Aplikasi AI · Kerja bertahap'
          : lang === 'en'
            ? '1 AI app directly'
            : '1 Aplikasi AI langsung';

  const revisionPromptSuggestions = useMemo(
    () =>
      prompts
        .filter((p) => {
          const contract = resolvePromptOutputContract(
            guide,
            subCategory.id,
            p,
            lang,
            activePathway
          );
          return contract.promptFunction === 'revision';
        })
        .slice(0, 3)
        .map((p) => ({
          id: p.id,
          title: translatePromptMeta(p, lang).title,
        })),
    [prompts, guide, subCategory.id, lang, activePathway]
  );

  // Honest preparation items strictly derived from real guide metadata
  const preparationItems = useMemo(() => {
    const items: string[] = [];
    if (
      effectiveWorkflowMode === 'multi-role' ||
      effectiveWorkflowMode === 'multi-tool'
    ) {
      items.push(
        lang === 'en'
          ? 'Use 2 stages: an AI for planning (ChatGPT, Gemini, or Claude) to draft and review the plan, then your execution tool to produce the final output.'
          : 'Gunakan 2 tahap: AI untuk merencanakan (ChatGPT, Gemini, atau Claude), lalu alat pelaksana untuk mengerjakan hasil akhirnya.'
      );
    } else {
      items.push(
        lang === 'en'
          ? 'Prepare your own brief or context to fill into the instruction form before pasting into your external AI app.'
          : 'Siapkan informasi dasar kebutuhanmu sendiri untuk diisi ke formulir instruksi sebelum ditempel ke aplikasi AI eksternal.'
      );
    }
    if (adaptiveExperience.needsSourceAssetUpload) {
      items.push(
        lang === 'en'
          ? 'Keep your original photo, logo, or product image ready to upload directly inside your external AI app.'
          : 'Siapkan file foto, logo, atau gambar produk aslimu untuk diunggah langsung di aplikasi AI eksternal.'
      );
    }
    return items;
  }, [effectiveWorkflowMode, adaptiveExperience.needsSourceAssetUpload, lang]);

  const translatedCautions = useMemo(
    () =>
      guide.cautions.map((c) => {
        const loc = translateCaution(c, lang);
        return `${loc.title}: ${loc.detail}`;
      }),
    [guide.cautions, lang]
  );

  const preActionEssentials = useMemo(
    () =>
      extractPreActionEssentials(
        guide,
        {
          prerequisites: preparationItems,
          cautions: translatedCautions,
        },
        activePrompt,
        activeOutputContract,
        lang
      ),
    [
      guide,
      preparationItems,
      translatedCautions,
      activePrompt,
      activeOutputContract,
      lang,
    ]
  );

  // Centralized stage navigation: activates stage, waits for render, scrolls cleanly
  // accounting for sticky header + sticky stage bar, and focuses the stage heading.
  // NEVER scrolls to top: 0 and NEVER runs when editing form inputs.
  const navigateToStage = useCallback(
    (
      targetStage: WorkspaceTab,
      reason: StageNavigationReason,
      options?: { forceGuided?: boolean }
    ) => {
      const nextMode =
        options?.forceGuided && readingMode === 'full' ? 'guided' : readingMode;
      if (nextMode !== readingMode) {
        setReadingMode(nextMode);
      }

      if (nextMode === 'guided') {
        onSelectTab(targetStage);
        scrollToAndFocusGuideTarget(
          GUIDE_STAGE_HEADING_IDS[targetStage],
          reason
        );
      } else {
        scrollToAndFocusGuideTarget(
          GUIDE_COMPLETE_HEADING_IDS[targetStage],
          reason
        );
      }
    },
    [onSelectTab, readingMode]
  );

  // Handle incoming deep-links (?prompt=..., ?tab=..., or Pintasan AI shortcut jumps)
  useEffect(() => {
    if (!deepLinkStageRequest) return;
    if (lastHandledDeepLinkTokenRef.current === deepLinkStageRequest.token) {
      return;
    }
    lastHandledDeepLinkTokenRef.current = deepLinkStageRequest.token;

    const targetId =
      readingMode === 'full'
        ? GUIDE_COMPLETE_HEADING_IDS[deepLinkStageRequest.stage]
        : GUIDE_STAGE_HEADING_IDS[deepLinkStageRequest.stage];

    scrollToAndFocusGuideTarget(targetId, deepLinkStageRequest.reason);
  }, [deepLinkStageRequest, readingMode]);

  // Reset local disclosures when switching to a different guide
  useEffect(() => {
    setPrepOpen(false);
    setWorkflowDetailsOpen(false);
  }, [guide.id]);

  // Quick Start helper: jump smoothly to the Copy & Post-Copy section inside the active form
  const handleQuickStartJumpToUseAi = useCallback(() => {
    if (readingMode === 'guided' && activeTab === 'cautions') {
      onSelectTab('prompt');
    }
    window.setTimeout(() => {
      const target =
        document.querySelector<HTMLElement>('[data-testid="copy-prompt-btn"]') ??
        document.querySelector<HTMLElement>(
          '[data-testid="post-copy-next-steps"]'
        );
      if (target) {
        const prefersReducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
        target.focus({ preventScroll: true });
      }
    }, 60);
  }, [readingMode, activeTab, onSelectTab]);

  const stages: Array<{
    id: WorkspaceTab;
    stepNum: string;
    label: string;
    shortLabel: string;
  }> = [
    {
      id: 'workflow',
      stepNum: '1',
      label: lang === 'en' ? 'Workflow' : 'Alur Kerja',
      shortLabel: lang === 'en' ? 'Workflow' : 'Alur',
    },
    {
      id: 'prompt',
      stepNum: '2',
      label: lang === 'en' ? 'Fill AI Instruction' : 'Isi Instruksi AI',
      shortLabel: lang === 'en' ? 'Instruction' : 'Instruksi',
    },
    {
      id: 'cautions',
      stepNum: '3',
      label: lang === 'en' ? 'Review Output' : 'Periksa Hasil',
      shortLabel: lang === 'en' ? 'Review' : 'Periksa',
    },
  ];

  const handleUseSampleAndJump = (sample: GuideSample) => {
    onUseSamplePrompt(sample);
    navigateToStage('prompt', 'sample-apply');
  };

  const requiresSourceFiles = adaptiveExperience.needsSourceAssetUpload;

  const hasPathways = Boolean(guide.pathways && guide.pathways.length > 1);

  if (isUnifiedWorkspacePilotGuide(guide.id)) {
    return (
      <V2UnifiedGuideWorkspace
        subCategory={subCategory}
        guide={guide}
        workflowKey={workflowKey}
        workflowMode={workflowMode}
        workflowSteps={workflowSteps}
        toolStack={toolStack}
        prompts={prompts}
        activePathway={activePathway}
        activeSample={activeSample}
        activeTab={activeTab}
        activePrompt={activePrompt}
        variableDefinitions={variableDefinitions}
        promptTemplate={promptTemplate}
        defaultVariables={defaultVariables}
        activePathwayLabel={activePathwayLabel}
        sampleExampleBanner={sampleExampleBanner}
        variableValues={variableValues}
        completedSteps={completedSteps}
        linkCopied={linkCopied}
        copiedRecently={copiedRecently}
        lang={lang}
        breadcrumbSegments={breadcrumbSegments}
        deepLinkStageRequest={deepLinkStageRequest}
        onCopyLink={onCopyLink}
        onSelectPathway={onSelectPathway}
        onToggleStep={onToggleStep}
        onResetProgress={onResetProgress}
        onSelectSample={onSelectSample}
        onOpenLightbox={onOpenLightbox}
        onUseSamplePrompt={onUseSamplePrompt}
        onSelectPrompt={onSelectPrompt}
        onChangeVariable={onChangeVariable}
        onFillExample={onFillExample}
        onResetVariables={onResetVariables}
        onCopySuccess={onCopySuccess}
        onOpenPustaka={onOpenPustaka}
        onOpenFaq={onOpenFaq}
        onOpenFeedback={onOpenFeedback}
      />
    );
  }

  return (
    <main
      data-testid="v2-guide-detail-page"
      data-experience-pattern={adaptiveExperience.pattern}
      className="mx-auto w-full max-w-[840px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      <div className={isQuickStart ? 'space-y-6' : 'space-y-8'}>
        {/* ================================================================
            ZONE A — PENGANTAR RINGKAS (ADAPTIVE: QUICK START vs GUIDED WORKFLOW)
            ================================================================ */}
        <header
          data-testid="v2-guide-intro"
          className={isQuickStart ? 'space-y-4' : 'space-y-5'}
        >
          {/* Top Row: Breadcrumb + Share Link */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
            </div>
            <button
              type="button"
              onClick={onCopyLink}
              aria-label={ui.guide.copyLink}
              className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] cursor-pointer"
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

          {/* Quiet Metadata Line (omitted on Quick Start to keep header ultra-direct) */}
          {!isQuickStart && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[var(--v2-text-secondary)]">
              <span className="font-semibold text-[var(--v2-brand)]">
                {workflowModeLabel}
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
          )}

          {/* Title + Clear Benefit Summary */}
          <div className="space-y-2">
            <h1 className="text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
              {localizedGuide.title}
            </h1>
            <p className="text-[15px] leading-[1.6] text-[var(--v2-text-secondary)] sm:text-[15.5px]">
              {localizedGuide.description}
            </p>
          </div>

          {/* Quick Start Material Prep Note (ONLY rendered when genuinely helpful: source file, web search, data/slides, etc.) */}
          {isQuickStart &&
            (adaptiveExperience.materialPrepNoteId ||
              adaptiveExperience.materialPrepNoteEn) && (
              <div
                data-testid="v2-quickstart-prep-note"
                className="flex items-start gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]"
              >
                <ClipboardList
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <p>
                  <span className="font-semibold text-[var(--v2-text)]">
                    {lang === 'en' ? 'Prepare first: ' : 'Siapkan terlebih dahulu: '}
                  </span>
                  <span>
                    {lang === 'en'
                      ? adaptiveExperience.materialPrepNoteEn
                      : adaptiveExperience.materialPrepNoteId}
                  </span>
                </p>
              </div>
            )}

          {/* Action-First Primary & Secondary CTA Row (Guided Workflow only — Quick Start lands directly on the form) */}
          {!isQuickStart && (
            <div
              data-testid="v2-guide-action-row"
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                data-testid="v2-guide-start-prompt-cta"
                onClick={() => navigateToStage('prompt', 'cta-start-prompt')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Start Filling AI Instruction'
                    : 'Mulai Isi Instruksi AI'}
                </span>
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[11px] font-medium tracking-wide text-white/95">
                  Master Prompt
                </span>
              </button>

              <button
                type="button"
                data-testid="v2-guide-learn-workflow-cta"
                onClick={() => navigateToStage('workflow', 'cta-learn-workflow')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-brand)]/45 hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <span>
                  {lang === 'en'
                    ? 'Learn How It Works'
                    : 'Pelajari Cara Kerjanya'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Pathway Selector UPFRONT (before pathway-dependent workflow, poster, and instruction) */}
          {hasPathways && guide.pathways && (
            <div
              data-testid="workflow-pathway-selector"
              className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Route
                    className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                    aria-hidden="true"
                  />
                  <span className="text-[13.5px] font-semibold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'Choose your workflow option'
                      : 'Pilihan cara kerja'}
                  </span>
                </div>
                <span className="text-[12px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Updates workflow & Master Prompt below'
                    : 'Menyesuaikan alur & Master Prompt di bawah'}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {guide.pathways.map((pw) => {
                  const isActive = pw.id === activePathway?.id;
                  const locPw = translatePathway(pw, lang);
                  return (
                    <button
                      key={pw.id}
                      type="button"
                      data-testid={`pathway-btn-${pw.id}`}
                      aria-pressed={isActive}
                      onClick={() => onSelectPathway(pw.id)}
                      className={`flex min-h-[44px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                        isActive
                          ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                          : 'border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-brand)]/40 hover:text-[var(--v2-text)]'
                      }`}
                    >
                      <span className="text-[13px] font-semibold leading-snug text-[var(--v2-text)]">
                        {locPw.label}
                      </span>
                      {locPw.summary && (
                        <span className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-[var(--v2-text-secondary)]">
                          {locPw.summary}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Pathway Beginner Guidance: Setup/Device, Tools & Notes */}
              {activePathway &&
                (activePathway.preparation?.[lang] ||
                  activePathway.limitations?.[lang]) && (
                  <div
                    data-testid="v2-active-pathway-guidance"
                    className="mt-3 space-y-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-3.5 text-[12.5px] leading-relaxed text-[var(--v2-text-secondary)]"
                  >
                    {activePathway.preparation?.[lang] && (
                      <p>
                        <span className="font-semibold text-[var(--v2-text)]">
                          {lang === 'en'
                            ? 'Setup & tools needed: '
                            : 'Setup & perangkat: '}
                        </span>
                        <span>{activePathway.preparation[lang]}</span>
                      </p>
                    )}
                    {activePathway.limitations?.[lang] && (
                      <p>
                        <span className="font-semibold text-[var(--v2-text)]">
                          {lang === 'en'
                            ? 'Good to know: '
                            : 'Catatan penting: '}
                        </span>
                        <span>{activePathway.limitations[lang]}</span>
                      </p>
                    )}
                    {activePathway.tutorialLink && (
                      <div className="pt-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPustaka(
                              'tutorial',
                              activePathway.tutorialLink?.tutorialId
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                        >
                          <BookOpen
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{activePathway.tutorialLink.label[lang]}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
            </div>
          )}

          {/* Mandatory Security / Privacy Notice (visible BEFORE action when present) */}
          {preActionEssentials.securityCaution && (
            <div
              data-testid="v2-guide-preaction-caution"
              className="flex items-start gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50/70 px-4 py-3 text-[13px] leading-relaxed text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/25 dark:text-amber-100"
            >
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold">
                  {lang === 'en' ? 'Important before starting: ' : 'Penting sebelum mulai: '}
                </span>
                <span>{preActionEssentials.securityCaution}</span>
              </div>
            </div>
          )}

          {/* Compact Collapsible Preparation & AI Tools Strip (Guided Workflow — omitted on Quick Start to prioritize the form immediately) */}
          {!isQuickStart && (
            <div
              data-testid="v2-guide-prep-disclosure"
              className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)]"
            >
              <button
                type="button"
                aria-expanded={prepOpen}
                onClick={() => setPrepOpen((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)] cursor-pointer"
              >
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <ClipboardList
                    className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[var(--v2-text)]">
                    {lang === 'en'
                      ? 'What to prepare & AI apps used'
                      : 'Yang perlu disiapkan & aplikasi AI'}
                  </span>
                  <span className="text-[12px] text-[var(--v2-text-secondary)]">
                    (
                    {effectiveToolStack
                      .slice(0, 2)
                      .map((t) => translateToolLabel(t, lang))
                      .join(' · ')}
                    {effectiveToolStack.length > 2
                      ? ` +${effectiveToolStack.length - 2}`
                      : ''}
                    )
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    prepOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {prepOpen && (
                <div className="grid grid-cols-1 gap-4 border-t border-[var(--v2-border)] p-4 sm:grid-cols-2">
                  <div>
                    <h2 className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--v2-text)]">
                      <ClipboardList
                        className="h-3.5 w-3.5 text-[var(--v2-brand)]"
                        aria-hidden="true"
                      />
                      <span>
                        {lang === 'en' ? 'Preparation' : 'Hal yang perlu disiapkan'}
                      </span>
                    </h2>
                    <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                      {preparationItems.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v2-brand)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                      {guide.outcomes && guide.outcomes.length > 1 && (
                        <li className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v2-brand)]"
                          />
                          <span>
                            {lang === 'en' ? 'Additional outcome: ' : 'Target tambahan: '}
                            {translateOutcome(guide.outcomes[1], lang)}
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <div>
                    <h2 className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--v2-text)]">
                      <Wrench
                        className="h-3.5 w-3.5 text-[var(--v2-brand)]"
                        aria-hidden="true"
                      />
                      <span>
                        {lang === 'en' ? 'AI apps used' : 'Aplikasi AI yang digunakan'}
                      </span>
                    </h2>
                    <ul className="mt-2 space-y-1.5 text-[13px] text-[var(--v2-text)]">
                      {effectiveToolStack.map((tool, idx) => (
                        <li
                          key={`${tool}-${idx}`}
                          className="flex items-start gap-2"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[var(--v2-soft-accent)] font-mono text-[10px] font-bold text-[var(--v2-brand)]">
                            {idx + 1}
                          </span>
                          <span className="leading-snug">
                            {translateToolLabel(tool, lang)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </header>

        {/* ================================================================
            ZONE B — AREA KERJA UTAMA (3 STAGES + DISPLAY MODE TOGGLE)
            ================================================================ */}
        <section
          data-testid="v2-guide-workspace"
          aria-label={
            lang === 'en' ? 'Main guide workspace' : 'Area kerja utama panduan'
          }
          className="space-y-6"
        >
          {/* Sticky Stage Navigation (Adaptive: Quick Start 3-step strip vs 3-stage Guided/Legacy nav) */}
          <div
            data-testid="v2-guide-stage-nav"
            data-v2-sticky-stage-nav="true"
            className="sticky top-16 z-20 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]/95 p-2 shadow-xs backdrop-blur-sm sm:p-2.5"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              {isQuickStart ? (
                <div
                  data-testid="v2-quickstart-flow-strip"
                  aria-label={
                    lang === 'en'
                      ? '3 quick start steps'
                      : '3 langkah cepat panduan'
                  }
                  className="grid w-full grid-cols-3 gap-1.5 sm:flex-1"
                >
                  <button
                    type="button"
                    data-testid="tab-prompt"
                    aria-current={
                      readingMode === 'guided' && activeTab !== 'cautions'
                        ? 'step'
                        : undefined
                    }
                    onClick={() => navigateToStage('prompt', 'tab-click')}
                    className={`flex min-h-[42px] items-center justify-center gap-1 rounded-xl px-2 py-2 text-[12.5px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:gap-1.5 sm:px-3 sm:text-[13px] ${
                      readingMode === 'guided' && activeTab !== 'cautions'
                        ? 'bg-[var(--v2-action)] font-semibold text-white'
                        : 'bg-[var(--v2-bg)] font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)]'
                    }`}
                  >
                    <span className="shrink-0 font-mono text-[11px] opacity-80">
                      1.
                    </span>
                    <span className="hidden whitespace-nowrap sm:inline">
                      {lang === 'en' ? 'Fill needs' : 'Isi kebutuhan'}
                    </span>
                    <span className="whitespace-nowrap sm:hidden">
                      {lang === 'en' ? 'Fill' : 'Isi'}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-testid="quickstart-step-use-ai"
                    onClick={handleQuickStartJumpToUseAi}
                    className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-[var(--v2-bg)] px-2 py-2 text-[12.5px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:gap-1.5 sm:px-3 sm:text-[13px]"
                  >
                    <span className="shrink-0 font-mono text-[11px] opacity-80">
                      2.
                    </span>
                    <span className="hidden whitespace-nowrap sm:inline">
                      {lang === 'en' ? 'Use in AI' : 'Gunakan di AI'}
                    </span>
                    <span className="whitespace-nowrap sm:hidden">
                      {lang === 'en' ? 'Use AI' : 'Pakai AI'}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-testid="tab-cautions"
                    aria-current={
                      readingMode === 'guided' && activeTab === 'cautions'
                        ? 'step'
                        : undefined
                    }
                    onClick={() => navigateToStage('cautions', 'tab-click')}
                    className={`flex min-h-[42px] items-center justify-center gap-1 rounded-xl px-2 py-2 text-[12.5px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:gap-1.5 sm:px-3 sm:text-[13px] ${
                      readingMode === 'guided' && activeTab === 'cautions'
                        ? 'bg-[var(--v2-action)] font-semibold text-white'
                        : 'bg-[var(--v2-bg)] font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)]'
                    }`}
                  >
                    <span className="shrink-0 font-mono text-[11px] opacity-80">
                      3.
                    </span>
                    <span className="hidden whitespace-nowrap sm:inline">
                      {lang === 'en' ? 'Review output' : 'Periksa hasil'}
                    </span>
                    <span className="whitespace-nowrap sm:hidden">
                      {lang === 'en' ? 'Review' : 'Periksa'}
                    </span>
                  </button>
                </div>
              ) : (
                /* Primary 3-Stage Tabs — full width on mobile so Alur / Instruksi / Periksa never truncate */
                <div
                  role={readingMode === 'guided' ? 'tablist' : undefined}
                  aria-label={
                    lang === 'en' ? '3 guide stages' : '3 tahapan panduan'
                  }
                  className="grid w-full grid-cols-3 gap-1.5 sm:flex-1"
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
                        onClick={() => navigateToStage(stage.id, 'tab-click')}
                        className={`flex min-h-[42px] items-center justify-center gap-1 rounded-xl px-2 py-2 text-[12.5px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:gap-1.5 sm:px-3 sm:text-[13px] ${
                          isSelected
                            ? 'bg-[var(--v2-action)] font-semibold text-white'
                            : 'bg-[var(--v2-bg)] font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)]'
                        }`}
                      >
                        <span className="shrink-0 font-mono text-[11px] opacity-80">
                          {stage.stepNum}.
                        </span>
                        <span className="hidden whitespace-nowrap sm:inline">
                          {stage.label}
                        </span>
                        <span
                          data-testid={`tab-short-label-${stage.id}`}
                          className="whitespace-nowrap sm:hidden"
                        >
                          {stage.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Visually Distinct Display Mode Toggle (Cleanly separated from stage tabs) */}
              <div className="flex shrink-0 items-center justify-end border-t border-[var(--v2-border)] pt-2 sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0">
                <button
                  type="button"
                  data-testid="v2-toggle-full-guide-btn"
                  aria-pressed={readingMode === 'full'}
                  title={
                    readingMode === 'full'
                      ? lang === 'en'
                        ? 'Back to step-by-step view'
                        : 'Kembali ke mode bertahap'
                      : lang === 'en'
                        ? 'Show all sections on one page'
                        : 'Tampilkan seluruh bagian sekaligus'
                  }
                  onClick={() =>
                    setReadingMode((prev) =>
                      prev === 'guided' ? 'full' : 'guided'
                    )
                  }
                  className={`inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] sm:min-h-[42px] sm:w-auto ${
                    readingMode === 'full'
                      ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                      : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">
                    {readingMode === 'full'
                      ? lang === 'en'
                        ? 'Guided Mode'
                        : 'Mode Bertahap'
                      : lang === 'en'
                        ? 'View Full Guide'
                        : 'Lihat Seluruh Panduan'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Stage Content Area */}
          <div
            data-testid={
              readingMode === 'full'
                ? 'v2-complete-guide-view'
                : 'v2-guided-stage-view'
            }
            className="space-y-10"
          >
            {/* STAGE 1 — ALUR KERJA (Guided Workflow only — Quick Start prioritizes the form immediately) */}
            {!isQuickStart &&
              (readingMode === 'full' || activeTab === 'workflow') && (
                <section
                  id="v2-guide-section-workflow"
                  data-testid="v2-guide-section-workflow"
                  aria-labelledby={
                    readingMode === 'full'
                      ? GUIDE_COMPLETE_HEADING_IDS.workflow
                      : GUIDE_STAGE_HEADING_IDS.workflow
                  }
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--v2-border)] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[12px] font-bold text-[var(--v2-brand)]">
                        01
                      </span>
                      <h2
                        id={
                          readingMode === 'full'
                            ? GUIDE_COMPLETE_HEADING_IDS.workflow
                            : GUIDE_STAGE_HEADING_IDS.workflow
                        }
                        tabIndex={-1}
                        className="text-[19px] font-bold tracking-[-0.015em] text-[var(--v2-text)] focus:outline-none sm:text-[21px]"
                      >
                        {lang === 'en' ? 'Workflow' : 'Alur Kerja'}
                      </h2>
                    </div>
                  </div>

                  {/* Single Primary Visual Workflow Summary & Pathway-Accurate Poster (when matched) */}
                  <V2GuideVisualWorkflowSection
                    guide={guide}
                    subCategory={subCategory}
                    activePathway={activePathway}
                    lang={lang}
                  />

                  {/* Progressive Disclosure: Detailed Practice Steps & Optional Progress Tracker */}
                  <div
                    data-testid="v2-workflow-details-disclosure"
                    className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]"
                  >
                    <button
                      type="button"
                      data-testid="v2-workflow-details-toggle"
                      aria-expanded={workflowDetailsOpen}
                      onClick={() => setWorkflowDetailsOpen((prev) => !prev)}
                      className="flex min-h-[46px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-[13.5px] font-semibold text-[var(--v2-text)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer sm:px-5"
                    >
                      <span className="flex flex-wrap items-center gap-2">
                        <span>
                          {lang === 'en'
                            ? 'View detailed practice steps'
                            : 'Lihat rincian langkah praktik'}
                        </span>
                        <span className="text-[12px] font-normal text-[var(--v2-text-secondary)]">
                          (
                          {lang === 'en'
                            ? `${effectiveWorkflowSteps.length} steps`
                            : `${effectiveWorkflowSteps.length} langkah`}
                          {completedSteps.length > 0
                            ? lang === 'en'
                              ? ` · ${completedSteps.length} checked`
                              : ` · ${completedSteps.length} ditandai`
                            : ''}
                          )
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform ${
                          workflowDetailsOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {workflowDetailsOpen && (
                      <div className="border-t border-[var(--v2-border)] p-4 sm:p-5">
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
                          hidePathwaySelector={hasPathways}
                          consolidatedView
                          onOpenPromptBuilder={() =>
                            navigateToStage('prompt', 'next-button')
                          }
                          onOpenTutorial={(tutorialId) =>
                            onOpenPustaka('tutorial', tutorialId)
                          }
                        />
                      </div>
                    )}
                  </div>

                  {readingMode === 'guided' && (
                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--v2-border)] pt-5">
                      <button
                        type="button"
                        data-testid="stage-next-to-prompt-btn"
                        onClick={() => navigateToStage('prompt', 'next-button')}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                      >
                        <span>
                          {lang === 'en'
                            ? 'Next: Fill AI Instruction'
                            : 'Lanjut: Isi Instruksi AI'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </section>
              )}

            {/* STAGE 2 / QUICK START PRIMARY WORKSPACE — ISI INSTRUKSI AI (Master Prompt Workspace) */}
            {(readingMode === 'full' ||
              (isQuickStart
                ? activeTab !== 'cautions'
                : activeTab === 'prompt')) && (
              <section
                id="v2-guide-section-prompt"
                data-testid="v2-guide-section-prompt"
                aria-labelledby={
                  readingMode === 'full'
                    ? GUIDE_COMPLETE_HEADING_IDS.prompt
                    : GUIDE_STAGE_HEADING_IDS.prompt
                }
                className="relative space-y-5"
              >
                {!isQuickStart ? (
                  <div className="space-y-1 border-b border-[var(--v2-border)] pb-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[12px] font-bold text-[var(--v2-brand)]">
                          02
                        </span>
                        <h2
                          id={
                            readingMode === 'full'
                              ? GUIDE_COMPLETE_HEADING_IDS.prompt
                              : GUIDE_STAGE_HEADING_IDS.prompt
                          }
                          tabIndex={-1}
                          className="text-[19px] font-bold tracking-[-0.015em] text-[var(--v2-text)] focus:outline-none sm:text-[21px]"
                        >
                          {lang === 'en'
                            ? 'Prepare Your AI Instruction'
                            : 'Siapkan Instruksi untuk AI'}
                        </h2>
                      </div>
                      <span className="text-[12.5px] font-medium text-[var(--v2-text-secondary)]">
                        {prompts.length}{' '}
                        {lang === 'en' ? 'templates available' : 'template tersedia'}
                      </span>
                    </div>
                    <p className="pl-7 text-[13.5px] leading-relaxed text-[var(--v2-text-secondary)]">
                      {lang === 'en'
                        ? 'A Master Prompt is a structured instruction template that helps AI understand your task clearly.'
                        : 'Master Prompt adalah template instruksi untuk membantu AI memahami pekerjaanmu.'}
                    </p>
                  </div>
                ) : (
                  <h2
                    id={
                      readingMode === 'full'
                        ? GUIDE_COMPLETE_HEADING_IDS.prompt
                        : GUIDE_STAGE_HEADING_IDS.prompt
                    }
                    tabIndex={-1}
                    className="sr-only focus:outline-none"
                  >
                    {lang === 'en'
                      ? 'Prepare Your AI Instruction'
                      : 'Siapkan Instruksi untuk AI'}
                  </h2>
                )}

                {/* Stage 2 Preparation / Dependency Reminder (Guided Workflow only — Quick Start already displays material prep inline once when needed) */}
                {!isQuickStart &&
                  (requiresSourceFiles ||
                    activePathway?.preparation?.[lang] ||
                    effectiveWorkflowMode === 'multi-role' ||
                    effectiveWorkflowMode === 'multi-tool') && (
                    <div
                      data-testid="v2-stage2-prep-note"
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-[12.5px] leading-relaxed text-[var(--v2-text-secondary)]"
                    >
                      <ClipboardList
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                        aria-hidden="true"
                      />
                      <p>
                        {requiresSourceFiles ? (
                          <>
                            <span className="font-semibold text-[var(--v2-text)]">
                              {lang === 'en'
                                ? 'Source file needed: '
                                : 'Bahan wajib: '}
                            </span>
                            {lang === 'en'
                              ? 'Keep your original photo or product image ready to upload directly inside your external AI app when pasting this instruction.'
                              : 'Siapkan file foto atau gambar produk aslimu untuk diunggah langsung di aplikasi AI eksternal saat menempelkan instruksi ini.'}
                          </>
                        ) : (
                          <>
                            <span className="font-semibold text-[var(--v2-text)]">
                              {lang === 'en'
                                ? 'Ready to start planning: '
                                : 'Bisa langsung mulai merencanakan: '}
                            </span>
                            {activePathway?.preparation?.[lang]
                              ? lang === 'en'
                                ? `You can start planning with AI right away. Production setup for ${translatePathway(activePathway, lang).label} is only needed after you approve the plan.`
                                : `Kamu sudah bisa mulai menyusun rencana di AI untuk merencanakan sekarang. Persiapan produksi untuk ${translatePathway(activePathway, lang).label} baru dibutuhkan setelah rencana kamu setujui.`
                              : lang === 'en'
                                ? 'You can start planning with AI right away; production tools are only needed after you review and approve the plan.'
                                : 'Kamu sudah bisa mulai menyusun rencana di AI untuk merencanakan sekarang; alat produksi baru dibutuhkan setelah rencana kamu periksa dan setujui.'}
                          </>
                        )}
                      </p>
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
                  onGoToReview={() => navigateToStage('cautions', 'next-button')}
                  copiedRecently={copiedRecently}
                  hideIntroHeading
                  experiencePattern={adaptiveExperience.pattern}
                />

                {readingMode === 'guided' && (
                  <div
                    className={`flex flex-wrap items-center gap-3 border-t border-[var(--v2-border)] pt-5 ${
                      isQuickStart ? 'justify-end' : 'justify-between'
                    }`}
                  >
                    {!isQuickStart && (
                      <button
                        type="button"
                        data-testid="stage-back-to-workflow-btn"
                        onClick={() => navigateToStage('workflow', 'back-button')}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-[14px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {lang === 'en'
                            ? 'Back to Workflow'
                            : 'Kembali ke Alur Kerja'}
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      data-testid="stage-next-to-cautions-btn"
                      onClick={() => navigateToStage('cautions', 'next-button')}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--v2-soft-accent)] px-4 py-2 text-[14px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-brand)] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                    >
                      <span>
                        {lang === 'en'
                          ? 'Next: Review Output'
                          : 'Lanjut: Periksa Hasil'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </section>
            )}

            {/* STAGE 3 — PERIKSA HASIL (Review & Cautions) */}
            {(readingMode === 'full' || activeTab === 'cautions') && (
              <section
                id="v2-guide-section-cautions"
                data-testid="v2-guide-section-cautions"
                aria-labelledby={
                  readingMode === 'full'
                    ? GUIDE_COMPLETE_HEADING_IDS.cautions
                    : GUIDE_STAGE_HEADING_IDS.cautions
                }
                className="space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--v2-border)] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[12px] font-bold text-[var(--v2-brand)]">
                      03
                    </span>
                    <h2
                      id={
                        readingMode === 'full'
                          ? GUIDE_COMPLETE_HEADING_IDS.cautions
                          : GUIDE_STAGE_HEADING_IDS.cautions
                      }
                      tabIndex={-1}
                      className="text-[19px] font-bold tracking-[-0.015em] text-[var(--v2-text)] focus:outline-none sm:text-[21px]"
                    >
                      {lang === 'en'
                        ? 'Review Output & Quality Checks'
                        : 'Periksa Hasil & Hal Penting'}
                    </h2>
                  </div>
                  <span className="text-[12.5px] font-medium text-[var(--v2-text-secondary)]">
                    {guide.cautions.length}{' '}
                    {lang === 'en' ? 'check points' : 'poin pemeriksaan'}
                  </span>
                </div>

                <CautionsTab
                  cautions={guide.cautions}
                  guideTitle={localizedGuide.title}
                  revisionPrompts={revisionPromptSuggestions}
                  onSelectRevisionPrompt={(promptId) => {
                    onSelectPrompt(promptId);
                    navigateToStage('prompt', 'tab-click');
                  }}
                />

                {readingMode === 'guided' && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-5">
                    <button
                      type="button"
                      data-testid="stage-back-to-prompt-btn"
                      onClick={() => navigateToStage('prompt', 'back-button')}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-[14px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isQuickStart
                          ? lang === 'en'
                            ? 'Back to Inputs'
                            : 'Kembali ke Isi Kebutuhan'
                          : lang === 'en'
                            ? 'Back to AI Instruction'
                            : 'Kembali ke Isi Instruksi AI'}
                      </span>
                    </button>
                    {!isQuickStart && (
                      <button
                        type="button"
                        data-testid="stage-back-to-workflow-from-cautions-btn"
                        onClick={() => navigateToStage('workflow', 'back-button')}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-[13.5px] font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-brand)] cursor-pointer"
                      >
                        <span>
                          {lang === 'en'
                            ? 'View Workflow Steps'
                            : 'Lihat Alur Kerja'}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </section>
            )}
          </div>
        </section>

        {/* ================================================================
            ZONE C — INFORMASI PENDUKUNG (Samples, Platform Choices, Help Strip)
            ================================================================ */}
        <section
          data-testid="v2-guide-supporting-info"
          aria-label={
            lang === 'en' ? 'Supporting information' : 'Informasi pendukung'
          }
          className="space-y-6 border-t border-[var(--v2-border)] pt-8"
        >
          {/* Optional Visual / Result Samples (renders null cleanly on 0-sample guides) */}
          <V2OptionalSampleSection
            guide={guide}
            activeSample={activeSample}
            activePrompt={activePrompt}
            kickoffPrompt={
              prompts.find((p) => p.kind === 'kickoff') ?? prompts[0]
            }
            currentValues={variableValues}
            lang={lang}
            onSelectSample={onSelectSample}
            onOpenLightbox={onOpenLightbox}
            onUseSamplePrompt={handleUseSampleAndJump}
          />

          {/* Platform choices specifically for static-web-mobile */}
          {subCategory.id === 'static-web-mobile' && (
            <StaticWebToolChoices lang={lang} />
          )}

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
                onClick={() => onOpenPustaka('dasar')}
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-text-secondary)] hover:text-[var(--v2-brand)] cursor-pointer"
              >
                <span>{lang === 'en' ? 'Learn AI Basics' : 'Mulai dari Dasar'}</span>
              </button>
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
        </section>
      </div>
    </main>
  );
}
