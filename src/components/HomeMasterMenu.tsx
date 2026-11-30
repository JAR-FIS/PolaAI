import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Code2,
  Command,
  Compass,
  Flame,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Info,
  Megaphone,
  MessageSquareHeart,
  Presentation,
  Search,
  SlidersHorizontal,
  Sparkles,
  Wand2,
  Wrench,
} from 'lucide-react';
import {
  FEATURED_RECOMMENDATIONS,
  PILLARS,
  PLAYBOOK_CATEGORIES,
  PROFESSIONS,
  UTILITIES,
  getCategoryById,
  getGuideById,
  getPillarById,
} from '../data/playbooks';
import { filterCategoriesByRole } from '../utils/promptParser';
import type {
  CardAccentTone,
  CategoryId,
  PlaybookPillarId,
  ProfessionRole,
  UtilityId,
} from '../types/playbook';
import { CategoryIcon, UtilityIcon } from './CategoryIcon';
import { CollapsibleRightPanel } from './CollapsibleRightPanel';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  translateGuideSummary,
  translatePillar,
  translateProfession,
  translateSubCategory,
} from '../i18n/catalogTranslationsEn';

const HOME_GOAL_CHIPS = {
  id: [
    'Membuat poster promosi',
    'Mengedit foto',
    'Membuat aplikasi',
    'Menyusun laporan keuangan',
    'Membuat video animasi',
    'Membuat soal sekolah',
  ],
  en: [
    'Promo poster',
    'Edit photo',
    'Build an app',
    'Financial report',
    'Animated video',
    'School quiz',
  ],
};

const PLAYBOOK_PILLARS = PILLARS.filter(
  (p): p is { id: PlaybookPillarId; title: string; description?: string } =>
    p.id !== 'quick-utilities'
);

function HomePillarIcon({
  pillarId,
  className = 'h-4 w-4 shrink-0',
}: {
  pillarId: PlaybookPillarId;
  className?: string;
}) {
  switch (pillarId) {
    case 'visual-video-audio':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'marketing-konten':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'presentasi-deck':
      return <Presentation className={className} aria-hidden="true" />;
    case 'dev-uiux':
      return <Code2 className={className} aria-hidden="true" />;
    case 'work-finance-edu':
      return <GraduationCap className={className} aria-hidden="true" />;
  }
}

interface HomeMasterMenuCenterProps {
  selectedRole: ProfessionRole;
  onSelectRole: (role: ProfessionRole) => void;
  onOpenPillar: (pillarId: PlaybookPillarId) => void;
  onOpenSubCategory: (subCategoryId: CategoryId) => void;
  onOpenGuide: (
    subCategoryId: CategoryId,
    guideId: string,
    sampleId?: string
  ) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
  onOpenCheatPoint: () => void;
  onOpenSmartPrompt: () => void;
  onOpenPustaka: () => void;
  onOpenDigitalProducts: () => void;
  onOpenFaq: () => void;
  onOpenFeedback: () => void;
}

interface HomeInspectorProps {
  onOpenGuide: (
    subCategoryId: CategoryId,
    guideId: string,
    sampleId?: string
  ) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
}

function getToneClasses(tone: CardAccentTone) {
  switch (tone) {
    case 'lavender':
    case 'iris':
      return {
        cardBg:
          'bg-[#F5F3FF] hover:bg-[#EFEBFF] border-purple-100/90 dark:bg-[#19152E] dark:hover:bg-[#211B3D] dark:border-purple-900/40',
        iconBg:
          'bg-[#FFFFFF] text-[#7C3AED] shadow-sm dark:bg-[#261E47] dark:text-purple-300',
        arrowBg:
          'bg-[#7C3AED] text-white group-hover:bg-[#6D28D9] dark:bg-[#8B5CF6]',
      };
    case 'lilac':
    case 'amethyst':
      return {
        cardBg:
          'bg-[#F8F1FF] hover:bg-[#F3E7FF] border-fuchsia-100/90 dark:bg-[#1E152E] dark:hover:bg-[#281B3D] dark:border-fuchsia-900/35',
        iconBg:
          'bg-[#FFFFFF] text-[#9333EA] shadow-sm dark:bg-[#2E1E4A] dark:text-fuchsia-300',
        arrowBg:
          'bg-[#9333EA] text-white group-hover:bg-[#7E22CE] dark:bg-[#A855F7]',
      };
    case 'rose':
      return {
        cardBg:
          'bg-[#FFF1F6] hover:bg-[#FFE6EF] border-rose-100/90 dark:bg-[#231528] dark:hover:bg-[#2E1B34] dark:border-rose-900/35',
        iconBg:
          'bg-[#FFFFFF] text-[#DB2777] shadow-sm dark:bg-[#381C38] dark:text-rose-300',
        arrowBg:
          'bg-[#DB2777] text-white group-hover:bg-[#BE185D] dark:bg-[#EC4899]',
      };
  }
}

export function HomeMasterMenuCenter({
  selectedRole,
  onSelectRole,
  onOpenPillar,
  onOpenSubCategory,
  onOpenGuide,
  onOpenUtility,
  onOpenCheatPoint,
  onOpenSmartPrompt,
  onOpenPustaka,
  onOpenDigitalProducts,
  onOpenFaq,
  onOpenFeedback,
}: HomeMasterMenuCenterProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const pillarsSectionRef = useRef<HTMLElement>(null);

  const INITIAL_VISIBLE_ROLES = 11;
  const hiddenCount = Math.max(0, PROFESSIONS.length - INITIAL_VISIBLE_ROLES);

  const visibleRoles = useMemo(() => {
    if (showAllRoles) return PROFESSIONS;
    const base = PROFESSIONS.slice(0, INITIAL_VISIBLE_ROLES);
    if (!base.includes(selectedRole)) {
      return [...base, selectedRole];
    }
    return base;
  }, [showAllRoles, selectedRole]);

  const filteredCategories = useMemo(
    () => filterCategoriesByRole(PLAYBOOK_CATEGORIES, selectedRole),
    [selectedRole]
  );

  const { totalGuidesCount, totalPromptsCount } = useMemo(() => {
    let guides = 0;
    let prompts = 0;
    for (const cat of PLAYBOOK_CATEGORIES) {
      guides += cat.guides.length;
      for (const g of cat.guides) {
        prompts += g.prompts.length;
      }
    }
    return { totalGuidesCount: guides, totalPromptsCount: prompts };
  }, []);

  const triggerGlobalSearch = (presetQuery?: string) => {
    window.dispatchEvent(
      new CustomEvent('polaai:focus-search', {
        detail: presetQuery ? { query: presetQuery } : {},
      })
    );
  };

  const scrollToPillars = () => {
    pillarsSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-7 sm:space-y-8">
        {/* v1.5 Goal-First Welcome Hero */}
        <section
          aria-label="Home Welcome"
          data-testid="home-hero-v15"
          className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-[#F7F4FF] via-[#FBF9FF] to-[#F1EBFF] p-5 shadow-[0_12px_34px_-12px_rgba(82,53,150,0.16)] sm:p-7 lg:p-8 dark:border-purple-800/45 dark:bg-gradient-to-br dark:from-[#1B1433] dark:via-[#16112A] dark:to-[#1E173B]"
        >
          <p className="text-xs font-bold text-[#7C3AED] tabular-nums dark:text-purple-300">
            {ui.home.kicker(
              PLAYBOOK_CATEGORIES.length,
              totalGuidesCount,
              totalPromptsCount
            )}
          </p>
          <h1 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px] lg:leading-tight dark:text-white">
            {ui.home.heroTitle}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {ui.home.heroSubtitle}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-testid="hero-find-guide-btn"
              onClick={() => triggerGlobalSearch()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(124,58,237,0.55)] transition-all hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 cursor-pointer dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.home.heroPrimaryCta}</span>
            </button>

            <button
              type="button"
              data-testid="hero-how-it-works-btn"
              aria-expanded={showHowItWorks}
              onClick={() => setShowHowItWorks((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white/95 px-4 py-2.5 text-sm font-bold text-[#523596] shadow-xs transition-all hover:border-[#7C3AED] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] cursor-pointer dark:border-purple-700/60 dark:bg-[#141026] dark:text-purple-200 dark:hover:bg-[#1E173B]"
            >
              <HelpCircle className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
              <span>{ui.home.heroSecondaryCta}</span>
              {showHowItWorks ? (
                <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Honest Mental-Model Clarifier */}
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-purple-200/70 bg-white/80 px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-600 dark:border-purple-800/50 dark:bg-[#141026]/80 dark:text-slate-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <span className="leading-relaxed">{ui.home.heroClarifier}</span>
          </div>

          {/* Collapsible 3-Step Visual Explainer ("Bagaimana Cara Kerjanya?") */}
          {showHowItWorks && (
            <div
              data-testid="how-it-works-panel"
              className="mt-5 rounded-2xl border border-purple-200/90 bg-white p-4 sm:p-5 shadow-sm dark:border-purple-800/60 dark:bg-[#120E22]"
            >
              <h2 className="text-sm font-extrabold text-[#523596] dark:text-purple-200">
                {ui.home.howItWorksTitle}
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-purple-100 bg-[#FAF8FF] p-3.5 dark:border-purple-900/50 dark:bg-[#1A1530]">
                  <p className="text-xs font-extrabold text-[#7C3AED] dark:text-purple-300">
                    {ui.home.howItWorksStep1Title}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {ui.home.howItWorksStep1Desc}
                  </p>
                </div>
                <div className="rounded-xl border border-purple-100 bg-[#FAF8FF] p-3.5 dark:border-purple-900/50 dark:bg-[#1A1530]">
                  <p className="text-xs font-extrabold text-[#7C3AED] dark:text-purple-300">
                    {ui.home.howItWorksStep2Title}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {ui.home.howItWorksStep2Desc}
                  </p>
                </div>
                <div className="rounded-xl border border-purple-100 bg-[#FAF8FF] p-3.5 dark:border-purple-900/50 dark:bg-[#1A1530]">
                  <p className="text-xs font-extrabold text-[#7C3AED] dark:text-purple-300">
                    {ui.home.howItWorksStep3Title}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {ui.home.howItWorksStep3Desc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Goal-Based Quick Search Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-purple-200/60 pt-4 dark:border-purple-800/40">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {ui.home.quickGoalsLabel}
            </span>
            {HOME_GOAL_CHIPS[lang].map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => triggerGlobalSearch(goal)}
                className="rounded-full border border-purple-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-[#523596] transition-all hover:border-[#7C3AED] hover:bg-[#F4F0FF] cursor-pointer dark:border-purple-800/55 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-500"
              >
                {goal}
              </button>
            ))}
          </div>
        </section>

        {/* "Mulai dari mana?" — 3 Actionable Goal-First Starter Cards */}
        <section aria-label={ui.home.startWhereTitle} className="space-y-3.5">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {ui.home.startWhereTitle}
            </h2>
          </div>

          <div
            data-testid="start-where-cards"
            className="grid grid-cols-1 gap-3.5 md:grid-cols-3"
          >
            <button
              type="button"
              data-testid="home-pustaka-card"
              onClick={onOpenPustaka}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/80 bg-[#FFFFFF] p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 hover:bg-[#FAF8FF] cursor-pointer dark:border-purple-800/45 dark:bg-[#161229] dark:hover:bg-[#1E173B]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#7C3AED] dark:bg-[#241C42] dark:text-purple-300">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-[15px] font-extrabold text-slate-900 dark:text-white">
                  {ui.home.startPath1Title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.home.startPath1Desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-purple-300">
                <span>{ui.home.startPath1Cta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              data-testid="home-start-work-card"
              onClick={scrollToPillars}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/80 bg-[#FFFFFF] p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 hover:bg-[#FAF8FF] cursor-pointer dark:border-purple-800/45 dark:bg-[#161229] dark:hover:bg-[#1E173B]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#7C3AED] dark:bg-[#241C42] dark:text-purple-300">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-[15px] font-extrabold text-slate-900 dark:text-white">
                  {ui.home.startPath2Title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.home.startPath2Desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-purple-300">
                <span>{ui.home.startPath2Cta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              data-testid="home-smart-prompt-card"
              onClick={onOpenSmartPrompt}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/80 bg-[#FFFFFF] p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 hover:bg-[#FAF8FF] cursor-pointer dark:border-purple-800/45 dark:bg-[#161229] dark:hover:bg-[#1E173B]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#7C3AED] dark:bg-[#241C42] dark:text-purple-300">
                  <Wand2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-[15px] font-extrabold text-slate-900 dark:text-white">
                  {ui.home.startPath3Title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.home.startPath3Desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-purple-300">
                <span>{ui.home.startPath3Cta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {/* 5 Playbook Pillars Quick-Jump Strip */}
        <section
          ref={pillarsSectionRef}
          aria-label={ui.home.pillarsHeading}
          className="space-y-3"
        >
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {ui.home.pillarsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {PLAYBOOK_PILLARS.map((rawPillar) => {
              const pillar = translatePillar(rawPillar, lang);
              const subCount = PLAYBOOK_CATEGORIES.filter(
                (c) => c.pillarId === rawPillar.id
              ).length;
              return (
                <button
                  key={rawPillar.id}
                  type="button"
                  onClick={() => onOpenPillar(rawPillar.id)}
                  className="group flex flex-col justify-between gap-2 rounded-2xl border border-purple-100/90 bg-[#F8F6FF] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 hover:bg-[#F2EDFF] cursor-pointer dark:border-purple-900/50 dark:bg-[#161229] dark:hover:bg-[#1E173B]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#7C3AED] shadow-2xs dark:bg-[#241C42] dark:text-purple-300">
                    <HomePillarIcon pillarId={rawPillar.id} />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold leading-snug text-slate-900 dark:text-white">
                      {pillar.title}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {ui.category.subCategoriesCount(subCount)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Role Filter Chips */}
        <section aria-label={ui.home.roleFilterLabel} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-400"
                aria-hidden="true"
              />
              <span>{ui.home.roleFilterLabel}</span>
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              {ui.home.roleShowing(
                filteredCategories.length,
                PLAYBOOK_CATEGORIES.length
              )}
            </span>
          </div>

          <div
            role="group"
            aria-label={ui.home.roleFilterLabel}
            className="flex flex-wrap gap-2"
          >
            {visibleRoles.map((role) => {
              const isSelected = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => onSelectRole(role)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                      : 'border border-purple-100 bg-[#F6F4FF] text-slate-700 hover:border-purple-300 hover:text-[#523596] dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-300 dark:hover:border-purple-700 dark:hover:text-white'
                  }`}
                >
                  {translateProfession(role, lang)}
                </button>
              );
            })}

            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={() => setShowAllRoles((prev) => !prev)}
                aria-expanded={showAllRoles}
                className="rounded-full border border-dashed border-purple-300 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold text-[#7C3AED] transition-colors hover:border-[#7C3AED] hover:bg-[#F6F4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-700/70 dark:bg-[#110D20] dark:text-purple-300 dark:hover:border-purple-400 dark:hover:bg-[#1A1530]"
              >
                {showAllRoles
                  ? ui.home.showLess
                  : ui.home.moreRoles(hiddenCount)}
              </button>
            )}
          </div>
        </section>

        {/* Master Menu Sub-Category Grid */}
        <section aria-label={ui.nav.playbookCategories}>
          <div
            data-testid="master-menu-grid"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3"
          >
            {filteredCategories.map((rawCategory) => {
              const category = translateSubCategory(rawCategory, lang);
              const tone = getToneClasses(rawCategory.accentTone);
              const totalPrompts = rawCategory.guides.reduce(
                (sum, g) => sum + g.prompts.length,
                0
              );
              const rawPillar = getPillarById(rawCategory.pillarId);
              const pillarLabel = rawPillar
                ? translatePillar(rawPillar, lang).title
                : '';

              return (
                <button
                  key={rawCategory.id}
                  type="button"
                  onClick={() => onOpenSubCategory(rawCategory.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(82,53,150,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-6 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)] ${tone.cardBg}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone.iconBg}`}
                      >
                        <CategoryIcon
                          name={rawCategory.iconName}
                          className="h-5 w-5"
                        />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {pillarLabel}
                        </span>
                        {rawCategory.comingSoon && (
                          <span className="inline-flex items-center rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 whitespace-nowrap dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                            {ui.nav.comingSoon}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-4 text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                      {category.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-purple-900/5 pt-3.5 dark:border-white/5">
                    <span className="text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
                      {rawCategory.comingSoon && rawCategory.guides.length === 0
                        ? ui.home.materialInProgress
                        : ui.home.guidesAndPrompts(
                            rawCategory.guides.length,
                            totalPrompts
                          )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 ${tone.arrowBg}`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Compact Secondary Tools Strip (Cheat Point GPT & Produk Digital) */}
        <section
          aria-label={ui.home.secondaryToolsHeading}
          className="space-y-3"
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {ui.home.secondaryToolsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <button
              type="button"
              data-testid="home-cheat-point-banner"
              onClick={onOpenCheatPoint}
              className="group flex items-start gap-3.5 rounded-2xl border border-purple-100/90 bg-[#F6F4FF]/70 p-4 text-left shadow-[0_8px_24px_-12px_rgba(82,53,150,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/50 hover:bg-[#F6F4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-5 dark:border-purple-900/45 dark:bg-[#161229] dark:hover:border-purple-500/50 dark:hover:bg-[#1E1933]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-xs dark:bg-[#8B5CF6]">
                <Command className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#523596] dark:text-white dark:group-hover:text-purple-200">
                    {ui.home.cheatBannerTitle}
                  </span>
                  <span className="rounded-md bg-purple-100 px-2 py-0.5 font-mono text-[10px] font-bold text-[#523596] dark:bg-purple-900/60 dark:text-purple-200">
                    {ui.home.cheatBannerBadge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.home.cheatBannerDesc}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED] dark:text-purple-300">
                  <span>{ui.home.cheatBannerCta}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>

            <button
              type="button"
              data-testid="home-digital-products-card"
              onClick={onOpenDigitalProducts}
              className="group flex items-start gap-3.5 rounded-2xl border border-emerald-200/75 bg-emerald-50/55 p-4 text-left shadow-[0_8px_24px_-12px_rgba(16,185,129,0.14)] transition-all hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-emerald-50/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-5 dark:border-emerald-500/25 dark:bg-emerald-950/20 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-950/35"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs dark:bg-emerald-500">
                <FolderOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-900 dark:text-white dark:group-hover:text-emerald-200">
                    {ui.nav.digitalProducts}
                  </span>
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                    {ui.nav.freeBadge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.digitalProducts.heading}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <span>{ui.digitalProducts.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Subtle Contextual Help Strip (FAQ & Kritik & Saran) */}
        <section
          aria-label={ui.faq.homeStripText}
          data-testid="home-help-strip"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100/90 bg-[#FAF8FF] px-4 py-3.5 sm:px-5 dark:border-purple-900/45 dark:bg-[#151127]"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-[13px] dark:text-slate-300">
            <HelpCircle
              className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
              aria-hidden="true"
            />
            <span>{ui.faq.homeStripText}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenFaq}
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F4F0FF] cursor-pointer dark:border-purple-700/60 dark:bg-[#1E173B] dark:text-purple-200"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.faq.homeStripFaqLink}</span>
            </button>
            <button
              type="button"
              onClick={onOpenFeedback}
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F4F0FF] cursor-pointer dark:border-purple-700/60 dark:bg-[#1E173B] dark:text-purple-200"
            >
              <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.faq.homeStripFeedbackLink}</span>
            </button>
          </div>
        </section>

        {/* Mobile/Tablet Quick Picks & Utilities (Visible below lg) */}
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

export function HomeInspectorContent({
  onOpenGuide,
  onOpenUtility,
}: HomeInspectorProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const recommendedItems = useMemo(() => {
    return FEATURED_RECOMMENDATIONS.map((rec) => {
      const category = getCategoryById(rec.subCategoryId);
      const guide = getGuideById(rec.subCategoryId, rec.guideId);
      if (!category || !guide) return null;
      return { rec, category, guide };
    }).filter(Boolean);
  }, []);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-1">
      {/* Rekomendasi Populer Floating Card */}
      <section
        aria-label={ui.home.popularTitle}
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] xl:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-between gap-2 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
          <div className="flex items-center gap-2">
            <Flame
              className="h-4 w-4 text-[#7C3AED] dark:text-purple-400"
              aria-hidden="true"
            />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {ui.home.popularTitle}
            </h2>
          </div>
          <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {ui.home.popularCount(recommendedItems.length)}
          </span>
        </div>

        <ul className="mt-4 space-y-2.5">
          {recommendedItems.map((entry) => {
            if (!entry) return null;
            const { rec, category, guide } = entry;
            const locSub = translateSubCategory(category, lang);
            const locGuide = translateGuideSummary(guide, lang);
            return (
              <li key={`${category.id}-${guide.id}`}>
                <button
                  type="button"
                  onClick={() =>
                    onOpenGuide(
                      category.id,
                      guide.id,
                      rec.sampleId ?? guide.samples[0]?.id
                    )
                  }
                  className="group flex w-full items-start gap-3 rounded-xl border border-purple-100/70 bg-[#F6F4FF]/65 p-3.5 text-left transition-all hover:border-[#7C3AED]/50 hover:bg-[#F6F4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:border-purple-900/40 dark:bg-[#161229] dark:hover:border-purple-500/50 dark:hover:bg-[#231D3D]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#7C3AED] shadow-xs dark:bg-[#1E1933] dark:text-purple-300">
                    <CategoryIcon name={category.iconName} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-slate-900 group-hover:text-[#523596] dark:text-white dark:group-hover:text-purple-200">
                      {locGuide.title}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">{locSub.shortTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0 font-medium text-[#7C3AED] dark:text-purple-300">
                        {lang === 'en'
                          ? rec.tag
                              .replace('Opsi Jalur', 'Pathways')
                              .replace('Sampel', 'Samples')
                          : rec.tag}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#7C3AED] dark:text-slate-500"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Utilitas Cepat Floating Card */}
      <section
        aria-label={ui.home.utilitiesTitle}
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] xl:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-2 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
          <Wrench
            className="h-4 w-4 text-[#7C3AED] dark:text-purple-400"
            aria-hidden="true"
          />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {ui.home.utilitiesTitle}
          </h2>
        </div>

        <div className="mt-4 space-y-2.5">
          {UTILITIES.map((util) => (
            <button
              key={util.id}
              type="button"
              onClick={() => onOpenUtility(util.id)}
              className="group flex w-full items-center gap-3.5 rounded-xl border border-purple-100/70 bg-[#F6F4FF]/65 p-3.5 text-left transition-all hover:border-[#7C3AED]/50 hover:bg-[#F6F4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:border-purple-900/40 dark:bg-[#161229] dark:hover:border-purple-500/50 dark:hover:bg-[#231D3D]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]">
                <UtilityIcon name={util.iconName} className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-slate-900 dark:text-white">
                  {util.title}
                </div>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {lang === 'en'
                    ? util.id === 'tts'
                      ? 'Convert script text into voice directly in your browser using the native Web Speech API with zero external APIs.'
                      : 'Convert letter casing instantly with real-time character, word, sentence, and line statistics.'
                    : util.description}
                </p>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#7C3AED]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

interface HomeRightInspectorProps extends HomeInspectorProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function HomeRightInspector({
  onOpenGuide,
  onOpenUtility,
  collapsed,
  onToggleCollapse,
}: HomeRightInspectorProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  return (
    <CollapsibleRightPanel
      ariaLabel={ui.home.quickHighlights}
      panelTitle={ui.home.quickHighlights}
      collapsedLabel={ui.home.collapsedHighlights}
      headerIcon={
        <Flame
          className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400"
          aria-hidden="true"
        />
      }
      collapsed={collapsed}
      onToggleCollapse={onToggleCollapse}
      railItems={[
        {
          id: 'popular',
          label: ui.home.popularTitle,
          icon: <Flame className="h-[17px] w-[17px]" aria-hidden="true" />,
        },
        {
          id: 'utilities',
          label: ui.home.utilitiesTitle,
          icon: <Wrench className="h-[17px] w-[17px]" aria-hidden="true" />,
        },
      ]}
    >
      <HomeInspectorContent
        onOpenGuide={onOpenGuide}
        onOpenUtility={onOpenUtility}
      />
    </CollapsibleRightPanel>
  );
}
