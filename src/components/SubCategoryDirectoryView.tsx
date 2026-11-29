import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  GitBranch,
  Hourglass,
  Layers,
  Signal,
  TerminalSquare,
} from 'lucide-react';
import {
  countSubCategorySamples,
  getPillarTitle,
  getSubCategoryCautions,
} from '../data/playbooks';
import type { PlaybookCategory, UtilityId } from '../types/playbook';
import { CategoryIcon } from './CategoryIcon';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { HomeInspectorContent } from './HomeMasterMenu';

interface SubCategoryDirectoryViewProps {
  subCategory: PlaybookCategory;
  breadcrumbSegments: BreadcrumbSegment[];
  onOpenGuide: (
    subCategoryId: PlaybookCategory['id'],
    guideId: string,
    sampleId?: string
  ) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onGoHome: () => void;
}

export function SubCategoryDirectoryView({
  subCategory,
  breadcrumbSegments,
  onOpenGuide,
  onOpenUtility,
  onGoHome,
}: SubCategoryDirectoryViewProps) {
  const pillarTitle = getPillarTitle(subCategory.pillarId);
  const totalSamples = countSubCategorySamples(subCategory);
  const isComingSoon =
    Boolean(subCategory.comingSoon) && subCategory.guides.length === 0;
  const subCautions = getSubCategoryCautions(subCategory.id);

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Sub-Category Header Card */}
        <section
          aria-label="Ringkasan Sub-Kategori"
          className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-7 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F6F4FF] text-[#7C3AED] ring-1 ring-purple-100 dark:bg-[#241C42] dark:text-purple-300 dark:ring-purple-800/50">
              <CategoryIcon name={subCategory.iconName} className="h-6 w-6" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold text-[#7C3AED] dark:text-purple-400">
                  {pillarTitle} · {isComingSoon ? 'Topik Mendatang' : 'Daftar Panduan'}
                </p>
                {isComingSoon && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300">
                    <Hourglass className="h-3 w-3" aria-hidden="true" />
                    Segera Hadir
                  </span>
                )}
              </div>
              <h1 className="mt-1 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {subCategory.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {subCategory.description}
              </p>

              {!isComingSoon && (
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1 text-[#523596] dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200">
                    <BookOpen
                      className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                      aria-hidden="true"
                    />
                    <span>{subCategory.guides.length} panduan tersedia</span>
                  </span>
                  {totalSamples > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1 text-[#523596] dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200">
                      <Layers
                        className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                        aria-hidden="true"
                      />
                      <span>{totalSamples} sampel kasus</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Coming Soon Polished Screen OR Guides Directory List */}
        {isComingSoon ? (
          <section
            aria-label="Status Segera Hadir"
            data-testid="coming-soon-panel"
            className="space-y-5"
          >
            <div className="rounded-2xl border border-purple-100/90 bg-[#F6F4FF]/70 p-6 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] sm:p-7 dark:border-purple-900/40 dark:bg-[#161229]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                  <Hourglass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Segera Hadir — Materi Sedang Dikurasi
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Panduan alur kerja dan koleksi Master Prompt untuk{' '}
                    <span className="font-bold text-slate-800 dark:text-white">
                      {subCategory.title}
                    </span>{' '}
                    sedang disiapkan langsung dari bahan teruji Owner PolaAI
                    agar tetap akurat, relevan, dan siap praktik tanpa template
                    kosong.
                  </p>
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kembali ke Beranda</span>
                  </button>
                </div>
              </div>
            </div>

            {subCautions.length > 0 && (
              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-5 sm:p-6 dark:border-amber-500/30 dark:bg-amber-950/25">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Prinsip &amp; Hal Penting untuk Topik Ini</span>
                </div>
                <ul className="mt-3.5 space-y-3">
                  {subCautions.map((caution, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-amber-200/70 bg-white/90 p-3.5 dark:border-amber-500/20 dark:bg-[#161229]"
                    >
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {caution.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {caution.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ) : (
          <section aria-label="Daftar Panduan dalam Sub-Kategori">
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Pilih Panduan Praktik
              </h2>
              <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                {subCategory.guides.length} panduan
              </span>
            </div>

            <div
              data-testid="subcategory-guides-grid"
              className="grid grid-cols-1 gap-4"
            >
              {subCategory.guides.map((guide, index) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => onOpenGuide(subCategory.id, guide.id)}
                  className="group flex flex-col rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 text-left shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/50 hover:shadow-[0_16px_36px_-12px_rgba(82,53,150,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-6 dark:border-purple-900/45 dark:bg-[#161229] dark:hover:border-purple-500/60 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)]"
                >
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="rounded-lg bg-[#F6F4FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#523596] tabular-nums dark:bg-[#241C42] dark:text-purple-200">
                        Panduan 0{index + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#7C3AED] dark:text-purple-300">
                        <Signal className="h-3.5 w-3.5" aria-hidden="true" />
                        {guide.difficulty}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {guide.estimatedTime}
                      </span>
                      {guide.pathways && guide.pathways.length > 1 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#7C3AED] dark:text-purple-300">
                            <GitBranch
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {guide.pathways.length} opsi jalur
                          </span>
                        </>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-purple-200/80 bg-[#F6F4FF] px-3 py-1 text-[11px] font-bold text-[#523596] tabular-nums dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200">
                      {guide.samples.length > 0 ? (
                        <>
                          <Layers
                            className="h-3 w-3 text-[#7C3AED] dark:text-purple-300"
                            aria-hidden="true"
                          />
                          <span>{guide.samples.length} sampel</span>
                        </>
                      ) : (
                        <>
                          <TerminalSquare
                            className="h-3 w-3 text-[#7C3AED] dark:text-purple-300"
                            aria-hidden="true"
                          />
                          <span>{guide.prompts.length} prompt</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#523596] dark:text-white dark:group-hover:text-purple-200">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {guide.description}
                  </p>

                  {/* Tool Stack Badges + CTA Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-purple-100/80 pt-4 dark:border-purple-900/40">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {guide.toolStack.map((tool, toolIdx) => (
                        <span
                          key={`${tool}-${toolIdx}`}
                          className="rounded-lg border border-purple-100 bg-[#F6F4FF] px-2.5 py-1 text-[11px] font-semibold text-[#523596] dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] transition-transform group-hover:translate-x-0.5 whitespace-nowrap dark:text-purple-300">
                      <span>Buka Panduan</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Mobile/Tablet Quick Picks (below lg) */}
        <div className="lg:hidden">
          <HomeInspectorContent
            onOpenGuide={onOpenGuide}
            onOpenUtility={onOpenUtility}
          />
        </div>
      </div>
    </main>
  );
}
