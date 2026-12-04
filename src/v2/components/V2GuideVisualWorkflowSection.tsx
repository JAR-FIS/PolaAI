import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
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
import { V2WorkflowPosterModal } from './V2WorkflowPosterModal';

interface V2GuideVisualWorkflowSectionProps {
  guide: PlaybookGuide;
  subCategory: PlaybookCategory;
  activePathway: WorkflowPathway | null;
  lang: AppLanguage;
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
}: V2GuideVisualWorkflowSectionProps) {
  const [posterModalOpen, setPosterModalOpen] = useState(false);

  const workflow = useMemo(
    () => resolveGuideVisualWorkflow(guide, subCategory, lang, activePathway),
    [guide, subCategory, lang, activePathway]
  );

  return (
    <>
      <section
        aria-labelledby="v2-visual-workflow-heading"
        data-testid="v2-guide-visual-workflow"
        data-poster-id={workflow.poster.id}
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
      >
        {/* Heading + Supporting Text */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[540px] space-y-1">
            <h2
              id="v2-visual-workflow-heading"
              className="text-[18px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[20px]"
            >
              {lang === 'en'
                ? 'Understand the workflow first'
                : 'Pahami pola kerjanya terlebih dahulu'}
            </h2>
            <p className="text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Learn how you and AI work together to complete this task.'
                : 'Pelajari bagaimana kamu dan AI bekerja bersama untuk menyelesaikan pekerjaan ini.'}
            </p>
          </div>

          <button
            type="button"
            data-testid="v2-open-workflow-poster-btn"
            onClick={() => setPosterModalOpen(true)}
            className="inline-flex shrink-0 self-start items-center gap-2 rounded-xl border border-[var(--v2-brand)]/35 bg-[var(--v2-soft-accent)] px-3.5 py-2.5 text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'View Full Workflow Diagram'
                : 'Lihat Diagram Pola Kerja Lengkap'}
            </span>
          </button>
        </div>

        {/* Pattern Context Summary */}
        <div className="mt-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3">
          <p className="text-[13px] font-semibold text-[var(--v2-text)]">
            {workflow.patternTitle}
          </p>
          <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
            {workflow.patternSummary}
          </p>
        </div>

        {/* Compact Horizontal Role Sequence Strip (Desktop & Wrapping Mobile) */}
        <div
          aria-hidden="true"
          className="mt-4 hidden flex-wrap items-center gap-1.5 text-[12px] font-semibold text-[var(--v2-text-secondary)] sm:flex"
        >
          {workflow.steps.map((step, idx) => {
            const RoleIcon = ROLE_ICON_MAP[step.role];
            return (
              <span
                key={`seq-${step.stepNumber}`}
                className="inline-flex items-center gap-1.5"
              >
                <span
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${getRoleBadgeClasses(step.role)}`}
                >
                  <RoleIcon className="h-3 w-3 shrink-0" />
                  <span>
                    {step.stepNumber}. {step.roleLabel}
                  </span>
                </span>
                {idx < workflow.steps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--v2-text-secondary)]/65" />
                )}
              </span>
            );
          })}
        </div>

        {/* Contextual Visual Step Flow (Responsive: clean vertical with down arrows on mobile, spacious grid on desktop) */}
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
                    <h3 className="mt-1.5 text-[14px] font-semibold leading-snug text-[var(--v2-text)]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                </div>

                {/* Mobile vertical connector indicator between steps */}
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

        {/* Honest Tool Flexibility Note + Attribution Footer */}
        <div className="mt-4 space-y-2 border-t border-[var(--v2-border)] pt-3.5 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
          {workflow.toolFlexibilityNote && (
            <p className="flex items-start gap-2 text-[var(--v2-text)]">
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>{workflow.toolFlexibilityNote}</span>
            </p>
          )}
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p data-testid="v2-visual-workflow-attribution" className="font-medium">
              {workflow.attributionText}
            </p>
            <p className="text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Always verify and approve AI output before use.'
                : 'Hasil AI tetap perlu kamu periksa dan setujui sebelum dipakai.'}
            </p>
          </div>
        </div>
      </section>

      <V2WorkflowPosterModal
        open={posterModalOpen}
        workflow={workflow}
        lang={lang}
        onClose={() => setPosterModalOpen(false)}
      />
    </>
  );
}
