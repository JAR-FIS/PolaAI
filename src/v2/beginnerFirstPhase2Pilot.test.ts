import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import { resolveGuidePromptContext } from '../utils/promptParser';
import { composeMasterPromptFinal } from '../utils/collaborationProtocol';
import {
  PHASE2_PILOT_GUIDE_IDS,
  isPhase2PilotGuide,
  partitionVariablesByOptionality,
  resolveAdaptiveGuideExperience,
  resolveCopyFreshnessState,
  resolvePromptRoleBadge,
} from './adaptiveGuideExperience';
import { groupPromptsByVerifiedUsage } from './phase2Helpers';
import { resolvePromptOutputContract } from './promptOutputContract';
import { resolveGuideVisualWorkflow } from './workflowVisualMapping';
import {
  getExternalAiLinksForDomain,
  getPostCopySteps,
} from '../components/PostCopyNextSteps';

function findGuide(subCategoryId: string, guideId: string) {
  const category = PLAYBOOK_CATEGORIES.find((c) => c.id === subCategoryId);
  assert.ok(category, `Category ${subCategoryId} must exist`);
  const guide = category.guides.find((g) => g.id === guideId);
  assert.ok(guide, `Guide ${guideId} must exist`);
  return { category, guide };
}

test('Phase 2 Baseline & Phase 3A Rollout Scope: preserves 4 pilot baseline markers and activates adaptive patterns across all 56 guides', () => {
  assert.equal(PHASE2_PILOT_GUIDE_IDS.length, 4);

  let pilotCount = 0;
  let rolledOutCount = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      const res = resolveAdaptiveGuideExperience({
        guide,
        subCategoryId: cat.id,
        activePrompt: guide.prompts[0],
        activePathway: guide.pathways?.[0] ?? null,
        lang: 'id',
      });

      assert.ok(
        res.pattern === 'quick-start' || res.pattern === 'guided-workflow',
        `Guide ${guide.id} must resolve to an adaptive experience pattern`
      );

      if (isPhase2PilotGuide(guide.id)) {
        pilotCount += 1;
        assert.equal(res.isPilot, true);
      } else {
        rolledOutCount += 1;
        assert.equal(res.isPilot, false);
      }
    }
  }

  assert.equal(pilotCount, 4);
  assert.equal(rolledOutCount, 54);
});

test('Phase 2 Adaptive Classification: Quick Start vs Guided Workflow matches actual prompt & pathway metadata', () => {
  // 1. copywriting-marketing -> Quick Start (direct single-AI drafting)
  const copy = findGuide('copywriting-komunikasi', 'copywriting-marketing');
  const copyRes = resolveAdaptiveGuideExperience({
    guide: copy.guide,
    subCategoryId: copy.category.id,
    activePrompt: copy.guide.prompts[0],
    lang: 'id',
  });
  assert.equal(copyRes.pattern, 'quick-start');
  assert.equal(copyRes.showWorkflowBeforeForm, false);
  assert.equal(copyRes.needsSourceAssetUpload, false);
  assert.equal(copyRes.materialPrepNoteId, null);

  // 2. color-grading-potret-editorial -> Quick Start with concise photo-upload prep note
  const photo = findGuide('edit-photo', 'color-grading-potret-editorial');
  const photoRes = resolveAdaptiveGuideExperience({
    guide: photo.guide,
    subCategoryId: photo.category.id,
    activePrompt: photo.guide.prompts[0],
    lang: 'id',
  });
  assert.equal(photoRes.pattern, 'quick-start');
  assert.equal(photoRes.showWorkflowBeforeForm, false);
  assert.equal(photoRes.needsSourceAssetUpload, true);
  assert.ok(
    photoRes.materialPrepNoteId && photoRes.materialPrepNoteId.includes('foto')
  );

  // 3. reels-promosi-produk -> Guided Workflow across all 3 pathways
  const motion = findGuide('video-motion-graphic', 'reels-promosi-produk');
  assert.equal(motion.guide.pathways?.length, 3);
  for (const pw of motion.guide.pathways ?? []) {
    const motionRes = resolveAdaptiveGuideExperience({
      guide: motion.guide,
      subCategoryId: motion.category.id,
      activePrompt: motion.guide.prompts[0],
      activePathway: pw,
      lang: 'id',
    });
    assert.equal(motionRes.pattern, 'guided-workflow');
    assert.equal(motionRes.showWorkflowBeforeForm, true);
  }

  // 4. arsitektur-multi-role-vibe-coding -> Guided Workflow
  const vibe = findGuide(
    'vibe-coding-fullstack',
    'arsitektur-multi-role-vibe-coding'
  );
  const vibeRes = resolveAdaptiveGuideExperience({
    guide: vibe.guide,
    subCategoryId: vibe.category.id,
    activePrompt: vibe.guide.prompts[0],
    lang: 'id',
  });
  assert.equal(vibeRes.pattern, 'guided-workflow');
  assert.equal(vibeRes.showWorkflowBeforeForm, true);
});

test('Phase 2 Form Optionality: never caps required fields and only collapses genuinely optional fields', () => {
  // Motion Graphic kickoff has 7 required + 3 genuinely optional "(Opsional)" fields
  const motion = findGuide('video-motion-graphic', 'reels-promosi-produk');
  const motionCtx = resolveGuidePromptContext(
    motion.guide,
    'claude-code-remotion',
    'reels-promosi-produk-kickoff'
  );
  const motionPart = partitionVariablesByOptionality(motionCtx.variableDefinitions);
  assert.equal(motionPart.coreVariables.length, 7);
  assert.equal(motionPart.optionalVariables.length, 3);
  assert.ok(
    motionPart.optionalVariables.every((v) => /opsional/i.test(v.name))
  );

  // Copywriting kickoff has 5 required fields -> ALL 5 stay directly visible (never capped to 3)
  const copy = findGuide('copywriting-komunikasi', 'copywriting-marketing');
  const copyCtx = resolveGuidePromptContext(copy.guide);
  const copyPart = partitionVariablesByOptionality(copyCtx.variableDefinitions);
  assert.equal(copyPart.coreVariables.length, 5);
  assert.equal(copyPart.optionalVariables.length, 0);

  // Edit Photo kickoff has 4 required fields -> ALL 4 stay directly visible
  const photo = findGuide('edit-photo', 'color-grading-potret-editorial');
  const photoCtx = resolveGuidePromptContext(photo.guide);
  const photoPart = partitionVariablesByOptionality(photoCtx.variableDefinitions);
  assert.equal(photoPart.coreVariables.length, 4);
  assert.equal(photoPart.optionalVariables.length, 0);

  // Vibe Coding kickoff has 7 required fields -> ALL 7 stay directly visible
  const vibe = findGuide(
    'vibe-coding-fullstack',
    'arsitektur-multi-role-vibe-coding'
  );
  const vibeCtx = resolveGuidePromptContext(vibe.guide);
  const vibePart = partitionVariablesByOptionality(vibeCtx.variableDefinitions);
  assert.equal(vibePart.coreVariables.length, 7);
  assert.equal(vibePart.optionalVariables.length, 0);
});

test('Phase 2 Instruction Selector: distinguishes Kickoff, Tambahan, Alternatif, Revisi & Pintasan Visual and preserves all 19 Edit Photo prompts', () => {
  const photo = findGuide('edit-photo', 'color-grading-potret-editorial');
  assert.equal(photo.guide.prompts.length, 19);

  const grouped = groupPromptsByVerifiedUsage(photo.guide.prompts);
  const totalGrouped = grouped.groups.reduce((s, g) => s + g.prompts.length, 0);
  assert.equal(totalGrouped, 19);
  assert.ok(grouped.groups.some((g) => g.id === 'kickoff' && g.prompts.length === 1));
  assert.ok(
    grouped.groups.some((g) => g.id === 'visual-shortcut' && g.prompts.length === 9)
  );
  assert.ok(
    grouped.groups.some((g) => g.id === 'additional' && g.prompts.length === 9)
  );

  // Check verified functional roles across the 4 pilots
  const vibe = findGuide(
    'vibe-coding-fullstack',
    'arsitektur-multi-role-vibe-coding'
  );
  const kickoffBadge = resolvePromptRoleBadge(
    vibe.guide,
    vibe.category.id,
    vibe.guide.prompts.find((p) => p.id === 'vibe-kickoff-agent-a')!,
    'id'
  );
  const revisionBadge = resolvePromptRoleBadge(
    vibe.guide,
    vibe.category.id,
    vibe.guide.prompts.find((p) => p.id === 'vibe-audit-prd-gap')!,
    'id'
  );
  const suppBadge = resolvePromptRoleBadge(
    vibe.guide,
    vibe.category.id,
    vibe.guide.prompts.find((p) => p.id === 'mp12-python-csv')!,
    'id'
  );
  assert.equal(kickoffBadge.label, 'Instruksi Awal');
  assert.equal(revisionBadge.label, 'Revisi & Audit');
  assert.equal(suppBadge.label, 'Instruksi Tambahan');

  const motion = findGuide('video-motion-graphic', 'reels-promosi-produk');
  const altBadge = resolvePromptRoleBadge(
    motion.guide,
    motion.category.id,
    motion.guide.prompts.find((p) => p.id === 'mp12-reels-edukasi')!,
    'id'
  );
  assert.equal(altBadge.label, 'Alternatif');

  const shortcutBadge = resolvePromptRoleBadge(
    photo.guide,
    photo.category.id,
    photo.guide.prompts.find((p) => p.id === 'mp13-cheat-throughobject')!,
    'id'
  );
  assert.equal(shortcutBadge.label, 'Pintasan Visual');
});

test('Phase 2 Stale-Copy State & Single Post-Copy Flow: tracks clipboard freshness and enforces planning-first guidance on Motion Graphic & Vibe Coding', () => {
  // Stale-copy state machine
  assert.equal(resolveCopyFreshnessState(null, 'Prompt v1'), 'idle');
  assert.equal(resolveCopyFreshnessState('Prompt v1', 'Prompt v1'), 'copied');
  assert.equal(resolveCopyFreshnessState('Prompt v1', 'Prompt v2'), 'stale');

  // Motion Graphic planning prompt MUST guide to AI untuk merencanakan first, then pathway-accurate executor
  const motion = findGuide('video-motion-graphic', 'reels-promosi-produk');
  const remotionPw = motion.guide.pathways!.find(
    (p) => p.id === 'claude-code-remotion'
  )!;
  const remotionContract = resolvePromptOutputContract(
    motion.guide,
    motion.category.id,
    motion.guide.prompts[0],
    'id',
    remotionPw
  );
  const remotionSteps = getPostCopySteps(
    'video',
    'multi-role',
    'id',
    false,
    'claude-code-remotion',
    remotionContract
  );
  assert.ok(remotionSteps[0].includes('AI untuk merencanakan'));
  assert.ok(remotionSteps[1].includes('klarifikasi'));
  assert.ok(remotionSteps[3].includes('Claude Code + Remotion'));

  // Pathway-specific external AI links
  const remotionLinks = getExternalAiLinksForDomain(
    'video',
    'multi-role',
    'claude-code-remotion'
  );
  assert.ok(remotionLinks.some((l) => l.id === 'remotion' && l.stage === 'executor'));
  assert.ok(!remotionLinks.some((l) => l.id === 'google-flow'));

  const aiVideoLinks = getExternalAiLinksForDomain(
    'video',
    'multi-role',
    'ai-video-generator'
  );
  assert.ok(aiVideoLinks.some((l) => l.id === 'google-flow' && l.stage === 'executor'));
  assert.ok(!aiVideoLinks.some((l) => l.id === 'remotion'));

  // Verify single PostCopyNextSteps.tsx contains continuity actions & zero window.open auto-launch
  const postCopySrc = readFileSync(
    resolve(process.cwd(), 'src/components/PostCopyNextSteps.tsx'),
    'utf8'
  );
  assert.ok(postCopySrc.includes('data-testid="post-copy-clarification-note"'));
  assert.ok(postCopySrc.includes('data-testid="post-copy-stale-banner"'));
  assert.ok(postCopySrc.includes('data-testid="post-copy-recopy-btn"'));
  assert.ok(postCopySrc.includes('data-testid="post-copy-review-btn"'));
  assert.ok(postCopySrc.includes('data-testid="post-copy-back-to-form-btn"'));
  assert.ok(!postCopySrc.includes('window.open'));
});

test('Phase 2 Guardrails: Collaboration Protocol appears exactly once, diagram guardrail preserved, and no user-facing mode switcher exists', () => {
  const pilotPairs = [
    ['copywriting-komunikasi', 'copywriting-marketing'],
    ['edit-photo', 'color-grading-potret-editorial'],
    ['video-motion-graphic', 'reels-promosi-produk'],
    ['vibe-coding-fullstack', 'arsitektur-multi-role-vibe-coding'],
  ] as const;

  for (const [subId, guideId] of pilotPairs) {
    const { guide } = findGuide(subId, guideId);
    const ctx = resolveGuidePromptContext(guide, guide.pathways?.[0]?.id);
    const { compiledPrompt } = composeMasterPromptFinal(ctx.promptTemplate, {}, {
      allowedVariables: ctx.variableDefinitions.map((v) => v.name),
      lang: 'id',
    });
    const matches = compiledPrompt.match(/PEDOMAN INSTRUKSI KERJA/g) ?? [];
    assert.equal(
      matches.length,
      1,
      `Work Instruction Guidelines must appear exactly once on ${guideId}`
    );
    assert.equal(
      compiledPrompt.includes('PEDOMAN KOLABORASI DENGAN AI'),
      false,
      `Legacy heading must not appear on ${guideId}`
    );
  }

  // Diagram guardrail still strictly enforced on reels-promosi-produk
  const motion = findGuide('video-motion-graphic', 'reels-promosi-produk');
  const remotionVisual = resolveGuideVisualWorkflow(
    motion.guide,
    motion.category,
    'id',
    motion.guide.pathways!.find((p) => p.id === 'claude-code-remotion')!
  );
  assert.equal(remotionVisual.showPosterCta, false);
  assert.equal(remotionVisual.poster, null);

  const neonVisual = resolveGuideVisualWorkflow(
    motion.guide,
    motion.category,
    'id',
    motion.guide.pathways!.find((p) => p.id === 'google-gemini-neon')!
  );
  assert.equal(neonVisual.showPosterCta, true);
  assert.equal(neonVisual.poster?.id, 'A');

  // Ensure V2GuideDetailView has NO user-facing Quick Start / Guided Workflow mode toggle
  const detailSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2GuideDetailView.tsx'),
    'utf8'
  );
  assert.ok(!detailSrc.includes('Quick Start Mode'));
  assert.ok(!detailSrc.includes('Guided Workflow Mode'));
  assert.ok(!detailSrc.includes('Pilih Mode Pengalaman'));
});
