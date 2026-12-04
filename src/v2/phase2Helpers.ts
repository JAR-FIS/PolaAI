import { findShortcutByPromptId } from '../data/cheatPointShortcuts';
import { translateGuideSummary, translateSubCategory } from '../i18n/catalogTranslationsEn';
import type {
  AppLanguage,
  MediaProvenance,
  PlaybookCategory,
  PlaybookGuide,
  PlaybookPillarId,
  PromptDefinition,
  AppRoute,
} from '../types/playbook';
import type { V2PrimaryMenuId } from './navigationMap';

export type PromptSelectionTier =
  | 'direct'
  | 'compact-toggle'
  | 'searchable-picker'
  | 'grouped-searchable-picker';

export interface VerifiedPromptGroup {
  id: 'kickoff' | 'visual-shortcut' | 'additional';
  labelId: string;
  labelEn: string;
  descriptionId: string;
  descriptionEn: string;
  prompts: PromptDefinition[];
}

export interface V2PillarDisplayInfo {
  id: PlaybookPillarId;
  titleId: string;
  titleEn: string;
  shortDescId: string;
  shortDescEn: string;
}

/**
 * Plain-Indonesian work-domain labels for all 5 existing Playbook pillars.
 * Canonical pillar IDs are preserved 100%.
 */
export const V2_PILLAR_LABELS: Record<PlaybookPillarId, V2PillarDisplayInfo> = {
  'visual-video-audio': {
    id: 'visual-video-audio',
    titleId: 'Desain, Video & Audio',
    titleEn: 'Design, Video & Audio',
    shortDescId: 'Edit foto, gambar AI, poster, video promosi, hingga musik dan audio.',
    shortDescEn: 'Photo editing, AI images, posters, promo videos, and audio.',
  },
  'marketing-konten': {
    id: 'marketing-konten',
    titleId: 'Marketing & Konten',
    titleEn: 'Marketing & Content',
    shortDescId: 'Copywriting, media sosial, skrip, strategi peluncuran, dan kampanye.',
    shortDescEn: 'Copywriting, social media, scripts, launch strategy, and campaigns.',
  },
  'presentasi-deck': {
    id: 'presentasi-deck',
    titleId: 'Presentasi',
    titleEn: 'Presentations',
    shortDescId: 'Pitch deck, materi rapat, dan struktur slide yang jelas dan rapi.',
    shortDescEn: 'Pitch decks, meeting slides, and clear presentation structure.',
  },
  'dev-uiux': {
    id: 'dev-uiux',
    titleId: 'Website & Aplikasi',
    titleEn: 'Websites & Apps',
    shortDescId: 'Website, aplikasi, perbaikan UI/UX, chatbot, dan publikasi online.',
    shortDescEn: 'Websites, apps, UI/UX upgrades, chatbots, and publishing online.',
  },
  'work-finance-edu': {
    id: 'work-finance-edu',
    titleId: 'Pekerjaan, Keuangan & Pendidikan',
    titleEn: 'Work, Finance & Education',
    shortDescId: 'Excel, laporan keuangan, dokumen kerja, belajar, dan materi ajar.',
    shortDescEn: 'Excel, financial reports, work documents, study, and teaching.',
  },
};

export const V2_PILLAR_ORDER: PlaybookPillarId[] = [
  'visual-video-audio',
  'marketing-konten',
  'presentasi-deck',
  'dev-uiux',
  'work-finance-edu',
];

export function getV2PillarDisplayTitle(
  pillarId: PlaybookPillarId,
  lang: AppLanguage
): string {
  const entry = V2_PILLAR_LABELS[pillarId];
  return lang === 'en' ? entry.titleEn : entry.titleId;
}

export function getV2PillarShortDescription(
  pillarId: PlaybookPillarId,
  lang: AppLanguage
): string {
  const entry = V2_PILLAR_LABELS[pillarId];
  return lang === 'en' ? entry.shortDescEn : entry.shortDescId;
}

/**
 * Adaptive selection tier based on real prompt count in a guide.
 */
export function getPromptSelectionTier(promptCount: number): PromptSelectionTier {
  if (promptCount <= 1) return 'direct';
  if (promptCount <= 5) return 'compact-toggle';
  if (promptCount <= 10) return 'searchable-picker';
  return 'grouped-searchable-picker';
}

/**
 * Groups prompts strictly by verified source metadata (kickoff, verified Cheat Point visual shortcut,
 * and remaining additional instructions). Never invents unverified sub-categories.
 */
export function groupPromptsByVerifiedUsage(prompts: PromptDefinition[]): {
  groups: VerifiedPromptGroup[];
  hasUnmappedLargeAdditionalGroup: boolean;
} {
  const kickoff = prompts.filter((p) => p.kind === 'kickoff');
  const visualShortcuts = prompts.filter(
    (p) => p.kind !== 'kickoff' && Boolean(findShortcutByPromptId(p.id))
  );
  const additional = prompts.filter(
    (p) => p.kind !== 'kickoff' && !findShortcutByPromptId(p.id)
  );

  const groups: VerifiedPromptGroup[] = [];

  if (kickoff.length > 0) {
    groups.push({
      id: 'kickoff',
      labelId: 'Instruksi Awal',
      labelEn: 'Initial Instruction',
      descriptionId: 'Mulai dari sini untuk menjalankan alur utama panduan.',
      descriptionEn: 'Start here to run the main workflow of this guide.',
      prompts: kickoff,
    });
  }

  if (visualShortcuts.length > 0) {
    groups.push({
      id: 'visual-shortcut',
      labelId: 'Pintasan Visual (/KODE)',
      labelEn: 'Visual Shortcuts (/CODE)',
      descriptionId: 'Instruksi efek visual & kamera khusus yang terhubung ke Pintasan AI.',
      descriptionEn: 'Specialized camera and visual effect instructions linked to AI Shortcuts.',
      prompts: visualShortcuts,
    });
  }

  if (additional.length > 0) {
    groups.push({
      id: 'additional',
      labelId: 'Instruksi Tambahan',
      labelEn: 'Additional Instructions',
      descriptionId: 'Instruksi lanjutan atau skenario pelengkap sesuai kebutuhan spesifikmu.',
      descriptionEn: 'Follow-up or supplementary instructions for specific tasks.',
      prompts: additional,
    });
  }

  return {
    groups,
    hasUnmappedLargeAdditionalGroup: additional.length >= 8,
  };
}

/**
 * Honest provenance label distinguishing real verified outputs from concept illustrations
 * and external reference videos.
 */
export function getV2ProvenanceMeta(
  provenance: MediaProvenance,
  lang: AppLanguage
): {
  label: string;
  explanation: string;
  tone: 'verified' | 'concept' | 'external' | 'muted';
} {
  switch (provenance) {
    case 'verified-output':
      return {
        label: lang === 'en' ? 'Output Example' : 'Contoh Hasil',
        explanation:
          lang === 'en'
            ? 'Real example output illustrating what this workflow can produce.'
            : 'Contoh hasil nyata sebagai gambaran output dari panduan ini.',
        tone: 'verified',
      };
    case 'storyboard-concept':
      return {
        label: lang === 'en' ? 'Concept Illustration' : 'Ilustrasi Konsep',
        explanation:
          lang === 'en'
            ? 'Static concept or storyboard illustration — not a final rendered media file.'
            : 'Ilustrasi konsep atau storyboard diam — bukan hasil render akhir.',
        tone: 'concept',
      };
    case 'external-reference':
      return {
        label: lang === 'en' ? 'External Reference' : 'Referensi Eksternal',
        explanation:
          lang === 'en'
            ? 'External reference media hosted outside PolaAI (not generated by PolaAI).'
            : 'Media referensi eksternal di luar PolaAI (bukan hasil generate website PolaAI).',
        tone: 'external',
      };
    default:
      return {
        label: lang === 'en' ? 'Unavailable' : 'Belum Tersedia',
        explanation:
          lang === 'en'
            ? 'Visual example is not yet available for this guide.'
            : 'Contoh visual belum tersedia untuk panduan ini.',
        tone: 'muted',
      };
  }
}

/**
 * Resolves which of the 4 primary top-level navigation items should appear active.
 * Secondary / footer pages return null so no primary nav tab is falsely highlighted.
 */
export function resolveV2PrimaryMenuFromRoute(
  route: AppRoute
): V2PrimaryMenuId | null {
  switch (route.view) {
    case 'home':
      return 'beranda';
    case 'catalog':
    case 'category':
    case 'subcategory':
    case 'guide':
      return 'panduan';
    case 'pustaka':
      return 'belajar-ai';
    case 'tools-hub':
    case 'cheat-point':
    case 'smart-prompt':
    case 'utility':
      return 'alat-bantu';
    case 'digital-products':
    case 'faq':
    case 'feedback':
    case 'donation':
      return null;
  }
}

export interface CatalogGuideItem {
  category: PlaybookCategory;
  guide: PlaybookGuide;
  localizedCategoryTitle: string;
  localizedTitle: string;
  localizedDescription: string;
  firstOutcome: string;
  pillarTitle: string;
}

export interface CatalogFilterParams {
  pillarId: PlaybookPillarId | 'all';
  subCategoryId: string | 'all';
  role: string | 'all';
  query: string;
  lang: AppLanguage;
}

/**
 * Pure deterministic catalog filter operating exclusively on existing PLAYBOOK_CATEGORIES metadata.
 */
export function filterCatalogGuides(
  categories: PlaybookCategory[],
  params: CatalogFilterParams
): CatalogGuideItem[] {
  const normalizedQuery = params.query.trim().toLowerCase();
  const items: CatalogGuideItem[] = [];

  for (const category of categories) {
    if (params.pillarId !== 'all' && category.pillarId !== params.pillarId) {
      continue;
    }
    if (
      params.subCategoryId !== 'all' &&
      category.id !== params.subCategoryId
    ) {
      continue;
    }
    if (
      params.role !== 'all' &&
      !category.roles.includes(params.role as PlaybookCategory['roles'][number])
    ) {
      continue;
    }

    const localizedCategory = translateSubCategory(category, params.lang);
    const pillarTitle = getV2PillarDisplayTitle(category.pillarId, params.lang);

    for (const guide of category.guides) {
      const summary = translateGuideSummary(guide, params.lang);
      if (normalizedQuery) {
        const haystack = [
          summary.title,
          summary.description,
          guide.title,
          guide.description,
          localizedCategory.title,
          localizedCategory.description,
          category.title,
          category.description,
          pillarTitle,
          ...category.roles,
          ...guide.toolStack,
          ...(guide.outcomes ?? []),
          ...guide.prompts.flatMap((p) => [p.title, ...(p.keywords ?? [])]),
        ]
          .join(' ')
          .toLowerCase();

        const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
        if (!tokens.every((token) => haystack.includes(token))) {
          continue;
        }
      }

      items.push({
        category,
        guide,
        localizedCategoryTitle: localizedCategory.title,
        localizedTitle: summary.title,
        localizedDescription: summary.description,
        firstOutcome: guide.outcomes?.[0] ?? summary.description,
        pillarTitle,
      });
    }
  }

  return items;
}
