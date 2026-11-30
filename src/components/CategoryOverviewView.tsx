import {
  ChevronRight,
  Code2,
  GraduationCap,
  Megaphone,
  Presentation,
  Sparkles,
} from 'lucide-react';
import {
  getPillarById,
  getSubCategoriesByPillar,
} from '../data/playbooks';
import type {
  CardAccentTone,
  CategoryId,
  PlaybookPillarId,
  UtilityId,
} from '../types/playbook';
import { CategoryIcon } from './CategoryIcon';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { HomeInspectorContent } from './HomeMasterMenu';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  translatePillar,
  translateSubCategory,
} from '../i18n/catalogTranslationsEn';

interface CategoryOverviewViewProps {
  pillarId: PlaybookPillarId;
  breadcrumbSegments: BreadcrumbSegment[];
  onOpenSubCategory: (subCategoryId: CategoryId) => void;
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

function PillarHeaderIcon({ pillarId }: { pillarId: PlaybookPillarId }) {
  const cls = 'h-6 w-6';
  switch (pillarId) {
    case 'visual-video-audio':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'marketing-konten':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'presentasi-deck':
      return <Presentation className={cls} aria-hidden="true" />;
    case 'dev-uiux':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'work-finance-edu':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function CategoryOverviewView({
  pillarId,
  breadcrumbSegments,
  onOpenSubCategory,
  onOpenGuide,
  onOpenUtility,
}: CategoryOverviewViewProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const rawPillar = getPillarById(pillarId);
  const pillar = rawPillar ? translatePillar(rawPillar, lang) : undefined;
  const subCategories = getSubCategoriesByPillar(pillarId);
  const totalGuides = subCategories.reduce((sum, c) => sum + c.guides.length, 0);
  const totalPrompts = subCategories.reduce(
    (sum, c) =>
      sum + c.guides.reduce((gSum, g) => gSum + g.prompts.length, 0),
    0
  );

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Pillar Overview Header Card */}
        <section
          aria-label={pillar?.title ?? 'Category'}
          className="rounded-2xl border border-purple-200/80 bg-gradient-to-br from-[#F4F0FF] via-[#F7F4FF] to-[#EFEAFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-7 dark:border-purple-700/45 dark:bg-gradient-to-br dark:from-[#211A3B] dark:via-[#1D1735] dark:to-[#18132E] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-[#7C3AED] ring-1 ring-purple-200/80 dark:bg-[#141026]/85 dark:text-purple-300 dark:ring-purple-700/50">
              <PillarHeaderIcon pillarId={pillarId} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#7C3AED] dark:text-purple-300">
                {ui.category.kicker(subCategories.length)}
              </p>
              <h1 className="mt-1 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {pillar?.title}
              </h1>
              {pillar?.description && (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                <span className="rounded-xl border border-purple-200/75 bg-white/90 px-3 py-1 text-[#523596] dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                  {ui.category.subCategoriesCount(subCategories.length)}
                </span>
                <span className="rounded-xl border border-purple-200/75 bg-white/90 px-3 py-1 text-[#523596] dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                  {ui.category.guidesCount(totalGuides)}
                </span>
                <span className="rounded-xl border border-purple-200/75 bg-white/90 px-3 py-1 text-[#523596] dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                  {ui.category.promptsCount(totalPrompts)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-Categories Grid */}
        <section aria-label={ui.category.chooseSubCategory}>
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {ui.category.chooseSubCategory}
            </h2>
            <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              {ui.category.availableCount(subCategories.length)}
            </span>
          </div>

          <div
            data-testid="category-subcategories-grid"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {subCategories.map((rawSub) => {
              const sub = translateSubCategory(rawSub, lang);
              const tone = getToneClasses(rawSub.accentTone);
              const promptTotal = rawSub.guides.reduce(
                (sum, g) => sum + g.prompts.length,
                0
              );
              return (
                <button
                  key={rawSub.id}
                  type="button"
                  onClick={() => onOpenSubCategory(rawSub.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left shadow-[0_10px_28px_-12px_rgba(82,53,150,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(82,53,150,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:p-6 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)] ${tone.cardBg}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone.iconBg}`}
                      >
                        <CategoryIcon name={rawSub.iconName} className="h-5 w-5" />
                      </div>
                      {rawSub.comingSoon && rawSub.guides.length === 0 ? (
                        <span className="rounded-full border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 whitespace-nowrap dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                          {ui.nav.comingSoon}
                        </span>
                      ) : (
                        <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#523596] tabular-nums dark:bg-[#1E1933] dark:text-purple-200">
                          {ui.category.guidesCount(rawSub.guides.length)}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900 dark:text-white">
                      {sub.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {sub.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-purple-900/5 pt-3.5 dark:border-white/5">
                    <span className="text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
                      {rawSub.comingSoon && rawSub.guides.length === 0
                        ? ui.home.materialInProgress
                        : ui.home.guidesAndPrompts(
                            rawSub.guides.length,
                            promptTotal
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

        {/* Mobile/Tablet Quick Picks (below lg) */}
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
