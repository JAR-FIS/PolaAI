import {
  CLAUDE_AND_N8N_SKILL_REPOS,
  PUSTAKA_REPOSITORIES,
  PUSTAKA_REPO_CATEGORIES,
  PUSTAKA_TUTORIALS,
  REMOTION_COMPONENTS,
  SKILL_CONCEPT_EXPLAINER,
  getPustakaRepoById,
  getPustakaTutorialById,
} from '../data/pustakaPraktis';
import {
  BEGINNER_GLOSSARY_TERMS,
  BEGINNER_LEARNING_MODULES,
  getBeginnerGlossaryTermById,
  getBeginnerLearningModuleById,
  type BeginnerGlossaryEntry,
  type BeginnerLearningModule,
} from '../data/beginnerLearning';
import type {
  AppLanguage,
  BilingualText,
  ClaudeSkillRepoItem,
  PustakaCrossLink,
  PustakaRepo,
  PustakaRepoCategory,
  PustakaSectionId,
  PustakaTutorial,
  RemotionComponentItem,
  RemotionComponentKind,
  SkillArtifactKind,
} from '../types/playbook';

export type PustakaLearningPathwayId = 'dasar' | 'tutorial' | 'repo' | 'skills';

export interface PustakaLearningPathway {
  id: PustakaLearningPathwayId;
  title: BilingualText;
  description: BilingualText;
  ctaLabel: BilingualText;
  itemCountLabel: (lang: AppLanguage) => string;
}

export interface PustakaBasicConcept {
  id: string;
  group:
    | 'beginner-lesson'
    | 'beginner-glossary'
    | 'core-concept'
    | 'glossary-term';
  lessonOrder?: '01' | '02' | '03' | '04' | '05';
  industryTerm?: string;
  artifactKind?: SkillArtifactKind;
  title: BilingualText;
  shortDescription: BilingualText;
  explanation: BilingualText;
  analogy?: BilingualText;
  example?: BilingualText;
  whenYouMeetIt: BilingualText;
  sourceTutorialIds: string[];
  relatedSection?: 'tutorial' | 'repo' | 'skills';
  keywords: string[];
}

export {
  BEGINNER_GLOSSARY_TERMS,
  BEGINNER_LEARNING_MODULES,
  getBeginnerGlossaryTermById,
  getBeginnerLearningModuleById,
  type BeginnerGlossaryEntry,
  type BeginnerLearningModule,
};

export type PustakaComponentGroup = 'motion-graphics' | 'claude-n8n';

export interface UnifiedAiComponent {
  id: string;
  source: 'remotion' | 'claude-n8n';
  group: PustakaComponentGroup;
  order?: number;
  friendlyTitle: BilingualText;
  technicalName: string;
  kindLabel: BilingualText;
  remotionKind?: RemotionComponentKind;
  artifactKind: SkillArtifactKind;
  conceptId: string;
  priorityFoundation: boolean;
  shortBenefit: BilingualText;
  summary: BilingualText;
  whenToUse: BilingualText;
  usageOrCommand?: string;
  licenseNote?: BilingualText;
  honestNote: BilingualText;
  officialUrl?: string;
  relatedLinks: PustakaCrossLink[];
  keywords: string[];
}

export interface PustakaHubSearchHit {
  id: string;
  section: PustakaLearningPathwayId;
  itemId: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
}

export interface TutorialProgressMetrics {
  stepCount: number;
  checklistTotal: number;
  checklistCompleted: number;
}

const CORE_CONCEPT_META: Record<
  SkillArtifactKind,
  {
    id: string;
    analogy: BilingualText;
    whenYouMeetIt: BilingualText;
    relatedSection: 'tutorial' | 'repo' | 'skills';
    sourceTutorialIds: string[];
    keywords: string[];
  }
> = {
  skill: {
    id: 'concept-skill',
    analogy: {
      id: 'Bayangkan seperti buku SOP singkat yang kamu berikan ke asisten sebelum ia mulai bekerja, supaya hasilnya mengikuti aturan yang kamu mau.',
      en: 'Think of it like a short SOP handbook you hand to an assistant before starting work so the output follows your rules.',
    },
    whenYouMeetIt: {
      id: 'Saat menggunakan AI coding atau video (seperti Claude Code, Google Antigravity, atau Remotion) dan ingin hasil konsisten tanpa mengulang aturan dasar di setiap chat.',
      en: 'When using AI coding or video tools (such as Claude Code, Google Antigravity, or Remotion) and wanting consistent output without repeating rules.',
    },
    relatedSection: 'skills',
    sourceTutorialIds: [
      'motion-graphics-claude-code-remotion',
      'sebelas-komponen-skill-remotion-antigravity',
      'lima-repo-pendukung-claude-code',
    ],
    keywords: ['skill', 'agent skill', 'aturan ai', 'sop', 'markdown', 'remotion'],
  },
  plugin: {
    id: 'concept-plugin',
    analogy: {
      id: 'Bayangkan seperti kabel penghubung atau colokan resmi agar AI bisa membaca informasi dari aplikasi lain secara terkontrol.',
      en: 'Think of it like an official connector cable letting AI read structured data from another app in a controlled way.',
    },
    whenYouMeetIt: {
      id: 'Saat ingin menghubungkan AI ke aplikasi kerja tertentu, misalnya mengecek dokumentasi node workflow n8n lewat server n8n-MCP.',
      en: 'When connecting AI to a specific work tool, such as reading n8n workflow node schemas through the n8n-MCP server.',
    },
    relatedSection: 'skills',
    sourceTutorialIds: [
      'lima-repo-pendukung-claude-code',
      'otomasi-workflow-n8n-mcp',
    ],
    keywords: ['plugin', 'mcp', 'server', 'konektor', 'n8n-mcp', 'tool'],
  },
  library: {
    id: 'concept-library',
    analogy: {
      id: 'Bayangkan seperti kotak suku cadang siap pakai (misalnya pemuat font atau pembuat subtitle) agar kamu tidak perlu merakit semuanya dari nol.',
      en: 'Think of it like a box of ready-made parts (such as font loaders or caption helpers) so you do not have to build everything from scratch.',
    },
    whenYouMeetIt: {
      id: 'Saat mengikuti tutorial pembuatan proyek berbasis kode (seperti memasang @remotion/google-fonts atau @remotion/captions lewat npm).',
      en: 'When following code-based project tutorials (such as installing @remotion/google-fonts or @remotion/captions via npm).',
    },
    relatedSection: 'skills',
    sourceTutorialIds: [
      'sebelas-komponen-skill-remotion-antigravity',
      'lima-repo-pendukung-claude-code',
    ],
    keywords: ['library', 'paket kode', 'npm', 'package', 'remotion', 'dependency'],
  },
  repository: {
    id: 'concept-repository',
    analogy: {
      id: 'Bayangkan seperti folder proyek publik di GitHub tempat pembuat aplikasi menyimpan kode sumber, panduan pemasangan (README), dan informasi lisensi.',
      en: 'Think of it like a public project folder on GitHub where creators store source code, installation guides (README), and license terms.',
    },
    whenYouMeetIt: {
      id: 'Saat mengecek aplikasi open-source di Referensi Alat atau meninjau README dan LICENSE sebelum memasang komponen pihak ketiga.',
      en: 'When inspecting open-source apps in Tool References or reviewing a README and LICENSE before installing third-party components.',
    },
    relatedSection: 'repo',
    sourceTutorialIds: [
      'promaster-hemat-kredit',
      'lima-repo-pendukung-claude-code',
    ],
    keywords: ['repository', 'repo', 'github', 'open source', 'readme', 'license'],
  },
};

function slugifyTerm(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const MERGED_INTO_CORE_TERMS = new Set([
  'skill',
  'skill vs plugin vs library vs repository',
]);

/**
 * Single canonical source of Belajar AI Dasar ("Mulai dari Dasar"):
 * - 5 Beginner-First Learning Path modules (01-05)
 * - 10 Everyday Beginner AI Glossary terms (prioritized plain language)
 * - 4 Advanced technical concepts migrated cleanly from SKILL_CONCEPT_EXPLAINER
 * - Deduplicated technical glossary terms aggregated from PUSTAKA_TUTORIALS
 */
export function getPustakaBasicConcepts(): PustakaBasicConcept[] {
  const beginnerLessons: PustakaBasicConcept[] = BEGINNER_LEARNING_MODULES.map(
    (mod) => ({
      id: mod.id,
      group: 'beginner-lesson',
      lessonOrder: mod.order,
      title: mod.title,
      shortDescription: mod.shortSummary,
      explanation: mod.explanation,
      example: mod.example.text,
      whenYouMeetIt: mod.practiceDirection,
      sourceTutorialIds: [],
      keywords: mod.keywords,
    })
  );

  const beginnerGlossary: PustakaBasicConcept[] = BEGINNER_GLOSSARY_TERMS.map(
    (entry) => ({
      id: entry.id,
      group: 'beginner-glossary',
      industryTerm: entry.industryTerm,
      title: entry.term,
      shortDescription: entry.plainMeaning,
      explanation: entry.plainMeaning,
      example: entry.shortExample,
      whenYouMeetIt: entry.whenYouMeetIt,
      sourceTutorialIds: [],
      keywords: entry.keywords,
    })
  );

  const coreConcepts: PustakaBasicConcept[] = SKILL_CONCEPT_EXPLAINER.map(
    (entry) => {
      const meta = CORE_CONCEPT_META[entry.kind];
      return {
        id: meta.id,
        group: 'core-concept',
        artifactKind: entry.kind,
        title: entry.title,
        shortDescription: entry.meaning,
        explanation: entry.meaning,
        analogy: meta.analogy,
        example: entry.example,
        whenYouMeetIt: meta.whenYouMeetIt,
        sourceTutorialIds: meta.sourceTutorialIds,
        relatedSection: meta.relatedSection,
        keywords: meta.keywords,
      };
    }
  );

  const glossaryMap = new Map<
    string,
    {
      term: string;
      meaning: BilingualText;
      sourceTutorialIds: string[];
    }
  >();

  for (const tutorial of PUSTAKA_TUTORIALS) {
    for (const item of tutorial.glossary) {
      const normalized = item.term.trim().toLowerCase();
      if (MERGED_INTO_CORE_TERMS.has(normalized)) {
        continue;
      }
      const existing = glossaryMap.get(normalized);
      if (existing) {
        if (!existing.sourceTutorialIds.includes(tutorial.id)) {
          existing.sourceTutorialIds.push(tutorial.id);
        }
        // Keep the fuller explanation if one is noticeably more descriptive
        if (item.meaning.id.length > existing.meaning.id.length) {
          existing.meaning = item.meaning;
        }
      } else {
        glossaryMap.set(normalized, {
          term: item.term.trim(),
          meaning: item.meaning,
          sourceTutorialIds: [tutorial.id],
        });
      }
    }
  }

  const glossaryConcepts: PustakaBasicConcept[] = Array.from(
    glossaryMap.values()
  ).map((entry) => {
    const id = `term-${slugifyTerm(entry.term)}`;
    const tutorialNamesId = entry.sourceTutorialIds
      .map((tid) => getPustakaTutorialById(tid)?.title.id)
      .filter(Boolean)
      .join('; ');
    const tutorialNamesEn = entry.sourceTutorialIds
      .map((tid) => getPustakaTutorialById(tid)?.title.en)
      .filter(Boolean)
      .join('; ');

    return {
      id,
      group: 'glossary-term',
      title: { id: entry.term, en: entry.term },
      shortDescription: entry.meaning,
      explanation: entry.meaning,
      whenYouMeetIt: {
        id: tutorialNamesId
          ? `Istilah ini muncul langsung pada tutorial: ${tutorialNamesId}.`
          : 'Istilah ini dipakai saat mengikuti tutorial praktik di PolaAI.',
        en: tutorialNamesEn
          ? `This term appears directly in: ${tutorialNamesEn}.`
          : 'This term appears while following practical tutorials in PolaAI.',
      },
      sourceTutorialIds: entry.sourceTutorialIds,
      relatedSection: 'tutorial',
      keywords: [entry.term.toLowerCase(), slugifyTerm(entry.term)],
    };
  });

  return [
    ...beginnerLessons,
    ...beginnerGlossary,
    ...coreConcepts,
    ...glossaryConcepts,
  ];
}

export function getPustakaBasicConceptById(
  id?: string
): PustakaBasicConcept | undefined {
  if (!id) return undefined;
  return getPustakaBasicConcepts().find((item) => item.id === id);
}

export function getConceptIdForArtifactKind(kind: SkillArtifactKind): string {
  return CORE_CONCEPT_META[kind].id;
}

const REMOTION_FRIENDLY_TITLES: Record<string, BilingualText> = {
  'remotion-official-agent-skill': {
    id: 'Panduan Resmi Remotion untuk AI',
    en: 'Official Remotion Guide for AI',
  },
  'camera-motion-zoom': {
    id: 'Pola Gerak Kamera & Zoom Halus',
    en: 'Smooth Camera & Zoom Motion Pattern',
  },
  'kinetic-typography-reveal': {
    id: 'Pola Teks Bergerak (Tipografi Kinetik)',
    en: 'Kinetic Typography Text Reveal Pattern',
  },
  'scene-backgrounds-3d-layers': {
    id: 'Pola Latar Belakang & Lapisan Adegan',
    en: 'Scene Backgrounds & Depth Layers Pattern',
  },
  'ui-micro-components': {
    id: 'Pola Komponen UI Mini di Video',
    en: 'In-Video Micro-UI Components Pattern',
  },
  'svg-vector-graphics': {
    id: 'Animasi Garis SVG & Ikon Vektor',
    en: 'SVG Path Animation & Vector Icons',
  },
  'captions-subtitles': {
    id: 'Subtitle & Teks Otomatis untuk Video',
    en: 'Video Captions & Subtitles Helper',
  },
  'audio-reactivity': {
    id: 'Visual yang Mengikuti Ritme Audio',
    en: 'Audio-Reactive Video Visuals',
  },
  'font-loading-guardrails': {
    id: 'Pemuat Font Resmi Anti-Bug Render',
    en: 'Official Anti-Fallback Font Loader',
  },
  'data-viz-deterministic-counters': {
    id: 'Aturan Grafik & Angka Stabil per Frame',
    en: 'Deterministic Chart & Counter Rules',
  },
  'project-rules-visual-qa': {
    id: 'Aturan Rasio, Zona Aman & Cek Visual Video',
    en: 'Video Ratio, Safe Area & Visual QA Rules',
  },
};

const CLAUDE_N8N_FRIENDLY_TITLES: Record<string, BilingualText> = {
  'prompt-master': {
    id: 'Perapi Instruksi AI Hemat Kredit (Promaster)',
    en: 'Credit-Saving Instruction Refiner (Promaster)',
  },
  humanizer: {
    id: 'Perapi Gaya Tulisan AI agar Lebih Natural',
    en: 'Natural AI Writing Style Refiner',
  },
  'ui-ux-pro-max-skill': {
    id: 'Panduan Kualitas Desain UI/UX untuk AI',
    en: 'UI/UX Design Quality Guide for AI',
  },
  'last30days-skill': {
    id: 'Pola Riset Topik 30 Hari Terakhir',
    en: 'Last 30 Days Topic Research Pattern',
  },
  ponytail: {
    id: 'Referensi Pendukung Alur Kerja Claude Code (Ponytail)',
    en: 'Claude Code Workflow Reference (Ponytail)',
  },
  rea: {
    id: 'Referensi Struktur Pengembangan Claude Code (REA)',
    en: 'Claude Code Development Structure Reference (REA)',
  },
  'n8n-mcp': {
    id: 'Penghubung AI ke Dokumentasi Node n8n (n8n-MCP)',
    en: 'AI Bridge to n8n Node Documentation (n8n-MCP)',
  },
};

const REMOTION_KIND_LABEL_MAP: Record<RemotionComponentKind, BilingualText> = {
  'official-skill': { id: 'Skill Resmi', en: 'Official Skill' },
  'official-library': { id: 'Library Resmi (npm)', en: 'Official Library (npm)' },
  'community-pattern': { id: 'Pola Komunitas', en: 'Community Pattern' },
  'project-guardrail': { id: 'Aturan Proyek', en: 'Project Guardrail' },
};

const ARTIFACT_KIND_LABEL_MAP: Record<SkillArtifactKind, BilingualText> = {
  skill: { id: 'Agent Skill', en: 'Agent Skill' },
  plugin: { id: 'Plugin / MCP Server', en: 'Plugin / MCP Server' },
  library: { id: 'Library (npm)', en: 'Library (npm)' },
  repository: { id: 'Repository GitHub', en: 'GitHub Repository' },
};

function mapRemotionKindToArtifactKind(
  kind: RemotionComponentKind
): SkillArtifactKind {
  switch (kind) {
    case 'official-skill':
      return 'skill';
    case 'official-library':
      return 'library';
    case 'community-pattern':
    case 'project-guardrail':
      return 'skill';
  }
}

function mapRemotionItem(comp: RemotionComponentItem): UnifiedAiComponent {
  const artifactKind = mapRemotionKindToArtifactKind(comp.kind);
  return {
    id: comp.id,
    source: 'remotion',
    group: 'motion-graphics',
    order: comp.order,
    friendlyTitle: REMOTION_FRIENDLY_TITLES[comp.id] ?? {
      id: comp.name,
      en: comp.name,
    },
    technicalName: comp.name,
    kindLabel: REMOTION_KIND_LABEL_MAP[comp.kind],
    remotionKind: comp.kind,
    artifactKind,
    conceptId: getConceptIdForArtifactKind(artifactKind),
    priorityFoundation: comp.priorityFoundation,
    shortBenefit: comp.summary,
    summary: comp.summary,
    whenToUse: comp.priorityFoundation
      ? {
          id: 'Direkomendasikan sebagai fondasi awal sebelum memasang komponen animasi tambahan di proyek Remotion.',
          en: 'Recommended as an initial foundation before adding extra animation components to a Remotion project.',
        }
      : {
          id: 'Tambahkan secara bertahap hanya ketika adegan video benar-benar membutuhkan fungsi ini.',
          en: 'Add selectively only when your video scenes specifically need this capability.',
        },
    usageOrCommand: comp.usageOrCommand,
    honestNote: comp.honestNote,
    officialUrl: comp.officialUrl,
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'sebelas-komponen-skill-remotion-antigravity',
        label: {
          id: 'Baca Tutorial 11 Komponen Remotion',
          en: 'Read 11 Remotion Components Tutorial',
        },
      },
      {
        type: 'subcategory',
        subCategoryId: 'video-motion-graphic',
        label: {
          id: 'Buka Panduan Motion Graphic',
          en: 'Open Motion Graphic Guides',
        },
      },
    ],
    keywords: [
      comp.id,
      comp.name.toLowerCase(),
      'remotion',
      'motion graphics',
      comp.kind,
      comp.usageOrCommand.toLowerCase(),
    ],
  };
}

function mapClaudeN8nItem(item: ClaudeSkillRepoItem): UnifiedAiComponent {
  return {
    id: item.id,
    source: 'claude-n8n',
    group: 'claude-n8n',
    friendlyTitle: CLAUDE_N8N_FRIENDLY_TITLES[item.id] ?? {
      id: item.name,
      en: item.name,
    },
    technicalName: item.name,
    kindLabel: ARTIFACT_KIND_LABEL_MAP[item.artifactKind],
    artifactKind: item.artifactKind,
    conceptId: getConceptIdForArtifactKind(item.artifactKind),
    priorityFoundation: item.id === 'prompt-master' || item.id === 'n8n-mcp',
    shortBenefit: item.summary,
    summary: item.summary,
    whenToUse: item.whenToUse,
    licenseNote: item.licenseNote,
    honestNote: item.honestQualification,
    officialUrl: item.url,
    relatedLinks: item.relatedLinks ?? [],
    keywords: [
      item.id,
      item.name.toLowerCase(),
      item.artifactKind,
      item.group,
      ...item.keywords,
    ],
  };
}

export function getAllPustakaComponents(): UnifiedAiComponent[] {
  return [
    ...REMOTION_COMPONENTS.map(mapRemotionItem),
    ...CLAUDE_AND_N8N_SKILL_REPOS.map(mapClaudeN8nItem),
  ];
}

export function getPustakaComponentById(
  id?: string
): UnifiedAiComponent | undefined {
  if (!id) return undefined;
  return getAllPustakaComponents().find((item) => item.id === id);
}

/**
 * Returns up to 3 featured tutorials strictly from real existing PUSTAKA_TUTORIALS data
 * for the Learning Hub entry screen.
 */
const FEATURED_TUTORIAL_IDS = [
  'motion-graphics-claude-code-remotion',
  'promaster-hemat-kredit',
  'otomasi-workflow-n8n-mcp',
] as const;

export function getFeaturedPustakaTutorials(): PustakaTutorial[] {
  return FEATURED_TUTORIAL_IDS.map((id) => getPustakaTutorialById(id))
    .filter((t): t is PustakaTutorial => Boolean(t))
    .slice(0, 3);
}

export function getTutorialProgressMetrics(
  tutorial: PustakaTutorial,
  completedChecklistIndices: number[] = []
): TutorialProgressMetrics {
  const validUniqueCompleted = new Set(
    completedChecklistIndices.filter(
      (idx) => Number.isInteger(idx) && idx >= 0 && idx < tutorial.checklist.length
    )
  ).size;
  return {
    stepCount: tutorial.steps.length,
    checklistTotal: tutorial.checklist.length,
    checklistCompleted: validUniqueCompleted,
  };
}

export function getRepoCategoryLabel(
  category: PustakaRepoCategory,
  lang: AppLanguage
): string {
  const found = PUSTAKA_REPO_CATEGORIES.find((c) => c.id === category);
  return found ? found.label[lang] : category;
}

export function getPustakaPathways(): PustakaLearningPathway[] {
  const conceptsCount = getPustakaBasicConcepts().length;
  const tutorialsCount = PUSTAKA_TUTORIALS.length;
  const reposCount = PUSTAKA_REPOSITORIES.length;
  const componentsCount = getAllPustakaComponents().length;

  return [
    {
      id: 'dasar',
      title: {
        id: 'Mulai dari Dasar',
        en: 'Start with Basics',
      },
      description: {
        id: 'Pengetahuan umum, istilah, dan konsep dasar AI.',
        en: 'General knowledge, key terms, and core AI concepts.',
      },
      ctaLabel: {
        id: 'Pelajari dasar',
        en: 'Learn the basics',
      },
      itemCountLabel: (lang) =>
        lang === 'en' ? `${conceptsCount} concepts & terms` : `${conceptsCount} konsep & istilah`,
    },
    {
      id: 'tutorial',
      title: {
        id: 'Tutorial Praktik',
        en: 'Practical Tutorials',
      },
      description: {
        id: 'Panduan pembelajaran langkah demi langkah.',
        en: 'Step-by-step hands-on learning guides.',
      },
      ctaLabel: {
        id: 'Buka tutorial',
        en: 'Browse tutorials',
      },
      itemCountLabel: (lang) =>
        lang === 'en' ? `${tutorialsCount} tutorials` : `${tutorialsCount} tutorial`,
    },
    {
      id: 'repo',
      title: {
        id: 'Referensi Alat',
        en: 'Tool References',
      },
      description: {
        id: 'Aplikasi, tools, dan repository yang mendukung pekerjaan.',
        en: 'Apps, tools, and repositories that support your work.',
      },
      ctaLabel: {
        id: 'Lihat alat',
        en: 'Explore tools',
      },
      itemCountLabel: (lang) =>
        lang === 'en' ? `${reposCount} verified tools` : `${reposCount} alat terverifikasi`,
    },
    {
      id: 'skills',
      title: {
        id: 'Komponen AI & Materi Teknis',
        en: 'AI Components & Technical Materials',
      },
      description: {
        id: 'Agent Skill, Plugin/MCP, Library, Repository, dan komponen teknis lanjutan.',
        en: 'Agent Skills, Plugins/MCP, Libraries, Repositories, and advanced technical components.',
      },
      ctaLabel: {
        id: 'Jelajahi komponen teknis',
        en: 'Explore technical components',
      },
      itemCountLabel: (lang) =>
        lang === 'en' ? `${componentsCount} components` : `${componentsCount} komponen`,
    },
  ];
}

export function getPustakaSectionTitle(
  section: PustakaSectionId,
  lang: AppLanguage
): string {
  switch (section) {
    case 'hub':
      return lang === 'en' ? 'Learn AI' : 'Belajar AI';
    case 'dasar':
      return lang === 'en' ? 'Start with Basics' : 'Mulai dari Dasar';
    case 'tutorial':
      return lang === 'en' ? 'Practical Tutorials' : 'Tutorial Praktik';
    case 'repo':
      return lang === 'en' ? 'Tool References' : 'Referensi Alat';
    case 'skills':
      return lang === 'en'
        ? 'AI Components & Technical Materials'
        : 'Komponen AI & Materi Teknis';
    case 'cheat-sheet':
      return lang === 'en' ? 'AI Shortcuts' : 'Pintasan AI';
  }
}

const LEARNING_QUERY_STOPWORDS = new Set([
  'apa',
  'itu',
  'cara',
  'bagaimana',
  'yang',
  'dan',
  'di',
  'ke',
  'dari',
  'untuk',
  'dengan',
  'pada',
  'what',
  'is',
  'are',
  'a',
  'an',
  'the',
  'how',
  'to',
  'of',
  'for',
  'in',
]);

function normalizeLearningQueryTokens(rawQuery: string): string[] {
  const cleaned = rawQuery
    .trim()
    .toLowerCase()
    .replace(/[?!.,;:()]/g, ' ');
  const rawTokens = cleaned.split(/\s+/).filter(Boolean);
  if (rawTokens.length === 0) return [];
  const meaningful = rawTokens.filter(
    (token) => !LEARNING_QUERY_STOPWORDS.has(token)
  );
  return meaningful.length > 0 ? meaningful : rawTokens;
}

function matchesAllTokens(haystack: string, tokens: string[]): boolean {
  const lower = haystack.toLowerCase();
  return tokens.every((token) => lower.includes(token));
}

/**
 * Unified multi-token search across all Belajar AI materials:
 * 5 Beginner Modules, 10 Everyday Glossary Terms, Technical Concepts,
 * 6 Practical Tutorials, 19 Tool References, and 18 AI Components.
 */
export function searchPustakaHub(
  rawQuery: string,
  lang: AppLanguage
): PustakaHubSearchHit[] {
  const tokens = normalizeLearningQueryTokens(rawQuery);

  if (tokens.length === 0) return [];

  const hits: PustakaHubSearchHit[] = [];

  // 1. Materi Dasar Pemula & Kamus & Konsep Teknis (Mulai dari Dasar)
  for (const concept of getPustakaBasicConcepts()) {
    const haystack = [
      concept.title.id,
      concept.title.en,
      concept.industryTerm ?? '',
      concept.shortDescription.id,
      concept.shortDescription.en,
      concept.explanation.id,
      concept.explanation.en,
      concept.analogy?.id ?? '',
      concept.analogy?.en ?? '',
      concept.example?.id ?? '',
      concept.example?.en ?? '',
      ...concept.keywords,
    ].join(' ');
    if (matchesAllTokens(haystack, tokens)) {
      const categoryLabel =
        concept.group === 'beginner-lesson'
          ? lang === 'en'
            ? 'Beginner Guide'
            : 'Materi Dasar'
          : concept.group === 'beginner-glossary'
            ? lang === 'en'
              ? 'AI Glossary'
              : 'Kamus Istilah AI'
            : getPustakaSectionTitle('dasar', lang);
      hits.push({
        id: `dasar-${concept.id}`,
        section: 'dasar',
        itemId: concept.id,
        title: concept.title[lang],
        subtitle: concept.shortDescription[lang],
        categoryLabel,
      });
    }
  }

  // 2. Tutorial Praktik
  for (const tut of PUSTAKA_TUTORIALS) {
    const haystack = [
      tut.title.id,
      tut.title.en,
      tut.subtitle.id,
      tut.subtitle.en,
      tut.expectedOutcome.id,
      tut.expectedOutcome.en,
      ...tut.keywords,
    ].join(' ');
    if (matchesAllTokens(haystack, tokens)) {
      hits.push({
        id: `tutorial-${tut.id}`,
        section: 'tutorial',
        itemId: tut.id,
        title: tut.title[lang],
        subtitle: tut.subtitle[lang],
        categoryLabel: getPustakaSectionTitle('tutorial', lang),
      });
    }
  }

  // 3. Referensi Alat
  for (const repo of PUSTAKA_REPOSITORIES) {
    const haystack = [
      repo.name,
      repo.summary.id,
      repo.summary.en,
      repo.primaryUseCase.id,
      repo.primaryUseCase.en,
      getRepoCategoryLabel(repo.category, 'id'),
      getRepoCategoryLabel(repo.category, 'en'),
      ...repo.keywords,
    ].join(' ');
    if (matchesAllTokens(haystack, tokens)) {
      hits.push({
        id: `repo-${repo.id}`,
        section: 'repo',
        itemId: repo.id,
        title: repo.name,
        subtitle: repo.primaryUseCase[lang],
        categoryLabel: getPustakaSectionTitle('repo', lang),
      });
    }
  }

  // 4. Komponen AI
  for (const comp of getAllPustakaComponents()) {
    const haystack = [
      comp.friendlyTitle.id,
      comp.friendlyTitle.en,
      comp.technicalName,
      comp.summary.id,
      comp.summary.en,
      comp.whenToUse.id,
      comp.whenToUse.en,
      ...comp.keywords,
    ].join(' ');
    if (matchesAllTokens(haystack, tokens)) {
      hits.push({
        id: `skills-${comp.id}`,
        section: 'skills',
        itemId: comp.id,
        title: comp.friendlyTitle[lang],
        subtitle: comp.summary[lang],
        categoryLabel: getPustakaSectionTitle('skills', lang),
      });
    }
  }

  return hits;
}

export function getPustakaRepoByIdSafe(id?: string): PustakaRepo | undefined {
  return getPustakaRepoById(id);
}
