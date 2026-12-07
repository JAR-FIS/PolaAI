import { ArrowRight, BookOpen } from 'lucide-react';
import type {
  AppLanguage,
  PustakaSectionId,
  SmartPromptCategoryId,
  ToastTone,
} from '../types/playbook';
import { SmartPromptComposer } from './SmartPromptComposer';

interface SmartPromptPageProps {
  presetCategory?: SmartPromptCategoryId;
  lang: AppLanguage;
  onSelectCategory?: (category: SmartPromptCategoryId) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
  onOpenPustaka: (section?: PustakaSectionId, tutorialId?: string) => void;
}

export function SmartPromptPage({
  presetCategory,
  lang,
  onSelectCategory,
  onShowToast,
  onOpenPustaka,
}: SmartPromptPageProps) {
  return (
    <div className="space-y-8" data-testid="smart-prompt-page">
      {/* Calm v2.0 Page Header */}
      <header className="space-y-3">
        <p className="text-[13px] font-semibold tracking-wide text-[var(--v2-brand)]">
          {lang === 'en'
            ? 'Tools · Build Your Own AI Instruction'
            : 'Alat Bantu · Buat Instruksi AI Sendiri'}
        </p>
        <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--v2-text)] sm:text-[36px]">
          {lang === 'en'
            ? 'Build your own AI instruction.'
            : 'Buat instruksi AI sendiri sesuai kebutuhanmu.'}
        </h1>
        <p className="max-w-[66ch] text-[15px] leading-relaxed text-[var(--v2-text-secondary)] sm:text-[16px]">
          {lang === 'en'
            ? 'Write what you need in everyday language. PolaAI arranges your input locally into 6 clear parts (Task, AI Role, Background, Approach, Boundaries, Output) ready to copy into your external AI app.'
            : 'Tulis kebutuhanmu dengan bahasa sehari-hari. PolaAI menyusun isianmu langsung di browser menjadi 6 bagian yang rapi (Tugas, Peran AI, Latar belakang, Cara kerja, Batasan, Bentuk hasil) untuk kamu salin ke aplikasi AI pilihanmu.'}
        </p>
      </header>

      {/* Main Composer Workspace */}
      <SmartPromptComposer
        lang={lang}
        initialCategory={presetCategory ?? 'vibe-coding'}
        onCategoryChange={onSelectCategory}
        onShowToast={onShowToast}
      />

      {/* Quiet Related Learning Link */}
      <section
        aria-label={lang === 'en' ? 'Related learning' : 'Materi terkait'}
        className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'en'
                ? 'Want to learn how to work step by step with AI?'
                : 'Ingin belajar langkah kerja AI secara bertahap?'}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--v2-text-secondary)]">
              {lang === 'en'
                ? 'Explore beginner fundamentals and hands-on tutorials in Learn AI.'
                : 'Pelajari dasar-dasar AI dan tutorial praktik di halaman Belajar AI.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenPustaka('hub')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-2 text-[13px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-brand)] cursor-pointer"
        >
          <span>{lang === 'en' ? 'Open Learn AI' : 'Buka Belajar AI'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
