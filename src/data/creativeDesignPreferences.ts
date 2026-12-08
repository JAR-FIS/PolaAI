import type {
  AppLanguage,
  PromptVariableDefinition,
  PromptVariableOption,
} from '../types/playbook';

/**
 * PolaAI v2.1 — Reusable, Contextual Creative Design Preferences (Part C)
 *
 * Applies ONLY to verified visual-design, presentation, illustration, thumbnail,
 * carousel, poster, UI/UX, and photo-editing Master Prompts.
 * Never bulk-applied to non-visual copywriting, finance, spreadsheet, admin, or legal prompts.
 */

export type DesignPreferenceFieldKey =
  | 'style'
  | 'mood'
  | 'color'
  | 'font'
  | 'ratio'
  | 'cta'
  | 'visualRef'
  | 'brandGuidelines';

export type DesignPreferenceProfileId =
  | 'poster-promo'
  | 'poster-event'
  | 'poster-editorial'
  | 'thumbnail'
  | 'carousel'
  | 'presentation'
  | 'branding-illustration'
  | 'commercial-visual'
  | 'image-gen'
  | 'uiux'
  | 'photo-edit';

export const DESIGN_STYLE_OPTIONS: PromptVariableOption[] = [
  { value: 'Minimalis', label: { id: 'Minimalis', en: 'Minimalist' } },
  { value: 'Modern', label: { id: 'Modern', en: 'Modern' } },
  { value: 'Editorial', label: { id: 'Editorial', en: 'Editorial' } },
  { value: 'Vintage', label: { id: 'Vintage', en: 'Vintage' } },
  {
    value: 'Luxury / Premium',
    label: { id: 'Luxury / Premium', en: 'Luxury / Premium' },
  },
  { value: 'Ilustratif', label: { id: 'Ilustratif', en: 'Illustrative' } },
  { value: 'Futuristik', label: { id: 'Futuristik', en: 'Futuristic' } },
  { value: 'Geometris', label: { id: 'Geometris', en: 'Geometric' } },
  { value: 'Corporate', label: { id: 'Corporate', en: 'Corporate' } },
];

export const DESIGN_MOOD_OPTIONS: PromptVariableOption[] = [
  { value: 'Hangat', label: { id: 'Hangat', en: 'Warm' } },
  { value: 'Ceria', label: { id: 'Ceria', en: 'Cheerful' } },
  { value: 'Elegan', label: { id: 'Elegan', en: 'Elegant' } },
  { value: 'Profesional', label: { id: 'Profesional', en: 'Professional' } },
  { value: 'Tenang', label: { id: 'Tenang', en: 'Calm' } },
  { value: 'Dramatis', label: { id: 'Dramatis', en: 'Dramatic' } },
  { value: 'Energik', label: { id: 'Energik', en: 'Energetic' } },
  { value: 'Friendly', label: { id: 'Friendly', en: 'Friendly' } },
];

export const DESIGN_COLOR_OPTIONS: PromptVariableOption[] = [
  { value: 'Pastel', label: { id: 'Pastel', en: 'Pastel' } },
  { value: 'Monokrom', label: { id: 'Monokrom', en: 'Monochrome' } },
  { value: 'Earth Tone', label: { id: 'Earth Tone', en: 'Earth Tone' } },
  { value: 'Warna Cerah', label: { id: 'Warna Cerah', en: 'Bright Colors' } },
  { value: 'Warna Gelap', label: { id: 'Warna Gelap', en: 'Dark Palette' } },
  { value: 'Warna Brand', label: { id: 'Warna Brand', en: 'Brand Colors' } },
];

export const DESIGN_FONT_OPTIONS: PromptVariableOption[] = [
  { value: 'Sans Serif', label: { id: 'Sans Serif', en: 'Sans Serif' } },
  { value: 'Serif', label: { id: 'Serif', en: 'Serif' } },
  {
    value: 'Display / Bold',
    label: { id: 'Display / Bold', en: 'Display / Bold' },
  },
  { value: 'Handwritten', label: { id: 'Handwritten', en: 'Handwritten' } },
];

export const DESIGN_RATIO_OPTIONS: PromptVariableOption[] = [
  {
    value: '1:1 (Persegi / Feed)',
    label: { id: '1:1 (Persegi / Feed)', en: '1:1 (Square / Feed)' },
  },
  {
    value: '4:5 (Potret Feed)',
    label: { id: '4:5 (Potret Feed)', en: '4:5 (Portrait Feed)' },
  },
  {
    value: '9:16 (Vertikal / Story / Reels)',
    label: {
      id: '9:16 (Vertikal / Story / Reels)',
      en: '9:16 (Vertical / Story / Reels)',
    },
  },
  {
    value: '16:9 (Layar Lebar / Presentasi)',
    label: {
      id: '16:9 (Layar Lebar / Presentasi)',
      en: '16:9 (Widescreen / Slides)',
    },
  },
  {
    value: 'A4 (Cetak / Undangan / Dokumen)',
    label: {
      id: 'A4 (Cetak / Undangan / Dokumen)',
      en: 'A4 (Print / Invitation / Document)',
    },
  },
];

export const PRESENTATION_RATIO_OPTIONS: PromptVariableOption[] = [
  {
    value: '16:9 (Layar Lebar Standar)',
    label: {
      id: '16:9 (Layar Lebar Standar)',
      en: '16:9 (Standard Widescreen)',
    },
  },
  {
    value: '4:3 (Klasik / Proyektor)',
    label: { id: '4:3 (Klasik / Proyektor)', en: '4:3 (Classic / Projector)' },
  },
  {
    value: '9:16 (Vertikal / Mobile)',
    label: { id: '9:16 (Vertikal / Mobile)', en: '9:16 (Vertical / Mobile)' },
  },
  {
    value: 'A4 (Handout / Dokumen)',
    label: { id: 'A4 (Handout / Dokumen)', en: 'A4 (Handout / Document)' },
  },
];

const PROFILE_FIELDS: Record<
  DesignPreferenceProfileId,
  DesignPreferenceFieldKey[]
> = {
  'poster-promo': [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'cta',
    'visualRef',
    'brandGuidelines',
  ],
  'poster-event': [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'cta',
    'visualRef',
    'brandGuidelines',
  ],
  'poster-editorial': [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'cta',
    'visualRef',
    'brandGuidelines',
  ],
  thumbnail: [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'visualRef',
    'brandGuidelines',
  ],
  carousel: [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'cta',
    'visualRef',
    'brandGuidelines',
  ],
  presentation: [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'visualRef',
    'brandGuidelines',
  ],
  'branding-illustration': [
    'style',
    'mood',
    'color',
    'font',
    'ratio',
    'visualRef',
    'brandGuidelines',
  ],
  'commercial-visual': [
    'style',
    'mood',
    'color',
    'ratio',
    'visualRef',
    'brandGuidelines',
  ],
  'image-gen': ['style', 'mood', 'color', 'ratio', 'visualRef'],
  uiux: ['style', 'mood', 'color', 'font', 'visualRef', 'brandGuidelines'],
  // Photo editing / restoration: ONLY mood, style, color tone, and reference (NO font, NO CTA!)
  'photo-edit': ['style', 'mood', 'color', 'visualRef'],
};

/**
 * Explicit, individually audited mapping of visual Master Prompts -> Design Preference Profile.
 * Non-visual prompts (copywriting, Excel, finance, research, legal, operations, scripts, audio)
 * are deliberately omitted so they remain 100% untouched.
 */
export const VISUAL_PROMPT_DESIGN_PROFILES: Record<
  string,
  DesignPreferenceProfileId
> = {
  // 1. Posters (Hard Selling, Soft Selling, Event & Invitation, Illustrative)
  'poster-hard-selling-promo-kickoff': 'poster-promo',
  'poster-soft-selling-edukasi-kickoff': 'poster-promo',
  'desain-poster-acara-undangan-kickoff': 'poster-event',
  'mp12-poster-ilustratif': 'poster-editorial',

  // 2. YouTube Thumbnail
  'mp12-n01': 'thumbnail',

  // 3. Carousels
  'carousel-edukasi-7-slide-kickoff': 'carousel',
  'mp12-carousel-faq': 'carousel',
  'carousel-studi-kasus-klien-kickoff': 'carousel',

  // 4. Presentations (excluding research & investor Q&A simulations)
  'presentasi-slide-powerpoint-kickoff': 'presentation',
  'pitch-deck-investor-10-slide-kickoff': 'presentation',
  'mp12-deck-dokumen': 'presentation',
  'proposal-tender-klien-b2b-kickoff': 'presentation',
  'deck-peluncuran-produk-baru-kickoff': 'presentation',
  'company-profile-sales-deck-kickoff': 'presentation',
  'slide-mengajar-interaktif-kurmer-kickoff': 'presentation',
  'deck-pelatihan-workshop-sop-kickoff': 'presentation',

  // 5. AI Image Generation, Visual Branding & Illustration
  'mp12-logo-konsep': 'branding-illustration',
  'mp12-maskot': 'branding-illustration',
  'mp12-book-cover': 'branding-illustration',
  'mp12-panel-manga': 'image-gen',
  'mp13-cheat-handwriter': 'image-gen',
  'mp12-potret-editorial': 'image-gen',
  'mp12-portrait-keluarga': 'image-gen',
  'mp12-fantasy-karakter': 'image-gen',
  'mp12-cyborg': 'image-gen',
  'mp12-owner-life': 'image-gen',
  'mp12-commercial-product': 'commercial-visual',
  'mp12-mockup-produk': 'commercial-visual',
  'mp12-food-lifestyle': 'commercial-visual',
  'mp13-cheat-360view': 'commercial-visual',
  'mp12-landscape': 'image-gen',
  'mp12-interior-arsitektur': 'image-gen',
  'mp12-dunia-fantasi': 'image-gen',
  'mp12-city-lifestyle': 'image-gen',
  'mp12-cyberpunk-city': 'image-gen',
  'mp12-stasiun-space': 'image-gen',
  'mp12-neon-desert': 'image-gen',
  'mp12-retro-scenes': 'image-gen',

  // 6. UI/UX & Visual Web Design
  'uiux-universal-website-aplikasi-kickoff': 'uiux',
  'redesign-dashboard-saas-kickoff': 'uiux',
  'audit-upgrade-checkout-kickoff': 'uiux',
  'website-portofolio-cv-interaktif-kickoff': 'uiux',
  'mp12-web-landing': 'uiux',

  // 7. Photo Editing & Restoration (strictly style/mood/color/reference only — no font or CTA)
  'retouch-katalog-kopi-kickoff': 'photo-edit',
  'color-grading-potret-editorial-kickoff': 'photo-edit',
  'mp12-ganti-background': 'photo-edit',
  'mp12-figur-miniatur': 'photo-edit',
  'mp12-owner-dslr': 'photo-edit',
  'mp12-owner-cinematic': 'photo-edit',
  'mp12-owner-luxury': 'photo-edit',
  'mp12-owner-travel': 'photo-edit',
  'mp12-owner-headshot': 'photo-edit',
  'mp12-owner-golden': 'photo-edit',
  'mp12-owner-creative-angles': 'photo-edit',
  'mp13-cheat-throughobject': 'photo-edit',
  'mp13-cheat-wormsview': 'photo-edit',
  'mp13-cheat-freezeaction': 'photo-edit',
  'mp13-cheat-cloneeffect': 'photo-edit',
  'mp13-cheat-symmetricalshot': 'photo-edit',
  'mp13-cheat-24mmwide': 'photo-edit',
  'upscale-properti-interior-kickoff': 'photo-edit',
  'upgrade-foto-kuliner-umkm-kickoff': 'photo-edit',
  'mp12-owner-restore': 'photo-edit',
  'mp12-owner-upscale': 'photo-edit',
  'mp12-owner-colorize': 'photo-edit',
};

/**
 * Existing prompt variable patterns that already cover a given design preference dimension,
 * preventing duplicate style/color/font/ratio/CTA/reference inputs on any prompt.
 */
const EXISTING_VAR_COVERAGE_PATTERNS: Record<DesignPreferenceFieldKey, RegExp> =
  {
    style:
      /^(gaya\s*(desain|visual|ilustrasi|studio|karakter|tinta|dokumenter|figur|x-ray|animasi)|style\s*blueprint)$/i,
    mood: /^(mood|mood\s*cahaya|nuansa\s*(pencahayaan|visual|desain)|suasana\s*(visual|cahaya))$/i,
    color:
      /^(palet\s*warna(\s*\(opsional\))?|gaya\s*warna|colour\s*grade|color\s*grade|branding\s*&\s*warna|warna\s*&\s*font|warna\s*latar)$/i,
    font: /^(warna\s*&\s*font|font|tipografi)$/i,
    ratio: /^(rasio(\s*(sampul|video|slide|aspek|desain))?|durasi\s*dan\s*rasio|dimensi)$/i,
    cta: /^(cta|tujuan\s*cta|fitur\/cta)$/i,
    visualRef: /^(referensi\s*(visual|ui)(\s*\(opsional\))?)$/i,
    brandGuidelines: /^(identitas\s*(visual|brand)|branding\s*&\s*warna|brand\s*guidelines?)$/i,
  };

function buildPreferenceFieldDef(
  key: DesignPreferenceFieldKey,
  profileId: DesignPreferenceProfileId
): PromptVariableDefinition {
  const isPhotoEdit = profileId === 'photo-edit';
  const isPresentation = profileId === 'presentation';

  switch (key) {
    case 'style':
      return {
        name: 'Preferensi Gaya Desain',
        label: isPhotoEdit ? 'Gaya visual / hasil edit' : 'Gaya desain',
        labelEn: isPhotoEdit ? 'Visual / edit style' : 'Design style',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'style',
        controlType: 'select',
        allowCustomOption: true,
        options: DESIGN_STYLE_OPTIONS,
        customOptionPlaceholder: {
          id: 'Tulis gaya desain spesifik, mis. Swiss editorial, Bauhaus, atau flat vector',
          en: 'Type custom style, e.g., Swiss editorial, Bauhaus, or flat vector',
        },
      };
    case 'mood':
      return {
        name: 'Preferensi Nuansa Desain',
        label: isPhotoEdit ? 'Nuansa / mood visual' : 'Nuansa desain',
        labelEn: isPhotoEdit ? 'Visual mood' : 'Design mood',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'mood',
        controlType: 'select',
        allowCustomOption: true,
        options: DESIGN_MOOD_OPTIONS,
        customOptionPlaceholder: {
          id: 'Tulis nuansa spesifik, mis. khidmat, romantis lembut, atau tegas berani',
          en: 'Type custom mood, e.g., solemn, soft romantic, or bold energetic',
        },
      };
    case 'color':
      return {
        name: 'Preferensi Palet Warna',
        label: isPhotoEdit ? 'Tone / palet warna' : 'Palet warna',
        labelEn: isPhotoEdit ? 'Color tone / palette' : 'Color palette',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'color',
        controlType: 'select',
        allowCustomOption: true,
        options: DESIGN_COLOR_OPTIONS,
        customOptionPlaceholder: {
          id: 'Tulis warna atau kode HEX, mis. Ungu #523596, krem #FAF8F5, aksen emas',
          en: 'Type colors or HEX codes, e.g., Deep purple #523596, cream #FAF8F5, gold accent',
        },
      };
    case 'font':
      return {
        name: 'Preferensi Font & Tipografi',
        label: 'Font & tipografi',
        labelEn: 'Font & typography',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'font',
        controlType: 'select',
        allowCustomOption: true,
        options: DESIGN_FONT_OPTIONS,
        customOptionPlaceholder: {
          id: 'Tulis nama font spesifik, mis. Montserrat Bold + Inter, atau Playfair Display',
          en: 'Type specific fonts, e.g., Montserrat Bold + Inter, or Playfair Display',
        },
      };
    case 'ratio':
      return {
        name: 'Preferensi Ukuran / Rasio Desain',
        label: isPresentation ? 'Rasio slide' : 'Ukuran atau rasio desain',
        labelEn: isPresentation ? 'Slide ratio' : 'Design size or ratio',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'ratio',
        controlType: 'select',
        allowCustomOption: true,
        options: isPresentation
          ? PRESENTATION_RATIO_OPTIONS
          : DESIGN_RATIO_OPTIONS,
        customOptionPlaceholder: {
          id: 'Tulis ukuran khusus, mis. A3 cetak, 1200x628 px, atau banner 2:1',
          en: 'Type custom size, e.g., A3 print, 1200x628 px, or 2:1 banner',
        },
      };
    case 'cta':
      return {
        name: 'Preferensi CTA',
        label: 'CTA / ajakan bertindak (opsional)',
        labelEn: 'CTA / call to action (optional)',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'cta',
        controlType: 'text',
        placeholder:
          'Contoh: Daftar sekarang di link bio / RSVP via WhatsApp panitia / Pesan sebelum kuota penuh',
        placeholderEn:
          'e.g., Register via bio link / RSVP on WhatsApp / Book your seat before spots fill up',
      };
    case 'visualRef':
      return {
        name: 'Referensi Visual Tambahan',
        label: 'Referensi visual (opsional)',
        labelEn: 'Visual reference (optional)',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'visualRef',
        controlType: 'text',
        placeholder:
          'Deskripsikan gaya referensi yang ingin diikuti, mis. tata letak bersih dengan banyak ruang kosong',
        placeholderEn:
          'Describe a visual reference to follow, e.g., clean editorial layout with generous whitespace',
      };
    case 'brandGuidelines':
      return {
        name: 'Brand Guidelines (Opsional)',
        label: 'Brand guidelines / aturan identitas (opsional)',
        labelEn: 'Brand guidelines (optional)',
        required: false,
        section: 'optional',
        isDesignPreference: true,
        designPreferenceKey: 'brandGuidelines',
        controlType: 'text',
        placeholder:
          'Contoh: Warna brand #523596, logo wajib di kiri atas, hindari warna neon mencolok',
        placeholderEn:
          'e.g., Brand color #523596, logo top-left, avoid harsh neon accents',
      };
  }
}

export function getDesignPreferenceProfileForPrompt(
  promptId: string
): DesignPreferenceProfileId | null {
  return VISUAL_PROMPT_DESIGN_PROFILES[promptId] ?? null;
}

/**
 * Resolves the exact list of deduplicated visual design preference fields for a given prompt.
 * Returns an empty array for all non-visual prompts so they remain completely untouched.
 */
export function resolveDesignPreferencesForPrompt(
  promptId: string,
  existingTemplateVariableNames: string[]
): PromptVariableDefinition[] {
  const profileId = getDesignPreferenceProfileForPrompt(promptId);
  if (!profileId) return [];

  const normalizedExisting = existingTemplateVariableNames.map((n) => n.trim());
  const keys = PROFILE_FIELDS[profileId];

  const defs: PromptVariableDefinition[] = [];
  for (const key of keys) {
    const coveragePattern = EXISTING_VAR_COVERAGE_PATTERNS[key];
    const alreadyCovered = normalizedExisting.some((varName) =>
      coveragePattern.test(varName)
    );
    if (alreadyCovered) continue;
    defs.push(buildPreferenceFieldDef(key, profileId));
  }
  return defs;
}

/**
 * Compiles the Creative Design Preferences section cleanly for Master Prompt integration.
 * - Returns '' when prompt has no visual design preferences (non-visual negative control).
 * - When user fills one or more preferences (preset or custom), lists them explicitly and
 *   instructs AI to honor them without overriding with conflicting defaults.
 * - When all preferences are empty ("Biarkan AI merekomendasikan"), inserts a clean
 *   auto-recommendation directive with ZERO raw `[placeholder]` brackets and ZERO warnings.
 */
export function composeDesignPreferencesBlock(
  designPrefDefs: PromptVariableDefinition[],
  values: Record<string, string>,
  lang: AppLanguage
): string {
  if (designPrefDefs.length === 0) return '';

  const filledLines: string[] = [];
  for (const def of designPrefDefs) {
    const raw = (values[def.name] ?? '').trim();
    if (!raw) continue;
    const label =
      lang === 'en' ? def.labelEn ?? def.label ?? def.name : def.label ?? def.name;
    filledLines.push(`- ${label}: ${raw}`);
  }

  if (filledLines.length > 0) {
    if (lang === 'en') {
      return [
        'VISUAL DESIGN PREFERENCES',
        ...filledLines,
        '- Strictly respect all user design preferences above and do not overwrite them with conflicting default styles, colors, or fonts. If a preference materially conflicts with readability or the goal, propose an alternative and ask for approval before changing it. For any unspecified visual aspects, recommend cohesive options suited to the goal and audience.',
      ].join('\n');
    }
    return [
      'PREFERENSI DESAIN VISUAL',
      ...filledLines,
      '- Hormati seluruh preferensi desain pengguna di atas dan jangan menimpanya dengan gaya, warna, atau font bawaan yang bertentangan. Jika ada preferensi yang berpotensi bertabrakan secara material dengan keterbacaan atau tujuan desain, sampaikan rekomendasi perbaikan dan minta persetujuan sebelum mengubahnya. Untuk aspek visual yang belum dipilih, rekomendasikan opsi terbaik yang selaras dengan tujuan dan audiens.',
    ].join('\n');
  }

  if (lang === 'en') {
    return [
      'VISUAL DESIGN PREFERENCES',
      '- No additional visual preferences were locked by the user. Recommend the most suitable visual style, mood, color palette, typography/composition (as relevant to this medium) based on the goal and audience, and ask briefly only if a material visual decision needs confirmation.',
    ].join('\n');
  }

  return [
    'PREFERENSI DESAIN VISUAL',
    '- Pengguna belum mengunci preferensi desain visual tambahan. Rekomendasikan gaya desain, nuansa, palet warna, tipografi, dan komposisi (yang relevan dengan media output) agar paling sesuai dengan tujuan serta audiens, lalu tanyakan secara ringkas hanya jika ada keputusan visual penting yang perlu konfirmasi.',
  ].join('\n');
}
