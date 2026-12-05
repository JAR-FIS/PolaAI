import type {
  AppLanguage,
  BilingualText,
  CheatShortcutDefinition,
  SmartPromptSectionKey,
} from '../types/playbook';
import type { AiShortcutEntry } from '../data/aiShortcuts/types';
import type { CaseTransformMode } from '../utils/caseConverter';

export type AlatBantuToolId =
  | 'smart-prompt'
  | 'cheat-point'
  | 'tts'
  | 'case-converter';

export interface AlatBantuHubItem {
  id: AlatBantuToolId;
  icon: 'Wand2' | 'Sparkles' | 'Volume2' | 'CaseSensitive';
  title: BilingualText;
  benefit: BilingualText;
  ctaLabel: BilingualText;
  routeHash: string;
}

/**
 * Exact 4 tools exposed on the PolaAI v2.0 Alat Bantu Hub.
 * Preserves direct access via existing canonical routes.
 */
export const ALAT_BANTU_HUB_ITEMS: AlatBantuHubItem[] = [
  {
    id: 'smart-prompt',
    icon: 'Wand2',
    title: {
      id: 'Penyusun Instruksi AI',
      en: 'AI Instruction Builder',
    },
    benefit: {
      id: 'Ubah kebutuhan sehari-hari menjadi instruksi AI yang rapi dan terstruktur agar mudah langsung dipakai.',
      en: 'Turn everyday needs into clear, structured 6-part AI instructions ready to copy.',
    },
    ctaLabel: {
      id: 'Susun Instruksi',
      en: 'Build Instruction',
    },
    routeHash: '#/smart-prompt',
  },
  {
    id: 'cheat-point',
    icon: 'Sparkles',
    title: {
      id: 'Pintasan AI',
      en: 'AI Shortcuts',
    },
    benefit: {
      id: 'Temukan cara cepat meringkas, memperbaiki tulisan, menganalisis rencana, dan mengolah gaya visual foto.',
      en: 'Find quick patterns to summarize, polish writing, analyze plans, and style photos.',
    },
    ctaLabel: {
      id: 'Lihat Pintasan',
      en: 'Browse Shortcuts',
    },
    routeHash: '#/cheat-point',
  },
  {
    id: 'tts',
    icon: 'Volume2',
    title: {
      id: 'Ubah Teks Menjadi Suara',
      en: 'Text to Speech',
    },
    benefit: {
      id: 'Dengarkan hasil bacaan naskah dan buat audio narasi secara lokal langsung di browser.',
      en: 'Listen to script readouts and generate local narration audio directly in your browser.',
    },
    ctaLabel: {
      id: 'Buka Alat Suara',
      en: 'Open Voice Tool',
    },
    routeHash: '#/tools/tts',
  },
  {
    id: 'case-converter',
    icon: 'CaseSensitive',
    title: {
      id: 'Pengubah Format Teks',
      en: 'Text Format Converter',
    },
    benefit: {
      id: 'Ubah huruf besar-kecil, judul, format penamaan, dan rapikan spasi berlebih dalam sekali klik.',
      en: 'Convert letter casing, titles, naming formats, and clean extra spaces in one click.',
    },
    ctaLabel: {
      id: 'Buka Pengubah Teks',
      en: 'Open Text Converter',
    },
    routeHash: '#/tools/case-converter',
  },
];

export function getAlatBantuToolLabel(
  toolId: AlatBantuToolId,
  lang: AppLanguage
): string {
  const found = ALAT_BANTU_HUB_ITEMS.find((item) => item.id === toolId);
  if (!found) return '';
  return found.title[lang];
}

export interface SmartPromptPlainLabel {
  key: SmartPromptSectionKey;
  question: BilingualText;
  shortHint: BilingualText;
}

/**
 * Plain-language question labels for all 6 Smart Prompt Anatomy sections.
 * Preserves the exact 6 canonical technical keys (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT).
 */
export const SMART_PROMPT_PLAIN_LABELS: Record<
  SmartPromptSectionKey,
  SmartPromptPlainLabel
> = {
  ROLE: {
    key: 'ROLE',
    question: {
      id: 'Pekerjaanmu termasuk bidang apa?',
      en: 'Which work area fits your task?',
    },
    shortHint: {
      id: 'Pilih bidang pekerjaan yang paling dekat — PolaAI menyiapkan peran AI yang sesuai secara otomatis.',
      en: 'Choose the closest work area — PolaAI automatically prepares the matching AI role for you.',
    },
  },
  TASK: {
    key: 'TASK',
    question: {
      id: 'Apa yang ingin kamu kerjakan?',
      en: 'What do you want to work on?',
    },
    shortHint: {
      id: 'Tulis tujuan utamamu dengan bahasa sehari-hari dalam 1–3 kalimat.',
      en: 'Describe your main goal in 1–3 everyday sentences.',
    },
  },
  CONTEXT: {
    key: 'CONTEXT',
    question: {
      id: 'Informasi apa yang perlu diketahui AI?',
      en: 'What information does the AI need to know?',
    },
    shortHint: {
      id: 'Sebutkan siapa pengguna atau audiensnya agar AI tidak menebak.',
      en: 'Mention who will use or read the result so the AI does not guess.',
    },
  },
  REASONING: {
    key: 'REASONING',
    question: {
      id: 'Bagaimana AI sebaiknya mengerjakannya?',
      en: 'How should the AI approach it?',
    },
    shortHint: {
      id: 'Disiapkan otomatis agar AI menjelaskan pertimbangan, perbandingan opsi, dan risikonya.',
      en: 'Added automatically so the AI explains trade-offs, options, and key risks.',
    },
  },
  STOP: {
    key: 'STOP',
    question: {
      id: 'Apa yang harus dibatasi atau dihindari?',
      en: 'What should be limited or avoided?',
    },
    shortHint: {
      id: 'Tuliskan batasan penting; aturan agar AI bertanya dulu jika data kurang ikut ditambahkan otomatis.',
      en: 'Add important rules or limits; a clarification stop gate is also added automatically.',
    },
  },
  OUTPUT: {
    key: 'OUTPUT',
    question: {
      id: 'Hasil seperti apa yang kamu inginkan?',
      en: 'What kind of result do you want?',
    },
    shortHint: {
      id: 'Misalnya: ringkasan poin, tabel langkah kerja, daftar periksa, atau draf dokumen.',
      en: 'For example: bullet summary, action table, checklist, or structured draft.',
    },
  },
};

export type VisualShortcutGroupFilter =
  | 'all'
  | CheatShortcutDefinition['group'];

export const VISUAL_SHORTCUT_GROUP_META: Array<{
  id: VisualShortcutGroupFilter;
  label: BilingualText;
}> = [
  { id: 'all', label: { id: 'Semua Visual', en: 'All Visual' } },
  {
    id: 'camera-angle',
    label: { id: 'Sudut Kamera & Aksi', en: 'Camera Angle & Action' },
  },
  {
    id: 'visual-style',
    label: { id: 'Gaya Visual & Cahaya', en: 'Visual Style & Lighting' },
  },
  {
    id: 'restoration',
    label: { id: 'Restorasi & Perbaikan Foto', en: 'Restoration & Upgrade' },
  },
];

export function getVisualGroupLabel(
  group: CheatShortcutDefinition['group'],
  lang: AppLanguage
): string {
  const found = VISUAL_SHORTCUT_GROUP_META.find((item) => item.id === group);
  return found ? found.label[lang] : group;
}

/**
 * Pure search & group filter across the 14 visual shortcuts.
 * Matches benefit title, summary, shortcut code, keywords, example input, and usage guide.
 */
export function filterVisualShortcuts(
  shortcuts: CheatShortcutDefinition[],
  query: string,
  group: VisualShortcutGroupFilter = 'all'
): CheatShortcutDefinition[] {
  const q = query.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  return shortcuts.filter((item) => {
    if (group !== 'all' && item.group !== group) {
      return false;
    }
    if (tokens.length === 0) return true;

    const haystack = [
      item.code,
      item.slug,
      item.title,
      item.titleEn,
      item.summary,
      item.summaryEn,
      item.howToUse,
      item.howToUseEn,
      item.exampleInput,
      item.exampleInputEn,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });
}

/**
 * Extracts sorted unique platform labels strictly from existing AiShortcutEntry metadata.
 */
export function getAvailableTextPlatforms(entries: AiShortcutEntry[]): string[] {
  const counts = new Map<string, number>();
  for (const entry of entries) {
    for (const platform of entry.platforms) {
      counts.set(platform, (counts.get(platform) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

/**
 * Filters already-searched text shortcuts by a specific platform label when selected.
 */
export function filterTextShortcutsByPlatform(
  entries: AiShortcutEntry[],
  platform: string
): AiShortcutEntry[] {
  if (!platform || platform === 'all') return entries;
  return entries.filter((entry) => entry.platforms.includes(platform));
}

export function paginateShortcutList<T>(
  items: T[],
  visibleCount: number
): {
  visibleItems: T[];
  remainingCount: number;
  hasMore: boolean;
} {
  const safeCount = Math.max(1, visibleCount);
  const visibleItems = items.slice(0, safeCount);
  const remainingCount = Math.max(0, items.length - visibleItems.length);
  return {
    visibleItems,
    remainingCount,
    hasMore: remainingCount > 0,
  };
}

export interface CaseConverterModeMeta {
  mode: CaseTransformMode;
  label: BilingualText;
  description: BilingualText;
  example: string;
}

/**
 * Plain-language UI metadata for all 8 existing CaseTransformMode algorithms.
 * Underlying conversion logic remains strictly in src/utils/caseConverter.ts.
 */
export const CASE_CONVERTER_MODES: CaseConverterModeMeta[] = [
  {
    mode: 'title',
    label: { id: 'Format Judul (Title Case)', en: 'Title Case' },
    description: {
      id: 'Huruf besar di awal setiap kata.',
      en: 'Capitalize the first letter of each word.',
    },
    example: 'Panduan Kerja AI',
  },
  {
    mode: 'sentence',
    label: { id: 'Format Kalimat (Sentence case)', en: 'Sentence case' },
    description: {
      id: 'Huruf besar hanya di awal kalimat.',
      en: 'Capitalize only the start of each sentence.',
    },
    example: 'Panduan kerja AI.',
  },
  {
    mode: 'uppercase',
    label: { id: 'HURUF BESAR SEMUA', en: 'UPPERCASE' },
    description: {
      id: 'Mengubah seluruh huruf menjadi kapital.',
      en: 'Convert all letters to uppercase.',
    },
    example: 'PANDUAN KERJA AI',
  },
  {
    mode: 'lowercase',
    label: { id: 'huruf kecil semua', en: 'lowercase' },
    description: {
      id: 'Mengubah seluruh huruf menjadi kecil.',
      en: 'Convert all letters to lowercase.',
    },
    example: 'panduan kerja ai',
  },
  {
    mode: 'cleanSpaces',
    label: { id: 'Rapikan Spasi Berlebih', en: 'Clean Extra Spaces' },
    description: {
      id: 'Menghapus spasi ganda dan baris kosong berlebih.',
      en: 'Remove repeated spaces and excessive blank lines.',
    },
    example: 'teks   rapi → teks rapi',
  },
  {
    mode: 'kebab',
    label: { id: 'Format Tautan (kebab-case)', en: 'kebab-case' },
    description: {
      id: 'Huruf kecil dipisah tanda hubung, cocok untuk nama file atau URL.',
      en: 'Lowercase separated by hyphens, ideal for filenames or URLs.',
    },
    example: 'panduan-kerja-ai',
  },
  {
    mode: 'snake',
    label: { id: 'Format Garis Bawah (snake_case)', en: 'snake_case' },
    description: {
      id: 'Huruf kecil dipisah garis bawah, cocok untuk nama kolom atau data.',
      en: 'Lowercase separated by underscores, ideal for columns or data keys.',
    },
    example: 'panduan_kerja_ai',
  },
  {
    mode: 'camel',
    label: { id: 'Format Gabung (camelCase)', en: 'camelCase' },
    description: {
      id: 'Kata digabung tanpa spasi dengan huruf besar di kata berikutnya.',
      en: 'Joined words without spaces with capitalized following words.',
    },
    example: 'panduanKerjaAi',
  },
];
