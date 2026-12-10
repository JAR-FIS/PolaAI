import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  Bot,
  CheckCircle2,
  ClipboardList,
  Code2,
  FileText,
  Film,
  Info,
  Layers,
  Lightbulb,
  Maximize2,
  Palette,
  RefreshCw,
  SearchCheck,
  Sparkles,
  User,
} from 'lucide-react';
import type {
  AppLanguage,
  PlaybookCategory,
  PlaybookGuide,
  WorkflowPathway,
} from '../../types/playbook';
import {
  resolveGuideVisualWorkflow,
  type WorkflowRoleId,
  type WorkflowStepIconId,
} from '../workflowVisualMapping';
import { resolveGuideTutorialVideo } from '../tutorialVideos';
import { V2WorkflowPosterModal } from './V2WorkflowPosterModal';
import {
  V2VideoTutorialModal,
  V2VideoTutorialTrigger,
} from './V2VideoTutorialModal';

interface V2GuideVisualWorkflowSectionProps {
  guide: PlaybookGuide;
  subCategory: PlaybookCategory;
  activePathway: WorkflowPathway | null;
  lang: AppLanguage;
  /** Suppresses inline tutorial video trigger when the video is already rendered in the guide header */
  hideTutorialVideo?: boolean;
}

const STEP_ICON_MAP: Record<WorkflowStepIconId, typeof Lightbulb> = {
  lightbulb: Lightbulb,
  'clipboard-list': ClipboardList,
  'file-text': FileText,
  bot: Bot,
  code: Code2,
  palette: Palette,
  film: Film,
  'search-check': SearchCheck,
  refresh: RefreshCw,
  'check-circle': CheckCircle2,
};

const ROLE_ICON_MAP: Record<WorkflowRoleId, typeof User> = {
  user: User,
  polaai: Layers,
  planner: Bot,
  executor: Sparkles,
};

function getRoleBadgeClasses(role: WorkflowRoleId): string {
  switch (role) {
    case 'polaai':
      return 'border-[var(--v2-brand)]/30 bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]';
    case 'planner':
      return 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300';
    case 'executor':
      return 'border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
    case 'user':
    default:
      return 'border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text)]';
  }
}

export function V2GuideVisualWorkflowSection({
  guide,
  subCategory,
  activePathway,
  lang,
  hideTutorialVideo = false,
}: V2GuideVisualWorkflowSectionProps) {
  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const workflow = useMemo(
    () => resolveGuideVisualWorkflow(guide, subCategory, lang, activePathway),
    [guide, subCategory, lang, activePathway]
  );

  const tutorialVideo = useMemo(
    () =>
      hideTutorialVideo
        ? null
        : resolveGuideTutorialVideo(guide.id, activePathway?.id),
    [hideTutorialVideo, guide.id, activePathway?.id]
  );

  // Always close diagram & video modals whenever the guide or active pathway changes
  useEffect(() => {
    setPosterModalOpen(false);
    setVideoModalOpen(false);
  }, [guide.id, activePathway?.id]);

  const canShowPoster = Boolean(
    workflow.showPosterCta && workflow.poster && workflow.posterButtonLabel
  );

  return (
    <>
      <section
        aria-labelledby="v2-visual-workflow-heading"
        data-testid="v2-guide-visual-workflow"
        data-poster-id={workflow.poster?.id ?? 'none'}
        data-poster-relevance={workflow.posterRelevance}
        data-tutorial-video-id={tutorialVideo?.video.id ?? 'none'}
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
      >
        {/* Heading + Pathway-Accurate Diagram & Contextual Video Actions */}
        <div className="space-y-3">
          <div className="space-y-1">
            <h3
              id="v2-visual-workflow-heading"
              className="text-[17px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[18px]"
            >
              {workflow.patternTitle}
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[var(--v2-text-secondary)]">
              {workflow.patternSummary}
            </p>
          </div>

          {(canShowPoster || tutorialVideo) && (
            <div className="flex flex-wrap items-center gap-2">
              {canShowPoster && (
                <button
                  type="button"
                  data-testid="v2-open-workflow-poster-btn"
                  onClick={() => setPosterModalOpen(true)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--v2-brand)]/35 bg-[var(--v2-soft-accent)] px-3.5 py-2 text-[12.5px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                >
                  <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{workflow.posterButtonLabel}</span>
                </button>
              )}

              {tutorialVideo && (
                <V2VideoTutorialTrigger
                  video={tutorialVideo.video}
                  lang={lang}
                  label={tutorialVideo.triggerLabel[lang]}
                  variant="compact-button"
                  testId="v2-guide-tutorial-video-btn"
                  onOpen={() => setVideoModalOpen(true)}
                />
              )}
            </div>
          )}
        </div>

        {/* Clean Primary Step Flow */}
        <ol
          data-testid="v2-visual-workflow-steps"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {workflow.steps.map((step, idx) => {
            const StepIcon = STEP_ICON_MAP[step.icon];
            const RoleIcon = ROLE_ICON_MAP[step.role];
            const isLastOdd =
              workflow.steps.length % 2 === 1 &&
              idx === workflow.steps.length - 1;

            return (
              <li
                key={step.stepNumber}
                className={`relative flex flex-col justify-between rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]/70 p-3.5 ${
                  isLastOdd ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                    <StepIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                        {String(step.stepNumber).padStart(2, '0')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-semibold ${getRoleBadgeClasses(step.role)}`}
                      >
                        <RoleIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{step.roleLabel}</span>
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-[14px] font-semibold leading-snug text-[var(--v2-text)]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                </div>

                {idx < workflow.steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-2 flex justify-center text-[var(--v2-text-secondary)]/55 sm:hidden"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Quiet Pathway Note & Attribution Footer */}
        <div className="mt-4 space-y-2 border-t border-[var(--v2-border)] pt-3 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
          {workflow.toolFlexibilityNote && (
            <p className="flex items-start gap-2 text-[var(--v2-text)]">
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>{workflow.toolFlexibilityNote}</span>
            </p>
          )}
          <p data-testid="v2-visual-workflow-attribution" className="font-medium">
            {workflow.attributionText}
          </p>
        </div>
      </section>

      {canShowPoster && (
        <V2WorkflowPosterModal
          open={posterModalOpen}
          workflow={workflow}
          lang={lang}
          onClose={() => setPosterModalOpen(false)}
        />
      )}

      {tutorialVideo && (
        <V2VideoTutorialModal
          open={videoModalOpen}
          video={tutorialVideo.video}
          lang={lang}
          contextNote={tutorialVideo.contextNote?.[lang] ?? null}
          originContext={{
            page: 'guide',
            subCategoryId: subCategory.id,
            guideId: guide.id,
          }}
          onClose={() => setVideoModalOpen(false)}
        />
      )}
    </>
  );
}
