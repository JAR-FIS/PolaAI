/**
 * PolaAI Shared Deterministic Search Normalization, Alias Registry & Relevance Ranking.
 *
 * Single source of truth used by both Global Search (`searchWorkspace`) and
 * Catalog Search (`filterCatalogGuides`). 100% client-side, deterministic, zero AI APIs.
 *
 * Relevance hierarchy:
 * 1. Exact match on code, title, or structured alias
 * 2. Exact phrase match on title, alias, or category
 * 3. All meaningful query tokens matched directly (non-synonym) in title/category/alias
 * 4. Partial direct match on title/category/alias + remaining tokens in description/body
 * 5. Description-only or synonym fallback
 */

export const SEARCH_INTENT_STOPWORDS = new Set([
  'membuat',
  'buat',
  'buatkan',
  'bikin',
  'mengedit',
  'editkan',
  'menyusun',
  'susun',
  'cara',
  'ingin',
  'mau',
  'untuk',
  'yang',
  'dan',
  'dengan',
  'di',
  'ke',
  'dari',
  'how',
  'to',
  'make',
  'create',
  'build',
  'write',
  'a',
  'an',
  'the',
  'for',
]);

/**
 * Clean, non-polluting goal synonyms.
 * IMPORTANT: Never cross-pollute distinct intents (e.g. `acara` must NEVER expand to `poster`,
 * `undangan` must NEVER expand to `poster`, and `ppt` must NEVER expand to `deck`).
 */
export const GOAL_SYNONYMS: Record<string, readonly string[]> = {
  poster: ['poster', 'flyer', 'banner'],
  flyer: ['flyer', 'poster', 'brosur'],
  undangan: ['undangan', 'invitation', 'invite'],
  invitation: ['invitation', 'undangan', 'invite'],
  acara: [
    'acara',
    'event',
    'kegiatan',
    'seminar',
    'webinar',
    'kajian',
    'pengajian',
    'gathering',
  ],
  event: [
    'event',
    'acara',
    'kegiatan',
    'seminar',
    'webinar',
    'gathering',
  ],
  kajian: ['kajian', 'pengajian', 'ceramah', 'acara'],
  pengajian: ['pengajian', 'kajian', 'ceramah', 'acara'],
  seminar: ['seminar', 'webinar', 'workshop'],
  webinar: ['webinar', 'seminar', 'workshop'],
  ppt: ['ppt', 'pptx', 'powerpoint', 'presentasi', 'presentation', 'slide'],
  pptx: ['pptx', 'ppt', 'powerpoint', 'presentasi', 'presentation', 'slide'],
  powerpoint: [
    'powerpoint',
    'ppt',
    'pptx',
    'presentasi',
    'presentation',
    'slide',
  ],
  slide: ['slide', 'presentasi', 'presentation', 'ppt', 'pptx', 'powerpoint'],
  presentasi: [
    'presentasi',
    'presentation',
    'slide',
    'ppt',
    'pptx',
    'powerpoint',
    'deck',
  ],
  presentation: [
    'presentation',
    'presentasi',
    'slide',
    'ppt',
    'pptx',
    'powerpoint',
    'deck',
  ],
  promosi: ['promosi', 'promo', 'iklan', 'marketing', 'jualan'],
  promo: ['promo', 'promosi', 'iklan', 'marketing'],
  edit: ['edit', 'retouch', 'restorasi', 'ubah', 'upscale', 'restore'],
  foto: ['foto', 'photo', 'gambar', 'image', 'potret'],
  photo: ['photo', 'foto', 'image', 'gambar', 'portrait'],
  aplikasi: ['aplikasi', 'app', 'web', 'website', 'saas', 'software'],
  app: ['app', 'aplikasi', 'web', 'website', 'saas'],
  keuangan: ['keuangan', 'finance', 'kas', 'budget', 'akuntansi', 'neraca', 'hpp'],
  financial: ['financial', 'finance', 'keuangan', 'kas', 'budget'],
  laporan: ['laporan', 'report', 'rekap', 'ringkasan'],
  report: ['report', 'laporan', 'rekap', 'summary'],
  animasi: ['animasi', 'animation', 'motion', 'remotion', 'reels'],
  animated: ['animated', 'animation', 'animasi', 'motion', 'remotion'],
  soal: ['soal', 'kuis', 'quiz', 'ujian', 'latihan', 'asesmen'],
  quiz: ['quiz', 'kuis', 'soal', 'ujian', 'exam', 'latihan'],
  sekolah: ['sekolah', 'school', 'guru', 'siswa', 'murid', 'kelas', 'kurikulum'],
  school: ['school', 'sekolah', 'guru', 'teacher', 'student', 'kurikulum'],
};

/**
 * Curated bilingual search aliases per guide ID.
 * Enhances recall and precision for natural Indonesian and English user queries
 * without penalizing specific guides.
 */
export const GUIDE_SEARCH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  'presentasi-slide-powerpoint': [
    'ppt',
    'pptx',
    'powerpoint',
    'slide',
    'presentasi',
    'presentasi umum',
    'bikin ppt',
    'buat slide',
    'buat presentasi',
    'materi presentasi',
    'presentation',
    'general presentation',
  ],
  'desain-poster-acara-undangan': [
    'poster acara',
    'desain poster acara',
    'poster event',
    'poster kegiatan',
    'flyer acara',
    'undangan',
    'undangan digital',
    'undangan acara',
    'seminar',
    'webinar',
    'kajian',
    'pengajian',
    'event poster',
    'invitation',
  ],
  'poster-hard-selling-promo': [
    'poster hard selling',
    'poster promo',
    'poster jualan',
    'poster diskon',
    'hard selling poster',
  ],
  'poster-soft-selling-edukasi': [
    'poster soft selling',
    'poster edukasi',
    'soft selling poster',
  ],
  'thumbnail-youtube-berbasis-tujuan': [
    'thumbnail youtube',
    'youtube thumbnail',
    'thumbnail video',
  ],
  'carousel-edukasi-7-slide': [
    'carousel',
    'poster carousel',
    'carousel instagram',
    'instagram carousel',
  ],
  'carousel-studi-kasus-klien': [
    'carousel studi kasus',
    'carousel linkedin',
    'case study carousel',
  ],
  'reels-promosi-produk': [
    'motion graphic',
    'motion graphics',
    'video animasi',
    'gemini neon',
    'teks kinetik',
  ],
  'arsitektur-multi-role-vibe-coding': [
    'vibe coding',
    'vibe coding fullstack',
    'buat aplikasi',
    'build app',
  ],
  'vibe-coding-prototipe-cepat': [
    'vibe coding cepat',
    'prototipe cepat',
    'rapid prototype',
  ],
  'color-grading-potret-editorial': [
    'edit foto',
    'edit photo',
    'retouch foto',
    'edit potret',
  ],
  'retouch-katalog-kopi': [
    'edit foto produk',
    'retouch produk',
    'product photo edit',
  ],
  'pitch-deck-investor-10-slide': [
    'pitch deck',
    'pitch deck investor',
    'investor deck',
  ],
  'slide-mengajar-interaktif-kurmer': [
    'materi ajar',
    'slide mengajar',
    'presentasi bahan ajar',
    'teaching slides',
  ],
};

/**
 * Normalizes text for deterministic search matching:
 * - Lowercases
 * - Preserves leading `/` on shortcut tokens (e.g. `/goldenhour`)
 * - Converts punctuation (`&`, `-`, `—`, `–`, `,`, `.`, `:`, `(`, `)`, `+`, etc.) to spaces
 * - Collapses repeated whitespace
 */
export function normalizeSearchText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/(^|\s)\/([a-z0-9]+)/g, '$1__slash__$2')
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/__slash__/g, '/')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface ParsedSearchQuery {
  rawLower: string;
  normalizedQuery: string;
  rawTokens: string[];
  meaningfulTokens: string[];
  meaningfulPhrase: string;
  allowSynonyms: boolean;
}

export function parseSearchQuery(rawQuery: string): ParsedSearchQuery {
  const rawLower = rawQuery.trim().toLowerCase();
  const normalizedQuery = normalizeSearchText(rawQuery);
  const rawTokens = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];
  const filteredMeaningful = rawTokens.filter(
    (t) => !SEARCH_INTENT_STOPWORDS.has(t)
  );
  const meaningfulTokens =
    filteredMeaningful.length > 0 ? filteredMeaningful : rawTokens;
  const meaningfulPhrase = meaningfulTokens.join(' ');
  const allowSynonyms =
    rawTokens.length > 1 ||
    filteredMeaningful.length < rawTokens.length ||
    Boolean(GOAL_SYNONYMS[meaningfulTokens[0] ?? '']);

  return {
    rawLower,
    normalizedQuery,
    rawTokens,
    meaningfulTokens,
    meaningfulPhrase,
    allowSynonyms,
  };
}

export function containsWholeWordOrPhrase(
  normalizedHaystack: string,
  normalizedNeedle: string
): boolean {
  if (!normalizedHaystack || !normalizedNeedle) return false;
  if (normalizedNeedle.startsWith('/')) {
    return normalizedHaystack.includes(normalizedNeedle);
  }
  return ` ${normalizedHaystack} `.includes(` ${normalizedNeedle} `);
}

function tokenMatchesDirectly(normalizedHaystack: string, token: string): boolean {
  if (!normalizedHaystack || !token) return false;
  return normalizedHaystack.includes(token);
}

function tokenMatchesViaSynonym(
  normalizedHaystack: string,
  token: string,
  allowSynonyms: boolean
): boolean {
  if (!allowSynonyms || token.startsWith('/')) return false;
  const synonyms = GOAL_SYNONYMS[token];
  if (!synonyms) return false;
  return synonyms.some((syn) => containsWholeWordOrPhrase(normalizedHaystack, syn));
}

export function matchesNormalizedHaystack(
  normalizedHaystack: string,
  parsed: ParsedSearchQuery
): boolean {
  if (parsed.meaningfulTokens.length === 0) return false;
  return parsed.meaningfulTokens.every(
    (token) =>
      tokenMatchesDirectly(normalizedHaystack, token) ||
      tokenMatchesViaSynonym(normalizedHaystack, token, parsed.allowSynonyms)
  );
}

export interface SearchScoreInput {
  titles: string[];
  categoryTitles?: string[];
  aliases?: readonly string[];
  description?: string;
  body?: string;
  exactCode?: string;
  kindBoost?: number;
}

/**
 * Deterministic 5-tier relevance scorer aligned with B3:
 * 1. Exact match on shortcut code, title, alias, or category
 * 2. Exact phrase match on title, alias, or category
 * 3. All meaningful query tokens matched directly in title / alias / category
 * 4. Partial direct match on title / alias / category + rest in description/body
 * 5. Description-only or synonym fallback
 */
export function scoreSearchCandidate(
  input: SearchScoreInput,
  parsed: ParsedSearchQuery
): number {
  const { rawLower, normalizedQuery, meaningfulTokens, meaningfulPhrase } = parsed;
  if (!normalizedQuery || meaningfulTokens.length === 0) return 0;

  const normTitles = input.titles.map(normalizeSearchText).filter(Boolean);
  const normCats = (input.categoryTitles ?? [])
    .map(normalizeSearchText)
    .filter(Boolean);
  const normAliases = (input.aliases ?? [])
    .map(normalizeSearchText)
    .filter(Boolean);
  const normDesc = normalizeSearchText(input.description ?? '');
  const normBody = normalizeSearchText(input.body ?? '');

  const joinedTitles = normTitles.join(' ');
  const joinedCats = normCats.join(' ');
  const joinedAliases = normAliases.join(' ');
  const primaryText = `${joinedTitles} ${joinedCats} ${joinedAliases}`.trim();

  let score = input.kindBoost ?? 0;

  // Tier 1: Exact match (code / title / alias / category)
  if (input.exactCode && input.exactCode.toLowerCase() === rawLower) {
    score += 1400;
  }
  if (
    normTitles.some(
      (t) => t === normalizedQuery || t === meaningfulPhrase
    )
  ) {
    score += 1050;
  } else if (
    normAliases.some(
      (a) => a === normalizedQuery || a === meaningfulPhrase
    )
  ) {
    score += 980;
  } else if (
    normCats.some(
      (c) => c === normalizedQuery || c === meaningfulPhrase
    )
  ) {
    score += 900;
  }

  // Tier 2: Exact phrase match inside title, alias, or category
  const hasTitlePhrase =
    normTitles.some((t) => containsWholeWordOrPhrase(t, normalizedQuery)) ||
    (meaningfulPhrase !== normalizedQuery &&
      normTitles.some((t) => containsWholeWordOrPhrase(t, meaningfulPhrase)));
  const hasAliasPhrase =
    normAliases.some((a) => containsWholeWordOrPhrase(a, normalizedQuery)) ||
    (meaningfulPhrase !== normalizedQuery &&
      normAliases.some((a) => containsWholeWordOrPhrase(a, meaningfulPhrase)));
  const hasCatPhrase =
    normCats.some((c) => containsWholeWordOrPhrase(c, normalizedQuery)) ||
    (meaningfulPhrase !== normalizedQuery &&
      normCats.some((c) => containsWholeWordOrPhrase(c, meaningfulPhrase)));

  if (hasTitlePhrase) {
    score += meaningfulTokens.length >= 2 ? 680 : 380;
  } else if (hasAliasPhrase) {
    score += meaningfulTokens.length >= 2 ? 620 : 350;
  } else if (hasCatPhrase) {
    score += meaningfulTokens.length >= 2 ? 560 : 320;
  } else if (
    meaningfulTokens.length >= 2 &&
    (containsWholeWordOrPhrase(normDesc, meaningfulPhrase) ||
      containsWholeWordOrPhrase(normBody, meaningfulPhrase))
  ) {
    score += 220;
  }

  // Tier 3 & 4: Direct token coverage across title / alias / category / description / body
  let directTitleTokens = 0;
  let directPrimaryTokens = 0;
  let directAnywhereTokens = 0;
  let synonymOnlyTokens = 0;

  for (const token of meaningfulTokens) {
    const inTitleWhole = containsWholeWordOrPhrase(joinedTitles, token);
    const inTitleSub = inTitleWhole || tokenMatchesDirectly(joinedTitles, token);
    const inAliasWhole = containsWholeWordOrPhrase(joinedAliases, token);
    const inAliasSub = inAliasWhole || tokenMatchesDirectly(joinedAliases, token);
    const inCatWhole = containsWholeWordOrPhrase(joinedCats, token);
    const inCatSub = inCatWhole || tokenMatchesDirectly(joinedCats, token);
    const inDesc = tokenMatchesDirectly(normDesc, token);
    const inBody = tokenMatchesDirectly(normBody, token);

    if (inTitleSub) {
      directTitleTokens += 1;
      score += inTitleWhole ? 75 : 50;
    }
    if (inAliasSub) {
      score += inAliasWhole ? 65 : 42;
    }
    if (inCatSub) {
      score += inCatWhole ? 55 : 35;
    }
    if (inTitleSub || inAliasSub || inCatSub) {
      directPrimaryTokens += 1;
      directAnywhereTokens += 1;
    } else if (inDesc) {
      directAnywhereTokens += 1;
      score += 24;
    } else if (inBody) {
      directAnywhereTokens += 1;
      score += 14;
    } else if (
      tokenMatchesViaSynonym(primaryText, token, parsed.allowSynonyms) ||
      tokenMatchesViaSynonym(normDesc, token, parsed.allowSynonyms) ||
      tokenMatchesViaSynonym(normBody, token, parsed.allowSynonyms)
    ) {
      synonymOnlyTokens += 1;
      score += 5;
    }
  }

  const tokenCount = meaningfulTokens.length;
  if (directTitleTokens === tokenCount) {
    score += 360;
  } else if (directPrimaryTokens === tokenCount) {
    score += 290;
  } else if (directAnywhereTokens === tokenCount) {
    score += 140;
  }

  // Strongly penalize synonym-only fallback relative to direct matches
  if (synonymOnlyTokens > 0 && directAnywhereTokens < tokenCount) {
    score -= synonymOnlyTokens * 60;
  }

  // Mild specificity tie-breaker: concise title matching the user's intent beats bloated titles
  if (normTitles[0] && (hasTitlePhrase || directTitleTokens === tokenCount)) {
    const extraWords = Math.max(
      0,
      normTitles[0].split(' ').length - meaningfulTokens.length
    );
    score += Math.max(0, 20 - extraWords * 2);
  }

  return score;
}

export function getGuideSearchAliases(guideId: string): readonly string[] {
  return GUIDE_SEARCH_ALIASES[guideId] ?? [];
}
