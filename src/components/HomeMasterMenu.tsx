import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Flame,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import {
  FEATURED_RECOMMENDATIONS,
  PLAYBOOK_CATEGORIES,
  PROFESSIONS,
  UTILITIES,
  countSubCategorySamples,
  getCategoryById,
  getGuideById,
  getPillarTitle,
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

interface HomeMasterMenuCenterProps {
  selectedRole: ProfessionRole;
  onSelectRole: (role: ProfessionRole) => void;
  onOpenSubCategory: (subCategoryId: CategoryId) => void;
  onOpenGuide: (subCategoryId: CategoryId, guideId: string, sampleId?: string) => void;
  onOpenUtility: (utilityId: UtilityId) => void;
}

interface HomeInspectorProps {
  onOpenGuide: (subCategoryId: CategoryId, guideId: string, sampleId?: string) => void;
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
}: HomeMasterMenuCenterProps) {
  const [showAllRoles, setShowAllRoles] = useState(false);

  // "Semua Profesi" + 10 specific professions initially visible -> 10 of 20 specific professions hidden ("Lainnya (+10)")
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

  const totalGuidesCount = useMemo(
    () => PLAYBOOK_CATEGORIES.reduce((sum, cat) => sum + cat.guides.length, 0),
    []
  );

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6 sm:space-y-7">
        {/* Welcome Header */}
        <section aria-label="Sambutan Beranda">
          <p className="text-xs font-bold text-[#7C3AED] dark:text-purple-400">
            {PLAYBOOK_CATEGORIES.length} Sub-Kategori · {totalGuidesCount} Panduan Playbook AI
          </p>
          <h1 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white">
            Pilih Alur Kerja AI Sesuai Kebutuhanmu
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Temukan panduan multi-tool terstruktur, Master Prompt interaktif siap pakai, dan pratinjau hasil nyata untuk mempercepat pekerjaan harianmu.
          </p>
        </section>

        {/* Interactive Role Filter Chips (20 Professions + Show More Toggle) */}
        <section aria-label="Filter Berdasarkan Profesi" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-400"
                aria-hidden="true"
              />
              <span>Filter Profesi</span>
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              Menampilkan {filteredCategories.length} dari {PLAYBOOK_CATEGORIES.length} sub-kategori
            </span>
          </div>

          <div
            role="group"
            aria-label="Pilih profesi untuk memfilter kategori"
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
                  {role}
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
                {showAllRoles ? 'Tampilkan Sedikit' : `Lainnya (+${hiddenCount})`}
              </button>
            )}
          </div>
        </section>

        {/* Master Menu Sub-Category Grid */}
        <section aria-label="Daftar Sub-Kategori Playbook">
          <div
            data-testid="master-menu-grid"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3"
          >
            {filteredCategories.map((category) => {
              const tone = getToneClasses(category.accentTone);
              const totalSamples = countSubCategorySamples(category);
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onOpenSubCategory(category.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(82,53,150,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-6 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)] ${tone.cardBg}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone.iconBg}`}
                      >
                        <CategoryIcon name={category.iconName} className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {getPillarTitle(category.pillarId)}
                        </span>
                        {category.comingSoon && (
                          <span className="inline-flex items-center rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 whitespace-nowrap dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                            Segera Hadir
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
                      {category.comingSoon && category.guides.length === 0
                        ? 'Materi sedang disiapkan'
                        : totalSamples > 0
                          ? `${category.guides.length} panduan · ${totalSamples} sampel`
                          : `${category.guides.length} panduan aktif`}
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
        aria-label="Rekomendasi Populer"
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] xl:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-between gap-2 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-[#7C3AED] dark:text-purple-400" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Rekomendasi Populer
            </h2>
          </div>
          <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {recommendedItems.length} pilihan
          </span>
        </div>

        <ul className="mt-4 space-y-2.5">
          {recommendedItems.map((entry) => {
            if (!entry) return null;
            const { rec, category, guide } = entry;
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
                      {guide.title}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">{category.shortTitle}</span>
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
        aria-label="Akses Cepat Utilitas"
        className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] xl:p-6 dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-2 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
          <Wrench className="h-4 w-4 text-[#7C3AED] dark:text-purple-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Utilitas Harian Cepat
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
  return (
    <CollapsibleRightPanel
      ariaLabel="Rekomendasi Populer dan Utilitas Cepat"
      panelTitle="Sorotan Cepat"
      collapsedLabel="SOROTAN"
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
          label: 'Rekomendasi Populer',
          icon: <Flame className="h-[17px] w-[17px]" aria-hidden="true" />,
        },
        {
          id: 'utilities',
          label: 'Utilitas Harian Cepat',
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
