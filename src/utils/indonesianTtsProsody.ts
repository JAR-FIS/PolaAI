import type { AppLanguage } from '../types/playbook';
import type { StudioTextLanguage } from './ttsStudioEngine';

/**
 * Deterministic, zero-dependency Indonesian text normalization, intelligent
 * sentence segmentation, narration presets, and click-free adaptive PCM
 * concatenation for PolaAI TTS Studio (Piper VITS & Supertonic 3).
 *
 * Design principles:
 * - Never mutate the user's original script text.
 * - Never blindly expand ambiguous tokens (software versions, phone numbers,
 *   product codes, URLs, emails, or account IDs).
 * - Never double-pause when the neural model already emitted trailing silence.
 * - Never clip soft Indonesian consonants aggressively.
 */

export type NarrationStyleId =
  | 'normal'
  | 'profesional'
  | 'storytelling'
  | 'santai';

export interface NarrationStylePreset {
  id: NarrationStyleId;
  label: Record<AppLanguage, string>;
  summary: Record<AppLanguage, string>;
  defaultSpeed: number;
  clausePauseMs: number;
  sentencePauseMs: number;
  paragraphPauseMs: number;
  dramaticExtraMs: number;
  /** Preferred character packing window for natural phrasing per engine pass */
  packLimitChars: number;
  /** Maximum hard chunk length before clause-level split */
  maxChunkChars: number;
}

export const NARRATION_STYLE_PRESETS: NarrationStylePreset[] = [
  {
    id: 'normal',
    label: { id: 'Normal', en: 'Normal' },
    summary: {
      id: 'Tempo seimbang (1.00x) dengan jeda antarkalimat dan paragraf standar.',
      en: 'Balanced tempo (1.00x) with standard sentence and paragraph pauses.',
    },
    defaultSpeed: 1.0,
    clausePauseMs: 85,
    sentencePauseMs: 210,
    paragraphPauseMs: 440,
    dramaticExtraMs: 40,
    packLimitChars: 230,
    maxChunkChars: 280,
  },
  {
    id: 'profesional',
    label: { id: 'Profesional', en: 'Professional' },
    summary: {
      id: 'Tempo sedikit lebih tegas (1.04x) dengan jeda ringkas dan rapi untuk presentasi & informasi.',
      en: 'Crisp tempo (1.04x) with concise, tidy pauses for briefings and presentations.',
    },
    defaultSpeed: 1.04,
    clausePauseMs: 70,
    sentencePauseMs: 175,
    paragraphPauseMs: 390,
    dramaticExtraMs: 30,
    packLimitChars: 245,
    maxChunkChars: 290,
  },
  {
    id: 'storytelling',
    label: { id: 'Storytelling', en: 'Storytelling' },
    summary: {
      id: 'Tempo lebih tenang (0.94x) dengan ruang napas lebih lega pada transisi kalimat & cerita.',
      en: 'Unhurried tempo (0.94x) with broader breathing pauses across story transitions.',
    },
    defaultSpeed: 0.94,
    clausePauseMs: 120,
    sentencePauseMs: 320,
    paragraphPauseMs: 560,
    dramaticExtraMs: 70,
    packLimitChars: 175,
    maxChunkChars: 250,
  },
  {
    id: 'santai',
    label: { id: 'Santai', en: 'Relaxed' },
    summary: {
      id: 'Tempo nyaman (0.97x) dan jeda sedang, cocok untuk tutorial langkah demi langkah.',
      en: 'Comfortable tempo (0.97x) and moderate pauses suited for step-by-step tutorials.',
    },
    defaultSpeed: 0.97,
    clausePauseMs: 95,
    sentencePauseMs: 250,
    paragraphPauseMs: 480,
    dramaticExtraMs: 45,
    packLimitChars: 210,
    maxChunkChars: 270,
  },
];

export function getNarrationStylePreset(
  styleId: NarrationStyleId
): NarrationStylePreset {
  return (
    NARRATION_STYLE_PRESETS.find((p) => p.id === styleId) ??
    NARRATION_STYLE_PRESETS[0]
  );
}

// ---------- Indonesian Number Spelling (0 .. 999,999,999,999,999) ----------

const ID_UNITS = [
  'nol',
  'satu',
  'dua',
  'tiga',
  'empat',
  'lima',
  'enam',
  'tujuh',
  'delapan',
  'sembilan',
];

export function spellIndonesianInteger(n: number): string {
  if (!Number.isFinite(n) || n < 0) return String(n);
  const value = Math.floor(n);
  if (value < 10) return ID_UNITS[value];
  if (value === 10) return 'sepuluh';
  if (value === 11) return 'sebelas';
  if (value < 20) return `${ID_UNITS[value - 10]} belas`;
  if (value < 100) {
    const tens = Math.floor(value / 10);
    const rem = value % 10;
    return rem === 0
      ? `${ID_UNITS[tens]} puluh`
      : `${ID_UNITS[tens]} puluh ${ID_UNITS[rem]}`;
  }
  if (value < 200) {
    const rem = value - 100;
    return rem === 0 ? 'seratus' : `seratus ${spellIndonesianInteger(rem)}`;
  }
  if (value < 1000) {
    const hundreds = Math.floor(value / 100);
    const rem = value % 100;
    return rem === 0
      ? `${ID_UNITS[hundreds]} ratus`
      : `${ID_UNITS[hundreds]} ratus ${spellIndonesianInteger(rem)}`;
  }
  if (value < 2000) {
    const rem = value - 1000;
    return rem === 0 ? 'seribu' : `seribu ${spellIndonesianInteger(rem)}`;
  }
  if (value < 1_000_000) {
    const thousands = Math.floor(value / 1000);
    const rem = value % 1000;
    return rem === 0
      ? `${spellIndonesianInteger(thousands)} ribu`
      : `${spellIndonesianInteger(thousands)} ribu ${spellIndonesianInteger(rem)}`;
  }
  if (value < 1_000_000_000) {
    const millions = Math.floor(value / 1_000_000);
    const rem = value % 1_000_000;
    return rem === 0
      ? `${spellIndonesianInteger(millions)} juta`
      : `${spellIndonesianInteger(millions)} juta ${spellIndonesianInteger(rem)}`;
  }
  if (value < 1_000_000_000_000) {
    const billions = Math.floor(value / 1_000_000_000);
    const rem = value % 1_000_000_000;
    return rem === 0
      ? `${spellIndonesianInteger(billions)} miliar`
      : `${spellIndonesianInteger(billions)} miliar ${spellIndonesianInteger(rem)}`;
  }
  if (value < 1_000_000_000_000_000) {
    const trillions = Math.floor(value / 1_000_000_000_000);
    const rem = value % 1_000_000_000_000;
    return rem === 0
      ? `${spellIndonesianInteger(trillions)} triliun`
      : `${spellIndonesianInteger(trillions)} triliun ${spellIndonesianInteger(rem)}`;
  }
  return String(value);
}

function spellFractionDigits(digits: string): string {
  // Read short 2-digit fractions cleanly ("25" -> "dua puluh lima" if no leading zero; "05" -> "nol lima")
  if (digits.length === 1) {
    return ID_UNITS[Number(digits)] ?? digits;
  }
  if (digits.length === 2 && !digits.startsWith('0')) {
    return spellIndonesianInteger(Number(digits));
  }
  return digits
    .split('')
    .map((d) => ID_UNITS[Number(d)] ?? d)
    .join(' ');
}

export function spellIndonesianDecimal(
  intPart: string,
  fracPart: string
): string {
  const cleanInt = intPart.replace(/\./g, '');
  const intWords = spellIndonesianInteger(Number(cleanInt));
  const trimmedFrac = fracPart.replace(/0+$/, '');
  if (!trimmedFrac) return intWords;
  return `${intWords} koma ${spellFractionDigits(fracPart)}`;
}

// ---------- Indonesian Time, Date, Currency & Abbreviation Normalization ----------

const ID_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const ID_TIMEZONES: Record<string, string> = {
  WIB: 'waktu Indonesia barat',
  WITA: 'waktu Indonesia tengah',
  WIT: 'waktu Indonesia timur',
};

const ID_UNIT_EXPANSIONS: Record<string, string> = {
  kg: 'kilogram',
  km: 'kilometer',
  cm: 'sentimeter',
  mm: 'milimeter',
  ml: 'mililiter',
  gr: 'gram',
  gb: 'gigabyte',
  mb: 'megabyte',
};

function formatIndonesianTimeSpoken(
  hourStr: string,
  minStr: string,
  tz?: string
): string {
  const hh = Number(hourStr);
  const mm = Number(minStr);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) {
    return tz ? `${hourStr}.${minStr} ${tz}` : `${hourStr}.${minStr}`;
  }

  const hourWord = spellIndonesianInteger(hh);
  let timeSpoken: string;
  if (mm === 0) {
    timeSpoken = `${hourWord} tepat`;
  } else if (mm < 10) {
    timeSpoken = `${hourWord} lewat ${spellIndonesianInteger(mm)}`;
  } else {
    timeSpoken = `${hourWord} ${spellIndonesianInteger(mm)}`;
  }

  if (tz) {
    const tzFull = ID_TIMEZONES[tz.toUpperCase()] ?? tz;
    return `${timeSpoken} ${tzFull}`;
  }
  return timeSpoken;
}

export interface IndonesianNormalizationResult {
  normalizedText: string;
  changed: boolean;
  appliedRules: string[];
}

/**
 * Deterministic, context-aware Indonesian text normalization for TTS.
 * Preserves paragraph breaks, inline expression tags, URLs, emails, software
 * versions, phone numbers, and alphanumeric product codes.
 */
export function normalizeIndonesianForTts(
  rawText: string
): IndonesianNormalizationResult {
  const applied = new Set<string>();
  const normalizedInput = rawText.replace(/\r\n?/g, '\n');

  // Protect untouchable tokens so rules never corrupt codes, versions, phones, URLs, or expression tags
  const protectedTokens: string[] = [];
  const stash = (match: string) => {
    const idx = protectedTokens.length;
    protectedTokens.push(match);
    return `ZZPROT${idx}ZZ`;
  };

  let text = normalizedInput;

  // 1. Protect inline expression tags (<laugh>, <breath>, <sigh>)
  text = text.replace(/<(?:laugh|breath|sigh|chuckle|gasp|cough|yawn|clear\s+throat)>/gi, stash);
  // 2. Protect URLs & emails
  text = text.replace(/\b(?:https?:\/\/|www\.)\S+/gi, stash);
  text = text.replace(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/gi, stash);
  // 3. Protect software versions (v1.5.4, v2.0-beta, Node 20.11.0)
  text = text.replace(/\bv\d+(?:\.\d+)+(?:-[a-z0-9.]+)?\b/gi, stash);
  text = text.replace(/\b\d+\.\d+\.\d+(?:-[a-z0-9.]+)?\b/gi, stash);
  // 4. Protect Indonesian phone numbers (+62..., 08xx-xxxx-xxxx, (021) 1234-5678)
  text = text.replace(/(?:\+62|08)\d{1,3}[\s-]?\d{3,4}[\s-]?\d{3,5}\b/g, stash);
  text = text.replace(/\(\d{2,4}\)\s*\d{3,4}[\s-]?\d{3,5}\b/g, stash);
  // 5. Protect alphanumeric product/model/SKU codes (SKU-4029, RTX-4090, 4K, 1080p, 3D, H2O, F1, M1)
  text = text.replace(/\b[A-Za-z]{1,6}-\d+[A-Za-z0-9-]*\b/g, stash);
  text = text.replace(/\b\d+(?:K|p|D|fps|Hz|kHz|ms|px)\b/g, stash);

  // 6. Nominal Rupiah with scale words (e.g. Rp2,5 juta, Rp 10 ribu, Rp3 miliar)
  text = text.replace(
    /\bRp\.?\s*(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d+))?\s*(ribu|juta|miliar|milyar|triliun)\b/gi,
    (_m, intPart: string, fracPart: string | undefined, scale: string) => {
      applied.add('rupiah');
      const spokenNum = fracPart
        ? spellIndonesianDecimal(intPart, fracPart)
        : spellIndonesianInteger(Number(intPart.replace(/\./g, '')));
      const cleanScale =
        scale.toLowerCase() === 'milyar' ? 'miliar' : scale.toLowerCase();
      return `${spokenNum} ${cleanScale} rupiah`;
    }
  );

  // 7. Nominal Rupiah formatted or plain (e.g. Rp25.000, Rp 1.500.000, Rp25.000,-, Rp25.000,50)
  text = text.replace(
    /\bRp\.?\s*(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?(?:,-)?(?=\s|$|[.,!?;:)\]])/gi,
    (_m, intPart: string, cents: string | undefined) => {
      applied.add('rupiah');
      const amount = Number(intPart.replace(/\./g, ''));
      const base = spellIndonesianInteger(amount);
      if (cents && Number(cents) > 0) {
        return `${base} koma ${spellFractionDigits(cents)} rupiah`;
      }
      return `${base} rupiah`;
    }
  );

  // 8. Time with explicit Indonesian timezone (e.g. 08.30 WIB, 14:00 WITA, 09.05 WIT)
  text = text.replace(
    /\b([01]?\d|2[0-3])[.:]([0-5]\d)\s*(WIB|WITA|WIT)\b/gi,
    (_m, hh: string, mm: string, tz: string) => {
      applied.add('jam');
      return formatIndonesianTimeSpoken(hh, mm, tz);
    }
  );

  // 9. Time anchored by "pukul" or "jam" without timezone (e.g. pukul 08.30, jam 14:00)
  text = text.replace(
    /\b(pukul|jam)\s+([01]?\d|2[0-3])[.:]([0-5]\d)\b/gi,
    (_m, prefix: string, hh: string, mm: string) => {
      applied.add('jam');
      return `${prefix} ${formatIndonesianTimeSpoken(hh, mm)}`;
    }
  );

  // 10. Numeric dates DD/MM/YYYY or DD-MM-YYYY (valid day/month/year ranges only)
  text = text.replace(
    /\b(0?[1-9]|[12]\d|3[01])[/-](0?[1-9]|1[0-2])[/-]((?:19|20)\d{2})\b/g,
    (_m, dd: string, mm: string, yyyy: string) => {
      applied.add('tanggal');
      const monthName = ID_MONTHS[Number(mm) - 1];
      return `${spellIndonesianInteger(Number(dd))} ${monthName} ${spellIndonesianInteger(Number(yyyy))}`;
    }
  );

  // 11. Named Indonesian month dates (e.g. 17 Agustus 1945, 5 Mei 2026)
  const monthPattern = ID_MONTHS.join('|');
  text = text.replace(
    new RegExp(
      `\\b(0?[1-9]|[12]\\d|3[01])\\s+(${monthPattern})(?:\\s+((?:19|20)\\d{2}))?\\b`,
      'gi'
    ),
    (_m, dd: string, month: string, yyyy: string | undefined) => {
      applied.add('tanggal');
      const dayWord = spellIndonesianInteger(Number(dd));
      if (yyyy) {
        return `${dayWord} ${month} ${spellIndonesianInteger(Number(yyyy))}`;
      }
      return `${dayWord} ${month}`;
    }
  );

  // 12. Percentages (e.g. 25%, 12,5%, 3.5%)
  text = text.replace(
    /\b(\d{1,3})(?:[,.](\d{1,2}))?\s*%/g,
    (_m, intPart: string, fracPart: string | undefined) => {
      applied.add('persen');
      if (fracPart) {
        return `${spellIndonesianDecimal(intPart, fracPart)} persen`;
      }
      return `${spellIndonesianInteger(Number(intPart))} persen`;
    }
  );

  // 13. Common unambiguous Indonesian abbreviations
  const abbrevRules: [RegExp, string][] = [
    [/\bdll\./gi, 'dan lain-lain'],
    [/\bdsb\./gi, 'dan sebagainya'],
    [/\bdst\./gi, 'dan seterusnya'],
    [/\bdkk\./gi, 'dan kawan-kawan'],
    [/\bs\.d\./gi, 'sampai dengan'],
    [/\bs\/d\b/gi, 'sampai dengan'],
    [/\ba\.n\./gi, 'atas nama'],
    [/\bu\.p\./gi, 'untuk perhatian'],
    [/\bYth\./g, 'Yang terhormat'],
    [/\bBpk\./g, 'Bapak'],
    [/\bSdr\./g, 'Saudara'],
    [/\bTgl\.\s*/gi, 'tanggal '],
    [/\bNo\.\s*(?=\d)/gi, 'nomor '],
    [/\b(?:Hal|Hlm)\.\s*(?=\d)/gi, 'halaman '],
  ];
  for (const [pattern, replacement] of abbrevRules) {
    if (pattern.test(text)) {
      applied.add('singkatan');
      text = text.replace(pattern, replacement);
    }
  }

  // 14. Measurement units with explicit numbers (e.g. 5 kg, 2,5 km, 250 ml)
  text = text.replace(
    /\b(\d{1,4})(?:,(\d{1,2}))?\s*(kg|km|cm|mm|ml|gr|GB|MB)\b/gi,
    (_m, intPart: string, fracPart: string | undefined, unit: string) => {
      applied.add('satuan');
      const spoken = fracPart
        ? spellIndonesianDecimal(intPart, fracPart)
        : spellIndonesianInteger(Number(intPart));
      const fullUnit = ID_UNIT_EXPANSIONS[unit.toLowerCase()] ?? unit;
      return `${spoken} ${fullUnit}`;
    }
  );

  // 15. Indonesian thousands-grouped standalone numbers (e.g. 10.000, 1.250.000)
  text = text.replace(
    /(?<![A-Za-z0-9./-])(\d{1,3}(?:\.\d{3})+)(?![A-Za-z0-9./-])/g,
    (_m, numStr: string) => {
      const value = Number(numStr.replace(/\./g, ''));
      if (value > 999_999_999_999) return numStr;
      applied.add('angka');
      return spellIndonesianInteger(value);
    }
  );

  // 16. Standalone Indonesian decimals (e.g. 3,5)
  text = text.replace(
    /(?<![A-Za-z0-9,./-])(\d{1,4}),(\d{1,2})(?![A-Za-z0-9,./-])/g,
    (_m, intPart: string, fracPart: string) => {
      applied.add('angka');
      return spellIndonesianDecimal(intPart, fracPart);
    }
  );

  // 17. Small-to-medium standalone integers in prose (0..999999); leave long IDs/account numbers (7+ digits) untouched
  text = text.replace(
    /(?<![A-Za-z0-9,./-])(\d{1,6})(?![A-Za-z0-9,./-])/g,
    (match, numStr: string) => {
      // Preserve leading-zero numeric codes (e.g. "007", "0123") except single "0"
      if (numStr.length > 1 && numStr.startsWith('0')) return match;
      applied.add('angka');
      return spellIndonesianInteger(Number(numStr));
    }
  );

  // 18. Punctuation & breath normalization (preserving paragraph breaks)
  const beforePunct = text;
  text = text
    // Normalize em-dash / en-dash between words into a natural comma pause
    .replace(/\s+[—–]\s+/g, ', ')
    .replace(/[—–]/g, ', ')
    // Normalize semicolon to comma for smoother continuous narration
    .replace(/;\s*/g, ', ')
    // Normalize unicode ellipsis to three dots
    .replace(/…/g, '...')
    // Clean extra spaces around punctuation per line without collapsing paragraph newlines
    .replace(/[ \t]+([,.!?:])/g, '$1')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (text !== beforePunct) {
    applied.add('tanda-baca');
  }

  // Restore protected tokens verbatim
  text = text.replace(/ZZPROT(\d+)ZZ/g, (_m, idxStr: string) => {
    return protectedTokens[Number(idxStr)] ?? '';
  });

  return {
    normalizedText: text,
    changed: text !== rawText.trim(),
    appliedRules: Array.from(applied),
  };
}

// ---------- Intelligent Sentence & Paragraph Segmentation ----------

export type ChunkBreakKind = 'none' | 'clause' | 'sentence' | 'paragraph';

export interface TtsSpeechChunk {
  text: string;
  paragraphIndex: number;
  breakAfter: ChunkBreakKind;
  isDramaticCue?: boolean;
}

const NON_BREAKING_ABBREVS = new Set([
  'dr',
  'prof',
  'ir',
  'h',
  'hj',
  'no',
  'rp',
  'dll',
  'dsb',
  'dst',
  'dkk',
  'yth',
  'bpk',
  'sdr',
  'sdri',
  'tgl',
  'hal',
  'hlm',
  'jl',
  'st',
  'mr',
  'mrs',
  'ms',
  'vs',
  'e.g',
  'i.e',
  's.d',
  'a.n',
  'u.p',
]);

/**
 * Splits a single paragraph into complete sentences without breaking inside
 * decimals, grouped thousands, time strings, versions, or common abbreviations.
 */
export function splitParagraphIntoSentences(paragraph: string): string[] {
  const cleaned = paragraph.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const sentences: string[] = [];
  let start = 0;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch !== '.' && ch !== '!' && ch !== '?') continue;

    // Handle ellipsis ("...") as a single punctuation cluster
    let endIdx = i;
    if (ch === '.') {
      while (endIdx + 1 < cleaned.length && cleaned[endIdx + 1] === '.') {
        endIdx++;
      }
    }

    // Consume closing quotes/parentheses right after terminal punctuation
    let afterPunct = endIdx + 1;
    while (
      afterPunct < cleaned.length &&
      /['")\]”]/.test(cleaned[afterPunct])
    ) {
      afterPunct++;
    }

    const atEnd = afterPunct >= cleaned.length;
    const followedBySpace =
      !atEnd && /\s/.test(cleaned[afterPunct]);

    if (!atEnd && !followedBySpace) {
      // Mid-token dot (e.g. 08.30, Rp25.000, v1.5.4, domain.com) -> never split
      i = endIdx;
      continue;
    }

    if (ch === '.' && endIdx === i) {
      // Check if preceded by a known abbreviation or single initial
      const preceding = cleaned.slice(start, i);
      const tokenMatch = preceding.match(/([A-Za-z.]+)$/);
      const lastToken = tokenMatch?.[1]?.toLowerCase() ?? '';
      if (
        lastToken.length === 1 ||
        NON_BREAKING_ABBREVS.has(lastToken)
      ) {
        continue;
      }
    }

    const slice = cleaned.slice(start, afterPunct).trim();
    if (slice) {
      sentences.push(slice);
    }
    start = afterPunct;
    while (start < cleaned.length && /\s/.test(cleaned[start])) {
      start++;
    }
    i = start - 1;
  }

  const tail = cleaned.slice(start).trim();
  if (tail) {
    sentences.push(tail);
  }

  return sentences;
}

/**
 * Splits an overly long single sentence along natural clause boundaries
 * (commas, colons, or Indonesian conjunctions) without creating tiny fragments.
 */
function splitLongSentenceByClauses(sentence: string, maxChars: number): string[] {
  if (sentence.length <= maxChars) return [sentence];

  const parts: string[] = [];
  let remaining = sentence.trim();

  while (remaining.length > maxChars) {
    const windowStr = remaining.slice(0, maxChars);
    const minSplitPos = Math.floor(maxChars * 0.42);
    let splitAt = -1;

    // 1. Prefer natural punctuation pause (, : ;) near the right half of the window
    for (let i = windowStr.length - 1; i >= minSplitPos; i--) {
      if (
        (windowStr[i] === ',' ||
          windowStr[i] === ':' ||
          windowStr[i] === ';') &&
        (i + 1 >= windowStr.length || windowStr[i + 1] === ' ')
      ) {
        splitAt = i + 1;
        break;
      }
    }

    // 2. Fallback to Indonesian/English conjunction boundary
    if (splitAt === -1) {
      const conjRegex =
        /\s+(?:tetapi|namun|karena|sehingga|sedangkan|kemudian|lalu|atau|dan|agar|supaya|while|because|however|and|but)\s+/gi;
      let match: RegExpExecArray | null;
      while ((match = conjRegex.exec(windowStr)) !== null) {
        if (match.index >= minSplitPos) {
          splitAt = match.index;
        }
      }
    }

    // 3. Final fallback: last clean word boundary
    if (splitAt === -1) {
      splitAt = windowStr.lastIndexOf(' ');
      if (splitAt < 20) splitAt = maxChars;
    }

    const head = remaining.slice(0, splitAt).trim();
    if (head) parts.push(head);
    remaining = remaining.slice(splitAt).trim();
  }

  if (remaining) parts.push(remaining);
  return parts;
}

/**
 * Segments text into prosody-friendly chunks respecting sentence boundaries,
 * paragraph structure, and narration preset phrasing limits.
 */
export function segmentTextForTts(
  text: string,
  options?: {
    styleId?: NarrationStyleId;
    maxChunkChars?: number;
    packLimitChars?: number;
  }
): TtsSpeechChunk[] {
  const preset = getNarrationStylePreset(options?.styleId ?? 'normal');
  const maxChars = options?.maxChunkChars ?? preset.maxChunkChars;
  const packLimit = Math.min(
    maxChars,
    options?.packLimitChars ?? preset.packLimitChars
  );

  const paragraphs = text
    .replace(/\r\n?/g, '\n')
    .trim()
    .split(/\n\s*\n+/)
    .map((p) => p.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  const allChunks: TtsSpeechChunk[] = [];

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx++) {
    const sentences = splitParagraphIntoSentences(paragraphs[pIdx]);
    const paraChunks: TtsSpeechChunk[] = [];
    let buffer = '';

    const flushBuffer = (breakAfter: ChunkBreakKind) => {
      const trimmed = buffer.trim();
      if (!trimmed) return;
      paraChunks.push({
        text: trimmed,
        paragraphIndex: pIdx,
        breakAfter,
        isDramaticCue: /(?:\.\.\.|[!?])$/.test(trimmed),
      });
      buffer = '';
    };

    for (let sIdx = 0; sIdx < sentences.length; sIdx++) {
      const sentence = sentences[sIdx];

      if (sentence.length > maxChars) {
        // Flush anything currently buffered before splitting this long sentence
        flushBuffer('sentence');
        const clauseParts = splitLongSentenceByClauses(sentence, maxChars);
        for (let cIdx = 0; cIdx < clauseParts.length; cIdx++) {
          const isLastClause = cIdx === clauseParts.length - 1;
          paraChunks.push({
            text: clauseParts[cIdx],
            paragraphIndex: pIdx,
            breakAfter: isLastClause ? 'sentence' : 'clause',
            isDramaticCue:
              isLastClause && /(?:\.\.\.|[!?])$/.test(clauseParts[cIdx]),
          });
        }
        continue;
      }

      if (!buffer) {
        buffer = sentence;
      } else if (
        // Pack sentences cleanly inside packLimit so prosody flows smoothly;
        // also always merge tiny fragments (< 28 chars) if they fit in maxChars
        (buffer.length + 1 + sentence.length <= packLimit) ||
        (sentence.length < 28 && buffer.length + 1 + sentence.length <= maxChars)
      ) {
        buffer = `${buffer} ${sentence}`;
      } else {
        flushBuffer('sentence');
        buffer = sentence;
      }
    }

    flushBuffer('sentence');

    if (paraChunks.length > 0) {
      paraChunks[paraChunks.length - 1].breakAfter =
        pIdx < paragraphs.length - 1 ? 'paragraph' : 'none';
      allChunks.push(...paraChunks);
    }
  }

  return allChunks;
}

/**
 * Prepares the full spoken text preview & chunk plan without ever modifying
 * the user's original script.
 */
export function buildSpokenScriptPreview(params: {
  originalText: string;
  language: StudioTextLanguage;
  styleId: NarrationStyleId;
  manualOverride?: string | null;
}): {
  spokenText: string;
  autoNormalizedText: string;
  chunks: TtsSpeechChunk[];
  appliedRules: string[];
  isManualOverride: boolean;
} {
  const autoResult =
    params.language === 'id'
      ? normalizeIndonesianForTts(params.originalText)
      : {
          normalizedText: params.originalText.replace(/\r\n?/g, '\n').trim(),
          changed: false,
          appliedRules: [] as string[],
        };

  const hasOverride =
    typeof params.manualOverride === 'string' &&
    params.manualOverride.trim().length > 0;
  const spokenText = hasOverride
    ? params.manualOverride!.trim()
    : autoResult.normalizedText;

  const chunks = segmentTextForTts(spokenText, { styleId: params.styleId });

  return {
    spokenText,
    autoNormalizedText: autoResult.normalizedText,
    chunks,
    appliedRules: autoResult.appliedRules,
    isManualOverride: hasOverride,
  };
}

// ---------- Adaptive Natural Pause & Click-Free PCM Concatenation ----------

export interface PcmChunkSegment {
  pcm: Float32Array;
  breakAfter: ChunkBreakKind;
  isDramaticCue?: boolean;
}

/**
 * Measures leading and trailing near-silent durations conservatively (RMS < 0.004)
 * so soft consonants are never clipped while preventing excessive double pauses.
 */
function measureEdgeSilenceSamples(
  pcm: Float32Array,
  sampleRate: number,
  thresholdRms = 0.004
): { leadingSamples: number; trailingSamples: number } {
  const win = Math.max(1, Math.round(sampleRate * 0.01)); // 10ms window
  if (pcm.length <= win * 2) {
    return { leadingSamples: 0, trailingSamples: 0 };
  }

  const frameRms = (start: number, end: number) => {
    let sumSq = 0;
    const count = Math.max(1, end - start);
    for (let i = start; i < end; i++) {
      const v = pcm[i];
      sumSq += v * v;
    }
    return Math.sqrt(sumSq / count);
  };

  let leading = 0;
  for (let pos = 0; pos + win <= pcm.length; pos += win) {
    if (frameRms(pos, pos + win) >= thresholdRms) break;
    leading = pos + win;
  }

  let trailing = 0;
  for (let pos = pcm.length; pos - win >= 0; pos -= win) {
    if (frameRms(pos - win, pos) >= thresholdRms) break;
    trailing = pcm.length - (pos - win);
  }

  // Never classify the entire clip as silence
  if (leading + trailing >= pcm.length) {
    return { leadingSamples: 0, trailingSamples: 0 };
  }

  return { leadingSamples: leading, trailingSamples: trailing };
}

/**
 * Applies a short raised-cosine micro-fade (6 ms) at the start and end of a PCM
 * buffer to guarantee click-free splicing across chunk boundaries.
 */
function applyBoundaryMicroFade(
  pcm: Float32Array,
  sampleRate: number,
  fadeMs = 6
): Float32Array {
  const out = new Float32Array(pcm);
  const fadeSamples = Math.min(
    Math.floor(out.length / 4),
    Math.max(1, Math.round((sampleRate * fadeMs) / 1000))
  );
  if (fadeSamples <= 1) return out;

  for (let i = 0; i < fadeSamples; i++) {
    const gain = 0.5 * (1 - Math.cos((Math.PI * i) / fadeSamples));
    out[i] *= gain;
    out[out.length - 1 - i] *= gain;
  }
  return out;
}

/**
 * Concatenates synthesized PCM segments with structure-aware natural pauses,
 * anti-double-pause compensation, gentle silence capping, and click-free fades.
 */
export function concatenatePcmWithPauses(
  segments: PcmChunkSegment[],
  sampleRate: number,
  styleId: NarrationStyleId = 'normal'
): Float32Array {
  if (segments.length === 0) return new Float32Array(0);
  const preset = getNarrationStylePreset(styleId);

  // Preserve up to 55ms of natural room tail/lead — never clip speech!
  const maxKeptEdgeSamples = Math.round(sampleRate * 0.055);
  const prepared = segments.map((seg) => {
    const { leadingSamples, trailingSamples } = measureEdgeSilenceSamples(
      seg.pcm,
      sampleRate
    );
    const trimStart = Math.max(0, leadingSamples - maxKeptEdgeSamples);
    const trimEnd = Math.max(
      trimStart + 1,
      seg.pcm.length - Math.max(0, trailingSamples - maxKeptEdgeSamples)
    );
    const trimmed = seg.pcm.subarray(trimStart, trimEnd);
    const faded = applyBoundaryMicroFade(trimmed, sampleRate, 6);
    const keptLeadingMs =
      (Math.min(leadingSamples, maxKeptEdgeSamples) / sampleRate) * 1000;
    const keptTrailingMs =
      (Math.min(trailingSamples, maxKeptEdgeSamples) / sampleRate) * 1000;
    return {
      pcm: faded,
      breakAfter: seg.breakAfter,
      isDramaticCue: seg.isDramaticCue,
      keptLeadingMs,
      keptTrailingMs,
    };
  });

  const parts: Float32Array[] = [];
  for (let i = 0; i < prepared.length; i++) {
    const cur = prepared[i];
    parts.push(cur.pcm);

    if (i < prepared.length - 1) {
      const next = prepared[i + 1];
      let targetMs = preset.sentencePauseMs;
      if (cur.breakAfter === 'clause') {
        targetMs = preset.clausePauseMs;
      } else if (cur.breakAfter === 'paragraph') {
        targetMs = preset.paragraphPauseMs;
      }
      if (cur.isDramaticCue && cur.breakAfter !== 'clause') {
        targetMs += preset.dramaticExtraMs;
      }

      // Subtract existing model-generated edge silence so pauses NEVER double up
      const existingSilenceMs = cur.keptTrailingMs + next.keptLeadingMs;
      const neededPauseMs = Math.max(25, targetMs - existingSilenceMs);
      const pauseSamples = Math.round((sampleRate * neededPauseMs) / 1000);
      if (pauseSamples > 0) {
        parts.push(new Float32Array(pauseSamples));
      }
    }
  }

  const totalLen = parts.reduce((sum, p) => sum + p.length, 0);
  const merged = new Float32Array(totalLen);
  let offset = 0;
  for (const part of parts) {
    merged.set(part, offset);
    offset += part.length;
  }
  return merged;
}
