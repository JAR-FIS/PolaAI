import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Lightbulb,
  Search,
  X,
} from 'lucide-react';
import { getPustakaTutorialById } from '../../../data/pustakaPraktis';
import { translateDifficulty } from '../../../i18n/catalogTranslationsEn';
import type { AppLanguage, PustakaSectionId } from '../../../types/playbook';
import {
  getPustakaBasicConceptById,
  getPustakaBasicConcepts,
} from '../../pustakaPhase3Helpers';
import { PustakaInlineText } from './PustakaInlineText';

interface PustakaDasarViewProps {
  lang: AppLanguage;
  activeItemId?: string;
  onBackToHub: () => void;
  onSelectConcept: (conceptId?: string) => void;
  onOpenTutorial: (tutorialId: string) => void;
  onOpenSection: (section: PustakaSectionId, itemId?: string) => void;
  onOpenCatalog?: () => void;
  onOpenSmartPrompt?: () => void;
  onOpenFaq?: () => void;
}

export function PustakaDasarView({
  lang,
  activeItemId,
  onBackToHub,
  onSelectConcept,
  onOpenTutorial,
  onOpenSection,
  onOpenCatalog,
  onOpenSmartPrompt,
  onOpenFaq,
}: PustakaDasarViewProps) {
  const [query, setQuery] = useState('');

  const allConcepts = useMemo(() => getPustakaBasicConcepts(), []);
  const activeConcept = useMemo(
    () => getPustakaBasicConceptById(activeItemId),
    [activeItemId]
  );

  const filteredConcepts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allConcepts;
    return allConcepts.filter((item) => {
      const text = [
        item.title.id,
        item.title.en,
        item.shortDescription.id,
        item.shortDescription.en,
        item.analogy?.id ?? '',
        item.analogy?.en ?? '',
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [allConcepts, query]);

  const coreConcepts = filteredConcepts.filter(
    (c) => c.group === 'core-concept'
  );
  const glossaryTerms = filteredConcepts.filter(
    (c) => c.group === 'glossary-term'
  );

  // =========================================================================
  // LEVEL 3: DETAIL VIEW (SINGLE-COLUMN EDITORIAL)
  // =========================================================================
  if (activeConcept) {
    const linkedTutorials = activeConcept.sourceTutorialIds
      .map((id) => getPustakaTutorialById(id))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));

    return (
      <article
        data-testid="pustaka-dasar-detail"
        className="mx-auto max-w-[780px] space-y-8 pb-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="pustaka-dasar-back-btn"
            onClick={() => onSelectConcept(undefined)}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Back to Start with Basics'
                : 'Kembali ke Mulai dari Dasar'}
            </span>
          </button>
        </div>

        <header className="space-y-3 border-b border-[var(--v2-border)] pb-6">
          <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
            {activeConcept.group === 'core-concept'
              ? lang === 'en'
                ? 'Core AI Concept'
                : 'Konsep Utama AI'
              : lang === 'en'
                ? 'Essential AI Term'
                : 'Istilah Dasar AI'}
          </p>
          <h1 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {activeConcept.title[lang]}
          </h1>
          <p className="text-[16px] leading-[1.7] text-[var(--v2-text-secondary)]">
            <PustakaInlineText text={activeConcept.explanation[lang]} />
          </p>
        </header>

        {/* Simple Analogy */}
        {activeConcept.analogy && (
          <section className="rounded-2xl bg-[var(--v2-soft-accent)] p-6">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[var(--v2-brand)]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Simple Analogy' : 'Analogi Sederhana'}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--v2-text)]">
              <PustakaInlineText text={activeConcept.analogy[lang]} />
            </p>
          </section>
        )}

        {/* Concrete Example */}
        {activeConcept.example && (
          <section className="space-y-2">
            <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
              {lang === 'en' ? 'Real Example in PolaAI' : 'Contoh Nyata'}
            </h2>
            <p className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-5 py-4 text-[14.5px] leading-[1.65] text-[var(--v2-text)]">
              <PustakaInlineText text={activeConcept.example[lang]} />
            </p>
          </section>
        )}

        {/* When You Meet It */}
        <section className="space-y-2">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? 'When You Will Encounter This'
              : 'Kapan Kamu Akan Menemui Istilah Ini'}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[var(--v2-text-secondary)]">
            <PustakaInlineText text={activeConcept.whenYouMeetIt[lang]} />
          </p>
        </section>

        {/* Related Tutorials & Next Step */}
        <section className="space-y-4 border-t border-[var(--v2-border)] pt-6">
          <h2 className="text-[16px] font-semibold text-[var(--v2-text)]">
            {lang === 'en' ? 'Related Materials' : 'Lanjut ke Materi Terkait'}
          </h2>

          {linkedTutorials.length > 0 && (
            <div className="space-y-2.5">
              {linkedTutorials.map((tut) => (
                <button
                  key={tut.id}
                  type="button"
                  onClick={() => onOpenTutorial(tut.id)}
                  className="flex w-full items-center justify-between gap-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-left transition-colors hover:border-[var(--v2-action)]/50 hover:bg-[var(--v2-soft-accent)]/35 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[var(--v2-brand)]">
                      {lang === 'en' ? 'Practical Tutorial' : 'Tutorial Praktik'} ·{' '}
                      {translateDifficulty(tut.difficulty, lang)}
                    </p>
                    <p className="mt-0.5 text-[14.5px] font-semibold text-[var(--v2-text)]">
                      {tut.title[lang]}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          )}

          {activeConcept.relatedSection &&
            activeConcept.relatedSection !== 'tutorial' && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenSection(activeConcept.relatedSection!)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-2.5 text-[14px] font-semibold text-[var(--v2-action)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
                >
                  <span>
                    {activeConcept.relatedSection === 'repo'
                      ? lang === 'en'
                        ? 'Explore Tool References'
                        : 'Jelajahi Referensi Alat'
                      : lang === 'en'
                        ? 'Explore AI Components'
                        : 'Jelajahi Komponen AI'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
        </section>
      </article>
    );
  }

  // =========================================================================
  // LEVEL 2: CATALOG VIEW (MULAI DARI DASAR)
  // =========================================================================
  return (
    <div data-testid="pustaka-dasar-catalog" className="space-y-8 pb-8">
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
              {lang === 'en' ? 'Start with Basics' : 'Mulai dari Dasar'}
            </h1>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Core AI concepts and everyday terms explained in plain language before you dive into technical tools.'
                : 'Konsep inti dan istilah penting yang sering muncul saat bekerja dengan AI, dijelaskan dengan bahasa sederhana.'}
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
                placeholder={
                  lang === 'en' ? 'Filter concepts...' : 'Cari istilah dasar...'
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

      {/* Beginner Orientation FIRST (before technical terms like Skill, MCP, Library, Repository) */}
      {query.trim().length === 0 && (
        <section
          aria-labelledby="pustaka-dasar-intro-heading"
          data-testid="pustaka-dasar-beginner-intro"
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-6 space-y-4"
        >
          <div className="max-w-[680px]">
            <p className="text-[12px] font-semibold text-[var(--v2-brand)]">
              {lang === 'en' ? 'Start Here First' : 'Pengantar untuk Pemula'}
            </p>
            <h2
              id="pustaka-dasar-intro-heading"
              className="mt-1 text-[18px] font-bold tracking-[-0.015em] text-[var(--v2-text)] sm:text-[20px]"
            >
              {lang === 'en'
                ? '4 Essentials Before Working with AI'
                : '4 Hal Dasar Sebelum Bekerja dengan AI'}
            </h2>
            <p className="mt-1 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Before learning technical terms like Skill, MCP, Library, or Repository, understand these four basics first.'
                : 'Sebelum mengenal istilah teknis seperti Skill, MCP, Library, atau Repository, pahami empat dasar singkat ini terlebih dahulu.'}
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <li className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <div>
                <p className="font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                  01
                </p>
                <h3 className="mt-1 text-[14.5px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'What PolaAI Does' : 'Fungsi PolaAI'}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'PolaAI is a practical guide to design workflows and copy-ready AI instructions — not an AI generator or chatbot.'
                    : 'PolaAI adalah panduan praktis merancang alur kerja dan instruksi AI siap salin — bukan AI generator atau chatbot.'}
                </p>
              </div>
              {onOpenFaq && (
                <button
                  type="button"
                  onClick={onOpenFaq}
                  className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Read PolaAI FAQ' : 'Lihat FAQ PolaAI'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </li>

            <li className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <div>
                <p className="font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                  02
                </p>
                <h3 className="mt-1 text-[14.5px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en' ? 'What an AI Instruction Is' : 'Apa itu Instruksi AI'}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'A clear written brief (Prompt) telling AI your goal, context, limits, and desired output format so it does not guess.'
                    : 'Perintah tertulis (Prompt) yang menjelaskan tujuan, konteks, batasan, dan bentuk hasil yang kamu mau agar AI tidak asal menebak.'}
                </p>
              </div>
              {onOpenSmartPrompt && (
                <button
                  type="button"
                  onClick={onOpenSmartPrompt}
                  className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'Try AI Instruction Builder'
                      : 'Coba Penyusun Instruksi AI'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </li>

            <li className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <div>
                <p className="font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                  03
                </p>
                <h3 className="mt-1 text-[14.5px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'How to Use an Instruction'
                    : 'Cara Menggunakan Instruksi'}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Pick a guide, fill in your task details, copy the instruction, then paste it into ChatGPT, Gemini, or Claude.'
                    : 'Pilih panduan sesuai pekerjaan, isi detail kebutuhanmu, salin instruksinya, lalu tempel di aplikasi AI seperti ChatGPT, Gemini, atau Claude.'}
                </p>
              </div>
              {onOpenCatalog && (
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'Explore Guide Catalog'
                      : 'Jelajahi Katalog Panduan'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </li>

            <li className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] p-4">
              <div>
                <p className="font-mono text-[11px] font-bold text-[var(--v2-brand)]">
                  04
                </p>
                <h3 className="mt-1 text-[14.5px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Why Review & Revision Matter'
                    : 'Pentingnya Review dan Revisi'}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'AI output is a starting draft. Always verify facts, numbers, and clarity, then give focused revision notes until it fits.'
                    : 'Hasil AI adalah draf awal, bukan hasil akhir otomatis. Selalu cek fakta, angka, dan kesesuaiannya, lalu beri catatan revisi sampai tepat.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenSection('tutorial')}
                className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] hover:underline cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? 'Open Practical Tutorials'
                    : 'Lihat Tutorial Praktik'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          </ol>
        </section>
      )}

      {filteredConcepts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-8 text-center">
          <p className="text-[15px] font-semibold text-[var(--v2-text)]">
            {lang === 'en'
              ? `No basic concept found for "${query}".`
              : `Tidak ada istilah dasar yang cocok dengan "${query}".`}
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Group 1: 4 Core Concepts (migrated from SKILL_CONCEPT_EXPLAINER) */}
          {coreConcepts.length > 0 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? '4 Technical Concepts: Skill, Plugin, Library, and Repository'
                    : '4 Istilah Teknis Utama: Skill, Plugin, Library, dan Repository'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Understand these four terms once so technical tutorials and AI tools feel immediately familiar.'
                    : 'Pahami empat istilah ini sekali saja agar kamu tidak bingung saat membaca tutorial atau halaman GitHub.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {coreConcepts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`pustaka-concept-${item.id}`}
                    onClick={() => onSelectConcept(item.id)}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--v2-brand)]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en' ? 'Core Concept' : 'Konsep Utama'}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[17px] font-semibold text-[var(--v2-text)]">
                        {item.title[lang]}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-[14px] leading-[1.6] text-[var(--v2-text-secondary)]">
                        {item.shortDescription[lang]}
                      </p>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--v2-action)]">
                      <span>
                        {lang === 'en'
                          ? 'Read plain explanation'
                          : 'Baca penjelasan & analogi'}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Group 2: Deduplicated Beginner Terms from Existing Tutorials */}
          {glossaryTerms.length > 0 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--v2-text)]">
                  {lang === 'en'
                    ? 'Essential Terms from Tutorials'
                    : 'Istilah Penting dalam Tutorial'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'en'
                    ? 'Key vocabulary collected and deduplicated from all PolaAI tutorials.'
                    : 'Kumpulan istilah yang muncul di tutorial PolaAI, dirapikan tanpa pengulangan.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {glossaryTerms.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`pustaka-concept-${item.id}`}
                    onClick={() => onSelectConcept(item.id)}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4 text-left transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
                        {item.title[lang]}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--v2-text-secondary)]">
                        {item.shortDescription[lang]}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--v2-action)]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
