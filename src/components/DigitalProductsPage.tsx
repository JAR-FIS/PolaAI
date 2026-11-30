import { ExternalLink, FolderOpen, Gift, Info } from 'lucide-react';
import { DIGITAL_PRODUCTS_CONFIG } from '../data/staticPages';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

interface DigitalProductsPageProps {
  breadcrumbSegments: BreadcrumbSegment[];
}

export function DigitalProductsPage({
  breadcrumbSegments,
}: DigitalProductsPageProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const config = DIGITAL_PRODUCTS_CONFIG;

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-3xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        <section
          aria-label={ui.nav.digitalProducts}
          className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-8 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:border-emerald-700/40 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'id' ? config.badgeText : ui.digitalProducts.badge}
            </span>
          </div>

          <h1
            data-testid="digital-products-heading"
            className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            {lang === 'id' ? config.heading : ui.digitalProducts.heading}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {lang === 'id' ? config.description : ui.digitalProducts.description}
          </p>

          <div className="mt-6 rounded-2xl border border-purple-100 bg-[#F6F4FF] p-5 sm:p-6 dark:border-purple-900/40 dark:bg-[#1E1933]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7C3AED]/15 text-[#7C3AED] dark:bg-purple-500/20 dark:text-purple-300">
                  <FolderOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {ui.digitalProducts.folderTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {ui.digitalProducts.folderSubtitle}
                  </p>
                </div>
              </div>

              <a
                href={config.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)] transition-all hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
              >
                <span>
                  {lang === 'id' ? config.ctaLabel : ui.digitalProducts.ctaLabel}
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 flex items-start gap-2 border-t border-purple-200/70 pt-3.5 text-xs text-slate-600 dark:border-purple-800/40 dark:text-slate-300">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                {lang === 'id' ? config.externalNotice : ui.digitalProducts.notice}
              </p>
            </div>
          </div>

          {config.items.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {config.items.map((item) => (
                <a
                  key={item.id}
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-purple-100 bg-white p-4 transition-all hover:border-purple-300 dark:border-purple-900/40 dark:bg-[#1E1933]"
                >
                  <p className="text-sm font-bold text-slate-900 group-hover:text-[#7C3AED] dark:text-white dark:group-hover:text-purple-300">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.summary}
                  </p>
                </a>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
