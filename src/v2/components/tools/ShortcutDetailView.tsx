import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Copy,
  Info,
} from 'lucide-react';
import type {
  AppLanguage,
  CategoryId,
  CheatShortcutDefinition,
  ToastTone,
} from '../../../types/playbook';
import type { AiShortcutEntry } from '../../../data/aiShortcuts/types';
import {
  AI_SHORTCUT_CATEGORIES,
  buildCopyableShortcutInstruction,
} from '../../../data/aiShortcuts';
import { getCategoryById, getGuideById } from '../../../data/playbooks';
import {
  localizePromptTemplate,
  translateGuideSummary,
  translateSubCategory,
} from '../../../i18n/catalogTranslationsEn';
import { appendCollaborationProtocol } from '../../../utils/collaborationProtocol';
import { getVisualGroupLabel } from '../../alatBantuPhase4Helpers';
import {
  resolveVerifiedVisualShortcutSample,
  resolveVisualShortcutModeComparison,
} from '../../visualShortcutAudit';
import { PostCopyNextSteps } from '../../../components/PostCopyNextSteps';

export type SelectedShortcutDetail =
  | { kind: 'text'; entry: AiShortcutEntry }
  | { kind: 'visual'; item: CheatShortcutDefinition };

interface ShortcutDetailViewProps {
  detail: SelectedShortcutDetail;
  lang: AppLanguage;
  onBack: () => void;
  onOpenPrompt: (
    subCategoryId: CategoryId,
    guideId: string,
    promptId: string
  ) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}

export function ShortcutDetailView({
  detail,
  lang,
  onBack,
  onOpenPrompt,
  onShowToast,
}: ShortcutDetailViewProps) {
  const [copiedMode, setCopiedMode] = useState<'full' | 'code' | 'master' | null>(
    null
  );
  const [hasCopied, setHasCopied] = useState(false);
  const [showFullMaster, setShowFullMaster] = useState(false);

  const visualContext = useMemo(() => {
    if (detail.kind !== 'visual') return null;
    const subCategory = getCategoryById(detail.item.subcategoryId);
    const guide = getGuideById(detail.item.subcategoryId, detail.item.guideId);
    const prompt = guide?.prompts.find((p) => p.id === detail.item.promptId);
    const { sample: visualSample, auditEntry: sampleAudit } =
      resolveVerifiedVisualShortcutSample(detail.item, guide);
    return { subCategory, guide, prompt, visualSample, sampleAudit };
  }, [detail]);

  const handleCopy = async (
    text: string,
    mode: 'full' | 'code' | 'master',
    codeLabel: string
  ) => {
    const ok = await copyText(text);
    setCopiedMode(mode);
    if (mode !== 'code') {
      setHasCopied(true);
    }
    if (ok) {
      if (mode === 'code') {
        onShowToast(
          lang === 'en'
            ? `Code ${codeLabel} copied. Add your context or text when pasting into your AI app.`
            : `Kode ${codeLabel} disalin. Sertakan teks atau konteks saat menempel di aplikasi AI.`
        );
      } else if (mode === 'master') {
        onShowToast(
          lang === 'en'
            ? `Full Master Prompt for ${codeLabel} copied!`
            : `Master Prompt lengkap untuk ${codeLabel} berhasil disalin!`
        );
      } else {
        onShowToast(
          lang === 'en'
            ? `Full instruction for ${codeLabel} copied! Paste it into your AI app.`
            : `Instruksi lengkap untuk ${codeLabel} berhasil disalin! Tempelkan ke aplikasi AI.`
        );
      }
    } else {
      onShowToast(
        lang === 'en'
          ? 'Could not copy automatically. Please copy the text manually.'
          : 'Gagal menyalin otomatis. Silakan salin teks secara manual.',
        'amber'
      );
    }
    window.setTimeout(() => {
      setCopiedMode((prev) => (prev === mode ? null : prev));
    }, 2000);
  };

  if (detail.kind === 'text') {
    const { entry } = detail;
    const catMeta = AI_SHORTCUT_CATEGORIES.find((c) => c.id === entry.category);
    const fullInstruction = buildCopyableShortcutInstruction(entry, lang);

    return (
      <div className="space-y-6" data-testid="shortcut-detail-view" data-shortcut-kind="text">
        <button
          type="button"
          data-testid="shortcut-detail-back-btn"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === 'en'
              ? 'Back to Shortcuts List'
              : 'Kembali ke Daftar Pintasan'}
          </span>
        </button>

        {/* Main Detail Card */}
        <article className="space-y-6 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-8">
          <header className="space-y-3 border-b border-[var(--v2-border)] pb-5">
            <div className="flex flex-wrap items-center gap-2">
              {catMeta && (
                <span className="rounded-lg bg-[var(--v2-soft-accent)] px-2.5 py-1 text-[12px] font-semibold text-[var(--v2-brand)]">
                  {catMeta.label[lang]}
                </span>
              )}
              {entry.kind === 'platform-capability' && (
                <span className="rounded-lg border border-amber-300/60 bg-amber-50/80 px-2.5 py-1 text-[12px] font-semibold text-amber-900 dark:border-amber-700/40 dark:bg-amber-950/30 dark:text-amber-200">
                  {lang === 'en' ? 'Platform-specific' : 'Khusus platform'}
                </span>
              )}
            </div>

            <h2 className="text-[24px] font-bold leading-snug tracking-[-0.02em] text-[var(--v2-text)] sm:text-[28px]">
              {entry.title[lang]}
            </h2>

            <p className="max-w-[66ch] text-[15px] leading-relaxed text-[var(--v2-text-secondary)]">
              {entry.description[lang]}
            </p>

            {/* Code + Aliases metadata */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[12px] font-semibold text-[var(--v2-text-secondary)]">
                {lang === 'en' ? 'Shortcut code:' : 'Kode pintasan:'}
              </span>
              <code
                data-testid="shortcut-detail-code"
                className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2.5 py-1 font-mono text-[13px] font-semibold text-[var(--v2-brand)]"
              >
                {entry.code}
              </code>
              {entry.aliases.map((alias) => (
                <code
                  key={alias}
                  className="rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2 py-0.5 font-mono text-[12px] text-[var(--v2-text-secondary)]"
                >
                  {alias}
                </code>
              ))}
            </div>

            {/* Distinct Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-3">
              <button
                type="button"
                data-testid="detail-copy-full-btn"
                onClick={() => handleCopy(fullInstruction, 'full', entry.code)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
              >
                {copiedMode === 'full' ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copiedMode === 'full'
                    ? lang === 'en'
                      ? 'Instruction Copied!'
                      : 'Instruksi Disalin!'
                    : lang === 'en'
                      ? 'Copy Full Instruction'
                      : 'Salin Instruksi Lengkap'}
                </span>
              </button>

              <button
                type="button"
                data-testid="detail-copy-code-btn"
                onClick={() => handleCopy(entry.code, 'code', entry.code)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
              >
                {copiedMode === 'code' ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copiedMode === 'code'
                    ? lang === 'en'
                      ? 'Code Copied'
                      : 'Kode Disalin'
                    : lang === 'en'
                      ? 'Copy Code'
                      : 'Salin Kode'}
                </span>
              </button>
            </div>
          </header>

          {hasCopied && (
            <PostCopyNextSteps
              lang={lang}
              visible
              domain="general"
              workflowMode="single-agent"
              compact
            />
          )}

          {/* Full Instruction Block */}
          <section className="space-y-2">
            <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Full Ready-to-Use Instruction'
                : 'Instruksi Lengkap Siap Pakai'}
            </h3>
            <pre
              data-testid="shortcut-detail-instruction"
              className="whitespace-pre-wrap break-words rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4 font-mono text-[13px] leading-relaxed text-[var(--v2-text)]"
            >
              {fullInstruction}
            </pre>
          </section>

          {/* Structured Context Details (Strictly Existing Metadata) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <h3 className="text-[13px] font-semibold text-[var(--v2-brand)]">
                {lang === 'en' ? 'When to use' : 'Kapan digunakan'}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--v2-text)]">
                {entry.whenToUse[lang]}
              </p>
            </section>

            <section className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <h3 className="text-[13px] font-semibold text-[var(--v2-brand)]">
                {lang === 'en' ? 'What to prepare' : 'Yang perlu disiapkan'}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--v2-text)]">
                {entry.whatToPrepare[lang]}
              </p>
            </section>

            <section className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <h3 className="text-[13px] font-semibold text-[var(--v2-brand)]">
                {lang === 'en'
                  ? 'How to run in your AI app'
                  : 'Cara menjalankan di aplikasi AI'}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--v2-text)]">
                {entry.howToRun[lang]}
              </p>
            </section>

            <section className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <h3 className="text-[13px] font-semibold text-[var(--v2-brand)]">
                {lang === 'en'
                  ? 'Relevant AI platforms & tools'
                  : 'Platform / aplikasi AI relevan'}
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {entry.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--v2-text)]"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Limitations & Honest Non-Native Command Disclaimer */}
          <section className="space-y-2.5 rounded-xl border border-amber-300/60 bg-amber-50/75 p-4 text-[13px] leading-relaxed text-amber-950 dark:border-amber-700/40 dark:bg-amber-950/25 dark:text-amber-100">
            <h3 className="flex items-center gap-2 font-semibold">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <span>
                {lang === 'en'
                  ? 'Usage limitations & honest note'
                  : 'Batasan penggunaan & catatan jujur'}
              </span>
            </h3>
            <p>{entry.limitations[lang]}</p>
            <p className="text-[12px] opacity-90">
              {lang === 'en'
                ? 'Note: Shortcut codes are NOT universal built-in commands across all AI apps. Always copy the full instruction and include your own text or context.'
                : 'Catatan: Kode pintasan BUKAN perintah bawaan universal di semua aplikasi AI. Selalu salin instruksi lengkapnya dan sertakan teks atau konteks aslimu.'}
            </p>
            {entry.sources.length > 0 && (
              <p className="border-t border-amber-300/50 pt-2 text-[12px] opacity-85 dark:border-amber-700/40">
                {lang === 'en' ? 'Reference source:' : 'Sumber referensi:'}{' '}
                {entry.sources
                  .map(
                    (s) => `${s.sourceShort} (${s.originalCode}, hal. ${s.page})`
                  )
                  .join(' · ')}
              </p>
            )}
          </section>
        </article>
      </div>
    );
  }

  // Visual Shortcut Detail View
  const { item } = detail;
  const title = lang === 'en' ? item.titleEn : item.title;
  const summary = lang === 'en' ? item.summaryEn : item.summary;
  const shortPrompt = lang === 'en' ? item.shortPromptEn : item.shortPrompt;
  const howToUse = lang === 'en' ? item.howToUseEn : item.howToUse;
  const photoReq =
    lang === 'en' ? item.photoRequirementsEn : item.photoRequirements;
  const exampleInput = lang === 'en' ? item.exampleInputEn : item.exampleInput;
  const caution = lang === 'en' ? item.cautionEn : item.caution;

  const linkedSub = visualContext?.subCategory;
  const linkedGuide = visualContext?.guide;
  const linkedPrompt = visualContext?.prompt;
  const visualSample = visualContext?.visualSample ?? null;
  const sampleAudit = visualContext?.sampleAudit ?? null;
  const modeComparison = resolveVisualShortcutModeComparison(
    item,
    linkedPrompt,
    lang
  );
  const needsPhotoUpload = item.code !== '/HANDWRITER';
  const fullMasterPrompt = linkedPrompt
    ? appendCollaborationProtocol(
        localizePromptTemplate(linkedPrompt, lang),
        lang
      )
    : null;

  return (
    <div className="space-y-6" data-testid="shortcut-detail-view" data-shortcut-kind="visual">
      <button
        type="button"
        data-testid="shortcut-detail-back-btn"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>
          {lang === 'en'
            ? 'Back to Shortcuts List'
            : 'Kembali ke Daftar Pintasan'}
        </span>
      </button>

      <article className="space-y-6 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-8">
        <header className="space-y-3 border-b border-[var(--v2-border)] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[var(--v2-soft-accent)] px-2.5 py-1 text-[12px] font-semibold text-[var(--v2-brand)]">
              {getVisualGroupLabel(item.group, lang)}
            </span>
          </div>

          <h2 className="text-[24px] font-bold leading-snug tracking-[-0.02em] text-[var(--v2-text)] sm:text-[28px]">
            {title}
          </h2>

          <p className="max-w-[66ch] text-[15px] leading-relaxed text-[var(--v2-text-secondary)]">
            {summary}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[12px] font-semibold text-[var(--v2-text-secondary)]">
              {lang === 'en' ? 'PolaAI visual code:' : 'Kode pintasan visual:'}
            </span>
            <code
              data-testid="shortcut-detail-code"
              className="rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2.5 py-1 font-mono text-[13px] font-semibold text-[var(--v2-brand)]"
            >
              {item.code}
            </code>
          </div>

          {/* Distinct Actions: Short Direct Prompt, Code, and Master Prompt in Guide */}
          <div className="flex flex-wrap items-center gap-2.5 pt-3">
            <button
              type="button"
              data-testid="detail-copy-full-btn"
              onClick={() => handleCopy(shortPrompt, 'full', item.code)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
            >
              {copiedMode === 'full' ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copiedMode === 'full'
                  ? lang === 'en'
                    ? 'Short Instruction Copied!'
                    : 'Instruksi Singkat Disalin!'
                  : modeComparison.shortPromptMode.primaryCtaLabel}
              </span>
            </button>

            <button
              type="button"
              data-testid="detail-copy-code-btn"
              onClick={() => handleCopy(item.code, 'code', item.code)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
            >
              {copiedMode === 'code' ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copiedMode === 'code'
                  ? lang === 'en'
                    ? 'Code Copied'
                    : 'Kode Disalin'
                  : lang === 'en'
                    ? 'Copy Code'
                    : 'Salin Kode'}
              </span>
            </button>

            {linkedGuide && linkedPrompt && (
              <button
                type="button"
                data-testid="detail-open-in-guide-btn"
                onClick={() =>
                  onOpenPrompt(item.subcategoryId, item.guideId, item.promptId)
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--v2-action)]/45 bg-[var(--v2-soft-accent)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer"
              >
                <span>{modeComparison.masterPromptMode.guideCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </header>

        {hasCopied && (
          <PostCopyNextSteps
            lang={lang}
            visible
            domain="image"
            workflowMode="single-agent"
            compact
          />
        )}

        {/* Short Prompt vs Master Prompt Clear Functional Distinction */}
        <section
          data-testid="shortcut-mode-comparison"
          className="grid grid-cols-1 gap-3 md:grid-cols-2"
          aria-label={
            lang === 'en'
              ? 'Difference between Short Instruction and Master Prompt'
              : 'Perbedaan Instruksi Singkat dan Master Prompt'
          }
        >
          <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4 text-[13px]">
            <p className="font-semibold text-[var(--v2-brand)]">
              {modeComparison.shortPromptMode.label}
            </p>
            <p className="mt-1.5 leading-relaxed text-[var(--v2-text-secondary)]">
              {modeComparison.shortPromptMode.purpose}
            </p>
            <dl className="mt-2.5 space-y-1 text-[12px]">
              <div>
                <dt className="inline font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Paste into: ' : 'Tempel ke: '}
                </dt>
                <dd className="inline text-[var(--v2-text-secondary)]">
                  {modeComparison.shortPromptMode.targetAiApp}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Actual output: ' : 'Output aktual: '}
                </dt>
                <dd className="inline text-[var(--v2-text-secondary)]">
                  {modeComparison.shortPromptMode.actualOutput}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4 text-[13px]">
            <p className="font-semibold text-[var(--v2-brand)]">
              {modeComparison.masterPromptMode.label}
            </p>
            <p className="mt-1.5 leading-relaxed text-[var(--v2-text-secondary)]">
              {modeComparison.masterPromptMode.purpose}
            </p>
            <dl className="mt-2.5 space-y-1 text-[12px]">
              <div>
                <dt className="inline font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Paste into: ' : 'Tempel ke: '}
                </dt>
                <dd className="inline text-[var(--v2-text-secondary)]">
                  {modeComparison.masterPromptMode.targetAiApp}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'Actual output: ' : 'Output aktual: '}
                </dt>
                <dd className="inline text-[var(--v2-text-secondary)]">
                  {modeComparison.masterPromptMode.actualOutput}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Ready-to-Use Short Instruction */}
        <section className="space-y-2">
          <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'Short Instruction (Direct to Image AI)'
              : 'Instruksi Singkat (Langsung ke AI Gambar)'}
          </h3>
          <pre
            data-testid="shortcut-detail-instruction"
            className="whitespace-pre-wrap break-words rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4 font-mono text-[13px] leading-relaxed text-[var(--v2-text)]"
          >
            {shortPrompt}
          </pre>
        </section>

        {/* Practical Context Details (Unified hairline layout — reduces nested card clutter) */}
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[var(--v2-border)] pt-5 md:grid-cols-2">
          <div>
            <dt className="text-[12.5px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en' ? 'How to use' : 'Kapan & cara digunakan'}
            </dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-[var(--v2-text)]">
              {howToUse}
            </dd>
          </div>

          <div>
            <dt className="text-[12.5px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en' ? 'Photo requirements' : 'Bahan foto yang disiapkan'}
            </dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-[var(--v2-text)]">
              {photoReq}
            </dd>
          </div>

          <div>
            <dt className="text-[12.5px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en' ? 'Usage example' : 'Contoh penggunaan'}
            </dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-[var(--v2-text)]">
              {exampleInput}
            </dd>
          </div>

          {linkedGuide && (
            <div>
              <dt className="text-[12.5px] font-semibold text-[var(--v2-brand)]">
                {lang === 'en' ? 'Related Guide' : 'Panduan terkait'}
              </dt>
              <dd className="mt-1">
                <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                  {translateGuideSummary(linkedGuide, lang).title}
                </p>
                {linkedSub && (
                  <p className="mt-0.5 text-[12px] text-[var(--v2-text-secondary)]">
                    {translateSubCategory(linkedSub, lang).title}
                  </p>
                )}
                {linkedGuide.toolStack.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {linkedGuide.toolStack.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--v2-text-secondary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </dd>
            </div>
          )}
        </dl>

        {/* Full Linked Master Prompt (Expandable) */}
        {linkedPrompt && (
          <section className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Full Customizable Master Prompt'
                    : 'Template Master Prompt Lengkap'}
                </h3>
                <p className="mt-0.5 text-[12px] text-[var(--v2-text-secondary)]">
                  {linkedPrompt.title}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFullMaster((prev) => !prev)}
                  aria-expanded={showFullMaster}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                >
                  <span>
                    {showFullMaster
                      ? lang === 'en'
                        ? 'Hide'
                        : 'Tutup'
                      : lang === 'en'
                        ? 'Inspect Full Prompt'
                        : 'Lihat Template Lengkap'}
                  </span>
                  {showFullMaster ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {showFullMaster && fullMasterPrompt && (
              <div className="mt-3 space-y-3">
                <pre
                  data-testid="shortcut-full-master-prompt"
                  className="max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] p-3.5 font-mono text-[12px] leading-relaxed text-[var(--v2-text)]"
                >
                  {fullMasterPrompt}
                </pre>
                <button
                  type="button"
                  data-testid="shortcut-copy-master-btn"
                  onClick={() =>
                    handleCopy(fullMasterPrompt, 'master', item.code)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-brand)] hover:border-[var(--v2-action)]/50 cursor-pointer"
                >
                  {copiedMode === 'master' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedMode === 'master'
                      ? lang === 'en'
                        ? 'Master Prompt Copied'
                        : 'Master Prompt Disalin'
                      : modeComparison.masterPromptMode.copyTemplateCtaLabel}
                  </span>
                </button>
              </div>
            )}
          </section>
        )}

        {/* Strictly Verified Shortcut-Specific Sample ONLY — never falls back to unrelated guide samples */}
        {visualSample?.beforeAfter ? (
          <section
            data-testid="shortcut-verified-sample"
            className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'Verified visual sample for this shortcut'
                  : 'Contoh visual terverifikasi untuk pintasan ini'}
              </h3>
              <span className="text-[12px] text-[var(--v2-text-secondary)]">
                {visualSample.title}
              </span>
            </div>
            <div className="mt-3 overflow-hidden rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)]">
              <img
                src={visualSample.beforeAfter.imageUrl}
                alt={visualSample.beforeAfter.imageAlt}
                loading="lazy"
                className="h-48 w-full object-cover"
              />
              <p className="px-3.5 py-2 text-[12px] text-[var(--v2-text-secondary)]">
                {visualSample.beforeAfter.afterCaption}
              </p>
            </div>
          </section>
        ) : (
          <section
            data-testid="shortcut-no-specific-sample-note"
            className="flex items-start gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'No shortcut-specific visual sample yet: '
                  : 'Belum ada contoh visual khusus untuk pintasan ini: '}
              </strong>
              {sampleAudit
                ? lang === 'en'
                  ? sampleAudit.auditReasonEn
                  : sampleAudit.auditReasonId
                : lang === 'en'
                  ? 'PolaAI avoids showing unrelated images from other effects.'
                  : 'PolaAI tidak menampilkan gambar efek lain yang tidak relevan.'}
            </p>
          </section>
        )}

        {/* Caution & Honest Non-Native Command Disclaimer */}
        <section className="space-y-2 rounded-xl border border-amber-300/60 bg-amber-50/75 p-4 text-[13px] leading-relaxed text-amber-950 dark:border-amber-700/40 dark:bg-amber-950/25 dark:text-amber-100">
          <h3 className="flex items-center gap-2 font-semibold">
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <span>
              {lang === 'en'
                ? 'Limitations & important note'
                : 'Batasan penggunaan & catatan penting'}
            </span>
          </h3>
          <p>{caution}</p>
          <p className="flex items-start gap-1.5 pt-1 text-[12px] opacity-90">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? needsPhotoUpload
                  ? `Note: ${item.code} is a PolaAI shortcut label, NOT a universal built-in command in external AI apps. Paste the instruction above along with your photo.`
                  : `Note: ${item.code} is a PolaAI shortcut label, NOT a universal built-in command in external AI apps. Paste the instruction above into your AI image generator.`
                : needsPhotoUpload
                  ? `Catatan: ${item.code} adalah nama pintasan di PolaAI, BUKAN perintah bawaan universal di aplikasi AI eksternal. Tempelkan instruksi di atas bersama foto unggahanmu.`
                  : `Catatan: ${item.code} adalah nama pintasan di PolaAI, BUKAN perintah bawaan universal di aplikasi AI eksternal. Tempelkan instruksi di atas ke AI generator gambarmu.`}
            </span>
          </p>
        </section>
      </article>
    </div>
  );
}
