import type {
  AppLanguage,
  PromptVariableDefinition,
  WorkspaceTab,
} from '../types/playbook';

/**
 * PolaAI v2.1 — Unified Master Prompt Workspace Pilot Scope (Part A)
 *
 * Strictly limited to 4 pilot guides pending Owner UAT:
 * 1. reels-promosi-produk (existing multi-pathway Motion Graphic)
 * 2. copywriting-marketing (existing multi-prompt 13-template Copywriting)
 * 3. presentasi-slide-powerpoint (new General Presentations & PowerPoint)
 * 4. desain-poster-acara-undangan (new Event Poster & Invitation Design)
 *
 * All other 54 existing guides MUST remain on the approved existing V2GuideDetailView.
 */
export const UNIFIED_WORKSPACE_PILOT_GUIDE_IDS = [
  'reels-promosi-produk',
  'copywriting-marketing',
  'presentasi-slide-powerpoint',
  'desain-poster-acara-undangan',
] as const;

export type UnifiedWorkspacePilotGuideId =
  (typeof UNIFIED_WORKSPACE_PILOT_GUIDE_IDS)[number];

const UNIFIED_PILOT_SET = new Set<string>(UNIFIED_WORKSPACE_PILOT_GUIDE_IDS);

export function isUnifiedWorkspacePilotGuide(guideId: string): boolean {
  return UNIFIED_PILOT_SET.has(guideId);
}

export type UnifiedDeepLinkSection = 'prompt' | 'help' | 'review';

/**
 * Backward-compatible deep-link target mapper for Unified Workspace pilot guides.
 * Keeps `?tab=workflow`, `?tab=prompt`, `?tab=cautions`, and `?prompt=...` functional
 * on the single-page Unified Workspace without reintroducing legacy stage tabs.
 */
export function resolveUnifiedDeepLinkTarget(
  tab?: WorkspaceTab,
  promptId?: string
): UnifiedDeepLinkSection {
  if (promptId) return 'prompt';
  if (tab === 'cautions') return 'review';
  if (tab === 'workflow') return 'help';
  return 'prompt';
}

const OPTIONAL_OR_CONDITIONAL_NAME_PATTERN =
  /\((opsional|optional|jika relevan|if applicable)\)|\bopsional\b|\boptional\b/i;

/**
 * Identifies genuinely mandatory (required) variables only.
 * Optional fields, conditional "(Jika Relevan)" fields, and Creative Design Preferences
 * are NEVER treated as missing required fields or errors.
 */
export function isVariableStrictlyRequired(
  varDef: PromptVariableDefinition
): boolean {
  if (varDef.isDesignPreference) return false;
  if (varDef.required === false) return false;
  if (OPTIONAL_OR_CONDITIONAL_NAME_PATTERN.test(varDef.name)) return false;
  if (varDef.label && OPTIONAL_OR_CONDITIONAL_NAME_PATTERN.test(varDef.label)) {
    return false;
  }
  return true;
}

export function getMissingRequiredVariableNames(
  variableDefinitions: PromptVariableDefinition[],
  values: Record<string, string>
): string[] {
  return variableDefinitions
    .filter((v) => isVariableStrictlyRequired(v))
    .filter((v) => !(values[v.name] ?? '').trim())
    .map((v) => v.name);
}

/**
 * Honest, concise 1-line requirement notes for the 3 Motion Graphic pathways (A3).
 * Never claims Google Gemini Neon is always easiest, free, or available on every account.
 */
export function getMotionPathwayRequirementNote(
  pathwayId: string,
  lang: AppLanguage
): { badge?: string; requirement: string } | null {
  switch (pathwayId) {
    case 'google-gemini-neon':
      return {
        badge: lang === 'en' ? 'Default' : 'Utama',
        requirement:
          lang === 'en'
            ? 'Requires a Google Gemini account with Gemini Neon feature access (availability varies by account/rollout).'
            : 'Perlu akun Google Gemini yang sudah memiliki akses fitur Gemini Neon (ketersediaan dapat berbeda antar akun).',
      };
    case 'ai-video-generator':
      return {
        badge: lang === 'en' ? 'Alternative' : 'Alternatif',
        requirement:
          lang === 'en'
            ? 'Alternative when Gemini Neon is unavailable; runs in external AI video apps (Flow/Veo, Runway, Kling) per 5–8s clip.'
            : 'Alternatif jika Gemini Neon belum tersedia di akunmu; dijalankan di aplikasi AI video eksternal per klip 5–8 detik.',
      };
    case 'claude-code-remotion':
      return {
        badge: lang === 'en' ? 'Technical' : 'Teknis',
        requirement:
          lang === 'en'
            ? 'Requires desktop/laptop, Node.js, local Remotion setup, and Claude Code for exact code-based MP4 rendering.'
            : 'Perlu komputer/laptop, Node.js, proyek Remotion lokal, dan Claude Code untuk render MP4 presisi berbasis kode.',
      };
    default:
      return null;
  }
}
