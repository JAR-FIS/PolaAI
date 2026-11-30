import { useMemo, useState } from 'react';
import { BarChart3, Check, Copy, Sparkles, Trash2, Wand2 } from 'lucide-react';
import {
  computeTextStats,
  transformCase,
  type CaseTransformMode,
} from '../utils/caseConverter';
import { CollapsibleRightPanel } from './CollapsibleRightPanel';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

const SAMPLE_CONVERTER_TEXT = {
  id: 'polaAI membantu tim kreatif   dan developer merapikan teks prompt secara instan.\nubah format judul, nama variabel kode, atau bersihkan spasi ganda dalam satu klik.',
  en: 'polaAI helps creative teams   and developers clean up prompt text in one click.\nformat headings, code variable names, or strip extra spaces effortlessly.',
};

const TRANSFORM_ACTIONS: {
  mode: CaseTransformMode;
  label: string;
  labelEn?: string;
  example: string;
  exampleEn: string;
}[] = [
  { mode: 'uppercase', label: 'UPPERCASE', example: 'CONTOH TEKS', exampleEn: 'SAMPLE TEXT' },
  { mode: 'lowercase', label: 'lowercase', example: 'contoh teks', exampleEn: 'sample text' },
  { mode: 'sentence', label: 'Sentence case', example: 'Contoh teks.', exampleEn: 'Sample text.' },
  { mode: 'title', label: 'Title Case', example: 'Contoh Teks', exampleEn: 'Sample Text' },
  { mode: 'camel', label: 'camelCase', example: 'contohTeks', exampleEn: 'sampleText' },
  { mode: 'snake', label: 'snake_case', example: 'contoh_teks', exampleEn: 'sample_text' },
  { mode: 'kebab', label: 'kebab-case', example: 'contoh-teks', exampleEn: 'sample-text' },
  {
    mode: 'cleanSpaces',
    label: 'Hapus Spasi Ganda',
    labelEn: 'Clean Extra Spaces',
    example: 'Rapikan spasi',
    exampleEn: 'Tidy spaces',
  },
];

interface CaseConverterUtilityProps {
  breadcrumbSegments?: BreadcrumbSegment[];
  onNotify: (message: string) => void;
  rightPanelCollapsed: boolean;
  onToggleRightPanel: () => void;
}

export function CaseConverterUtility({
  breadcrumbSegments,
  onNotify,
  rightPanelCollapsed,
  onToggleRightPanel,
}: CaseConverterUtilityProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const [text, setText] = useState(SAMPLE_CONVERTER_TEXT[lang]);
  const [lastMode, setLastMode] = useState<CaseTransformMode | null>(null);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => computeTextStats(text), [text]);

  const handleTransform = (mode: CaseTransformMode, label: string) => {
    if (!text.trim()) {
      onNotify(ui.caseConverter.emptyWarning);
      return;
    }
    setText((prev) => transformCase(prev, mode));
    setLastMode(mode);
    onNotify(ui.caseConverter.convertedToast(label));
  };

  const isEmpty = text.trim().length === 0;

  const handleCopy = async () => {
    if (!text) return;
    let copiedOk = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }

    if (!copiedOk) {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        copiedOk = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        copiedOk = false;
      }
    }

    if (copiedOk) {
      setCopied(true);
      onNotify(ui.caseConverter.copiedToast);
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onNotify(ui.caseConverter.manualToast);
    }
  };

  const statsCard = (
    <section className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
      <div className="mb-4 flex items-center gap-2 border-b border-purple-100/80 pb-3.5 dark:border-purple-900/40">
        <BarChart3 className="h-4 w-4 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {ui.caseConverter.statsTitle}
        </h2>
      </div>
      <div data-testid="case-stats-grid" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-2">
        {[
          { label: ui.caseConverter.statChars, value: stats.characters },
          { label: ui.caseConverter.statWords, value: stats.words },
          { label: ui.caseConverter.statSentences, value: stats.sentences },
          { label: ui.caseConverter.statLines, value: stats.lines },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-purple-100/80 bg-[#F6F4FF]/80 p-3.5 dark:border-purple-900/40 dark:bg-[#161229]"
          >
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {item.label}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-[#523596] tabular-nums dark:text-white">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const transformCard = (
    <section className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
      <div className="mb-4 flex items-center gap-2 border-b border-purple-100/80 pb-3.5 dark:border-purple-900/40">
        <Wand2 className="h-4 w-4 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {ui.caseConverter.transformTitle}
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
        {TRANSFORM_ACTIONS.map((action) => {
          const isActive = lastMode === action.mode;
          const displayLabel =
            lang === 'en' && action.labelEn ? action.labelEn : action.label;
          const displayExample = lang === 'en' ? action.exampleEn : action.example;
          return (
            <button
              key={action.mode}
              type="button"
              disabled={isEmpty}
              onClick={() => handleTransform(action.mode, displayLabel)}
              className={`flex min-w-0 flex-col rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-45 ${
                isActive && !isEmpty
                  ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.45)] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                  : 'border-purple-100/80 bg-[#F6F4FF]/65 text-slate-800 hover:border-purple-300 hover:bg-[#F6F4FF] disabled:hover:border-purple-100/80 disabled:hover:bg-[#F6F4FF]/65 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-100 dark:hover:border-purple-600 dark:hover:bg-[#231C42] dark:disabled:hover:border-purple-900/40 dark:disabled:hover:bg-[#161229]'
              }`}
            >
              <span className="truncate text-xs font-semibold">{displayLabel}</span>
              <span className="mt-0.5 truncate font-mono text-[10px] opacity-75">
                {displayExample}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="flex min-w-0 flex-1 overflow-hidden">
      {/* Center Column (Pure White / Obsidian) */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#FFFFFF] dark:bg-[#0C0A15]">
        <main className="column-scroll flex-1 overflow-y-auto px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
          <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
            {breadcrumbSegments && breadcrumbSegments.length > 0 && (
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
            )}

            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl dark:text-white">
                {ui.caseConverter.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.caseConverter.subtitle}
              </p>
            </div>

            {/* Mobile/Tablet Stats + Transform Cards */}
            <div className="space-y-4 rounded-2xl border border-purple-100/90 bg-[#F6F4FF] p-3.5 sm:p-4 lg:hidden dark:border-purple-900/40 dark:bg-[#161229]">
              {statsCard}
              {transformCard}
            </div>

            {/* Textarea Card */}
            <section className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-6 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <label
                  htmlFor="case-converter-textarea"
                  className="text-base font-semibold text-slate-900 dark:text-white"
                >
                  {ui.caseConverter.textAreaLabel}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setText(SAMPLE_CONVERTER_TEXT[lang]);
                    setLastMode(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1.5 text-xs font-medium text-[#523596] transition-colors hover:border-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.caseConverter.loadSample}</span>
                </button>
              </div>

              <textarea
                id="case-converter-textarea"
                rows={10}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setLastMode(null);
                }}
                placeholder={ui.caseConverter.placeholder}
                className="w-full resize-y rounded-xl border border-purple-100 bg-[#F6F4FF]/65 p-4 font-mono text-[13px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#0C0A15] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#8B5CF6] dark:focus:bg-[#1E1933]"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {lastMode
                    ? ui.caseConverter.lastApplied(
                        (() => {
                          const found = TRANSFORM_ACTIONS.find(
                            (a) => a.mode === lastMode
                          );
                          if (!found) return '';
                          return lang === 'en' && found.labelEn
                            ? found.labelEn
                            : found.label;
                        })()
                      )
                    : ui.caseConverter.choosePrompt}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setText('');
                      setLastMode(null);
                    }}
                    disabled={text.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-300 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.caseConverter.clear}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={text.length === 0}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] transition-all hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ui.caseConverter.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ui.caseConverter.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Collapsible Right Column Panel (380px / 68px Mini-Rail) */}
      <CollapsibleRightPanel
        ariaLabel={ui.caseConverter.panelTitle}
        panelTitle={ui.caseConverter.panelTitle}
        collapsedLabel={ui.caseConverter.collapsedLabel}
        headerIcon={<BarChart3 className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400" aria-hidden="true" />}
        collapsed={rightPanelCollapsed}
        onToggleCollapse={onToggleRightPanel}
        railItems={[
          {
            id: 'stats',
            label: `${ui.caseConverter.statsTitle} (${stats.words})`,
            icon: <BarChart3 className="h-[17px] w-[17px]" aria-hidden="true" />,
          },
          {
            id: 'transform',
            label: ui.caseConverter.transformTitle,
            icon: <Wand2 className="h-[17px] w-[17px]" aria-hidden="true" />,
          },
        ]}
      >
        <div className="space-y-6">
          {statsCard}
          {transformCard}
        </div>
      </CollapsibleRightPanel>
    </div>
  );
}
