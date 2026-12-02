import React from 'react';
import { Layers, ArrowRight } from 'lucide-react';
import type {
  AppLanguage,
  PustakaSectionId,
  SmartPromptCategoryId,
  ToastTone,
} from '../types/playbook';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { SmartPromptComposer } from './SmartPromptComposer';

interface SmartPromptPageProps {
  presetCategory?: SmartPromptCategoryId;
  lang: AppLanguage;
  onSelectCategory?: (category: SmartPromptCategoryId) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
  onOpenPustaka: (section?: PustakaSectionId, tutorialId?: string) => void;
}

export const SmartPromptPage: React.FC<SmartPromptPageProps> = ({
  presetCategory = 'vibe-coding',
  lang,
  onSelectCategory,
  onShowToast,
  onOpenPustaka,
}) => {
  const ui = UI_STRINGS[lang];

  return (
    <div className="space-y-6 pb-8">
      {/* Soft lavender header card matching v1.3 visual rhythm */}
      <section className="rounded-3xl border border-[#E5DDFB] dark:border-[#322857] bg-gradient-to-br from-[#F7F4FF] via-[#FBF9FF] to-[#F2ECFF] dark:from-[#1A1433] dark:via-[#151029] dark:to-[#1E173B] p-6 sm:p-8 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] dark:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.5)]">
        <div className="inline-flex items-center gap-2 rounded-xl bg-white/85 dark:bg-[#251D45] border border-[#DDD6FE] dark:border-[#3F3170] px-3 py-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
          <Layers className="w-3.5 h-3.5" />
          <span>{ui.smartPrompt.badge}</span>
        </div>

        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {ui.smartPrompt.title}
        </h1>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
          {ui.smartPrompt.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenPustaka('tutorial', 'promaster-hemat-kredit')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-white/90 dark:bg-[#211A3D] px-3.5 py-2 text-xs font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-white dark:hover:bg-[#2B224D] transition-colors cursor-pointer"
          >
            <span>
              {lang === 'en'
                ? 'Read Promaster Guide in Practical Library'
                : 'Baca Tutorial Promaster di Pustaka Praktis'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      <SmartPromptComposer
        initialCategory={presetCategory}
        lang={lang}
        onCategoryChange={onSelectCategory}
        onShowToast={onShowToast}
        onOpenPustaka={onOpenPustaka}
      />
    </div>
  );
};
