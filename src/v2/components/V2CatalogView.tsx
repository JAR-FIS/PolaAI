import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  FolderOpen,
  Hourglass,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PLAYBOOK_CATEGORIES, PROFESSIONS } from '../../data/playbooks';
import {
  translateProfession,
  translateSubCategory,
} from '../../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  CategoryId,
  PlaybookGuide,
  PlaybookPillarId,
  SpecificProfessionRole,
} from '../../types/playbook';
import {
  V2_PILLAR_ORDER,
  filterCatalogGuides,
  getV2PillarDisplayTitle,
  getV2PillarShortDescription,
} from '../phase2Helpers';

interface V2CatalogViewProps {
  lang: AppLanguage;
  initialPillarId?: PlaybookPillarId | 'all';
  onSelectPillarRoute: (pillarId: PlaybookPillarId | 'all') => void;
  onOpenSubCategory: (subCategoryId: CategoryId) => void;
  onOpenGuide: (
    subCategoryId: CategoryId,
    guideId: string,
    sampleId?: string,
    promptId?: string
  ) => void;
}

/**
 * Surfaces material preparation info on catalog cards ONLY when genuinely needed
 * (e.g. 2-AI workflow, photo upload, or special external tool setup).
 */
function getMaterialPrepHint(
  guide: PlaybookGuide,
  categoryId: CategoryId,
  lang: AppLanguage
): string | null {
  if (guide.workflowMode === 'multi-role') {
    return lang === 'id'
      ? 'Perlu 2 aplikasi AI (merencanakan & mengerjakan)'
      : 'Uses 2 AI apps (planning & execution)';
  }
  if (categoryId === 'edit-photo' || categoryId === 'upgrade-photo') {
    return lang === 'id'
      ? 'Siapkan foto sumber sebelum mulai'
      : 'Prepare a source photo before starting';
  }
  if (categoryId === 'chatbot-telegram' || categoryId === 'deployment-hosting') {
    return lang === 'id'
      ? 'Perlu akun layanan eksternal terkait'
      : 'Requires the related external service account';
  }
  if (guide.pathways && guide.pathways.length > 1) {
    return lang === 'id'
      ? `${guide.pathways.length} pilihan cara kerja`
      : `${guide.pathways.length} workflow options`;
  }
  return null;
}

export function V2CatalogView({
  lang,
  initialPillarId = 'all',
  onSelectPillarRoute,
  onOpenSubCategory,
  onOpenGuide,
}: V2CatalogViewProps) {
  const [selectedPillar, setSelectedPillar] = useState<PlaybookPillarId | 'all'>(
    initialPillarId
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [showSubCategoryIndex, setShowSubCategoryIndex] = useState(false);

  const activeAdditionalFilterCount =
    (selectedSubCategory !== 'all' ? 1 : 0) + (selectedRole !== 'all' ? 1 : 0);

  // Keep synced when navigating via #/kategori/{pillarId} or #/panduan
  useEffect(() => {
    setSelectedPillar(initialPillarId);
    setSelectedSubCategory('all');
  }, [initialPillarId]);

  const allRoles = useMemo(
    () =>
      PROFESSIONS.filter(
        (role): role is SpecificProfessionRole => role !== 'Semua Profesi'
      ),
    []
  );

  // Sub-categories available within the currently selected pillar
  const pillarSubCategories = useMemo(() => {
    if (selectedPillar === 'all') return PLAYBOOK_CATEGORIES;
    return PLAYBOOK_CATEGORIES.filter((c) => c.pillarId === selectedPillar);
  }, [selectedPillar]);

  const upcomingSubCategories = useMemo(
    () =>
      pillarSubCategories.filter(
        (c) => Boolean(c.comingSoon) && c.guides.length === 0
      ),
    [pillarSubCategories]
  );

  const filteredGuides = useMemo(
    () =>
      filterCatalogGuides(PLAYBOOK_CATEGORIES, {
        pillarId: selectedPillar,
        subCategoryId: selectedSubCategory,
        role: selectedRole,
        query,
        lang,
      }),
    [selectedPillar, selectedSubCategory, selectedRole, query, lang]
  );

  const totalGuidesInScope = useMemo(
    () => pillarSubCategories.reduce((sum, c) => sum + c.guides.length, 0),
    [pillarSubCategories]
  );

  const hasActiveFilters =
    selectedSubCategory !== 'all' ||
    selectedRole !== 'all' ||
    query.trim().length > 0;

  const handlePillarClick = (pillarId: PlaybookPillarId | 'all') => {
    setSelectedPillar(pillarId);
    setSelectedSubCategory('all');
    onSelectPillarRoute(pillarId);
  };

  const resetFilters = () => {
    setSelectedSubCategory('all');
    setSelectedRole('all');
    setQuery('');
  };

  const headingTitle =
    selectedPillar === 'all'
      ? lang === 'id'
        ? 'Pilih pekerjaanmu'
        : 'Choose your task'
      : getV2PillarDisplayTitle(selectedPillar, lang);

  const headingDesc =
    selectedPillar === 'all'
      ? lang === 'id'
        ? 'Cari pekerjaan yang ingin kamu selesaikan atau pilih salah satu bidang di bawah untuk membuka Master Prompt siap pakai.'
        : 'Search for the task you want to finish or pick a work domain below to open ready-to-use Master Prompts.'
      : getV2PillarShortDescription(selectedPillar, lang);

  return (
    <main
      data-testid="v2-catalog-page"
      className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Page Header */}
      <header className="max-w-[720px]">
        <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
          {lang === 'id' ? 'Master Prompt' : 'Master Prompt'}
        </p>
        <h1 className="mt-1 text-balance text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[34px]">
          {headingTitle}
        </h1>
        <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
          {headingDesc}
        </p>
      </header>

      {/* Primary Search + Additional Filters */}
      <section
        aria-label={lang === 'id' ? 'Cari dan saring pekerjaan' : 'Search and filter tasks'}
        className="mt-7 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Primary Search Input */}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="text"
              data-testid="v2-catalog-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari pekerjaan (mis. buat poster, tulis caption, edit foto, Excel, vibe coding)...'
                  : 'Search tasks (e.g. poster, caption, photo edit, Excel, vibe coding)...'
              }
              aria-label={
                lang === 'id' ? 'Cari Master Prompt di katalog' : 'Search Master Prompts in catalog'
              }
              className="h-11 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] pl-10 pr-9 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'id' ? 'Hapus pencarian' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Collapsible Additional Filters Toggle */}
          <button
            type="button"
            data-testid="v2-catalog-more-filters-btn"
            aria-expanded={showMoreFilters}
            onClick={() => setShowMoreFilters((prev) => !prev)}
            className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-3.5 text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
              showMoreFilters || activeAdditionalFilterCount > 0
                ? 'border-[var(--v2-brand)]/45 bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]'
                : 'border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text)] hover:border-[var(--v2-action)]/45'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'id' ? 'Filter Tambahan' : 'More Filters'}</span>
            {activeAdditionalFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-[var(--v2-brand)] px-1.5 text-[11px] font-bold text-white tabular-nums">
                {activeAdditionalFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* 5 Work Domains */}
        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Bidang pekerjaan' : 'Work domains'}
          className="mt-3.5 flex flex-wrap gap-2 border-t border-[var(--v2-border)] pt-3.5"
        >
          <button
            type="button"
            role="tab"
            data-testid="v2-pillar-tab-all"
            aria-selected={selectedPillar === 'all'}
            onClick={() => handlePillarClick('all')}
            className={`rounded-xl border px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
              selectedPillar === 'all'
                ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                : 'border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/40 hover:text-[var(--v2-text)]'
            }`}
          >
            {lang === 'id' ? 'Semua Bidang' : 'All Domains'}
          </button>

          {V2_PILLAR_ORDER.map((pillarId) => {
            const active = selectedPillar === pillarId;
            return (
              <button
                key={pillarId}
                type="button"
                role="tab"
                data-testid={`v2-pillar-tab-${pillarId}`}
                aria-selected={active}
                onClick={() => handlePillarClick(pillarId)}
                className={`rounded-xl border px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                  active
                    ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                    : 'border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/40 hover:text-[var(--v2-text)]'
                }`}
              >
                {getV2PillarDisplayTitle(pillarId, lang)}
              </button>
            );
          })}
        </div>

        {/* Collapsible Topic & Profession Filters */}
        {(showMoreFilters || activeAdditionalFilterCount > 0) && (
          <div
            data-testid="v2-catalog-more-filters-panel"
            className="mt-3 grid grid-cols-1 gap-3 border-t border-[var(--v2-border)] pt-3 sm:grid-cols-2"
          >
            <div>
              <label
                htmlFor="v2-catalog-sub"
                className="mb-1.5 block text-[12px] font-medium text-[var(--v2-text-secondary)]"
              >
                {lang === 'id' ? 'Saring menurut topik' : 'Filter by topic'}
              </label>
              <select
                id="v2-catalog-sub"
                data-testid="v2-catalog-sub-filter"
                value={selectedSubCategory}
                onChange={(e) => setSelectedSubCategory(e.target.value)}
                className="h-11 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 text-[14px] text-[var(--v2-text)] focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
              >
                <option value="all">
                  {lang === 'id'
                    ? `Semua Topik (${pillarSubCategories.length})`
                    : `All Topics (${pillarSubCategories.length})`}
                </option>
                {pillarSubCategories
                  .filter((c) => c.guides.length > 0)
                  .map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {translateSubCategory(cat, lang).title} ({cat.guides.length})
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="v2-catalog-role"
                className="mb-1.5 block text-[12px] font-medium text-[var(--v2-text-secondary)]"
              >
                {lang === 'id' ? 'Saring menurut profesi' : 'Filter by role'}
              </label>
              <select
                id="v2-catalog-role"
                data-testid="v2-catalog-role-filter"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="h-11 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 text-[14px] text-[var(--v2-text)] focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
              >
                <option value="all">
                  {lang === 'id' ? 'Semua Profesi' : 'All Roles'}
                </option>
                {allRoles.map((role) => (
                  <option key={role} value={role}>
                    {translateProfession(role, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Result Count & Subcategory Directory Toggle */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--v2-border)] pt-3 text-[13px] text-[var(--v2-text-secondary)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="tabular-nums font-medium text-[var(--v2-text)]">
              {lang === 'id'
                ? `Menampilkan ${filteredGuides.length} dari ${totalGuidesInScope} pekerjaan`
                : `Showing ${filteredGuides.length} of ${totalGuidesInScope} tasks`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
              >
                {lang === 'id' ? 'Reset saringan' : 'Reset filters'}
              </button>
            )}
          </div>

          <button
            type="button"
            data-testid="v2-toggle-subcategories-btn"
            onClick={() => setShowSubCategoryIndex((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--v2-brand)] hover:underline cursor-pointer"
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            <span>
              {showSubCategoryIndex
                ? lang === 'id'
                  ? 'Sembunyikan daftar topik'
                  : 'Hide topic index'
                : lang === 'id'
                  ? `Lihat daftar topik (${pillarSubCategories.length})`
                  : `Browse topic index (${pillarSubCategories.length})`}
            </span>
          </button>
        </div>

        {/* Optional Collapsible Subcategory Index (preserves direct access to all 27 topics) */}
        {showSubCategoryIndex && (
          <div
            data-testid="v2-subcategories-index"
            className="mt-4 grid grid-cols-1 gap-2 border-t border-[var(--v2-border)] pt-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pillarSubCategories.map((cat) => {
              const loc = translateSubCategory(cat, lang);
              const isComingSoon =
                Boolean(cat.comingSoon) && cat.guides.length === 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenSubCategory(cat.id)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--v2-action)]/45 hover:bg-[var(--v2-surface)] cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-[var(--v2-text)] group-hover:text-[var(--v2-brand)]">
                      {loc.title}
                    </p>
                    <p className="text-[12px] text-[var(--v2-text-secondary)] tabular-nums">
                      {isComingSoon
                        ? lang === 'id'
                          ? 'Segera hadir'
                          : 'Coming soon'
                        : lang === 'id'
                          ? `${cat.guides.length} panduan`
                          : `${cat.guides.length} guides`}
                    </p>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Simplified Guide Cards (Title, 1 Description/Main Outcome, Material Prep Info if applicable) */}
      <section
        aria-label={lang === 'id' ? 'Daftar pekerjaan' : 'Task list'}
        className="mt-7"
      >
        {filteredGuides.length === 0 ? (
          <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-6 py-12 text-center">
            <SlidersHorizontal
              className="mx-auto h-6 w-6 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
            <h2 className="mt-3 text-[17px] font-semibold text-[var(--v2-text)]">
              {lang === 'id'
                ? 'Belum ada pekerjaan yang cocok dengan pencarianmu.'
                : 'No tasks matched your current filters.'}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
              {lang === 'id'
                ? 'Coba hapus kata kunci atau pilih bidang pekerjaan lain.'
                : 'Try clearing your search or choosing another work domain.'}
            </p>
            <button
              type="button"
              onClick={() => {
                handlePillarClick('all');
                resetFilters();
              }}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-[var(--v2-action)] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer"
            >
              {lang === 'id' ? 'Tampilkan Semua Pekerjaan' : 'Show All Tasks'}
            </button>
          </div>
        ) : (
          <div
            data-testid="v2-catalog-guides-grid"
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {filteredGuides.map((item) => {
              const prepHint = getMaterialPrepHint(
                item.guide,
                item.category.id,
                lang
              );

              return (
                <article
                  key={`${item.category.id}-${item.guide.id}`}
                  data-testid={`v2-catalog-card-${item.guide.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 transition-colors hover:border-[var(--v2-action)]/45 sm:p-6"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenSubCategory(item.category.id)}
                      className="text-[12.5px] font-medium text-[var(--v2-brand)] hover:underline cursor-pointer"
                    >
                      {item.localizedCategoryTitle}
                    </button>

                    {/* Job Title */}
                    <h2 className="mt-1.5 text-[18px] font-semibold leading-snug text-[var(--v2-text)]">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenGuide(item.category.id, item.guide.id)
                        }
                        className="text-left transition-colors group-hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:underline"
                      >
                        {item.localizedTitle}
                      </button>
                    </h2>

                    {/* Single concise description / main outcome */}
                    <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
                      {item.localizedDescription}
                    </p>
                  </div>

                  {/* Clean footer row: optional material preparation info + Open action */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-3.5 text-[13px]">
                    {prepHint ? (
                      <span
                        data-testid={`v2-catalog-prep-${item.guide.id}`}
                        className="text-[var(--v2-text-secondary)]"
                      >
                        {prepHint}
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onOpenGuide(item.category.id, item.guide.id)
                      }
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer"
                    >
                      <span>{lang === 'id' ? 'Buka panduan' : 'Open guide'}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Honest Coming Soon topics (if any in selected pillar) */}
      {upcomingSubCategories.length > 0 && !hasActiveFilters && (
        <section
          aria-label={lang === 'id' ? 'Topik mendatang' : 'Upcoming topics'}
          className="mt-10 border-t border-[var(--v2-border)] pt-8"
        >
          <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'id' ? 'Topik yang sedang disiapkan' : 'Upcoming topics'}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {upcomingSubCategories.map((cat) => {
              const loc = translateSubCategory(cat, lang);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenSubCategory(cat.id)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-left transition-colors hover:border-[var(--v2-action)]/40 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Hourglass
                      className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[var(--v2-text)]">
                        {loc.title}
                      </p>
                      <p className="text-[12px] text-[var(--v2-text-secondary)]">
                        {lang === 'id'
                          ? 'Materi sedang dikurasi'
                          : 'Content in curation'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
