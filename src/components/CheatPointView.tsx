import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCopy,
  FileText,
  Image as ImageIcon,
  Info,
  Search,
  X,
} from 'lucide-react';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import type {
  CategoryId,
  CheatShortcutDefinition,
  ToastTone,
  UtilityId,
} from '../types/playbook';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { AiTextShortcutsPanel } from './AiTextShortcutsPanel';
import { useLanguage } from '../i18n/LanguageContext';
import {
  VISUAL_SHORTCUT_GROUP_META,
  filterVisualShortcuts,
  getVisualGroupLabel,
  type VisualShortcutGroupFilter,
} from '../v2/alatBantuPhase4Helpers';
import {
  ShortcutDetailView,
  type SelectedShortcutDetail,
} from '../v2/components/tools/ShortcutDetailView';

interface CheatPointViewProps {
  breadcrumbSegments: BreadcrumbSegment[];
  activeTab: 'visual' | 'text';
  initialQuery?: string;
  onChangeTab: (tab: 'visual' | 'text') => void;
  onOpenPrompt: (
    subCategoryId: CategoryId,
    guideId: string,
    promptId: string
  ) => void;
  onOpenGuide: (
    subCategoryId: CategoryId,
    guideId: string,
    sampleId?: string
  ) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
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

export function CheatPointView({
  breadcrumbSegments,
  activeTab,
  initialQuery = '',
  onChangeTab,
  onOpenPrompt,
  onShowToast,
}: CheatPointViewProps) {
  const { lang } = useLanguage();
  const [visualQuery, setVisualQuery] = useState(
    activeTab === 'visual' ? initialQuery : ''
  );
  const [textQuery, setTextQuery] = useState(
    activeTab === 'text' ? initialQuery : ''
  );
  const [selectedGroup, setSelectedGroup] =
    useState<VisualShortcutGroupFilter>('all');
  const [selectedDetail, setSelectedDetail] =
    useState<SelectedShortcutDetail | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!initialQuery) return;
    if (activeTab === 'text') {
      setTextQuery(initialQuery);
    } else {
      setVisualQuery(initialQuery);
    }
  }, [activeTab, initialQuery]);

  // Reset detail view if user switches top tab externally via hash route
  useEffect(() => {
    setSelectedDetail(null);
  }, [activeTab]);

  const filteredVisual = useMemo(
    () => filterVisualShortcuts(CHEAT_POINT_SHORTCUTS, visualQuery, selectedGroup),
    [visualQuery, selectedGroup]
  );

  const handleQuickCopyVisual = async (item: CheatShortcutDefinition) => {
    const text = lang === 'en' ? item.shortPromptEn : item.shortPrompt;
    const ok = await copyText(text);
    setCopiedSlug(item.slug);
    onShowToast(
      ok
        ? lang === 'en'
          ? `Instruction for ${item.code} copied! Paste it into your AI photo tool.`
          : `Instruksi untuk ${item.code} disalin! Tempelkan ke aplikasi AI foto pilihanmu.`
        : lang === 'en'
          ? 'Could not copy automatically. Open Details to copy manually.'
          : 'Gagal menyalin otomatis. Buka Detail untuk menyalin manual.',
      ok ? 'default' : 'amber'
    );
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === item.slug ? null : prev));
    }, 2000);
  };

  const handleSelectDetail = (next: SelectedShortcutDetail) => {
    setSelectedDetail(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <main
      className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-8 sm:px-6 lg:px-8"
      data-testid="cheat-point-page"
    >
      <div className="space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Calm Header */}
        <header className="space-y-3">
          <p className="text-[13px] font-semibold tracking-wide text-[var(--v2-brand)]">
            {lang === 'en' ? 'Tools · AI Shortcuts' : 'Alat Bantu · Pintasan AI'}
          </p>
          <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--v2-text)] sm:text-[36px]">
            {lang === 'en'
              ? 'Ready-to-use AI shortcuts by task.'
              : 'Pintasan AI siap pakai sesuai kebutuhanmu.'}
          </h1>
          <p className="max-w-[66ch] text-[15px] leading-relaxed text-[var(--v2-text-secondary)] sm:text-[16px]">
            {lang === 'en'
              ? 'Browse 416 everyday text & work shortcuts and 14 visual photo shortcuts. Pick the benefit you need, inspect how to use it, and copy the full instruction.'
              : 'Temukan 416 pintasan teks & pekerjaan sehari-hari serta 14 pintasan visual foto. Pilih manfaat yang kamu cari, lihat cara pakainya, lalu salin instruksi lengkapnya.'}
          </p>
        </header>

        {/* Honest Non-Native Command Disclaimer */}
        <div
          data-testid="cheat-point-honest-disclaimer"
          className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50/75 px-4 py-3.5 text-[13px] leading-relaxed text-amber-950 dark:border-amber-700/40 dark:bg-amber-950/25 dark:text-amber-100"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold">
              {lang === 'en'
                ? 'Honest note:'
                : 'Catatan jujur:'}
            </strong>{' '}
            {lang === 'en'
              ? 'Shortcut codes (like TLDR or /GOLDENHOUR) are NOT universal built-in commands across all AI apps. Always copy the full instruction and include your text, photo, or context.'
              : 'Kode pintasan (seperti TLDR atau /GOLDENHOUR) BUKAN perintah bawaan universal di semua aplikasi AI. Selalu salin instruksi lengkapnya dan sertakan teks, foto, atau konteks aslimu.'}
          </p>
        </div>

        {/* Dedicated Detail View OR Catalog View */}
        {selectedDetail ? (
          <ShortcutDetailView
            detail={selectedDetail}
            lang={lang}
            onBack={() => setSelectedDetail(null)}
            onOpenPrompt={onOpenPrompt}
            onShowToast={onShowToast}
          />
        ) : (
          <div className="space-y-5">
            {/* Clean 2-Tab Switcher: Teks & Pekerjaan (416) | Visual (14) */}
            <div
              role="tablist"
              aria-label={
                lang === 'en'
                  ? 'AI Shortcuts collection'
                  : 'Koleksi Pintasan AI'
              }
              data-testid="cheat-point-collection-tabs"
              className="grid grid-cols-1 gap-2 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-1.5 sm:grid-cols-2"
            >
              <button
                type="button"
                role="tab"
                data-testid="cheat-tab-text"
                aria-selected={activeTab === 'text'}
                onClick={() => onChangeTab('text')}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                  activeTab === 'text'
                    ? 'bg-[var(--v2-action)] text-white'
                    : 'text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)]'
                }`}
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Text & Work (416)'
                    : 'Teks & Pekerjaan (416)'}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                data-testid="cheat-tab-visual"
                aria-selected={activeTab === 'visual'}
                onClick={() => onChangeTab('visual')}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                  activeTab === 'visual'
                    ? 'bg-[var(--v2-action)] text-white'
                    : 'text-[var(--v2-text-secondary)] hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)]'
                }`}
              >
                <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? `Visual & Photo (${CHEAT_POINT_SHORTCUTS.length})`
                    : `Visual & Foto (${CHEAT_POINT_SHORTCUTS.length})`}
                </span>
              </button>
            </div>

            {activeTab === 'text' ? (
              <AiTextShortcutsPanel
                lang={lang}
                query={textQuery}
                onChangeQuery={setTextQuery}
                onSelectEntry={(entry) =>
                  handleSelectDetail({ kind: 'text', entry })
                }
                onShowToast={onShowToast}
              />
            ) : (
              <div className="space-y-5" data-testid="visual-shortcuts-panel">
                {/* Visual Search & Group Filter */}
                <section
                  aria-label={
                    lang === 'en'
                      ? 'Search and filter visual shortcuts'
                      : 'Cari dan saring pintasan visual'
                  }
                  className="space-y-3.5 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 sm:p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative flex-1">
                      <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-text-secondary)]"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        data-testid="visual-shortcuts-search-input"
                        value={visualQuery}
                        onChange={(e) => setVisualQuery(e.target.value)}
                        placeholder={
                          lang === 'en'
                            ? 'Search visual benefit or code (e.g. golden hour, restore photo, /BLUEPRINT)...'
                            : 'Cari manfaat visual atau kode (mis. cahaya senja, restorasi foto, /BLUEPRINT)...'
                        }
                        aria-label={
                          lang === 'en'
                            ? 'Search visual shortcuts'
                            : 'Cari pintasan visual'
                        }
                        className="h-11 w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] pl-10 pr-9 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/75 focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--v2-action)]/20"
                      />
                      {visualQuery && (
                        <button
                          type="button"
                          onClick={() => setVisualQuery('')}
                          aria-label={
                            lang === 'en'
                              ? 'Clear visual search'
                              : 'Hapus pencarian visual'
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)] cursor-pointer"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <span
                      data-testid="visual-shortcuts-count"
                      className="text-[13px] text-[var(--v2-text-secondary)] tabular-nums"
                    >
                      {lang === 'en'
                        ? `Showing ${filteredVisual.length} of ${CHEAT_POINT_SHORTCUTS.length} visual shortcuts`
                        : `Menampilkan ${filteredVisual.length} dari ${CHEAT_POINT_SHORTCUTS.length} pintasan visual`}
                    </span>
                  </div>

                  {/* 3 Group Filters + All */}
                  <div
                    role="group"
                    aria-label={
                      lang === 'en'
                        ? 'Visual shortcut groups'
                        : 'Kelompok pintasan visual'
                    }
                    className="flex flex-wrap gap-2"
                  >
                    {VISUAL_SHORTCUT_GROUP_META.map((grp) => {
                      const active = selectedGroup === grp.id;
                      const count =
                        grp.id === 'all'
                          ? CHEAT_POINT_SHORTCUTS.length
                          : CHEAT_POINT_SHORTCUTS.filter(
                              (item) => item.group === grp.id
                            ).length;
                      return (
                        <button
                          key={grp.id}
                          type="button"
                          data-testid={`visual-group-${grp.id}`}
                          aria-pressed={active}
                          onClick={() => setSelectedGroup(grp.id)}
                          className={`rounded-xl px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--v2-action)] text-white'
                              : 'border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] hover:border-[var(--v2-action)]/45 hover:text-[var(--v2-text)]'
                          }`}
                        >
                          {grp.label[lang]} ({count})
                        </button>
                      );
                    })}
                  </div>

                  <p className="border-t border-[var(--v2-border)] pt-3 text-[12.5px] leading-relaxed text-[var(--v2-text-secondary)]">
                    {lang === 'en' ? (
                      <>
                        <strong className="font-semibold text-[var(--v2-text)]">
                          Copy Short
                        </strong>{' '}
                        gives a quick instruction for your AI image editor directly.{' '}
                        <strong className="font-semibold text-[var(--v2-text)]">
                          Open Master Prompt
                        </strong>{' '}
                        opens the full customizable version with QA checks in the guide.
                      </>
                    ) : (
                      <>
                        <strong className="font-semibold text-[var(--v2-text)]">
                          Salin Singkat
                        </strong>{' '}
                        langsung dipakai di AI editor foto/gambar.{' '}
                        <strong className="font-semibold text-[var(--v2-text)]">
                          Buka Master Prompt
                        </strong>{' '}
                        membuka versi lengkap dengan variabel dan cek kualitas di panduan.
                      </>
                    )}
                  </p>
                </section>

                {/* Compact Scannable Visual Shortcut Cards */}
                <section
                  aria-label={
                    lang === 'en'
                      ? 'Visual shortcuts list'
                      : 'Daftar Pintasan Visual'
                  }
                  data-testid="visual-shortcuts-grid"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  {filteredVisual.map((item) => {
                    const isCopied = copiedSlug === item.slug;
                    const benefitTitle =
                      lang === 'en' ? item.titleEn : item.title;
                    const benefitSummary =
                      lang === 'en' ? item.summaryEn : item.summary;

                    return (
                      <article
                        key={item.slug}
                        data-testid={`visual-shortcut-card-${item.slug}`}
                        className="flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 transition-colors hover:border-[var(--v2-action)]/45"
                      >
                        <div>
                          {/* Benefit Title Visually Dominant Over Code */}
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-[16px] font-bold leading-snug text-[var(--v2-text)]">
                              {benefitTitle}
                            </h3>
                            <code className="shrink-0 rounded-md border border-[var(--v2-border)] bg-[var(--v2-bg)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--v2-text-secondary)]">
                              {item.code}
                            </code>
                          </div>

                          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                            {benefitSummary}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-md bg-[var(--v2-soft-accent)] px-2 py-0.5 text-[11px] font-semibold text-[var(--v2-brand)]">
                              {getVisualGroupLabel(item.group, lang)}
                            </span>
                          </div>
                        </div>

                        {/* Clean Compact Card Actions */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--v2-border)] pt-3.5">
                          <button
                            type="button"
                            data-testid={`open-visual-detail-${item.slug}`}
                            onClick={() =>
                              handleSelectDetail({ kind: 'visual', item })
                            }
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                          >
                            <span>
                              {lang === 'en' ? 'View Details' : 'Lihat Detail'}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              data-testid={`copy-visual-shortcut-${item.slug}`}
                              onClick={() => handleQuickCopyVisual(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check
                                    className="h-3.5 w-3.5 text-emerald-600"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {lang === 'en' ? 'Copied' : 'Disalin'}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <ClipboardCopy
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {lang === 'en' ? 'Copy Short' : 'Salin Singkat'}
                                  </span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              data-testid={`use-visual-in-guide-${item.slug}`}
                              onClick={() =>
                                onOpenPrompt(
                                  item.subcategoryId,
                                  item.guideId,
                                  item.promptId
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-xl bg-[var(--v2-soft-accent)] px-3 py-1.5 text-[12px] font-semibold text-[var(--v2-brand)] transition-colors hover:bg-[var(--v2-action)] hover:text-white cursor-pointer"
                            >
                              <span>
                                {lang === 'en'
                                  ? 'Open Master Prompt'
                                  : 'Buka Master Prompt'}
                              </span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}

                  {filteredVisual.length === 0 && (
                    <div className="col-span-full rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center text-[14px] text-[var(--v2-text-secondary)]">
                      <p className="font-semibold text-[var(--v2-text)]">
                        {lang === 'en'
                          ? `No visual shortcuts matched "${visualQuery}".`
                          : `Tidak ada pintasan visual yang cocok dengan "${visualQuery}".`}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setVisualQuery('');
                          setSelectedGroup('all');
                        }}
                        className="mt-2 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                      >
                        {lang === 'en' ? 'Reset search' : 'Reset pencarian'}
                      </button>
                    </div>
                  )}
                </section>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
