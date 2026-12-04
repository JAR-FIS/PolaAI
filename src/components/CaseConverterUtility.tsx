import { useMemo, useState } from 'react';
import {
  ArrowUpLeft,
  Check,
  Copy,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  computeTextStats,
  transformCase,
  type CaseTransformMode,
} from '../utils/caseConverter';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { useLanguage } from '../i18n/LanguageContext';
import { CASE_CONVERTER_MODES } from '../v2/alatBantuPhase4Helpers';

interface CaseConverterUtilityProps {
  breadcrumbSegments: BreadcrumbSegment[];
  onNotify: (message: string) => void;
}

const SAMPLE_TEXT = {
  id: '  panduan   praktis bekerja dengan ai   untuk pemula.\nrapikan JUDUL dan SPASI berlebih agar siap dipakai!  ',
  en: '  practical   guide to working with ai   for beginners.\nclean up TITLES and EXTRA spaces so text is ready to use!  ',
};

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

export function CaseConverterUtility({
  breadcrumbSegments,
  onNotify,
}: CaseConverterUtilityProps) {
  const { lang } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [activeMode, setActiveMode] = useState<CaseTransformMode>('title');
  const [copied, setCopied] = useState(false);

  const activeModeMeta = useMemo(
    () =>
      CASE_CONVERTER_MODES.find((m) => m.mode === activeMode) ??
      CASE_CONVERTER_MODES[0],
    [activeMode]
  );

  const outputText = useMemo(
    () => transformCase(inputText, activeMode),
    [inputText, activeMode]
  );

  const inputStats = useMemo(() => computeTextStats(inputText), [inputText]);
  const outputStats = useMemo(() => computeTextStats(outputText), [outputText]);

  const handleLoadSample = () => {
    setInputText(SAMPLE_TEXT[lang]);
    onNotify(
      lang === 'en' ? 'Sample text inserted.' : 'Teks contoh dimasukkan.'
    );
  };

  const handleReset = () => {
    setInputText('');
    setActiveMode('title');
    setCopied(false);
    onNotify(lang === 'en' ? 'Text cleared.' : 'Teks dibersihkan.');
  };

  const handleUseResultAsInput = () => {
    if (!outputText) return;
    setInputText(outputText);
    onNotify(
      lang === 'en'
        ? 'Result applied as new input.'
        : 'Hasil diterapkan ke kolom input untuk diubah lagi.'
    );
  };

  const handleCopyResult = async () => {
    if (!outputText.trim()) {
      onNotify(
        lang === 'en'
          ? 'Enter some text first before copying.'
          : 'Tulis atau tempel teks terlebih dahulu sebelum menyalin.'
      );
      return;
    }

    const ok = await copyText(outputText);
    if (ok) {
      setCopied(true);
      onNotify(
        lang === 'en'
          ? 'Formatted text copied!'
          : 'Hasil format teks berhasil disalin!'
      );
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onNotify(
        lang === 'en'
          ? 'Could not copy automatically. Copy the result manually.'
          : 'Gagal menyalin otomatis. Silakan salin hasil secara manual.'
      );
    }
  };

  return (
    <main
      className="mx-auto w-full max-w-[960px] flex-1 px-4 py-8 sm:px-6 lg:px-8"
      data-testid="case-converter-page"
    >
      <div className="space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Calm Header */}
        <header className="space-y-3">
          <p className="text-[13px] font-semibold tracking-wide text-[var(--v2-brand)]">
            {lang === 'en'
              ? 'Tools · Text Format Converter'
              : 'Alat Bantu · Pengubah Format Teks'}
          </p>
          <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--v2-text)] sm:text-[36px]">
            {lang === 'en' ? 'Text Format Converter' : 'Pengubah Format Teks'}
          </h1>
          <p className="max-w-[64ch] text-[15px] leading-relaxed text-[var(--v2-text-secondary)] sm:text-[16px]">
            {lang === 'en'
              ? 'Paste your text, pick the format you need, and copy the cleaned result immediately—100% locally in your browser.'
              : 'Tempelkan teks, pilih format huruf atau perapian spasi yang kamu inginkan, lalu salin hasilnya langsung di browser.'}
          </p>
        </header>

        {/* Step 1: Input Teks */}
        <section
          aria-label={lang === 'en' ? 'Input text' : 'Input teks'}
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="case-converter-input"
              className="text-[16px] font-bold text-[var(--v2-text)]"
            >
              {lang === 'en' ? '1. Input Text' : '1. Input Teks'}
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="case-converter-sample-btn"
                onClick={handleLoadSample}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[13px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'Fill Example' : 'Isi Contoh'}</span>
              </button>
              <button
                type="button"
                data-testid="case-converter-reset-btn"
                onClick={handleReset}
                disabled={!inputText}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1.5 text-[13px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-text)] disabled:opacity-45 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'Reset' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <textarea
            id="case-converter-input"
            data-testid="case-converter-input"
            rows={5}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Type or paste the text you want to reformat here...'
                : 'Ketik atau tempel teks yang ingin diubah formatnya di sini...'
            }
            className="mt-3.5 w-full resize-y rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3 text-[15px] leading-relaxed text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
          />

          <p
            data-testid="case-converter-input-stats"
            className="mt-2.5 text-[12px] text-[var(--v2-text-secondary)] tabular-nums"
          >
            {lang === 'en'
              ? `${inputStats.characters} characters · ${inputStats.words} words · ${inputStats.sentences} sentences · ${inputStats.lines} lines`
              : `${inputStats.characters} karakter · ${inputStats.words} kata · ${inputStats.sentences} kalimat · ${inputStats.lines} baris`}
          </p>
        </section>

        {/* Step 2: Pilihan Format (All 8 Existing Modes Preserved) */}
        <section
          aria-label={lang === 'en' ? 'Choose format' : 'Pilihan format'}
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
        >
          <h2 className="text-[16px] font-bold text-[var(--v2-text)]">
            {lang === 'en' ? '2. Choose Format' : '2. Pilih Format'}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'Click any option below to preview the formatted text immediately.'
              : 'Klik format di bawah ini untuk langsung melihat hasilnya di bagian bawah.'}
          </p>

          <div
            role="radiogroup"
            aria-label={lang === 'en' ? 'Text format options' : 'Pilihan format teks'}
            className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CASE_CONVERTER_MODES.map((item) => {
              const selected = activeMode === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-testid={`case-mode-${item.mode}`}
                  onClick={() => setActiveMode(item.mode)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[var(--v2-action)] bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                      : 'border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text)] hover:border-[var(--v2-action)]/45'
                  }`}
                >
                  <div>
                    <p className="text-[13px] font-semibold leading-snug">
                      {item.label[lang]}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--v2-text-secondary)]">
                      {item.description[lang]}
                    </p>
                  </div>
                  <code className="mt-2.5 rounded bg-[var(--v2-surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--v2-text-secondary)]">
                    {item.example}
                  </code>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Hasil & Salin */}
        <section
          aria-label={lang === 'en' ? 'Formatted result' : 'Hasil perubahan'}
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-[var(--v2-text)]">
                {lang === 'en' ? '3. Result' : '3. Hasil'}
              </h2>
              <p className="mt-0.5 text-[12px] text-[var(--v2-text-secondary)]">
                {lang === 'en' ? 'Active format:' : 'Format aktif:'}{' '}
                <strong className="font-semibold text-[var(--v2-text)]">
                  {activeModeMeta.label[lang]}
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="case-converter-apply-input-btn"
                onClick={handleUseResultAsInput}
                disabled={!outputText}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2 text-[13px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)] disabled:opacity-45 cursor-pointer"
              >
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === 'en' ? 'Use as Input' : 'Pakai sebagai Input'}
                </span>
              </button>

              <button
                type="button"
                data-testid="case-converter-copy-btn"
                onClick={handleCopyResult}
                disabled={!outputText.trim()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] disabled:opacity-45 cursor-pointer"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? lang === 'en'
                      ? 'Result Copied!'
                      : 'Hasil Disalin!'
                    : lang === 'en'
                      ? 'Copy Result'
                      : 'Salin Hasil'}
                </span>
              </button>
            </div>
          </div>

          <textarea
            readOnly
            data-testid="case-converter-output"
            aria-label={
              lang === 'en' ? 'Formatted text result' : 'Hasil format teks'
            }
            rows={5}
            value={outputText}
            placeholder={
              lang === 'en'
                ? 'Your formatted result will appear here automatically...'
                : 'Hasil perubahan teks akan muncul otomatis di sini...'
            }
            className="mt-3.5 w-full resize-y rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3 text-[15px] leading-relaxed text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/70 focus:border-[var(--v2-action)] focus:outline-none"
          />

          <p
            data-testid="case-converter-output-stats"
            className="mt-2.5 text-[12px] text-[var(--v2-text-secondary)] tabular-nums"
          >
            {lang === 'en'
              ? `${outputStats.characters} characters · ${outputStats.words} words · ${outputStats.sentences} sentences · ${outputStats.lines} lines`
              : `${outputStats.characters} karakter · ${outputStats.words} kata · ${outputStats.sentences} kalimat · ${outputStats.lines} baris`}
          </p>
        </section>
      </div>
    </main>
  );
}
