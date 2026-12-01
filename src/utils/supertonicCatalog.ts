import type { AppLanguage } from '../types/playbook';
import type { StudioTextLanguage } from './ttsStudioEngine';

/**
 * Lightweight metadata and pure text-preprocessing helpers for Supertonic 3
 * (`Supertone/supertonic-3`, Open RAIL-M license).
 *
 * Kept strictly free of ONNX Runtime or heavy browser runtime imports so UI
 * components can display the voice catalog & model sizes without inflating
 * PolaAI's initial bundle.
 */

export const SUPERTONIC_REPO_ID = 'Supertone/supertonic-3';
export const SUPERTONIC_LICENSE = 'Open RAIL-M';
export const SUPERTONIC_SAMPLE_RATE = 44100;
export const SUPERTONIC_BASE_SIZE_MB = 380;
export const SUPERTONIC_STYLE_SIZE_MB = 0.28;
export const SUPERTONIC_MAX_CHARS = 1200;

export type SupertonicVoiceId =
  | 'F1'
  | 'F2'
  | 'F3'
  | 'F4'
  | 'F5'
  | 'M1'
  | 'M2'
  | 'M3'
  | 'M4'
  | 'M5';

export interface SupertonicVoiceMetadata {
  id: SupertonicVoiceId;
  verifiedGender: 'female' | 'male';
  displayName: Record<AppLanguage, string>;
  character: Record<AppLanguage, string>;
  license: string;
}

export interface SupertonicStepOption {
  steps: number;
  label: Record<AppLanguage, string>;
}

export const SUPERTONIC_STEP_OPTIONS: SupertonicStepOption[] = [
  {
    steps: 4,
    label: { id: '4 Langkah (Cepat)', en: '4 Steps (Fast)' },
  },
  {
    steps: 6,
    label: { id: '6 Langkah (Seimbang · Default)', en: '6 Steps (Balanced · Default)' },
  },
  {
    steps: 8,
    label: { id: '8 Langkah (Detail)', en: '8 Steps (Detailed)' },
  },
  {
    steps: 10,
    label: { id: '10 Langkah (Maksimal)', en: '10 Steps (Maximum)' },
  },
];

export interface SupertonicExpressionTag {
  tag: string;
  label: Record<AppLanguage, string>;
}

export const SUPERTONIC_EXPRESSION_TAGS: SupertonicExpressionTag[] = [
  { tag: '<laugh>', label: { id: 'Tawa (<laugh>)', en: 'Laugh (<laugh>)' } },
  { tag: '<breath>', label: { id: 'Napas (<breath>)', en: 'Breath (<breath>)' } },
  { tag: '<sigh>', label: { id: 'Helaan (<sigh>)', en: 'Sigh (<sigh>)' } },
];

/**
 * 10 verified preset speaker embeddings shipped officially in `Supertone/supertonic-3`:
 * 5 Female (`F1`–`F5`) and 5 Male (`M1`–`M5`), each supporting both Bahasa Indonesia (`<id>`)
 * and English (`<en>`) at 44.1 kHz.
 */
export const SUPERTONIC_VOICES: SupertonicVoiceMetadata[] = [
  {
    id: 'F1',
    verifiedGender: 'female',
    displayName: {
      id: 'F1 — Suara Wanita 1 (Jernih · Seimbang)',
      en: 'F1 — Female 1 (Clear · Balanced)',
    },
    character: {
      id: 'Karakter wanita netral dan artikulasi jernih; serbaguna untuk iklan, explainer, dan tutorial.',
      en: 'Clear, balanced female speaker well-suited for ads, explainers, and tutorials.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'F2',
    verifiedGender: 'female',
    displayName: {
      id: 'F2 — Suara Wanita 2 (Cerah · Ringan)',
      en: 'F2 — Female 2 (Bright · Lively)',
    },
    character: {
      id: 'Karakter wanita bertempo lincah dan ringan, cocok untuk konten media sosial dan promo singkat.',
      en: 'Lighter, brisker female voice suited for social reels and short promos.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'F3',
    verifiedGender: 'female',
    displayName: {
      id: 'F3 — Suara Wanita 3 (Hangat · Tenang)',
      en: 'F3 — Female 3 (Warm · Calm)',
    },
    character: {
      id: 'Karakter wanita bernada sedikit lebih rendah dan tenang untuk storytelling serta edukasi.',
      en: 'Slightly warmer, steadier female voice suitable for storytelling and lessons.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'F4',
    verifiedGender: 'female',
    displayName: {
      id: 'F4 — Suara Wanita 4 (Tegas · Ringkas)',
      en: 'F4 — Female 4 (Crisp · Direct)',
    },
    character: {
      id: 'Karakter wanita dengan nada lebih terang dan tempo ringkas untuk presentasi produk.',
      en: 'Brighter timbre with crisp pacing for product announcements and slides.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'F5',
    verifiedGender: 'female',
    displayName: {
      id: 'F5 — Suara Wanita 5 (Lembut · Narator)',
      en: 'F5 — Female 5 (Soft · Narrator)',
    },
    character: {
      id: 'Karakter wanita berintonasi lembut dan dalam untuk narasi panjang maupun ulasan.',
      en: 'Soft, lower-pitched female voice suited for calm long-form narration.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'M1',
    verifiedGender: 'male',
    displayName: {
      id: 'M1 — Suara Pria 1 (Jelas · Profesional)',
      en: 'M1 — Male 1 (Clear · Professional)',
    },
    character: {
      id: 'Karakter pria bernada menengah yang stabil dan profesional untuk narasi formal & bisnis.',
      en: 'Steady mid-register male voice suited for corporate narration and explainers.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'M2',
    verifiedGender: 'male',
    displayName: {
      id: 'M2 — Suara Pria 2 (Dalam · Berwibawa)',
      en: 'M2 — Male 2 (Deep · Grounded)',
    },
    character: {
      id: 'Karakter pria bertimbre dalam (bariton) yang tenang untuk dokumenter dan brand story.',
      en: 'Deep baritone male voice suited for documentaries and brand storytelling.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'M3',
    verifiedGender: 'male',
    displayName: {
      id: 'M3 — Suara Pria 3 (Tegas · Ringkas)',
      en: 'M3 — Male 3 (Crisp · Energetic)',
    },
    character: {
      id: 'Karakter pria bertempo ringkas dan tegas untuk video pendek, hook, dan pengumuman.',
      en: 'Direct, tighter-paced male voice suited for hooks and short-form scripts.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'M4',
    verifiedGender: 'male',
    displayName: {
      id: 'M4 — Suara Pria 4 (Hangat · Tutorial)',
      en: 'M4 — Male 4 (Warm · Conversational)',
    },
    character: {
      id: 'Karakter pria yang hangat dan santai, nyaman untuk panduan langkah demi langkah.',
      en: 'Warm, approachable male voice comfortable for step-by-step walkthroughs.',
    },
    license: SUPERTONIC_LICENSE,
  },
  {
    id: 'M5',
    verifiedGender: 'male',
    displayName: {
      id: 'M5 — Suara Pria 5 (Berat · Sinematik)',
      en: 'M5 — Male 5 (Low · Cinematic)',
    },
    character: {
      id: 'Karakter pria bernada rendah dan mantap untuk narasi dramatis atau trailer pendek.',
      en: 'Low, resonant male voice suited for dramatic narration and short trailers.',
    },
    license: SUPERTONIC_LICENSE,
  },
];

export function getSupertonicVoiceMetadata(
  voiceId: string
): SupertonicVoiceMetadata | undefined {
  return SUPERTONIC_VOICES.find((v) => v.id === voiceId);
}

/**
 * Normalizes script text and wraps it in Supertonic 3's required `<id>...</id>` or `<en>...</en>`
 * language tag while preserving supported inline expression tags (e.g. `<laugh>`, `<breath>`).
 */
export function preprocessSupertonicText(
  rawText: string,
  lang: StudioTextLanguage
): string {
  let text = rawText.normalize('NFKD');

  // Remove emoji & pictographs that are unmapped in unicode_indexer
  text = text.replace(
    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]+/gu,
    ''
  );

  // Normalize smart dashes, quotes, and special punctuation
  const replacements: Record<string, string> = {
    '–': '-',
    '‑': '-',
    '—': '-',
    '_': ' ',
    '\u201C': '"',
    '\u201D': '"',
    '\u2018': "'",
    '\u2019': "'",
    '´': "'",
    '`': "'",
    '[': ' ',
    ']': ' ',
    '|': ' ',
    '/': ' ',
    '#': ' ',
    '→': ' ',
    '←': ' ',
    '…': '...',
  };
  for (const [k, v] of Object.entries(replacements)) {
    text = text.replaceAll(k, v);
  }

  // Strip stray ornamental symbols
  text = text.replace(/[♥☆♡©\\]/g, '');

  // Normalize common expressions
  text = text.replaceAll('@', ' at ');
  text = text.replaceAll('e.g.,', 'for example, ');
  text = text.replaceAll('i.e.,', 'that is, ');

  // Clean spacing around punctuation and collapse whitespace
  text = text
    .replace(/ ,/g, ',')
    .replace(/ \./g, '.')
    .replace(/ !/g, '!')
    .replace(/ \?/g, '?')
    .replace(/ ;/g, ';')
    .replace(/ :/g, ':')
    .replace(/ '/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return '';

  // Ensure terminal punctuation so the duration predictor closes phrases cleanly
  if (!/[.!?;:,'")\]}>]$/.test(text)) {
    text += '.';
  }

  return `<${lang}>${text}</${lang}>`;
}

/**
 * Splits long scripts into sentence-bounded chunks suitable for Supertonic 3 flow-matching.
 */
export function chunkSupertonicText(text: string, maxLen = 280): string[] {
  const paragraphs = text
    .trim()
    .split(/\n\s*\n+/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  const chunks: string[] = [];

  for (const para of paragraphs) {
    if (para.length <= maxLen) {
      chunks.push(para);
      continue;
    }

    const sentences = para.match(/[^.!?…]+[.!?…]*\s*/g) ?? [para];
    let current = '';

    const flush = () => {
      const trimmed = current.trim();
      if (trimmed) chunks.push(trimmed);
      current = '';
    };

    for (const sentence of sentences) {
      const cleanSentence = sentence.trim();
      if (!cleanSentence) continue;

      if ((current + ' ' + cleanSentence).trim().length <= maxLen) {
        current = current ? `${current} ${cleanSentence}` : cleanSentence;
      } else {
        flush();
        if (cleanSentence.length <= maxLen) {
          current = cleanSentence;
        } else {
          // Word-level fallback for very long clauses
          let piece = '';
          for (const word of cleanSentence.split(/\s+/)) {
            if ((piece + ' ' + word).trim().length > maxLen) {
              if (piece.trim()) chunks.push(piece.trim());
              piece = word;
            } else {
              piece = piece ? `${piece} ${word}` : word;
            }
          }
          current = piece;
        }
      }
    }
    flush();
  }

  return chunks;
}
