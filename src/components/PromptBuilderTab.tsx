import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  HelpCircle,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  TerminalSquare,
  X,
} from 'lucide-react';
import type {
  CategoryId,
  PromptDefinition,
  PromptVariableDefinition,
  ToastTone,
  WorkflowMode,
} from '../types/playbook';
import {
  compilePrompt,
  countFilledVariables,
  getPromptCopyFeedback,
  tokenizePrompt,
} from '../utils/promptParser';
import {
  inferSmartPromptCategory,
  isComplexSubCategory,
} from '../utils/smartPromptComposer';
import {
  resolveVariableDisplayLabel,
  resolveVariablePlaceholder,
} from '../data/variablePlaceholders';
import {
  getCheckboxValidationState,
  parseCheckboxSelections,
  toggleCheckboxSelection,
} from '../data/smartVariableControls';
import { findShortcutByPromptId } from '../data/cheatPointShortcuts';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  localizePromptTemplate,
  translatePromptMeta,
} from '../i18n/catalogTranslationsEn';
import { SmartPromptComposer } from './SmartPromptComposer';
import {
  PostCopyNextSteps,
  inferExternalAiDomain,
} from './PostCopyNextSteps';

interface SampleExampleBanner {
  sampleTitle: string;
  onClear: () => void;
}

interface PromptBuilderTabProps {
  subCategoryId?: CategoryId;
  workflowMode?: WorkflowMode;
  prompts: PromptDefinition[];
  activePrompt: PromptDefinition;
  onSelectPrompt: (promptId: string) => void;
  variableDefinitions: PromptVariableDefinition[];
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  activePathwayLabel?: string;
  sampleExampleBanner?: SampleExampleBanner | null;
  values: Record<string, string>;
  onChangeVariable: (name: string, value: string) => void;
  onFillExample: () => void;
  onResetVariables: () => void;
  onCopySuccess: (message: string, tone: ToastTone) => void;
  copiedRecently: boolean;
}

export function PromptBuilderTab({
  subCategoryId,
  workflowMode,
  prompts,
  activePrompt,
  onSelectPrompt,
  variableDefinitions,
  promptTemplate,
  defaultVariables,
  activePathwayLabel,
  sampleExampleBanner,
  values,
  onChangeVariable,
  onFillExample,
  onResetVariables,
  onCopySuccess,
  copiedRecently,
}: PromptBuilderTabProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const [promptFilter, setPromptFilter] = useState('');
  const [builderMode, setBuilderMode] = useState<'standard' | 'smart-anatomy'>(
    'standard'
  );
  const [hasCopiedOnce, setHasCopiedOnce] = useState(false);
  const [showNextStepsManual, setShowNextStepsManual] = useState(false);
  const standardTabRef = useRef<HTMLButtonElement>(null);
  const complexTabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setHasCopiedOnce(false);
    setShowNextStepsManual(false);
  }, [activePrompt.id]);

  const handleModeTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextMode =
        builderMode === 'standard' ? 'smart-anatomy' : 'standard';
      setBuilderMode(nextMode);
      if (nextMode === 'standard') {
        standardTabRef.current?.focus();
      } else {
        complexTabRef.current?.focus();
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      setBuilderMode('standard');
      standardTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      setBuilderMode('smart-anatomy');
      complexTabRef.current?.focus();
    }
  };

  const isComplexGuide = isComplexSubCategory(subCategoryId);
  const suggestedSmartCategory = inferSmartPromptCategory(subCategoryId);
  const externalAiDomain = inferExternalAiDomain(subCategoryId);

  const activePromptMeta = useMemo(
    () => translatePromptMeta(activePrompt, lang),
    [activePrompt, lang]
  );

  const activeShortcut = useMemo(
    () => findShortcutByPromptId(activePrompt.id),
    [activePrompt.id]
  );

  // Localize display prompt template while keeping all canonical `[Variable]` tokens intact
  const displayTemplate = useMemo(
    () =>
      localizePromptTemplate(
        { ...activePrompt, template: promptTemplate },
        lang
      ),
    [activePrompt, promptTemplate, lang]
  );

  const variableNames = useMemo(
    () => variableDefinitions.map((v) => v.name),
    [variableDefinitions]
  );

  const hasExplicitVariableDefs = Boolean(
    activePrompt.variables && activePrompt.variables.length > 0
  );
  const allowedVariablesForParser = hasExplicitVariableDefs
    ? variableNames
    : undefined;

  const segments = useMemo(
    () => tokenizePrompt(displayTemplate, values, allowedVariablesForParser),
    [displayTemplate, values, allowedVariablesForParser]
  );

  const compiledPrompt = useMemo(
    () => compilePrompt(displayTemplate, values, allowedVariablesForParser),
    [displayTemplate, values, allowedVariablesForParser]
  );

  const filledCount = countFilledVariables(variableNames, values);
  const hasUnfilledVariables =
    variableNames.length > 0 && filledCount < variableNames.length;
  const hasAnyValue = filledCount > 0;
  const hasExamples =
    defaultVariables && Object.keys(defaultVariables).length > 0;

  const filteredPrompts = useMemo(() => {
    const q = promptFilter.trim().toLowerCase();
    if (!q) return prompts;
    return prompts.filter((p) => {
      const sc = findShortcutByPromptId(p.id);
      const text = [
        p.title,
        p.intent,
        sc?.code ?? '',
        ...(p.keywords ?? []),
        ...(sc?.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [prompts, promptFilter]);

  const handleCopy = async () => {
    const feedback = getPromptCopyFeedback(variableNames, values, lang);
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(compiledPrompt);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const temp = document.createElement('textarea');
        temp.value = compiledPrompt;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        copied = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setHasCopiedOnce(true);
      onCopySuccess(feedback.message, feedback.tone);
    } else {
      onCopySuccess(ui.promptBuilder.clipboardError, 'amber');
    }
  };

  return (
    <div className="space-y-6">
      {/* CR-06: Accessible Royal Purple Segmented Mode Switcher (Prompt Builder | Kompleks Smart Prompt) */}
      <div
        data-testid="prompt-builder-mode-bar"
        className="space-y-2.5 rounded-2xl border border-purple-200/80 bg-[#F8F6FF] p-3 sm:p-3.5 dark:border-purple-900/45 dark:bg-[#161229]"
      >
        <div
          role="tablist"
          aria-label={
            lang === 'en' ? 'Prompt Builder Mode' : 'Mode Prompt Builder'
          }
          className="grid grid-cols-2 gap-1.5 rounded-xl border border-purple-200/80 bg-white/95 p-1 shadow-2xs dark:border-purple-800/60 dark:bg-[#1E1933]"
        >
          <button
            ref={standardTabRef}
            type="button"
            role="tab"
            id="pb-mode-tab-standard"
            data-testid="mode-standard-builder-btn"
            aria-selected={builderMode === 'standard'}
            aria-controls="pb-mode-panel-standard"
            tabIndex={builderMode === 'standard' ? 0 : -1}
            onClick={() => setBuilderMode('standard')}
            onKeyDown={handleModeTabKeyDown}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
              builderMode === 'standard'
                ? 'bg-[#7C3AED] text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                : 'text-slate-600 hover:bg-[#F6F4FF] hover:text-[#523596] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
            }`}
          >
            <TerminalSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{ui.smartPrompt.modeStandardBuilder}</span>
          </button>
          <button
            ref={complexTabRef}
            type="button"
            role="tab"
            id="pb-mode-tab-complex"
            data-testid="mode-smart-anatomy-btn"
            aria-selected={builderMode === 'smart-anatomy'}
            aria-controls="pb-mode-panel-complex"
            tabIndex={builderMode === 'smart-anatomy' ? 0 : -1}
            onClick={() => setBuilderMode('smart-anatomy')}
            onKeyDown={handleModeTabKeyDown}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
              builderMode === 'smart-anatomy'
                ? 'bg-[#7C3AED] text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                : 'text-slate-600 hover:bg-[#F6F4FF] hover:text-[#523596] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{ui.smartPrompt.modeSmartAnatomy}</span>
          </button>
        </div>

        {/* CR-06: Show optional/complex notice ONLY when Kompleks Smart Prompt tab is active */}
        {builderMode === 'smart-anatomy' && (
          <p
            data-testid="complex-smart-prompt-note"
            className="rounded-xl border border-purple-200/70 bg-white/80 px-3 py-2 text-xs font-semibold text-[#523596] dark:border-purple-800/50 dark:bg-[#1E1933]/80 dark:text-purple-200"
          >
            {isComplexGuide
              ? `${ui.smartPrompt.recommendedForComplex}. ${ui.smartPrompt.optionalForLight}`
              : ui.smartPrompt.optionalForLight}
          </p>
        )}
      </div>

      {builderMode === 'smart-anatomy' ? (
        <div
          id="pb-mode-panel-complex"
          role="tabpanel"
          aria-labelledby="pb-mode-tab-complex"
        >
          <SmartPromptComposer
            initialCategory={suggestedSmartCategory}
            lang={lang}
            compact
            onShowToast={(msg, tone) => onCopySuccess(msg, tone ?? 'default')}
          />
        </div>
      ) : (
        <div
          id="pb-mode-panel-standard"
          role="tabpanel"
          aria-labelledby="pb-mode-tab-standard"
          className="space-y-6"
        >
      {/* Prompt Catalog Selector (Kickoff Utama + 0..n Supplementary Prompts) */}
      <div
        data-testid="prompt-catalog-card"
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] sm:p-6 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  activePrompt.kind === 'kickoff'
                    ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'bg-purple-100 text-[#523596] dark:bg-purple-500/20 dark:text-purple-200'
                }`}
              >
                {activePrompt.kind === 'kickoff'
                  ? ui.promptBuilder.kickoffBadge
                  : ui.promptBuilder.supplementaryBadge}
              </span>
              {activeShortcut && (
                <span className="rounded-full bg-[#523596] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-[#7C3AED]">
                  {ui.promptBuilder.shortcutTag(activeShortcut.code)}
                </span>
              )}
              {activePathwayLabel && (
                <span className="rounded-full bg-[#F6F4FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#7C3AED] dark:bg-[#1E1933] dark:text-purple-300">
                  {activePathwayLabel}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                <Layers className="h-3 w-3" aria-hidden="true" />
                {ui.promptBuilder.promptsAvailable(prompts.length)}
              </span>
            </div>

            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              {activePromptMeta.title}
            </h2>
            <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
              {activePromptMeta.intent}
            </p>
          </div>
        </div>

        {/* Selectable Catalog when a guide has multiple prompts */}
        {prompts.length > 1 && (
          <div className="mt-4 border-t border-purple-100/80 pt-4 dark:border-purple-900/40">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {ui.promptBuilder.catalogHeading}
              </p>
              {prompts.length >= 6 && (
                <div className="relative w-full sm:w-56">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={promptFilter}
                    onChange={(e) => setPromptFilter(e.target.value)}
                    placeholder={ui.promptBuilder.filterPlaceholder}
                    aria-label={ui.promptBuilder.filterPlaceholder}
                    className="w-full rounded-lg border border-purple-100 bg-[#F6F4FF]/70 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-100"
                  />
                </div>
              )}
            </div>

            <div
              role="group"
              aria-label={ui.promptBuilder.catalogHeading}
              className={`grid grid-cols-1 gap-2 sm:grid-cols-2 ${
                prompts.length >= 6 ? 'max-h-60 overflow-y-auto pr-1' : ''
              }`}
            >
              {filteredPrompts.map((promptItem) => {
                const isSelected = promptItem.id === activePrompt.id;
                const sc = findShortcutByPromptId(promptItem.id);
                const locItem = translatePromptMeta(promptItem, lang);
                return (
                  <button
                    key={promptItem.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectPrompt(promptItem.id)}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#7C3AED] bg-[#F6F4FF] shadow-sm dark:border-purple-400 dark:bg-[#231B3E]'
                        : 'border-purple-100/80 bg-white hover:border-purple-300 hover:bg-[#FAF8FF] dark:border-purple-900/40 dark:bg-[#1E1933]/70 dark:hover:border-purple-600'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                            promptItem.kind === 'kickoff'
                              ? 'bg-[#7C3AED]/15 text-[#7C3AED] dark:bg-purple-500/25 dark:text-purple-200'
                              : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                          }`}
                        >
                          {promptItem.kind === 'kickoff'
                            ? ui.subCategory.kickoffBadge
                            : ui.subCategory.supplementaryBadge}
                        </span>
                        {sc && (
                          <span className="rounded bg-[#523596] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-[#7C3AED]">
                            {sc.code}
                          </span>
                        )}
                      </div>
                      {isSelected && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="mt-1.5 text-xs font-bold leading-snug text-slate-900 dark:text-white">
                      {locItem.title}
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {locItem.intent}
                    </span>
                  </button>
                );
              })}

              {filteredPrompts.length === 0 && (
                <p className="col-span-full py-3 text-center text-xs text-slate-500 dark:text-slate-400">
                  {ui.promptBuilder.noFilterMatch(promptFilter)}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Optional Banner ONLY when user explicitly clicked "Gunakan Prompt Contoh" from a sample */}
      {sampleExampleBanner && (
        <div
          data-testid="sample-example-banner"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-200 bg-[#F6F4FF] px-4 py-3 text-xs text-[#523596] dark:border-purple-700/50 dark:bg-[#1E1933] dark:text-purple-200"
        >
          <p className="leading-relaxed">
            <span className="font-bold">
              {ui.promptBuilder.sampleModeActive}
            </span>{' '}
            {ui.promptBuilder.sampleModeLoading}{' '}
            <span className="font-bold">{sampleExampleBanner.sampleTitle}</span>.
          </p>
          <button
            type="button"
            onClick={sampleExampleBanner.onClear}
            className="inline-flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#523596] transition-colors hover:bg-purple-50 dark:border-purple-700/50 dark:bg-[#161229] dark:text-purple-200"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            {ui.promptBuilder.backToNeutralKickoff}
          </button>
        </div>
      )}

      {/* Variable Inputs Card */}
      <div className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] sm:p-6 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {ui.promptBuilder.customizeHeading}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {ui.promptBuilder.customizeHint}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasExamples && (
              <button
                type="button"
                onClick={onFillExample}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-[#F6F4FF] px-3 py-2 text-xs font-semibold text-[#523596] transition-colors hover:bg-purple-100/80 dark:border-purple-700/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:bg-[#261E45]"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {ui.promptBuilder.fillExample}
              </button>
            )}
            <button
              type="button"
              onClick={onResetVariables}
              disabled={!hasAnyValue && !sampleExampleBanner}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-300 dark:hover:bg-[#261E45]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.promptBuilder.resetVariables}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(() => {
            const isFullWidthControl = (v?: PromptVariableDefinition) =>
              Boolean(
                v &&
                  (v.multiline ||
                    v.controlType === 'textarea' ||
                    v.controlType === 'radio' ||
                    v.controlType === 'checkbox')
              );

            let colParity = 0;
            return variableDefinitions.map((varDef, idx) => {
              const nextVar = variableDefinitions[idx + 1];
              let spanTwo = isFullWidthControl(varDef);
              if (!spanTwo) {
                if (colParity === 0 && (!nextVar || isFullWidthControl(nextVar))) {
                  spanTwo = true;
                } else {
                  colParity = (colParity + 1) % 2;
                }
              } else {
                colParity = 0;
              }

              const slugName = varDef.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
              const inputId = `prompt-var-${activePrompt.id}-${slugName}`;
              const currentValue = values[varDef.name] ?? '';
              const isFilled = currentValue.trim().length > 0;
              const displayLabel = resolveVariableDisplayLabel(
                varDef.name,
                lang,
                varDef.label
              );
              const placeholderText = resolveVariablePlaceholder(
                varDef.name,
                lang,
                varDef.placeholder
              );
              const controlType =
                varDef.controlType ?? (varDef.multiline ? 'textarea' : 'text');
              const options = varDef.options ?? [];
              const resolvedHelperText =
                typeof varDef.helperText === 'string'
                  ? varDef.helperText
                  : varDef.helperText?.[lang];

              // CR-03: Native accessible radio group (zero auto-selection)
              if (controlType === 'radio' && options.length > 0) {
                return (
                  <fieldset
                    key={varDef.name}
                    data-testid={`var-control-radio-${slugName}`}
                    className={`space-y-2 rounded-xl border border-purple-100/90 bg-[#FAF9FF]/70 p-3.5 dark:border-purple-900/45 dark:bg-[#1B1630]/60 ${spanTwo ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <legend className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {displayLabel}
                      </legend>
                      <div className="flex items-center gap-2">
                        {isFilled && (
                          <button
                            type="button"
                            onClick={() => onChangeVariable(varDef.name, '')}
                            className="text-[11px] font-semibold text-slate-500 underline hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-300"
                          >
                            {lang === 'en' ? 'Clear' : 'Hapus'}
                          </button>
                        )}
                        {isFilled && (
                          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            {ui.promptBuilder.filledBadge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {options.map((opt) => {
                        const checked = currentValue === opt.value;
                        const optId = `${inputId}-${opt.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')}`;
                        return (
                          <label
                            key={opt.value}
                            htmlFor={optId}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                              checked
                                ? 'border-[#7C3AED] bg-[#F3EEFF] text-[#523596] shadow-2xs dark:border-purple-400 dark:bg-[#2A2050] dark:text-purple-100'
                                : 'border-purple-100 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-200 dark:hover:border-purple-600'
                            }`}
                          >
                            <input
                              id={optId}
                              type="radio"
                              name={inputId}
                              value={opt.value}
                              checked={checked}
                              onChange={() =>
                                onChangeVariable(varDef.name, opt.value)
                              }
                              className="h-3.5 w-3.5 accent-[#7C3AED]"
                            />
                            <span>{opt.label[lang]}</span>
                          </label>
                        );
                      })}
                    </div>

                    {resolvedHelperText && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {resolvedHelperText}
                      </p>
                    )}
                  </fieldset>
                );
              }

              // CR-03: Native accessible checkbox multi-select group (deterministic order + min/max guard)
              if (controlType === 'checkbox' && options.length > 0) {
                const selectedValues = parseCheckboxSelections(
                  currentValue,
                  options
                );
                const validation = getCheckboxValidationState(
                  currentValue,
                  varDef,
                  lang
                );
                return (
                  <fieldset
                    key={varDef.name}
                    data-testid={`var-control-checkbox-${slugName}`}
                    className={`space-y-2 rounded-xl border border-purple-100/90 bg-[#FAF9FF]/70 p-3.5 dark:border-purple-900/45 dark:bg-[#1B1630]/60 ${spanTwo ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <legend className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {displayLabel}
                      </legend>
                      <div className="flex items-center gap-2">
                        {typeof varDef.maxSelections === 'number' && (
                          <span className="rounded-md bg-purple-100/90 px-2 py-0.5 text-[10px] font-bold text-[#523596] tabular-nums dark:bg-purple-500/20 dark:text-purple-200">
                            {validation.selectedCount}/{varDef.maxSelections}{' '}
                            {lang === 'en' ? 'selected' : 'dipilih'}
                          </span>
                        )}
                        {isFilled && (
                          <button
                            type="button"
                            onClick={() => onChangeVariable(varDef.name, '')}
                            className="text-[11px] font-semibold text-slate-500 underline hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-300"
                          >
                            {lang === 'en' ? 'Clear' : 'Hapus'}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {options.map((opt) => {
                        const checked = selectedValues.includes(opt.value);
                        const disabled = !checked && validation.atMax;
                        const optId = `${inputId}-${opt.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')}`;
                        return (
                          <label
                            key={opt.value}
                            htmlFor={optId}
                            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                              disabled
                                ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400 opacity-60 dark:border-purple-950 dark:bg-[#141024] dark:text-slate-500'
                                : checked
                                  ? 'cursor-pointer border-[#7C3AED] bg-[#F3EEFF] text-[#523596] shadow-2xs dark:border-purple-400 dark:bg-[#2A2050] dark:text-purple-100'
                                  : 'cursor-pointer border-purple-100 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-200 dark:hover:border-purple-600'
                            }`}
                          >
                            <input
                              id={optId}
                              type="checkbox"
                              value={opt.value}
                              checked={checked}
                              disabled={disabled}
                              onChange={() => {
                                const { nextValue } = toggleCheckboxSelection(
                                  currentValue,
                                  opt.value,
                                  options,
                                  varDef.maxSelections
                                );
                                onChangeVariable(varDef.name, nextValue);
                              }}
                              className="h-3.5 w-3.5 rounded accent-[#7C3AED]"
                            />
                            <span>{opt.label[lang]}</span>
                          </label>
                        );
                      })}
                    </div>

                    {validation.message ? (
                      <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                        {validation.message}
                      </p>
                    ) : (
                      resolvedHelperText && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {resolvedHelperText}
                        </p>
                      )
                    )}
                  </fieldset>
                );
              }

              // CR-03: Native select dropdown (starts empty with zero auto-selection)
              if (controlType === 'select' && options.length > 0) {
                const hasCustomValue =
                  currentValue.trim().length > 0 &&
                  !options.some((opt) => opt.value === currentValue);
                return (
                  <div
                    key={varDef.name}
                    data-testid={`var-control-select-${slugName}`}
                    className={`space-y-1.5 ${spanTwo ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={inputId}
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        {displayLabel}
                      </label>
                      {isFilled && (
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          {ui.promptBuilder.filledBadge}
                        </span>
                      )}
                    </div>

                    <select
                      id={inputId}
                      value={currentValue}
                      onChange={(e) =>
                        onChangeVariable(varDef.name, e.target.value)
                      }
                      className="w-full rounded-xl border border-purple-100 bg-[#FAF9FF] px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-100 dark:focus:border-purple-400 dark:focus:bg-[#161229]"
                    >
                      <option value="">
                        {lang === 'en'
                          ? '— Select an option (optional) —'
                          : '— Pilih salah satu (opsional) —'}
                      </option>
                      {hasCustomValue && (
                        <option value={currentValue}>{currentValue}</option>
                      )}
                      {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label[lang]}
                        </option>
                      ))}
                    </select>

                    {resolvedHelperText && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {resolvedHelperText}
                      </p>
                    )}
                  </div>
                );
              }

              // Default free-text or multiline textarea
              return (
                <div
                  key={varDef.name}
                  className={`space-y-1.5 ${spanTwo ? 'sm:col-span-2' : ''}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      {displayLabel}
                    </label>
                    {isFilled && (
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {ui.promptBuilder.filledBadge}
                      </span>
                    )}
                  </div>

                  {controlType === 'textarea' || varDef.multiline ? (
                    <textarea
                      id={inputId}
                      rows={2}
                      value={currentValue}
                      onChange={(e) =>
                        onChangeVariable(varDef.name, e.target.value)
                      }
                      placeholder={placeholderText}
                      className="w-full resize-y rounded-xl border border-purple-100 bg-[#FAF9FF] px-3.5 py-2.5 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-purple-400 dark:focus:bg-[#161229]"
                    />
                  ) : (
                    <input
                      id={inputId}
                      type="text"
                      value={currentValue}
                      onChange={(e) =>
                        onChangeVariable(varDef.name, e.target.value)
                      }
                      placeholder={placeholderText}
                      className="w-full rounded-xl border border-purple-100 bg-[#FAF9FF] px-3.5 py-2.5 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-purple-400 dark:focus:bg-[#161229]"
                    />
                  )}

                  {resolvedHelperText && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {resolvedHelperText}
                    </p>
                  )}
                </div>
              );
            });
          })()}
        </div>
      </div>

      {/* Live Master Prompt Preview */}
      <div className="overflow-hidden rounded-2xl border border-purple-200/80 bg-[#FFFFFF] shadow-[0_12px_32px_-10px_rgba(82,53,150,0.16)] dark:border-purple-900/50 dark:bg-[#161229] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.5)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100 bg-[#F6F4FF]/90 px-4 py-3.5 sm:px-6 dark:border-purple-900/40 dark:bg-[#1E1933]">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C3AED]/15 text-[#7C3AED] dark:bg-purple-500/20 dark:text-purple-300">
              <TerminalSquare className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {ui.promptBuilder.previewHeading}
              </h3>
              <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {ui.promptBuilder.varsFilledSummary(
                  filledCount,
                  variableNames.length
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="copy-prompt-btn"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)] transition-all hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
          >
            {copiedRecently ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{ui.promptBuilder.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{ui.promptBuilder.copyPrompt}</span>
              </>
            )}
          </button>
        </div>

        {/* Gentle Amber Indicator when placeholders are still unfilled */}
        {hasUnfilledVariables && (
          <div className="flex items-start gap-2 border-b border-amber-200/70 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-800 sm:px-6 dark:border-amber-500/25 dark:bg-amber-950/35 dark:text-amber-200">
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              {ui.promptBuilder.unfilledWarning(
                variableNames.length - filledCount
              )}
            </p>
          </div>
        )}

        <div className="p-4 sm:p-6">
          <pre
            data-testid="prompt-preview-output"
            className="whitespace-pre-wrap break-words font-mono text-[13px] leading-7 text-slate-800 dark:text-slate-200"
          >
            {segments.map((segment, index) => {
              if (segment.type === 'text') {
                return <span key={index}>{segment.content}</span>;
              }
              return (
                <mark
                  key={index}
                  className={
                    segment.filled
                      ? 'rounded-md bg-emerald-100/90 px-1.5 py-0.5 font-semibold text-emerald-900 ring-1 ring-emerald-300/70 dark:bg-emerald-500/20 dark:text-emerald-200 dark:ring-emerald-500/40'
                      : 'rounded-md bg-purple-100 px-1.5 py-0.5 font-semibold text-[#523596] ring-1 ring-purple-200/80 dark:bg-purple-500/25 dark:text-purple-200 dark:ring-purple-500/40'
                  }
                >
                  {segment.content}
                </mark>
              );
            })}
          </pre>

          {!hasCopiedOnce && !showNextStepsManual && (
            <div className="mt-4 border-t border-purple-100/80 pt-3.5 dark:border-purple-900/40">
              <button
                type="button"
                onClick={() => setShowNextStepsManual(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:underline cursor-pointer dark:text-purple-300"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Where do I paste this prompt after copying?'
                    : 'Ke mana prompt ini ditempel setelah disalin?'}
                </span>
              </button>
            </div>
          )}

          <div className="mt-4">
            <PostCopyNextSteps
              lang={lang}
              visible={hasCopiedOnce || showNextStepsManual}
              domain={externalAiDomain}
              workflowMode={workflowMode}
              needsPhotoUpload={Boolean(
                activeShortcut && activeShortcut.code !== '/HANDWRITER'
              )}
            />
          </div>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
