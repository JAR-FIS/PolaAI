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

interface ShortcutTemplateAuditSpec {
  requiresPhotoUpload: boolean;
  shortActualOutput: { id: string; en: string };
  masterActualOutput: { id: string; en: string };
  masterPurpose: { id: string; en: string };
}

/**
 * CR-11: Per-shortcut template-accurate audit map for all 14 Visual Shortcuts.
 * Distinguishes:
 * - 8 `mp13-cheat-*` Master Prompts (explicitly request English execution prompt + tailored QA check)
 * - 6 `mp12-owner-*` Master Prompts (request tailored edit/visual/restoration/colorization prompt +
 *   specific guardrails WITHOUT claiming English output where the template does not ask for English)
 */
export const VISUAL_SHORTCUT_TEMPLATE_SPECS: Record<
  string,
  ShortcutTemplateAuditSpec
> = {
  '/THROUGHOBJECT': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar mengedit foto unggahan dengan efek memotret menembus objek foreground ber-bokeh.',
      en: 'Directly asks the image AI to edit your uploaded photo with a bokeh foreground through-object framing effect.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin menentukan objek foreground, arah cahaya, batas preservasi wajah, dan rasio sebelum render.',
      en: 'Use when you want to specify the foreground object, lighting direction, facial preservation limits, and aspect ratio before rendering.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap tempel ke AI Photo Editor + checklist pengecekan artefak di tepi wajah/tangan (teks — bukan gambar final).',
      en: 'Produces a ready-to-paste English execution prompt for an AI Photo Editor + face/hand edge-artifact checklist (text — not the final image).',
    },
  },
  '/WORMSVIEW': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar mengubah sudut foto unggahan menjadi sudut sangat rendah dari bawah (worm’s-eye view).',
      en: 'Directly asks the image AI to shift your uploaded photo into an ultra-low worm’s-eye camera perspective.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin mengontrol elemen vertikal latar, langit, batas preservasi subjek, dan proporsi optik 20–24mm.',
      en: 'Use when you want to control vertical background elements, sky lighting, subject preservation, and 20–24mm optical proportions.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap pakai untuk AI Photo Editor + poin cek proporsi anatomi (teks — bukan gambar final).',
      en: 'Produces a ready-to-use English execution prompt for an AI Photo Editor + anatomical proportion checks (text — not the final image).',
    },
  },
  '/FREEZEACTION': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar membekukan gerakan cepat/percikan pada foto unggahan bergaya high-speed shutter 1/4000s.',
      en: 'Directly asks the image AI to freeze fast motion or splashes in your uploaded photo at 1/4000s high-speed shutter clarity.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin mengatur elemen gerak spesifik, pencahayaan, dan penjagaan bentuk/label produk secara detail.',
      en: 'Use when you want granular control over frozen motion elements, lighting, and strict subject/product label preservation.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap tempel + daftar pemeriksaan kualitas pasca-render (teks — bukan gambar final).',
      en: 'Produces a ready-to-paste English execution prompt + post-render QA checklist (text — not the final image).',
    },
  },
  '/CLONEEFFECT': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar membuat efek multi-klon subjek dari foto unggahan dalam 3 pose di satu ruangan.',
      en: 'Directly asks the image AI to composite multiple clones of your uploaded subject in 3 poses within one room.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin menentukan jumlah klon, variasi pose tiap klon, lokasi konsisten, dan penjagaan identitas wajah.',
      en: 'Use when you want to specify clone count, individual poses, consistent room setting, and strict facial identity lock.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris untuk AI Photo Editor + checklist QA konsistensi wajah dan bayangan (teks — bukan gambar final).',
      en: 'Produces an English execution prompt for an AI Photo Editor + facial & shadow consistency QA checklist (text — not the final image).',
    },
  },
  '/GOLDENHOUR': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar mengubah pencahayaan foto unggahan ke cahaya sore golden hour dengan rim light hangat.',
      en: 'Directly asks the image AI to relight your uploaded photo with warm golden-hour sunlight and soft rim light.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin mengatur lokasi, arah cahaya, rasio, serta kontrol colour grade agar warna kulit tidak terlalu oranye.',
      en: 'Use when you want explicit control over location, light direction, aspect ratio, and color-grade limits so skin tones stay natural.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt edit, panduan kontrol colour grade, dan checklist pemeriksaan hasil (teks — bukan gambar final).',
      en: 'Produces an edit prompt, color-grade controls, and a result QA checklist (text — not the final image).',
    },
  },
  '/SYMMETRICALSHOT': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar menata ulang framing foto unggahan menjadi komposisi simetris tepat di sumbu tengah.',
      en: 'Directly asks the image AI to reframe your uploaded photo into a dead-center symmetrical composition.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin menentukan latar arsitektur simetris, palet warna terkendali, dan batas preservasi subjek.',
      en: 'Use when you want to define symmetrical architectural surroundings, controlled color palette, and subject preservation limits.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap tempel ke AI Photo Editor + panduan cek keseimbangan garis vertikal/horizontal (teks — bukan gambar final).',
      en: 'Produces a ready-to-paste English execution prompt for an AI Photo Editor + vertical/horizontal alignment check guide (text — not the final image).',
    },
  },
  '/24MMWIDE': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar memperluas bidang pandang foto unggahan bergaya lensa wide 24mm dokumenter.',
      en: 'Directly asks the image AI to expand your uploaded photo’s field of view like a documentary 24mm wide-angle lens.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin menentukan lingkungan sekitar yang diperluas, suasana cahaya, dan zona aman wajah dari distorsi tepi.',
      en: 'Use when you want to define the expanded surroundings, lighting mood, and face safe-zone against wide-angle edge distortion.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap salin + checklist pemeriksaan distorsi tepi (teks — bukan gambar final).',
      en: 'Produces a ready-to-copy English execution prompt + edge-distortion inspection checklist (text — not the final image).',
    },
  },
  '/XRAY': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar mengubah foto objek unggahan menjadi seni visual X-Ray cyan-biru bergaya futuristis (non-medis).',
      en: 'Directly asks the image AI to turn your uploaded object photo into futuristic cyan-blue X-Ray conceptual art (non-medical).',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin merinci gaya X-Ray artistik, objek referensi, rasio, dan batas kejujuran non-medis sebelum render.',
      en: 'Use when you want to specify artistic X-Ray styling, reference object, aspect ratio, and non-medical artistic disclaimers before rendering.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt efek visual X-Ray artistik + penjelasan fiksi/non-medis (teks — bukan citra medis dan bukan gambar final).',
      en: 'Produces an artistic X-Ray visual effect prompt + fictional/non-medical clarification (text — not medical imaging and not the final image).',
    },
  },
  '/HANDWRITER': {
    requiresPhotoUpload: false,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar membuat visual catatan tulisan tangan tinta pulpen di atas kertas untuk teks singkatmu (tanpa unggah foto).',
      en: 'Directly asks the image AI to generate a handwritten pen-on-paper visual for your short text (no photo upload needed).',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin menentukan teks persis, gaya tulisan/tinta, tekstur kertas, pencahayaan meja, dan rasio gambar.',
      en: 'Use when you want to control exact wording, handwriting/ink style, paper texture, desk lighting, and aspect ratio.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap tempel ke AI Image Generator + pengingat cek ejaan teks (teks — bukan gambar final).',
      en: 'Produces a ready-to-paste English execution prompt for an AI Image Generator + spelling verification reminder (text — not the final image).',
    },
  },
  '/BLUEPRINT': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar mengubah foto objek/bangunan unggahan menjadi ilustrasi cetak biru (blueprint) garis putih di atas grid biru tua.',
      en: 'Directly asks the image AI to turn your uploaded object/building photo into a white-on-blue technical blueprint illustration.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin mengatur detail objek, gaya blueprint, label ilustratif, dan larangan mengarang dimensi rekayasa.',
      en: 'Use when you want to specify object details, blueprint style, illustrative labels, and guardrails against fabricated engineering dimensions.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt visual blueprint, arahan layout, dan catatan label ilustratif non-teknis (teks — bukan gambar final atau dokumen CAD).',
      en: 'Produces a blueprint visual prompt, layout notes, and illustrative non-engineering label disclaimers (text — not a final image or CAD drawing).',
    },
  },
  '/360VIEW': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar membuat lembar turnaround 4 sudut (0°, 45°, 90°, 180°) dari foto referensi yang diunggah.',
      en: 'Directly asks the image AI to generate a 4-angle turnaround sheet (0°, 45°, 90°, 180°) from your uploaded reference photo.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin menjaga konsistensi material, latar studio netral, dan menandai bagian belakang yang tidak terlihat di foto asli.',
      en: 'Use when you want stricter control over materials, neutral studio backdrop, and honest handling of unseen back details.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt eksekusi Bahasa Inggris siap tempel ke AI Image Generator + checklist validasi proporsi (teks — bukan lembar gambar final).',
      en: 'Produces a ready-to-paste English execution prompt for an AI Image Generator + proportion validation checklist (text — not the final turnaround image).',
    },
  },
  '/UPSCALE': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar meningkatkan ketajaman/resolusi foto unggahan sambil menjaga wajah dan teks asli.',
      en: 'Directly asks the image AI to sharpen and upscale your uploaded photo while preserving original faces and text.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin mencatat target resolusi, artefak yang ditemukan, dan detail sensitif yang tidak boleh diubah AI.',
      en: 'Use when you want to specify target resolution, existing artifacts, and critical details that the AI must not alter.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt enhancement, checklist artefak & keaslian, serta catatan bahwa tidak semua detail hilang dapat dikembalikan (teks — bukan foto final).',
      en: 'Produces an enhancement prompt, artifact & authenticity checklist, and a note that not all lost detail can be recovered (text — not the final photo).',
    },
  },
  '/RESTORE': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar merestorasi lipatan, goresan, dan pudar pada foto lama unggahan tanpa mengubah identitas wajah.',
      en: 'Directly asks the image AI to repair creases, scratches, and fading on your uploaded vintage photo without changing facial identity.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin merinci jenis kerusakan, tingkat restorasi konservatif, dan batas perubahan agar detail sejarah tidak ditebak sembarangan.',
      en: 'Use when you want to specify damage types, conservative restoration level, and preservation limits so historical details are not invented.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt restorasi konservatif + daftar bagian rekonstruksi yang tidak pasti (teks — bukan foto hasil restorasi langsung).',
      en: 'Produces a conservative restoration prompt + list of uncertain reconstruction areas (text — not the restored photo directly).',
    },
  },
  '/COLORIZE': {
    requiresPhotoUpload: true,
    shortActualOutput: {
      id: 'Langsung meminta AI gambar mewarnai foto hitam-putih/sepia unggahan secara natural sesuai era foto.',
      en: 'Directly asks the image AI to colorize your uploaded black-and-white/sepia photo naturally for its era.',
    },
    masterPurpose: {
      id: 'Dipakai saat ingin mencatat era/referensi warna, bagian warna yang tidak pasti, tingkat realisme, dan guardrail keaslian foto sumber.',
      en: 'Use when you want to specify era/color references, uncertain color regions, realism level, and source-photo authenticity guardrails.',
    },
    masterActualOutput: {
      id: 'Menghasilkan prompt colorization konservatif, indikasi area spekulatif (perkiraan bukan fakta historis), dan preserve original checklist (teks — bukan foto berwarna langsung).',
      en: 'Produces a conservative colorization prompt, speculative area indicators (estimates rather than historical facts), and a preserve-original checklist (text — not the colorized photo directly).',
    },
  },
};

/**
 * Phase 6B.1 / CR-11: Per-shortcut template-accurate distinction between Short Prompt
 * and linked Master Prompt across all 14 visual shortcuts (8 mp13-cheat-* and 6 mp12-owner-*).
 */
export function resolveVisualShortcutModeComparison(
  item: CheatShortcutDefinition,
  _linkedPrompt: PromptDefinition | undefined,
  lang: AppLanguage
): VisualShortcutModeComparison {
  const spec = VISUAL_SHORTCUT_TEMPLATE_SPECS[item.code];
  const requiresPhotoUpload = spec
    ? spec.requiresPhotoUpload
    : item.code !== '/HANDWRITER';

  if (lang === 'en') {
    return {
      shortPromptMode: {
        label: 'Short Visual Instruction (Direct to Image AI)',
        purpose: requiresPhotoUpload
          ? 'Use for quick direct photo editing right after uploading your original photo.'
          : 'Use for quick direct image generation without filling a detailed form.',
        targetAiApp: requiresPhotoUpload
          ? 'AI Photo / Image Editor (ChatGPT Images, Gemini Image Edit, etc.) + upload your photo'
          : 'AI Image Generator (ChatGPT Images, Gemini Image, Ideogram, etc.)',
        actualOutput:
          spec?.shortActualOutput.en ??
          'Directly asks the external image AI to apply this visual instruction.',
        primaryCtaLabel: 'Copy Short Instruction',
      },
      masterPromptMode: {
        label: 'Full Master Prompt (For AI Planner & Detailed Control)',
        purpose:
          spec?.masterPurpose.en ??
          'Use when you want structured variables, stricter guardrails, and a tailored prompt before rendering.',
        targetAiApp: requiresPhotoUpload
          ? 'AI Planner first (ChatGPT, Gemini, or Claude), then paste its output prompt into your AI Photo / Image Editor with your photo.'
          : 'AI Planner first (ChatGPT, Gemini, or Claude), then paste its output prompt into your AI Image Generator.',
        actualOutput:
          spec?.masterActualOutput.en ??
          'Produces a structured execution prompt and QA checklist (text) rather than the rendered image directly.',
        guideCtaLabel: 'Open Master Prompt in Guide',
        copyTemplateCtaLabel: 'Copy Master Prompt Template',
      },
    };
  }

  return {
    shortPromptMode: {
      label: 'Instruksi Singkat (Langsung ke AI Gambar)',
      purpose: requiresPhotoUpload
        ? 'Dipakai untuk langsung mengedit foto secara cepat setelah mengunggah foto asli.'
        : 'Dipakai untuk langsung membuat gambar visual secara cepat tanpa mengisi banyak detail.',
      targetAiApp: requiresPhotoUpload
        ? 'AI Editor Foto / Gambar (ChatGPT Images, Gemini Image Edit, dll.) + unggah foto aslimu'
        : 'AI Generator Gambar (ChatGPT Images, Gemini Image, Ideogram, dll.)',
      actualOutput:
        spec?.shortActualOutput.id ??
        'Langsung meminta AI gambar eksternal menerapkan instruksi visual ini.',
      primaryCtaLabel: 'Salin Instruksi Singkat',
    },
    masterPromptMode: {
      label: 'Master Prompt Lengkap (Untuk AI Perencana & Kontrol Detail)',
      purpose:
        spec?.masterPurpose.id ??
        'Dipakai saat kamu ingin mengisi detail spesifik, menjaga batasan keaslian, dan menyusun instruksi eksekusi yang lebih terkontrol.',
      targetAiApp: requiresPhotoUpload
        ? 'AI Perencana terlebih dahulu (ChatGPT, Gemini, atau Claude), lalu hasil prompt-nya ditempel ke AI Editor Foto / Gambar bersama foto aslimu.'
        : 'AI Perencana terlebih dahulu (ChatGPT, Gemini, atau Claude), lalu hasil prompt-nya ditempel ke AI Generator Gambar.',
      actualOutput:
        spec?.masterActualOutput.id ??
        'Menghasilkan prompt eksekusi terperinci dan checklist pemeriksaan hasil (teks), bukan langsung file gambar final.',
      guideCtaLabel: 'Buka Master Prompt di Panduan',
      copyTemplateCtaLabel: 'Salin Template Master Prompt',
    },
  };
}
