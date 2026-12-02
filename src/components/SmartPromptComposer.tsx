import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Info,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type {
  AppLanguage,
  PustakaSectionId,
  SmartPromptCategoryId,
  SmartPromptSectionKey,
  ToastTone,
} from '../types/playbook';
import {
  SMART_PROMPT_CATEGORY_LIST,
  SMART_PROMPT_TEMPLATES,
  composeSmartPrompt,
  countMissingSmartPromptTokens,
  getSmartPromptPlaceholders,
  hasMissingSmartPromptTokens,
  tokenizeSmartPromptText,
} from '../utils/smartPromptComposer';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { PostCopyNextSteps, type ExternalAiDomain } from './PostCopyNextSteps';

interface SmartPromptComposerProps {
  initialCategory?: SmartPromptCategoryId;
  lang: AppLanguage;
  compact?: boolean;
  onShowToast: (message: string, tone?: ToastTone) => void;
  onCategoryChange?: (category: SmartPromptCategoryId) => void;
  onOpenPustaka?: (section?: PustakaSectionId, tutorialId?: string) => void;
}

const SECTION_BADGE_COLORS: Record<SmartPromptSectionKey, string> = {
  ROLE: 'bg-[#F3EEFF] text-[#5B21B6] border-[#DDD6FE] dark:bg-[#2A204A] dark:text-[#DDD6FE] dark:border-[#4C3A85]',
  TASK: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
  CONTEXT:
    'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
  REASONING:
    'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60',
  STOP: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
  OUTPUT:
    'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200 dark:bg-fuchsia-950/50 dark:text-fuchsia-300 dark:border-fuchsia-800/60',
};

function mapSmartCategoryToDomain(category: SmartPromptCategoryId): ExternalAiDomain {
  switch (category) {
    case 'vibe-coding':
      return 'coding';
    case 'automation-n8n':
      return 'automation';
    case 'video-production':
      return 'video';
    case 'finance':
      return 'spreadsheet';
    default:
      return 'general';
  }
}

export const SmartPromptComposer: React.FC<SmartPromptComposerProps> = ({
  initialCategory = 'vibe-coding',
  lang,
  compact = false,
  onShowToast,
  onCategoryChange,
  onOpenPustaka,
}) => {
  const ui = UI_STRINGS[lang];
  const [category, setCategory] = useState<SmartPromptCategoryId>(initialCategory);
  const [brief, setBrief] = useState('');
  const [targetUsers, setTargetUsers] = useState('');
  const [constraints, setConstraints] = useState('');
  const [desiredOutput, setDesiredOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [hasCopiedOnce, setHasCopiedOnce] = useState(false);
  const [showExampleConfirm, setShowExampleConfirm] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const activeTemplate =
    SMART_PROMPT_TEMPLATES[category] ?? SMART_PROMPT_TEMPLATES.neutral;

  // Dynamic placeholders update immediately whenever category OR language changes,
  // without ever overwriting text the user has already typed.
  const dynamicPlaceholders = useMemo(
    () => getSmartPromptPlaceholders(category, lang),
    [category, lang]
  );

  const output = useMemo(
    () =>
      composeSmartPrompt(
        {
          category,
          brief,
          targetUsers,
          constraints,
          desiredOutput,
        },
        lang
      ),
    [category, brief, targetUsers, constraints, desiredOutput, lang]
  );

  const briefFilled = brief.trim().length > 0;
  const targetUsersFilled = targetUsers.trim().length > 0;
  const constraintsFilled = constraints.trim().length > 0;
  const desiredOutputFilled = desiredOutput.trim().length > 0;
  const hasAnyInput =
    briefFilled ||
    targetUsersFilled ||
    constraintsFilled ||
    desiredOutputFilled;

  const missingCompiledCount = useMemo(
    () => countMissingSmartPromptTokens(output.compiledPrompt),
    [output.compiledPrompt]
  );

  const applyExampleValues = () => {
    setBrief(
      lang === 'en' ? activeTemplate.exampleBriefEn : activeTemplate.exampleBriefId
    );
    setTargetUsers(
      lang === 'en' ? activeTemplate.exampleUsersEn : activeTemplate.exampleUsersId
    );
    setConstraints(
      lang === 'en'
        ? activeTemplate.exampleConstraintsEn
        : activeTemplate.exampleConstraintsId
    );
    setDesiredOutput(
      lang === 'en' ? activeTemplate.exampleOutputEn : activeTemplate.exampleOutputId
    );
    setShowExampleConfirm(false);
    onShowToast(ui.toasts.exampleFilled, 'default');
  };

  const handleLoadExample = () => {
    if (hasAnyInput) {
      setShowExampleConfirm(true);
      return;
    }
    applyExampleValues();
  };

  const handleClear = () => {
    setBrief('');
    setTargetUsers('');
    setConstraints('');
    setDesiredOutput('');
    setShowExampleConfirm(false);
    onShowToast(ui.toasts.variablesReset, 'default');
  };

  const handleCopyCompiled = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(output.compiledPrompt);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const temp = document.createElement('textarea');
        temp.value = output.compiledPrompt;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        ok = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      setHasCopiedOnce(true);
      if (!briefFilled) {
        onShowToast(
          lang === 'en'
            ? 'Prompt copied — primary need is still empty, fill it before pasting into your AI app.'
            : 'Prompt disalin — kolom kebutuhan utama masih kosong, lengkapi dulu sebelum ditempel ke AI.',
          'amber'
        );
      } else if (missingCompiledCount > 0) {
        onShowToast(
          lang === 'en'
            ? 'Prompt copied (optional context fields are still empty — you can fill them anytime).'
            : 'Prompt berhasil disalin (konteks opsional masih kosong dan bisa dilengkapi kapan saja).',
          'default'
        );
      } else {
        onShowToast(ui.smartPrompt.copiedToast, 'default');
      }
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      setHasCopiedOnce(true);
      onShowToast(ui.promptBuilder.clipboardError, 'amber');
    }
  };

  const renderHighlightedPromptText = (text: string) =>
    tokenizeSmartPromptText(text).map((token, idx) =>
      token.type === 'missing' ? (
        <mark
          key={idx}
          data-testid="smart-missing-token"
          data-field={token.fieldKey}
          className="rounded-md bg-amber-100/90 px-1.5 py-0.5 font-semibold text-amber-950 ring-1 ring-amber-300/80 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-500/40"
        >
          {token.content}
        </mark>
      ) : (
        <React.Fragment key={idx}>{token.content}</React.Fragment>
      )
    );

  const emptyPrimaryFieldClass =
    'border-amber-300/90 bg-amber-50/70 dark:border-amber-500/50 dark:bg-amber-950/25';
  const emptyOptionalFieldClass =
    'border-amber-200/90 bg-amber-50/45 dark:border-amber-600/40 dark:bg-amber-950/15';
  const filledFieldClass =
    'border-[#DCD6F2] bg-white dark:border-[#342B59] dark:bg-[#0E0B1A]';

  const externalDomain = mapSmartCategoryToDomain(category);
  const effectiveWorkflowMode =
    category === 'vibe-coding' ||
    category === 'video-production' ||
    category === 'automation-n8n'
      ? 'multi-role'
      : 'single-agent';

  return (
    <div className="space-y-6">
      {/* Deterministic transparency bar */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#DDD6FE] dark:border-[#3A2F63] bg-[#F8F5FF] dark:bg-[#191430] px-4 py-3.5 text-sm text-[#4C1D95] dark:text-[#DDD6FE]">
        <ShieldCheck className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />
        <p className="leading-relaxed font-medium">
          {ui.smartPrompt.transparencyNotice}
        </p>
      </div>

      {/* Step 1 + Step 2 Input Card */}
      <div
        className={`rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] shadow-[0_10px_30px_-10px_rgba(82,53,150,0.12)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] ${
          compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
        } space-y-5`}
      >
        {/* Domain / Category Picker */}
        <div>
          <label className="block text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white mb-2.5">
            {ui.smartPrompt.categoryLabel}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {SMART_PROMPT_CATEGORY_LIST.map((item) => {
              const isSelected = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  data-testid={`smart-category-${item.id}`}
                  onClick={() => {
                    setCategory(item.id);
                    onCategoryChange?.(item.id);
                  }}
                  className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#7C3AED] bg-[#F3EEFF] dark:bg-[#231B42] dark:border-[#8B5CF6] shadow-sm'
                      : 'border-[#EAE6F8] dark:border-[#2A2347] bg-[#FCFBFF] dark:bg-[#161229] hover:border-[#C4B5FD] dark:hover:border-[#4C3A85]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-extrabold leading-snug ${
                        isSelected
                          ? 'text-[#5B21B6] dark:text-[#DDD6FE]'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {lang === 'en' ? item.labelEn : item.labelId}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {lang === 'en' ? item.shortDescEn : item.shortDescId}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Plain-Language Brief & Optional Context Fields */}
        <div className="space-y-4 pt-3 border-t border-[#F1EEFA] dark:border-[#241E3D]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="smart-prompt-brief"
                className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white"
              >
                {ui.smartPrompt.briefLabel}
              </label>
              {briefFilled ? (
                <span
                  data-testid="smart-brief-status-filled"
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-700/40"
                >
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {lang === 'en' ? 'Filled' : 'Terisi'}
                </span>
              ) : (
                <span
                  data-testid="smart-brief-status-empty"
                  className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 ring-1 ring-amber-300/80 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-500/40"
                >
                  <AlertCircle className="h-3 w-3" aria-hidden="true" />
                  {lang === 'en' ? 'Not filled yet' : 'Belum diisi'}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="smart-load-example-btn"
                onClick={handleLoadExample}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-3.5 py-2 text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] hover:bg-[#EFEAFF] dark:hover:bg-[#29204A] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {ui.smartPrompt.loadExampleBtn}
              </button>
              <button
                type="button"
                data-testid="smart-clear-btn"
                onClick={handleClear}
                disabled={!hasAnyInput}
                title={
                  !hasAnyInput
                    ? lang === 'en'
                      ? 'All fields are already empty'
                      : 'Semua kolom sudah kosong'
                    : undefined
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#2E264F] bg-white dark:bg-[#161229] px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#221B3E] disabled:cursor-not-allowed disabled:opacity-45 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {ui.smartPrompt.clearBtn}
              </button>
            </div>
          </div>

          {showExampleConfirm && (
            <div
              role="alertdialog"
              aria-live="polite"
              data-testid="smart-example-confirm-bar"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300/90 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-100"
            >
              <div className="flex items-start gap-2 min-w-0 flex-1">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <p className="font-semibold leading-relaxed">
                  {lang === 'en'
                    ? 'Loading the example will replace the text you already typed. Continue?'
                    : 'Mengisi contoh akan mengganti teks yang sudah kamu tulis. Lanjutkan?'}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  data-testid="smart-example-confirm-yes"
                  onClick={applyExampleValues}
                  className="rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#6D28D9] cursor-pointer dark:bg-[#8B5CF6]"
                >
                  {lang === 'en' ? 'Continue' : 'Lanjutkan'}
                </button>
                <button
                  type="button"
                  data-testid="smart-example-confirm-cancel"
                  onClick={() => setShowExampleConfirm(false)}
                  className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100/70 cursor-pointer dark:border-amber-600/40 dark:bg-[#1E1933] dark:text-amber-200"
                >
                  {lang === 'en' ? 'Cancel' : 'Batal'}
                </button>
              </div>
            </div>
          )}

          <textarea
            id="smart-prompt-brief"
            data-testid="smart-prompt-brief-input"
            data-field-state={briefFilled ? 'filled' : 'empty'}
            rows={3}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder={dynamicPlaceholders.brief}
            className={`w-full min-h-[92px] resize-y rounded-xl border px-4 py-3 text-sm sm:text-[15px] text-slate-900 dark:text-slate-100 placeholder:text-slate-500/80 dark:placeholder:text-slate-400/80 transition-colors focus:bg-white dark:focus:bg-[#0E0B1A] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED] ${
              briefFilled ? filledFieldClass : emptyPrimaryFieldClass
            }`}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <label
                  htmlFor="smart-prompt-users"
                  className="text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  {ui.smartPrompt.targetUsersLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {lang === 'en' ? 'Optional' : 'Opsional'}
                  </span>
                  {targetUsersFilled ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {lang === 'en' ? 'Filled' : 'Terisi'}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      {lang === 'en' ? 'Empty' : 'Belum diisi'}
                    </span>
                  )}
                </div>
              </div>
              <input
                id="smart-prompt-users"
                data-testid="smart-prompt-users-input"
                data-field-state={targetUsersFilled ? 'filled' : 'empty'}
                type="text"
                value={targetUsers}
                onChange={(e) => setTargetUsers(e.target.value)}
                placeholder={dynamicPlaceholders.targetUsers}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500/80 dark:placeholder:text-slate-400/80 transition-colors focus:bg-white dark:focus:bg-[#0E0B1A] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED] ${
                  targetUsersFilled ? filledFieldClass : emptyOptionalFieldClass
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <label
                  htmlFor="smart-prompt-constraints"
                  className="text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  {ui.smartPrompt.constraintsLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {lang === 'en' ? 'Optional' : 'Opsional'}
                  </span>
                  {constraintsFilled ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {lang === 'en' ? 'Filled' : 'Terisi'}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      {lang === 'en' ? 'Empty' : 'Belum diisi'}
                    </span>
                  )}
                </div>
              </div>
              <input
                id="smart-prompt-constraints"
                data-testid="smart-prompt-constraints-input"
                data-field-state={constraintsFilled ? 'filled' : 'empty'}
                type="text"
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder={dynamicPlaceholders.constraints}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500/80 dark:placeholder:text-slate-400/80 transition-colors focus:bg-white dark:focus:bg-[#0E0B1A] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED] ${
                  constraintsFilled ? filledFieldClass : emptyOptionalFieldClass
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <label
                  htmlFor="smart-prompt-output"
                  className="text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  {ui.smartPrompt.desiredOutputLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {lang === 'en' ? 'Optional' : 'Opsional'}
                  </span>
                  {desiredOutputFilled ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {lang === 'en' ? 'Filled' : 'Terisi'}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      {lang === 'en' ? 'Empty' : 'Belum diisi'}
                    </span>
                  )}
                </div>
              </div>
              <input
                id="smart-prompt-output"
                data-testid="smart-prompt-output-input"
                data-field-state={desiredOutputFilled ? 'filled' : 'empty'}
                type="text"
                value={desiredOutput}
                onChange={(e) => setDesiredOutput(e.target.value)}
                placeholder={dynamicPlaceholders.desiredOutput}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500/80 dark:placeholder:text-slate-400/80 transition-colors focus:bg-white dark:focus:bg-[#0E0B1A] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED] ${
                  desiredOutputFilled ? filledFieldClass : emptyOptionalFieldClass
                }`}
              />
            </div>
          </div>
        </div>

        {/* Rule-Based Completeness Indicator (explicitly NOT an AI score) */}
        <div className="rounded-xl border border-[#EAE6F8] dark:border-[#2C244D] bg-[#FAF8FF] dark:bg-[#17122B] p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {ui.smartPrompt.completenessHeading}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {ui.smartPrompt.completenessDisclaimer}
              </p>
            </div>
            <span className="inline-flex items-center self-start sm:self-center rounded-lg bg-[#EDE7FF] dark:bg-[#2A204C] px-3 py-1 text-xs font-extrabold text-[#5B21B6] dark:text-[#DDD6FE] shrink-0">
              {ui.smartPrompt.completenessCount(
                output.completeness.passedCount,
                output.completeness.totalCount
              )}
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#E9E4FA] dark:bg-[#271F45] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] transition-all duration-300"
              style={{ width: `${output.completeness.percent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {output.completeness.rules.map((rule) => (
              <div
                key={rule.id}
                className={`flex items-start gap-2 rounded-lg px-3 py-2 text-xs border ${
                  rule.passed
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200/80 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300'
                    : 'bg-white dark:bg-[#120F21] border-[#EAE6F8] dark:border-[#2B234A] text-slate-700 dark:text-slate-300'
                }`}
              >
                {rule.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="font-bold leading-snug">
                    {lang === 'en' ? rule.labelEn : rule.labelId}
                  </p>
                  {!rule.passed && (
                    <p className="text-xs opacity-85 mt-0.5 leading-snug">
                      {lang === 'en' ? rule.hintEn : rule.hintId}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Neutral / Ambiguity Clarification Banner */}
      {(output.usedNeutralFallback || output.completeness.isAmbiguous) && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/85 dark:bg-amber-950/30 px-4 py-3.5 text-sm text-amber-900 dark:text-amber-200">
          <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">
            {ui.smartPrompt.neutralFallbackNotice}
          </p>
        </div>
      )}

      {/* Inspectable 6-Component Anatomy Cards */}
      <div className="space-y-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
            {ui.smartPrompt.anatomyHeading}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {ui.smartPrompt.anatomySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {output.sections.map((section) => {
            const sectionHasMissing = hasMissingSmartPromptTokens(section.content);
            return (
              <div
                key={section.key}
                data-testid={`smart-section-card-${section.key}`}
                data-has-missing={sectionHasMissing ? 'true' : 'false'}
                className={`rounded-2xl border p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] flex flex-col gap-2.5 transition-colors ${
                  sectionHasMissing
                    ? 'border-amber-200/90 bg-white dark:border-amber-600/40 dark:bg-[#120F21]'
                    : 'border-[#EAE6F8] bg-white dark:border-[#2A2347] dark:bg-[#120F21]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-extrabold tracking-wide ${SECTION_BADGE_COLORS[section.key]}`}
                    >
                      {section.key}
                    </span>
                    {sectionHasMissing && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 px-2 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {lang === 'en' ? 'Needs input' : 'Perlu dilengkapi'}
                      </span>
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'en' ? section.labelEn : section.labelId}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'en' ? section.purposeEn : section.purposeId}
                </p>
                {sectionHasMissing && (
                  <p className="flex items-start gap-1.5 rounded-lg border border-amber-200/80 bg-amber-50/75 px-2.5 py-1.5 text-xs font-medium text-amber-900 dark:border-amber-600/35 dark:bg-amber-950/30 dark:text-amber-200">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>
                      {section.key === 'TASK'
                        ? lang === 'en'
                          ? 'Fill the Primary Need field above to replace the highlighted placeholder.'
                          : 'Isi kolom Kebutuhan Utama di atas untuk mengganti bagian bertanda amber.'
                        : lang === 'en'
                          ? 'Optional context not filled yet — highlighted parts will clear automatically once entered.'
                          : 'Konteks opsional belum diisi — sorotan amber hilang otomatis saat kamu mengisinya.'}
                    </span>
                  </p>
                )}
                <pre className="mt-auto whitespace-pre-wrap break-words rounded-xl bg-[#F8F6FF] dark:bg-[#0D0A18] border border-[#EBE7FA] dark:border-[#261F42] p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  {renderHighlightedPromptText(section.content)}
                </pre>
              </div>
            );
          })}
        </div>
      </div>

      {/* Final Compiled Copy-Ready Prompt */}
      <div className="rounded-2xl border border-[#DCD4F5] dark:border-[#342A5C] bg-white dark:bg-[#120F21] p-5 sm:p-6 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {ui.smartPrompt.compiledHeading}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {missingCompiledCount > 0
                ? lang === 'en'
                  ? `${missingCompiledCount} part(s) still need context (highlighted in amber below).`
                  : `${missingCompiledCount} bagian masih belum diisi (ditandai amber di bawah).`
                : lang === 'en'
                  ? 'All key context placeholders are filled and ready to copy.'
                  : 'Seluruh bagian konteks utama sudah terisi dan siap disalin.'}
            </p>
          </div>
          <button
            type="button"
            data-testid="smart-copy-compiled-btn"
            onClick={handleCopyCompiled}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-2.5 text-sm font-extrabold shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                {ui.smartPrompt.copiedBtn}
              </>
            ) : (
              <>
                <ClipboardCopy className="w-4 h-4" aria-hidden="true" />
                {ui.smartPrompt.copyCompiledBtn}
              </>
            )}
          </button>
        </div>

        {missingCompiledCount > 0 && (
          <div
            data-testid="smart-compiled-missing-banner"
            className="flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/85 px-4 py-2.5 text-xs text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-200"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <p className="leading-relaxed font-medium">
              {!briefFilled
                ? lang === 'en'
                  ? 'Primary need is still empty (highlighted in amber). You can still copy this template, or fill your goal above first for the best result.'
                  : 'Kebutuhan utama masih kosong (ditandai amber). Kamu tetap bisa menyalinnya, atau isi dulu kebutuhanmu di atas agar hasilnya jauh lebih tepat.'
                : lang === 'en'
                  ? 'Optional context fields highlighted in amber are still empty. Copying is allowed — the AI will ask you if it needs those details.'
                  : 'Bagian konteks opsional bertanda amber masih kosong. Kamu tetap bebas menyalin prompt — AI akan bertanya dulu bila membutuhkan detail tersebut.'}
            </p>
          </div>
        )}

        <pre
          data-testid="smart-compiled-prompt-output"
          className="whitespace-pre-wrap break-words rounded-xl bg-[#F7F4FF] dark:bg-[#0B0914] border border-[#E6E0F8] dark:border-[#2A2247] p-4 sm:p-5 font-mono text-[13px] leading-7 text-slate-800 dark:text-slate-100 max-h-[420px] overflow-y-auto"
        >
          {renderHighlightedPromptText(output.compiledPrompt)}
        </pre>

        <PostCopyNextSteps
          lang={lang}
          copied={hasCopiedOnce}
          defaultExpanded={category === 'automation-n8n'}
          domain={externalDomain}
          workflowMode={effectiveWorkflowMode}
          onOpenPustaka={onOpenPustaka}
        />
      </div>
    </div>
  );
};
