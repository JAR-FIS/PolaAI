import type {
  AppLanguage,
  CategoryId,
  GuideCaution,
  PillarDefinition,
  PillarId,
  PlaybookCategory,
  PlaybookGuide,
  ProfessionRole,
  PromptDefinition,
  WorkflowStep,
} from '../types/playbook';

/**
 * Curated static English translations for PolaAI pillars, sub-categories,
 * professions, guides, workflow steps, cautions, and Master Prompt framing.
 *
 * CRITICAL INVARIANT:
 * Canonical guide IDs, prompt IDs, and bracketed `[Variable Name]` keys are
 * NEVER altered when rendering English, so user-entered variable values persist
 * cleanly across ID <-> EN toggles and compilePrompt() works identically.
 */

export const PILLAR_EN: Record<
  PillarId,
  { title: string; description?: string }
> = {
  'visual-video-audio': {
    title: 'Visual, Video & Audio',
    description:
      'Produce motion graphics, AI video, jingles, photo retouching, restoration, and consistent AI visuals.',
  },
  'marketing-konten': {
    title: 'Marketing & Content',
    description:
      'Build promo posters, swipe-worthy carousels, 30-day content calendars, YouTube thumbnails, affiliate videos, and funnel copy.',
  },
  'presentasi-deck': {
    title: 'Presentations & Decks',
    description:
      'Craft investor pitch decks, product launch slides, and classroom visual presentations.',
  },
  'dev-uiux': {
    title: 'Web, Apps & UI/UX',
    description:
      'Ship fullstack Vibe Coding web apps, UI/UX redesigns, Telegram bots, Apps Script dashboards, deployment, and QA.',
  },
  'work-finance-edu': {
    title: 'Work, Finance & Education',
    description:
      'Automate Excel templates, P&L & cashflow analysis, teaching modules, rubrics, and legal/policy drafts.',
  },
  'quick-utilities': {
    title: 'Quick Utilities',
    description: '100% browser-local utilities for voiceover checks and text formatting.',
  },
};

export const PROFESSION_EN: Record<ProfessionRole, string> = {
  'Semua Profesi': 'All Roles',
  'Digital Marketing': 'Digital Marketing',
  'Content Creator': 'Content Creator',
  'Owner UMKM & Bisnis': 'SMB & Business Owner',
  'Desain Grafis': 'Graphic Designer',
  'Motion Grafis': 'Motion Designer',
  'Video Editor': 'Video Editor',
  'Sosmed Analis': 'Social Media Analyst',
  'Copywriter & Strategist': 'Copywriter & Strategist',
  'UI/UX Designer': 'UI/UX Designer',
  'IT Software Dev': 'Software Developer',
  Guru: 'Teacher',
  'Dosen & Trainer': 'Lecturer & Trainer',
  Akuntan: 'Accountant',
  Finance: 'Finance',
  'Sales & Business Dev': 'Sales & Business Dev',
  'Admin & Operasional': 'Admin & Operations',
  Fotografer: 'Photographer',
  'IT Support': 'IT Support',
  'IT Broadcast': 'Broadcast Tech',
  Mahasiswa: 'Student',
};

export const SUBCATEGORY_EN: Record<
  CategoryId,
  { title: string; shortTitle: string; description: string }
> = {
  'video-motion-graphic': {
    title: 'Motion Graphic & Animated Explainer',
    shortTitle: 'Motion Graphic',
    description:
      'Create kinetic typography animations, animated infographics, and 2D/Motion UI explainers for vertical (9:16) or landscape (16:9) videos.',
  },
  'video-cinematic': {
    title: 'Cinematic Video',
    shortTitle: 'Cinematic Video',
    description:
      'Direct cinematic product commercials and brand short films with consistent camera movement and lighting via AI.',
  },
  'jingle-musik': {
    title: 'Jingles, Audio & BGM',
    shortTitle: 'Jingles & Audio',
    description:
      'Generate original brand jingles, podcast background music, and narration soundscapes using AI audio tools.',
  },
  'edit-photo': {
    title: 'Photo Editing & Styling',
    shortTitle: 'Photo Editing',
    description:
      'Retouch product photos, apply editorial color grading, and run Cheat Point GPT visual styles directly in AI image editors.',
  },
  'upgrade-photo': {
    title: 'Photo Upgrade & Restoration',
    shortTitle: 'Photo Upgrade',
    description:
      'Upscale low-res images, restore damaged vintage photos, and colorize black-and-white photos accurately with AI.',
  },
  'generasi-gambar-ai': {
    title: 'AI Image Generation & Consistency',
    shortTitle: 'AI Image Gen',
    description:
      'Generate studio photography, consistent characters, isometric infographics, and brand assets with structured AI prompts.',
  },
  'poster-selling': {
    title: 'Selling & Promo Posters',
    shortTitle: 'Selling Posters',
    description:
      'Design high-converting hard-selling promo posters and educational soft-selling visuals.',
  },
  'poster-carousel': {
    title: 'Carousel Posters',
    shortTitle: 'Carousels',
    description:
      'Plan 5–8 slide Instagram & LinkedIn carousels with strong opening hooks and swipe-through flow.',
  },
  'bank-content': {
    title: 'Content Bank & Calendar',
    shortTitle: 'Content Bank',
    description:
      'Build a structured 30-day content calendar, viral hook library, and multi-pillar distribution plan.',
  },
  'thumbnail-youtube': {
    title: 'YouTube Thumbnails',
    shortTitle: 'YT Thumbnails',
    description:
      'Craft high-CTR YouTube thumbnail concepts with bold facial expressions, contrast, and 3-word hooks.',
  },
  'video-affiliate': {
    title: 'Affiliate Video Scripts & Scenes',
    shortTitle: 'Affiliate Video',
    description:
      'Produce fast-paced TikTok/Shopee affiliate review scripts and AI visual scene prompts.',
  },
  'strategi-bisnis-riset': {
    title: 'Business Strategy, Market & SEO',
    shortTitle: 'Strategy & SEO',
    description:
      'Analyze customer pain points, competitor positioning, keyword clusters, and SEO article blueprints.',
  },
  'copywriting-komunikasi': {
    title: 'Copywriting, Ads & Communication',
    shortTitle: 'Copywriting',
    description:
      'Write high-converting landing page copy, Meta/TikTok ad angles, email sequences, and WhatsApp closing scripts.',
  },
  'presentasi-pitching': {
    title: 'Pitching Presentations',
    shortTitle: 'Pitch Decks',
    description:
      'Structure investor-ready pitch decks with clear traction metrics, business models, and speaker notes.',
  },
  'presentasi-produk': {
    title: 'Product Presentations',
    shortTitle: 'Product Decks',
    description:
      'Present product launches, feature value propositions, and live demo flows clearly.',
  },
  'presentasi-bahan-ajar': {
    title: 'Teaching Presentations',
    shortTitle: 'Teaching Decks',
    description:
      'Build projector-friendly classroom slide decks with guiding questions and mini-quizzes.',
  },
  'vibe-coding-fullstack': {
    title: 'Vibe Coding — Web & Apps',
    shortTitle: 'Vibe Coding',
    description:
      'Build fullstack web applications with clean Multi-Role planning (Agent A + Agent B) or fast Single-Agent prototyping.',
  },
  'static-web-mobile': {
    title: 'Static Web & Mobile Catalog',
    shortTitle: 'Static & Mobile',
    description:
      'Create personal portfolio sites and mobile-first WhatsApp catalog web apps rapidly with AI.',
  },
  'uiux-design-upgrade': {
    title: 'UI/UX Design Upgrade',
    shortTitle: 'UI/UX Upgrade',
    description:
      'Audit and redesign dashboards, checkout flows, and component layouts for clarity and conversion.',
  },
  'chatbot-telegram': {
    title: 'Telegram Bot & Automation',
    shortTitle: 'Telegram Bots',
    description:
      'Build automated Telegram bots connected to spreadsheets and webhooks for customer service or internal ops.',
  },
  'google-apps-script-dashboard': {
    title: 'Google Apps Script & Dashboards',
    shortTitle: 'Apps Script',
    description:
      'Turn Google Sheets into automated web dashboards, PDF generators, and notification workflows.',
  },
  'deployment-hosting': {
    title: 'Deployment & Hosting',
    shortTitle: 'Deployment',
    description:
      'Configure environment variables, build checks, custom domains, and zero-downtime static or fullstack deploys.',
  },
  'dokumen-legal-kebijakan': {
    title: 'Legal, Policy & Business Docs',
    shortTitle: 'Legal & Docs',
    description:
      'Draft structured privacy policies, terms of service, NDAs, and SOP outlines ready for legal review.',
  },
  'tugas-harian-excel': {
    title: 'Daily Office Tasks & Excel',
    shortTitle: 'Office & Excel',
    description:
      'Generate dynamic Excel formulas, correspondence logs, COGS/margin calculators, and petty cash sheets.',
  },
  'keuangan-akuntansi': {
    title: 'Finance & Accounting',
    shortTitle: 'Finance',
    description:
      'Structure monthly P&L statements, bank reconciliations, cashflow forecasts, and break-even point (BEP) models.',
  },
  'asisten-guru': {
    title: 'Teaching Assistant & Education',
    shortTitle: 'Teaching Aid',
    description:
      'Prepare curriculum-aligned teaching modules, HOTS question banks, and objective project grading rubrics.',
  },
  'produktivitas-operasional': {
    title: 'Operational Productivity & SOP',
    shortTitle: 'Operations',
    description:
      'Automate meeting minutes, SOP documentation, weekly status reports, and team handoff checklists.',
  },
};

export const GUIDE_TITLE_EN: Record<
  string,
  { title: string; subtitle?: string; description?: string }
> = {
  'reels-promosi-produk': {
    title: 'Kinetic Text & Product Infographic Motion Graphic (9:16)',
    subtitle: 'Beat-synced animated typography & product feature callouts',
    description:
      'Build a punchy 9:16 motion graphic with kinetic headlines, animated spec callouts, and clear CTA directly with AI motion tools.',
  },
  'explainer-fitur-saas': {
    title: 'App Feature & Product Flow Animation (Motion UI)',
    subtitle: '2D/Motion UI scenes explaining app workflow in 30–45 seconds',
    description:
      'Turn complex app or SaaS features into clear 4-scene Motion UI animations from problem hook to measurable impact.',
  },
  'iklan-sinematik-produk': {
    title: 'Cinematic Product Commercial',
    subtitle: 'Macro lighting, smooth camera push-in, and studio mood',
    description:
      'Plan shot-by-shot cinematic product visuals with consistent lighting, lens depth, and slow-motion highlights using AI video tools.',
  },
  'film-pendek-brand-story': {
    title: 'Brand Story Short Film',
    subtitle: '3-act emotional storytelling with consistent visual tone',
    description:
      'Transform your brand origin story into a cohesive 3-act cinematic storyboard and AI video scene prompt pack.',
  },
  'jingle-brand-iklan': {
    title: '15–30s Brand Ad Jingle',
    subtitle: 'Catchy hook melody, clear vocal slogan, and broadcast loudness',
    description:
      'Write lyric hooks, tempo cues, and AI music generator prompts for memorable short commercial jingles.',
  },
  'bgm-podcast-broadcast': {
    title: 'Podcast & Broadcast Background Music',
    subtitle: 'Voice-safe ambient beds without mid-frequency clash',
    description:
      'Generate seamless instrumental beds for podcasts, YouTube explainers, and narration videos.',
  },
  'retouch-katalog-kopi': {
    title: 'E-Commerce Product Catalog Retouch',
    subtitle: 'Clean studio backdrop, controlled reflections, and sharp labels',
    description:
      'Turn casual phone product shots into clean studio-grade e-commerce catalog visuals using AI photo editing only.',
  },
  'color-grading-potret-editorial': {
    title: 'Editorial Portrait Grading & Cheat Point Visual Styles',
    subtitle: 'Natural skin tones + 14 Cheat Point GPT camera & style prompts',
    description:
      'Apply consistent editorial portrait grading and jump directly into /GOLDENHOUR, /BLUEPRINT, /XRAY, /360VIEW, and other AI visual styles.',
  },
  'upscale-properti-interior': {
    title: '4K Interior & Property Photo Upscale',
    subtitle: 'Recover sharp architectural lines and natural textures',
    description:
      'Upgrade compressed property or interior shots into crisp 4K marketing visuals without distorting room geometry.',
  },
  'upgrade-foto-kuliner-umkm': {
    title: 'Culinary & SMB Menu Photo Upgrade',
    subtitle: 'Appetizing texture enhancement for delivery apps & menus',
    description:
      'Enhance dim phone food photos into bright, appetizing menu visuals while keeping real portion honesty.',
  },
  'restorasi-dan-colorize-foto': {
    title: 'AI Photo Restoration, Upscale & Colorization',
    subtitle: 'Fix scratches/blur (/RESTORE), upscale (/UPSCALE), & colorize (/COLORIZE)',
    description:
      'Restore damaged vintage photos, sharpen low-res shots, and add realistic historical color using AI-only workflows.',
  },
  'foto-produk-studio-ai': {
    title: 'AI Studio Product Photography',
    subtitle: 'Generate clean studio lighting & packaging concepts from scratch',
    description:
      'Direct studio-grade product visuals with exact lighting angles, surfaces, and brand-safe negative space.',
  },
  'karakter-konsisten-dan-storyboard': {
    title: 'Consistent Character & Visual Storyboard',
    subtitle: 'Lock facial traits, outfits, and lighting across multiple scenes',
    description:
      'Keep the same character identity across comics, brand mascots, or video storyboards using reference anchors.',
  },
  'infografis-isometrik-dan-stiker': {
    title: 'Isometric Infographics, Icons & Sticker Packs',
    subtitle: 'Clean 3D/2D isometric diagrams and cohesive sticker sets',
    description:
      'Produce visual diagrams, miniature isometric scenes, and clean brand sticker sets ready for decks or social posts.',
  },
  'arsitektur-multi-role-vibe-coding': {
    title: 'Multi-Role Vibe Coding Architecture (Agent A + Agent B)',
    subtitle: 'Project-agnostic planning & execution workflow with Owner Approval Gate',
    description:
      'Build reliable fullstack web apps by separating discovery/planning (Agent A), Owner approval, and scoped code execution (Agent B).',
  },
  'vibe-coding-prototipe-cepat': {
    title: 'Fast Single-Agent Vibe Coding Prototype',
    subtitle: 'Rapid MVP iteration in one AI coding tool without heavy handoffs',
    description:
      'Go from idea to working interactive web prototype quickly using a single focused AI coding tool.',
  },
};

const DIFFICULTY_EN: Record<string, string> = {
  Pemula: 'Beginner',
  Menengah: 'Intermediate',
  Lanjutan: 'Advanced',
};

const TIME_REPLACEMENTS: Array<[RegExp, string]> = [
  [/menit/gi, 'min'],
  [/jam/gi, 'hr'],
];

const PHRASE_REPLACEMENTS_EN: Array<[RegExp, string]> = [
  [/^Langkah\s+(\d+)/i, 'Step $1'],
  [/Panduan/gi, 'Guide'],
  [/Salin Master Prompt/gi, 'Copy the Master Prompt'],
  [/Salin Prompt/gi, 'Copy Prompt'],
  [/Tempel/gi, 'Paste'],
  [/Buka tab Master Prompt Builder/gi, 'Open the Master Prompt Builder tab'],
  [/Periksa hasil/gi, 'Review the output'],
  [/Simpan hasil/gi, 'Save the final output'],
  [/Unduh hasil/gi, 'Download the output'],
  [/Unggah foto/gi, 'Upload your photo'],
  [/Tentukan/gi, 'Define'],
  [/Siapkan/gi, 'Prepare'],
  [/Lanjutkan/gi, 'Continue'],
];

export function translateDifficulty(
  difficulty: PlaybookGuide['difficulty'],
  lang: AppLanguage
): string {
  if (lang === 'id') return difficulty;
  return DIFFICULTY_EN[difficulty] ?? difficulty;
}

export function translateEstimatedTime(
  estimatedTime: string,
  lang: AppLanguage
): string {
  if (lang === 'id') return estimatedTime;
  let result = estimatedTime;
  for (const [pattern, replacement] of TIME_REPLACEMENTS) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

export function translateProfession(
  role: ProfessionRole,
  lang: AppLanguage
): string {
  if (lang === 'id') return role;
  return PROFESSION_EN[role] ?? role;
}

export function translatePillar(
  pillar: PillarDefinition,
  lang: AppLanguage
): PillarDefinition {
  if (lang === 'id') return pillar;
  const tr = PILLAR_EN[pillar.id];
  if (!tr) return pillar;
  return {
    ...pillar,
    title: tr.title,
    description: tr.description ?? pillar.description,
  };
}

export function translateSubCategory(
  sub: PlaybookCategory,
  lang: AppLanguage
): PlaybookCategory {
  if (lang === 'id') return sub;
  const tr = SUBCATEGORY_EN[sub.id];
  if (!tr) return sub;
  return {
    ...sub,
    title: tr.title,
    shortTitle: tr.shortTitle,
    description: tr.description,
  };
}

export function translateGuideSummary(
  guide: PlaybookGuide,
  lang: AppLanguage
): { title: string; subtitle: string; description: string } {
  if (lang === 'id') {
    return {
      title: guide.title,
      subtitle: guide.subtitle,
      description: guide.description,
    };
  }
  const explicit = GUIDE_TITLE_EN[guide.id];
  if (explicit) {
    return {
      title: explicit.title,
      subtitle: explicit.subtitle ?? guide.subtitle,
      description: explicit.description ?? guide.description,
    };
  }
  return {
    title: guide.title,
    subtitle: guide.subtitle,
    description: guide.description,
  };
}

export function translateWorkflowStep(
  step: WorkflowStep,
  lang: AppLanguage
): WorkflowStep {
  if (lang === 'id') return step;
  const applyQuick = (text: string) => {
    let out = text;
    for (const [pattern, replacement] of PHRASE_REPLACEMENTS_EN) {
      out = out.replace(pattern, replacement);
    }
    return out;
  };
  return {
    ...step,
    title: applyQuick(step.title),
  };
}

export function translateCaution(
  caution: GuideCaution,
  lang: AppLanguage
): GuideCaution {
  if (lang === 'id') return caution;
  return caution;
}

/**
 * Provides clean English framing for Master Prompt display while strictly
 * preserving every canonical `[Variable Name]` token verbatim so user values
 * never reset when toggling ID <-> EN.
 */
export function localizePromptTemplate(
  prompt: PromptDefinition,
  lang: AppLanguage
): string {
  if (lang === 'id') return prompt.template;
  // Preserve every canonical `[Variable]` key verbatim while adding a concise English instruction header
  // if the template body is written in Indonesian.
  const looksIndonesian =
    /\b(buatkan|bertindaklah|kamu adalah|anda adalah|gunakan|tuliskan|rancang|susun|hasilkan|perbaiki)\b/i.test(
      prompt.template
    );
  if (!looksIndonesian) return prompt.template;
  return `Language preference: Respond in clear English while following every requirement and constraint below.\n\n${prompt.template}`;
}
