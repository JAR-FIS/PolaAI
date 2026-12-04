import type {
  AppLanguage,
  CheatShortcutDefinition,
  GuideSample,
  PlaybookGuide,
  PromptDefinition,
} from '../types/playbook';

export interface VerifiedVisualShortcutSampleEntry {
  code: string;
  /**
   * Sample ID ONLY when strictly verified to demonstrate this exact shortcut's visual effect.
   * null means NO verified shortcut-specific visual sample exists in the dataset yet.
   */
  verifiedSampleId: string | null;
  auditReasonId: string;
  auditReasonEn: string;
}

/**
 * Phase 6B.1 Semantic Audit Register for all 14 Visual Shortcuts.
 *
 * CRITICAL ACCURACY RULE:
 * Never fall back to `guide.samples.find(s => Boolean(s.beforeAfter))`.
 * All 9 shortcuts linked to `color-grading-potret-editorial` previously inherited
 * unrelated portrait color-grading samples (`grading-potret-founder`), and the other 5
 * link to zero-sample guides (`identitas-visual-dan-ilustrasi`, `foto-produk-dan-komersial`,
 * `restorasi-dan-colorize-foto`).
 *
 * Verified shortcut-specific samples currently in dataset: 0 of 14.
 */
export const VERIFIED_VISUAL_SHORTCUT_SAMPLE_MAP: Record<
  string,
  VerifiedVisualShortcutSampleEntry
> = {
  '/THROUGHOBJECT': {
    code: '/THROUGHOBJECT',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel efek bidikan melewati objek depan.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not a foreground through-object shot.',
  },
  '/WORMSVIEW': {
    code: '/WORMSVIEW',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel sudut kamera rendah ekstrem.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not an extreme low-angle worm’s-eye view.',
  },
  '/FREEZEACTION': {
    code: '/FREEZEACTION',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel efek gerak cepat beku.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not a high-speed freeze-action shot.',
  },
  '/CLONEEFFECT': {
    code: '/CLONEEFFECT',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel efek duplikasi subjek.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not a multi-clone composite.',
  },
  '/GOLDENHOUR': {
    code: '/GOLDENHOUR',
    verifiedSampleId: null,
    auditReasonId:
      'Sampel panduan terkait adalah grading potret editorial kafe/kantor, bukan contoh transformasi cahaya sore golden hour khusus pintasan ini.',
    auditReasonEn:
      'The related guide samples show editorial cafe/office portrait grading, not a dedicated golden-hour transformation.',
  },
  '/SYMMETRICALSHOT': {
    code: '/SYMMETRICALSHOT',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel komposisi simetris presisi.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not a precision symmetrical composition.',
  },
  '/24MMWIDE': {
    code: '/24MMWIDE',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel perspektif lensa lebar 24mm.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not a 24mm wide-angle perspective sample.',
  },
  '/XRAY': {
    code: '/XRAY',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel visual X-Ray artistik.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not an artistic X-Ray visualization.',
  },
  '/HANDWRITER': {
    code: '/HANDWRITER',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan identitas visual terkait belum memiliki sampel gambar khusus gaya tulisan tangan kertas.',
    auditReasonEn:
      'The related visual identity guide does not yet have a dedicated handwritten-paper visual sample.',
  },
  '/BLUEPRINT': {
    code: '/BLUEPRINT',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan terkait hanya memiliki sampel color grading potret editorial, belum memiliki sampel ilustrasi blueprint teknis.',
    auditReasonEn:
      'The related guide only contains portrait color-grading samples, not a technical blueprint illustration.',
  },
  '/360VIEW': {
    code: '/360VIEW',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan foto produk terkait belum memiliki sampel visual lembar multi-sudut 360°.',
    auditReasonEn:
      'The related product photography guide does not yet have a 360° turnaround sheet visual sample.',
  },
  '/UPSCALE': {
    code: '/UPSCALE',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan restorasi foto terkait belum memiliki sampel before-after khusus pintasan /UPSCALE.',
    auditReasonEn:
      'The related photo restoration guide does not yet have a dedicated /UPSCALE before-after sample.',
  },
  '/RESTORE': {
    code: '/RESTORE',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan restorasi foto terkait belum memiliki sampel before-after khusus restorasi foto rusak.',
    auditReasonEn:
      'The related photo restoration guide does not yet have a dedicated photo-damage restoration sample.',
  },
  '/COLORIZE': {
    code: '/COLORIZE',
    verifiedSampleId: null,
    auditReasonId:
      'Panduan restorasi foto terkait belum memiliki sampel before-after khusus pewarnaan foto hitam putih.',
    auditReasonEn:
      'The related photo restoration guide does not yet have a dedicated monochrome colorization sample.',
  },
};

/**
 * Returns a visual sample ONLY when strictly verified for the exact shortcut code.
 * Never returns an unrelated before/after sample from the parent guide.
 */
export function resolveVerifiedVisualShortcutSample(
  item: CheatShortcutDefinition,
  guide: PlaybookGuide | undefined
): {
  sample: GuideSample | null;
  auditEntry: VerifiedVisualShortcutSampleEntry;
} {
  const auditEntry = VERIFIED_VISUAL_SHORTCUT_SAMPLE_MAP[item.code] ?? {
    code: item.code,
    verifiedSampleId: null,
    auditReasonId: 'Belum ada contoh visual terverifikasi khusus untuk pintasan ini.',
    auditReasonEn: 'No verified shortcut-specific visual sample is available yet.',
  };

  if (!guide || !auditEntry.verifiedSampleId) {
    return { sample: null, auditEntry };
  }

  const matched =
    guide.samples.find((s) => s.id === auditEntry.verifiedSampleId) ?? null;
  return { sample: matched, auditEntry };
}

export interface VisualShortcutModeComparison {
  shortPromptMode: {
    label: string;
    purpose: string;
    targetAiApp: string;
    actualOutput: string;
    primaryCtaLabel: string;
  };
  masterPromptMode: {
    label: string;
    purpose: string;
    targetAiApp: string;
    actualOutput: string;
    guideCtaLabel: string;
    copyTemplateCtaLabel: string;
  };
}

/**
 * Phase 6B.1: Honest distinction between Short Prompt vs linked Master Prompt
 * verified across all 14 visual shortcuts (8 mp13-cheat-* and 6 mp12-owner-*).
 *
 * Semantic audit fact:
 * - Every `shortPrompt` directly commands an external AI Photo Editor / Image Generator.
 * - Every linked Master Prompt (`mp13-cheat-*` and `mp12-owner-*`) acts as an AI Planner
 *   instruction that outputs a tailored execution prompt + QA checklist for an AI Image Editor.
 */
export function resolveVisualShortcutModeComparison(
  item: CheatShortcutDefinition,
  linkedPrompt: PromptDefinition | undefined,
  lang: AppLanguage
): VisualShortcutModeComparison {
  const isTextOnlyGenerator = item.code === '/HANDWRITER';
  const masterAsksEnglishExecPrompt = Boolean(
    linkedPrompt &&
      /Bahasa Inggris|AI Photo Editor|AI Image Generator/i.test(
        linkedPrompt.template
      )
  );

  if (lang === 'en') {
    return {
      shortPromptMode: {
        label: 'Short Visual Instruction (Direct to Image AI)',
        purpose: isTextOnlyGenerator
          ? 'Use for quick direct image generation without filling a detailed form.'
          : 'Use for quick direct photo editing right after uploading your original photo.',
        targetAiApp: isTextOnlyGenerator
          ? 'AI Image Generator (ChatGPT Images, Gemini Image, Ideogram, etc.)'
          : 'AI Photo / Image Editor (ChatGPT Images, Gemini Image Edit, etc.) + upload your photo',
        actualOutput: isTextOnlyGenerator
          ? 'Directly asks the image AI to generate the handwritten visual.'
          : 'Directly asks the image AI to apply this visual effect to your uploaded photo.',
        primaryCtaLabel: 'Copy Short Instruction',
      },
      masterPromptMode: {
        label: 'Full Master Prompt (For AI Planner & Detailed Control)',
        purpose:
          'Use when you want structured variables, stricter authenticity guardrails, and a tailored execution prompt before rendering.',
        targetAiApp:
          'AI Planner first (ChatGPT, Gemini, or Claude), then paste its output prompt into your AI Photo / Image Editor.',
        actualOutput: masterAsksEnglishExecPrompt
          ? 'Produces a tailored English execution prompt + quality checklist (text), not the final edited image directly.'
          : 'Produces a detailed edit prompt, control notes, and quality checklist (text) to run in your AI Photo Editor.',
        guideCtaLabel: 'Open Master Prompt in Guide',
        copyTemplateCtaLabel: 'Copy Master Prompt Template',
      },
    };
  }

  return {
    shortPromptMode: {
      label: 'Instruksi Singkat (Langsung ke AI Gambar)',
      purpose: isTextOnlyGenerator
        ? 'Dipakai untuk langsung membuat gambar visual secara cepat tanpa mengisi banyak detail.'
        : 'Dipakai untuk langsung mengedit foto secara cepat setelah mengunggah foto asli.',
      targetAiApp: isTextOnlyGenerator
        ? 'AI Generator Gambar (ChatGPT Images, Gemini Image, Ideogram, dll.)'
        : 'AI Editor Foto / Gambar (ChatGPT Images, Gemini Image Edit, dll.) + unggah foto aslimu',
      actualOutput: isTextOnlyGenerator
        ? 'Langsung meminta AI gambar menghasilkan visual catatan tulisan tangan.'
        : 'Langsung meminta AI gambar menerapkan efek ini ke foto yang kamu unggah.',
      primaryCtaLabel: 'Salin Instruksi Singkat',
    },
    masterPromptMode: {
      label: 'Master Prompt Lengkap (Untuk AI Perencana & Kontrol Detail)',
      purpose:
        'Dipakai saat kamu ingin mengisi detail spesifik, menjaga batasan keaslian, dan menyusun instruksi eksekusi yang lebih terkontrol.',
      targetAiApp:
        'AI Perencana terlebih dahulu (ChatGPT, Gemini, atau Claude), lalu hasil prompt-nya ditempel ke AI Editor Foto / Gambar.',
      actualOutput: masterAsksEnglishExecPrompt
        ? 'Menghasilkan prompt eksekusi Bahasa Inggris siap tempel + checklist pemeriksaan (teks), bukan langsung gambar final.'
        : 'Menghasilkan prompt edit terperinci, catatan kontrol, dan checklist pemeriksaan hasil (teks) untuk dijalankan di AI Editor Foto.',
      guideCtaLabel: 'Buka Master Prompt di Panduan',
      copyTemplateCtaLabel: 'Salin Template Master Prompt',
    },
  };
}
