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
        className="mx-0.5 rounded-md border border-amber-200/80 bg-amber-50/90 px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200"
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

export function CautionsTab({ guideTitle, cautions }: CautionsTabProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const getCautionMeta = (category: CautionCategory) => {
    switch (category) {
      case 'batasan-ai':
        return {
          label: ui.cautions.categoryLabels['batasan-ai'],
          badgeClass:
            'border-amber-200/90 bg-amber-100/80 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
          icon: ShieldAlert,
        };
      case 'akun-tool':
        return {
          label: ui.cautions.categoryLabels['akun-tool'],
          badgeClass:
            'border-purple-200/90 bg-[#F6F4FF] text-[#523596] dark:border-purple-700/50 dark:bg-purple-950/60 dark:text-purple-200',
          icon: KeyRound,
        };
      case 'jebakan-umum':
        return {
          label: ui.cautions.categoryLabels['jebakan-umum'],
          badgeClass:
            'border-orange-200/90 bg-orange-50 text-orange-900 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-200',
          icon: AlertTriangle,
        };
    }
  };

  return (
    <div className="space-y-5">
      {/* Subtle Amber Summary Header Card */}
      <section
        aria-label={ui.cautions.heading}
        className="rounded-2xl border border-amber-200/85 bg-amber-50/70 p-4 shadow-[0_10px_28px_-12px_rgba(217,119,6,0.16)] sm:p-6 dark:border-amber-500/25 dark:bg-amber-950/20 dark:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 ring-1 ring-amber-300/60 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-400/30">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-amber-950 dark:text-amber-100">
                {ui.cautions.heading}
              </h2>
              <span className="rounded-full border border-amber-300/70 bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 tabular-nums dark:border-amber-500/30 dark:bg-amber-950/50 dark:text-amber-200">
                {ui.cautions.notesCount(cautions.length)}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-900/85 sm:text-[13px] dark:text-amber-200/80">
              {ui.cautions.introPrefix}{' '}
              <span className="font-semibold">{guideTitle}</span>{' '}
              {ui.cautions.introSuffix}
            </p>
          </div>
        </div>
      </section>

      {/* Caution Cards */}
      <div className="space-y-3.5" data-testid="cautions-list">
        {cautions.map((item, idx) => {
          const localized = translateCaution(item, lang);
          const meta = getCautionMeta(item.category);
          const IconComponent = meta.icon;
          return (
            <article
              key={`${item.category}-${idx}`}
              className="rounded-2xl border border-amber-200/70 bg-[#FFFFFF] p-4 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.12)] sm:p-6 dark:border-amber-500/20 dark:bg-[#161229] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                >
                  <IconComponent
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{meta.label}</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums dark:text-slate-500">
                  #{idx + 1}
                </span>
              </div>

              <h3 className="mt-3 text-[15px] font-bold leading-snug text-slate-900 dark:text-white">
                {renderRichText(localized.title)}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {renderRichText(localized.detail)}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
