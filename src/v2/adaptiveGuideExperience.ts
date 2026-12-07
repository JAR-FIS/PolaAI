import type {
  AppLanguage,
  CategoryId,
  PlaybookGuide,
  PromptDefinition,
  PromptVariableDefinition,
  WorkflowPathway,
} from '../types/playbook';
import {
  resolvePromptOutputContract,
  type PromptFunctionalRole,
  type PromptOutputContract,
} from './promptOutputContract';

/**
 * Phase 2 Pilot Scope: strictly limited to these 4 verified guides.
 * All other 52 guides MUST fall back cleanly to 'legacy-default' (Phase 1 experience).
 */
export const PHASE2_PILOT_GUIDE_IDS = [
  'copywriting-marketing',
  'color-grading-potret-editorial',
  'reels-promosi-produk',
  'arsitektur-multi-role-vibe-coding',
] as const;

export type Phase2PilotGuideId = (typeof PHASE2_PILOT_GUIDE_IDS)[number];

export type GuideExperiencePattern =
  | 'quick-start'
  | 'guided-workflow'
  | 'legacy-default';

export type CopyFreshnessState = 'idle' | 'copied' | 'stale';

export interface AdaptiveGuideExperienceResolution {
  pattern: GuideExperiencePattern;
  isPilot: boolean;
  /** True when the guide benefits from showing workflow orientation before the form. */
  showWorkflowBeforeForm: boolean;
  /** True when the user needs to prepare/upload a source photo or image in the external AI app. */
  needsSourceAssetUpload: boolean;
  /** Concise single-sentence rationale grounded in actual prompt/pathway metadata. */
  rationaleId: string;
  rationaleEn: string;
  /** Concise material prep note shown inline ONLY when truly needed (e.g. source photo). */
  materialPrepNoteId: string | null;
  materialPrepNoteEn: string | null;
}

export interface AdaptiveClassificationInput {
  guide: PlaybookGuide;
  subCategoryId: CategoryId;
  activePrompt?: PromptDefinition | null;
  activePathway?: WorkflowPathway | null;
  outputContract?: PromptOutputContract | null;
  lang?: AppLanguage;
}

const PILOT_GUIDE_ID_SET = new Set<string>(PHASE2_PILOT_GUIDE_IDS);

export function isPhase2PilotGuide(guideId: string): boolean {
  return PILOT_GUIDE_ID_SET.has(guideId);
}

/**
 * Internal adaptive experience classifier (NEVER exposed as a user-facing mode toggle).
 * Classifies based on actual prompt, workflowMode, pathway, and output-contract characteristics —
 * never blindly by category alone.
 *
 * Non-pilot guides always return 'legacy-default' so the remaining 52 guides stay untouched.
 */
export function resolveAdaptiveGuideExperience(
  input: AdaptiveClassificationInput
): AdaptiveGuideExperienceResolution {
  const { guide, subCategoryId, activePrompt, activePathway } = input;
  const lang = input.lang ?? 'id';

  const needsSourceAssetUpload =
    subCategoryId === 'edit-photo' ||
    subCategoryId === 'upgrade-photo' ||
    subCategoryId === 'poster-selling';

  if (!isPhase2PilotGuide(guide.id)) {
    return {
      pattern: 'legacy-default',
      isPilot: false,
      showWorkflowBeforeForm: true,
      needsSourceAssetUpload,
      rationaleId: 'Panduan di luar pilot Phase 2 — mempertahankan tampilan standar Phase 1.',
      rationaleEn: 'Guide outside Phase 2 pilot scope — preserving Phase 1 standard view.',
      materialPrepNoteId: null,
      materialPrepNoteEn: null,
    };
  }

  const effectiveWorkflowMode = guide.workflowMode ?? 'single-agent';
  const hasMultiplePathways = Boolean(guide.pathways && guide.pathways.length > 1);
  const promptForContract = activePrompt ?? guide.prompts[0] ?? null;
  const contract =
    input.outputContract ??
    (promptForContract
      ? resolvePromptOutputContract(
          guide,
          subCategoryId,
          promptForContract,
          lang,
          activePathway ?? null
        )
      : null);

  const hasComplexPlanningHandoff =
    effectiveWorkflowMode === 'multi-role' ||
    hasMultiplePathways ||
    contract?.deliverableType === 'planning-blueprint';

  if (hasComplexPlanningHandoff) {
    return {
      pattern: 'guided-workflow',
      isPilot: true,
      showWorkflowBeforeForm: true,
      needsSourceAssetUpload,
      rationaleId: hasMultiplePathways
        ? 'Memiliki 2 tahap AI (merencanakan → mengerjakan), pilihan cara kerja dengan setup berbeda, dan titik persetujuan sebelum eksekusi.'
        : 'Memiliki kolaborasi 2 AI (perencanaan & arsitektur → persetujuan → eksekusi) serta catatan keamanan yang perlu dipahami sebelum mulai.',
      rationaleEn: hasMultiplePathways
        ? 'Involves a 2-stage AI workflow (plan → execute), distinct workflow pathways with different setup needs, and an approval checkpoint.'
        : 'Involves a 2-AI workflow (planning & architecture → approval → execution) and essential security checks before starting.',
      materialPrepNoteId: null,
      materialPrepNoteEn: null,
    };
  }

  // Quick Start: single-agent direct task with no multi-pathway setup or architectural approval gates
  return {
    pattern: 'quick-start',
    isPilot: true,
    showWorkflowBeforeForm: false,
    needsSourceAssetUpload,
    rationaleId: needsSourceAssetUpload
      ? 'Instruksi 1 AI mandiri untuk berbagai skenario edit foto — pengguna bisa langsung memilih skenario, mengisi kebutuhan singkat, dan menyalin instruksi.'
      : 'Instruksi 1 AI langsung menghasilkan draf siap pakai tanpa tahapan teknis atau handoff lintas AI.',
    rationaleEn: needsSourceAssetUpload
      ? 'Independent single-AI photo-editing presets — users can pick a scenario, fill short needs, and copy the instruction immediately.'
      : 'Direct single-AI drafting with no multi-stage technical setup or cross-AI handoff.',
    materialPrepNoteId: needsSourceAssetUpload
      ? 'Siapkan foto aslimu untuk diunggah langsung saat menjalankan instruksi di aplikasi AI eksternal.'
      : null,
    materialPrepNoteEn: needsSourceAssetUpload
      ? 'Keep your original photo ready to upload directly inside your external AI app.'
      : null,
  };
}

export interface PartitionedVariables {
  coreVariables: PromptVariableDefinition[];
  optionalVariables: PromptVariableDefinition[];
}

const OPTIONAL_LABEL_PATTERN = /\((opsional|optional)\)|\bopsional\b|\boptional\b/i;

/**
 * Partitions visible variable definitions strictly by verified optionality:
 * - Required / core fields ALWAYS stay directly visible in the main form (NEVER arbitrarily capped).
 * - Only genuinely optional fields (`required === false` or explicitly marked `(Opsional)` / `(Optional)`)
 *   may be grouped into the collapsible "Informasi Tambahan (Opsional)" section.
 */
export function partitionVariablesByOptionality(
  variableDefinitions: PromptVariableDefinition[]
): PartitionedVariables {
  const coreVariables: PromptVariableDefinition[] = [];
  const optionalVariables: PromptVariableDefinition[] = [];

  for (const varDef of variableDefinitions) {
    const isExplicitlyOptional =
      varDef.required === false ||
      OPTIONAL_LABEL_PATTERN.test(varDef.name) ||
      Boolean(varDef.label && OPTIONAL_LABEL_PATTERN.test(varDef.label));

    if (isExplicitlyOptional) {
      optionalVariables.push(varDef);
    } else {
      coreVariables.push(varDef);
    }
  }

  return { coreVariables, optionalVariables };
}

export interface PromptRoleBadgeMeta {
  role: PromptFunctionalRole;
  label: string;
  whenToUse: string;
  tone: 'primary' | 'secondary' | 'shortcut' | 'revision' | 'alternative';
}

/**
 * Resolves honest, plain-language role badges for each instruction in the selector
 * using verified Output Contract metadata (`kickoff`, `supplementary`, `alternative`, `revision`, `shortcut`).
 */
export function resolvePromptRoleBadge(
  guide: PlaybookGuide | null | undefined,
  subCategoryId: CategoryId | undefined,
  prompt: PromptDefinition,
  lang: AppLanguage,
  activePathway?: WorkflowPathway | null
): PromptRoleBadgeMeta {
  const contract =
    guide && subCategoryId
      ? resolvePromptOutputContract(
          guide,
          subCategoryId,
          prompt,
          lang,
          activePathway ?? null
        )
      : null;

  const role: PromptFunctionalRole =
    contract?.promptFunction ??
    (prompt.kind === 'kickoff' ? 'kickoff' : 'supplementary');

  switch (role) {
    case 'kickoff':
      return {
        role,
        label: lang === 'en' ? 'Initial Instruction' : 'Instruksi Awal',
        whenToUse:
          lang === 'en'
            ? 'Start here if this is your first step in this guide.'
            : 'Mulai dari sini jika ini langkah pertamamu pada panduan ini.',
        tone: 'primary',
      };
    case 'alternative':
      return {
        role,
        label: lang === 'en' ? 'Alternative' : 'Alternatif',
        whenToUse:
          lang === 'en'
            ? 'Use instead of the initial instruction when this angle fits your goal better.'
            : 'Gunakan sebagai pilihan pengganti jika pendekatan ini lebih cocok dengan kebutuhanmu.',
        tone: 'alternative',
      };
    case 'revision':
      return {
        role,
        label: lang === 'en' ? 'Revision & Review' : 'Revisi & Audit',
        whenToUse:
          lang === 'en'
            ? 'Use when you already have a draft, plan, or output that needs checking or improvement.'
            : 'Gunakan saat kamu sudah punya draf, rencana, atau hasil awal yang perlu diperiksa atau diperbaiki.',
        tone: 'revision',
      };
    case 'shortcut':
      return {
        role,
        label: lang === 'en' ? 'Visual Shortcut' : 'Pintasan Visual',
        whenToUse:
          lang === 'en'
            ? 'Use when you want this specific camera angle or visual effect.'
            : 'Gunakan saat kamu menginginkan sudut kamera atau efek visual khusus ini.',
        tone: 'shortcut',
      };
    default:
      return {
        role: 'supplementary',
        label: lang === 'en' ? 'Additional Instruction' : 'Instruksi Tambahan',
        whenToUse:
          lang === 'en'
            ? 'Use when your specific scenario matches this purpose (no need to run every instruction).'
            : 'Gunakan jika skenario spesifikmu sesuai tujuan ini (tidak perlu menjalankan semua instruksi).',
        tone: 'secondary',
      };
  }
}

/**
 * Pure state resolver for clipboard freshness.
 * Ensures the UI NEVER falsely shows "Instruksi berhasil disalin" after the user
 * edits variables, switches prompt, switches pathway, or switches language.
 */
export function resolveCopyFreshnessState(
  lastCopiedPrompt: string | null,
  currentCompiledPrompt: string
): CopyFreshnessState {
  if (lastCopiedPrompt === null) {
    return 'idle';
  }
  return lastCopiedPrompt === currentCompiledPrompt ? 'copied' : 'stale';
}
