import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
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
  SmartPromptCategoryId,
  SmartPromptSectionKey,
  ToastTone,
} from '../types/playbook';
import {
  SMART_PROMPT_CATEGORY_LIST,
  SMART_PROMPT_TEMPLATES,
  composeSmartPrompt,
  getSmartPromptPlaceholders,
} from '../utils/smartPromptComposer';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { PostCopyNextSteps, type ExternalAiDomain } from './PostCopyNextSteps';

interface SmartPromptComposerProps {
  initialCategory?: SmartPromptCategoryId;
  lang: AppLanguage;
  compact?: boolean;
  onShowToast: (message: string, tone?: ToastTone) => void;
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
    case 'automation-n8n':
      return 'coding';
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
}) => {
  const ui = UI_STRINGS[lang];
  const [category, setCategory] = useState<SmartPromptCategoryId>(initialCategory);
  const [brief, setBrief] = useState('');
  const [targetUsers, setTargetUsers] = useState('');
  const [constraints, setConstraints] = useState('');
  const [desiredOutput, setDesiredOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [hasCopiedOnce, setHasCopiedOnce] = useState(false);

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

  const handleLoadExample = () => {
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
    onShowToast(ui.toasts.exampleFilled, 'default');
  };

  const handleClear = () => {
    setBrief('');
    setTargetUsers('');
    setConstraints('');
    setDesiredOutput('');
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
      onShowToast(ui.smartPrompt.copiedToast, 'default');
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      setHasCopiedOnce(true);
      onShowToast(ui.promptBuilder.clipboardError, 'amber');
    }
  };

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
                  onClick={() => setCategory(item.id)}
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
            <label
              htmlFor="smart-prompt-brief"
              className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white"
            >
              {ui.smartPrompt.briefLabel}
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleLoadExample}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-3.5 py-2 text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] hover:bg-[#EFEAFF] dark:hover:bg-[#29204A] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {ui.smartPrompt.loadExampleBtn}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#2E264F] bg-white dark:bg-[#161229] px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#221B3E] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {ui.smartPrompt.clearBtn}
              </button>
            </div>
          </div>

          <textarea
            id="smart-prompt-brief"
            rows={3}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder={dynamicPlaceholders.brief}
            className="w-full rounded-xl border border-[#DCD6F2] dark:border-[#342B59] bg-white dark:bg-[#0E0B1A] px-4 py-3 text-sm sm:text-[15px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="smart-prompt-users"
                className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {ui.smartPrompt.targetUsersLabel}
              </label>
              <input
                id="smart-prompt-users"
                type="text"
                value={targetUsers}
                onChange={(e) => setTargetUsers(e.target.value)}
                placeholder={dynamicPlaceholders.targetUsers}
                className="w-full rounded-xl border border-[#DCD6F2] dark:border-[#342B59] bg-white dark:bg-[#0E0B1A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED]"
              />
            </div>

            <div>
              <label
                htmlFor="smart-prompt-constraints"
                className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {ui.smartPrompt.constraintsLabel}
              </label>
              <input
                id="smart-prompt-constraints"
                type="text"
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder={dynamicPlaceholders.constraints}
                className="w-full rounded-xl border border-[#DCD6F2] dark:border-[#342B59] bg-white dark:bg-[#0E0B1A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED]"
              />
            </div>

            <div>
              <label
                htmlFor="smart-prompt-output"
                className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {ui.smartPrompt.desiredOutputLabel}
              </label>
              <input
                id="smart-prompt-output"
                type="text"
                value={desiredOutput}
                onChange={(e) => setDesiredOutput(e.target.value)}
                placeholder={dynamicPlaceholders.desiredOutput}
                className="w-full rounded-xl border border-[#DCD6F2] dark:border-[#342B59] bg-white dark:bg-[#0E0B1A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/35 focus:border-[#7C3AED]"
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
          {output.sections.map((section) => (
            <div
              key={section.key}
              className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] flex flex-col gap-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-extrabold tracking-wide ${SECTION_BADGE_COLORS[section.key]}`}
                >
                  {section.key}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                  {lang === 'en' ? section.labelEn : section.labelId}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'en' ? section.purposeEn : section.purposeId}
              </p>
              <pre className="mt-auto whitespace-pre-wrap break-words rounded-xl bg-[#F8F6FF] dark:bg-[#0D0A18] border border-[#EBE7FA] dark:border-[#261F42] p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                {section.content}
              </pre>
            </div>
          ))}
        </div>
      </div>

      {/* Final Compiled Copy-Ready Prompt */}
      <div className="rounded-2xl border border-[#DCD4F5] dark:border-[#342A5C] bg-white dark:bg-[#120F21] p-5 sm:p-6 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            {ui.smartPrompt.compiledHeading}
          </h3>
          <button
            type="button"
            onClick={handleCopyCompiled}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-2.5 text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                {ui.smartPrompt.copiedBtn}
              </>
            ) : (
              <>
                <ClipboardCopy className="w-4 h-4" />
                {ui.smartPrompt.copyCompiledBtn}
              </>
            )}
          </button>
        </div>

        <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#F7F4FF] dark:bg-[#0B0914] border border-[#E6E0F8] dark:border-[#2A2247] p-4 sm:p-5 font-mono text-[13px] leading-relaxed text-slate-800 dark:text-slate-100 max-h-[420px] overflow-y-auto">
          {output.compiledPrompt}
        </pre>

        <PostCopyNextSteps
          lang={lang}
          visible={hasCopiedOnce}
          domain={externalDomain}
          workflowMode={effectiveWorkflowMode}
        />
      </div>
    </div>
  );
};
