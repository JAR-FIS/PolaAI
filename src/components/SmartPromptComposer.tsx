import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  Info,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type {
  AppLanguage,
  SmartPromptCategoryId,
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
import { SMART_PROMPT_PLAIN_LABELS } from '../v2/alatBantuPhase4Helpers';
import { PostCopyNextSteps } from './PostCopyNextSteps';

interface SmartPromptComposerProps {
  lang: AppLanguage;
  initialCategory?: SmartPromptCategoryId;
  compact?: boolean;
  onCategoryChange?: (category: SmartPromptCategoryId) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
}

const SMART_SECTION_ORDER = [
  'ROLE',
  'TASK',
  'CONTEXT',
  'REASONING',
  'STOP',
  'OUTPUT',
] as const;

export function SmartPromptComposer({
  lang,
  initialCategory = 'vibe-coding',
  onCategoryChange,
  onShowToast,
}: SmartPromptComposerProps) {
  const [category, setCategory] =
    useState<SmartPromptCategoryId>(initialCategory);
  const [brief, setBrief] = useState('');
  const [targetUsers, setTargetUsers] = useState('');
  const [constraints, setConstraints] = useState('');
  const [desiredOutput, setDesiredOutput] = useState('');

  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [showRulesChecklist, setShowRulesChecklist] = useState(false);
  const [showAnatomyBreakdown, setShowAnatomyBreakdown] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hasCopiedOnce, setHasCopiedOnce] = useState(false);
  const [highlightedField, setHighlightedField] = useState<
    'brief' | 'targetUsers' | 'constraints' | null
  >(null);

  const briefInputRef = useRef<HTMLTextAreaElement | null>(null);
  const usersInputRef = useRef<HTMLInputElement | null>(null);
  const constraintsInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const template =
    SMART_PROMPT_TEMPLATES[category] ?? SMART_PROMPT_TEMPLATES.neutral;

  const placeholders = useMemo(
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

  const optionalFilledCount = useMemo(() => {
    let count = 0;
    if (targetUsers.trim().length > 0) count += 1;
    if (constraints.trim().length > 0) count += 1;
    if (desiredOutput.trim().length > 0) count += 1;
    return count;
  }, [targetUsers, constraints, desiredOutput]);

  const handleSelectCategory = (nextCat: SmartPromptCategoryId) => {
    setCategory(nextCat);
    onCategoryChange?.(nextCat);
  };

  const handleLoadExample = () => {
    const t = SMART_PROMPT_TEMPLATES[category] ?? SMART_PROMPT_TEMPLATES.neutral;
    setBrief(lang === 'en' ? t.exampleBriefEn : t.exampleBriefId);
    setTargetUsers(lang === 'en' ? t.exampleUsersEn : t.exampleUsersId);
    setConstraints(
      lang === 'en' ? t.exampleConstraintsEn : t.exampleConstraintsId
    );
    setDesiredOutput(lang === 'en' ? t.exampleOutputEn : t.exampleOutputId);
    setShowOptionalDetails(true);
    onShowToast(
      lang === 'en'
        ? 'Example filled in! Review and edit it to match your real need.'
        : 'Contoh isian dimasukkan. Silakan ubah sesuai kebutuhan aslimu.'
    );
  };

  const handleClear = () => {
    setBrief('');
    setTargetUsers('');
    setConstraints('');
    setDesiredOutput('');
    setHasCopiedOnce(false);
    onShowToast(
      lang === 'en' ? 'Form cleared.' : 'Isian formulir dikosongkan.'
    );
  };

  const handleJumpToMissingField = (
    fieldKey?: 'brief' | 'targetUsers' | 'constraints'
  ) => {
    if (!fieldKey) return;
    if (fieldKey === 'targetUsers' || fieldKey === 'constraints') {
      setShowOptionalDetails(true);
    }
    setHighlightedField(fieldKey);
    window.setTimeout(() => {
      const target =
        fieldKey === 'brief'
          ? briefInputRef.current
          : fieldKey === 'targetUsers'
            ? usersInputRef.current
            : constraintsInputRef.current;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus();
      }
    }, 60);
    window.setTimeout(() => setHighlightedField(null), 1600);
  };

  const renderHighlightedPromptText = (text: string) => {
    const tokens = tokenizeSmartPromptText(text);
    return tokens.map((token, idx) =>
      token.type === 'missing' ? (
        <button
          key={`missing-${idx}`}
          type="button"
          data-testid="smart-missing-token"
          data-missing-field={token.fieldKey}
          onClick={() => handleJumpToMissingField(token.fieldKey)}
          title={
            lang === 'en'
              ? 'Click to fill this detail in the form above'
              : 'Klik untuk mengisi detail ini pada formulir di atas'
          }
          className="inline rounded bg-amber-100/95 px-1.5 py-0.5 text-left font-semibold text-amber-900 ring-1 ring-amber-300/80 transition-colors hover:bg-amber-200/80 cursor-pointer dark:bg-amber-900/45 dark:text-amber-200 dark:ring-amber-600/50 dark:hover:bg-amber-800/55"
        >
          {token.content}
        </button>
      ) : (
        <span key={`txt-${idx}`}>{token.content}</span>
      )
    );
  };

  const totalMissingTokens = useMemo(
    () => countMissingSmartPromptTokens(output.compiledPrompt),
    [output.compiledPrompt]
  );

  const handleCopyCompiled = async () => {
    const text = output.compiledPrompt;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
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
      onShowToast(
        output.completeness.isAmbiguous
          ? lang === 'en'
            ? 'Instruction copied! Remember to review any highlighted placeholders before pasting into your AI app.'
            : 'Instruksi disalin! Periksa bagian yang masih kosong sebelum menempel ke aplikasi AI.'
          : lang === 'en'
            ? 'Instruction copied! Paste it into your preferred external AI app.'
            : 'Instruksi berhasil disalin! Tempelkan ke aplikasi AI pilihanmu.',
        output.completeness.isAmbiguous ? 'amber' : 'default'
      );
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      onShowToast(
        lang === 'en'
          ? 'Could not copy automatically. Select and copy the text manually.'
          : 'Gagal menyalin otomatis. Pilih dan salin teks secara manual.',
        'amber'
      );
    }
  };

  const postCopyDomain =
    category === 'vibe-coding'
      ? 'coding'
      : category === 'automation-n8n'
        ? 'automation'
        : category === 'finance'
          ? 'spreadsheet'
          : category === 'video-production'
            ? 'video'
            : 'general';

  return (
    <div className="space-y-6" data-testid="smart-prompt-composer">
      {/* Explicit Deterministic Local Compilation Notice */}
      <div
        data-testid="smart-prompt-deterministic-notice"
        className="flex items-start gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]"
      >
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'Compiled locally from your input — not generated by external AI.'
              : 'Disusun langsung dari isianmu di browser — bukan dihasilkan oleh AI eksternal.'}
          </strong>{' '}
          {lang === 'en'
            ? 'PolaAI arranges your answers deterministically into 6 clear sections without inventing facts. Paste the result into ChatGPT, Claude, Gemini, or another AI app to run it.'
            : 'PolaAI merapikan jawabanmu secara deterministik ke dalam 6 bagian tanpa mengarang data. Setelah disalin, tempelkan ke ChatGPT, Claude, Gemini, atau aplikasi AI lain untuk dijalankan.'}
        </p>
      </div>

      {/* Step 1: Primary Entry Point (TASK prioritized first, then ROLE domain) */}
      <section
        aria-label={
          lang === 'en' ? 'Step 1: Main need and AI role' : 'Langkah 1: Kebutuhan utama dan peran AI'
        }
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
              TASK
            </span>
            <label
              htmlFor="smart-prompt-brief-input"
              className="mt-1.5 block text-[18px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[20px]"
            >
              {SMART_PROMPT_PLAIN_LABELS.TASK.question[lang]}
              <span className="ml-1 text-rose-500" aria-hidden="true">
                *
              </span>
            </label>
            <p className="mt-1 text-[13px] text-[var(--v2-text-secondary)]">
              {SMART_PROMPT_PLAIN_LABELS.TASK.shortHint[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="smart-load-example-btn"
              onClick={handleLoadExample}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-2 text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Fill Example' : 'Isi Contoh'}</span>
            </button>
            <button
              type="button"
              data-testid="smart-clear-btn"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-2 text-[13px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Reset' : 'Bersihkan'}</span>
            </button>
          </div>
        </div>

        <textarea
          id="smart-prompt-brief-input"
          ref={briefInputRef}
          data-testid="smart-prompt-brief-input"
          rows={3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder={placeholders.brief}
          className={`mt-3.5 w-full resize-y rounded-xl border bg-[var(--v2-bg)] px-4 py-3 text-[15px] leading-relaxed text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20 ${
            highlightedField === 'brief'
              ? 'border-amber-500 ring-2 ring-amber-400/50'
              : 'border-[var(--v2-border)]'
          }`}
        />

        {/* ROLE: Domain / Perspective Selector */}
        <div className="mt-6 border-t border-[var(--v2-border)] pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
              ROLE
            </span>
            <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {SMART_PROMPT_PLAIN_LABELS.ROLE.question[lang]}
            </h2>
          </div>
          <p className="mt-1 text-[13px] text-[var(--v2-text-secondary)]">
            {SMART_PROMPT_PLAIN_LABELS.ROLE.shortHint[lang]}
          </p>
          <p className="mt-0.5 text-[12px] text-[var(--v2-text-secondary)]/85">
            {lang === 'en' ? template.shortDescEn : template.shortDescId}
          </p>

          <div
            role="group"
            aria-label={SMART_PROMPT_PLAIN_LABELS.ROLE.question[lang]}
            className="mt-3 flex flex-wrap gap-2"
          >
            {SMART_PROMPT_CATEGORY_LIST.map((item) => {
              const active = item.id === category;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`smart-category-${item.id}`}
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(item.id)}
                  className={`rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--v2-action)] text-white'
                      : 'border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)]'
                  }`}
                >
                  {lang === 'en' ? item.labelEn : item.labelId}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Step 2: Progressive Disclosure for Optional Context, Stop Limits & Output Format */}
      <section
        aria-label={
          lang === 'en'
            ? 'Optional details: context, limits, and output format'
            : 'Detail tambahan opsional: konteks, batasan, dan hasil'
        }
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]"
      >
        <button
          type="button"
          data-testid="smart-toggle-optional-btn"
          aria-expanded={showOptionalDetails}
          onClick={() => setShowOptionalDetails((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--v2-bg)]/60 cursor-pointer sm:px-7"
        >
          <div className="flex items-start gap-3">
            <SlidersHorizontal
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <div>
              <p className="text-[15px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'Add context, limits, and desired output (optional)'
                  : 'Tambahkan konteks, batasan, dan format hasil (opsional)'}
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--v2-text-secondary)]">
                {optionalFilledCount > 0
                  ? lang === 'en'
                    ? `${optionalFilledCount} of 3 optional details filled`
                    : `${optionalFilledCount} dari 3 detail tambahan sudah diisi`
                  : lang === 'en'
                    ? 'Leave blank if unsure—PolaAI will instruct the AI to ask clarifying questions first.'
                    : 'Boleh dikosongkan jika belum yakin—PolaAI otomatis meminta AI bertanya dulu sebelum menebak.'}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2.5 py-1 text-[12px] font-semibold text-[var(--v2-text-secondary)]">
            {showOptionalDetails
              ? lang === 'en'
                ? 'Hide'
                : 'Tutup'
              : lang === 'en'
                ? 'Open'
                : 'Buka'}
            {showOptionalDetails ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </button>

        {showOptionalDetails && (
          <div
            data-testid="smart-optional-fields-panel"
            className="space-y-5 border-t border-[var(--v2-border)] px-5 py-5 sm:px-7 sm:py-6"
          >
            {/* CONTEXT */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
                  CONTEXT
                </span>
                <label
                  htmlFor="smart-prompt-users-input"
                  className="text-[14px] font-semibold text-[var(--v2-text)]"
                >
                  {SMART_PROMPT_PLAIN_LABELS.CONTEXT.question[lang]}
                </label>
              </div>
              <p className="mt-1 text-[12px] text-[var(--v2-text-secondary)]">
                {SMART_PROMPT_PLAIN_LABELS.CONTEXT.shortHint[lang]}
              </p>
              <input
                id="smart-prompt-users-input"
                ref={usersInputRef}
                data-testid="smart-prompt-users-input"
                type="text"
                value={targetUsers}
                onChange={(e) => setTargetUsers(e.target.value)}
                placeholder={placeholders.targetUsers}
                className={`mt-2 w-full rounded-xl border bg-[var(--v2-bg)] px-3.5 py-2.5 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20 ${
                  highlightedField === 'targetUsers'
                    ? 'border-amber-500 ring-2 ring-amber-400/50'
                    : 'border-[var(--v2-border)]'
                }`}
              />
            </div>

            {/* STOP / Constraints */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
                  STOP
                </span>
                <label
                  htmlFor="smart-prompt-constraints-input"
                  className="text-[14px] font-semibold text-[var(--v2-text)]"
                >
                  {SMART_PROMPT_PLAIN_LABELS.STOP.question[lang]}
                </label>
              </div>
              <p className="mt-1 text-[12px] text-[var(--v2-text-secondary)]">
                {SMART_PROMPT_PLAIN_LABELS.STOP.shortHint[lang]}
              </p>
              <input
                id="smart-prompt-constraints-input"
                ref={constraintsInputRef}
                data-testid="smart-prompt-constraints-input"
                type="text"
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder={placeholders.constraints}
                className={`mt-2 w-full rounded-xl border bg-[var(--v2-bg)] px-3.5 py-2.5 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20 ${
                  highlightedField === 'constraints'
                    ? 'border-amber-500 ring-2 ring-amber-400/50'
                    : 'border-[var(--v2-border)]'
                }`}
              />
            </div>

            {/* OUTPUT */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
                  OUTPUT
                </span>
                <label
                  htmlFor="smart-prompt-output-input"
                  className="text-[14px] font-semibold text-[var(--v2-text)]"
                >
                  {SMART_PROMPT_PLAIN_LABELS.OUTPUT.question[lang]}
                </label>
              </div>
              <p className="mt-1 text-[12px] text-[var(--v2-text-secondary)]">
                {SMART_PROMPT_PLAIN_LABELS.OUTPUT.shortHint[lang]}
              </p>
              <input
                id="smart-prompt-output-input"
                data-testid="smart-prompt-output-input"
                type="text"
                value={desiredOutput}
                onChange={(e) => setDesiredOutput(e.target.value)}
                placeholder={placeholders.desiredOutput}
                className="mt-2 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
              />
            </div>

            {/* REASONING automatic transparency note */}
            <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3 text-[13px] text-[var(--v2-text-secondary)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-brand)]">
                  REASONING
                </span>
                <span className="font-semibold text-[var(--v2-text)]">
                  {SMART_PROMPT_PLAIN_LABELS.REASONING.question[lang]}
                </span>
              </div>
              <p className="mt-1 text-[12px] leading-relaxed">
                {SMART_PROMPT_PLAIN_LABELS.REASONING.shortHint[lang]}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Rule-Based Completeness Indicator (Explicitly NOT an AI Quality Score) */}
      <section
        aria-label={
          lang === 'en'
            ? 'Form completeness check'
            : 'Indikator kelengkapan formulir'
        }
        data-testid="smart-completeness-card"
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[14px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? `Form completeness: ${output.completeness.passedCount}/${output.completeness.totalCount} items (${output.completeness.percent}%)`
                : `Kelengkapan isian formulir: ${output.completeness.passedCount}/${output.completeness.totalCount} bagian (${output.completeness.percent}%)`}
            </p>
            <p className="mt-0.5 text-[12px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Rule-based checklist of filled form fields — not an AI quality score.'
                : 'Pengecekan berbasis aturan isian formulir, bukan penilaian kualitas dari AI.'}
            </p>
          </div>

          <button
            type="button"
            aria-expanded={showRulesChecklist}
            onClick={() => setShowRulesChecklist((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
          >
            <span>
              {showRulesChecklist
                ? lang === 'en'
                  ? 'Hide checklist'
                  : 'Tutup rincian'
                : lang === 'en'
                  ? 'See checklist'
                  : 'Lihat rincian'}
            </span>
            {showRulesChecklist ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--v2-bg)]">
          <div
            className="h-full rounded-full bg-[var(--v2-action)] transition-all duration-300"
            style={{ width: `${output.completeness.percent}%` }}
          />
        </div>

        {showRulesChecklist && (
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {output.completeness.rules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-start gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-2.5 text-[12px]"
              >
                {rule.passed ? (
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-text-secondary)]/50"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <p className="font-semibold text-[var(--v2-text)]">
                    {lang === 'en' ? rule.labelEn : rule.labelId}
                  </p>
                  {!rule.passed && (
                    <p className="mt-0.5 text-[var(--v2-text-secondary)]">
                      {lang === 'en' ? rule.hintEn : rule.hintId}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {output.usedNeutralFallback && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300/60 bg-amber-50/75 px-3.5 py-2.5 text-[12px] text-amber-950 dark:border-amber-700/45 dark:bg-amber-950/30 dark:text-amber-200">
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <p>
              {lang === 'en'
                ? 'Safe Neutral Mode active: because the main task is empty or set to Neutral, the instruction tells the external AI to ask clarifying questions first without assuming details.'
                : 'Mode Netral Aman aktif: karena kebutuhan utama belum diisi atau kategori Netral dipilih, instruksi akan meminta AI eksternal bertanya dulu tanpa mengarang detail.'}
            </p>
          </div>
        )}
      </section>

      {/* Step 3: Compiled Instruction Output & Primary CTA */}
      <section
        aria-label={
          lang === 'en'
            ? 'Compiled AI instruction'
            : 'Hasil instruksi AI siap salin'
        }
        className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Your Ready-to-Copy Instruction'
                : 'Hasil Instruksi Siap Salin'}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--v2-text-secondary)]">
              {totalMissingTokens > 0
                ? lang === 'en'
                  ? `${totalMissingTokens} detail(s) still empty (highlighted in amber) — click to fill them, or paste as-is so the AI asks clarifying questions first.`
                  : `${totalMissingTokens} bagian masih kosong (ditandai kuning) — klik untuk melengkapi, atau salin apa adanya agar AI bertanya klarifikasi lebih dulu.`
                : lang === 'en'
                  ? 'Form fields are filled. Review the text, paste it into your external AI app, and verify the AI output.'
                  : 'Kolom formulir sudah terisi. Periksa kembali teksnya, tempel ke aplikasi AI eksternal, lalu cek hasil dari AI.'}
            </p>
          </div>

          <button
            type="button"
            data-testid="smart-copy-compiled-btn"
            onClick={handleCopyCompiled}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {copied
                ? lang === 'en'
                  ? 'Instruction Copied!'
                  : 'Instruksi Disalin!'
                : lang === 'en'
                  ? 'Copy Instruction'
                  : 'Salin Instruksi'}
            </span>
          </button>
        </div>

        {/* Compiled Prompt Monospace Box */}
        <pre
          data-testid="smart-compiled-prompt-output"
          className="mt-4 max-h-[420px] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4 font-mono text-[13px] leading-relaxed text-[var(--v2-text)]"
        >
          {renderHighlightedPromptText(output.compiledPrompt)}
        </pre>

        {/* Post-copy explanation: must be pasted into an external AI app */}
        <div className="mt-4">
          <PostCopyNextSteps
            lang={lang}
            visible={hasCopiedOnce}
            domain={postCopyDomain}
            workflowMode="single-agent"
          />
        </div>

        {/* Inspectable 6-Part Technical Structure (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) */}
        <div className="mt-6 border-t border-[var(--v2-border)] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'Inspect the 6 Instruction Parts'
                  : 'Lihat Struktur 6 Bagian Instruksi'}
              </h3>
              <p className="mt-0.5 text-[12px] text-[var(--v2-text-secondary)]">
                {lang === 'en'
                  ? 'Each technical section maps directly to a simple question so you can review how the instruction works.'
                  : 'Setiap bagian teknis terhubung dengan pertanyaan sederhana agar kamu memahami isi instruksi sebelum dipakai.'}
              </p>
            </div>
            <button
              type="button"
              data-testid="smart-toggle-anatomy-btn"
              aria-expanded={showAnatomyBreakdown}
              onClick={() => setShowAnatomyBreakdown((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2 text-[13px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
            >
              <span>
                {showAnatomyBreakdown
                  ? lang === 'en'
                    ? 'Hide 6 Parts'
                    : 'Sembunyikan 6 Bagian'
                  : lang === 'en'
                    ? 'Show 6 Parts'
                    : 'Tampilkan 6 Bagian'}
              </span>
              {showAnatomyBreakdown ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Always-visible compact 6-part overview chips so all 6 labels are immediately transparent */}
          {!showAnatomyBreakdown && (
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SMART_SECTION_ORDER.map((key) => {
                const plain = SMART_PROMPT_PLAIN_LABELS[key];
                const sectionData = output.sections.find((s) => s.key === key);
                const missing = sectionData
                  ? hasMissingSmartPromptTokens(sectionData.content)
                  : false;
                return (
                  <button
                    key={key}
                    type="button"
                    data-testid={`smart-section-pill-${key.toLowerCase()}`}
                    onClick={() => setShowAnatomyBreakdown(true)}
                    className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-3 text-left transition-colors hover:border-[var(--v2-action)]/45 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                        {key}
                      </span>
                      {missing && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                          {lang === 'en' ? 'Optional empty' : 'Belum diisi'}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[13px] font-medium text-[var(--v2-text)]">
                      {plain.question[lang]}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {/* Full 6-Part Inspectable Cards */}
          {showAnatomyBreakdown && (
            <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {output.sections.map((section) => {
                const plain = SMART_PROMPT_PLAIN_LABELS[section.key];
                const sectionHasMissing = hasMissingSmartPromptTokens(
                  section.content
                );
                return (
                  <article
                    key={section.key}
                    data-testid={`smart-section-card-${section.key.toLowerCase()}`}
                    className={`rounded-xl border p-4 ${
                      sectionHasMissing
                        ? 'border-amber-300/70 bg-amber-50/40 dark:border-amber-700/40 dark:bg-amber-950/15'
                        : 'border-[var(--v2-border)] bg-[var(--v2-bg)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                        {section.key}
                      </span>
                      {sectionHasMissing && (
                        <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                          {lang === 'en' ? 'Needs input' : 'Perlu dilengkapi'}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 text-[14px] font-semibold text-[var(--v2-text)]">
                      {plain.question[lang]}
                    </h4>
                    <p className="mt-1 text-[12px] text-[var(--v2-text-secondary)]">
                      {lang === 'en' ? section.purposeEn : section.purposeId}
                    </p>
                    <pre className="mt-2.5 whitespace-pre-wrap break-words rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] p-3 font-mono text-[12px] leading-relaxed text-[var(--v2-text)]">
                      {renderHighlightedPromptText(section.content)}
                    </pre>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
