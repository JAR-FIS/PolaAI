import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import { resolveGuidePromptContext } from '../utils/promptParser';
import { composeMasterPromptFinal } from '../utils/collaborationProtocol';
import {
  ADAPTIVE_GUIDE_PROFILES,
  partitionVariablesByOptionality,
  resolveAdaptiveGuideExperience,
  resolveInstructionExecutionMode,
  resolvePromptRoleBadge,
} from './adaptiveGuideExperience';
import { resolvePromptOutputContract } from './promptOutputContract';
import { resolveGuideVisualWorkflow } from './workflowVisualMapping';
import {
  getExternalAiLinksForDomain,
  getPostCopySteps,
  inferExternalAiDomain,
} from '../components/PostCopyNextSteps';

function findGuide(subCategoryId: string, guideId: string) {
  const category = PLAYBOOK_CATEGORIES.find((c) => c.id === subCategoryId);
  assert.ok(category, `Category ${subCategoryId} must exist`);
  const guide = category.guides.find((g) => g.id === guideId);
  assert.ok(guide, `Guide ${guideId} must exist`);
  return { category, guide };
}

test('Phase 3A Rollout Coverage: all 56 guides have explicit adaptive profiles with zero legacy-default or orphan entries', () => {
  const catalogIds = new Set<string>();
  let quickStartCount = 0;
  let guidedWorkflowCount = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      catalogIds.add(guide.id);
      assert.ok(
        ADAPTIVE_GUIDE_PROFILES[guide.id],
        `Missing explicit profile for guide ${guide.id}`
      );

      const pathways = guide.pathways?.length ? guide.pathways : [null];
      for (const pw of pathways) {
        const res = resolveAdaptiveGuideExperience({
          guide,
          subCategoryId: cat.id,
          activePrompt: guide.prompts[0],
          activePathway: pw,
          lang: 'id',
        });
        assert.notEqual(
          res.pattern,
          'legacy-default',
          `Guide ${guide.id} should not fall back to legacy-default`
        );
        assert.ok(res.rationaleId.trim().length > 15);
        assert.ok(res.rationaleEn.trim().length > 15);
      }

      const defaultRes = resolveAdaptiveGuideExperience({
        guide,
        subCategoryId: cat.id,
        activePrompt: guide.prompts[0],
        activePathway: guide.pathways?.[0] ?? null,
        lang: 'id',
      });
      if (defaultRes.pattern === 'quick-start') {
        quickStartCount += 1;
      } else {
        guidedWorkflowCount += 1;
      }
    }
  }

  assert.equal(catalogIds.size, 58);
  assert.equal(Object.keys(ADAPTIVE_GUIDE_PROFILES).length, 58);
  for (const profileId of Object.keys(ADAPTIVE_GUIDE_PROFILES)) {
    assert.ok(
      catalogIds.has(profileId),
      `Orphan adaptive profile ID found: ${profileId}`
    );
  }
  assert.equal(quickStartCount, 36);
  assert.equal(guidedWorkflowCount, 22);
});

test('Phase 3A Non-Arbitrary Classification: all multi-role/multi-tool/multi-pathway guides AND complex single-agent technical/legal/financial guides use Guided Workflow', () => {
  // 1. Every multi-role, multi-tool, or multi-pathway guide MUST be guided-workflow
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      const mode = guide.workflowMode ?? 'single-agent';
      const hasMultiPathway = Boolean(guide.pathways && guide.pathways.length > 1);
      if (mode === 'multi-role' || mode === 'multi-tool' || hasMultiPathway) {
        const res = resolveAdaptiveGuideExperience({
          guide,
          subCategoryId: cat.id,
          activePrompt: guide.prompts[0],
          activePathway: guide.pathways?.[0] ?? null,
          lang: 'id',
        });
        assert.equal(
          res.pattern,
          'guided-workflow',
          `Expected ${guide.id} (${mode}) to use guided-workflow`
        );
      }
    }
  }

  // 2. Single-agent guides with technical dependencies, legal review, or multi-stage financial pipelines MUST ALSO be guided-workflow
  const complexSingleAgentIds: Array<[string, string]> = [
    ['vibe-coding-fullstack', 'vibe-coding-prototipe-cepat'],
    ['static-web-mobile', 'website-portofolio-cv-interaktif'],
    ['static-web-mobile', 'katalog-mobile-whatsapp'],
    ['uiux-design-upgrade', 'redesign-dashboard-saas'],
    ['uiux-design-upgrade', 'audit-upgrade-checkout'],
    ['dokumen-legal-kebijakan', 'draft-privacy-policy'],
    ['keuangan-akuntansi', 'laporan-laba-rugi-analisis-kas'],
    ['keuangan-akuntansi', 'proyeksi-arus-kas-bep'],
  ];

  for (const [subCatId, guideId] of complexSingleAgentIds) {
    const { category, guide } = findGuide(subCatId, guideId);
    assert.equal(guide.workflowMode ?? 'single-agent', 'single-agent');
    const res = resolveAdaptiveGuideExperience({
      guide,
      subCategoryId: category.id,
      activePrompt: guide.prompts[0],
      lang: 'id',
    });
    assert.equal(
      res.pattern,
      'guided-workflow',
      `Complex single-agent guide ${guideId} must use guided-workflow`
    );
  }

  // 3. Quick Start guides with genuine material prep (photo, web search, slides, spreadsheet) preserve inline prep notes
  const webResearch = findGuide('strategi-bisnis-riset', 'riset-kompetitor-dan-audiens');
  const webRes = resolveAdaptiveGuideExperience({
    guide: webResearch.guide,
    subCategoryId: webResearch.category.id,
    activePrompt: webResearch.guide.prompts[0],
    lang: 'id',
  });
  assert.equal(webRes.pattern, 'quick-start');
  assert.ok(webRes.materialPrepNoteId?.toLowerCase().includes('pencarian web'));
});

test('Phase 3A All 176 Effective Master Prompts: every prompt has a valid role badge, preserves all required variables, and includes Collaboration Protocol exactly once in ID & EN', () => {
  let totalPrompts = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      const pathways = guide.pathways?.length ? guide.pathways : [null];
      for (const prompt of guide.prompts) {
        totalPrompts += 1;
        for (const pw of pathways) {
          const badgeId = resolvePromptRoleBadge(guide, cat.id, prompt, 'id', pw);
          const badgeEn = resolvePromptRoleBadge(guide, cat.id, prompt, 'en', pw);
          assert.ok(badgeId.label.length > 0);
          assert.ok(badgeEn.label.length > 0);

          const ctx = resolveGuidePromptContext(guide, pw?.id, prompt.id);
          const part = partitionVariablesByOptionality(ctx.variableDefinitions);
          assert.equal(
            part.coreVariables.length + part.optionalVariables.length,
            ctx.variableDefinitions.length,
            `Variable partition mismatch on ${guide.id}/${prompt.id}`
          );
          for (const optVar of part.optionalVariables) {
            assert.ok(
              optVar.required === false ||
                /\((opsional|optional)\)|\bopsional\b|\boptional\b/i.test(optVar.name),
              `Required variable ${optVar.name} on ${guide.id}/${prompt.id} must never be hidden as optional`
            );
          }

          const allowedVariables = ctx.variableDefinitions.map((v) => v.name);
          const finalId = composeMasterPromptFinal(ctx.promptTemplate, {}, {
            allowedVariables,
            lang: 'id',
          }).compiledPrompt;
          const finalEn = composeMasterPromptFinal(ctx.promptTemplate, {}, {
            allowedVariables,
            lang: 'en',
          }).compiledPrompt;
          assert.equal(
            (finalId.match(/PEDOMAN INSTRUKSI KERJA/g) ?? []).length,
            1,
            `Expected exactly 1 Work Instruction Guidelines (ID) on ${guide.id}/${prompt.id}`
          );
          assert.equal(
            finalId.includes('PEDOMAN KOLABORASI DENGAN AI'),
            false,
            `Legacy ID heading must not appear on ${guide.id}/${prompt.id}`
          );
          assert.equal(
            (finalEn.match(/WORK INSTRUCTION GUIDELINES/g) ?? []).length,
            1,
            `Expected exactly 1 Work Instruction Guidelines (EN) on ${guide.id}/${prompt.id}`
          );
          assert.equal(
            finalEn.includes('AI COLLABORATION PROTOCOL'),
            false,
            `Legacy EN heading must not appear on ${guide.id}/${prompt.id}`
          );
        }
      }
    }
  }

  assert.equal(totalPrompts, 178);
});

test('Phase 3A Post-Copy 4-Mode Differentiation & Executor Link Honesty across all domains', () => {
  // 1. Direct drafting (copywriting-marketing kickoff) -> 'direct'
  const copy = findGuide('copywriting-komunikasi', 'copywriting-marketing');
  const copyContract = resolvePromptOutputContract(
    copy.guide,
    copy.category.id,
    copy.guide.prompts[0],
    'id'
  );
  assert.equal(
    resolveInstructionExecutionMode(copy.guide.workflowMode ?? 'single-agent', copyContract),
    'direct'
  );

  // 2. Planning-first (iklan-sinematik-produk multi-tool + jingle-brand-iklan single-agent AI Perencana Audio) -> 'planning'
  const cinematic = findGuide('video-cinematic', 'iklan-sinematik-produk');
  const cineContract = resolvePromptOutputContract(
    cinematic.guide,
    cinematic.category.id,
    cinematic.guide.prompts[0],
    'id'
  );
  assert.equal(
    resolveInstructionExecutionMode(cinematic.guide.workflowMode ?? 'single-agent', cineContract),
    'planning'
  );
  // Cinematic video MUST NOT leak Remotion
  const cineLinks = getExternalAiLinksForDomain(
    inferExternalAiDomain(cinematic.category.id),
    cinematic.guide.workflowMode ?? 'multi-tool',
    undefined,
    cinematic.category.id
  );
  assert.equal(cineLinks.some((l) => l.id === 'remotion'), false);
  assert.equal(cineLinks.some((l) => l.id === 'google-flow'), true);

  const jingle = findGuide('jingle-musik', 'jingle-brand-iklan');
  const jingleContract = resolvePromptOutputContract(
    jingle.guide,
    jingle.category.id,
    jingle.guide.prompts[0],
    'id'
  );
  assert.equal(
    resolveInstructionExecutionMode(jingle.guide.workflowMode ?? 'single-agent', jingleContract),
    'planning'
  );

  // 3. Direct Execution (vibe-coding-prototipe-cepat & kalkulator-hpp-margin-bisnis) -> 'execution'
  const proto = findGuide('vibe-coding-fullstack', 'vibe-coding-prototipe-cepat');
  const protoContract = resolvePromptOutputContract(
    proto.guide,
    proto.category.id,
    proto.guide.prompts[0],
    'id'
  );
  assert.equal(
    resolveInstructionExecutionMode(proto.guide.workflowMode ?? 'single-agent', protoContract),
    'execution'
  );

  // 4. Review / Revision (vibe-audit-prd-gap & pitch-deck QA review) -> 'review-revision'
  const vibe = findGuide('vibe-coding-fullstack', 'arsitektur-multi-role-vibe-coding');
  const auditPrompt = vibe.guide.prompts.find((p) => p.id === 'vibe-audit-prd-gap')!;
  const auditContract = resolvePromptOutputContract(
    vibe.guide,
    vibe.category.id,
    auditPrompt,
    'id'
  );
  assert.equal(
    resolveInstructionExecutionMode(vibe.guide.workflowMode ?? 'multi-role', auditContract),
    'review-revision'
  );
  const revSteps = getPostCopySteps(
    'coding',
    'multi-role',
    'id',
    false,
    undefined,
    auditContract
  );
  assert.ok(revSteps[0].toLowerCase().includes('instruksi revisi'));

  // 5. UI/UX Design Upgrade executor links use UI tools (v0 / Lovable), NOT terminal coding tools
  const uiuxLinks = getExternalAiLinksForDomain(
    inferExternalAiDomain('uiux-design-upgrade'),
    'multi-role',
    undefined,
    'uiux-design-upgrade'
  );
  assert.equal(uiuxLinks.some((l) => l.id === 'v0'), true);
  assert.equal(uiuxLinks.some((l) => l.id === 'lovable'), true);
  assert.equal(uiuxLinks.some((l) => l.id === 'claude-code'), false);

  // 6. Motion Graphic pathway poster guardrails remain globally intact
  const motion = findGuide('video-motion-graphic', 'reels-promosi-produk');
  const remotionPw = motion.guide.pathways!.find((p) => p.id === 'claude-code-remotion')!;
  const geminiPw = motion.guide.pathways!.find((p) => p.id === 'google-gemini-neon')!;
  const aiVideoPw = motion.guide.pathways!.find((p) => p.id === 'ai-video-generator')!;
  assert.equal(
    resolveGuideVisualWorkflow(motion.guide, motion.category, 'id', remotionPw).poster,
    null
  );
  assert.equal(
    resolveGuideVisualWorkflow(motion.guide, motion.category, 'id', geminiPw).poster?.id,
    'A'
  );
  assert.equal(
    resolveGuideVisualWorkflow(motion.guide, motion.category, 'id', aiVideoPw).poster,
    null
  );
});

test('Phase 3A Content Reduction, Review Honesty & Zero Mode-Toggle Guardrails', () => {
  const detailViewSrc = readFileSync(
    resolve('src/v2/components/V2GuideDetailView.tsx'),
    'utf8'
  );
  const builderSrc = readFileSync(
    resolve('src/components/PromptBuilderTab.tsx'),
    'utf8'
  );
  const cautionsSrc = readFileSync(
    resolve('src/components/CautionsTab.tsx'),
    'utf8'
  );

  // Duplicate header outcome box & redundant pre-PostCopy trigger must stay removed
  assert.equal(detailViewSrc.includes('v2-guide-outcome-clarity'), false);
  assert.equal(builderSrc.includes('Ke mana instruksi ini ditempel setelah disalin?'), false);

  // No user-facing Quick Start / Guided Workflow mode switcher
  assert.equal(/Switch to Quick Start|Mode Quick Start|Ganti ke Quick Start/i.test(detailViewSrc), false);

  // Review honesty: manual review note & revision prompt shortcut support
  assert.ok(cautionsSrc.includes('cautions-manual-review-note'));
  assert.ok(cautionsSrc.includes('cautions-revision-actions'));
  assert.ok(cautionsSrc.includes('tidak memvalidasi hasil aplikasi AI secara otomatis'));
});
