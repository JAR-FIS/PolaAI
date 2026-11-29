export interface InlineToken {
  type: 'text' | 'code';
  content: string;
}

export type ToolBadgeIconKey =
  | 'sparkles'
  | 'film'
  | 'music'
  | 'scissors'
  | 'sliders'
  | 'book'
  | 'bot'
  | 'code'
  | 'table'
  | 'palette'
  | 'layers';

export interface ToolBadgeStyle {
  iconKey: ToolBadgeIconKey;
  badgeClass: string;
}

export interface StepProgressSummary {
  completedCount: number;
  totalCount: number;
  percentage: number;
}

const BACKTICK_REGEX = /`([^`]+)`/g;

/**
 * Splits prose containing inline backtick tokens (e.g. `"[Intro]"`) into
 * structured text and code segments so raw backticks never leak into the UI.
 */
export function parseInlineCodeTokens(text: string): InlineToken[] {
  if (!text) return [];
  const tokens: InlineToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(BACKTICK_REGEX)) {
    const matchIndex = match.index ?? 0;
    const rawCode = match[1] ?? '';

    if (matchIndex > lastIndex) {
      tokens.push({
        type: 'text',
        content: text.slice(lastIndex, matchIndex),
      });
    }

    if (rawCode.length > 0) {
      tokens.push({
        type: 'code',
        content: rawCode,
      });
    }

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    tokens.push({
      type: 'text',
      content: text.slice(lastIndex),
    });
  }

  return tokens;
}

/**
 * Returns tasteful, distinct soft pastel pill styles and semantic icons
 * based on the AI/application tool mentioned in a workflow step.
 */
export function getToolBadgeStyle(toolName: string): ToolBadgeStyle {
  const lower = toolName.toLowerCase();

  if (lower.includes('notebooklm')) {
    return {
      iconKey: 'book',
      badgeClass:
        'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    };
  }

  if (lower.includes('flow music') || lower.includes('musik') || lower.includes('audio')) {
    return {
      iconKey: 'music',
      badgeClass:
        'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
    };
  }

  if (lower.includes('google flow') || lower.includes('veo') || lower.includes('youtube')) {
    return {
      iconKey: 'film',
      badgeClass:
        'bg-purple-50 text-purple-700 border-purple-200/80 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30',
    };
  }

  if (lower.includes('capcut') || lower.includes('premiere')) {
    return {
      iconKey: 'scissors',
      badgeClass:
        'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    };
  }

  if (
    lower.includes('audacity') ||
    lower.includes('lightroom') ||
    lower.includes('photoshop') ||
    lower.includes('upscaler') ||
    lower.includes('magnific') ||
    lower.includes('topaz')
  ) {
    return {
      iconKey: 'sliders',
      badgeClass:
        'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    };
  }

  if (
    lower.includes('claude') ||
    lower.includes('gpt') ||
    lower.includes('ai agent') ||
    lower.includes('remotion')
  ) {
    return {
      iconKey: 'bot',
      badgeClass:
        'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    };
  }

  if (
    lower.includes('vs code') ||
    lower.includes('antigravity') ||
    lower.includes('codex') ||
    lower.includes('cursor') ||
    lower.includes('github') ||
    lower.includes('vercel') ||
    lower.includes('v0') ||
    lower.includes('lovable')
  ) {
    return {
      iconKey: 'code',
      badgeClass:
        'bg-slate-100 text-slate-700 border-slate-200/90 dark:bg-slate-700/35 dark:text-slate-200 dark:border-slate-600/40',
    };
  }

  if (
    lower.includes('excel') ||
    lower.includes('sheets') ||
    lower.includes('notion')
  ) {
    return {
      iconKey: 'table',
      badgeClass:
        'bg-teal-50 text-teal-700 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
    };
  }

  if (
    lower.includes('canva') ||
    lower.includes('figma') ||
    lower.includes('stitch') ||
    lower.includes('imagen') ||
    lower.includes('midjourney') ||
    lower.includes('slides') ||
    lower.includes('gamma')
  ) {
    return {
      iconKey: 'palette',
      badgeClass:
        'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/80 dark:bg-fuchsia-500/15 dark:text-fuchsia-300 dark:border-fuchsia-500/30',
    };
  }

  if (lower.includes('gemini')) {
    return {
      iconKey: 'sparkles',
      badgeClass:
        'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    };
  }

  return {
    iconKey: 'layers',
    badgeClass:
      'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  };
}

/**
 * Computes normalized step completion counts and percentage for the
 * interactive workflow progress indicator.
 */
export function computeStepProgress(
  totalCount: number,
  completedStepNumbers: number[]
): StepProgressSummary {
  if (totalCount <= 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const uniqueValid = new Set(
    completedStepNumbers.filter((n) => n >= 1 && n <= totalCount)
  );
  const completedCount = uniqueValid.size;
  const percentage = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}
