import type {
  AppRoute,
  PillarDefinition,
  PlaybookCategory,
  PlaybookPillarId,
} from '../types/playbook';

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
  const cleaned = rawHash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { route: { view: 'home' } };
  }

  let malformed = false;
  const segments = cleaned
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

  // Static Owner Pages: #/produk-digital and #/donasi
  if (segments[0] === 'produk-digital') {
    return { route: { view: 'digital-products' } };
  }

  if (segments[0] === 'donasi') {
    return { route: { view: 'donation' } };
  }

  // Utilities: #/tools/{utilityId}
  if (segments[0] === 'tools') {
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

  // Playbook Guide Detail Workspace:
  // Canonical: #/panduan/{subCategoryId}/{guideId}
  // Optional sample deep-link: #/panduan/{subCategoryId}/{guideId}/{sampleId}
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
          },
        };
      }
      // Sample ID not found: stay on the valid guide WITHOUT sample (never silently swap guide)
      return {
        route: {
          view: 'guide',
          subCategoryId: matchedSub.id,
          guideId: matchedGuide.id,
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
    case 'digital-products':
      return '#/produk-digital';
    case 'donation':
      return '#/donasi';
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

      if (route.sampleId) {
        const validSampleId = matchedGuide
          ? matchedGuide.samples.find((s) => s.id === route.sampleId)?.id
          : route.sampleId;
        if (validSampleId) {
          return `#/panduan/${encodeURIComponent(route.subCategoryId)}/${encodeURIComponent(resolvedGuideId)}/${encodeURIComponent(validSampleId)}`;
        }
      }

      return `#/panduan/${encodeURIComponent(route.subCategoryId)}/${encodeURIComponent(resolvedGuideId)}`;
    }
  }
}

export function buildShareableUrl(
  currentHref: string,
  route: AppRoute,
  categories: PlaybookCategory[] = []
): string {
  const base = currentHref.split('#')[0];
  return `${base}${buildHashRoute(route, categories)}`;
}
