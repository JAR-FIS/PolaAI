import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  Search,
} from 'lucide-react';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider';
import {
  localizePromptTemplate,
  translateDifficulty,
  translateEstimatedTime,
  translateGuideSummary,
  translatePathway,
  translateSample,
  translateToolLabel,
} from '../../i18n/catalogTranslationsEn';
import { appendCollaborationProtocol } from '../../utils/collaborationProtocol';
import type { AppLanguage } from '../../types/playbook';
import {
  getV2GuidePreviewCases,
  type V2GuidePreviewCase,
} from '../navigationMap';

interface V2GuideDirectionPreviewProps {
  lang: AppLanguage;
  initialCaseId?: string;
  onOpenBaselineHash: (hash: string) => void;
}

export function V2GuideDirectionPreview({
  lang,
  initialCaseId,
  onOpenBaselineHash,
}: V2GuideDirectionPreviewProps) {
  const cases = useMemo(() => getV2GuidePreviewCases(), []);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(() => {
    if (initialCaseId && cases.some((c) => c.id === initialCaseId)) {
      return initialCaseId;
    }
    return cases[0]?.id ?? 'with-sample-many-prompts';
  });

  const activeCase: V2GuidePreviewCase | undefined = useMemo(
    () => cases.find((c) => c.id === selectedCaseId) ?? cases[0],
    [cases, selectedCaseId]
  );

  const [selectedPathwayByGuide, setSelectedPathwayByGuide] = useState<
    Record<string, string>
  >({});
  const [selectedPromptByGuide, setSelectedPromptByGuide] = useState<
    Record<string, string>
  >({});
  const [promptDrawerOpen, setPromptDrawerOpen] = useState(false);
  const [promptFilter, setPromptFilter] = useState('');
  const [sampleOpen, setSampleOpen] = useState(true);
  const [selectedSampleIdxByGuide, setSelectedSampleIdxByGuide] = useState<
    Record<string, number>
  >({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkedStepsByGuide, setCheckedStepsByGuide] = useState<
    Record<string, number[]>
  >({});

  if (!activeCase) return null;

  const { guide, category } = activeCase;
  const localizedGuide = translateGuideSummary(guide, lang);
  const hasSamples = guide.samples.length > 0;
  const activeSampleIdx = selectedSampleIdxByGuide[guide.id] ?? 0;
  const activeSample = hasSamples
    ? (guide.samples[activeSampleIdx] ?? guide.samples[0])
    : null;

  const activePathway =
    guide.pathways && guide.pathways.length > 0
      ? (guide.pathways.find(
          (p) => p.id === selectedPathwayByGuide[guide.id]
        ) ?? guide.pathways[0])
      : null;

  const activeSteps = activePathway
    ? activePathway.workflowSteps
    : guide.workflowSteps;
  const activeTools = activePathway ? activePathway.toolStack : guide.toolStack;

  const activePromptId =
    selectedPromptByGuide[guide.id] ??
    guide.prompts.find((p) => p.kind === 'kickoff')?.id ??
    guide.prompts[0]?.id;

  const activePrompt =
    guide.prompts.find((p) => p.id === activePromptId) ?? guide.prompts[0];
  const activePromptFinalText = activePrompt
    ? appendCollaborationProtocol(
        localizePromptTemplate(activePrompt, lang),
        lang
      )
    : '';
  const activePromptIndex = Math.max(
    0,
    guide.prompts.findIndex((p) => p.id === activePrompt?.id)
  );

  const filteredPrompts = guide.prompts.filter((p) => {
    const q = promptFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.intent.toLowerCase().includes(q) ||
      (p.keywords ?? []).some((kw) => kw.toLowerCase().includes(q))
    );
  });

  const checkedSteps = checkedStepsByGuide[guide.id] ?? [];

  const handleToggleStep = (stepNumber: number) => {
    setCheckedStepsByGuide((prev) => {
      const current = prev[guide.id] ?? [];
      const next = current.includes(stepNumber)
        ? current.filter((n) => n !== stepNumber)
        : [...current, stepNumber];
      return { ...prev, [guide.id]: next };
    });
  };

  const handleCopyPrompt = async (template: string, id: string) => {
    try {
      await navigator.clipboard?.writeText(template);
    } catch {
      // Fallback ignored in preview
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSwitchCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setPromptDrawerOpen(false);
    setPromptFilter('');
    setSampleOpen(true);
  };

  return (
    <main className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Phase 1 Direction Header + Interactive Scenario Switcher */}
      <section
        aria-labelledby="v2-guide-preview-title"
        className="mx-auto max-w-[820px]"
      >
        <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
          {lang === 'id'
            ? 'Pratinjau Arah Layout Halaman Panduan'
            : 'Guide Page Layout Direction Preview'}
        </p>
        <h1
          id="v2-guide-preview-title"
          className="mt-2 text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[34px]"
        >
          {lang === 'id'
            ? 'Satu kolom terpusat, contoh output opsional, dan satu instruksi aktif.'
            : 'One centered column, optional output preview, and one active prompt.'}
        </h1>
        <p className="mt-3 text-[16px] leading-[1.65] text-[var(--v2-text-secondary)]">
          {lang === 'id'
            ? 'Pilih skenario di bawah untuk melihat bagaimana layout v2.0 menyesuaikan panduan yang memiliki contoh output, tanpa contoh output, maupun panduan dengan lebih dari 10 prompt menggunakan data asli PolaAI.'
            : 'Switch scenarios below to see how the v2.0 layout adapts to guides with examples, without examples, and with over 10 prompts using real PolaAI data.'}
        </p>

        {/* Scenario Switcher */}
        <div
          role="tablist"
          aria-label={
            lang === 'id'
              ? 'Pilih skenario pratinjau panduan'
              : 'Select guide preview scenario'
          }
          className="mt-6 grid grid-cols-1 gap-2 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-1.5 sm:grid-cols-3"
        >
          {cases.map((item) => {
            const isSelected = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSwitchCase(item.id)}
                className={`min-h-[44px] rounded-xl px-3.5 py-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                  isSelected
                    ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                    : 'font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)]'
                }`}
              >
                {lang === 'id' ? item.labelId : item.labelEn}
              </button>
            );
          })}
        </div>

        <p
          data-testid="v2-guide-scenario-note"
          className="mt-3 text-[14px] text-[var(--v2-text-secondary)]"
        >
          {lang === 'id' ? activeCase.summaryId : activeCase.summaryEn}
        </p>
      </section>

      {/* Simulated v2.0 Centered Guide Canvas (No 3-Column Cramping) */}
      <article
        data-testid="v2-guide-canvas"
        data-has-samples={hasSamples ? 'true' : 'false'}
        className="mx-auto mt-8 max-w-[820px] rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-8 lg:p-10"
      >
        {/* Clean Breadcrumb + Compare Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--v2-border)] pb-4 text-[13px] text-[var(--v2-text-secondary)]">
          <nav aria-label="Breadcrumb">
            <span>{lang === 'id' ? 'Panduan' : 'Guides'}</span>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-[var(--v2-text)]">
              {category.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={() =>
              onOpenBaselineHash(
                `#/panduan/${encodeURIComponent(category.id)}/${encodeURIComponent(guide.id)}`
              )
            }
            className="inline-flex items-center gap-1 font-medium text-[var(--v2-brand)] hover:opacity-80"
          >
            <span>
              {lang === 'id' ? 'Buka versi v1.5.8' : 'Open v1.5.8 baseline'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Guide Summary Header */}
        <header className="mt-6">
          <p className="text-[13px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
            <span>{translateDifficulty(guide.difficulty, lang)}</span>
            <span aria-hidden="true"> · </span>
            <span>{translateEstimatedTime(guide.estimatedTime, lang)}</span>
            <span aria-hidden="true"> · </span>
            <span>
              {guide.prompts.length}{' '}
              {lang === 'id' ? 'instruksi' : 'prompts'}
            </span>
            {hasSamples && (
              <>
                <span aria-hidden="true"> · </span>
                <span>
                  {guide.samples.length}{' '}
                  {lang === 'id' ? 'contoh output' : 'example outputs'}
                </span>
              </>
            )}
          </p>

          <h2 className="mt-2.5 text-balance text-[24px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[30px]">
            {localizedGuide.title}
          </h2>

          <p className="mt-3 text-[16px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {localizedGuide.description}
          </p>

          {/* Tools needed as quiet inline list (no heavy badge row) */}
          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-[var(--v2-text-secondary)]">
            <span className="font-semibold text-[var(--v2-text)]">
              {lang === 'id' ? 'Alat AI yang dipakai:' : 'AI tools used:'}
            </span>
            <span>
              {activeTools
                .map((tool) => translateToolLabel(tool, lang))
                .join(' → ')}
            </span>
          </div>
        </header>

        {/* Optional Pathway Selector (only for multi-pathway guides) */}
        {guide.pathways && guide.pathways.length > 0 && activePathway && (
          <section
            aria-label={lang === 'id' ? 'Pilihan jalur kerja' : 'Workflow pathways'}
            className="mt-8 border-t border-[var(--v2-border)] pt-6"
          >
            <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'id'
                ? 'Pilih jalur kerja yang paling sesuai:'
                : 'Choose the workflow path that fits you best:'}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {guide.pathways.map((pathway) => {
                const isSelected = pathway.id === activePathway.id;
                const localizedPathway = translatePathway(pathway, lang);
                return (
                  <button
                    key={pathway.id}
                    type="button"
                    onClick={() =>
                      setSelectedPathwayByGuide((prev) => ({
                        ...prev,
                        [guide.id]: pathway.id,
                      }))
                    }
                    className={`rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                      isSelected
                        ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)]'
                        : 'border-[var(--v2-border)] bg-[var(--v2-bg)] hover:border-[var(--v2-action)]/40'
                    }`}
                  >
                    <p
                      className={`text-[14px] font-semibold ${
                        isSelected
                          ? 'text-[var(--v2-brand)]'
                          : 'text-[var(--v2-text)]'
                      }`}
                    >
                      {localizedPathway.label}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[13px] text-[var(--v2-text-secondary)]">
                      {localizedPathway.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Optional Example Output Block — STRICTLY OMITTED when guide.samples.length === 0 */}
        {hasSamples && activeSample && (
          <section
            data-testid="v2-optional-sample-section"
            aria-label={lang === 'id' ? 'Contoh output opsional' : 'Optional example output'}
            className="mt-8 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-semibold text-[var(--v2-text)]">
                  {lang === 'id'
                    ? 'Contoh hasil (opsional)'
                    : 'Example output (optional)'}
                </h3>
                <p className="text-[13px] text-[var(--v2-text-secondary)]">
                  {translateSample(activeSample, lang).title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {guide.samples.length > 1 && (
                  <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] p-1 text-[12px]">
                    {guide.samples.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() =>
                          setSelectedSampleIdxByGuide((prev) => ({
                            ...prev,
                            [guide.id]: idx,
                          }))
                        }
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                          idx === activeSampleIdx
                            ? 'bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                            : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                        }`}
                      >
                        {lang === 'id' ? `Contoh ${idx + 1}` : `Sample ${idx + 1}`}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSampleOpen((prev) => !prev)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 text-[13px] font-medium text-[var(--v2-text)] hover:border-[var(--v2-action)]/45"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {sampleOpen
                      ? lang === 'id'
                        ? 'Sembunyikan'
                        : 'Hide'
                      : lang === 'id'
                        ? 'Tampilkan'
                        : 'Show'}
                  </span>
                </button>
              </div>
            </div>

            {sampleOpen && (
              <div className="mt-4">
                {activeSample.previewType === 'before-after' &&
                activeSample.beforeAfter ? (
                  <BeforeAfterSlider config={activeSample.beforeAfter} />
                ) : (
                  <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 text-[14px] text-[var(--v2-text-secondary)]">
                    <p className="font-semibold text-[var(--v2-text)]">
                      {translateSample(activeSample, lang).title}
                    </p>
                    <p className="mt-1">
                      {translateSample(activeSample, lang).subtitle}
                    </p>
                    <p className="mt-2 text-[13px]">
                      {lang === 'id'
                        ? 'Media contoh lengkap (video/mockup interaktif) dipertahankan dan dibuka hanya saat pengguna ingin melihat referensi.'
                        : 'Full example media (video/interactive mockup) is preserved and opened on demand.'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* Step 1: Alur Kerja (Calm Numbered Steps with Checklist) */}
        <section
          aria-labelledby="v2-guide-steps-heading"
          className="mt-10 border-t border-[var(--v2-border)] pt-8"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3
              id="v2-guide-steps-heading"
              className="text-[19px] font-bold text-[var(--v2-text)]"
            >
              {lang === 'id' ? '1. Urutan langkah kerja' : '1. Workflow steps'}
            </h3>
            <span className="text-[13px] text-[var(--v2-text-secondary)] tabular-nums">
              {checkedSteps.length}/{activeSteps.length}{' '}
              {lang === 'id' ? 'selesai' : 'done'}
            </span>
          </div>

          <ol className="mt-5 space-y-4">
            {activeSteps.map((step) => {
              const isDone = checkedSteps.includes(step.stepNumber);
              return (
                <li
                  key={step.stepNumber}
                  className="flex items-start gap-3.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]/60 p-4"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleStep(step.stepNumber)}
                    aria-pressed={isDone}
                    aria-label={
                      lang === 'id'
                        ? `Tandai langkah ${step.stepNumber} selesai`
                        : `Mark step ${step.stepNumber} done`
                    }
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[12px] font-semibold transition-colors ${
                      isDone
                        ? 'border-[var(--v2-action)] bg-[var(--v2-action)] text-white'
                        : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]'
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      step.stepNumber
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h4
                        className={`text-[15px] font-semibold ${
                          isDone
                            ? 'text-[var(--v2-text-secondary)] line-through'
                            : 'text-[var(--v2-text)]'
                        }`}
                      >
                        {step.title}
                      </h4>
                      <span className="text-[13px] text-[var(--v2-text-secondary)]">
                        · {translateToolLabel(step.tool, lang)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Step 2: ONE Active Master Prompt at a time + Clean Picker for >10 Prompts */}
        {activePrompt && (
          <section
            aria-labelledby="v2-guide-prompt-heading"
            data-testid="v2-active-prompt-section"
            className="mt-10 border-t border-[var(--v2-border)] pt-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3
                  id="v2-guide-prompt-heading"
                  className="text-[19px] font-bold text-[var(--v2-text)]"
                >
                  {lang === 'id'
                    ? '2. Master Prompt aktif'
                    : '2. Active Master Prompt'}
                </h3>
                <p className="mt-0.5 text-[14px] text-[var(--v2-text-secondary)] tabular-nums">
                  {lang === 'id'
                    ? `Menampilkan 1 instruksi aktif (${activePromptIndex + 1} dari ${guide.prompts.length} tersedia)`
                    : `Showing 1 active prompt (${activePromptIndex + 1} of ${guide.prompts.length} available)`}
                </p>
              </div>

              {guide.prompts.length > 1 && (
                <button
                  type="button"
                  data-testid="v2-prompt-switcher-toggle"
                  onClick={() => setPromptDrawerOpen((prev) => !prev)}
                  aria-expanded={promptDrawerOpen}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-action)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                >
                  <span>
                    {lang === 'id'
                      ? `Pilih instruksi lain (${guide.prompts.length})`
                      : `Switch prompt (${guide.prompts.length})`}
                  </span>
                  {promptDrawerOpen ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {/* Searchable Prompt Picker Panel (keeps >10 prompt guides effortless) */}
            {promptDrawerOpen && guide.prompts.length > 1 && (
              <div
                data-testid="v2-prompt-picker-panel"
                className="mt-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4"
              >
                {guide.prompts.length >= 6 && (
                  <div className="relative mb-3">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-text-secondary)]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={promptFilter}
                      onChange={(e) => setPromptFilter(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? `Cari dari ${guide.prompts.length} instruksi...`
                          : `Filter ${guide.prompts.length} prompts...`
                      }
                      className="h-10 w-full rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] pl-9 pr-3 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)] focus:border-[var(--v2-action)] focus:outline-none"
                    />
                  </div>
                )}

                <div className="grid max-h-[260px] grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                  {filteredPrompts.map((promptItem) => {
                    const isCurrent = promptItem.id === activePrompt.id;
                    return (
                      <button
                        key={promptItem.id}
                        type="button"
                        onClick={() => {
                          setSelectedPromptByGuide((prev) => ({
                            ...prev,
                            [guide.id]: promptItem.id,
                          }));
                          setPromptDrawerOpen(false);
                        }}
                        className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                          isCurrent
                            ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)]'
                            : 'border-transparent bg-[var(--v2-surface)] hover:border-[var(--v2-border)]'
                        }`}
                      >
                        <p
                          className={`truncate text-[13px] font-semibold ${
                            isCurrent
                              ? 'text-[var(--v2-brand)]'
                              : 'text-[var(--v2-text)]'
                          }`}
                        >
                          {promptItem.title}
                        </p>
                        <p className="mt-0.5 truncate text-[12px] text-[var(--v2-text-secondary)]">
                          {promptItem.intent}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Single Focused Active Master Prompt Box */}
            <div className="mt-4 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <h4 className="text-[16px] font-semibold text-[var(--v2-text)]">
                    {activePrompt.title}
                  </h4>
                  <p className="mt-0.5 text-[14px] text-[var(--v2-text-secondary)]">
                    {activePrompt.intent}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopyPrompt(activePromptFinalText, activePrompt.id)
                  }
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                >
                  {copiedId === activePrompt.id ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'id' ? 'Tersalin' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === 'id' ? 'Salin instruksi' : 'Copy prompt'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-4 max-h-[240px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 font-mono text-[13.5px] leading-[1.65] text-[var(--v2-text)]">
                {activePromptFinalText}
              </pre>
            </div>
          </section>
        )}

        {/* Step 3: Hal yang Perlu Diperiksa (Concise Verification Notes) */}
        {guide.cautions.length > 0 && (
          <section
            aria-labelledby="v2-guide-cautions-heading"
            className="mt-10 border-t border-[var(--v2-border)] pt-8"
          >
            <h3
              id="v2-guide-cautions-heading"
              className="text-[19px] font-bold text-[var(--v2-text)]"
            >
              {lang === 'id'
                ? '3. Periksa sebelum dipakai'
                : '3. Check before using'}
            </h3>
            <ul className="mt-4 space-y-3">
              {guide.cautions.slice(0, 3).map((caution) => (
                <li
                  key={caution.title}
                  className="flex items-start gap-3 text-[15px]"
                >
                  <AlertCircle
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold text-[var(--v2-text)]">
                      {caution.title}:{' '}
                    </span>
                    <span className="text-[var(--v2-text-secondary)]">
                      {caution.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
