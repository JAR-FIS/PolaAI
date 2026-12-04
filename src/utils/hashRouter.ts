import type {
  AppRoute,
  PillarDefinition,
  PlaybookCategory,
  PlaybookPillarId,
  PustakaSectionId,
  SmartPromptCategoryId,
  WorkspaceTab,
} from '../types/playbook';
import {
  getPustakaRepoById,
  getPustakaTutorialById,
} from '../data/pustakaPraktis';
import {
  getPustakaBasicConceptById,
  getPustakaComponentById,
} from '../v2/pustakaPhase3Helpers';

const VALID_SMART_CATEGORIES: SmartPromptCategoryId[] = [
  'vibe-coding',
  'automation-n8n',
  'business-analysis',
  'finance',
  'video-production',
  'neutral',
];

const VALID_PUSTAKA_SECTIONS: PustakaSectionId[] = [
  'hub',
  'dasar',
  'tutorial',
  'repo',
  'skills',
  'cheat-sheet',
];

export interface ParsedHashResult {
  route: AppRoute;
  /** Optional non-blocking user notice when an invalid deep-link segment was safely recovered */
  notice?: string;
}

/**
 * Backward-compatibility aliases for renamed/consolidated guide IDs so
 * previously shared URLs resolve cleanly without breaking.
 */
const LEGACY_GUIDE_ID_ALIASES: Record<string, string> = {
  'sistem-manajemen-fullstack': 'arsitektur-multi-role-vibe-coding',
  'aplikasi-kanban-tracking-tim': 'arsitektur-multi-role-vibe-coding',
};

export function parseHashRouteWithMeta(
  rawHash: string,
  categories: PlaybookCategory[],
  pillars: PillarDefinition[] = []
): ParsedHashResult {
  const cleanedRaw = rawHash.replace(/^#/, '').trim();
  if (!cleanedRaw || cleanedRaw === '/') {
    return { route: { view: 'home' } };
  }

  const [pathPart, queryPart] = cleanedRaw.split('?');
  const searchParams = new URLSearchParams(queryPart ?? '');
  const requestedPromptId = searchParams.get('prompt')?.trim() || undefined;
  const rawTab = searchParams.get('tab')?.trim().toLowerCase();
  const requestedGuideTab: WorkspaceTab | undefined =
    rawTab === 'prompt' || rawTab === 'cautions' ? rawTab : undefined;

  let malformed = false;
  const segments = (pathPart ?? '')
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .map((part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        malformed = true;
        return part;
      }
    });

  if (malformed) {
    return { route: { view: 'home' } };
  }

  // Pintasan AI Directory: #/cheat-point, #/cheat-point/teks, #/shortcuts
  if (segments[0] === 'cheat-point' || segments[0] === 'shortcuts') {
    const requestedTab = segments[1]?.toLowerCase();
    const requestedQuery = searchParams.get('q')?.trim() || undefined;
    if (requestedTab === 'teks' || requestedTab === 'text') {
      return {
        route: {
          view: 'cheat-point',
          tab: 'text',
          ...(requestedQuery ? { query: requestedQuery } : {}),
        },
      };
    }
    return {
      route: {
        view: 'cheat-point',
        ...(requestedQuery ? { query: requestedQuery } : {}),
      },
    };
  }

  // Smart Prompt Anatomy Composer: #/smart-prompt or #/smart-prompt/{category}
  if (segments[0] === 'smart-prompt') {
    const requestedCat = segments[1] as SmartPromptCategoryId | undefined;
    if (requestedCat && VALID_SMART_CATEGORIES.includes(requestedCat)) {
      return {
        route: { view: 'smart-prompt', presetCategory: requestedCat },
      };
    }
    return { route: { view: 'smart-prompt' } };
  }

  // Pustaka Praktis (3-level architecture):
  // #/pustaka (Learning Hub)
  // #/pustaka/dasar[/{conceptId}]
  // #/pustaka/tutorial[/{tutorialId}]
  // #/pustaka/repo[/{repoId}]
  // #/pustaka/skills[/{componentId}]
  // #/pustaka/cheat-sheet (legacy compatible handoff)
  if (segments[0] === 'pustaka') {
    const requestedSection = segments[1] as PustakaSectionId | undefined;
    if (!requestedSection || requestedSection === 'hub') {
      return { route: { view: 'pustaka', section: 'hub' } };
    }
    if (requestedSection === 'tutorial' && segments[2]) {
      const matchedTutorial = getPustakaTutorialById(segments[2]);
      if (matchedTutorial) {
        return {
          route: {
            view: 'pustaka',
            section: 'tutorial',
            tutorialId: matchedTutorial.id,
          },
        };
      }
      return {
        route: { view: 'pustaka', section: 'tutorial' },
        notice:
          'Tutorial tidak ditemukan, menampilkan daftar Tutorial Praktik.',
      };
    }
    if (requestedSection === 'dasar' && segments[2]) {
      const matchedConcept = getPustakaBasicConceptById(segments[2]);
      if (matchedConcept) {
        return {
          route: {
            view: 'pustaka',
            section: 'dasar',
            itemId: matchedConcept.id,
          },
        };
      }
      return {
        route: { view: 'pustaka', section: 'dasar' },
        notice:
          'Materi dasar tidak ditemukan, menampilkan daftar Mulai dari Dasar.',
      };
    }
    if (requestedSection === 'repo' && segments[2]) {
      const matchedRepo = getPustakaRepoById(segments[2]);
      if (matchedRepo) {
        return {
          route: {
            view: 'pustaka',
            section: 'repo',
            itemId: matchedRepo.id,
          },
        };
      }
      return {
        route: { view: 'pustaka', section: 'repo' },
        notice:
          'Referensi alat tidak ditemukan, menampilkan daftar Referensi Alat.',
      };
    }
    if (requestedSection === 'skills' && segments[2]) {
      const matchedComp = getPustakaComponentById(segments[2]);
      if (matchedComp) {
        return {
          route: {
            view: 'pustaka',
            section: 'skills',
            itemId: matchedComp.id,
          },
        };
      }
      return {
        route: { view: 'pustaka', section: 'skills' },
        notice:
          'Komponen AI tidak ditemukan, menampilkan daftar Komponen AI.',
      };
    }
    if (VALID_PUSTAKA_SECTIONS.includes(requestedSection)) {
      return {
        route: { view: 'pustaka', section: requestedSection },
      };
    }
    return { route: { view: 'pustaka', section: 'hub' } };
  }

  // Static Owner Pages: #/produk-digital and #/donasi
  if (segments[0] === 'produk-digital') {
    return { route: { view: 'digital-products' } };
  }

  if (segments[0] === 'donasi') {
    return { route: { view: 'donation' } };
  }

  if (segments[0] === 'faq') {
    return { route: { view: 'faq' } };
  }

  if (segments[0] === 'kritik-saran' || segments[0] === 'feedback') {
    return { route: { view: 'feedback' } };
  }

  // Alat Bantu Hub & Utilities: #/tools, #/alat-bantu, #/tools/{utilityId}
  if (segments[0] === 'alat-bantu' && segments.length === 1) {
    return { route: { view: 'tools-hub' } };
  }

  if (segments[0] === 'tools') {
    if (!segments[1]) {
      return { route: { view: 'tools-hub' } };
    }
    if (segments[1] === 'tts') {
      return { route: { view: 'utility', utilityId: 'tts' } };
    }
    if (segments[1] === 'case-converter') {
      return { route: { view: 'utility', utilityId: 'case-converter' } };
    }
    return { route: { view: 'home' } };
  }

  // Category (Pillar) Overview: #/kategori/{pillarId}
  if (segments[0] === 'kategori' && segments[1]) {
    const validPillars =
      pillars.length > 0
        ? pillars.filter((p) => p.id !== 'quick-utilities').map((p) => p.id)
        : Array.from(new Set(categories.map((c) => c.pillarId)));
    if (validPillars.includes(segments[1] as PlaybookPillarId)) {
      return {
        route: {
          view: 'category',
          pillarId: segments[1] as PlaybookPillarId,
        },
      };
    }
    return { route: { view: 'home' } };
  }

  // Sub-Category Guide Directory: #/sub/{subCategoryId}
  if (segments[0] === 'sub' && segments[1]) {
    const matchedSub = categories.find((cat) => cat.id === segments[1]);
    if (!matchedSub) {
      return { route: { view: 'home' } };
    }
    return {
      route: {
        view: 'subcategory',
        subCategoryId: matchedSub.id,
      },
    };
  }

  // Unified Katalog Panduan directory: #/panduan or #/katalog
  if (
    (segments[0] === 'panduan' || segments[0] === 'katalog') &&
    segments.length === 1
  ) {
    return { route: { view: 'catalog' } };
  }

  // Playbook Guide Detail Workspace:
  // Canonical: #/panduan/{subCategoryId}/{guideId}
  // Optional sample deep-link: #/panduan/{subCategoryId}/{guideId}/{sampleId}
  // Optional prompt deep-link: #/panduan/{subCategoryId}/{guideId}?prompt={promptId}
  if (segments[0] === 'panduan' && segments[1]) {
    const matchedSub = categories.find((cat) => cat.id === segments[1]);
    if (!matchedSub) {
      return { route: { view: 'home' } };
    }

    if (matchedSub.guides.length === 0) {
      return {
        route: { view: 'subcategory', subCategoryId: matchedSub.id },
      };
    }

    const rawGuideId = segments[2];
    if (!rawGuideId) {
      return {
        route: { view: 'subcategory', subCategoryId: matchedSub.id },
      };
    }

    const mappedGuideId = LEGACY_GUIDE_ID_ALIASES[rawGuideId] ?? rawGuideId;
    const matchedGuide = matchedSub.guides.find((g) => g.id === mappedGuideId);

    // Do NOT silently swap to a random guide if guideId is invalid; fall back to valid parent sub-category
    if (!matchedGuide) {
      return {
        route: { view: 'subcategory', subCategoryId: matchedSub.id },
        notice: 'Panduan tidak ditemukan, menampilkan daftar sub-kategori terkait.',
      };
    }

    const validPromptId =
      requestedPromptId &&
      matchedGuide.prompts.some((p) => p.id === requestedPromptId)
        ? requestedPromptId
        : undefined;
    const effectiveTab = validPromptId ? undefined : requestedGuideTab;

    const requestedSampleId = segments[3];
    if (requestedSampleId) {
      const matchedSample = matchedGuide.samples.find(
        (s) => s.id === requestedSampleId
      );
      if (matchedSample) {
        return {
          route: {
            view: 'guide',
            subCategoryId: matchedSub.id,
            guideId: matchedGuide.id,
            sampleId: matchedSample.id,
            ...(validPromptId ? { promptId: validPromptId } : {}),
            ...(effectiveTab ? { tab: effectiveTab } : {}),
          },
        };
      }
      // Sample ID not found: stay on the valid guide WITHOUT sample (never silently swap guide)
      return {
        route: {
          view: 'guide',
          subCategoryId: matchedSub.id,
          guideId: matchedGuide.id,
          ...(validPromptId ? { promptId: validPromptId } : {}),
          ...(effectiveTab ? { tab: effectiveTab } : {}),
        },
        notice:
          'Sampel pada tautan tidak ditemukan, menampilkan panduan utama tanpa sampel spesifik.',
      };
    }

    return {
      route: {
        view: 'guide',
        subCategoryId: matchedSub.id,
        guideId: matchedGuide.id,
        ...(validPromptId ? { promptId: validPromptId } : {}),
        ...(effectiveTab ? { tab: effectiveTab } : {}),
      },
    };
  }

  // Legacy route compatibility: #/playbook/{subCategoryId}/{guideId?}
  if (segments[0] === 'playbook' && segments[1]) {
    const matchedSub = categories.find((cat) => cat.id === segments[1]);
    if (!matchedSub) {
      return { route: { view: 'home' } };
    }
    if (segments[2]) {
      const mappedGuideId =
        LEGACY_GUIDE_ID_ALIASES[segments[2]] ?? segments[2];
      const matchedGuide = matchedSub.guides.find(
        (g) => g.id === mappedGuideId
      );
      if (matchedGuide) {
        return {
          route: {
            view: 'guide',
            subCategoryId: matchedSub.id,
            guideId: matchedGuide.id,
          },
        };
      }
    }
    return {
      route: {
        view: 'subcategory',
        subCategoryId: matchedSub.id,
      },
    };
  }

  return { route: { view: 'home' } };
}

export function parseHashRoute(
  rawHash: string,
  categories: PlaybookCategory[],
  pillars: PillarDefinition[] = []
): AppRoute {
  return parseHashRouteWithMeta(rawHash, categories, pillars).route;
}

export function buildHashRoute(
  route: AppRoute,
  categories: PlaybookCategory[] = []
): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'catalog':
      return '#/panduan';
    case 'cheat-point': {
      const base =
        route.tab === 'text' ? '#/cheat-point/teks' : '#/cheat-point';
      return route.query
        ? `${base}?q=${encodeURIComponent(route.query)}`
        : base;
    }
    case 'smart-prompt':
      return route.presetCategory
        ? `#/smart-prompt/${encodeURIComponent(route.presetCategory)}`
        : '#/smart-prompt';
    case 'pustaka': {
      const section = route.section ?? 'hub';
      if (section === 'hub') {
        return '#/pustaka';
      }
      if (section === 'tutorial' && route.tutorialId) {
        return `#/pustaka/tutorial/${encodeURIComponent(route.tutorialId)}`;
      }
      if (
        (section === 'dasar' || section === 'repo' || section === 'skills') &&
        route.itemId
      ) {
        return `#/pustaka/${encodeURIComponent(section)}/${encodeURIComponent(route.itemId)}`;
      }
      return `#/pustaka/${encodeURIComponent(section)}`;
    }
    case 'digital-products':
      return '#/produk-digital';
    case 'donation':
      return '#/donasi';
    case 'faq':
      return '#/faq';
    case 'feedback':
      return '#/kritik-saran';
    case 'tools-hub':
      return '#/tools';
    case 'utility':
      return `#/tools/${encodeURIComponent(route.utilityId)}`;
    case 'category':
      return `#/kategori/${encodeURIComponent(route.pillarId)}`;
    case 'subcategory':
      return `#/sub/${encodeURIComponent(route.subCategoryId)}`;
    case 'guide': {
      const matchedSub = categories.find(
        (cat) => cat.id === route.subCategoryId
      );
      const matchedGuide = matchedSub?.guides.find(
        (g) => g.id === route.guideId
      );
      const resolvedGuideId = matchedGuide?.id ?? route.guideId;

      const validPromptId =
        route.promptId &&
        (!matchedGuide ||
          matchedGuide.prompts.some((p) => p.id === route.promptId))
          ? route.promptId
          : undefined;
      const queryParams = new URLSearchParams();
      if (validPromptId) {
        queryParams.set('prompt', validPromptId);
      } else if (route.tab === 'prompt' || route.tab === 'cautions') {
        queryParams.set('tab', route.tab);
      }
      const queryString = queryParams.toString();
      const suffix = queryString ? `?${queryString}` : '';

      if (route.sampleId) {
        const validSampleId = matchedGuide
          ? matchedGuide.samples.find((s) => s.id === route.sampleId)?.id
          : route.sampleId;
        if (validSampleId) {
          return `#/panduan/${encodeURIComponent(route.subCategoryId)}/${encodeURIComponent(resolvedGuideId)}/${encodeURIComponent(validSampleId)}${suffix}`;
        }
      }

      return `#/panduan/${encodeURIComponent(route.subCategoryId)}/${encodeURIComponent(resolvedGuideId)}${suffix}`;
    }
  }
}

export function buildShareableUrl(
  currentHref: string,
  route: AppRoute,
  categories: PlaybookCategory[] = []
): string {
  const base = currentHref.split('#')[0].split('?')[0];
  return `${base}${buildHashRoute(route, categories)}`;
}
