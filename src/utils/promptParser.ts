import type {
  GlobalSearchResult,
  GuideSample,
  PillarDefinition,
  PlaybookCategory,
  PlaybookGuide,
  ProfessionRole,
  ToastTone,
  UtilityNavItem,
  WorkflowPathway,
  WorkflowStep,
} from '../types/playbook';

export interface PromptSegment {
  type: 'text' | 'variable';
  content: string;
  variableName?: string;
  filled?: boolean;
}

export interface ResolvedGuideWorkflow {
  activePathway: WorkflowPathway | null;
  /** Unique key scoped to guide + pathway (for workflow checklist progress) */
  workflowProgressKey: string;
  /** Unique key scoped to guide + sample + pathway (for prompt variable inputs) */
  promptScopeKey: string;
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  promptTemplate: string;
  defaultVariables: Record<string, string>;
}

export interface PromptCopyFeedback {
  message: string;
  tone: ToastTone;
  allFilled: boolean;
}

const VARIABLE_REGEX = /\[([^\[\]]+)\]/g;

/**
 * Extracts unique bracketed variable names (e.g., [Topik], [Gaya Visual])
 * from a master prompt template in their first-seen order.
 */
export function extractVariables(template: string): string[] {
  const seen = new Set<string>();
  const variables: string[] = [];

  for (const match of template.matchAll(VARIABLE_REGEX)) {
    const rawName = match[1]?.trim();
    if (rawName && !seen.has(rawName)) {
      seen.add(rawName);
      variables.push(rawName);
    }
  }

  return variables;
}

/**
 * Splits a prompt template into plain text and variable tokens for
 * real-time highlighted rendering in the Master Prompt Builder.
 */
export function tokenizePrompt(
  template: string,
  values: Record<string, string>
): PromptSegment[] {
  const segments: PromptSegment[] = [];
  let lastIndex = 0;

  for (const match of template.matchAll(VARIABLE_REGEX)) {
    const matchIndex = match.index ?? 0;
    const fullMatch = match[0];
    const variableName = match[1]?.trim() ?? '';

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
  values: Record<string, string>
): string {
  return tokenizePrompt(template, values)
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
 * bracketed prompt variables have been filled.
 */
export function getPromptCopyFeedback(
  variables: string[],
  values: Record<string, string>
): PromptCopyFeedback {
  const filledCount = countFilledVariables(variables, values);
  const allFilled = variables.length === 0 || filledCount >= variables.length;

  if (allFilled) {
    return {
      message: 'Master Prompt berhasil disalin!',
      tone: 'default',
      allFilled: true,
    };
  }

  return {
    message:
      'Template mentah disalin (masih ada variabel [...] yang belum diisi)',
    tone: 'amber',
    allFilled: false,
  };
}

/**
 * Resolves the active workflow pathway (toolStack, workflowSteps, promptTemplate,
 * and merged defaultVariables) for a Guide + selected Sample.
 */
export function resolveActivePathway(
  guide: PlaybookGuide,
  sample?: GuideSample,
  selectedPathwayId?: string
): ResolvedGuideWorkflow {
  const activeSample = sample ?? guide.samples[0];
  const sampleId = activeSample?.id ?? 'default';

  const activePathway =
    guide.pathways && guide.pathways.length > 0
      ? guide.pathways.find((p) => p.id === selectedPathwayId) ??
        guide.pathways[0]
      : null;

  const toolStack = activePathway ? activePathway.toolStack : guide.toolStack;
  const workflowSteps = activePathway
    ? activePathway.workflowSteps
    : guide.workflowSteps;
  const promptTemplate =
    activePathway?.promptTemplate ??
    activeSample?.promptTemplate ??
    guide.promptTemplate;

  const mergedDefaults: Record<string, string> = {
    ...(guide.defaultVariables ?? {}),
    ...(activePathway?.defaultVariables ?? {}),
    ...(activeSample?.defaultVariables ?? {}),
  };

  return {
    activePathway,
    workflowProgressKey: activePathway
      ? `${guide.id}::${activePathway.id}`
      : guide.id,
    promptScopeKey: activePathway
      ? `${guide.id}::${sampleId}::${activePathway.id}`
      : `${guide.id}::${sampleId}`,
    toolStack,
    workflowSteps,
    promptTemplate,
    defaultVariables: mergedDefaults,
  };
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
 * Performs case-insensitive search across all pillars, sub-categories, guides,
 * samples, tools, pathways, professions, and daily utilities.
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

  const tokens = query.split(/\s+/).filter(Boolean);
  const pillarMap = new Map(pillars.map((p) => [p.id, p.title]));
  const results: GlobalSearchResult[] = [];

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

    for (const guide of category.guides) {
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

      // Find if a specific sample matches directly
      const matchedSample = guide.samples.find((sample) => {
        const sampleText = `${sample.title} ${sample.subtitle} ${sample.contextNote ?? ''}`.toLowerCase();
        return tokens.every((token) => sampleText.includes(token));
      });

      const guideHaystack = [
        categoryHaystack,
        guide.title,
        guide.subtitle,
        guide.description,
        guide.difficulty,
        ...allTools,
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

      const guideMatches = tokens.every((token) =>
        guideHaystack.includes(token)
      );

      if (guideMatches) {
        const targetSample = matchedSample ?? guide.samples[0];
        results.push({
          type: 'guide',
          id: `${category.id}:${guide.id}`,
          title: guide.title,
          subtitle: matchedSample
            ? `${matchedSample.title} · ${guide.samples.length} sampel`
            : `${guide.subtitle} · ${guide.samples.length} sampel`,
          categoryTitle: category.title,
          pillarTitle,
          subCategoryId: category.id,
          guideId: guide.id,
          sampleId: targetSample?.id,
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

    if (tokens.every((token) => utilHaystack.includes(token))) {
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

  return results;
}
