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
    <main
      data-testid="v2-digital-products-page"
      className="mx-auto w-full max-w-[820px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Page Header */}
        <header className="space-y-3">
          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)]">
            <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'id' ? config.badgeText : ui.digitalProducts.badge}
            </span>
          </p>

          <h1
            data-testid="digital-products-heading"
            className="text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]"
          >
            {lang === 'id' ? config.heading : ui.digitalProducts.heading}
          </h1>

          <p className="max-w-[660px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
            {lang === 'id' ? config.description : ui.digitalProducts.description}
          </p>
        </header>

        {/* Clear Separation Notice: External Digital Products vs AI Guides */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
            aria-hidden="true"
          />
          <p>
            {lang === 'en'
              ? 'Note: This page links to a curated external collection of digital product templates and tutorials — separate from PolaAI’s step-by-step AI workflow guides.'
              : 'Catatan: Halaman ini berisi koleksi produk digital & template eksternal — terpisah dari halaman Panduan kerja AI di PolaAI.'}
          </p>
        </div>

        {/* Main External Folder Access Card */}
        <section
          aria-label={ui.nav.digitalProducts}
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 sm:p-7"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                <FolderOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
                  {ui.digitalProducts.folderTitle}
                </h2>
                <p className="mt-1 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {ui.digitalProducts.folderSubtitle}
                </p>
              </div>
            </div>

            <a
              href={config.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="digital-products-cta"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2"
            >
              <span>
                {lang === 'id' ? config.ctaLabel : ui.digitalProducts.ctaLabel}
              </span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 border-t border-[var(--v2-border)] pt-4 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
            {lang === 'id' ? config.externalNotice : ui.digitalProducts.notice}
          </p>

          {config.items.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {config.items.map((item) => (
                <a
                  key={item.id}
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4 transition-colors hover:border-[var(--v2-action)]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                >
                  <p className="text-[14px] font-semibold text-[var(--v2-text)] group-hover:text-[var(--v2-brand)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--v2-text-secondary)]">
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
