import { AlertTriangle, KeyRound, ShieldAlert } from 'lucide-react';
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

interface CautionsTabProps {
  guideTitle: string;
  cautions: GuideCaution[];
}

export function CautionsTab({ cautions }: CautionsTabProps) {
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
      {/* Condensed Plain Review List */}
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

      {/* Concise Revision Cue */}
      <p className="text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
        {lang === 'en'
          ? 'If anything feels off, ask for specific revisions directly in the same AI chat before finalizing.'
          : 'Jika ada bagian yang belum sesuai, minta revisi langsung di percakapan AI yang sama sebelum hasil dipakai.'}
      </p>
    </div>
  );
}
