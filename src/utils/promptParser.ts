import type {
  AppLanguage,
  CategoryId,
  GlobalSearchResult,
  GuideSample,
  PillarDefinition,
  PlaybookCategory,
  PlaybookGuide,
  ProfessionRole,
  PromptDefinition,
  PromptVariableDefinition,
  ToastTone,
  UtilityNavItem,
  WorkflowPathway,
  WorkflowStep,
} from '../types/playbook';
import {
  resolveVariablePlaceholder,
  type PlaceholderContext,
} from '../data/variablePlaceholders';
import { applyCuratedVariableControl } from '../data/smartVariableControls';
import {
  resolveCuratedExampleVariables,
  type ExamplePromptContext,
} from '../data/promptExamples';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { FEATURED_TEXT_SHORTCUTS_INDEX } from '../data/aiShortcuts';
import {
  CLAUDE_AND_N8N_SKILL_REPOS,
  PUSTAKA_REPOSITORIES,
  PUSTAKA_TUTORIALS,
  REMOTION_COMPONENTS,
} from '../data/pustakaPraktis';

export interface PromptSegment {
  type: 'text' | 'variable';
  content: string;
  variableName?: string;
  filled?: boolean;
}

export interface ResolvedGuideWorkflow {
  activePathway: WorkflowPathway | null;
  /** All prompts available for this guide (1 primary kickoff + 0..n supplementary) */
  prompts: PromptDefinition[];
  /** Currently active prompt definition (defaults to primary kickoff) */
  activePrompt: PromptDefinition;
  /** Explicit or fallback-extracted variable definitions for the active prompt */
  variableDefinitions: PromptVariableDefinition[];
  /** Variable names in display order */
  variableNames: string[];
  /** Unique key scoped to guide + pathway (for workflow checklist progress) */
  workflowProgressKey: string;
  /** Unique key scoped to guide + prompt + pathway (isolated from sample selection) */
  promptScopeKey: string;
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  promptTemplate: string;
  /** Explicit example values populated ONLY when user clicks "Isi Contoh" */
  defaultVariables: Record<string, string>;
}

export interface PromptCopyFeedback {
  message: string;
  tone: ToastTone;
  allFilled: boolean;
}

const VARIABLE_REGEX = /\[([^\[\]]+)\]/g;

/**
 * Literal structural/musical markers that must NEVER be mis-detected as user input variables.
 * For example: "[Intro], [Hook], [Tagline]" inside jingle lyrics instructions.
 */
export const NON_VARIABLE_BRACKET_MARKERS = new Set([
  'intro',
  'hook',
  'tagline',
  'verse',
  'verse 1',
  'verse 2',
  'pre-chorus',
  'chorus',
  'bridge',
  'outro',
  'outro tagline',
  'interlude',
  'jeda 0.5d',
]);

export function isNonVariableMarker(rawName: string): boolean {
  return NON_VARIABLE_BRACKET_MARKERS.has(rawName.trim().toLowerCase());
}

/**
 * CR-08: Backward-compatibility mapping for renamed prompt variable keys.
 * Preserves previously stored/entered values (e.g., legacy `Tagline` -> `Tagline Brand`
 * on `film-pendek-brand-story-kickoff`) without removing `tagline` from
 * `NON_VARIABLE_BRACKET_MARKERS` (required by jingle lyric structure tags).
 */
const LEGACY_VARIABLE_KEY_ALIASES_BY_PROMPT: Record<
  string,
  Record<string, string>
> = {
  'film-pendek-brand-story-kickoff': {
    Tagline: 'Tagline Brand',
  },
  'reels-promosi-produk-kickoff': {
    'Nama Produk': 'Topik / Judul Cerita',
    'Manfaat Utama': 'Ide & Isi Cerita',
    'Target Audiens': 'Target Penonton',
    'Gaya Visual': 'Gaya Animasi',
    'Durasi Video': 'Durasi',
    'Pesan Utama': 'Pesan Utama / Penutup',
    CTA: 'Pesan Utama / Penutup',
    'Warna Brand': 'Palet Warna (Opsional)',
  },
};

export function normalizeLegacyPromptVariables(
  promptId: string | undefined,
  values: Record<string, string>
): Record<string, string> {
  if (!promptId) return values;
  const aliases = LEGACY_VARIABLE_KEY_ALIASES_BY_PROMPT[promptId];
  if (!aliases) return values;

  let changed = false;
  const next: Record<string, string> = { ...values };
  for (const [legacyKey, canonicalKey] of Object.entries(aliases)) {
    const hasExplicitCanonicalKey =
      Object.prototype.hasOwnProperty.call(values, canonicalKey) &&
      typeof values[canonicalKey] === 'string';
    if (hasExplicitCanonicalKey) {
      continue;
    }
    const legacyVal = values[legacyKey];
    const currentCanonical = next[canonicalKey];
    if (
      typeof legacyVal === 'string' &&
      legacyVal.trim().length > 0 &&
      (!currentCanonical || currentCanonical.trim().length === 0)
    ) {
      next[canonicalKey] = legacyVal;
      changed = true;
    }
  }
  return changed ? next : values;
}

/**
 * Evaluates whether a conditional prompt variable should be shown given current form values.
 */
export function isVariableVisible(
  def: PromptVariableDefinition,
  values: Record<string, string>
): boolean {
  if (!def.visibleWhen) return true;
  const currentDriver = (values[def.visibleWhen.variableName] ?? '').trim().toLowerCase();
  if (!currentDriver) return false;
  return def.visibleWhen.values.some(
    (allowed) => allowed.trim().toLowerCase() === currentDriver
  );
}

/**
 * Extracts unique bracketed variable names (e.g., [Topik], [Gaya Visual])
 * from a master prompt template in their first-seen order, skipping literal
 * structural markers such as [Intro], [Hook], [Tagline], [Verse], [Chorus], [Outro].
 */
export function extractVariables(template: string): string[] {
  const seen = new Set<string>();
  const variables: string[] = [];

  for (const match of template.matchAll(VARIABLE_REGEX)) {
    const rawName = match[1]?.trim();
    if (rawName && !isNonVariableMarker(rawName) && !seen.has(rawName)) {
      seen.add(rawName);
      variables.push(rawName);
    }
  }

  return variables;
}

/**
 * Returns explicit variable definitions when declared on a PromptDefinition
 * (preventing literal [brackets] in code/instructions from being mis-detected),
 * or falls back safely to scanning bracketed placeholders in legacy templates.
 * Always attaches a concrete, domain-specific `placeholder` hint (NEVER pre-filled as value).
 */
export function getPromptVariableDefinitions(
  template: string,
  explicitVariables?: PromptVariableDefinition[],
  lang: AppLanguage = 'id',
  categoryId?: CategoryId,
  context?: PlaceholderContext
): PromptVariableDefinition[] {
  const resolvedContext: PlaceholderContext = {
    categoryId,
    ...context,
  };

  if (explicitVariables && explicitVariables.length > 0) {
    const seen = new Set<string>();
    const deduped: PromptVariableDefinition[] = [];
    for (const def of explicitVariables) {
      const normalized = def.name.trim();
      if (normalized && !seen.has(normalized)) {
        seen.add(normalized);
        const explicitHint =
          lang === 'en' ? def.placeholderEn : def.placeholder;
        deduped.push(
          applyCuratedVariableControl(
            {
              ...def,
              name: normalized,
              placeholder: resolveVariablePlaceholder(
                normalized,
                lang,
                explicitHint,
                resolvedContext
              ),
            },
            lang,
            categoryId
          )
        );
      }
    }
    return deduped;
  }

  return extractVariables(template).map((name) =>
    applyCuratedVariableControl(
      {
        name,
        placeholder: resolveVariablePlaceholder(
          name,
          lang,
          undefined,
          resolvedContext
        ),
      },
      lang,
      categoryId
    )
  );
}

/**
 * Splits a prompt template into plain text and variable tokens for
 * real-time highlighted rendering in the Master Prompt Builder.
 * When `allowedVariables` is provided (from explicit variable definitions),
 * any bracketed text NOT in `allowedVariables` is preserved verbatim as plain text.
 */
export function tokenizePrompt(
  template: string,
  values: Record<string, string>,
  allowedVariables?: readonly string[]
): PromptSegment[] {
  const allowedSet =
    allowedVariables && allowedVariables.length > 0
      ? new Set(allowedVariables.map((v) => v.trim()))
      : null;

  const segments: PromptSegment[] = [];
  let lastIndex = 0;

  for (const match of template.matchAll(VARIABLE_REGEX)) {
    const matchIndex = match.index ?? 0;
    const fullMatch = match[0];
    const variableName = match[1]?.trim() ?? '';

    if (allowedSet) {
      if (!allowedSet.has(variableName)) {
        continue;
      }
    } else if (isNonVariableMarker(variableName)) {
      continue;
    }

    if (matchIndex > lastIndex) {
      segments.push({
        type: 'text',
        content: template.slice(lastIndex, matchIndex),
      });
    }

    const userValue = values[variableName]?.trim() ?? '';
    segments.push({
      type: 'variable',
      variableName,
      content: userValue.length > 0 ? userValue : fullMatch,
      filled: userValue.length > 0,
    });

    lastIndex = matchIndex + fullMatch.length;
  }

  if (lastIndex < template.length) {
    segments.push({
      type: 'text',
      content: template.slice(lastIndex),
    });
  }

  return segments;
}

/**
 * Compiles the final copy-ready prompt string by substituting filled variables
 * globally while leaving unfilled bracketed placeholders intact.
 */
export function compilePrompt(
  template: string,
  values: Record<string, string>,
  allowedVariables?: readonly string[]
): string {
  return tokenizePrompt(template, values, allowedVariables)
    .map((segment) => segment.content)
    .join('');
}

/**
 * Counts how many extracted variables currently have non-empty user values.
 */
export function countFilledVariables(
  variables: string[],
  values: Record<string, string>
): number {
  return variables.reduce((count, name) => {
    return (values[name]?.trim().length ?? 0) > 0 ? count + 1 : count;
  }, 0);
}

/**
 * Computes smart copy feedback toast message & tone based on whether all
 * prompt variables have been filled.
 */
export function getPromptCopyFeedback(
  variables: string[],
  values: Record<string, string>,
  lang: AppLanguage = 'id'
): PromptCopyFeedback {
  const filledCount = countFilledVariables(variables, values);
  const allFilled = variables.length === 0 || filledCount >= variables.length;

  if (allFilled) {
    return {
      message:
        lang === 'en'
          ? 'Master Prompt copied to clipboard!'
          : 'Master Prompt berhasil disalin!',
      tone: 'default',
      allFilled: true,
    };
  }

  return {
    message:
      lang === 'en'
        ? 'Raw template copied (some [...] variables are still empty)'
        : 'Template mentah disalin (masih ada variabel [...] yang belum diisi)',
    tone: 'amber',
    allFilled: false,
  };
}

/**
 * Normalizes a guide's prompt catalog non-destructively.
 * Ensures there is always a primary kickoff prompt even for legacy guides.
 */
export function getGuidePrompts(guide: PlaybookGuide): PromptDefinition[] {
  if (guide.prompts && guide.prompts.length > 0) {
    return guide.prompts;
  }

  return [
    {
      id: `${guide.id}-kickoff`,
      title: `Instruksi Awal — ${guide.title}`,
      intent: guide.subtitle || 'Prompt pembuka utama untuk menjalankan alur kerja panduan ini.',
      kind: 'kickoff',
      template: guide.promptTemplate,
      defaultVariables: guide.defaultVariables
        ? { ...guide.defaultVariables }
        : undefined,
      status: guide.status ?? 'published',
    },
  ];
}

/**
 * Resolves the active workflow pathway and prompt catalog for a Guide.
 * Strictly decoupled from `GuideSample`: selecting a sample NEVER overwrites
 * the kickoff prompt template or silently fills project examples.
 */
export function resolveGuidePromptContext(
  guide: PlaybookGuide,
  selectedPromptId?: string,
  selectedPathwayId?: string,
  lang: AppLanguage = 'id',
  categoryId?: CategoryId
): ResolvedGuideWorkflow {
  const activePathway =
    guide.pathways && guide.pathways.length > 0
      ? guide.pathways.find((p) => p.id === selectedPathwayId) ??
        guide.pathways[0]
      : null;

  const basePrompts = getGuidePrompts(guide);

  // If the active pathway overrides the kickoff template/defaults, reflect that
  // cleanly on the kickoff prompt without losing supplementary prompts.
  const prompts: PromptDefinition[] = basePrompts.map((prompt) => {
    if (
      prompt.kind === 'kickoff' &&
      activePathway &&
      (activePathway.promptTemplate || activePathway.defaultVariables)
    ) {
      return {
        ...prompt,
        template: activePathway.promptTemplate ?? prompt.template,
        defaultVariables: activePathway.defaultVariables
          ? {
              ...(prompt.defaultVariables ?? {}),
              ...activePathway.defaultVariables,
            }
          : prompt.defaultVariables,
        pathwayId: activePathway.id,
      };
    }
    return prompt;
  });

  const primaryKickoff =
    prompts.find((p) => p.kind === 'kickoff') ?? prompts[0];

  const activePrompt =
    (selectedPromptId
      ? prompts.find((p) => p.id === selectedPromptId)
      : undefined) ?? primaryKickoff;

  const variableDefinitions = getPromptVariableDefinitions(
    activePrompt.template,
    activePrompt.variables,
    lang,
    categoryId,
    {
      categoryId,
      guideId: guide.id,
      promptId: activePrompt.id,
      pathwayId: activePathway?.id,
    }
  );
  const variableNames = variableDefinitions.map((v) => v.name);

  const toolStack = activePathway ? activePathway.toolStack : guide.toolStack;
  const workflowSteps = activePathway
    ? activePathway.workflowSteps
    : guide.workflowSteps;

  const exampleVariables: Record<string, string> = {
    ...(activePrompt.defaultVariables ?? {}),
  };

  const pathwayScopeSuffix = activePathway ? `::${activePathway.id}` : '';
  const shouldPreserveInputsOnSwitch = Boolean(
    guide.pathways?.some((p) => p.preserveInputsOnSwitch)
  );

  return {
    activePathway,
    prompts,
    activePrompt,
    variableDefinitions,
    variableNames,
    workflowProgressKey: `${guide.id}${pathwayScopeSuffix}`,
    promptScopeKey: shouldPreserveInputsOnSwitch
      ? `${guide.id}::${activePrompt.id}`
      : `${guide.id}::${activePrompt.id}${pathwayScopeSuffix}`,
    toolStack,
    workflowSteps,
    promptTemplate: activePrompt.template,
    defaultVariables: exampleVariables,
  };
}

/**
 * Generates contextual, domain-relevant example variable values for ANY prompt
 * when the user explicitly clicks "Gunakan Contoh Prompt" — including V12 guides
 * that intentionally ship with neutral empty runtime defaults.
 */
export function buildExampleVariablesForPrompt(
  variableDefinitions: readonly PromptVariableDefinition[],
  explicitDefaults: Record<string, string> | undefined,
  lang: AppLanguage = 'id',
  context?: ExamplePromptContext
): Record<string, string> {
  return resolveCuratedExampleVariables(
    variableDefinitions,
    explicitDefaults,
    lang,
    context
  );
}

/**
 * Backward-compatible alias for `resolveGuidePromptContext`.
 * Intentionally ignores `sample` defaults so sample selection never silently
 * overrides the kickoff prompt or injects example values.
 */
export function resolveActivePathway(
  guide: PlaybookGuide,
  _sample?: GuideSample,
  selectedPathwayId?: string,
  selectedPromptId?: string
): ResolvedGuideWorkflow {
  return resolveGuidePromptContext(guide, selectedPromptId, selectedPathwayId);
}

/**
 * Filters playbook sub-categories by selected ProfessionRole chip on Beranda.
 */
export function filterCategoriesByRole(
  categories: PlaybookCategory[],
  role: ProfessionRole
): PlaybookCategory[] {
  if (role === 'Semua Profesi') {
    return categories;
  }
  return categories.filter((category) => category.roles.includes(role));
}

const SEARCH_INTENT_STOPWORDS = new Set([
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

const GOAL_SYNONYMS: Record<string, string[]> = {
  poster: ['poster', 'flyer', 'banner', 'carousel', 'promosi', 'iklan', 'desain', 'undangan', 'acara', 'event'],
  undangan: ['undangan', 'invitation', 'poster', 'acara', 'event', 'flyer', 'pernikahan', 'seminar', 'kajian'],
  invitation: ['invitation', 'undangan', 'poster', 'event', 'acara', 'flyer'],
  acara: ['acara', 'event', 'kegiatan', 'seminar', 'webinar', 'kajian', 'pengajian', 'workshop', 'undangan', 'poster'],
  event: ['event', 'acara', 'kegiatan', 'seminar', 'webinar', 'workshop', 'undangan', 'poster'],
  kajian: ['kajian', 'pengajian', 'acara', 'seminar', 'poster', 'undangan'],
  pengajian: ['pengajian', 'kajian', 'acara', 'poster', 'undangan'],
  seminar: ['seminar', 'webinar', 'workshop', 'acara', 'presentasi', 'poster'],
  webinar: ['webinar', 'seminar', 'workshop', 'acara', 'poster'],
  ppt: ['ppt', 'pptx', 'powerpoint', 'slide', 'presentasi', 'presentation', 'deck'],
  pptx: ['pptx', 'ppt', 'powerpoint', 'slide', 'presentasi', 'presentation'],
  powerpoint: ['powerpoint', 'ppt', 'pptx', 'slide', 'presentasi', 'presentation'],
  slide: ['slide', 'presentasi', 'ppt', 'pptx', 'powerpoint', 'presentation', 'deck', 'carousel'],
  presentasi: ['presentasi', 'presentation', 'slide', 'ppt', 'pptx', 'powerpoint', 'deck'],
  presentation: ['presentation', 'presentasi', 'slide', 'ppt', 'pptx', 'powerpoint', 'deck'],
  bikin: ['bikin', 'buat', 'create', 'make'],
  promosi: ['promosi', 'promo', 'iklan', 'marketing', 'campaign', 'jualan', 'poster'],
  promo: ['promo', 'promosi', 'iklan', 'marketing', 'poster'],
  edit: ['edit', 'retouch', 'restorasi', 'ubah', 'upscale', 'restore', 'foto', 'photo'],
  foto: ['foto', 'photo', 'gambar', 'image', 'potret', 'produk'],
  photo: ['photo', 'foto', 'image', 'gambar', 'portrait', 'product'],
  aplikasi: ['aplikasi', 'app', 'web', 'website', 'saas', 'vibe', 'coding', 'software'],
  app: ['app', 'aplikasi', 'web', 'website', 'saas', 'vibe', 'coding'],
  keuangan: ['keuangan', 'finance', 'kas', 'budget', 'akuntansi', 'neraca', 'laporan', 'excel', 'hpp'],
  financial: ['financial', 'finance', 'keuangan', 'kas', 'budget', 'excel', 'laporan'],
  laporan: ['laporan', 'report', 'rekap', 'ringkasan', 'excel', 'dashboard', 'keuangan', 'presentasi'],
  report: ['report', 'laporan', 'rekap', 'summary', 'excel', 'dashboard', 'presentation'],
  animasi: ['animasi', 'animation', 'motion', 'remotion', 'reels', 'video', 'explainer', 'intro'],
  animated: ['animated', 'animation', 'animasi', 'motion', 'remotion', 'video'],
  soal: ['soal', 'kuis', 'quiz', 'ujian', 'latihan', 'asesmen', 'evaluasi', 'belajar'],
  quiz: ['quiz', 'kuis', 'soal', 'ujian', 'exam', 'latihan', 'sekolah'],
  sekolah: ['sekolah', 'school', 'guru', 'siswa', 'murid', 'kelas', 'pendidikan', 'pelajaran', 'kurikulum', 'modul'],
  school: ['school', 'sekolah', 'guru', 'teacher', 'student', 'pendidikan', 'kelas', 'belajar'],
};

function matchesSearchTokens(
  haystack: string,
  tokens: string[],
  allowSynonyms: boolean
): boolean {
  return tokens.every((token) => {
    if (haystack.includes(token)) return true;
    if (!allowSynonyms || token.startsWith('/')) return false;
    const synonyms = GOAL_SYNONYMS[token];
    if (!synonyms) return false;
    return synonyms.some((syn) => haystack.includes(syn));
  });
}

/**
 * Performs case-insensitive & goal-aware search across all pillars, sub-categories
 * (including comingSoon topics), guides, prompts (titles, intents, keywords),
 * 14 Cheat Point GPT shortcuts, outcomes, samples, tools, pathways, professions,
 * Pustaka Praktis tutorials/repos/skills, and daily utilities.
 */
export function searchWorkspace(
  categories: PlaybookCategory[],
  utilities: UtilityNavItem[],
  pillars: PillarDefinition[],
  rawQuery: string
): GlobalSearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const rawTokens = query.split(/\s+/).filter(Boolean);
  const meaningfulTokens = rawTokens.filter(
    (t) => !SEARCH_INTENT_STOPWORDS.has(t)
  );
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;
  const allowSynonyms =
    rawTokens.length > 1 || meaningfulTokens.length < rawTokens.length || Boolean(GOAL_SYNONYMS[tokens[0] ?? '']);

  const pillarMap = new Map(pillars.map((p) => [p.id, p.title]));
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const results: GlobalSearchResult[] = [];

  // 1. Cheat Point GPT 14 Shortcuts (prioritized when user searches /CODE or shortcut keywords)
  for (const shortcut of CHEAT_POINT_SHORTCUTS) {
    const shortcutHaystack = [
      shortcut.code,
      shortcut.slug,
      shortcut.title,
      shortcut.titleEn,
      shortcut.summary,
      shortcut.summaryEn,
      'cheat point gpt shortcut pintasan edit foto photo',
      ...shortcut.keywords,
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(shortcutHaystack, tokens, allowSynonyms)) {
      const targetCat = categoryMap.get(shortcut.subcategoryId);
      results.push({
        type: 'shortcut',
        id: `shortcut:${shortcut.slug}`,
        title: `${shortcut.code} — ${shortcut.title}`,
        subtitle: shortcut.summary,
        categoryTitle: targetCat?.title ?? 'Pintasan AI',
        pillarTitle: 'Pintasan AI',
        subCategoryId: shortcut.subcategoryId,
        guideId: shortcut.guideId,
        promptId: shortcut.promptId,
        shortcutCode: shortcut.code,
        shortcutTab: 'visual',
      });
    }
  }

  // 1b. Featured Everyday Text & Work AI Shortcuts (Pintasan Teks & Kerja)
  for (const textShortcut of FEATURED_TEXT_SHORTCUTS_INDEX) {
    const textHaystack = [
      textShortcut.code,
      ...textShortcut.aliases,
      textShortcut.title.id,
      textShortcut.title.en,
      textShortcut.description.id,
      textShortcut.description.en,
      'pintasan ai shortcut teks kerja maverick t-minus',
      ...textShortcut.keywords,
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(textHaystack, tokens, allowSynonyms)) {
      results.push({
        type: 'shortcut',
        id: `text-shortcut:${textShortcut.id}`,
        title: `${textShortcut.code} — ${textShortcut.title.id}`,
        subtitle: textShortcut.description.id,
        categoryTitle: 'Pintasan Teks & Kerja',
        pillarTitle: 'Pintasan AI',
        shortcutCode: textShortcut.code,
        shortcutTab: 'text',
        shortcutQuery: textShortcut.code,
      });
    }
  }

  for (const category of categories) {
    const pillarTitle = pillarMap.get(category.pillarId) ?? '';
    const categoryHaystack = [
      category.title,
      category.shortTitle,
      category.description,
      pillarTitle,
      ...category.roles,
    ]
      .join(' ')
      .toLowerCase();

    // Support searching comingSoon or 0-guide sub-categories directly
    if (category.guides.length === 0) {
      if (matchesSearchTokens(categoryHaystack, tokens, allowSynonyms)) {
        results.push({
          type: 'subcategory',
          id: `sub:${category.id}`,
          title: category.title,
          subtitle: category.comingSoon
            ? `Segera Hadir · ${category.description}`
            : category.description,
          categoryTitle: pillarTitle,
          pillarTitle,
          subCategoryId: category.id,
          comingSoon: category.comingSoon,
        });
      }
      continue;
    }

    for (const guide of category.guides) {
      const guidePrompts = getGuidePrompts(guide);
      const allTools = Array.from(
        new Set([
          ...guide.toolStack,
          ...(guide.pathways?.flatMap((p) => p.toolStack) ?? []),
          ...guide.workflowSteps.map((s) => s.tool),
          ...(guide.pathways?.flatMap((p) =>
            p.workflowSteps.map((s) => s.tool)
          ) ?? []),
        ])
      );
      const matchedTools = allTools.filter((tool) => {
        const lowerTool = tool.toLowerCase();
        return tokens.some((token) => lowerTool.includes(token));
      });

      const matchedPrompt = guidePrompts.find((prompt) => {
        const promptText = [
          prompt.title,
          prompt.intent,
          ...(prompt.keywords ?? []),
        ]
          .join(' ')
          .toLowerCase();
        return matchesSearchTokens(promptText, tokens, allowSynonyms);
      });

      const matchedSample = guide.samples.find((sample) => {
        const sampleText =
          `${sample.title} ${sample.subtitle} ${sample.contextNote ?? ''}`.toLowerCase();
        return matchesSearchTokens(sampleText, tokens, allowSynonyms);
      });

      const guideHaystack = [
        categoryHaystack,
        guide.title,
        guide.subtitle,
        guide.description,
        guide.difficulty,
        guide.workflowMode ?? '',
        ...(guide.outcomes ?? []),
        ...allTools,
        ...guidePrompts.map((p) =>
          [p.title, p.intent, ...(p.keywords ?? [])].join(' ')
        ),
        ...guide.workflowSteps.map((s) => `${s.title} ${s.tool}`),
        ...(guide.pathways?.map(
          (p) =>
            `${p.label} ${p.summary} ${p.workflowSteps.map((s) => `${s.title} ${s.tool}`).join(' ')}`
        ) ?? []),
        ...guide.samples.map(
          (s) => `${s.title} ${s.subtitle} ${s.contextNote ?? ''}`
        ),
      ]
        .join(' ')
        .toLowerCase();

      const guideMatches = matchesSearchTokens(
        guideHaystack,
        tokens,
        allowSynonyms
      );

      if (guideMatches) {
        const sampleCountLabel =
          guide.samples.length > 0
            ? `${guide.samples.length} sampel`
            : `${guidePrompts.length} prompt`;

        results.push({
          type: matchedPrompt && !matchedSample ? 'prompt' : 'guide',
          id: `${category.id}:${guide.id}`,
          title: guide.title,
          subtitle: matchedPrompt
            ? `Prompt: ${matchedPrompt.title} · ${sampleCountLabel}`
            : matchedSample
              ? `${matchedSample.title} · ${sampleCountLabel}`
              : `${guide.subtitle} · ${sampleCountLabel}`,
          categoryTitle: category.title,
          pillarTitle,
          subCategoryId: category.id,
          guideId: guide.id,
          sampleId: matchedSample?.id,
          promptId: matchedPrompt?.id,
          matchedTools:
            matchedTools.length > 0 ? matchedTools : guide.toolStack,
        });
      }
    }
  }

  const utilPillarTitle = pillarMap.get('quick-utilities') ?? 'Quick Utilities';
  for (const util of utilities) {
    const utilHaystack = [
      util.title,
      util.description,
      utilPillarTitle,
      util.id === 'tts'
        ? 'tts voice suara audio narasi speech'
        : 'case converter huruf kapital uppercase lowercase camel snake kebab teks',
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(utilHaystack, tokens, allowSynonyms)) {
      results.push({
        type: 'utility',
        id: `utility:${util.id}`,
        title: util.title,
        subtitle: util.description,
        categoryTitle: 'Utilitas Harian',
        pillarTitle: utilPillarTitle,
        utilityId: util.id,
      });
    }
  }

  // Kompleks Smart Prompt entry (keeps both "kompleks smart prompt" and "smart prompt anatomy" searchable)
  const smartPromptHaystack =
    'kompleks smart prompt complex smart prompt anatomy 6 komponen role task context reasoning stop output composer susun instruksi kompleks'.toLowerCase();
  if (matchesSearchTokens(smartPromptHaystack, tokens, allowSynonyms)) {
    results.push({
      type: 'smart-prompt',
      id: 'smart-prompt:composer',
      title: 'Kompleks Smart Prompt',
      subtitle:
        'Ubah kebutuhan sederhana menjadi prompt terstruktur 6 bagian: ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT.',
      categoryTitle: 'Kompleks Smart Prompt',
      pillarTitle: 'Kompleks Smart Prompt',
      smartCategory: 'vibe-coding',
    });
  }

  // Pustaka Praktis — 6 Step-by-Step Tutorials
  for (const tutorial of PUSTAKA_TUTORIALS) {
    const haystack = [
      tutorial.title.id,
      tutorial.title.en,
      tutorial.subtitle.id,
      tutorial.subtitle.en,
      tutorial.expectedOutcome.id,
      tutorial.expectedOutcome.en,
      'pustaka praktis tutorial langkah demi langkah',
      ...tutorial.keywords,
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(haystack, tokens, allowSynonyms)) {
      results.push({
        type: 'tutorial',
        id: `tutorial:${tutorial.id}`,
        title: tutorial.title.id,
        subtitle: tutorial.subtitle.id,
        categoryTitle:
          tutorial.track === 'motion-graphics'
            ? 'Tutorial Motion Graphics'
            : 'Tutorial Claude & n8n',
        pillarTitle: 'Pustaka Praktis',
        tutorialId: tutorial.id,
        pustakaSection: 'tutorial',
      });
    }
  }

  // Pustaka Praktis — 19 GitHub Repositories
  for (const repo of PUSTAKA_REPOSITORIES) {
    const haystack = [
      repo.name,
      repo.summary.id,
      repo.summary.en,
      repo.primaryUseCase.id,
      repo.primaryUseCase.en,
      repo.category,
      'github repo repository tools open source pustaka praktis',
      ...repo.keywords,
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(haystack, tokens, allowSynonyms)) {
      results.push({
        type: 'repository',
        id: `repo:${repo.id}`,
        title: repo.name,
        subtitle: repo.summary.id,
        categoryTitle: 'Tools & Repository GitHub',
        pillarTitle: 'Pustaka Praktis',
        pustakaSection: 'repo',
        externalUrl: repo.url,
      });
    }
  }

  // Pustaka Praktis — AI Skills & Remotion Components
  for (const comp of REMOTION_COMPONENTS) {
    const haystack = [
      comp.name,
      comp.summary.id,
      comp.summary.en,
      comp.usageOrCommand,
      'remotion skill library guardrail antigravity motion graphics',
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(haystack, tokens, allowSynonyms)) {
      results.push({
        type: 'skill',
        id: `remotion-comp:${comp.id}`,
        title: `#${comp.order} ${comp.name}`,
        subtitle: comp.summary.id,
        categoryTitle: 'AI Skills & Komponen Remotion',
        pillarTitle: 'Pustaka Praktis',
        pustakaSection: 'skills',
        externalUrl: comp.officialUrl,
      });
    }
  }

  for (const skillRepo of CLAUDE_AND_N8N_SKILL_REPOS) {
    const haystack = [
      skillRepo.name,
      skillRepo.summary.id,
      skillRepo.summary.en,
      skillRepo.whenToUse.id,
      skillRepo.whenToUse.en,
      skillRepo.artifactKind,
      'claude code skill plugin mcp repository pustaka praktis',
      ...skillRepo.keywords,
    ]
      .join(' ')
      .toLowerCase();

    if (matchesSearchTokens(haystack, tokens, allowSynonyms)) {
      results.push({
        type: 'skill',
        id: `skill-repo:${skillRepo.id}`,
        title: skillRepo.name,
        subtitle: skillRepo.summary.id,
        categoryTitle: 'AI Skills & Komponen Pendukung',
        pillarTitle: 'Pustaka Praktis',
        pustakaSection: 'skills',
        externalUrl: skillRepo.url,
      });
    }
  }

  // Rank results so exact token hits on title/category always surface above synonym-only hits
  const scoreResult = (item: GlobalSearchResult): number => {
    const titleLower = item.title.toLowerCase();
    const catLower = item.categoryTitle.toLowerCase();
    const subLower = item.subtitle.toLowerCase();
    let score = 0;

    if (item.shortcutCode && item.shortcutCode.toLowerCase() === query) {
      score += 200;
    }
    if (titleLower.includes(query)) score += 90;
    if (catLower.includes(query)) score += 70;

    let directTitleHits = 0;
    let directAnyHits = 0;
    for (const token of tokens) {
      if (titleLower.includes(token)) {
        score += 45;
        directTitleHits += 1;
      }
      if (catLower.includes(token)) {
        score += 35;
      }
      if (subLower.includes(token)) {
        score += 15;
      }
      if (
        titleLower.includes(token) ||
        catLower.includes(token) ||
        subLower.includes(token)
      ) {
        directAnyHits += 1;
      }
    }

    if (directTitleHits === tokens.length) score += 60;
    if (directAnyHits === tokens.length) score += 40;
    if (item.type === 'subcategory' && directTitleHits > 0) score += 20;
    if (item.type === 'guide' && directTitleHits > 0) score += 15;

    return score;
  };

  return results
    .map((item, idx) => ({ item, idx, score: scoreResult(item) }))
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx))
    .map((entry) => entry.item);
}
