import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Command,
  Flame,
  SlidersHorizontal,
  Sparkles,
  Wand2,
  Wrench,
} from 'lucide-react';
import {
  FEATURED_RECOMMENDATIONS,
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

interface HomeMasterMenuCenterProps {
  selectedRole: ProfessionRole;
  onSelectRole: (role: ProfessionRole) => void;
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
  onOpenSubCategory,
  onOpenGuide,
  onOpenUtility,
  onOpenCheatPoint,
  onOpenSmartPrompt,
  onOpenPustaka,
}: HomeMasterMenuCenterProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const [showAllRoles, setShowAllRoles] = useState(false);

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

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6 sm:space-y-7">
        {/* Welcome Header */}
        <section aria-label="Home Welcome">
          <p className="text-xs font-bold text-[#7C3AED] tabular-nums dark:text-purple-400">
            {ui.home.kicker(
              PLAYBOOK_CATEGORIES.length,
              totalGuidesCount,
              totalPromptsCount
            )}
          </p>
          <h1 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white">
            {ui.home.heroTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {ui.home.heroSubtitle}
          </p>
        </section>

        {/* Cheat Point GPT Highlight Banner (F03) */}
        <section aria-label="Cheat Point GPT">
          <button
            type="button"
            data-testid="home-cheat-point-banner"
            onClick={onOpenCheatPoint}
            className="group flex w-full flex-col justify-between gap-4 rounded-2xl border border-purple-200/90 bg-gradient-to-br from-[#F4F0FF] via-[#F7F4FF] to-[#EFEAFF] p-5 text-left shadow-[0_12px_30px_-12px_rgba(82,53,150,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 sm:flex-row sm:items-center sm:p-6 dark:border-purple-700/50 dark:bg-gradient-to-br dark:from-[#211A3B] dark:via-[#1D1735] dark:to-[#18132E]"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#7C3AED] text-white shadow-sm dark:bg-[#8B5CF6]">
                <Command className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#7C3AED] ring-1 ring-purple-200/80 dark:bg-[#141026]/80 dark:text-purple-300 dark:ring-purple-700/50">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {ui.home.cheatBannerBadge}
                </span>
                <h2 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                  {ui.home.cheatBannerTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.home.cheatBannerDesc}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors group-hover:bg-[#6D28D9] whitespace-nowrap sm:self-center dark:bg-[#8B5CF6]">
              <span>{ui.home.cheatBannerCta}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </section>

        {/* v1.4 Quick-Access Row: Pustaka Praktis + Smart Prompt Anatomy */}
        <section
          aria-label="Pustaka Praktis & Smart Prompt"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
        >
          <button
            type="button"
            data-testid="home-pustaka-card"
            onClick={onOpenPustaka}
            className="group flex flex-col justify-between gap-3 rounded-2xl border border-purple-200/80 bg-[#FAF8FF] p-4 sm:p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 hover:bg-[#F4F0FF] dark:border-purple-800/45 dark:bg-[#17122B] dark:hover:bg-[#1E173B]"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#523596] text-white shadow-xs dark:bg-[#7C3AED]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
                  {ui.pustaka.homeCardTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.pustaka.homeCardDesc}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
              <span>{ui.pustaka.homeCardCta}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            data-testid="home-smart-prompt-card"
            onClick={onOpenSmartPrompt}
            className="group flex flex-col justify-between gap-3 rounded-2xl border border-purple-200/80 bg-[#FAF8FF] p-4 sm:p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/60 hover:bg-[#F4F0FF] dark:border-purple-800/45 dark:bg-[#17122B] dark:hover:bg-[#1E173B]"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-xs dark:bg-[#8B5CF6]">
                <Wand2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
                  {ui.smartPrompt.homeCardTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ui.smartPrompt.homeCardDesc}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
              <span>{ui.smartPrompt.homeCardCta}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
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
                        {rec.tag}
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
                  {util.description}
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
