import type {
  AppLanguage,
  PlaybookGuide,
  PromptDefinition,
  WorkspaceTab,
} from '../types/playbook';
import type { PromptOutputContract } from './promptOutputContract';

export type StageNavigationReason =
  | 'tab-click'
  | 'next-button'
  | 'back-button'
  | 'cta-start-prompt'
  | 'cta-learn-workflow'
  | 'shortcut-deeplink'
  | 'sample-apply'
  | 'url-deeplink'
  | 'variable-change'
  | 'prompt-switch';

export const GUIDE_STAGE_HEADING_IDS: Record<WorkspaceTab, string> = {
  workflow: 'v2-stage-heading-workflow',
  prompt: 'v2-stage-heading-prompt',
  cautions: 'v2-stage-heading-cautions',
};

export const GUIDE_COMPLETE_HEADING_IDS: Record<WorkspaceTab, string> = {
  workflow: 'v2-complete-heading-workflow',
  prompt: 'v2-complete-heading-prompt',
  cautions: 'v2-complete-heading-cautions',
};

export const DEFAULT_STICKY_HEADER_HEIGHT = 64;
export const DEFAULT_STICKY_STAGE_NAV_HEIGHT = 56;
export const DEFAULT_STAGE_SCROLL_GAP = 16;

/**
 * Determines whether a given navigation reason should scroll the viewport
 * to the stage heading. Editing form fields or typing variables must NEVER
 * trigger automatic scroll jumps.
 */
export function shouldAutoScrollForReason(
  reason: StageNavigationReason
): boolean {
  switch (reason) {
    case 'variable-change':
    case 'prompt-switch':
      return false;
    case 'tab-click':
    case 'next-button':
    case 'back-button':
    case 'cta-start-prompt':
    case 'cta-learn-workflow':
    case 'shortcut-deeplink':
    case 'sample-apply':
    case 'url-deeplink':
      return true;
  }
}

/**
 * Resolves whether an incoming guide route contains an explicit deep-link
 * target stage (e.g. `?prompt=...` from Pintasan AI or `?tab=cautions`).
 * Returns null for a fresh guide open so the user starts cleanly at the intro.
 */
export function resolveInitialDeepLinkStage(params: {
  promptId?: string;
  tab?: WorkspaceTab;
}): WorkspaceTab | null {
  if (params.promptId) return 'prompt';
  if (params.tab === 'prompt' || params.tab === 'cautions') return params.tab;
  return null;
}

/**
 * Pure calculation for target vertical scroll offset so the stage heading
 * lands cleanly right below sticky navigation bars without clipping or jumping to top: 0.
 */
export function computeStageScrollTop(params: {
  elementTop: number;
  currentScrollY: number;
  stickyHeaderHeight: number;
  stickyStageNavHeight: number;
  extraBreathingGap?: number;
}): number {
  const gap = params.extraBreathingGap ?? DEFAULT_STAGE_SCROLL_GAP;
  const rawTop =
    params.elementTop +
    params.currentScrollY -
    params.stickyHeaderHeight -
    params.stickyStageNavHeight -
    gap;
  return Math.max(0, Math.round(rawTop));
}

export function resolveScrollBehavior(
  prefersReducedMotion: boolean
): ScrollBehavior {
  return prefersReducedMotion ? 'auto' : 'smooth';
}

/**
 * DOM helper: waits for layout paint (double rAF), measures live sticky header
 * and stage navigation heights, scrolls cleanly to the target heading, and moves
 * programmatic focus to that heading without triggering browser scroll-into-view jumps.
 */
export function scrollToAndFocusGuideTarget(
  targetElementId: string,
  reason: StageNavigationReason
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (!shouldAutoScrollForReason(reason)) return;

  const run = () => {
    const target = document.getElementById(targetElementId);
    if (!target) return;

    const headerEl = document.querySelector<HTMLElement>(
      'header.sticky, [data-v2-sticky-header="true"]'
    );
    const stageNavEl = document.querySelector<HTMLElement>(
      '[data-v2-sticky-stage-nav="true"]'
    );

    const stickyHeaderHeight = headerEl
      ? Math.round(headerEl.getBoundingClientRect().height)
      : DEFAULT_STICKY_HEADER_HEIGHT;
    const stickyStageNavHeight = stageNavEl
      ? Math.round(stageNavEl.getBoundingClientRect().height)
      : 0;

    const rect = target.getBoundingClientRect();
    const targetScrollTop = computeStageScrollTop({
      elementTop: rect.top,
      currentScrollY: window.scrollY,
      stickyHeaderHeight,
      stickyStageNavHeight,
      extraBreathingGap: DEFAULT_STAGE_SCROLL_GAP,
    });

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: targetScrollTop,
      behavior: resolveScrollBehavior(prefersReducedMotion),
    });

    try {
      target.focus({ preventScroll: true });
    } catch {
      target.focus();
    }
  };

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(run);
  });
}

export interface PreActionEssentials {
  /** Critical security, privacy, credential, or factual guardrail visible before action. */
  securityCaution: string | null;
  /** Concise list of required source materials/prerequisites from existing guide data. */
  requiredMaterials: string[];
  /** Whether selecting a tool pathway changes workflow & instructions. */
  hasPathwaySelection: boolean;
  /** Short reminder when the active prompt produces text/brief that needs an external follow-up tool. */
  directOutputShortHint: string;
}

const CRITICAL_CAUTION_REGEX =
  /(api key|token|password|rahasia|kredensial|privasi|data sensitif|botfather|izin akses|izin sharing|watermark|hak cipta|identitas wajah|data pribadi|medis|hukum|fakta historis|perkiraan|kunci jawaban|disclosure|afiliasi)/i;

/**
 * Extracts mandatory pre-action warnings and source material notes strictly from
 * existing guide metadata & CR-11 Output Contract so beginners never miss
 * required prerequisites or security cautions in Action-First mode.
 */
export function extractPreActionEssentials(
  guide: PlaybookGuide,
  translatedGuide: {
    prerequisites: string[];
    cautions: string[];
  },
  _activePrompt: PromptDefinition,
  contract: PromptOutputContract,
  _lang: AppLanguage
): PreActionEssentials {
  const securityCaution =
    translatedGuide.cautions.find((item) => CRITICAL_CAUTION_REGEX.test(item)) ??
    null;

  const requiredMaterials = translatedGuide.prerequisites
    .filter((item) => item.trim().length > 0)
    .slice(0, 3);

  return {
    securityCaution,
    requiredMaterials,
    hasPathwaySelection: Boolean(guide.pathways && guide.pathways.length >= 2),
    directOutputShortHint: contract.expectedOutput,
  };
}
