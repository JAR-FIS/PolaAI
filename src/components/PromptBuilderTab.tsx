import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Edit3,
  FileImage,
  Info,
  Layers,
  Palette,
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
  PustakaSectionId,
  ToastTone,
  WorkflowMode,
} from '../types/playbook';
import {
  countFilledVariables,
  getPromptCopyFeedback,
  isVariableVisible,
} from '../utils/promptParser';
import { composeMasterPromptFinal } from '../utils/collaborationProtocol';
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
import { getReferenceGuidanceForCategory } from '../data/referenceGuidance';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  localizePromptTemplate,
  translatePromptMeta,
} from '../i18n/catalogTranslationsEn';
import {
  PostCopyNextSteps,
  inferExternalAiDomain,
} from './PostCopyNextSteps';
import { getGuideById } from '../data/playbooks';
import {
  getPromptSelectionTier,
  groupPromptsByVerifiedUsage,
} from '../v2/phase2Helpers';
import { resolvePromptOutputContract } from '../v2/promptOutputContract';
import {
  partitionVariablesByOptionality,
  resolveCopyFreshnessState,
  resolvePromptRoleBadge,
  type GuideExperiencePattern,
  type PromptRoleBadgeMeta,
} from '../v2/adaptiveGuideExperience';
import {
  composeDesignPreferencesBlock,
  resolveDesignPreferencesForPrompt,
} from '../data/creativeDesignPreferences';
import { getMissingRequiredVariableNames } from '../v2/unifiedWorkspaceHelpers';

interface SampleExampleBanner {
  sampleTitle: string;
  onClear: () => void;
}

interface PromptBuilderTabProps {
  subCategoryId?: CategoryId;
  guideId?: string;
  pathwayId?: string;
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
  onOpenPustaka?: (section?: PustakaSectionId, tutorialId?: string) => void;
  onGoToReview?: () => void;
  copiedRecently: boolean;
  hideIntroHeading?: boolean;
  experiencePattern?: GuideExperiencePattern;
  layoutVariant?: 'default' | 'unified-split';
}

export function PromptBuilderTab({
  subCategoryId,
  guideId,
  pathwayId,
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
  onOpenPustaka,
  onGoToReview,
  copiedRecently,
  hideIntroHeading = false,
  experiencePattern = 'legacy-default',
  layoutVariant = 'default',
}: PromptBuilderTabProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const [promptFilter, setPromptFilter] = useState('');
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [lastCopiedPrompt, setLastCopiedPrompt] = useState<string | null>(null);
  const [showExampleConfirm, setShowExampleConfirm] = useState(false);
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const [optionalFieldsOpen, setOptionalFieldsOpen] = useState(false);
  const [designPrefsOpen, setDesignPrefsOpen] = useState(false);
  const [attemptedCopyWithMissing, setAttemptedCopyWithMissing] = useState(false);
  const [customSelectOpenByVar, setCustomSelectOpenByVar] = useState<
    Record<string, boolean>
  >({});
  const [customCheckboxOpenByVar, setCustomCheckboxOpenByVar] = useState<
    Record<string, boolean>
  >({});

  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const postCopySectionRef = useRef<HTMLDivElement | null>(null);
  const isUnifiedSplit = layoutVariant === 'unified-split';
  const isAdaptivePilot =
    isUnifiedSplit ||
    experiencePattern === 'quick-start' ||
    experiencePattern === 'guided-workflow';

  useEffect(() => {
    setShowExampleConfirm(false);
    setPreviewExpanded(false);
    setDesignPrefsOpen(false);
    setAttemptedCopyWithMissing(false);
    setCustomSelectOpenByVar({});
    setCustomCheckboxOpenByVar({});
  }, [activePrompt.id]);

  const resolvedGuide = useMemo(
    () => (subCategoryId && guideId ? getGuideById(subCategoryId, guideId) ?? null : null),
    [subCategoryId, guideId]
  );

  const resolvedPathway = useMemo(
    () =>
      pathwayId && resolvedGuide?.pathways
        ? resolvedGuide.pathways.find((p) => p.id === pathwayId) ?? null
        : null,
    [pathwayId, resolvedGuide]
  );

  const activeOutputContract = useMemo(() => {
    if (!subCategoryId || !resolvedGuide) return null;
    return resolvePromptOutputContract(
      resolvedGuide,
      subCategoryId,
      activePrompt,
      lang,
      resolvedPathway
    );
  }, [subCategoryId, resolvedGuide, activePrompt, lang, resolvedPathway]);

  const activeRoleBadge = useMemo(
    () =>
      resolvePromptRoleBadge(
        resolvedGuide,
        subCategoryId,
        activePrompt,
        lang,
        resolvedPathway
      ),
    [resolvedGuide, subCategoryId, activePrompt, lang, resolvedPathway]
  );

  // Collapse selector and clear copy snapshot only when switching to a different guide
  useEffect(() => {
    setSelectorOpen(false);
    setPromptFilter('');
    setLastCopiedPrompt(null);
    setOptionalFieldsOpen(false);
    setDesignPrefsOpen(false);
    setAttemptedCopyWithMissing(false);
  }, [guideId]);

  const externalAiDomain = inferExternalAiDomain(subCategoryId);
  const selectionTier = getPromptSelectionTier(prompts.length);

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

  const allVariableNames = useMemo(
    () => variableDefinitions.map((v) => v.name),
    [variableDefinitions]
  );

  const visibleVariableDefinitions = useMemo(
    () => variableDefinitions.filter((v) => isVariableVisible(v, values)),
    [variableDefinitions, values]
  );

  const visibleVariableNames = useMemo(
    () => visibleVariableDefinitions.map((v) => v.name),
    [visibleVariableDefinitions]
  );

  const referenceGuidance = useMemo(
    () => getReferenceGuidanceForCategory(subCategoryId),
    [subCategoryId]
  );

  const hasExplicitVariableDefs = Boolean(
    activePrompt.variables && activePrompt.variables.length > 0
  );
  const allowedVariablesForParser = hasExplicitVariableDefs
    ? allVariableNames
    : undefined;

  const designPreferenceDefs = useMemo(
    () => resolveDesignPreferencesForPrompt(activePrompt.id, allVariableNames),
    [activePrompt.id, allVariableNames]
  );

  const designPreferencesBlock = useMemo(
    () => composeDesignPreferencesBlock(designPreferenceDefs, values, lang),
    [designPreferenceDefs, values, lang]
  );

  const filledDesignPrefCount = useMemo(
    () =>
      countFilledVariables(
        designPreferenceDefs.map((v) => v.name),
        values
      ),
    [designPreferenceDefs, values]
  );

  useEffect(() => {
    if (filledDesignPrefCount > 0) {
      setDesignPrefsOpen(true);
    }
  }, [filledDesignPrefCount]);

  // WS-03 C: Ensure hidden conditional variables never leak stale values into compiled/preview prompts
  const effectiveValues = useMemo(() => {
    const visibleSet = new Set(visibleVariableNames);
    const filtered: Record<string, string> = {};
    for (const [k, v] of Object.entries(values)) {
      if (visibleSet.has(k)) {
        filtered[k] = v;
      }
    }
    return filtered;
  }, [values, visibleVariableNames]);

  const { segments, compiledPrompt } = useMemo(
    () =>
      composeMasterPromptFinal(displayTemplate, effectiveValues, {
        allowedVariables: allowedVariablesForParser,
        lang,
        designPreferencesBlock,
      }),
    [
      displayTemplate,
      effectiveValues,
      allowedVariablesForParser,
      lang,
      designPreferencesBlock,
    ]
  );

  const missingRequiredNames = useMemo(
    () => getMissingRequiredVariableNames(visibleVariableDefinitions, effectiveValues),
    [visibleVariableDefinitions, effectiveValues]
  );

  useEffect(() => {
    if (missingRequiredNames.length === 0 && attemptedCopyWithMissing) {
      setAttemptedCopyWithMissing(false);
    }
  }, [missingRequiredNames.length, attemptedCopyWithMissing]);

  const filledCount = countFilledVariables(visibleVariableNames, effectiveValues);
  const hasUnfilledVariables =
    visibleVariableNames.length > 0 && filledCount < visibleVariableNames.length;
  const hasAnyValue = filledCount > 0 || filledDesignPrefCount > 0;
  const canFillExamples = visibleVariableDefinitions.length > 0;

  const filteredPrompts = useMemo(() => {
    const q = promptFilter.trim().toLowerCase();
    if (!q) return prompts;
    return prompts.filter((p) => {
      const sc = findShortcutByPromptId(p.id);
      const loc = translatePromptMeta(p, lang);
      const text = [
        p.title,
        p.intent,
        loc.title,
        loc.intent,
        sc?.code ?? '',
        ...(p.keywords ?? []),
        ...(sc?.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [prompts, promptFilter, lang]);

  const groupedFilteredPrompts = useMemo(
    () => groupPromptsByVerifiedUsage(filteredPrompts),
    [filteredPrompts]
  );

  const { coreVariables, optionalVariables } = useMemo(
    () => partitionVariablesByOptionality(visibleVariableDefinitions),
    [visibleVariableDefinitions]
  );

  const filledOptionalCount = useMemo(
    () =>
      countFilledVariables(
        optionalVariables.map((v) => v.name),
        effectiveValues
      ),
    [optionalVariables, effectiveValues]
  );

  // Auto-open optional fields disclosure if user/example populated an optional field
  useEffect(() => {
    if (filledOptionalCount > 0) {
      setOptionalFieldsOpen(true);
    }
  }, [filledOptionalCount]);

  const copyStatus = resolveCopyFreshnessState(lastCopiedPrompt, compiledPrompt);
  const isCopyCurrent = copyStatus === 'copied';
  const isCopyStale = copyStatus === 'stale';

  const getRoleBadgeClasses = (tone: PromptRoleBadgeMeta['tone']) => {
    switch (tone) {
      case 'primary':
        return 'bg-[var(--v2-action)] text-white';
      case 'shortcut':
        return 'bg-[#523596] text-white';
      case 'revision':
        return 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200';
      case 'alternative':
        return 'bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200';
      default:
        return 'bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]';
    }
  };

  // Honest "When to use" line derived strictly from verified prompt metadata
  const whenToUseText = useMemo(() => {
    if (activePrompt.kind === 'kickoff') {
      return activePathwayLabel
        ? lang === 'en'
          ? `Use as the starting instruction for the "${activePathwayLabel}" pathway.`
          : `Gunakan sebagai instruksi awal untuk jalur "${activePathwayLabel}".`
        : activeRoleBadge.whenToUse;
    }
    if (activeShortcut) {
      return lang === 'en'
        ? `Use when you need the ${activeShortcut.code} visual/camera effect on your photo or visual asset.`
        : `Gunakan saat kamu membutuhkan efek visual/kamera ${activeShortcut.code} pada foto atau aset visualmu.`;
    }
    return activeRoleBadge.whenToUse;
  }, [activePrompt.kind, activePathwayLabel, activeShortcut, activeRoleBadge, lang]);

  const handleChoosePrompt = (promptId: string) => {
    onSelectPrompt(promptId);
    setSelectorOpen(false);
    setPromptFilter('');
  };

  const scrollAndFocusElement = (el: HTMLElement | null) => {
    if (!el || typeof window === 'undefined') return;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
    });
    if (typeof el.focus === 'function') {
      el.focus({ preventScroll: true });
    }
  };

  const handleBackToForm = () => {
    const formEl = formSectionRef.current;
    if (!formEl) return;
    const firstInput = formEl.querySelector<HTMLElement>(
      'input:not([type="hidden"]), textarea, select'
    );
    scrollAndFocusElement(formEl);
    if (firstInput && typeof firstInput.focus === 'function') {
      window.setTimeout(() => {
        firstInput.focus({ preventScroll: true });
      }, 120);
    }
  };

  const handleCopy = async () => {
    const requiredOnlyNames = visibleVariableDefinitions
      .filter((v) => !v.isDesignPreference && v.required !== false && !/\((opsional|optional|jika relevan|if applicable)\)|\bopsional\b|\boptional\b/i.test(v.name))
      .map((v) => v.name);
    const feedback = isUnifiedSplit
      ? getPromptCopyFeedback(requiredOnlyNames, effectiveValues, lang)
      : getPromptCopyFeedback(visibleVariableNames, effectiveValues, lang);

    if (isUnifiedSplit && missingRequiredNames.length > 0) {
      setAttemptedCopyWithMissing(true);
    } else {
      setAttemptedCopyWithMissing(false);
    }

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
      setLastCopiedPrompt(compiledPrompt);
      onCopySuccess(feedback.message, feedback.tone);
      window.setTimeout(() => {
        scrollAndFocusElement(postCopySectionRef.current);
      }, 80);
    } else {
      onCopySuccess(ui.promptBuilder.clipboardError, 'amber');
    }
  };

  return (
    <div
      data-testid="prompt-builder-root"
      data-layout-variant={layoutVariant}
      className={isUnifiedSplit ? 'space-y-5 pb-20 lg:pb-0' : 'space-y-6'}
    >
      {/* Clear Master Prompt Workspace Heading */}
      {!hideIntroHeading && (
        <div data-testid="prompt-workspace-intro" className="space-y-1">
          <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[21px]">
            {lang === 'en'
              ? 'Prepare Your AI Instruction'
              : 'Siapkan Instruksi untuk AI'}
          </h3>
          <p className="text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'A Master Prompt is a structured instruction template that helps AI understand your task clearly.'
              : 'Master Prompt adalah template instruksi untuk membantu AI memahami pekerjaanmu.'}
          </p>
        </div>
      )}

      {/* One Active Instruction at a Time Card + Adaptive Instruction Picker (omitted on single-prompt unified-split so form starts immediately) */}
      {(!isUnifiedSplit || selectionTier !== 'direct') && (
      <div
        data-testid="prompt-catalog-card"
        data-selection-tier={selectionTier}
        className={`rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] ${
          isUnifiedSplit ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
        }`}
      >
        {/* Active Instruction Summary */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
              <span
                data-testid="active-prompt-kind-badge"
                data-prompt-role={activeRoleBadge.role}
                className={`inline-flex items-center rounded-lg px-2.5 py-0.5 ${getRoleBadgeClasses(
                  activeRoleBadge.tone
                )}`}
              >
                {activeRoleBadge.label}
              </span>
              {activeShortcut && (
                <span className="rounded-lg bg-[#523596] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  {activeShortcut.code}
                </span>
              )}
              {activePathwayLabel && (
                <span className="text-[var(--v2-brand)]">
                  · {activePathwayLabel}
                </span>
              )}
            </div>

            <h2
              data-testid="active-prompt-title"
              className="text-[19px] font-bold leading-snug text-[var(--v2-text)]"
            >
              {activePromptMeta.title}
            </h2>

            <div className="space-y-1.5 pt-0.5 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              <p>
                <span className="font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Purpose: ' : 'Kegunaan: '}
                </span>
                {activePromptMeta.intent}
              </p>
              <p>
                <span className="font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'When to use: ' : 'Kapan digunakan: '}
                </span>
                {whenToUseText}
              </p>
            </div>
          </div>

          {/* Adaptive Toggle Button (ONLY rendered when guide has > 1 prompt) */}
          {selectionTier !== 'direct' && (
            <div className="shrink-0">
              <button
                type="button"
                data-testid="toggle-prompt-picker-btn"
                aria-expanded={selectorOpen}
                onClick={() => setSelectorOpen((prev) => !prev)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2 text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
              >
                <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {selectorOpen
                    ? lang === 'en'
                      ? 'Hide Instruction Choices'
                      : 'Tutup Pilihan Instruksi'
                    : selectionTier === 'compact-toggle'
                      ? lang === 'en'
                        ? `See Other Instructions (${prompts.length - 1})`
                        : `Lihat Instruksi Lain (${prompts.length - 1})`
                      : lang === 'en'
                        ? `Instruction Choices (${prompts.length})`
                        : `Pilihan Instruksi (${prompts.length})`}
                </span>
                {selectorOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Adaptive Selector Panel (collapsed by default so only 1 active instruction shows) */}
        {selectionTier !== 'direct' && selectorOpen && (
          <div
            data-testid="prompt-selector-panel"
            className="mt-5 border-t border-[var(--v2-border)] pt-5 space-y-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[13px] font-semibold text-[var(--v2-text)]">
                  {ui.promptBuilder.catalogHeading} ({prompts.length})
                </p>
                <p className="text-[12px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Pick the one instruction that matches your goal — you do not need to run all instructions in order. Inputs filled in other instructions stay saved.'
                    : 'Pilih satu instruksi yang sesuai kebutuhanmu — kamu tidak harus menjalankan semuanya secara berurutan. Isianmu di instruksi lain tetap tersimpan.'}
                </p>
              </div>

              {(selectionTier === 'searchable-picker' ||
                selectionTier === 'grouped-searchable-picker') && (
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-text-secondary)]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    data-testid="prompt-picker-search"
                    value={promptFilter}
                    onChange={(e) => setPromptFilter(e.target.value)}
                    placeholder={ui.promptBuilder.filterPlaceholder}
                    aria-label={ui.promptBuilder.filterPlaceholder}
                    className="h-10 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] pl-9 pr-8 text-[13px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
                  />
                  {promptFilter && (
                    <button
                      type="button"
                      onClick={() => setPromptFilter('')}
                      aria-label={lang === 'en' ? 'Clear search' : 'Hapus pencarian'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {filteredPrompts.length === 0 ? (
              <p className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] py-5 text-center text-[13px] text-[var(--v2-text-secondary)]">
                {ui.promptBuilder.noFilterMatch(promptFilter)}
              </p>
            ) : selectionTier === 'grouped-searchable-picker' ? (
              /* >10 prompts: Verified usage groups (never fabricated relationships) */
              <div
                data-testid="prompt-grouped-list"
                className="max-h-[380px] space-y-5 overflow-y-auto pr-1"
              >
                {groupedFilteredPrompts.groups.map((group) => (
                  <div
                    key={group.id}
                    data-testid={`prompt-group-${group.id}`}
                    className="space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[13px] font-bold text-[var(--v2-text)]">
                        {lang === 'en' ? group.labelEn : group.labelId}{' '}
                        <span className="font-normal text-[var(--v2-text-secondary)] tabular-nums">
                          ({group.prompts.length})
                        </span>
                      </h3>
                      <span className="text-[12px] text-[var(--v2-text-secondary)]">
                        {lang === 'en' ? group.descriptionEn : group.descriptionId}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {group.prompts.map((promptItem) => {
                        const isSelected = promptItem.id === activePrompt.id;
                        const sc = findShortcutByPromptId(promptItem.id);
                        const locItem = translatePromptMeta(promptItem, lang);
                        const itemRoleBadge = resolvePromptRoleBadge(
                          resolvedGuide,
                          subCategoryId,
                          promptItem,
                          lang,
                          resolvedPathway
                        );
                        return (
                          <button
                            key={promptItem.id}
                            type="button"
                            data-testid={`prompt-option-${promptItem.id}`}
                            data-prompt-role={itemRoleBadge.role}
                            aria-pressed={isSelected}
                            onClick={() => handleChoosePrompt(promptItem.id)}
                            className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)]'
                                : 'border-[var(--v2-border)] bg-[var(--v2-bg)] hover:border-[var(--v2-action)]/45 hover:bg-[var(--v2-surface)]'
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {sc && (
                                  <span className="rounded bg-[#523596] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    {sc.code}
                                  </span>
                                )}
                                <span
                                  className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold ${getRoleBadgeClasses(
                                    itemRoleBadge.tone
                                  )}`}
                                >
                                  {itemRoleBadge.label}
                                </span>
                              </div>
                              {isSelected && (
                                <Check
                                  className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[var(--v2-text)]">
                              {locItem.title}
                            </span>
                            <span className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
                              {locItem.intent}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {groupedFilteredPrompts.hasUnmappedLargeAdditionalGroup && (
                  <p className="flex items-start gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-[12px] text-[var(--v2-text-secondary)]">
                    <Info
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                      aria-hidden="true"
                    />
                    <span>
                      {lang === 'en'
                        ? 'Additional instructions above cover independent scenarios within this guide. Use the search box above to quickly find the exact task you need.'
                        : 'Instruksi tambahan di atas mencakup berbagai skenario mandiri dalam panduan ini. Gunakan kotak pencarian di atas untuk menemukan instruksi yang paling sesuai.'}
                    </span>
                  </p>
                )}
              </div>
            ) : (
              /* 2–5 (compact-toggle) or 6–10 (searchable-picker) */
              <div
                role="group"
                aria-label={ui.promptBuilder.catalogHeading}
                className={`grid grid-cols-1 gap-2 sm:grid-cols-2 ${
                  selectionTier === 'searchable-picker'
                    ? 'max-h-[300px] overflow-y-auto pr-1'
                    : ''
                }`}
              >
                {filteredPrompts.map((promptItem) => {
                  const isSelected = promptItem.id === activePrompt.id;
                  const sc = findShortcutByPromptId(promptItem.id);
                  const locItem = translatePromptMeta(promptItem, lang);
                  const itemRoleBadge = resolvePromptRoleBadge(
                    resolvedGuide,
                    subCategoryId,
                    promptItem,
                    lang,
                    resolvedPathway
                  );
                  return (
                    <button
                      key={promptItem.id}
                      type="button"
                      data-testid={`prompt-option-${promptItem.id}`}
                      data-prompt-role={itemRoleBadge.role}
                      aria-pressed={isSelected}
                      onClick={() => handleChoosePrompt(promptItem.id)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)]'
                          : 'border-[var(--v2-border)] bg-[var(--v2-bg)] hover:border-[var(--v2-action)]/45 hover:bg-[var(--v2-surface)]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold ${getRoleBadgeClasses(
                              itemRoleBadge.tone
                            )}`}
                          >
                            {itemRoleBadge.label}
                          </span>
                          {sc && (
                            <span className="rounded bg-[#523596] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                              {sc.code}
                            </span>
                          )}
                        </div>
                        {isSelected && (
                          <Check
                            className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[var(--v2-text)]">
                        {locItem.title}
                      </span>
                      <span className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]">
                        {locItem.intent}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
      )}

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

      {/* Compact Verified Output Contract Summary (rendered above form in default mode; tucked in right column in unified-split) */}
      {!isUnifiedSplit && activeOutputContract && (
        <section
          data-testid="prompt-output-contract-card"
          aria-label={
            lang === 'en'
              ? 'Expected output and target AI'
              : 'Ringkasan hasil instruksi'
          }
          className={`rounded-2xl border px-4 py-3 text-[13px] leading-relaxed sm:px-5 ${
            activeOutputContract.verificationStatus === 'NEEDS REVIEW'
              ? 'border-amber-300/80 bg-amber-50/75 dark:border-amber-700/45 dark:bg-amber-950/25'
              : 'border-[var(--v2-border)] bg-[var(--v2-bg)]'
          }`}
        >
          <p className="text-[var(--v2-text)]">
            <span className="font-semibold">
              {lang === 'en' ? 'Output: ' : 'Hasil: '}
            </span>
            <span className="text-[var(--v2-text-secondary)]">
              {activeOutputContract.expectedOutput}
            </span>
          </p>
          <p className="mt-1 text-[12.5px] text-[var(--v2-text-secondary)]">
            <span className="font-semibold text-[var(--v2-text)]">
              {lang === 'en' ? 'Use in: ' : 'Aplikasi AI: '}
            </span>
            <span>{activeOutputContract.targetAiApp}</span>
          </p>
          {activeOutputContract.followUpStageNote && (
            <p className="mt-1 text-[12.5px] text-[var(--v2-text-secondary)]">
              <span className="font-semibold text-[var(--v2-text)]">
                {lang === 'en' ? 'Next step: ' : 'Tahap lanjutan: '}
              </span>
              <span>
                {(() => {
                  const cleaned = activeOutputContract.followUpStageNote
                    .replace(/^(Ya|Yes)\s*[—–-]\s*/i, '')
                    .trim();
                  return cleaned
                    ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
                    : activeOutputContract.followUpStageNote;
                })()}
              </span>
            </p>
          )}
        </section>
      )}

      {/* Main Form + Preview Container (Desktop 2-col split on unified-split; stacked on default & mobile) */}
      <div
        className={
          isUnifiedSplit
            ? 'grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.24fr)_minmax(0,0.76fr)] lg:items-start'
            : 'space-y-6'
        }
      >
      <div className="min-w-0 space-y-5">
      {/* Variable Inputs Section */}
      <div
        ref={formSectionRef}
        tabIndex={-1}
        data-testid="prompt-form-section"
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 focus:outline-none sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[15px] font-bold text-[var(--v2-text)]">
              {lang === 'en' ? 'Fill in your needs' : 'Isi kebutuhanmu'}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--v2-text-secondary)]">
              {ui.promptBuilder.customizeHint}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canFillExamples && (
              <button
                type="button"
                data-testid="fill-example-btn"
                onClick={() => {
                  if (hasAnyValue) {
                    setShowExampleConfirm(true);
                  } else {
                    setShowExampleConfirm(false);
                    onFillExample();
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-[#F6F4FF] px-3 py-2 text-xs font-semibold text-[#523596] transition-colors hover:bg-purple-100/80 cursor-pointer dark:border-purple-700/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:bg-[#261E45]"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {ui.promptBuilder.fillExample}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setShowExampleConfirm(false);
                onResetVariables();
              }}
              disabled={!hasAnyValue && !sampleExampleBanner}
              title={
                !hasAnyValue && !sampleExampleBanner
                  ? lang === 'en'
                    ? 'All fields are already empty'
                    : 'Semua kolom sudah kosong'
                  : undefined
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-300 dark:hover:bg-[#261E45]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.promptBuilder.resetVariables}
            </button>
          </div>
        </div>

        {/* Non-blocking inline confirmation before overwriting user-filled inputs */}
        {showExampleConfirm && (
          <div
            role="alertdialog"
            aria-live="polite"
            data-testid="fill-example-confirm-bar"
            className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300/90 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-100"
          >
            <div className="flex items-start gap-2 min-w-0 flex-1">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <p className="font-semibold leading-relaxed">
                {lang === 'en'
                  ? 'Using the example prompt will replace the fields you already filled. Continue?'
                  : 'Menggunakan contoh akan mengganti input yang sudah kamu isi. Lanjutkan?'}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                data-testid="fill-example-confirm-yes"
                onClick={() => {
                  setShowExampleConfirm(false);
                  onFillExample();
                }}
                className="rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#6D28D9] cursor-pointer dark:bg-[#8B5CF6]"
              >
                {lang === 'en' ? 'Continue' : 'Lanjutkan'}
              </button>
              <button
                type="button"
                data-testid="fill-example-confirm-cancel"
                onClick={() => setShowExampleConfirm(false)}
                className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100/70 cursor-pointer dark:border-amber-600/40 dark:bg-[#1E1933] dark:text-amber-200"
              >
                {lang === 'en' ? 'Cancel' : 'Batal'}
              </button>
            </div>
          </div>
        )}

        {(() => {
          const isFullWidthControl = (v?: PromptVariableDefinition) =>
            Boolean(
              v &&
                (v.multiline ||
                  v.controlType === 'textarea' ||
                  v.controlType === 'radio' ||
                  v.controlType === 'checkbox')
            );

          const renderVariableGrid = (
            defs: PromptVariableDefinition[],
            twoColBreakpoint: 'sm' | 'xl' = 'sm'
          ) => {
            const spanTwoClass =
              twoColBreakpoint === 'xl' ? 'xl:col-span-2' : 'sm:col-span-2';
            let colParity = 0;
            return defs.map((varDef, idx) => {
              const nextVar = defs[idx + 1];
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
              const displayLabel =
                lang === 'en' && varDef.labelEn
                  ? varDef.labelEn
                  : resolveVariableDisplayLabel(varDef.name, lang, varDef.label);
              const placeholderText = resolveVariablePlaceholder(
                varDef.name,
                lang,
                lang === 'en' ? varDef.placeholderEn : varDef.placeholder,
                {
                  categoryId: subCategoryId,
                  guideId,
                  promptId: activePrompt.id,
                  pathwayId,
                }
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
                    data-field-state={isFilled ? 'filled' : 'empty'}
                    className={`min-w-0 space-y-2 rounded-xl border p-3.5 transition-colors ${
                      isFilled
                        ? 'border-[var(--v2-brand)]/35 bg-[var(--v2-soft-accent)]/40'
                        : 'border-[var(--v2-border)] bg-[var(--v2-bg)]/60'
                    } ${spanTwo ? spanTwoClass : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <legend className="text-xs font-bold text-[var(--v2-text)]">
                        {displayLabel}
                      </legend>
                      {isFilled && (
                        <button
                          type="button"
                          onClick={() => onChangeVariable(varDef.name, '')}
                          className="text-[11px] font-semibold text-[var(--v2-text-secondary)] underline hover:text-[var(--v2-brand)] cursor-pointer"
                        >
                          {lang === 'en' ? 'Clear' : 'Hapus'}
                        </button>
                      )}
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
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {resolvedHelperText}
                      </p>
                    )}
                  </fieldset>
                );
              }

              // CR-03 + WS-02: Native accessible checkbox multi-select group with optional "Lainnya" custom text
              if (controlType === 'checkbox' && options.length > 0) {
                const selectedOptions = parseCheckboxSelections(
                  currentValue,
                  options
                );
                const rawTokens = currentValue
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean);
                const knownLower = new Set(
                  options.map((opt) => opt.value.toLowerCase())
                );
                const existingCustomTokens = rawTokens.filter(
                  (t) => !knownLower.has(t.toLowerCase())
                );
                const customTextValue = existingCustomTokens.join(', ');
                const isCustomOpen =
                  Boolean(customCheckboxOpenByVar[varDef.name]) ||
                  existingCustomTokens.length > 0;
                const validation = getCheckboxValidationState(
                  currentValue,
                  varDef,
                  lang
                );
                const rebuildCheckboxValue = (
                  nextKnown: string[],
                  nextCustomRaw: string
                ) => {
                  const trimmedCustom = nextCustomRaw.trim();
                  const combined = trimmedCustom
                    ? [...nextKnown, trimmedCustom]
                    : nextKnown;
                  return combined.join(', ');
                };

                return (
                  <fieldset
                    key={varDef.name}
                    data-testid={`var-control-checkbox-${slugName}`}
                    data-field-state={isFilled ? 'filled' : 'empty'}
                    className={`min-w-0 space-y-2 rounded-xl border p-3.5 transition-colors ${
                      isFilled
                        ? 'border-[var(--v2-brand)]/35 bg-[var(--v2-soft-accent)]/40'
                        : 'border-[var(--v2-border)] bg-[var(--v2-bg)]/60'
                    } ${spanTwo ? spanTwoClass : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <legend className="text-xs font-bold text-[var(--v2-text)]">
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
                            onClick={() => {
                              setCustomCheckboxOpenByVar((prev) => ({
                                ...prev,
                                [varDef.name]: false,
                              }));
                              onChangeVariable(varDef.name, '');
                            }}
                            className="text-[11px] font-semibold text-slate-500 underline hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-300"
                          >
                            {lang === 'en' ? 'Clear' : 'Hapus'}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {options.map((opt) => {
                        const checked = selectedOptions.includes(opt.value);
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
                                  selectedOptions.join(', '),
                                  opt.value,
                                  options,
                                  varDef.maxSelections
                                );
                                const nextKnown = nextValue
                                  ? nextValue
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean)
                                  : [];
                                onChangeVariable(
                                  varDef.name,
                                  rebuildCheckboxValue(nextKnown, customTextValue)
                                );
                              }}
                              className="h-3.5 w-3.5 rounded accent-[#7C3AED]"
                            />
                            <span>{opt.label[lang]}</span>
                          </label>
                        );
                      })}

                      {varDef.allowCustomOption && (
                        <label
                          htmlFor={`${inputId}-custom-toggle`}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                            isCustomOpen
                              ? 'border-[#7C3AED] bg-[#F3EEFF] text-[#523596] shadow-2xs dark:border-purple-400 dark:bg-[#2A2050] dark:text-purple-100'
                              : 'border-purple-100 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-200 dark:hover:border-purple-600'
                          }`}
                        >
                          <input
                            id={`${inputId}-custom-toggle`}
                            type="checkbox"
                            checked={isCustomOpen}
                            onChange={(e) => {
                              const nextOpen = e.target.checked;
                              setCustomCheckboxOpenByVar((prev) => ({
                                ...prev,
                                [varDef.name]: nextOpen,
                              }));
                              if (!nextOpen) {
                                onChangeVariable(
                                  varDef.name,
                                  selectedOptions.join(', ')
                                );
                              }
                            }}
                            className="h-3.5 w-3.5 rounded accent-[#7C3AED]"
                          />
                          <span>{lang === 'en' ? 'Other' : 'Lainnya'}</span>
                        </label>
                      )}
                    </div>

                    {varDef.allowCustomOption && isCustomOpen && (
                      <input
                        id={`${inputId}-custom-input`}
                        type="text"
                        value={customTextValue}
                        onChange={(e) =>
                          onChangeVariable(
                            varDef.name,
                            rebuildCheckboxValue(selectedOptions, e.target.value)
                          )
                        }
                        placeholder={
                          varDef.customOptionPlaceholder?.[lang] ??
                          (lang === 'en'
                            ? 'Type custom item(s)...'
                            : 'Tulis pilihan tambahanmu di sini...')
                        }
                        aria-label={`${displayLabel} (${lang === 'en' ? 'Other' : 'Lainnya'})`}
                        className="mt-1.5 w-full rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-800/50 dark:bg-[#161229] dark:text-slate-100"
                      />
                    )}

                    {validation.message ? (
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                        {validation.message}
                      </p>
                    ) : (
                      resolvedHelperText && (
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {resolvedHelperText}
                        </p>
                      )
                    )}
                  </fieldset>
                );
              }

              // CR-03 + WS-02: Native select dropdown with optional "Lainnya" custom text input
              if (controlType === 'select' && options.length > 0) {
                const isKnownOption = options.some(
                  (opt) => opt.value === currentValue
                );
                const hasCustomValue =
                  currentValue.trim().length > 0 && !isKnownOption;
                const isCustomSelectActive =
                  Boolean(varDef.allowCustomOption) &&
                  (Boolean(customSelectOpenByVar[varDef.name]) ||
                    hasCustomValue);
                const selectElementValue = isCustomSelectActive
                  ? '__custom__'
                  : currentValue;

                return (
                  <div
                    key={varDef.name}
                    data-testid={`var-control-select-${slugName}`}
                    data-form-field-wrapper="true"
                    className={`flex min-w-0 flex-col gap-1.5 ${spanTwo ? spanTwoClass : ''}`}
                  >
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-bold leading-[1.35] text-[var(--v2-text)]"
                    >
                      {displayLabel}
                    </label>

                    <select
                      id={inputId}
                      data-field-state={isFilled ? 'filled' : 'empty'}
                      value={selectElementValue}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        if (nextVal === '__custom__') {
                          setCustomSelectOpenByVar((prev) => ({
                            ...prev,
                            [varDef.name]: true,
                          }));
                          if (isKnownOption) {
                            onChangeVariable(varDef.name, '');
                          }
                        } else {
                          setCustomSelectOpenByVar((prev) => ({
                            ...prev,
                            [varDef.name]: false,
                          }));
                          onChangeVariable(varDef.name, nextVal);
                        }
                      }}
                      className={`min-h-[42px] w-full rounded-xl border px-3 py-2.5 leading-5 ${
                        varDef.isDesignPreference ? 'text-[13px]' : 'text-sm'
                      } text-[var(--v2-text)] transition-colors focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20 ${
                        isFilled
                          ? 'border-[var(--v2-brand)]/40 bg-[var(--v2-surface)]'
                          : 'border-[var(--v2-border)] bg-[var(--v2-bg)]'
                      }`}
                    >
                      <option value="">
                        {varDef.isDesignPreference
                          ? lang === 'en'
                            ? 'Let AI recommend'
                            : 'Biarkan AI merekomendasikan'
                          : varDef.required === false
                            ? lang === 'en'
                              ? '— Select an option (optional) —'
                              : '— Pilih salah satu (opsional) —'
                            : lang === 'en'
                              ? '— Select an option —'
                              : '— Pilih salah satu —'}
                      </option>
                      {!varDef.allowCustomOption && hasCustomValue && (
                        <option value={currentValue}>{currentValue}</option>
                      )}
                      {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label[lang]}
                        </option>
                      ))}
                      {varDef.allowCustomOption && (
                        <option value="__custom__">
                          {varDef.isDesignPreference
                            ? lang === 'en'
                              ? 'Customize your own...'
                              : 'Tentukan sendiri...'
                            : lang === 'en'
                              ? 'Other (type your own)...'
                              : 'Lainnya (ketik sendiri)...'}
                        </option>
                      )}
                    </select>

                    {isCustomSelectActive && (
                      <input
                        id={`${inputId}-custom-select`}
                        type="text"
                        value={isKnownOption ? '' : currentValue}
                        onChange={(e) =>
                          onChangeVariable(varDef.name, e.target.value)
                        }
                        placeholder={
                          varDef.customOptionPlaceholder?.[lang] ??
                          (lang === 'en'
                            ? 'Type your custom option...'
                            : 'Tulis pilihan spesifikmu di sini...')
                        }
                        aria-label={`${displayLabel} (${lang === 'en' ? 'Other' : 'Lainnya'})`}
                        className="w-full rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-800/50 dark:bg-[#161229] dark:text-slate-100"
                      />
                    )}

                    {resolvedHelperText && (
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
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
                  data-form-field-wrapper="true"
                  className={`flex min-w-0 flex-col gap-1.5 ${spanTwo ? spanTwoClass : ''}`}
                >
                  <label
                    htmlFor={inputId}
                    className="block text-xs font-bold leading-[1.35] text-[var(--v2-text)]"
                  >
                    {displayLabel}
                  </label>

                  {controlType === 'textarea' || varDef.multiline ? (
                    <textarea
                      id={inputId}
                      data-field-state={isFilled ? 'filled' : 'empty'}
                      rows={3}
                      value={currentValue}
                      onChange={(e) =>
                        onChangeVariable(varDef.name, e.target.value)
                      }
                      placeholder={placeholderText}
                      className={`w-full min-h-[92px] resize-y rounded-xl border px-3.5 py-2.5 text-sm leading-5 text-[var(--v2-text)] transition-colors placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20 ${
                        isFilled
                          ? 'border-[var(--v2-brand)]/40 bg-[var(--v2-surface)]'
                          : 'border-[var(--v2-border)] bg-[var(--v2-bg)]'
                      }`}
                    />
                  ) : (
                    <input
                      id={inputId}
                      data-field-state={isFilled ? 'filled' : 'empty'}
                      type="text"
                      value={currentValue}
                      onChange={(e) =>
                        onChangeVariable(varDef.name, e.target.value)
                      }
                      placeholder={placeholderText}
                      className={`min-h-[42px] w-full rounded-xl border px-3.5 py-2.5 text-sm leading-5 text-[var(--v2-text)] transition-colors placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20 ${
                        isFilled
                          ? 'border-[var(--v2-brand)]/40 bg-[var(--v2-surface)]'
                          : 'border-[var(--v2-border)] bg-[var(--v2-bg)]'
                      }`}
                    />
                  )}

                  {resolvedHelperText && (
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {resolvedHelperText}
                    </p>
                  )}
                </div>
              );
            });
          };

          const designPrefsDisclosure =
            designPreferenceDefs.length > 0 ? (
              <div
                data-testid="design-preferences-disclosure"
                className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]"
              >
                <button
                  type="button"
                  data-testid="design-preferences-toggle"
                  aria-expanded={designPrefsOpen}
                  onClick={() => setDesignPrefsOpen((prev) => !prev)}
                  className="flex min-h-[46px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
                >
                  <span className="min-w-0 space-y-0.5">
                    <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--v2-text)]">
                      <Palette
                        className="h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                        aria-hidden="true"
                      />
                      <span>
                        {lang === 'en'
                          ? 'Design preferences (optional)'
                          : 'Preferensi desain (opsional)'}
                      </span>
                      {filledDesignPrefCount > 0 && (
                        <span className="rounded-md bg-[var(--v2-soft-accent)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--v2-brand)] tabular-nums">
                          {lang === 'en'
                            ? `${filledDesignPrefCount} set`
                            : `${filledDesignPrefCount} dipilih`}
                        </span>
                      )}
                    </span>
                    <span className="block text-[11.5px] font-normal text-[var(--v2-text-secondary)]">
                      {lang === 'en'
                        ? 'Customize the look or let AI recommend.'
                        : 'Sesuaikan tampilan atau biarkan AI memberikan rekomendasi.'}
                    </span>
                  </span>
                  {designPrefsOpen ? (
                    <ChevronUp
                      className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {designPrefsOpen && (
                  <div
                    data-form-alignment="top"
                    className={`grid grid-cols-1 gap-4 border-t border-[var(--v2-border)] p-4 ${
                      isUnifiedSplit
                        ? 'xl:grid-cols-2 xl:items-start'
                        : 'sm:grid-cols-2 sm:items-start'
                    }`}
                  >
                    {renderVariableGrid(
                      designPreferenceDefs,
                      isUnifiedSplit ? 'xl' : 'sm'
                    )}
                  </div>
                )}
              </div>
            ) : null;

          if (isAdaptivePilot && optionalVariables.length > 0) {
            return (
              <div className="space-y-4">
                <div
                  data-form-alignment="top"
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-start"
                >
                  {renderVariableGrid(coreVariables)}
                </div>

                <div
                  data-testid="prompt-optional-fields-disclosure"
                  className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]"
                >
                  <button
                    type="button"
                    data-testid="prompt-optional-fields-toggle"
                    aria-expanded={optionalFieldsOpen}
                    onClick={() => setOptionalFieldsOpen((prev) => !prev)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-xs font-semibold text-[var(--v2-text)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span>
                        {lang === 'en'
                          ? 'Additional Information (Optional)'
                          : 'Informasi Tambahan (Opsional)'}
                      </span>
                      <span className="font-normal text-[var(--v2-text-secondary)]">
                        (
                        {filledOptionalCount > 0
                          ? lang === 'en'
                            ? `${filledOptionalCount}/${optionalVariables.length} filled`
                            : `${filledOptionalCount}/${optionalVariables.length} diisi`
                          : lang === 'en'
                            ? `${optionalVariables.length} optional fields`
                            : `${optionalVariables.length} kolom opsional`}
                        )
                      </span>
                    </span>
                    {optionalFieldsOpen ? (
                      <ChevronUp
                        className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {optionalFieldsOpen && (
                    <div
                      data-form-alignment="top"
                      className="grid grid-cols-1 gap-4 border-t border-[var(--v2-border)] p-4 sm:grid-cols-2 sm:items-start"
                    >
                      {renderVariableGrid(optionalVariables)}
                    </div>
                  )}
                </div>

                {designPrefsDisclosure}
              </div>
            );
          }

          return (
            <div className="space-y-4">
              <div
                data-form-alignment="top"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-start"
              >
                {renderVariableGrid(visibleVariableDefinitions)}
              </div>
              {designPrefsDisclosure}
            </div>
          );
        })()}
      </div>

      {/* WS-04: Contextual Optional Reference Attachment Guidance (Zero Fake Upload UI) */}
      {referenceGuidance && (
        <section
          aria-label={referenceGuidance.title[lang]}
          data-testid="reference-guidance-card"
          className="rounded-2xl border border-purple-200/80 bg-[#F7F4FF] p-4 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:p-5 dark:border-purple-800/50 dark:bg-[#191430]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#7C3AED] shadow-2xs ring-1 ring-purple-200/80 dark:bg-[#231B42] dark:text-purple-300 dark:ring-purple-700/50">
              <FileImage className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-extrabold text-[#523596] dark:text-purple-200">
                {referenceGuidance.title[lang]}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {referenceGuidance.body[lang]}
              </p>
              <p className="mt-2 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                {referenceGuidance.examples[lang]}
              </p>
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-purple-200/80 bg-white/90 px-3 py-2 text-[11px] font-semibold text-[#523596] dark:border-purple-800/50 dark:bg-[#141026] dark:text-purple-200">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
                <span>{referenceGuidance.note[lang]}</span>
              </p>
            </div>
          </div>
        </section>
      )}
      </div>

      {/* Right Column on Desktop Split (Sticky Preview + Copy + PostCopyNextSteps) */}
      <div
        className={
          isUnifiedSplit ? 'min-w-0 space-y-4 lg:sticky lg:top-20' : 'min-w-0 space-y-6'
        }
      >

      {/* Live Master Prompt Preview (Compact by default for long templates, expandable to full text) */}
      {(() => {
        const isLongPreview =
          compiledPrompt.length > 520 || compiledPrompt.split('\n').length > 10;
        const shouldClampPreview = isLongPreview && !previewExpanded;
        return (
          <div className="overflow-hidden rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                  <TerminalSquare className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--v2-text)]">
                    {ui.promptBuilder.previewHeading}
                  </h3>
                  <p className="text-xs text-[var(--v2-text-secondary)] tabular-nums">
                    {ui.promptBuilder.varsFilledSummary(
                      filledCount,
                      visibleVariableNames.length
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-testid="copy-prompt-btn"
                data-copy-status={copyStatus}
                onClick={handleCopy}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
              >
                {isCopyCurrent && copiedRecently ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.promptBuilder.copied}</span>
                  </>
                ) : isCopyStale ? (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Copy Latest Version'
                        : 'Salin Versi Terbaru'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Copy AI Instruction'
                        : 'Salin Instruksi AI'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Amber Indicator: neutral initial state on unified-split (ONLY shown on copy attempt when required fields are empty); preserved on non-pilot default */}
            {!isUnifiedSplit && hasUnfilledVariables && (
              <div
                data-testid="prompt-unfilled-warning"
                className="flex items-start gap-2 border-b border-amber-200/70 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-800 sm:px-6 dark:border-amber-500/25 dark:bg-amber-950/35 dark:text-amber-200"
              >
                <AlertTriangle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  {ui.promptBuilder.unfilledWarning(
                    visibleVariableNames.length - filledCount
                  )}
                </p>
              </div>
            )}

            {isUnifiedSplit &&
              attemptedCopyWithMissing &&
              missingRequiredNames.length > 0 && (
                <div
                  data-testid="prompt-required-copy-guidance"
                  className="flex items-start gap-2 border-b border-amber-200/70 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-800 sm:px-6 dark:border-amber-500/25 dark:bg-amber-950/35 dark:text-amber-200"
                >
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    {lang === 'en'
                      ? `Instruction copied. Tip: ${missingRequiredNames.length} main field(s) are still empty — fill them in for a sharper result, or replace the bracketed placeholders directly in your AI app.`
                      : `Instruksi sudah disalin. Tips: masih ada ${missingRequiredNames.length} kolom utama yang kosong — isi agar hasil AI lebih tepat sasaran, atau ganti langsung saat menempel di aplikasi AI.`}
                  </p>
                </div>
              )}

            <div className="p-4 sm:p-6">
              <div className="relative">
                <pre
                  data-testid="prompt-preview-output"
                  data-preview-expanded={previewExpanded ? 'true' : 'false'}
                  className={`whitespace-pre-wrap break-words font-mono text-[13px] leading-7 text-[var(--v2-text)] ${
                    shouldClampPreview ? 'max-h-[240px] overflow-hidden' : ''
                  }`}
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
                            : 'rounded-md bg-amber-100/90 px-1.5 py-0.5 font-semibold text-amber-950 ring-1 ring-amber-300/80 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-500/40'
                        }
                      >
                        {segment.content}
                      </mark>
                    );
                  })}
                </pre>

                {shouldClampPreview && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--v2-surface)] to-transparent"
                  />
                )}
              </div>

              {isLongPreview && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--v2-border)] pt-3">
                  <button
                    type="button"
                    data-testid="prompt-preview-toggle-btn"
                    aria-expanded={previewExpanded}
                    onClick={() => setPreviewExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                  >
                    {previewExpanded ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en'
                            ? 'Collapse preview'
                            : 'Ringkas pratinjau'}
                        </span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en'
                            ? 'View full instruction text'
                            : 'Lihat teks instruksi lengkap'}
                        </span>
                      </>
                    )}
                  </button>
                  <span className="text-[11px] text-[var(--v2-text-secondary)]">
                    {lang === 'en'
                      ? 'Clicking Copy always copies the complete instruction.'
                      : 'Tombol Salin selalu menyalin seluruh teks instruksi.'}
                  </span>
                </div>
              )}

              {/* Concise Edit Note */}
              <p
                data-testid="prompt-edit-guidance-box"
                className="mt-3.5 flex items-start gap-2 text-xs leading-relaxed text-[var(--v2-text-secondary)]"
              >
                <Edit3
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <span>
                  {lang === 'en'
                    ? 'You can still adjust the copied text before pasting it into your AI app.'
                    : 'Kamu tetap bisa menyesuaikan teks setelah disalin sebelum ditempel ke aplikasi AI.'}
                  {workflowMode === 'multi-role'
                    ? lang === 'en'
                      ? ' For 2-AI guides, run this in AI Planner first, review and approve, then paste the execution prompt into AI Executor.'
                      : ' Pada panduan 2 AI, jalankan dulu di AI Perencana, review dan setujui, baru tempel prompt eksekusi ke AI Pelaksana.'
                    : ''}
                </span>
              </p>

              <div
                ref={postCopySectionRef}
                tabIndex={-1}
                className="mt-4 focus:outline-none"
              >
                <PostCopyNextSteps
                  lang={lang}
                  subCategoryId={subCategoryId}
                  copied={isCopyCurrent}
                  copyStatus={copyStatus}
                  defaultExpanded={isCopyCurrent || isCopyStale}
                  domain={externalAiDomain}
                  pathwayId={pathwayId}
                  workflowMode={workflowMode}
                  outputContract={activeOutputContract}
                  needsPhotoUpload={Boolean(
                    (activeShortcut && activeShortcut.code !== '/HANDWRITER') ||
                      subCategoryId === 'edit-photo' ||
                      subCategoryId === 'upgrade-photo'
                  )}
                  onRecopy={handleCopy}
                  onGoToReview={onGoToReview}
                  onBackToForm={handleBackToForm}
                  onOpenPustaka={onOpenPustaka}
                />
              </div>
            </div>
          </div>
        );
      })()}

      {/* Compact Output Contract Note tucked cleanly in the right column on unified-split */}
      {isUnifiedSplit && activeOutputContract && (
        <section
          data-testid="prompt-output-contract-card"
          aria-label={
            lang === 'en'
              ? 'Expected output and target AI'
              : 'Ringkasan hasil instruksi'
          }
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3 text-[12.5px] leading-relaxed"
        >
          <p className="text-[var(--v2-text)]">
            <span className="font-semibold">
              {lang === 'en' ? 'Output: ' : 'Hasil: '}
            </span>
            <span className="text-[var(--v2-text-secondary)]">
              {activeOutputContract.expectedOutput}
            </span>
          </p>
          <p className="mt-1 text-[var(--v2-text-secondary)]">
            <span className="font-semibold text-[var(--v2-text)]">
              {lang === 'en' ? 'Use in: ' : 'Aplikasi AI: '}
            </span>
            <span>{activeOutputContract.targetAiApp}</span>
          </p>
        </section>
      )}
      </div>
      </div>

      {/* Compact Mobile Sticky Copy CTA (<= 15% viewport height, never blocks inputs thanks to bottom padding) */}
      {isUnifiedSplit && (
        <div
          data-testid="unified-mobile-sticky-copy"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--v2-border)] bg-[var(--v2-surface)]/95 px-4 py-2.5 shadow-[0_-6px_20px_-8px_rgba(15,23,42,0.12)] backdrop-blur-sm lg:hidden"
        >
          <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3">
            <span className="text-[12px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
              {isCopyCurrent && copiedRecently
                ? lang === 'en'
                  ? 'Copied to clipboard'
                  : 'Instruksi tersalin'
                : lang === 'en'
                  ? `${filledCount}/${visibleVariableNames.length} filled`
                  : `${filledCount}/${visibleVariableNames.length} diisi`}
            </span>
            <button
              type="button"
              data-testid="mobile-copy-prompt-btn"
              data-copy-status={copyStatus}
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
            >
              {isCopyCurrent && copiedRecently ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.promptBuilder.copied}</span>
                </>
              ) : isCopyStale ? (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Copy Latest Version'
                      : 'Salin Versi Terbaru'}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Copy AI Instruction'
                      : 'Salin Instruksi AI'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
