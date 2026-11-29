import type {
  AppRoute,
  PillarDefinition,
  PlaybookCategory,
  PlaybookPillarId,
} from '../types/playbook';

export function parseHashRoute(
  rawHash: string,
  categories: PlaybookCategory[],
  pillars: PillarDefinition[] = []
): AppRoute {
  const cleaned = rawHash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { view: 'home' };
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
    return { view: 'home' };
  }

  if (segments[0] === 'tools') {
    if (segments[1] === 'tts') {
      return { view: 'utility', utilityId: 'tts' };
    }
    if (segments[1] === 'case-converter') {
      return { view: 'utility', utilityId: 'case-converter' };
    }
    return { view: 'home' };
  }

  // Category (Pillar) Overview: #/kategori/{pillarId}
  if (segments[0] === 'kategori' && segments[1]) {
    const validPillars =
      pillars.length > 0
        ? pillars.filter((p) => p.id !== 'quick-utilities').map((p) => p.id)
        : Array.from(new Set(categories.map((c) => c.pillarId)));
    if (validPillars.includes(segments[1] as PlaybookPillarId)) {
      return {
        view: 'category',
        pillarId: segments[1] as PlaybookPillarId,
      };
    }
    return { view: 'home' };
  }

  // Sub-Category Guide Directory: #/sub/{subCategoryId}
  if (segments[0] === 'sub' && segments[1]) {
    const matchedSub = categories.find((cat) => cat.id === segments[1]);
    if (!matchedSub) {
      return { view: 'home' };
    }
    return {
      view: 'subcategory',
      subCategoryId: matchedSub.id,
    };
  }

  // Playbook Guide Detail Workspace: #/panduan/{subCategoryId}/{guideId}/{sampleId?}
  if (segments[0] === 'panduan' && segments[1]) {
    const matchedSub = categories.find((cat) => cat.id === segments[1]);
    if (!matchedSub || matchedSub.guides.length === 0) {
      return { view: 'home' };
    }
    const requestedGuideId = segments[2];
    const matchedGuide = requestedGuideId
      ? matchedSub.guides.find((g) => g.id === requestedGuideId) ??
        matchedSub.guides[0]
      : matchedSub.guides[0];

    const requestedSampleId = segments[3];
    const matchedSample = requestedSampleId
      ? matchedGuide.samples.find((s) => s.id === requestedSampleId) ??
        matchedGuide.samples[0]
      : matchedGuide.samples[0];

    if (!matchedSample) {
      return { view: 'subcategory', subCategoryId: matchedSub.id };
    }

    return {
      view: 'guide',
      subCategoryId: matchedSub.id,
      guideId: matchedGuide.id,
      sampleId: matchedSample.id,
    };
  }

  // Legacy route compatibility: #/playbook/{subCategoryId}/{guideId?}
  if (segments[0] === 'playbook' && segments[1]) {
    const matchedSub = categories.find((cat) => cat.id === segments[1]);
    if (!matchedSub) {
      return { view: 'home' };
    }
    if (segments[2]) {
      const matchedGuide =
        matchedSub.guides.find((g) => g.id === segments[2]) ??
        matchedSub.guides[0];
      const firstSample = matchedGuide?.samples[0];
      if (matchedGuide && firstSample) {
        return {
          view: 'guide',
          subCategoryId: matchedSub.id,
          guideId: matchedGuide.id,
          sampleId: firstSample.id,
        };
      }
    }
    return {
      view: 'subcategory',
      subCategoryId: matchedSub.id,
    };
  }

  return { view: 'home' };
}

export function buildHashRoute(
  route: AppRoute,
  categories: PlaybookCategory[] = []
): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'utility':
      return `#/tools/${encodeURIComponent(route.utilityId)}`;
    case 'category':
      return `#/kategori/${encodeURIComponent(route.pillarId)}`;
    case 'subcategory':
      return `#/sub/${encodeURIComponent(route.subCategoryId)}`;
    case 'guide': {
      const matchedSub = categories.find((cat) => cat.id === route.subCategoryId);
      const matchedGuide =
        matchedSub?.guides.find((g) => g.id === route.guideId) ??
        matchedSub?.guides[0];
      const resolvedGuideId = matchedGuide?.id ?? route.guideId;
      const resolvedSampleId =
        matchedGuide?.samples.find((s) => s.id === route.sampleId)?.id ??
        route.sampleId ??
        matchedGuide?.samples[0]?.id;

      if (resolvedSampleId) {
        return `#/panduan/${encodeURIComponent(route.subCategoryId)}/${encodeURIComponent(resolvedGuideId)}/${encodeURIComponent(resolvedSampleId)}`;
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
