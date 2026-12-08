import type { AppLanguage, GlobalSearchResult } from '../types/playbook';
import { getPustakaBasicConcepts } from './pustakaPhase3Helpers';
import { getAlatBantuToolLabel } from './alatBantuPhase4Helpers';

export type V2SearchGroupId =
  | 'panduan'
  | 'instruksi'
  | 'belajar'
  | 'referensi'
  | 'pintasan'
  | 'alat-bantu';

export interface V2SearchGroupMeta {
  id: V2SearchGroupId;
  labelId: string;
  labelEn: string;
  order: number;
}

export const V2_SEARCH_GROUPS: readonly V2SearchGroupMeta[] = [
  {
    id: 'panduan',
    labelId: 'Panduan Pekerjaan',
    labelEn: 'Work Guides',
    order: 1,
  },
  {
    id: 'instruksi',
    labelId: 'Instruksi AI',
    labelEn: 'AI Instructions',
    order: 2,
  },
  {
    id: 'belajar',
    labelId: 'Materi Belajar',
    labelEn: 'Learning Materials',
    order: 3,
  },
  {
    id: 'referensi',
    labelId: 'Referensi Alat',
    labelEn: 'Tool References',
    order: 4,
  },
  {
    id: 'pintasan',
    labelId: 'Pintasan AI',
    labelEn: 'AI Shortcuts',
    order: 5,
  },
  {
    id: 'alat-bantu',
    labelId: 'Alat Bantu',
    labelEn: 'Tools',
    order: 6,
  },
] as const;

export interface FormattedSearchItem {
  result: GlobalSearchResult;
  groupId: V2SearchGroupId;
  displayTitle: string;
  displayDescription: string;
  codeBadge?: string;
  contextLabel: string;
}

export interface GroupedSearchSection {
  id: V2SearchGroupId;
  label: string;
  items: FormattedSearchItem[];
  totalInGroup: number;
}

/**
 * Maps a raw GlobalSearchResult into one of the 6 plain-language Phase 5 groups.
 */
export function resolveSearchGroupId(result: GlobalSearchResult): V2SearchGroupId {
  switch (result.type) {
    case 'guide':
    case 'subcategory':
    case 'sample':
      return 'panduan';
    case 'prompt':
      return 'instruksi';
    case 'tutorial':
      return 'belajar';
    case 'repository':
    case 'skill':
      return 'referensi';
    case 'shortcut':
      return 'pintasan';
    case 'utility':
    case 'smart-prompt':
      return 'alat-bantu';
  }
}

/**
 * Searches beginner AI concepts (Mulai dari Dasar) so learners typing terms like
 * "prompt", "halusinasi", "agent", or "istilah dasar" also see them in Materi Belajar.
 */
export function searchBasicConceptsForGlobal(
  rawQuery: string,
  lang: AppLanguage
): GlobalSearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const matches: GlobalSearchResult[] = [];
  for (const concept of getPustakaBasicConcepts()) {
    const haystack = [
      concept.title.id,
      concept.title.en,
      concept.shortDescription.id,
      concept.shortDescription.en,
      concept.explanation.id,
      concept.explanation.en,
      concept.analogy?.id ?? '',
      concept.analogy?.en ?? '',
      concept.whenYouMeetIt.id,
      concept.whenYouMeetIt.en,
      ...concept.keywords,
      'dasar pemula belajar ai konsep istilah',
    ]
      .join(' ')
      .toLowerCase();

    if (tokens.every((t) => haystack.includes(t))) {
      matches.push({
        type: 'tutorial',
        id: `dasar:${concept.id}`,
        title: concept.title[lang],
        subtitle: concept.shortDescription[lang],
        categoryTitle: lang === 'en' ? 'Start from Basics' : 'Mulai dari Dasar',
        pillarTitle: lang === 'en' ? 'Learn AI' : 'Belajar AI',
        pustakaSection: 'dasar',
        pustakaItemId: concept.id,
      });
    }
  }
  return matches;
}

/**
 * Normalizes display title & description so every search result leads with clear
 * user benefit and standardized PolaAI v2.0 terminology without changing underlying routes.
 */
export function formatSearchResultDisplay(
  result: GlobalSearchResult,
  lang: AppLanguage
): FormattedSearchItem {
  const groupId = resolveSearchGroupId(result);

  // Standardize Alat Bantu tool labels (Penyusun Instruksi AI, Ubah Teks Menjadi Suara, Pengubah Format Teks)
  if (result.type === 'smart-prompt') {
    return {
      result,
      groupId,
      displayTitle: getAlatBantuToolLabel('smart-prompt', lang),
      displayDescription:
        lang === 'en'
          ? 'Turn everyday needs into a structured 6-part AI instruction ready to copy.'
          : 'Ubah kebutuhan sehari-hari menjadi instruksi AI 6 bagian yang rapi dan siap salin.',
      contextLabel: lang === 'en' ? 'Tools' : 'Alat Bantu',
    };
  }

  if (result.type === 'utility' && result.utilityId) {
    const label = getAlatBantuToolLabel(result.utilityId, lang);
    const desc =
      result.utilityId === 'tts'
        ? lang === 'en'
          ? 'Listen to scripts and generate narration audio locally in your browser.'
          : 'Dengarkan bacaan naskah dan buat audio narasi secara lokal di browser.'
        : lang === 'en'
          ? 'Change letter casing, titles, naming styles, and clean extra spaces in one click.'
          : 'Ubah huruf besar-kecil, format judul, dan rapikan spasi berlebih dalam sekali klik.';
    return {
      result,
      groupId,
      displayTitle: label,
      displayDescription: desc,
      contextLabel: lang === 'en' ? 'Tools' : 'Alat Bantu',
    };
  }

  // Shortcuts: put benefit title first, shortcut code as subtle subordinate badge
  if (result.type === 'shortcut') {
    const code = result.shortcutCode;
    let cleanTitle = result.title;
    if (code && cleanTitle.startsWith(`${code} — `)) {
      cleanTitle = cleanTitle.slice(`${code} — `.length).trim();
    } else if (code && cleanTitle.startsWith(`${code} - `)) {
      cleanTitle = cleanTitle.slice(`${code} - `.length).trim();
    }
    return {
      result,
      groupId,
      displayTitle: cleanTitle || result.title,
      displayDescription: result.subtitle,
      codeBadge: code,
      contextLabel:
        result.shortcutTab === 'text'
          ? lang === 'en'
            ? 'Text & Work Shortcut'
            : 'Pintasan Teks & Pekerjaan'
          : lang === 'en'
            ? 'Visual & Photo Shortcut'
            : 'Pintasan Visual & Foto',
    };
  }

  // Instructions (Master Prompt matches): highlight the specific prompt benefit clearly
  if (result.type === 'prompt') {
    const cleanedSubtitle = result.subtitle
      .replace(/^Prompt:\s*/i, '')
      .replace(/^Kickoff\s+Utama\s*[—–-]\s*/i, '')
      .replace(/^Kickoff\s*[—–-]\s*/i, '')
      .replace(/\bSupplementary\s+Prompt\b/gi, lang === 'en' ? 'Additional Instruction' : 'Instruksi Tambahan')
      .replace(/\s*·\s*\d+\s*(sampel|prompt)$/i, '')
      .trim();
    return {
      result,
      groupId,
      displayTitle: cleanedSubtitle || result.title,
      displayDescription:
        lang === 'en'
          ? `In guide: ${result.title}`
          : `Di panduan: ${result.title}`,
      contextLabel: result.categoryTitle,
    };
  }

  // Clean legacy prefix/suffix wording in guide subtitles ("Prompt: Kickoff Utama — ...", "sampel" -> "contoh hasil")
  let normalizedSubtitle = result.subtitle
    .replace(/^Prompt:\s*Kickoff\s+Utama\s*[—–-]\s*/i, lang === 'en' ? 'Initial Instruction · ' : 'Instruksi Awal · ')
    .replace(/^Prompt:\s*Kickoff\s*[—–-]\s*/i, lang === 'en' ? 'Initial Instruction · ' : 'Instruksi Awal · ')
    .replace(/^Prompt:\s*/i, '')
    .replace(/\bKickoff\s+Utama\b/gi, lang === 'en' ? 'Initial Instruction' : 'Instruksi Awal')
    .replace(/\bKickoff\b/gi, lang === 'en' ? 'Initial Instruction' : 'Instruksi Awal')
    .replace(/\bSupplementary\s+Prompt\b/gi, lang === 'en' ? 'Additional Instruction' : 'Instruksi Tambahan')
    .replace(/(\d+)\s+sampel\b/gi, lang === 'en' ? '$1 examples' : '$1 contoh hasil')
    .replace(/(\d+)\s+prompt\b/gi, lang === 'en' ? '$1 instructions' : '$1 instruksi');

  // Avoid echoing the exact guide title inside its own subtitle
  if (result.type === 'guide') {
    const escapedTitle = result.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const withoutEcho = normalizedSubtitle
      .replace(new RegExp(`(Instruksi Awal|Initial Instruction)\\s*·\\s*${escapedTitle}\\s*·?\\s*`, 'i'), '$1 · ')
      .replace(/\s*·\s*$/, '')
      .trim();
    if (withoutEcho) {
      normalizedSubtitle = withoutEcho;
    }
  }

  return {
    result,
    groupId,
    displayTitle: result.title,
    displayDescription: normalizedSubtitle,
    contextLabel: result.categoryTitle,
  };
}

export interface GroupSearchOptions {
  /** Max items rendered per group before showing "+N lainnya" expand access */
  maxPerGroup?: number;
  /** Optional raw query to also match Belajar AI basic concepts */
  query?: string;
  /** Optional set of groups currently expanded to display all ranked matches */
  expandedGroups?: ReadonlySet<V2SearchGroupId>;
}

/**
 * Groups GlobalSearchResult items into the 6 standardized v2.0 groups,
 * omitting any empty group so users only see relevant sections.
 * Preserves pre-ranked order strictly before applying per-group limits.
 */
export function groupGlobalSearchResults(
  rawResults: readonly GlobalSearchResult[],
  lang: AppLanguage,
  options: GroupSearchOptions = {}
): {
  sections: GroupedSearchSection[];
  flatVisibleItems: FormattedSearchItem[];
  totalCount: number;
} {
  const maxPerGroup = options.maxPerGroup ?? 4;
  const expandedGroups = options.expandedGroups;
  const conceptExtras = options.query
    ? searchBasicConceptsForGlobal(options.query, lang)
    : [];

  const combined: GlobalSearchResult[] = [];
  const seenIds = new Set<string>();
  for (const raw of rawResults) {
    if (!seenIds.has(raw.id)) {
      combined.push(raw);
      seenIds.add(raw.id);
    }
  }
  for (const extra of conceptExtras) {
    if (!seenIds.has(extra.id)) {
      combined.push(extra);
      seenIds.add(extra.id);
    }
  }

  const buckets = new Map<V2SearchGroupId, FormattedSearchItem[]>();
  const seenByGroup = new Map<V2SearchGroupId, Set<string>>();
  for (const group of V2_SEARCH_GROUPS) {
    buckets.set(group.id, []);
    seenByGroup.set(group.id, new Set());
  }

  for (const raw of combined) {
    const formatted = formatSearchResultDisplay(raw, lang);
    const groupSeen = seenByGroup.get(formatted.groupId);
    const dedupeKey =
      raw.type === 'guide' && raw.guideId
        ? `guide:${raw.subCategoryId ?? ''}:${raw.guideId}`
        : raw.type === 'prompt' && raw.promptId
          ? `prompt:${raw.guideId ?? ''}:${raw.promptId}`
          : raw.id;
    if (groupSeen?.has(dedupeKey)) continue;
    groupSeen?.add(dedupeKey);
    buckets.get(formatted.groupId)?.push(formatted);
  }

  const sections: GroupedSearchSection[] = [];
  const flatVisibleItems: FormattedSearchItem[] = [];
  let totalCount = 0;

  for (const group of V2_SEARCH_GROUPS) {
    const allInGroup = buckets.get(group.id) ?? [];
    if (allInGroup.length === 0) continue;
    totalCount += allInGroup.length;

    const isExpanded = Boolean(expandedGroups?.has(group.id));
    const visibleItems = isExpanded
      ? allInGroup
      : allInGroup.slice(0, maxPerGroup);
    sections.push({
      id: group.id,
      label: lang === 'en' ? group.labelEn : group.labelId,
      items: visibleItems,
      totalInGroup: allInGroup.length,
    });
    flatVisibleItems.push(...visibleItems);
  }

  return {
    sections,
    flatVisibleItems,
    totalCount,
  };
}

export const PHASE5_SEARCH_SUGGESTIONS: Record<AppLanguage, readonly string[]> = {
  id: [
    'Vibe Coding',
    'poster promosi',
    'edit foto',
    'laporan keuangan',
    'video animasi',
    'buat website',
    '/GOLDENHOUR',
    'TLDR',
  ],
  en: [
    'Vibe Coding',
    'promo poster',
    'edit photo',
    'financial report',
    'animated video',
    'build website',
    '/GOLDENHOUR',
    'TLDR',
  ],
};
