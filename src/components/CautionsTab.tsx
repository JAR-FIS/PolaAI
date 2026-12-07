import { AlertTriangle, KeyRound, RotateCcw, ShieldAlert } from 'lucide-react';
import type { CautionCategory, GuideCaution } from '../types/playbook';
import { parseInlineCodeTokens } from '../utils/workflowUtils';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { translateCaution } from '../i18n/catalogTranslationsEn';

function renderRichText(text: string) {
  const tokens = parseInlineCodeTokens(text);
  return tokens.map((token, idx) =>
    token.type === 'code' ? (
      <code
        key={idx}
        className="mx-0.5 rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-[var(--v2-text)]"
      >
        {token.content}
      </code>
    ) : (
      <span key={idx}>{token.content}</span>
    )
  );
}

export interface RevisionPromptSuggestion {
  id: string;
  title: string;
}

interface CautionsTabProps {
  guideTitle: string;
  cautions: GuideCaution[];
  revisionPrompts?: RevisionPromptSuggestion[];
  onSelectRevisionPrompt?: (promptId: string) => void;
}

export function CautionsTab({
  cautions,
  revisionPrompts = [],
  onSelectRevisionPrompt,
}: CautionsTabProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const getCautionMeta = (category: CautionCategory) => {
    switch (category) {
      case 'batasan-ai':
        return {
          label: ui.cautions.categoryLabels['batasan-ai'],
          icon: ShieldAlert,
          toneClass: 'text-amber-700 dark:text-amber-300',
        };
      case 'akun-tool':
        return {
          label: ui.cautions.categoryLabels['akun-tool'],
          icon: KeyRound,
          toneClass: 'text-[var(--v2-brand)]',
        };
      case 'jebakan-umum':
        return {
          label: ui.cautions.categoryLabels['jebakan-umum'],
          icon: AlertTriangle,
          toneClass: 'text-orange-700 dark:text-orange-300',
        };
    }
  };

  return (
    <div className="space-y-4">
      {/* Condensed Plain Review List (no forced interactive checklist) */}
      <div
        data-testid="cautions-list"
        className="divide-y divide-[var(--v2-border)] rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]"
      >
        {cautions.map((item, idx) => {
          const localized = translateCaution(item, lang);
          const meta = getCautionMeta(item.category);
          const IconComponent = meta.icon;
          return (
            <article
              key={`${item.category}-${idx}`}
              className="p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 text-[12px] font-semibold">
                <IconComponent
                  className={`h-3.5 w-3.5 shrink-0 ${meta.toneClass}`}
                  aria-hidden="true"
                />
                <span className={meta.toneClass}>{meta.label}</span>
              </div>

              <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-[var(--v2-text)]">
                {renderRichText(localized.title)}
              </h3>

              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                {renderRichText(localized.detail)}
              </p>
            </article>
          );
        })}
      </div>

      {/* Optional Direct Jump to Verified Revision / Audit Instruction(s) when available */}
      {revisionPrompts.length > 0 && onSelectRevisionPrompt && (
        <div
          data-testid="cautions-revision-actions"
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 sm:p-5"
        >
          <p className="text-[13px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'Need to audit or revise your AI output?'
              : 'Perlu memeriksa atau merevisi hasil AI?'}
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'This guide includes ready-to-use revision instructions you can paste alongside your existing output:'
              : 'Panduan ini memiliki instruksi revisi siap pakai yang bisa kamu tempel bersama hasil AI sebelumnya:'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {revisionPrompts.map((rev) => (
              <button
                key={rev.id}
                type="button"
                data-testid={`cautions-use-revision-${rev.id}`}
                onClick={() => onSelectRevisionPrompt(rev.id)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-brand)]/50 hover:bg-[var(--v2-soft-accent)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{rev.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Honest Manual Review & Revision Cue */}
      <p
        data-testid="cautions-manual-review-note"
        className="text-[13px] leading-relaxed text-[var(--v2-text-secondary)]"
      >
        {lang === 'en'
          ? 'Review your external AI output directly against these points (PolaAI does not automatically verify outputs from external AI apps). If anything feels off, ask for specific revisions in the same AI chat before finalizing.'
          : 'Periksa hasil AI eksternalmu langsung berdasarkan poin di atas (PolaAI tidak memvalidasi hasil aplikasi AI secara otomatis). Jika ada bagian yang belum sesuai, minta revisi spesifik di percakapan AI yang sama sebelum hasil dipakai.'}
      </p>
    </div>
  );
}
