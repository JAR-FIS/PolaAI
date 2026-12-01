import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Code2,
  Copy,
  FileText,
  Info,
  Layers,
  PenLine,
  Search,
  Sparkles,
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
import { PostCopyNextSteps } from './PostCopyNextSteps';

const PAGE_SIZE = 24;

interface AiTextShortcutsPanelProps {
  lang: AppLanguage;
  query: string;
  onChangeQuery: (nextQuery: string) => void;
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
  onShowToast,
}: AiTextShortcutsPanelProps) {
  const [entries, setEntries] = useState<AiShortcutEntry[] | null>(null);
  const [report, setReport] = useState<AiShortcutCurationReport | null>(null);
  const [loadError, setLoadError] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<
    AiShortcutCategoryId | 'all'
  >('all');
  const [activeStarterId, setActiveStarterId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedState, setCopiedState] = useState<{
    id: string;
    mode: 'full' | 'code';
  } | null>(null);
  const [lastCopiedId, setLastCopiedId] = useState<string | null>(null);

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

  const filteredEntries = useMemo(() => {
    if (!entries) return [];
    return searchAiShortcuts(entries, {
      query,
      category: selectedCategory,
      highlightIds: activeStarter?.highlightIds ?? [],
    });
  }, [entries, query, selectedCategory, activeStarter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: entries?.length ?? 0 };
    if (entries) {
      for (const item of entries) {
        counts[item.category] = (counts[item.category] ?? 0) + 1;
      }
    }
    return counts;
  }, [entries]);

  const visibleEntries = useMemo(
    () => filteredEntries.slice(0, visibleCount),
    [filteredEntries, visibleCount]
  );

  const handleApplyStarter = (starterId: string) => {
    const starter = AI_SHORTCUT_QUICK_STARTERS.find((s) => s.id === starterId);
    if (!starter) return;
    if (activeStarterId === starterId) {
      setActiveStarterId(null);
      onChangeQuery('');
      setSelectedCategory('all');
      setVisibleCount(PAGE_SIZE);
      return;
    }
    setActiveStarterId(starter.id);
    onChangeQuery(starter.query[lang]);
    setSelectedCategory('all');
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

  const handleCopyFullInstruction = async (entry: AiShortcutEntry) => {
    const fullInstruction = buildCopyableShortcutInstruction(entry, lang);
    const ok = await copyTextToClipboard(fullInstruction);
    setCopiedState({ id: entry.id, mode: 'full' });
    setLastCopiedId(entry.id);
    onShowToast(
      ok
        ? lang === 'en'
          ? `Ready-to-use instruction for ${entry.code} copied!`
          : `Instruksi siap pakai untuk ${entry.code} berhasil disalin!`
        : lang === 'en'
          ? 'Could not access clipboard automatically. Open "How to Use" to copy manually.'
          : 'Gagal menyalin otomatis. Buka "Lihat Cara Menggunakan" untuk menyalin manual.',
      ok ? 'default' : 'amber'
    );
    window.setTimeout(() => {
      setCopiedState((prev) =>
        prev && prev.id === entry.id && prev.mode === 'full' ? null : prev
      );
    }, 2200);
  };

  const handleCopyCodeOnly = async (entry: AiShortcutEntry) => {
    const ok = await copyTextToClipboard(entry.code);
    setCopiedState({ id: entry.id, mode: 'code' });
    onShowToast(
      ok
        ? lang === 'en'
          ? `Label ${entry.code} copied. Remember to add your context or text when pasting into AI.`
          : `Kode ${entry.code} disalin. Tambahkan teks/konteks saat menempel di aplikasi AI.`
        : lang === 'en'
          ? `Copy shortcut code manually: ${entry.code}`
          : `Salin kode pintasan secara manual: ${entry.code}`,
      ok ? 'default' : 'amber'
    );
    window.setTimeout(() => {
      setCopiedState((prev) =>
        prev && prev.id === entry.id && prev.mode === 'code' ? null : prev
      );
    }, 2000);
  };

  if (loadError) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-sm text-amber-900 dark:border-amber-600/40 dark:bg-amber-950/30 dark:text-amber-200"
      >
        {lang === 'en'
          ? 'Unable to load the AI Text Shortcuts catalog right now. Please refresh the page.'
          : 'Gagal memuat katalog Pintasan Teks & Kerja saat ini. Silakan muat ulang halaman.'}
      </div>
    );
  }

  if (!entries) {
    return (
      <div
        aria-busy="true"
        aria-label={
          lang === 'en' ? 'Loading AI text shortcuts' : 'Memuat pintasan teks AI'
        }
        className="space-y-4"
      >
        <div className="h-36 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="h-44 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
          <div className="h-44 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
          <div className="h-44 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
          <div className="h-44 animate-pulse rounded-2xl bg-[#F4F0FF] dark:bg-[#1A1530]" />
        </div>
      </div>
    );
  }

  const totalCount = entries.length;

  return (
    <div className="space-y-5" data-testid="ai-text-shortcuts-panel">
      {/* Intro & Honest Disclaimer Card */}
      <section
        aria-label={
          lang === 'en'
            ? 'AI Shortcuts for Everyday Work'
            : 'Pintasan AI untuk Pekerjaan Sehari-hari'
        }
        className="rounded-2xl border border-purple-200/80 bg-gradient-to-br from-[#F4F0FF] via-[#F7F4FF] to-[#EFEAFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] sm:p-7 dark:border-purple-700/45 dark:bg-gradient-to-br dark:from-[#211A3B] dark:via-[#1D1735] dark:to-[#18132E] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.5)]"
      >
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-[#7C3AED] shadow-xs ring-1 ring-purple-200/80 dark:bg-[#141026]/85 dark:text-purple-300 dark:ring-purple-700/50">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/90 px-3 py-0.5 text-xs font-bold text-[#7C3AED] dark:border-purple-700/50 dark:bg-[#141026]/80 dark:text-purple-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {lang === 'en'
                ? `${totalCount} Curated Everyday AI Text Shortcuts`
                : `${totalCount} Pintasan Teks AI Terkurasi · Bahasa Sehari-hari`}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'en'
                ? 'AI Shortcuts for Everyday Work'
                : 'Pintasan AI untuk Pekerjaan Sehari-hari'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
              {lang === 'en'
                ? 'Find a practical prompting shorthand by typing your everyday task—summarizing long notes, improving writing, analyzing business risks, or debugging code—then copy the full ready-to-use instruction.'
                : 'Cari gaya instruksi cepat cukup dengan mengetik kebutuhan sehari-hari—seperti meringkas dokumen, memperbaiki tulisan, mencari risiko rencana, atau debugging kode—lalu salin instruksi lengkap siap pakai.'}
            </p>
          </div>
        </div>

        {/* Honest Non-Native Command Disclaimer */}
        <div
          data-testid="text-shortcuts-disclaimer"
          className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200/90 bg-amber-50/90 px-4 py-3.5 text-sm text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-100"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-bold">
              {lang === 'en'
                ? 'Honest note: Shorthand prompting patterns, not secret built-in AI commands'
                : 'Catatan jujur: Cara singkat menulis instruksi, bukan perintah rahasia bawaan AI'}
            </p>
            <p className="mt-1 text-xs leading-relaxed opacity-90 sm:text-sm">
              {lang === 'en'
                ? 'Shortcuts on this page are concise ways to write instructions, not secret commands that automatically unlock hidden AI features. Always copy the full instruction and include your text or context.'
                : 'Pintasan di halaman ini adalah cara singkat menulis instruksi, bukan perintah rahasia yang otomatis mengaktifkan fitur AI. Selalu salin instruksi lengkapnya dan sertakan teks atau konteks kebutuhanmu.'}
            </p>
          </div>
        </div>

        {/* Quick Starter Chips */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#523596] dark:text-purple-200">
            {lang === 'en'
              ? 'Start from a common task:'
              : 'Mulai cepat dari kebutuhan sehari-hari:'}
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
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]'
                      : 'border border-purple-200/80 bg-white/95 text-[#523596] hover:border-[#7C3AED] hover:bg-[#FAF8FF] dark:border-purple-700/50 dark:bg-[#141026]/85 dark:text-purple-200 dark:hover:bg-[#1F183B]'
                  }`}
                >
                  {starter.label[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search + Category Filter Card */}
      <section
        aria-label={
          lang === 'en'
            ? 'Search and filter AI text shortcuts'
            : 'Cari dan saring pintasan teks AI'
        }
        className="rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-4 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] sm:p-5 dark:border-purple-900/40 dark:bg-[#161229]"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400"
              aria-hidden="true"
            />
            <input
              type="text"
              data-testid="text-shortcuts-search-input"
              value={query}
              onChange={(e) => handleQueryInputChange(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search everyday task or code (e.g. summarize, improve writing, risk, debug, TLDR)...'
                  : 'Cari kebutuhan harian atau kode (mis. ringkas dokumen, perbaiki tulisan, risiko bisnis, debug, TLDR)...'
              }
              aria-label={
                lang === 'en'
                  ? 'Search AI text shortcuts'
                  : 'Cari pintasan teks AI'
              }
              className="h-11 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 pl-10 pr-9 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryInputChange('')}
                aria-label={
                  lang === 'en' ? 'Clear search query' : 'Hapus kata pencarian'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700 cursor-pointer dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <span
            data-testid="text-shortcuts-count"
            className="text-xs font-semibold text-slate-500 tabular-nums sm:text-sm dark:text-slate-400"
          >
            {lang === 'en'
              ? `Showing ${visibleEntries.length} of ${filteredEntries.length} matched (${totalCount} total)`
              : `Menampilkan ${visibleEntries.length} dari ${filteredEntries.length} hasil (${totalCount} total)`}
          </span>
        </div>

        {/* 6 Categories + All */}
        <div
          role="group"
          aria-label={
            lang === 'en' ? 'Shortcut categories' : 'Kategori pintasan teks'
          }
          className="mt-3.5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            data-testid="text-cat-all"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => handleSelectCategory('all')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]'
                : 'border border-purple-100 bg-[#F6F4FF] text-slate-700 hover:border-purple-300 hover:text-[#523596] dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-300'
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
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]'
                    : 'border border-purple-100 bg-[#F6F4FF] text-slate-700 hover:border-purple-300 hover:text-[#523596] dark:border-purple-900/45 dark:bg-[#1E1933] dark:text-slate-300'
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
      </section>

      {/* Shortcut Cards Grid */}
      <section
        aria-label={
          lang === 'en'
            ? 'AI Text Shortcuts list'
            : 'Daftar Pintasan Teks & Kerja AI'
        }
        data-testid="text-shortcuts-grid"
        className="grid grid-cols-1 items-start gap-4 md:grid-cols-2"
      >
        {visibleEntries.map((entry) => {
          const isExpanded = expandedId === entry.id;
          const isFullCopied =
            copiedState?.id === entry.id && copiedState.mode === 'full';
          const isCodeCopied =
            copiedState?.id === entry.id && copiedState.mode === 'code';
          const showNextSteps = lastCopiedId === entry.id;
          const catMeta = AI_SHORTCUT_CATEGORIES.find(
            (c) => c.id === entry.category
          );
          const fullPromptPreview = buildCopyableShortcutInstruction(
            entry,
            lang
          );

          return (
            <article
              key={entry.id}
              data-testid={`text-shortcut-card-${entry.id}`}
              className="flex flex-col justify-between rounded-2xl border border-purple-100/90 bg-[#FFFFFF] p-5 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:border-purple-300 dark:border-purple-900/45 dark:bg-[#161229] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)]"
            >
              <div>
                {/* Header Badges: Primary Code, Aliases, Category */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-lg bg-[#523596] px-2.5 py-1 font-mono text-xs font-extrabold tracking-wide text-white shadow-2xs dark:bg-[#7C3AED]">
                      {entry.code}
                    </span>
                    {entry.aliases.map((alias) => (
                      <span
                        key={alias}
                        className="inline-flex items-center rounded-md border border-purple-200 bg-[#F6F4FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#523596] dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200"
                      >
                        {alias}
                      </span>
                    ))}
                  </div>
                  {catMeta && (
                    <span className="rounded-lg bg-[#F6F4FF] px-2.5 py-1 text-[11px] font-bold text-[#523596] dark:bg-[#1E1933] dark:text-purple-200">
                      {catMeta.label[lang]}
                    </span>
                  )}
                </div>

                {/* Title + 1-line Plain Language Description */}
                <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                  {entry.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {entry.description[lang]}
                </p>

                {/* Platform Chips */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {entry.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-purple-100 bg-[#FAF8FF] px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-purple-900/40 dark:bg-[#1B1530] dark:text-slate-300"
                    >
                      {platform}
                    </span>
                  ))}
                  {entry.kind === 'platform-capability' && (
                    <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-200">
                      {lang === 'en' ? 'Platform-specific' : 'Khusus platform'}
                    </span>
                  )}
                </div>

                {/* Expandable 6-Point Novice Usage Drawer */}
                {isExpanded && (
                  <div
                    data-testid={`text-shortcut-details-${entry.id}`}
                    className="mt-4 space-y-3 rounded-xl border border-purple-200/80 bg-[#FAF8FF] p-4 text-xs leading-relaxed text-slate-700 dark:border-purple-800/50 dark:bg-[#130E24] dark:text-slate-200"
                  >
                    <div>
                      <p className="font-extrabold text-[#523596] dark:text-purple-200">
                        {lang === 'en' ? '1. Purpose' : '1. Fungsi'}
                      </p>
                      <p className="mt-0.5">{entry.description[lang]}</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-[#523596] dark:text-purple-200">
                        {lang === 'en' ? '2. When to use' : '2. Kapan dipakai'}
                      </p>
                      <p className="mt-0.5">{entry.whenToUse[lang]}</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-[#523596] dark:text-purple-200">
                        {lang === 'en'
                          ? '3. What to prepare'
                          : '3. Apa yang perlu disiapkan'}
                      </p>
                      <p className="mt-0.5">{entry.whatToPrepare[lang]}</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-[#523596] dark:text-purple-200">
                        {lang === 'en'
                          ? '4. Ready-to-use prompt example'
                          : '4. Contoh prompt siap pakai'}
                      </p>
                      <pre className="mt-1.5 whitespace-pre-wrap break-words rounded-lg border border-purple-200/70 bg-white p-3 font-mono text-[11.5px] leading-relaxed text-slate-800 dark:border-purple-800/50 dark:bg-[#1B1533] dark:text-slate-100">
                        {fullPromptPreview}
                      </pre>
                    </div>
                    <div>
                      <p className="font-extrabold text-[#523596] dark:text-purple-200">
                        {lang === 'en'
                          ? '5. How to run in your AI app'
                          : '5. Cara menjalankan di aplikasi AI'}
                      </p>
                      <p className="mt-0.5">{entry.howToRun[lang]}</p>
                    </div>
                    <div className="rounded-lg border border-amber-200/80 bg-amber-50/80 p-2.5 text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-100">
                      <p className="flex items-center gap-1.5 font-extrabold">
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />
                        <span>
                          {lang === 'en'
                            ? '6. Limitations & Source'
                            : '6. Batasan & Sumber'}
                        </span>
                      </p>
                      <p className="mt-1 opacity-90">{entry.limitations[lang]}</p>
                      {entry.sources.length > 0 && (
                        <p className="mt-1.5 text-[11px] font-semibold opacity-80">
                          {lang === 'en' ? 'Source:' : 'Sumber:'}{' '}
                          {entry.sources
                            .map(
                              (s) =>
                                `${s.sourceShort} (${s.originalCode}, hal. ${s.page})`
                            )
                            .join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {showNextSteps && (
                  <div className="mt-3">
                    <PostCopyNextSteps
                      lang={lang}
                      visible
                      domain="general"
                      workflowMode="single-agent"
                      compact
                    />
                  </div>
                )}
              </div>

              {/* Card Action Footer */}
              <div className="mt-4 space-y-2.5 border-t border-purple-100/80 pt-3.5 dark:border-purple-900/40">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid={`copy-full-shortcut-${entry.id}`}
                    onClick={() => handleCopyFullInstruction(entry)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#6D28D9] cursor-pointer dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    {isFullCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en'
                            ? 'Instruction Copied!'
                            : 'Instruksi Disalin!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <ClipboardCopy
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>
                          {lang === 'en'
                            ? 'Copy Ready-to-Use Instruction'
                            : 'Salin Instruksi Siap Pakai'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    data-testid={`copy-code-shortcut-${entry.id}`}
                    onClick={() => handleCopyCodeOnly(entry)}
                    aria-label={
                      lang === 'en'
                        ? `Copy code ${entry.code}`
                        : `Salin kode ${entry.code}`
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-[#F6F4FF] px-3 py-2.5 text-xs font-bold text-[#523596] transition-colors hover:border-purple-400 hover:bg-[#EFEAFF] cursor-pointer dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:bg-[#282047]"
                  >
                    {isCodeCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copied' : 'Disalin'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en' ? 'Copy Code' : 'Salin Kode'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  data-testid={`toggle-details-shortcut-${entry.id}`}
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#523596] cursor-pointer dark:text-slate-400 dark:hover:text-purple-200"
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'en'
                          ? 'Hide Usage Guide'
                          : 'Tutup Cara Menggunakan'}
                      </span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'en'
                          ? 'See How to Use (6 Points)'
                          : 'Lihat Cara Menggunakan'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}

        {filteredEntries.length === 0 && (
          <div className="col-span-full rounded-2xl border border-purple-100 bg-[#F6F4FF]/70 p-8 text-center text-sm text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
            <p className="font-bold text-slate-800 dark:text-white">
              {lang === 'en'
                ? `No text shortcuts matched "${query}".`
                : `Tidak ada pintasan teks yang cocok dengan "${query}".`}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? 'Try everyday phrases like "summarize", "improve writing", "risk", or pick one of the quick-starter buttons above.'
                : 'Coba kata sehari-hari seperti "ringkas dokumen", "perbaiki tulisan", "risiko", atau pilih salah satu tombol kebutuhan cepat di atas.'}
            </p>
          </div>
        )}
      </section>

      {/* Load More Pagination */}
      {visibleCount < filteredEntries.length && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            data-testid="load-more-shortcuts"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-[#F6F4FF] px-5 py-2.5 text-sm font-extrabold text-[#523596] shadow-xs transition-all hover:border-[#7C3AED] hover:bg-[#EFEAFF] cursor-pointer dark:border-purple-700/60 dark:bg-[#1B1533] dark:text-purple-200 dark:hover:bg-[#251D44]"
          >
            <span>
              {lang === 'en'
                ? `Show More (${Math.min(PAGE_SIZE, filteredEntries.length - visibleCount)} next · ${filteredEntries.length - visibleCount} remaining)`
                : `Tampilkan Lebih Banyak (${Math.min(PAGE_SIZE, filteredEntries.length - visibleCount)} berikutnya · sisa ${filteredEntries.length - visibleCount})`}
            </span>
          </button>
        </div>
      )}

      {/* Honest Curation & Source Attribution Footer */}
      {report && (
        <section
          aria-label={
            lang === 'en' ? 'Source attribution' : 'Atribusi sumber & kurasi'
          }
          data-testid="text-shortcuts-attribution"
          className="rounded-2xl border border-purple-100/90 bg-[#FAF8FF] p-4 text-xs leading-relaxed text-slate-600 sm:p-5 dark:border-purple-900/45 dark:bg-[#151127] dark:text-slate-300"
        >
          <p className="font-extrabold text-[#523596] dark:text-purple-200">
            {lang === 'en'
              ? 'Source Attribution & Curation Transparency'
              : 'Atribusi Sumber & Transparansi Kurasi'}
          </p>
          <p className="mt-1.5">
            {lang === 'en'
              ? `Curated from two owner-supplied reference collections: Maverick AI (${report.sources.maverickAi.extractedRowCount} extracted patterns) and T-Minus AI (${report.sources.tMinusAi.extractedRowCount} extracted patterns). Out of ${report.totals.rawExtractedTotal} raw entries, ${report.totals.mergedDuplicatesCount} overlapping duplicates were merged (e.g. TLDR + /TLDL), ${report.totals.excludedCount} unsafe or unsupported entries were excluded, and ${report.totals.approvedPublicCount} clear bilingual shortcuts are published here.`
              : `Dikurasi dari dua dokumen referensi Owner: Maverick AI (${report.sources.maverickAi.extractedRowCount} entri terekstrak) dan T-Minus AI (${report.sources.tMinusAi.extractedRowCount} entri terekstrak). Dari total ${report.totals.rawExtractedTotal} entri mentah, ${report.totals.mergedDuplicatesCount} duplikat yang tumpang tindih digabungkan (mis. TLDR + /TLDL), ${report.totals.excludedCount} entri tidak aman atau tidak relevan disaring keluar, dan ${report.totals.approvedPublicCount} pintasan siap pakai ditampilkan secara jujur di sini.`}
          </p>
        </section>
      )}
    </div>
  );
}
