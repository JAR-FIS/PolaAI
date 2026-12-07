import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCopy,
  ExternalLink,
  Info,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import type { AppLanguage, PustakaCrossLink } from '../../../types/playbook';
import {
  getAllPustakaComponents,
  getPustakaComponentById,
  type PustakaComponentGroup,
  type UnifiedAiComponent,
} from '../../pustakaPhase3Helpers';
import { PustakaInlineText } from './PustakaInlineText';

interface PustakaComponentsViewProps {
  lang: AppLanguage;
  activeItemId?: string;
  copiedKey: string | null;
  onCopySnippet: (copyKey: string, text: string) => void;
  onBackToHub: () => void;
  onSelectComponent: (componentId?: string) => void;
  onOpenDasar: (conceptId?: string) => void;
  onCrossLink: (link: PustakaCrossLink) => void;
}

export function PustakaComponentsView({
  lang,
  activeItemId,
  copiedKey,
  onCopySnippet,
  onBackToHub,
  onSelectComponent,
  onOpenDasar,
  onCrossLink,
}: PustakaComponentsViewProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | PustakaComponentGroup>(
    'all'
  );
  const [query, setQuery] = useState('');

  const allComponents = useMemo(() => getAllPustakaComponents(), []);
  const activeComponent = useMemo(
    () => getPustakaComponentById(activeItemId),
    [activeItemId]
  );

  const filteredComponents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allComponents.filter((comp) => {
      if (groupFilter !== 'all' && comp.group !== groupFilter) return false;
      if (!q) return true;
      const haystack = [
        comp.friendlyTitle.id,
        comp.friendlyTitle.en,
        comp.technicalName,
        comp.kindLabel.id,
        comp.kindLabel.en,
        comp.summary.id,
        comp.summary.en,
        comp.whenToUse.id,
        comp.whenToUse.en,
        ...comp.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allComponents, groupFilter, query]);

  const motionComponents = filteredComponents.filter(
    (c) => c.group === 'motion-graphics'
  );
  const claudeN8nComponents = filteredComponents.filter(
    (c) => c.group === 'claude-n8n'
  );

  // =========================================================================
  // LEVEL 3: AI COMPONENT DETAIL VIEW
  // =========================================================================
  if (activeComponent) {
    const copyId = `comp-${activeComponent.id}`;

    return (
      <article
        data-testid="pustaka-component-detail"
        className="mx-auto max-w-[780px] space-y-8 pb-10"
      >
        <div>
          <button
            type="button"
            data-testid="pustaka-component-back-btn"
            onClick={() => onSelectComponent(undefined)}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Back to AI Components & Technical Materials'
                : 'Kembali ke Komponen AI & Materi Teknis'}
            </span>
          </button>
        </div>

        <header className="space-y-3 border-b border-[var(--v2-border)] pb-6">
          <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
            {activeComponent.group === 'motion-graphics'
              ? 'Motion Graphics & Remotion'
              : 'Claude Code & Otomasi n8n'}{' '}
            · {activeComponent.kindLabel[lang]}
            {activeComponent.priorityFoundation
              ? lang === 'en'
                ? ' · Priority Foundation'
                : ' · Fondasi Prioritas'
              : ''}
          </p>

          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {activeComponent.friendlyTitle[lang]}
          </h1>

          <p className="font-mono text-[13.5px] text-[var(--v2-text-secondary)]">
            {activeComponent.order ? `#${activeComponent.order} · ` : ''}
            {activeComponent.technicalName}
          </p>

          <p className="text-[16px] leading-[1.7] text-[var(--v2-text-secondary)]">
            {activeComponent.summary[lang]}
          </p>

          <p className="pt-1 text-[13.5px] text-[var(--v2-text-secondary)]">
            <button
              type="button"
              onClick={() => onOpenDasar(activeComponent.conceptId)}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-action)] hover:underline cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? `What is a ${activeComponent.kindLabel.en}? Read in Start with Basics →`
                  : `Belum familiar dengan ${activeComponent.kindLabel.id}? Baca di Mulai dari Dasar →`}
              </span>
            </button>
          </p>
        </header>

        {/* When to Use */}
        <section className="rounded-2xl bg-[var(--v2-soft-accent)] p-6">
          <h2 className="text-[15px] font-semibold text-[var(--v2-brand)]">
            {lang === 'en' ? 'When to Use It' : 'Kapan Komponen Ini Dipakai'}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.7] text-[var(--v2-text)]">
            {activeComponent.whenToUse[lang]}
          </p>
        </section>

        {/* Technical Command / Setup (Moved cleanly into Detail View) */}
        {activeComponent.usageOrCommand && (
          <section className="space-y-3">
            <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Command or Implementation Guide'
                : 'Perintah / Cara Penerapan'}
            </h2>
            <div className="overflow-hidden rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--v2-border)] px-4 py-2.5">
                <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[var(--v2-text)]">
                  <Terminal
                    className="h-3.5 w-3.5 text-[var(--v2-brand)]"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'en' ? 'Technical Snippet' : 'Instruksi Teknis'}
                  </span>
                </span>
                <button
                  type="button"
                  data-testid="copy-component-command"
                  onClick={() =>
                    onCopySnippet(copyId, activeComponent.usageOrCommand!)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-surface)] px-3 py-1 text-[12px] font-semibold text-[var(--v2-action)] hover:border-[var(--v2-action)]/50 cursor-pointer"
                >
                  {copiedKey === copyId ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Copied' : 'Tersalin'}</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>{lang === 'en' ? 'Copy' : 'Salin'}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.6] text-[var(--v2-text)] whitespace-pre-wrap break-words">
                <code>{activeComponent.usageOrCommand}</code>
              </pre>
            </div>
          </section>
        )}

        {/* Honest Note & License */}
        <section className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 space-y-2.5">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[var(--v2-text)]">
            <Info
              className="h-4 w-4 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <span>
              {lang === 'en'
                ? 'Verification, License & Limitations'
                : 'Catatan Verifikasi, Batasan & Lisensi'}
            </span>
          </h2>
          {activeComponent.licenseNote && (
            <p className="text-[14px] leading-[1.65] text-[var(--v2-text)]">
              <PustakaInlineText text={activeComponent.licenseNote[lang]} />
            </p>
          )}
          <p className="text-[14px] leading-[1.65] text-[var(--v2-text-secondary)]">
            <PustakaInlineText text={activeComponent.honestNote[lang]} />
          </p>
        </section>

        {/* Official Link & Related Tutorials */}
        <section className="flex flex-wrap items-center gap-3 border-t border-[var(--v2-border)] pt-6">
          {activeComponent.officialUrl && (
            <a
              href={activeComponent.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-95"
            >
              <span>
                {lang === 'en' ? 'Open Official Source' : 'Buka Sumber Resmi'}
              </span>
              <ExternalLink
                className="h-3.5 w-3.5 opacity-85"
                aria-hidden="true"
              />
            </a>
          )}

          {activeComponent.relatedLinks.map((link, idx) => (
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
        </section>
      </article>
    );
  }

  // =========================================================================
  // LEVEL 2: AI COMPONENTS CATALOG VIEW
  // =========================================================================
  const renderComponentCard = (comp: UnifiedAiComponent) => (
    <button
      key={comp.id}
      type="button"
      data-testid={`pustaka-component-card-${comp.id}`}
      onClick={() => onSelectComponent(comp.id)}
      className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
    >
      <div>
        <p className="text-[12px] font-medium text-[var(--v2-brand)]">
          {comp.order ? `#${comp.order} · ` : ''}
          {comp.kindLabel[lang]}
          {comp.priorityFoundation
            ? lang === 'en'
              ? ' · Priority'
              : ' · Fondasi Prioritas'
            : ''}
        </p>

        <h3 className="mt-2 text-[16.5px] font-semibold leading-[1.35] text-[var(--v2-text)]">
          {comp.friendlyTitle[lang]}
        </h3>

        <p className="mt-1 font-mono text-[12px] text-[var(--v2-text-secondary)]">
          {comp.technicalName}
        </p>

        <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-[1.6] text-[var(--v2-text-secondary)]">
          {comp.summary[lang]}
        </p>
      </div>

      <div className="mt-4 inline-flex items-center gap-1.5 pt-2 text-[13px] font-semibold text-[var(--v2-action)]">
        <span>
          {lang === 'en' ? 'View setup & details' : 'Lihat detail & cara pakai'}
        </span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </button>
  );

  return (
    <div data-testid="pustaka-components-catalog" className="space-y-8 pb-8">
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
              {lang === 'en'
                ? 'AI Components & Technical Materials'
                : 'Komponen AI & Materi Teknis'}
            </h1>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Advanced AI Skills, plugins/MCP, libraries, and project guardrails grouped by real workflow function.'
                : 'Materi lanjutan berupa AI Skills, plugin/MCP, library, dan aturan proyek yang dikelompokkan sesuai fungsi kerjanya.'}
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
                  lang === 'en'
                    ? 'Search AI components and technical materials'
                    : 'Cari komponen AI dan materi teknis'
                }
                placeholder={
                  lang === 'en'
                    ? 'Search components...'
                    : 'Cari skill atau library...'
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

      {/* Quiet contextual link back to Mulai dari Dasar (replaces inline concept wall) */}
      <div
        data-testid="components-basics-link"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--v2-soft-accent)] px-5 py-3.5 text-[14px]"
      >
        <p className="text-[var(--v2-text)]">
          {lang === 'en'
            ? 'New to Agent Skill, Plugin/MCP, Library, or Repository?'
            : 'Baru mengenal istilah Skill, Plugin, Library, atau Repository?'}
        </p>
        <button
          type="button"
          onClick={() => onOpenDasar()}
          className="inline-flex items-center gap-1.5 font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
        >
          <span>
            {lang === 'en'
              ? 'Read plain explanation in Start with Basics'
              : 'Baca penjelasan di Mulai dari Dasar'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Group Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            {
              id: 'all',
              label:
                lang === 'en'
                  ? `All (${allComponents.length})`
                  : `Semua (${allComponents.length})`,
            },
            {
              id: 'motion-graphics',
              label: 'Motion Graphics & Remotion (11)',
            },
            {
              id: 'claude-n8n',
              label: 'Claude Code & Otomasi n8n (7)',
            },
          ] as const
        ).map((tab) => {
          const active = groupFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroupFilter(tab.id)}
              aria-pressed={active}
              className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--v2-brand)] bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                  : 'border-[var(--v2-border)] bg-[var(--v2-surface)] text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filteredComponents.length === 0 ? (
        <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center">
          <p className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? `No AI component matches "${query}".`
              : `Tidak ada komponen AI yang cocok dengan "${query}".`}
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {motionComponents.length > 0 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Motion Graphics & Remotion (11 Components)'
                    : 'Motion Graphics & Remotion (11 Komponen)'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Start with priority foundations (#1, #9, #11) before installing optional animation helpers.'
                    : 'Mulai dari 3 fondasi prioritas (#1, #9, #11) sebelum menambahkan komponen animasi tambahan.'}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {motionComponents.map(renderComponentCard)}
              </div>
            </section>
          )}

          {claudeN8nComponents.length > 0 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Claude Code & n8n Automation (7 Components)'
                    : 'Claude Code & Otomasi n8n (7 Komponen)'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Supporting skills, MCP connectors, and reference repositories for coding and workflow automation.'
                    : 'Skill pendukung, konektor MCP, dan repositori referensi untuk coding serta otomasi workflow.'}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {claudeN8nComponents.map(renderComponentCard)}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
