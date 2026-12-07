import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Search,
  X,
} from 'lucide-react';
import {
  PUSTAKA_REPOSITORIES,
  PUSTAKA_REPO_CATEGORIES,
  getPustakaRepoById,
} from '../../../data/pustakaPraktis';
import type {
  AppLanguage,
  PustakaCrossLink,
  PustakaRepoCategory,
} from '../../../types/playbook';
import {
  getConceptIdForArtifactKind,
  getRepoCategoryLabel,
} from '../../pustakaPhase3Helpers';

interface PustakaToolsViewProps {
  lang: AppLanguage;
  activeItemId?: string;
  onBackToHub: () => void;
  onSelectRepo: (repoId?: string) => void;
  onOpenDasarConcept: (conceptId: string) => void;
  onCrossLink: (link: PustakaCrossLink) => void;
}

export function PustakaToolsView({
  lang,
  activeItemId,
  onBackToHub,
  onSelectRepo,
  onOpenDasarConcept,
  onCrossLink,
}: PustakaToolsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    'all' | PustakaRepoCategory
  >('all');
  const [query, setQuery] = useState('');

  const activeRepo = useMemo(
    () => getPustakaRepoById(activeItemId),
    [activeItemId]
  );

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUSTAKA_REPOSITORIES.filter((repo) => {
      if (categoryFilter !== 'all' && repo.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        repo.name,
        repo.summary.id,
        repo.summary.en,
        repo.primaryUseCase.id,
        repo.primaryUseCase.en,
        repo.requirements.id,
        repo.requirements.en,
        getRepoCategoryLabel(repo.category, 'id'),
        getRepoCategoryLabel(repo.category, 'en'),
        ...repo.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, query]);

  // =========================================================================
  // LEVEL 3: TOOL / REPOSITORY DETAIL VIEW
  // =========================================================================
  if (activeRepo) {
    const categoryLabel = getRepoCategoryLabel(activeRepo.category, lang);

    return (
      <article
        data-testid="pustaka-repo-detail"
        className="mx-auto max-w-[780px] space-y-8 pb-10"
      >
        <div>
          <button
            type="button"
            data-testid="pustaka-repo-back-btn"
            onClick={() => onSelectRepo(undefined)}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Back to Tool References'
                : 'Kembali ke Referensi Alat'}
            </span>
          </button>
        </div>

        <header className="space-y-3 border-b border-[var(--v2-border)] pb-6">
          <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
            {lang === 'en' ? 'Tool Reference' : 'Referensi Alat'} ·{' '}
            {categoryLabel}
          </p>
          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {activeRepo.name}
          </h1>
          <p className="text-[16px] leading-[1.7] text-[var(--v2-text-secondary)]">
            {activeRepo.summary[lang]}
          </p>
        </header>

        {/* Fungsi & Kapan Dibutuhkan */}
        <section className="space-y-5">
          <div className="rounded-2xl bg-[var(--v2-soft-accent)] p-6">
            <h2 className="text-[15px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en'
                ? 'Primary Use Case'
                : 'Fungsi & Kapan Dibutuhkan'}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-[var(--v2-text)]">
              {activeRepo.primaryUseCase[lang]}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
              {lang === 'en' ? 'Requirements & Setup Notes' : 'Persyaratan'}
            </h2>
            <p className="text-[15px] leading-[1.7] text-[var(--v2-text-secondary)]">
              {activeRepo.requirements[lang]}
            </p>
          </div>
        </section>

        {/* Batasan & Catatan Verifikasi Jujur */}
        <section className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
                {lang === 'en'
                  ? 'Limitations & Verification Note'
                  : 'Batasan & Catatan Verifikasi'}
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[var(--v2-text-secondary)]">
                {activeRepo.verificationNote[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* Official Link + Contextual Concept Link */}
        <section className="space-y-4 border-t border-[var(--v2-border)] pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={activeRepo.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="pustaka-repo-official-link"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-95"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Open Official GitHub Repository'
                  : 'Buka Repository Resmi di GitHub'}
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
            </a>

            {activeRepo.relatedLinks?.map((link, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onCrossLink(link)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-action)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
              >
                <span>{link.label[lang]}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </div>

          <p className="text-[13.5px] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'New to GitHub repositories? '
              : 'Belum terbiasa membuka halaman GitHub? '}
            <button
              type="button"
              onClick={() =>
                onOpenDasarConcept(getConceptIdForArtifactKind('repository'))
              }
              className="font-semibold text-[var(--v2-action)] hover:underline cursor-pointer"
            >
              {lang === 'en'
                ? 'Read what a Repository is in Start with Basics →'
                : 'Baca penjelasan Repository di Mulai dari Dasar →'}
            </button>
          </p>
        </section>
      </article>
    );
  }

  // =========================================================================
  // LEVEL 2: TOOL REFERENCES CATALOG VIEW
  // =========================================================================
  return (
    <div data-testid="pustaka-repo-catalog" className="space-y-8 pb-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === 'en' ? 'Back to Learn AI' : 'Kembali ke Belajar AI'}
          </span>
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[640px]">
            <h1 className="text-[26px] font-bold tracking-[-0.02em] text-[var(--v2-text)] sm:text-[30px]">
              {lang === 'en' ? 'Tool References' : 'Referensi Alat'}
            </h1>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Verified apps, open-source tools, and GitHub repositories curated to support your daily AI workflow.'
                : 'Kumpulan aplikasi, tools pendukung, dan repository resmi yang bisa membantu pekerjaanmu sehari-hari.'}
            </p>
          </div>

          <div className="w-full sm:w-[280px]">
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3.5 py-2.5 focus-within:border-[var(--v2-action)]">
              <Search
                className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={
                  lang === 'en' ? 'Search tool references' : 'Cari referensi alat'
                }
                placeholder={
                  lang === 'en' ? 'Search tools...' : 'Cari alat atau kegunaan...'
                }
                className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/80 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={lang === 'en' ? 'Clear' : 'Hapus'}
                  className="text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          aria-pressed={categoryFilter === 'all'}
          className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
            categoryFilter === 'all'
              ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
              : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
          }`}
        >
          {lang === 'en'
            ? `All (${PUSTAKA_REPOSITORIES.length})`
            : `Semua (${PUSTAKA_REPOSITORIES.length})`}
        </button>

        {PUSTAKA_REPO_CATEGORIES.map((cat) => {
          const active = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              aria-pressed={active}
              className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                  : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              {cat.label[lang]}
            </button>
          );
        })}
      </div>

      <p className="text-[13px] font-medium text-[var(--v2-text-secondary)] tabular-nums">
        {lang === 'en'
          ? `Showing ${filteredRepos.length} of ${PUSTAKA_REPOSITORIES.length} verified tools`
          : `Menampilkan ${filteredRepos.length} dari ${PUSTAKA_REPOSITORIES.length} alat terverifikasi`}
      </p>

      {/* Compact Scannable Cards: Nama, Kegunaan, Kapan dibutuhkan */}
      {filteredRepos.length === 0 ? (
        <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center">
          <p className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? `No tool matches "${query}".`
              : `Tidak ada alat yang cocok dengan "${query}".`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => (
            <button
              key={repo.id}
              type="button"
              data-testid={`pustaka-repo-card-${repo.id}`}
              onClick={() => onSelectRepo(repo.id)}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
            >
              <div>
                <p className="text-[12px] font-medium text-[var(--v2-brand)]">
                  {getRepoCategoryLabel(repo.category, lang)}
                </p>

                <h2 className="mt-2 text-[17px] font-semibold text-[var(--v2-text)]">
                  {repo.name}
                </h2>

                <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--v2-text)]">
                  {repo.primaryUseCase[lang]}
                </p>

                <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[var(--v2-text-secondary)]">
                  {repo.summary[lang]}
                </p>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 pt-2 text-[13px] font-semibold text-[var(--v2-action)]">
                <span>
                  {lang === 'en' ? 'View tool details' : 'Lihat detail alat'}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
