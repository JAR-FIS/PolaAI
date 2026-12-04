import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  ClipboardCopy,
  Code2,
  Layers,
  PenLine,
  Search,
  X,
} from 'lucide-react';
import {
  AI_SHORTCUT_CATEGORIES,
  AI_SHORTCUT_QUICK_STARTERS,
  buildCopyableShortcutInstruction,
  loadAiShortcutCatalog,
  loadAiShortcutCurationReport,
  searchAiShortcuts,
  type AiShortcutCategoryId,
  type AiShortcutCurationReport,
  type AiShortcutEntry,
} from '../data/aiShortcuts';
import type { AppLanguage, ToastTone } from '../types/playbook';
import {
  filterTextShortcutsByPlatform,
  getAvailableTextPlatforms,
  paginateShortcutList,
} from '../v2/alatBantuPhase4Helpers';

const PAGE_SIZE = 24;

interface AiTextShortcutsPanelProps {
  lang: AppLanguage;
  query: string;
  onChangeQuery: (nextQuery: string) => void;
  onSelectEntry: (entry: AiShortcutEntry) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
}

const CATEGORY_ICON_MAP = {
  PenLine,
  BookOpen,
  Search,
  Briefcase,
  Code2,
  Layers,
} as const;

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}

export function AiTextShortcutsPanel({
  lang,
  query,
  onChangeQuery,
  onSelectEntry,
  onShowToast,
}: AiTextShortcutsPanelProps) {
  const [entries, setEntries] = useState<AiShortcutEntry[] | null>(null);
  const [report, setReport] = useState<AiShortcutCurationReport | null>(null);
  const [loadError, setLoadError] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<
    AiShortcutCategoryId | 'all'
  >('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [activeStarterId, setActiveStarterId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([loadAiShortcutCatalog(), loadAiShortcutCurationReport()])
      .then(([catalogData, reportData]) => {
        if (!active) return;
        setEntries(catalogData);
        setReport(reportData);
        setLoadError(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeStarter = useMemo(
    () =>
      activeStarterId
        ? AI_SHORTCUT_QUICK_STARTERS.find((s) => s.id === activeStarterId) ??
          null
        : null,
    [activeStarterId]
  );

  const availablePlatforms = useMemo(
    () => (entries ? getAvailableTextPlatforms(entries) : []),
    [entries]
  );

  const filteredEntries = useMemo(() => {
    if (!entries) return [];
    const matched = searchAiShortcuts(entries, {
      query,
      category: selectedCategory,
      highlightIds: activeStarter?.highlightIds ?? [],
    });
    return filterTextShortcutsByPlatform(matched, selectedPlatform);
  }, [entries, query, selectedCategory, activeStarter, selectedPlatform]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: entries?.length ?? 0 };
    if (entries) {
      for (const item of entries) {
        counts[item.category] = (counts[item.category] ?? 0) + 1;
      }
    }
    return counts;
  }, [entries]);

  const { visibleItems, remainingCount, hasMore } = useMemo(
    () => paginateShortcutList(filteredEntries, visibleCount),
    [filteredEntries, visibleCount]
  );

  const handleApplyStarter = (starterId: string) => {
    const starter = AI_SHORTCUT_QUICK_STARTERS.find((s) => s.id === starterId);
    if (!starter) return;
    if (activeStarterId === starterId) {
      setActiveStarterId(null);
      onChangeQuery('');
      setSelectedCategory('all');
      setSelectedPlatform('all');
      setVisibleCount(PAGE_SIZE);
      return;
    }
    setActiveStarterId(starter.id);
    onChangeQuery(starter.query[lang]);
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleQueryInputChange = (val: string) => {
    setActiveStarterId(null);
    onChangeQuery(val);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectCategory = (catId: AiShortcutCategoryId | 'all') => {
    setSelectedCategory(catId);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectPlatform = (platform: string) => {
    setSelectedPlatform(platform);
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setActiveStarterId(null);
    onChangeQuery('');
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleQuickCopyInstruction = async (entry: AiShortcutEntry) => {
    const fullInstruction = buildCopyableShortcutInstruction(entry, lang);
    const ok = await copyTextToClipboard(fullInstruction);
    setCopiedId(entry.id);
    onShowToast(
      ok
        ? lang === 'en'
          ? `Full instruction for ${entry.code} copied! Paste it into your AI app.`
          : `Instruksi lengkap untuk ${entry.code} disalin! Tempelkan ke aplikasi AI.`
        : lang === 'en'
          ? 'Could not copy automatically. Open Details to copy manually.'
          : 'Gagal menyalin otomatis. Buka Detail untuk menyalin manual.',
      ok ? 'default' : 'amber'
    );
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entry.id ? null : prev));
    }, 2000);
  };

  if (loadError) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-amber-300/60 bg-amber-50/75 p-6 text-center text-[14px] text-amber-950 dark:border-amber-700/40 dark:bg-amber-950/25 dark:text-amber-200"
      >
        {lang === 'en'
          ? 'Unable to load the AI Text Shortcuts catalog right now. Please refresh the page.'
          : 'Gagal memuat katalog Pintasan Teks & Pekerjaan saat ini. Silakan muat ulang halaman.'}
      </div>
    );
  }

  if (!entries) {
    return (
      <div
        aria-busy="true"
        aria-label={
          lang === 'en'
            ? 'Loading AI text shortcuts'
            : 'Memuat pintasan teks AI'
        }
        className="space-y-4"
      >
        <div className="h-28 animate-pulse rounded-2xl bg-[var(--v2-surface)]" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="h-36 animate-pulse rounded-2xl bg-[var(--v2-surface)]" />
          <div className="h-36 animate-pulse rounded-2xl bg-[var(--v2-surface)]" />
          <div className="h-36 animate-pulse rounded-2xl bg-[var(--v2-surface)]" />
          <div className="h-36 animate-pulse rounded-2xl bg-[var(--v2-surface)]" />
        </div>
      </div>
    );
  }

  const totalCount = entries.length;
  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedPlatform !== 'all';

  return (
    <div className="space-y-5" data-testid="ai-text-shortcuts-panel">
      {/* Search, Quick Needs & Metadata Filters */}
      <section
        aria-label={
          lang === 'en'
            ? 'Search and filter AI text shortcuts'
            : 'Cari dan saring pintasan teks AI'
        }
        className="space-y-4 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="text"
              data-testid="text-shortcuts-search-input"
              value={query}
              onChange={(e) => handleQueryInputChange(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search by need, benefit, or code (e.g. summarize, improve writing, risk, TLDR)...'
                  : 'Cari berdasarkan manfaat, tugas, atau kode (mis. meringkas, perbaiki tulisan, risiko, TLDR)...'
              }
              aria-label={
                lang === 'en'
                  ? 'Search AI text shortcuts'
                  : 'Cari pintasan teks AI'
              }
              className="h-11 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] pl-10 pr-9 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/75 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryInputChange('')}
                aria-label={
                  lang === 'en' ? 'Clear search query' : 'Hapus kata pencarian'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {availablePlatforms.length > 1 && (
            <label className="flex shrink-0 items-center gap-2 text-[13px] text-[var(--v2-text-secondary)]">
              <span className="sr-only">
                {lang === 'en' ? 'Filter by platform' : 'Filter platform'}
              </span>
              <select
                data-testid="text-shortcuts-platform-select"
                value={selectedPlatform}
                onChange={(e) => handleSelectPlatform(e.target.value)}
                aria-label={
                  lang === 'en' ? 'Filter by AI platform' : 'Filter platform AI'
                }
                className="h-11 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 text-[13px] font-medium text-[var(--v2-text)] focus:border-[var(--v2-action)] focus:outline-none"
              >
                <option value="all">
                  {lang === 'en' ? 'All platforms' : 'Semua platform'}
                </option>
                {availablePlatforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {/* Quick Everyday Needs */}
        <div className="space-y-2">
          <p className="text-[12px] font-semibold text-[var(--v2-text-secondary)]">
            {lang === 'en' ? 'Common needs:' : 'Kebutuhan umum:'}
          </p>
          <div
            data-testid="text-shortcuts-quick-starters"
            className="flex flex-wrap gap-2"
          >
            {AI_SHORTCUT_QUICK_STARTERS.map((starter) => {
              const isSelected = activeStarterId === starter.id;
              return (
                <button
                  key={starter.id}
                  type="button"
                  data-testid={`quick-starter-${starter.id}`}
                  aria-pressed={isSelected}
                  onClick={() => handleApplyStarter(starter.id)}
                  className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--v2-action)] text-white'
                      : 'border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)]'
                  }`}
                >
                  {starter.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Categories + All */}
        <div
          role="group"
          aria-label={
            lang === 'en' ? 'Shortcut categories' : 'Kategori pintasan teks'
          }
          className="flex flex-wrap gap-2 border-t border-[var(--v2-border)] pt-3.5"
        >
          <button
            type="button"
            data-testid="text-cat-all"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => handleSelectCategory('all')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[var(--v2-action)] text-white'
                : 'border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)]'
            }`}
          >
            <span>
              {lang === 'en' ? `All (${totalCount})` : `Semua (${totalCount})`}
            </span>
          </button>

          {AI_SHORTCUT_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICON_MAP[cat.icon];
            const active = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                data-testid={`text-cat-${cat.id}`}
                aria-pressed={active}
                onClick={() => handleSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--v2-action)] text-white'
                    : 'border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {cat.label[lang]} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Accurate Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--v2-text-secondary)]">
          <span data-testid="text-shortcuts-count" className="tabular-nums">
            {lang === 'en'
              ? `Showing ${visibleItems.length} of ${filteredEntries.length} matched (${totalCount} total)`
              : `Menampilkan ${visibleItems.length} dari ${filteredEntries.length} hasil (${totalCount} total)`}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-[12px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'Reset filters' : 'Reset filter'}
            </button>
          )}
        </div>
      </section>

      {/* Compact Scannable Cards Grid (Benefit Title Dominant Over Shortcut Code) */}
      <section
        aria-label={
          lang === 'en'
            ? 'AI Text Shortcuts list'
            : 'Daftar Pintasan Teks & Pekerjaan'
        }
        data-testid="text-shortcuts-grid"
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {visibleItems.map((entry) => {
          const isCopied = copiedId === entry.id;
          const catMeta = AI_SHORTCUT_CATEGORIES.find(
            (c) => c.id === entry.category
          );

          return (
            <article
              key={entry.id}
              data-testid={`text-shortcut-card-${entry.id}`}
              className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 transition-colors hover:border-[var(--v2-action)]/45"
            >
              <div>
                {/* Benefit Title Dominant */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[16px] font-bold leading-snug text-[var(--v2-text)]">
                    {entry.title[lang]}
                  </h3>
                  <code className="shrink-0 rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-text-secondary)]">
                    {entry.code}
                  </code>
                </div>

                {/* Short Benefit Description */}
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {entry.description[lang]}
                </p>

                {/* Subtle Metadata */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--v2-text-secondary)]">
                  {catMeta && (
                    <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 font-semibold text-[var(--v2-brand)]">
                      {catMeta.label[lang]}
                    </span>
                  )}
                  {entry.platforms.slice(0, 2).map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2 py-0.5 font-medium"
                    >
                      {platform}
                    </span>
                  ))}
                  {entry.kind === 'platform-capability' && (
                    <span className="rounded-md border border-amber-300/60 bg-amber-50/75 px-2 py-0.5 font-semibold text-amber-900 dark:border-amber-700/40 dark:bg-amber-950/30 dark:text-amber-200">
                      {lang === 'en' ? 'Platform-specific' : 'Khusus platform'}
                    </span>
                  )}
                </div>
              </div>

              {/* Clean Compact Footer */}
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--v2-border)] pt-3.5">
                <button
                  type="button"
                  data-testid={`open-detail-shortcut-${entry.id}`}
                  onClick={() => onSelectEntry(entry)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                >
                  <span>{lang === 'en' ? 'View Details' : 'Lihat Detail'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  data-testid={`copy-full-shortcut-${entry.id}`}
                  onClick={() => handleQuickCopyInstruction(entry)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Copied' : 'Disalin'}</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'en' ? 'Copy Instruction' : 'Salin Instruksi'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}

        {filteredEntries.length === 0 && (
          <div className="col-span-full rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center text-[14px] text-[var(--v2-text-secondary)]">
            <p className="font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? `No text shortcuts matched "${query}".`
                : `Tidak ada pintasan teks yang cocok dengan "${query}".`}
            </p>
            <p className="mt-1 text-[13px]">
              {lang === 'en'
                ? 'Try everyday words like "summarize", "improve writing", "risk", or reset your filters.'
                : 'Coba kata sehari-hari seperti "meringkas", "perbaiki tulisan", "risiko", atau reset filter.'}
            </p>
          </div>
        )}
      </section>

      {/* Load More Pagination */}
      {hasMore && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            data-testid="load-more-shortcuts"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--v2-brand)] transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)] cursor-pointer"
          >
            <span>
              {lang === 'en'
                ? `Show More (${Math.min(PAGE_SIZE, remainingCount)} next · ${remainingCount} remaining)`
                : `Tampilkan Lebih Banyak (${Math.min(PAGE_SIZE, remainingCount)} berikutnya · sisa ${remainingCount})`}
            </span>
          </button>
        </div>
      )}

      {/* Honest Source Attribution & Curation Transparency */}
      {report && (
        <section
          aria-label={
            lang === 'en' ? 'Source attribution' : 'Atribusi sumber & kurasi'
          }
          data-testid="text-shortcuts-attribution"
          className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 text-[12px] leading-relaxed text-[var(--v2-text-secondary)]"
        >
          <p className="font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'Source Attribution & Curation Transparency'
              : 'Atribusi Sumber & Transparansi Kurasi'}
          </p>
          <p className="mt-1">
            {lang === 'en'
              ? `Curated from Maverick AI (${report.sources.maverickAi.extractedRowCount} entries) and T-Minus AI (${report.sources.tMinusAi.extractedRowCount} entries). Out of ${report.totals.rawExtractedTotal} raw entries, ${report.totals.mergedDuplicatesCount} overlapping duplicates were merged (e.g. TLDR + /TLDL), ${report.totals.excludedCount} unsafe or unsupported entries were excluded, and ${report.totals.approvedPublicCount} clear bilingual shortcuts are published here.`
              : `Dikurasi dari dokumen referensi Maverick AI (${report.sources.maverickAi.extractedRowCount} entri) dan T-Minus AI (${report.sources.tMinusAi.extractedRowCount} entri). Dari ${report.totals.rawExtractedTotal} entri mentah, ${report.totals.mergedDuplicatesCount} duplikat digabungkan (mis. TLDR + /TLDL), ${report.totals.excludedCount} entri tidak aman atau tidak relevan disaring keluar, dan ${report.totals.approvedPublicCount} pintasan siap pakai ditampilkan secara jujur di sini.`}
          </p>
        </section>
      )}
    </div>
  );
}
