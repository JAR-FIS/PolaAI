import {
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  Code2,
  Film,
  GitBranch,
  Layers,
  Lightbulb,
  Music2,
  Palette,
  RotateCcw,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Table2,
  TerminalSquare,
  User,
} from 'lucide-react';
import type {
  CategoryId,
  WorkflowMode,
  WorkflowPathway,
  WorkflowStep,
} from '../types/playbook';
import {
  computeStepProgress,
  getToolBadgeStyle,
  parseInlineCodeTokens,
  type ToolBadgeIconKey,
} from '../utils/workflowUtils';
import { WorkflowTopologyDiagram } from './WorkflowTopologyDiagram';
import {
  getExecutorExampleText,
  inferExternalAiDomain,
} from './PostCopyNextSteps';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  translatePathway,
  translateWorkflowStep,
} from '../i18n/catalogTranslationsEn';

interface WorkflowTabProps {
  workflowKey: string;
  subCategoryId?: CategoryId;
  workflowMode?: WorkflowMode;
  steps: WorkflowStep[];
  completedSteps: number[];
  onToggleStepComplete: (stepNumber: number) => void;
  onResetProgress: () => void;
  onOpenPromptBuilder?: () => void;
  pathways?: WorkflowPathway[];
  activePathwayId?: string;
  onSelectPathway?: (pathwayId: string) => void;
}

function ToolBadgeIcon({
  iconKey,
  className = 'h-3.5 w-3.5 shrink-0',
}: {
  iconKey: ToolBadgeIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'film':
      return <Film className={className} aria-hidden="true" />;
    case 'music':
      return <Music2 className={className} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={className} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'table':
      return <Table2 className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
  }
}

function RichInlineText({ text }: { text: string }) {
  const tokens = parseInlineCodeTokens(text);
  return (
    <>
      {tokens.map((token, idx) =>
        token.type === 'code' ? (
          <code
            key={idx}
            className="mx-0.5 break-words rounded bg-purple-50 px-1.5 py-0.5 font-mono text-xs font-medium text-purple-700 dark:bg-purple-900/40 dark:text-purple-200"
          >
            {token.content}
          </code>
        ) : (
          <span key={idx}>{token.content}</span>
        )
      )}
    </>
  );
}

export function WorkflowTab({
  workflowKey,
  subCategoryId,
  workflowMode = 'single-agent',
  steps,
  completedSteps,
  onToggleStepComplete,
  onResetProgress,
  onOpenPromptBuilder,
  pathways,
  activePathwayId,
  onSelectPathway,
}: WorkflowTabProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const executorToolsExample = getExecutorExampleText(
    inferExternalAiDomain(subCategoryId),
    lang
  );

  const hasMultiplePathways = Boolean(pathways && pathways.length > 1);
  const currentPathway = hasMultiplePathways
    ? pathways?.find((p) => p.id === activePathwayId) ?? pathways?.[0]
    : null;

  const progress = computeStepProgress(steps.length, completedSteps);

  return (
    <div className="space-y-6">
      {/* Lightweight Static-Interactive Workflow Topology Diagram (F07) */}
      <WorkflowTopologyDiagram workflowMode={workflowMode} lang={lang} />

      {/* Plain-Language Role Legend for Multi-Role Guides (F06 + v1.5 WS-02) */}
      {workflowMode === 'multi-role' && (
        <section
          aria-label={ui.workflow.roleLegendTitle}
          data-testid="multi-role-legend"
          className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-4 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:p-5 dark:border-purple-900/45 dark:bg-[#161229]"
        >
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#523596] dark:text-purple-200">
            {ui.workflow.roleLegendTitle}
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-purple-100 bg-[#F6F4FF]/70 p-3.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#523596] dark:text-purple-200">
                <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.workflow.roleYou}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.workflow.roleYouDesc}
              </p>
            </div>
            <div className="rounded-xl border border-purple-100 bg-[#F6F4FF]/70 p-3.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] dark:text-purple-300">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.workflow.roleAgentA}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.workflow.roleAgentADesc}
              </p>
              <p className="mt-2 rounded-lg bg-white/85 dark:bg-[#141026] px-2.5 py-1 text-[11px] font-semibold text-[#5B21B6] dark:text-purple-200">
                {lang === 'en'
                  ? 'Examples: ChatGPT, Gemini, or Claude'
                  : 'Contoh: ChatGPT, Gemini, atau Claude'}
              </p>
            </div>
            <div className="rounded-xl border border-purple-100 bg-[#F6F4FF]/70 p-3.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-white">
                <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.workflow.roleAgentB}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.workflow.roleAgentBDesc}
              </p>
              <p className="mt-2 rounded-lg bg-white/85 dark:bg-[#141026] px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                {lang === 'en' ? 'Examples: ' : 'Contoh: '}
                {executorToolsExample}
              </p>
            </div>
          </div>
          <p className="mt-3 rounded-xl border border-amber-200/75 bg-amber-50/75 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-200">
            {lang === 'en'
              ? 'Approval Gate: Always review AI Planner (Agent A) output first before pasting the execution prompt into AI Executor (Agent B).'
              : 'Titik Persetujuan: Selalu periksa dulu rencana dari AI Perencana (Agent A) sebelum menempelkan prompt eksekusi ke AI Pelaksana (Agent B).'}
          </p>
        </section>
      )}

      {/* Multi-Pathway Segmented Switcher (Opsi Jalur Panduan) */}
      {hasMultiplePathways && pathways && onSelectPathway && (
        <section
          aria-label={ui.workflow.choosePathway}
          className="rounded-2xl border border-purple-100/90 bg-[#F6F4FF]/80 p-4 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.12)] sm:p-5 dark:border-purple-900/45 dark:bg-[#161229]"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#523596] dark:text-purple-300">
            <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{ui.workflow.choosePathway}</span>
          </div>

          <div
            role="group"
            aria-label={ui.workflow.choosePathway}
            className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
          >
            {pathways.map((rawPathway) => {
              const pathway = translatePathway(rawPathway, lang);
              const isSelected = pathway.id === currentPathway?.id;
              return (
                <button
                  key={pathway.id}
                  type="button"
                  onClick={() => onSelectPathway(pathway.id)}
                  aria-pressed={isSelected}
                  className={`rounded-xl px-4 py-2.5 text-left text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.45)] dark:bg-[#8B5CF6]'
                      : 'border border-purple-100 bg-[#FFFFFF] text-slate-700 hover:border-purple-300 hover:text-[#523596] dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-200 dark:hover:border-purple-700'
                  }`}
                >
                  {pathway.label}
                </button>
              );
            })}
          </div>

          {currentPathway && (
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {translatePathway(currentPathway, lang).summary}
            </p>
          )}
        </section>
      )}

      {/* Compact Interactive Progress Bar Header + Direct Prompt Builder Jump (F06) */}
      <section
        aria-label={ui.workflow.progressPrefix}
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] px-4 py-4 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:px-5 dark:border-purple-900/40 dark:bg-[#161229]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {ui.workflow.stepsHeading}
            </h2>
            <p
              data-testid="workflow-progress-label"
              className="mt-0.5 text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400"
            >
              {ui.workflow.progressPrefix}{' '}
              <span className="text-[#7C3AED] dark:text-purple-300">
                {ui.workflow.stepsDone(
                  progress.completedCount,
                  progress.totalCount
                )}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {progress.completedCount > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-500 transition-colors hover:bg-[#F6F4FF] hover:text-[#523596] dark:text-slate-400 dark:hover:bg-[#1E1933] dark:hover:text-purple-200"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{ui.workflow.reset}</span>
              </button>
            )}
            <span className="font-mono text-xs font-bold text-[#523596] tabular-nums dark:text-purple-200">
              {progress.percentage}%
            </span>
            {onOpenPromptBuilder && (
              <button
                type="button"
                data-testid="workflow-open-prompt-btn"
                onClick={onOpenPromptBuilder}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.45)] transition-all hover:bg-[#6D28D9] whitespace-nowrap dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
              >
                <TerminalSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.workflow.openPromptCta}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuenow={progress.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={ui.workflow.progressPrefix}
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-purple-100/80 dark:bg-purple-950/70"
        >
          <div
            style={{ width: `${progress.percentage}%` }}
            className={`h-full rounded-full transition-all duration-300 ${
              progress.percentage === 100
                ? 'bg-emerald-500 dark:bg-emerald-400'
                : 'bg-[#7C3AED] dark:bg-[#8B5CF6]'
            }`}
          />
        </div>
      </section>

      {/* Connected Vertical Editorial Timeline */}
      <ol
        key={workflowKey}
        data-testid="workflow-timeline"
        className="relative space-y-0"
      >
        {steps.map((rawStep, index) => {
          const step = translateWorkflowStep(rawStep, lang);
          const isDone = completedSteps.includes(step.stepNumber);
          const isLast = index === steps.length - 1;
          const badgeStyle = getToolBadgeStyle(step.tool);

          return (
            <li
              key={step.stepNumber}
              className={`relative flex gap-2.5 sm:gap-5 ${isLast ? 'pb-1' : 'pb-5 sm:pb-7'}`}
            >
              {/* Left Vertical Rail: Step Node + Continuous Connector Line */}
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onToggleStepComplete(step.stepNumber)}
                  aria-label={`${ui.workflow.stepPrefix} ${step.stepNumber}: ${
                    isDone ? ui.workflow.stepDone : ui.workflow.markDone
                  }`}
                  aria-pressed={isDone}
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold tabular-nums transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:h-10 sm:w-10 sm:text-xs ${
                    isDone
                      ? 'border-emerald-500 bg-emerald-500 text-white shadow-[0_6px_16px_-4px_rgba(16,185,129,0.45)] dark:border-emerald-400 dark:bg-emerald-500'
                      : 'border-purple-200 bg-[#FFFFFF] text-[#7C3AED] shadow-xs hover:border-[#7C3AED] hover:bg-[#F6F4FF] dark:border-purple-700/70 dark:bg-[#161229] dark:text-purple-300 dark:hover:border-purple-400'
                  }`}
                >
                  {isDone ? (
                    <Check
                      className="h-3.5 w-3.5 stroke-[2.5] sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  ) : (
                    `0${step.stepNumber}`
                  )}
                </button>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className={`mt-1.5 w-[2px] flex-1 rounded-full transition-colors duration-300 ${
                      isDone
                        ? 'bg-emerald-300 dark:bg-emerald-500/50'
                        : 'bg-purple-100 dark:bg-purple-900/60'
                    }`}
                  />
                )}
              </div>

              {/* Right Editorial Step Content */}
              <div
                className={`min-w-0 flex-1 rounded-2xl border p-4 transition-all duration-200 sm:px-6 sm:py-5 ${
                  isDone
                    ? 'border-emerald-200/80 bg-emerald-50/25 dark:border-emerald-800/40 dark:bg-emerald-950/15'
                    : 'border-purple-100/75 bg-[#FFFFFF] shadow-[0_10px_28px_-14px_rgba(82,53,150,0.14)] hover:border-purple-200 dark:border-purple-900/40 dark:bg-[#161229] dark:hover:border-purple-700/60'
                }`}
              >
                {/* Step Title + Color-Coded Tool Badge + Complete Toggle */}
                <div className="flex flex-col items-start justify-between gap-2.5 sm:flex-row">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badgeStyle.badgeClass}`}
                      >
                        <ToolBadgeIcon iconKey={badgeStyle.iconKey} />
                        <span className="break-words">{step.tool}</span>
                      </span>
                    </div>

                    <h3
                      className={`text-[15px] font-bold leading-snug transition-colors sm:text-[15.5px] ${
                        isDone
                          ? 'text-slate-500 line-through decoration-emerald-500/60 dark:text-slate-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleStepComplete(step.stepNumber)}
                    aria-pressed={isDone}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 dark:border-emerald-600/50 dark:bg-emerald-500/15 dark:text-emerald-300'
                        : 'border-purple-100 bg-[#F6F4FF]/80 text-slate-600 hover:border-purple-300 hover:text-[#523596] dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-300 dark:hover:border-purple-600 dark:hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                        isDone
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-purple-300 bg-white dark:border-purple-700 dark:bg-[#161229]'
                      }`}
                    >
                      {isDone && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span>
                      {isDone ? ui.workflow.stepDone : ui.workflow.markDone}
                    </span>
                  </button>
                </div>

                {/* Step Description with Inline Backtick Code Pills */}
                <p className="mt-3 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <RichInlineText text={step.description} />
                </p>

                {/* Warm Tactile Soft-Amber Left-Accent Editorial Pro-Tip Callout */}
                <div className="mt-4 flex items-start gap-2.5 rounded-r-xl border-l-[3px] border-amber-400 bg-amber-50/70 px-3.5 py-3 text-xs leading-relaxed text-amber-950/85 sm:px-4 dark:bg-amber-500/10 dark:text-amber-100/90">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 break-words">
                    <span className="font-bold text-amber-900 dark:text-amber-300">
                      {ui.workflow.practicalTip}{' '}
                    </span>
                    <RichInlineText text={step.proTip} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Bottom Ready-to-Prompt Callout */}
      {onOpenPromptBuilder && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-200/80 bg-[#F6F4FF] px-4 py-3.5 sm:px-5 dark:border-purple-800/50 dark:bg-[#1E1933]">
          <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
            {ui.workflow.openPromptHint}
          </p>
          <button
            type="button"
            onClick={onOpenPromptBuilder}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
          >
            <TerminalSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.workflow.openPromptCta}</span>
          </button>
        </div>
      )}
    </div>
  );
}
