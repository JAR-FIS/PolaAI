import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Hourglass,
  Search,
  X,
} from 'lucide-react';
import { getSubCategoryCautions } from '../../data/playbooks';
import { findShortcutByPromptId } from '../../data/cheatPointShortcuts';
import {
  translateCaution,
  translateDifficulty,
  translateEstimatedTime,
  translateGuideSummary,
  translatePromptMeta,
  translateSubCategory,
  translateToolLabel,
} from '../../i18n/catalogTranslationsEn';
import type { AppLanguage, PlaybookCategory } from '../../types/playbook';
import { StaticWebToolChoices } from '../../components/StaticWebToolChoices';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from '../../components/WorkspaceBreadcrumb';
import { getV2PillarDisplayTitle } from '../phase2Helpers';

interface V2SubCategoryViewProps {
  subCategory: PlaybookCategory;
  lang: AppLanguage;
  breadcrumbSegments: BreadcrumbSegment[];
  onOpenGuide: (
    subCategoryId: PlaybookCategory['id'],
    guideId: string,
    sampleId?: string,
    promptId?: string
  ) => void;
  onOpenCatalog: () => void;
}

export function V2SubCategoryView({
  subCategory,
  lang,
  breadcrumbSegments,
  onOpenGuide,
  onOpenCatalog,
}: V2SubCategoryViewProps) {
  const [viewMode, setViewMode] = useState<'guides' | 'instructions'>('guides');
  const [promptQuery, setPromptQuery] = useState('');

  useEffect(() => {
    setViewMode('guides');
    setPromptQuery('');
  }, [subCategory.id]);

  const localizedSub = translateSubCategory(subCategory, lang);
  const pillarTitle = getV2PillarDisplayTitle(subCategory.pillarId, lang);
  const isComingSoon =
    Boolean(subCategory.comingSoon) && subCategory.guides.length === 0;
  const subCautions = getSubCategoryCautions(subCategory.id);

  const allPrompts = useMemo(
    () =>
      subCategory.guides.flatMap((guide) => {
        const gSummary = translateGuideSummary(guide, lang);
        return guide.prompts.map((prompt) => ({
          guide,
          guideTitle: gSummary.title,
          prompt,
          meta: translatePromptMeta(prompt, lang),
          shortcut: findShortcutByPromptId(prompt.id),
        }));
      }),
    [subCategory, lang]
  );

  const filteredPrompts = useMemo(() => {
    const q = promptQuery.trim().toLowerCase();
    if (!q) return allPrompts;
    return allPrompts.filter((entry) =>
      [
        entry.prompt.title,
        entry.prompt.intent,
        entry.meta.title,
        entry.meta.intent,
        entry.guideTitle,
        entry.shortcut?.code ?? '',
        ...(entry.prompt.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [allPrompts, promptQuery]);

  return (
    <main
      data-testid="v2-subcategory-page"
      className="mx-auto w-full max-w-[920px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <WorkspaceBreadcrumb segments={breadcrumbSegments} />

      <header className="mt-5 border-b border-[var(--v2-border)] pb-6">
        <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
          {pillarTitle}
        </p>
        <h1 className="mt-1.5 text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
          {localizedSub.title}
        </h1>
        <p className="mt-2.5 max-w-[680px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
          {localizedSub.description}
        </p>
        {!isComingSoon && (
          <p className="mt-3 text-[13px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
            {lang === 'id'
              ? `${subCategory.guides.length} panduan · ${allPrompts.length} instruksi AI`
              : `${subCategory.guides.length} guides · ${allPrompts.length} AI instructions`}
          </p>
        )}
      </header>

      {/* AI platform choices exclusively for static-web-mobile */}
      {subCategory.id === 'static-web-mobile' && (
        <div className="mt-6">
          <StaticWebToolChoices lang={lang} />
        </div>
      )}

      {isComingSoon ? (
        <section
          data-testid="coming-soon-panel"
          className="mt-8 space-y-6"
        >
          <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
                <Hourglass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'id'
                    ? 'Segera Hadir — Materi Sedang Dikurasi'
                    : 'Coming Soon — Content Under Curation'}
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {lang === 'id'
                    ? `Panduan langkah kerja dan instruksi AI untuk ${localizedSub.title} sedang disiapkan agar tetap akurat dan mudah dipraktikkan.`
                    : `Workflow guides and AI instructions for ${localizedSub.title} are being curated for accuracy and clarity.`}
                </p>
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'id' ? 'Kembali ke Katalog Panduan' : 'Back to Guide Catalog'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {subCautions.length > 0 && (
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-6 dark:border-amber-500/30 dark:bg-amber-950/25">
              <div className="flex items-center gap-2 text-[13px] font-bold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'id'
                    ? 'Hal penting untuk topik ini'
                    : 'Key notes for this topic'}
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {subCautions.map((caution, i) => {
                  const locCaution = translateCaution(caution, lang);
                  return (
                    <li
                      key={i}
                      className="rounded-xl border border-amber-200/70 bg-[var(--v2-surface)] p-4 dark:border-amber-500/20"
                    >
                      <p className="text-[14px] font-semibold text-[var(--v2-text)]">
                        {locCaution.title}
                      </p>
                      <p className="mt-1 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                        {locCaution.detail}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Clean 2-tab switcher: Guides vs Pilihan Instruksi */}
          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Tampilan topik' : 'Topic view'}
            className="mt-6 flex items-center gap-6 border-b border-[var(--v2-border)]"
          >
            <button
              type="button"
              role="tab"
              data-testid="subdir-tab-guides"
              aria-selected={viewMode === 'guides'}
              onClick={() => setViewMode('guides')}
              className={`relative pb-3 text-[14px] transition-colors cursor-pointer ${
                viewMode === 'guides'
                  ? 'font-semibold text-[var(--v2-brand)]'
                  : 'font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              <span>
                {lang === 'id'
                  ? `Daftar Panduan (${subCategory.guides.length})`
                  : `Guides (${subCategory.guides.length})`}
              </span>
              {viewMode === 'guides' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--v2-brand)]"
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              data-testid="subdir-tab-prompts"
              aria-selected={viewMode === 'instructions'}
              onClick={() => setViewMode('instructions')}
              className={`relative pb-3 text-[14px] transition-colors cursor-pointer ${
                viewMode === 'instructions'
                  ? 'font-semibold text-[var(--v2-brand)]'
                  : 'font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              <span>
                {lang === 'id'
                  ? `Pilihan Instruksi (${allPrompts.length})`
                  : `Instruction Choices (${allPrompts.length})`}
              </span>
              {viewMode === 'instructions' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--v2-brand)]"
                />
              )}
            </button>
          </div>

          {viewMode === 'guides' ? (
            <section
              data-testid="subcategory-guides-grid"
              className="mt-6 space-y-4"
            >
              {subCategory.guides.map((guide) => {
                const gSummary = translateGuideSummary(guide, lang);
                return (
                  <article
                    key={guide.id}
                    className="group rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 transition-colors hover:border-[var(--v2-action)]/45 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--v2-text-secondary)] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-semibold text-[var(--v2-brand)]">
                          {translateDifficulty(guide.difficulty, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {translateEstimatedTime(guide.estimatedTime, lang)}
                        </span>
                        {guide.pathways && guide.pathways.length > 1 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {lang === 'id'
                                ? `${guide.pathways.length} jalur kerja`
                                : `${guide.pathways.length} pathways`}
                            </span>
                          </>
                        )}
                      </span>
                      <span>
                        {lang === 'id'
                          ? `${guide.prompts.length} instruksi`
                          : `${guide.prompts.length} instructions`}
                        {guide.samples.length > 0 &&
                          (lang === 'id' ? ' · Ada contoh hasil' : ' · Includes example')}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-[19px] font-semibold leading-snug text-[var(--v2-text)]">
                      <button
                        type="button"
                        onClick={() => onOpenGuide(subCategory.id, guide.id)}
                        className="text-left transition-colors group-hover:text-[var(--v2-brand)] cursor-pointer"
                      >
                        {gSummary.title}
                      </button>
                    </h2>

                    <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
                      {gSummary.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-3.5">
                      <p className="text-[13px] text-[var(--v2-text-secondary)]">
                        <span className="font-semibold text-[var(--v2-text)]">
                          {lang === 'id' ? 'AI yang digunakan: ' : 'AI tools: '}
                        </span>
                        {guide.toolStack
                          .map((t) => translateToolLabel(t, lang))
                          .join(', ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => onOpenGuide(subCategory.id, guide.id)}
                        className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer"
                      >
                        <span>
                          {lang === 'id' ? 'Buka panduan' : 'Open guide'}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          ) : (
            <section
              data-testid="subcategory-prompt-catalog"
              className="mt-6 space-y-4"
            >
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-text-secondary)]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={promptQuery}
                  onChange={(e) => setPromptQuery(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Cari judul instruksi, tujuan, atau /KODE...'
                      : 'Search instruction title, goal, or /CODE...'
                  }
                  className="h-11 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] pl-10 pr-9 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:border-[var(--v2-action)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
                />
                {promptQuery && (
                  <button
                    type="button"
                    onClick={() => setPromptQuery('')}
                    aria-label={lang === 'id' ? 'Hapus pencarian' : 'Clear search'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {filteredPrompts.map(
                  ({ guide, guideTitle, prompt, meta, shortcut }) => (
                    <article
                      key={`${guide.id}-${prompt.id}`}
                      data-testid={`subdir-prompt-card-${prompt.id}`}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 transition-colors hover:border-[var(--v2-action)]/45"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                          <span
                            className={
                              prompt.kind === 'kickoff'
                                ? 'text-[var(--v2-brand)]'
                                : 'text-[var(--v2-text-secondary)]'
                            }
                          >
                            {prompt.kind === 'kickoff'
                              ? lang === 'id'
                                ? 'Instruksi Awal'
                                : 'Initial Instruction'
                              : lang === 'id'
                                ? 'Instruksi Tambahan'
                                : 'Additional Instruction'}
                          </span>
                          {shortcut && (
                            <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                              {shortcut.code}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[var(--v2-text)]">
                          {meta.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                          {meta.intent}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--v2-border)] pt-3">
                        <span className="min-w-0 truncate text-[12px] text-[var(--v2-text-secondary)]">
                          {guideTitle}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenGuide(
                              subCategory.id,
                              guide.id,
                              undefined,
                              prompt.id
                            )
                          }
                          className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                        >
                          <span>
                            {lang === 'id' ? 'Isi instruksi' : 'Open instruction'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  )
                )}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
