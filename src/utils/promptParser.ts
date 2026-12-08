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
import {
  translateGuideSummary,
  translatePromptMeta,
  translateSubCategory,
} from '../i18n/catalogTranslationsEn';
import {
  getGuideSearchAliases,
  matchesNormalizedHaystack,
  normalizeSearchText,
  parseSearchQuery,
  scoreSearchCandidate,
} from './searchRelevance';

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

/**
 * Performs case-insensitive, punctuation-normalized & relevance-ranked search across
 * all pillars, sub-categories (including comingSoon topics), all 58 guides, all 178
 * Master Prompts, 14 Cheat Point GPT visual shortcuts + text shortcuts, outcomes,
 * samples, tools, pathways, professions, Pustaka Praktis tutorials/repos/skills,
 * and daily utilities (ID + EN).
 */
export function searchWorkspace(
  categories: PlaybookCategory[],
  utilities: UtilityNavItem[],
  pillars: PillarDefinition[],
  rawQuery: string
): GlobalSearchResult[] {
  const parsed = parseSearchQuery(rawQuery);
  if (!parsed.normalizedQuery || parsed.meaningfulTokens.length === 0) {
    return [];
  }

  const pillarMap = new Map(pillars.map((p) => [p.id, p.title]));
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const scoredResults: Array<{
    item: GlobalSearchResult;
    idx: number;
    score: number;
  }> = [];

  const pushScored = (item: GlobalSearchResult, score: number) => {
    scoredResults.push({ item, idx: scoredResults.length, score });
  };

  // 1. Cheat Point GPT 14 Visual Shortcuts
  for (const shortcut of CHEAT_POINT_SHORTCUTS) {
    const shortcutHaystack = normalizeSearchText(
      [
        shortcut.code,
        shortcut.slug,
        shortcut.title,
        shortcut.titleEn,
        shortcut.summary,
        shortcut.summaryEn,
        'cheat point gpt shortcut pintasan edit foto photo',
        ...shortcut.keywords,
      ].join(' ')
    );

    if (matchesNormalizedHaystack(shortcutHaystack, parsed)) {
      const targetCat = categoryMap.get(shortcut.subcategoryId);
      const score = scoreSearchCandidate(
        {
          exactCode: shortcut.code,
          titles: [shortcut.title, shortcut.titleEn],
          categoryTitles: [targetCat?.title ?? 'Pintasan AI'],
          aliases: [shortcut.code, shortcut.slug, ...shortcut.keywords],
          description: `${shortcut.summary} ${shortcut.summaryEn}`,
          kindBoost: 10,
        },
        parsed
      );
      pushScored(
        {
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
        },
        score
      );
    }
  }

  // 1b. Featured Everyday Text & Work AI Shortcuts
  for (const textShortcut of FEATURED_TEXT_SHORTCUTS_INDEX) {
    const textHaystack = normalizeSearchText(
      [
        textShortcut.code,
        ...textShortcut.aliases,
        textShortcut.title.id,
        textShortcut.title.en,
        textShortcut.description.id,
        textShortcut.description.en,
        'pintasan ai shortcut teks kerja maverick t-minus',
        ...textShortcut.keywords,
      ].join(' ')
    );

    if (matchesNormalizedHaystack(textHaystack, parsed)) {
      const score = scoreSearchCandidate(
        {
          exactCode: textShortcut.code,
          titles: [textShortcut.title.id, textShortcut.title.en],
          categoryTitles: ['Pintasan Teks & Kerja'],
          aliases: [
            textShortcut.code,
            ...textShortcut.aliases,
            ...textShortcut.keywords,
          ],
          description: `${textShortcut.description.id} ${textShortcut.description.en}`,
          kindBoost: 10,
        },
        parsed
      );
      pushScored(
        {
          type: 'shortcut',
          id: `text-shortcut:${textShortcut.id}`,
          title: `${textShortcut.code} — ${textShortcut.title.id}`,
          subtitle: textShortcut.description.id,
          categoryTitle: 'Pintasan Teks & Kerja',
          pillarTitle: 'Pintasan AI',
          shortcutCode: textShortcut.code,
          shortcutTab: 'text',
          shortcutQuery: textShortcut.code,
        },
        score
      );
    }
  }

  // 2. All Playbook Categories, Guides (58), and Master Prompts (178)
  for (const category of categories) {
    const pillarTitle = pillarMap.get(category.pillarId) ?? '';
    const categoryEn = translateSubCategory(category, 'en');
    const categoryText = [
      category.title,
      category.shortTitle,
      category.description,
      categoryEn.title,
      categoryEn.shortTitle,
      categoryEn.description,
      pillarTitle,
      ...category.roles,
    ].join(' ');
    const normalizedCategoryHaystack = normalizeSearchText(categoryText);

    // Support searching comingSoon or 0-guide sub-categories directly
    if (category.guides.length === 0) {
      if (matchesNormalizedHaystack(normalizedCategoryHaystack, parsed)) {
        const score = scoreSearchCandidate(
          {
            titles: [category.title, categoryEn.title],
            categoryTitles: [pillarTitle],
            description: `${category.description} ${categoryEn.description}`,
            body: category.roles.join(' '),
            kindBoost: 15,
          },
          parsed
        );
        pushScored(
          {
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
          },
          score
        );
      }
      continue;
    }

    for (const guide of category.guides) {
      const guideEn = translateGuideSummary(guide, 'en');
      const guideAliases = getGuideSearchAliases(guide.id);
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
        const lowerTool = normalizeSearchText(tool);
        return parsed.meaningfulTokens.some((token) =>
          lowerTool.includes(token)
        );
      });

      const matchedSample = guide.samples.find((sample) => {
        const sampleText = normalizeSearchText(
          `${sample.title} ${sample.subtitle} ${sample.contextNote ?? ''}`
        );
        return matchesNormalizedHaystack(sampleText, parsed);
      });

      const promptSummaryTexts = guidePrompts.map((p) => {
        const pEn = translatePromptMeta(p, 'en');
        return [
          p.title,
          p.intent,
          pEn.title,
          pEn.intent,
          ...(p.keywords ?? []),
        ].join(' ');
      });

      const guideDescription = [
        guide.subtitle,
        guide.description,
        guideEn.subtitle,
        guideEn.description,
        ...(guide.outcomes ?? []),
      ].join(' ');

      const guideBody = [
        categoryText,
        guide.difficulty,
        guide.workflowMode ?? '',
        ...allTools,
        ...promptSummaryTexts,
        ...guide.workflowSteps.map((s) => `${s.title} ${s.tool}`),
        ...(guide.pathways?.map(
          (p) =>
            `${p.label} ${p.summary} ${p.workflowSteps
              .map((s) => `${s.title} ${s.tool}`)
              .join(' ')}`
        ) ?? []),
        ...guide.samples.map(
          (s) => `${s.title} ${s.subtitle} ${s.contextNote ?? ''}`
        ),
      ].join(' ');

      const guideHaystack = normalizeSearchText(
        [
          guide.title,
          guideEn.title,
          ...guideAliases,
          guideDescription,
          guideBody,
        ].join(' ')
      );

      // 2a. Always emit the matching guide itself under type: 'guide' (Panduan Pekerjaan)
      if (matchesNormalizedHaystack(guideHaystack, parsed)) {
        const sampleCountLabel =
          guide.samples.length > 0
            ? `${guide.samples.length} sampel`
            : `${guidePrompts.length} prompt`;

        const guideScore = scoreSearchCandidate(
          {
            titles: [guide.title, guideEn.title],
            categoryTitles: [
              category.title,
              category.shortTitle,
              categoryEn.title,
              categoryEn.shortTitle,
            ],
            aliases: guideAliases,
            description: guideDescription,
            body: guideBody,
            kindBoost: 20,
          },
          parsed
        );

        pushScored(
          {
            type: 'guide',
            id: `${category.id}:${guide.id}`,
            title: guide.title,
            subtitle: matchedSample
              ? `${matchedSample.title} · ${sampleCountLabel}`
              : `${guide.subtitle} · ${sampleCountLabel}`,
            categoryTitle: category.title,
            pillarTitle,
            subCategoryId: category.id,
            guideId: guide.id,
            sampleId: matchedSample?.id,
            matchedTools:
              matchedTools.length > 0 ? matchedTools : guide.toolStack,
          },
          guideScore
        );
      }

      // 2b. Separately index every matching Master Prompt under type: 'prompt' (Instruksi AI)
      for (const prompt of guidePrompts) {
        const promptEn = translatePromptMeta(prompt, 'en');
        const promptAliases =
          prompt.kind === 'kickoff' || guidePrompts.length === 1
            ? [...guideAliases, ...(prompt.keywords ?? [])]
            : [...(prompt.keywords ?? [])];
        const promptHaystack = normalizeSearchText(
          [
            prompt.title,
            prompt.intent,
            promptEn.title,
            promptEn.intent,
            ...promptAliases,
          ].join(' ')
        );

        if (matchesNormalizedHaystack(promptHaystack, parsed)) {
          const promptScore = scoreSearchCandidate(
            {
              titles: [prompt.title, promptEn.title],
              categoryTitles: [
                guide.title,
                guideEn.title,
                category.title,
                categoryEn.title,
              ],
              aliases: promptAliases,
              description: `${prompt.intent} ${promptEn.intent}`,
              body: allTools.join(' '),
              kindBoost: prompt.kind === 'kickoff' ? 12 : 8,
            },
            parsed
          );

          pushScored(
            {
              type: 'prompt',
              id: `prompt:${category.id}:${guide.id}:${prompt.id}`,
              title: guide.title,
              subtitle: `Prompt: ${prompt.title}`,
              categoryTitle: category.title,
              pillarTitle,
              subCategoryId: category.id,
              guideId: guide.id,
              promptId: prompt.id,
              matchedTools:
                matchedTools.length > 0 ? matchedTools : guide.toolStack,
            },
            promptScore
          );
        }
      }
    }
  }

  // 3. Daily Utilities
  const utilPillarTitle = pillarMap.get('quick-utilities') ?? 'Quick Utilities';
  for (const util of utilities) {
    const utilAliases =
      util.id === 'tts'
        ? ['tts', 'text to speech', 'voice', 'suara', 'audio', 'narasi', 'speech']
        : [
            'case converter',
            'pengubah format teks',
            'huruf kapital',
            'uppercase',
            'lowercase',
            'camel',
            'snake',
            'kebab',
          ];
    const utilHaystack = normalizeSearchText(
      [util.title, util.description, utilPillarTitle, ...utilAliases].join(' ')
    );

    if (matchesNormalizedHaystack(utilHaystack, parsed)) {
      const score = scoreSearchCandidate(
        {
          titles: [util.title],
          categoryTitles: ['Utilitas Harian', utilPillarTitle],
          aliases: utilAliases,
          description: util.description,
        },
        parsed
      );
      pushScored(
        {
          type: 'utility',
          id: `utility:${util.id}`,
          title: util.title,
          subtitle: util.description,
          categoryTitle: 'Utilitas Harian',
          pillarTitle: utilPillarTitle,
          utilityId: util.id,
        },
        score
      );
    }
  }

  // 4. Smart Prompt Composer
  const smartPromptAliases = [
    'kompleks smart prompt',
    'complex smart prompt',
    'smart prompt',
    'smart prompt anatomy',
    'buat instruksi ai sendiri',
    'susun instruksi kompleks',
  ];
  const smartPromptHaystack = normalizeSearchText(
    `${smartPromptAliases.join(' ')} 6 komponen role task context reasoning stop output composer`
  );
  if (matchesNormalizedHaystack(smartPromptHaystack, parsed)) {
    const score = scoreSearchCandidate(
      {
        titles: ['Kompleks Smart Prompt', 'Buat Instruksi AI Sendiri'],
        aliases: smartPromptAliases,
        description:
          'Ubah kebutuhan sederhana menjadi prompt terstruktur 6 bagian: ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT.',
      },
      parsed
    );
    pushScored(
      {
        type: 'smart-prompt',
        id: 'smart-prompt:composer',
        title: 'Kompleks Smart Prompt',
        subtitle:
          'Ubah kebutuhan sederhana menjadi prompt terstruktur 6 bagian: ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT.',
        categoryTitle: 'Kompleks Smart Prompt',
        pillarTitle: 'Kompleks Smart Prompt',
        smartCategory: 'vibe-coding',
      },
      score
    );
  }

  // 5. Pustaka Praktis — 6 Step-by-Step Tutorials
  for (const tutorial of PUSTAKA_TUTORIALS) {
    const haystack = normalizeSearchText(
      [
        tutorial.title.id,
        tutorial.title.en,
        tutorial.subtitle.id,
        tutorial.subtitle.en,
        tutorial.expectedOutcome.id,
        tutorial.expectedOutcome.en,
        'pustaka praktis tutorial langkah demi langkah',
        ...tutorial.keywords,
      ].join(' ')
    );

    if (matchesNormalizedHaystack(haystack, parsed)) {
      const score = scoreSearchCandidate(
        {
          titles: [tutorial.title.id, tutorial.title.en],
          categoryTitles: [
            tutorial.track === 'motion-graphics'
              ? 'Tutorial Motion Graphics'
              : 'Tutorial Claude & n8n',
          ],
          aliases: tutorial.keywords,
          description: `${tutorial.subtitle.id} ${tutorial.subtitle.en} ${tutorial.expectedOutcome.id}`,
        },
        parsed
      );
      pushScored(
        {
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
        },
        score
      );
    }
  }

  // 6. Pustaka Praktis — 19 GitHub Repositories
  for (const repo of PUSTAKA_REPOSITORIES) {
    const haystack = normalizeSearchText(
      [
        repo.name,
        repo.summary.id,
        repo.summary.en,
        repo.primaryUseCase.id,
        repo.primaryUseCase.en,
        repo.category,
        'github repo repository tools open source pustaka praktis',
        ...repo.keywords,
      ].join(' ')
    );

    if (matchesNormalizedHaystack(haystack, parsed)) {
      const score = scoreSearchCandidate(
        {
          titles: [repo.name],
          categoryTitles: ['Tools & Repository GitHub', repo.category],
          aliases: repo.keywords,
          description: `${repo.summary.id} ${repo.summary.en} ${repo.primaryUseCase.id}`,
        },
        parsed
      );
      pushScored(
        {
          type: 'repository',
          id: `repo:${repo.id}`,
          title: repo.name,
          subtitle: repo.summary.id,
          categoryTitle: 'Tools & Repository GitHub',
          pillarTitle: 'Pustaka Praktis',
          pustakaSection: 'repo',
          externalUrl: repo.url,
        },
        score
      );
    }
  }

  // 7. Pustaka Praktis — AI Skills & Remotion Components
  for (const comp of REMOTION_COMPONENTS) {
    const haystack = normalizeSearchText(
      [
        comp.name,
        comp.summary.id,
        comp.summary.en,
        comp.usageOrCommand,
        'remotion skill library guardrail antigravity motion graphics',
      ].join(' ')
    );

    if (matchesNormalizedHaystack(haystack, parsed)) {
      const score = scoreSearchCandidate(
        {
          titles: [comp.name],
          categoryTitles: ['AI Skills & Komponen Remotion'],
          description: `${comp.summary.id} ${comp.summary.en}`,
          body: comp.usageOrCommand,
        },
        parsed
      );
      pushScored(
        {
          type: 'skill',
          id: `remotion-comp:${comp.id}`,
          title: `#${comp.order} ${comp.name}`,
          subtitle: comp.summary.id,
          categoryTitle: 'AI Skills & Komponen Remotion',
          pillarTitle: 'Pustaka Praktis',
          pustakaSection: 'skills',
          externalUrl: comp.officialUrl,
        },
        score
      );
    }
  }

  for (const skillRepo of CLAUDE_AND_N8N_SKILL_REPOS) {
    const haystack = normalizeSearchText(
      [
        skillRepo.name,
        skillRepo.summary.id,
        skillRepo.summary.en,
        skillRepo.whenToUse.id,
        skillRepo.whenToUse.en,
        skillRepo.artifactKind,
        'claude code skill plugin mcp repository pustaka praktis',
        ...skillRepo.keywords,
      ].join(' ')
    );

    if (matchesNormalizedHaystack(haystack, parsed)) {
      const score = scoreSearchCandidate(
        {
          titles: [skillRepo.name],
          categoryTitles: ['AI Skills & Komponen Pendukung'],
          aliases: skillRepo.keywords,
          description: `${skillRepo.summary.id} ${skillRepo.summary.en} ${skillRepo.whenToUse.id}`,
        },
        parsed
      );
      pushScored(
        {
          type: 'skill',
          id: `skill-repo:${skillRepo.id}`,
          title: skillRepo.name,
          subtitle: skillRepo.summary.id,
          categoryTitle: 'AI Skills & Komponen Pendukung',
          pillarTitle: 'Pustaka Praktis',
          pustakaSection: 'skills',
          externalUrl: skillRepo.url,
        },
        score
      );
    }
  }

  return scoredResults
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx))
    .map((entry) => entry.item);
}
