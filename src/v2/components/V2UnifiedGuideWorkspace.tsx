import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardList,
  Film,
  Image as ImageIcon,
  Link2,
  ListChecks,
  MessageSquarePlus,
  Route,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  translateCaution,
  translateGuideSummary,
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
import { extractPreActionEssentials } from '../guideNavigationHelpers';
import { getConciseGuideHeaderDescription } from '../guideHeaderSummaries';
import { resolvePromptOutputContract } from '../promptOutputContract';
import { resolveAdaptiveGuideExperience } from '../adaptiveGuideExperience';
import { resolveGuideHeaderTutorialVideo } from '../tutorialVideos';
import { resolveGuideVisualWorkflow } from '../workflowVisualMapping';
import {
  getMotionPathwayRequirementNote,
  resolveUnifiedDeepLinkTarget,
} from '../unifiedWorkspaceHelpers';
import type { GuideStageFocusRequest } from './V2GuideDetailView';
import { V2GuideVisualWorkflowSection } from './V2GuideVisualWorkflowSection';
import { V2OptionalSampleSection } from './V2OptionalSampleSection';
import { V2StickyGuideTitleBar } from './V2StickyGuideTitleBar';
import {
  V2VideoTutorialModal,
  V2VideoTutorialTrigger,
} from './V2VideoTutorialModal';

export interface V2UnifiedGuideWorkspaceProps {
  subCategory: PlaybookCategory;
  guide: PlaybookGuide;
  workflowKey: string;
  workflowMode?: WorkflowMode;
  workflowSteps: WorkflowStep[];
  toolStack: string[];
  prompts: PromptDefinition[];
  activePathway: WorkflowPathway | null;
  activeSample: GuideSample | null;
  explicitSampleDeepLinkId?: string;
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

function smoothScrollToElement(id: string) {
  window.setTimeout(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = el.getBoundingClientRect();
    // Account for 64px global sticky header + 44px compact sticky guide title bar + 16px gap
    const targetTop = Math.max(0, window.scrollY + rect.top - 124);
    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    if (typeof el.focus === 'function') {
      el.focus({ preventScroll: true });
    }
  }, 60);
}

/**
 * PolaAI — Unified Master Prompt Workspace (58/58 Guides).
 *
 * Single-page, form-first workspace without legacy 3-stage tabs or reading-mode switches:
 * 1. Compact Header (breadcrumb + share + title + single outcome + prep/security callouts)
 * 2. Compact Pathway Selector (only when multiple pathways exist)
 * 3–6. Direct Master Prompt Workspace (compact prompt switcher + open form +
 *      optional design preferences + desktop 2-col sticky preview/copy + PostCopyNextSteps)
 * 7. Contextual Help & Review (collapsible non-duplicate cards: How to run,
 *    Tutorials & diagram, Examples & references [only if samples > 0], Review & revisions)
 */
export function V2UnifiedGuideWorkspace({
  subCategory,
  guide,
  workflowKey,
  workflowMode,
  workflowSteps,
  toolStack,
  prompts,
  activePathway,
  activeSample,
  explicitSampleDeepLinkId,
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
}: V2UnifiedGuideWorkspaceProps) {
  const ui = UI_STRINGS[lang];
  const mainTitleRef = useRef<HTMLHeadingElement | null>(null);
  const lastHandledDeepLinkTokenRef = useRef<number | null>(null);
  const lastHandledSampleDeepLinkRef = useRef<string | null>(null);

  const [headerVideoModalOpen, setHeaderVideoModalOpen] = useState(false);
  const [howToRunOpen, setHowToRunOpen] = useState(
    () => activeTab === 'workflow' && Boolean(deepLinkStageRequest)
  );
  const [tutorialDiagramOpen, setTutorialDiagramOpen] = useState(false);
  const [examplesOpen, setExamplesOpen] = useState(
    () =>
      Boolean(
        explicitSampleDeepLinkId &&
          guide.samples.length > 0 &&
          !deepLinkStageRequest
      )
  );
  const [reviewOpen, setReviewOpen] = useState(() => activeTab === 'cautions');

  const localizedGuide = translateGuideSummary(guide, lang);
  const conciseHeaderDescription = useMemo(
    () =>
      getConciseGuideHeaderDescription(
        guide.id,
        lang,
        localizedGuide.description
      ),
    [guide.id, lang, localizedGuide.description]
  );
  const effectiveWorkflowMode =
    workflowMode ?? guide.workflowMode ?? 'single-agent';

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

  const visualWorkflowMeta = useMemo(
    () => resolveGuideVisualWorkflow(guide, subCategory, lang, activePathway),
    [guide, subCategory, lang, activePathway]
  );

  const headerVideo = useMemo(
    () => resolveGuideHeaderTutorialVideo(guide.id, activePathway?.id),
    [guide.id, activePathway?.id]
  );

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
          prerequisites: [],
          cautions: translatedCautions,
        },
        activePrompt,
        activeOutputContract,
        lang
      ),
    [guide, translatedCautions, activePrompt, activeOutputContract, lang]
  );

  // Reset collapsible help cards when switching between guides
  useEffect(() => {
    setHeaderVideoModalOpen(false);
    setHowToRunOpen(activeTab === 'workflow' && Boolean(deepLinkStageRequest));
    setTutorialDiagramOpen(false);
    setExamplesOpen(
      Boolean(
        explicitSampleDeepLinkId &&
          guide.samples.length > 0 &&
          !deepLinkStageRequest
      )
    );
    setReviewOpen(activeTab === 'cautions');
    lastHandledSampleDeepLinkRef.current = null;
  }, [guide.id]);

  // Close header tutorial video modal cleanly when pathway changes
  useEffect(() => {
    setHeaderVideoModalOpen(false);
  }, [activePathway?.id]);

  // Preserve deep-links (?tab=workflow|prompt|cautions, ?prompt=...) cleanly
  useEffect(() => {
    if (!deepLinkStageRequest) return;
    if (lastHandledDeepLinkTokenRef.current === deepLinkStageRequest.token) {
      return;
    }
    lastHandledDeepLinkTokenRef.current = deepLinkStageRequest.token;

    const target = resolveUnifiedDeepLinkTarget(deepLinkStageRequest.stage);
    if (target === 'help') {
      setHowToRunOpen(true);
      smoothScrollToElement('v2-unified-help-how-to-run');
    } else if (target === 'review') {
      setReviewOpen(true);
      smoothScrollToElement('v2-unified-help-review');
    } else if (target === 'examples' && guide.samples.length > 0) {
      setExamplesOpen(true);
      smoothScrollToElement('v2-unified-help-examples');
    } else {
      smoothScrollToElement('v2-guide-section-prompt');
    }
  }, [deepLinkStageRequest, guide.samples.length]);

  // Preserve direct ?sample=... deep-links by opening Examples & references
  useEffect(() => {
    if (!explicitSampleDeepLinkId || guide.samples.length === 0) return;
    if (deepLinkStageRequest) return;
    const key = `${guide.id}::${explicitSampleDeepLinkId}`;
    if (lastHandledSampleDeepLinkRef.current === key) return;
    lastHandledSampleDeepLinkRef.current = key;
    setExamplesOpen(true);
  }, [explicitSampleDeepLinkId, guide.id, guide.samples.length, deepLinkStageRequest]);

  const handleJumpToReview = useCallback(() => {
    setReviewOpen(true);
    smoothScrollToElement('v2-unified-help-review');
  }, []);

  const handleScrollToPrompt = useCallback(() => {
    smoothScrollToElement('v2-guide-section-prompt');
  }, []);

  const handleUseSampleAndScroll = useCallback(
    (sample: GuideSample) => {
      onUseSamplePrompt(sample);
      smoothScrollToElement('v2-guide-section-prompt');
    },
    [onUseSamplePrompt]
  );

  const hasPathways = Boolean(guide.pathways && guide.pathways.length > 1);
  const hasSamples = guide.samples.length > 0;
  const hasPoster = Boolean(
    visualWorkflowMeta.showPosterCta && visualWorkflowMeta.poster
  );

  return (
    <main
      data-testid="v2-guide-detail-page"
      data-workspace-mode="unified"
      data-experience-pattern={adaptiveExperience.pattern}
      className="mx-auto w-full max-w-[1120px] flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8 lg:px-8 lg:pb-10"
    >
      {/* Compact Sticky Guide Title Bar (appears only after scrolling past main <h1>) */}
      <V2StickyGuideTitleBar
        guideId={guide.id}
        title={localizedGuide.title}
        targetTitleRef={mainTitleRef}
      />

      <div className="space-y-6">
        {/* ================================================================
            1. COMPACT HEADER (Breadcrumb + Share + Title + Concise Outcome + Contextual Video Card)
            ================================================================ */}
        <header data-testid="v2-guide-intro" className="space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
            </div>
            <button
              type="button"
              onClick={onCopyLink}
              aria-label={ui.guide.copyLink}
              className="inline-flex min-h-[38px] shrink-0 self-start items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] cursor-pointer"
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

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_212px] lg:items-start lg:gap-6">
            <div className="min-w-0 space-y-3">
              <div className="space-y-2">
                <h1
                  ref={mainTitleRef}
                  data-testid="v2-guide-main-title"
                  className="text-balance text-[25px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[31px]"
                >
                  {localizedGuide.title}
                </h1>
                <p
                  data-testid="v2-guide-header-summary"
                  className="max-w-2xl text-[14.5px] leading-[1.6] text-[var(--v2-text-secondary)] sm:text-[15.5px]"
                >
                  {conciseHeaderDescription}
                </p>
              </div>

              {/* Concise Material Prep Note (ONLY when genuinely helpful) */}
              {(adaptiveExperience.materialPrepNoteId ||
                adaptiveExperience.materialPrepNoteEn) && (
                <div
                  data-testid="v2-quickstart-prep-note"
                  className="flex max-w-2xl items-start gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]"
                >
                  <ClipboardList
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                    aria-hidden="true"
                  />
                  <p>
                    <span className="font-semibold text-[var(--v2-text)]">
                      {lang === 'en' ? 'Prepare first: ' : 'Siapkan dulu: '}
                    </span>
                    <span>
                      {lang === 'en'
                        ? adaptiveExperience.materialPrepNoteEn
                        : adaptiveExperience.materialPrepNoteId}
                    </span>
                  </p>
                </div>
              )}

              {/* Mandatory Security / Privacy Notice (ONLY when present) */}
              {preActionEssentials.securityCaution && (
                <div
                  data-testid="v2-guide-preaction-caution"
                  className="flex max-w-2xl items-start gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50/70 px-4 py-3 text-[13px] leading-relaxed text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/25 dark:text-amber-100"
                >
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold">
                      {lang === 'en'
                        ? 'Important before starting: '
                        : 'Penting sebelum mulai: '}
                    </span>
                    <span>{preActionEssentials.securityCaution}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Contextual Video Card (Single tutorial entry point per guide page) */}
            <div
              data-testid="v2-guide-header-video-slot"
              className="w-full lg:w-[212px] lg:shrink-0"
            >
              <V2VideoTutorialTrigger
                video={headerVideo.video}
                lang={lang}
                label={headerVideo.video.label[lang]}
                categoryBadge={headerVideo.categoryBadge?.[lang] ?? null}
                variant="guide-header"
                testId="v2-guide-header-video-trigger"
                onOpen={() => setHeaderVideoModalOpen(true)}
              />
            </div>
          </div>
        </header>

        {/* ================================================================
            2. COMPACT PATHWAY SELECTOR (Only when guide has multiple pathways)
            ================================================================ */}
        {hasPathways && guide.pathways && (
          <section
            aria-label={
              lang === 'en' ? 'Workflow pathway options' : 'Pilihan jalur kerja'
            }
            data-testid="workflow-pathway-selector"
            className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Route
                  className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <h2 className="text-[13.5px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Choose your workflow option'
                    : 'Pilih cara pengerjaan'}
                </h2>
              </div>
              <span className="text-[12px] text-[var(--v2-text-secondary)]">
                {lang === 'en'
                  ? 'Master Prompt & guide below adapt automatically'
                  : 'Master Prompt & bantuan di bawah menyesuaikan otomatis'}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {guide.pathways.map((pw) => {
                const isActive = pw.id === activePathway?.id;
                const locPw = translatePathway(pw, lang);
                const honestNote = getMotionPathwayRequirementNote(pw.id, lang);

                return (
                  <button
                    key={pw.id}
                    type="button"
                    data-testid={`pathway-btn-${pw.id}`}
                    aria-pressed={isActive}
                    onClick={() => onSelectPathway(pw.id)}
                    className={`flex min-h-[48px] flex-col items-start justify-start rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                      isActive
                        ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] shadow-xs'
                        : 'border-[var(--v2-border)] bg-[var(--v2-bg)] hover:border-[var(--v2-brand)]/40'
                    }`}
                  >
                    <div className="flex w-full flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`text-[13.5px] font-semibold leading-snug ${
                          isActive
                            ? 'text-[var(--v2-brand)]'
                            : 'text-[var(--v2-text)]'
                        }`}
                      >
                        {locPw.label}
                      </span>
                      {honestNote?.badge && (
                        <span
                          className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold ${
                            isActive
                              ? 'bg-[var(--v2-brand)] text-white'
                              : 'border border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)]'
                          }`}
                        >
                          {honestNote.badge}
                        </span>
                      )}
                    </div>
                    <span className="mt-1 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
                      {honestNote?.requirement ?? locPw.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            {activePathway &&
              (activePathway.tutorialLink ||
                (!getMotionPathwayRequirementNote(activePathway.id, lang) &&
                  (activePathway.limitations?.[lang] ||
                    activePathway.preparation?.[lang]))) && (
                <div
                  data-testid="v2-active-pathway-guidance"
                  className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--v2-border)] pt-3 text-[12.5px] text-[var(--v2-text-secondary)]"
                >
                  <span className="min-w-0 flex-1">
                    {activePathway.limitations?.[lang] ??
                      activePathway.preparation?.[lang]}
                  </span>
                  {activePathway.tutorialLink && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPustaka(
                          'tutorial',
                          activePathway.tutorialLink?.tutorialId
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                    >
                      <BookOpen
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{activePathway.tutorialLink.label[lang]}</span>
                    </button>
                  )}
                </div>
              )}
          </section>
        )}

        {/* ================================================================
            3–6. DIRECT UNIFIED MASTER PROMPT WORKSPACE (Desktop 2-Col Split)
            ================================================================ */}
        <section
          id="v2-guide-section-prompt"
          data-testid="v2-guide-section-prompt"
          aria-label={
            lang === 'en'
              ? 'Master Prompt Workspace'
              : 'Area Kerja Master Prompt'
          }
          tabIndex={-1}
          className="focus:outline-none"
        >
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
            onGoToReview={handleJumpToReview}
            copiedRecently={copiedRecently}
            hideIntroHeading
            experiencePattern={adaptiveExperience.pattern}
            layoutVariant="unified-split"
          />
        </section>

        {/* ================================================================
            7. CONTEXTUAL WORK HELP & REVIEW (Clean Non-Duplicate Disclosures)
            ================================================================ */}
        <section
          data-testid="v2-unified-help-section"
          aria-label={
            lang === 'en'
              ? 'Work help, tutorial, and quality review'
              : 'Bantuan kerja, tutorial, dan pemeriksaan hasil'
          }
          className="space-y-3 border-t border-[var(--v2-border)] pt-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[15.5px] font-bold tracking-[-0.01em] text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Contextual guide & quality review'
                : 'Bantuan kerja & periksa hasil'}
            </h2>
            <span className="text-[12.5px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Open only what you need'
                : 'Buka bagian yang kamu perlukan'}
            </span>
          </div>

          <div className="space-y-2.5">
            {/* 7A. Cara menjalankan (Steps + Tools + Dependencies) */}
            <div
              id="v2-unified-help-how-to-run"
              data-testid="unified-help-how-to-run"
              tabIndex={-1}
              className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] focus:outline-none"
            >
              <button
                type="button"
                data-testid="unified-help-how-to-run-toggle"
                aria-expanded={howToRunOpen}
                onClick={() => setHowToRunOpen((prev) => !prev)}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--v2-bg)]/50 cursor-pointer sm:px-5"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                      {lang === 'en' ? 'How to run' : 'Cara menjalankan'}
                    </span>
                    <span className="block truncate text-[12px] text-[var(--v2-text-secondary)]">
                      {lang === 'en'
                        ? `${workflowSteps.length} steps`
                        : `${workflowSteps.length} langkah`}
                      {toolStack.length > 0
                        ? ` · ${toolStack
                            .slice(0, 2)
                            .map((t) => translateToolLabel(t, lang))
                            .join(', ')}`
                        : ''}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform ${
                    howToRunOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {howToRunOpen && (
                <div className="space-y-4 border-t border-[var(--v2-border)] p-4 sm:p-5">
                  {toolStack.length > 0 && (
                    <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-[12.5px] text-[var(--v2-text-secondary)]">
                      <span className="font-semibold text-[var(--v2-text)]">
                        {lang === 'en'
                          ? 'Recommended AI tools: '
                          : 'Aplikasi AI yang digunakan: '}
                      </span>
                      <span>
                        {toolStack
                          .map((t) => translateToolLabel(t, lang))
                          .join(' · ')}
                      </span>
                    </div>
                  )}

                  <WorkflowTab
                    workflowKey={workflowKey}
                    subCategoryId={subCategory.id}
                    workflowMode={effectiveWorkflowMode}
                    steps={workflowSteps}
                    completedSteps={completedSteps}
                    onToggleStepComplete={onToggleStep}
                    onResetProgress={onResetProgress}
                    pathways={guide.pathways}
                    activePathwayId={activePathway?.id}
                    onSelectPathway={onSelectPathway}
                    hidePathwaySelector={hasPathways}
                    consolidatedView
                    onOpenPromptBuilder={handleScrollToPrompt}
                    onOpenTutorial={(tutorialId) =>
                      onOpenPustaka('tutorial', tutorialId)
                    }
                  />
                </div>
              )}
            </div>

            {/* 7B. Diagram alur kerja (Pathway-accurate Poster & Step Diagram — video is in guide header) */}
            <div
              id="v2-unified-help-tutorial-diagram"
              data-testid="unified-help-visual-workflow"
              tabIndex={-1}
              className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] focus:outline-none"
            >
              <button
                type="button"
                data-testid="unified-help-visual-workflow-toggle"
                aria-expanded={tutorialDiagramOpen}
                onClick={() => setTutorialDiagramOpen((prev) => !prev)}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--v2-bg)]/50 cursor-pointer sm:px-5"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <Film className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                      {lang === 'en'
                        ? 'Workflow diagram'
                        : 'Diagram alur kerja'}
                    </span>
                    <span className="block truncate text-[12px] text-[var(--v2-text-secondary)]">
                      {hasPoster
                        ? visualWorkflowMeta.posterButtonLabel
                        : visualWorkflowMeta.patternTitle}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform ${
                    tutorialDiagramOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {tutorialDiagramOpen && (
                <div className="border-t border-[var(--v2-border)] p-4 sm:p-5">
                  <V2GuideVisualWorkflowSection
                    guide={guide}
                    subCategory={subCategory}
                    activePathway={activePathway}
                    lang={lang}
                    hideTutorialVideo
                  />
                </div>
              )}
            </div>

            {/* 7C. Contoh & referensi (ONLY rendered when guide has real samples > 0) */}
            {hasSamples && (
              <div
                id="v2-unified-help-examples"
                data-testid="unified-help-examples"
                tabIndex={-1}
                className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] focus:outline-none"
              >
                <button
                  type="button"
                  data-testid="unified-help-examples-toggle"
                  aria-expanded={examplesOpen}
                  onClick={() => setExamplesOpen((prev) => !prev)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--v2-bg)]/50 cursor-pointer sm:px-5"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                      <ImageIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                        {lang === 'en'
                          ? 'Examples & references'
                          : 'Contoh & referensi'}
                      </span>
                      <span className="block truncate text-[12px] text-[var(--v2-text-secondary)]">
                        {lang === 'en'
                          ? `${guide.samples.length} curated sample${guide.samples.length > 1 ? 's' : ''} available`
                          : `${guide.samples.length} contoh terkurasi tersedia`}
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform ${
                      examplesOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {examplesOpen && (
                  <div className="border-t border-[var(--v2-border)] p-4 sm:p-5">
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
                      onUseSamplePrompt={handleUseSampleAndScroll}
                    />
                  </div>
                )}
              </div>
            )}

            {/* 7D. Periksa hasil & revisi */}
            <div
              id="v2-unified-help-review"
              data-testid="unified-help-review"
              tabIndex={-1}
              className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] focus:outline-none"
            >
              <button
                type="button"
                data-testid="unified-help-review-toggle"
                aria-expanded={reviewOpen}
                onClick={() => setReviewOpen((prev) => !prev)}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--v2-bg)]/50 cursor-pointer sm:px-5"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <ListChecks className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                      {lang === 'en'
                        ? 'Review output & revisions'
                        : 'Periksa hasil & revisi'}
                    </span>
                    <span className="block truncate text-[12px] text-[var(--v2-text-secondary)]">
                      {lang === 'en'
                        ? `${guide.cautions.length} check points`
                        : `${guide.cautions.length} poin pemeriksaan`}
                      {revisionPromptSuggestions.length > 0
                        ? lang === 'en'
                          ? ` · ${revisionPromptSuggestions.length} revision instructions`
                          : ` · ${revisionPromptSuggestions.length} instruksi revisi`
                        : ''}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform ${
                    reviewOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {reviewOpen && (
                <div className="border-t border-[var(--v2-border)] p-4 sm:p-5">
                  <CautionsTab
                    cautions={guide.cautions}
                    guideTitle={localizedGuide.title}
                    revisionPrompts={revisionPromptSuggestions}
                    onSelectRevisionPrompt={(promptId) => {
                      onSelectPrompt(promptId);
                      handleScrollToPrompt();
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Platform choices specifically for static-web-mobile */}
          {subCategory.id === 'static-web-mobile' && (
            <div className="pt-2">
              <StaticWebToolChoices lang={lang} />
            </div>
          )}

          {/* Quiet Help Footer Strip */}
          <div
            data-testid="guide-help-footer-strip"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-5 py-4 text-[13px]"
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
                <span>
                  {lang === 'en' ? 'Learn AI Basics' : 'Mulai dari Dasar'}
                </span>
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

      {/* Single Reusable Tutorial Video Modal for the Guide Header */}
      <V2VideoTutorialModal
        open={headerVideoModalOpen}
        video={headerVideo.video}
        lang={lang}
        contextNote={headerVideo.contextNote?.[lang]}
        originContext={{
          page: 'guide',
          subCategoryId: subCategory.id,
          guideId: guide.id,
        }}
        onClose={() => setHeaderVideoModalOpen(false)}
      />
    </main>
  );
}
