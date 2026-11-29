import { useMemo } from 'react';
import { Check, Copy, GitBranch, Layers, RotateCcw, Sparkles } from 'lucide-react';
import {
  compilePrompt,
  countFilledVariables,
  extractVariables,
  getPromptCopyFeedback,
  tokenizePrompt,
} from '../utils/promptParser';
import type { ToastTone } from '../types/playbook';

interface PromptBuilderTabProps {
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  activePathwayLabel?: string;
  activeSampleTitle?: string;
  values: Record<string, string>;
  onChangeVariable: (name: string, value: string) => void;
  onFillExample: () => void;
  onResetVariables: () => void;
  onCopySuccess: (message: string, tone?: ToastTone) => void;
  copiedRecently: boolean;
}

export function PromptBuilderTab({
  promptTemplate,
  defaultVariables,
  activePathwayLabel,
  activeSampleTitle,
  values,
  onChangeVariable,
  onFillExample,
  onResetVariables,
  onCopySuccess,
  copiedRecently,
}: PromptBuilderTabProps) {
  const variables = useMemo(
    () => extractVariables(promptTemplate),
    [promptTemplate]
  );

  const scopedValues = useMemo(() => {
    const next: Record<string, string> = {};
    for (const varName of variables) {
      if (Object.prototype.hasOwnProperty.call(values, varName)) {
        next[varName] = values[varName];
      }
    }
    return next;
  }, [variables, values]);

  const segments = useMemo(
    () => tokenizePrompt(promptTemplate, scopedValues),
    [promptTemplate, scopedValues]
  );

  const filledCount = useMemo(
    () => countFilledVariables(variables, scopedValues),
    [variables, scopedValues]
  );

  const compiledPrompt = useMemo(
    () => compilePrompt(promptTemplate, scopedValues),
    [promptTemplate, scopedValues]
  );

  const handleCopy = async () => {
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
      const feedback = getPromptCopyFeedback(variables, scopedValues);
      onCopySuccess(feedback.message, feedback.tone);
    } else {
      onCopySuccess('Prompt siap disalin secara manual dari pratinjau', 'amber');
    }
  };

  return (
    <div className="space-y-6">
      {/* Variable Form Card */}
      <section
        aria-label="Pengaturan Variabel Prompt"
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-6 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Variabel Prompt Interaktif
              </h2>
              {activePathwayLabel && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#7C3AED] dark:text-purple-300">
                  <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{activePathwayLabel}</span>
                </span>
              )}
            </div>
            {activeSampleTitle && (
              <div className="mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-[#F6F4FF] px-2.5 py-1 text-[11px] font-semibold text-[#523596] dark:bg-[#221A3D] dark:text-purple-200">
                <Layers className="h-3 w-3 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
                <span className="truncate">Konteks Sampel: {activeSampleTitle}</span>
              </div>
            )}
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {filledCount} dari {variables.length} variabel terisi · perubahan langsung memperbarui pratinjau
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {defaultVariables && Object.keys(defaultVariables).length > 0 && (
              <button
                type="button"
                onClick={onFillExample}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-3.5 py-2 text-xs font-medium text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/70 whitespace-nowrap shrink-0 dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Isi Contoh</span>
              </button>
            )}
            <button
              type="button"
              onClick={onResetVariables}
              disabled={filledCount === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-[#F6F4FF] hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#0C0A15] dark:text-slate-300 dark:hover:bg-[#1E1933] dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Variabel</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {variables.map((varName) => {
            const inputId = `prompt-var-${varName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            const examplePlaceholder =
              defaultVariables?.[varName] ?? `Masukkan ${varName}...`;

            return (
              <div key={varName} className="space-y-1.5">
                <label
                  htmlFor={inputId}
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {varName}
                </label>
                <input
                  id={inputId}
                  type="text"
                  value={scopedValues[varName] ?? ''}
                  onChange={(e) => onChangeVariable(varName, e.target.value)}
                  placeholder={examplePlaceholder}
                  className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3.5 text-[13px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#0C0A15] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#8B5CF6] dark:focus:bg-[#1E1933]"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Master Prompt Output Box */}
      <section
        aria-label="Pratinjau Master Prompt"
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100/80 px-4 py-4 sm:px-6 dark:border-purple-900/40">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Pratinjau Master Prompt
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Variabel yang terisi disorot otomatis dan siap disalin ke AI pilihan Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] transition-all hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] dark:focus-visible:ring-offset-[#161229]"
          >
            {copiedRecently ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Salin Prompt</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-3 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#7C3AED] dark:bg-purple-400"
              />
              <span>Nilai terganti ({filledCount})</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-amber-400 dark:bg-amber-300"
              />
              <span>Placeholder bawaan ({Math.max(0, variables.length - filledCount)})</span>
            </span>
          </div>

          <pre
            data-testid="prompt-live-preview"
            className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-purple-100/90 bg-[#F6F4FF]/70 p-3.5 font-mono text-[12px] leading-relaxed text-slate-800 sm:p-5 sm:text-[13px] dark:border-purple-900/50 dark:bg-[#0C0A15] dark:text-slate-200"
          >
            {segments.map((segment, index) => {
              if (segment.type === 'text') {
                return <span key={index}>{segment.content}</span>;
              }
              if (segment.filled) {
                return (
                  <mark
                    key={index}
                    data-variable={segment.variableName}
                    data-filled="true"
                    className="rounded-md bg-purple-100 px-1.5 py-0.5 font-semibold text-[#523596] ring-1 ring-purple-300/70 transition-colors dark:bg-purple-500/25 dark:text-purple-100 dark:ring-purple-400/40"
                  >
                    {segment.content}
                  </mark>
                );
              }
              return (
                <span
                  key={index}
                  data-variable={segment.variableName}
                  data-filled="false"
                  className="rounded-md bg-amber-100/80 px-1.5 py-0.5 font-medium text-amber-900 dark:bg-amber-950/70 dark:text-amber-300"
                >
                  {segment.content}
                </span>
              );
            })}
          </pre>
        </div>
      </section>
    </div>
  );
}
