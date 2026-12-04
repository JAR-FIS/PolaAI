import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PLAYBOOK_CATEGORIES, getGuideById } from '../data/playbooks';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { resolveGuidePromptContext } from '../utils/promptParser';
import {
  VERIFIED_VISUAL_SHORTCUT_SAMPLE_MAP,
  resolveVerifiedVisualShortcutSample,
  resolveVisualShortcutModeComparison,
} from './visualShortcutAudit';
import {
  describeSampleApplyImpact,
  resolveSamplePromptAssociation,
} from './promptSampleAssociation';
import { resolvePromptOutputContract } from './promptOutputContract';

test('Phase 6B.1 Visual Shortcut Sample Integrity: removes false beforeAfter fallback across all 14 visual shortcuts', () => {
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);

  const detailViewSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/tools/ShortcutDetailView.tsx'),
    'utf8'
  );
  assert.ok(
    !detailViewSrc.includes('guide?.samples.find((s) => Boolean(s.beforeAfter))'),
    'ShortcutDetailView must NOT fall back to the first beforeAfter sample of the parent guide'
  );
  assert.ok(detailViewSrc.includes('resolveVerifiedVisualShortcutSample'));
  assert.ok(detailViewSrc.includes('resolveVisualShortcutModeComparison'));

  for (const item of CHEAT_POINT_SHORTCUTS) {
    assert.ok(
      VERIFIED_VISUAL_SHORTCUT_SAMPLE_MAP[item.code],
      `Missing audit entry for ${item.code}`
    );

    const guide = getGuideById(item.subcategoryId, item.guideId);
    assert.ok(guide, `Missing linked guide ${item.guideId} for ${item.code}`);

    const linkedPrompt = guide.prompts.find((p) => p.id === item.promptId);
    assert.ok(
      linkedPrompt,
      `Missing linked prompt ${item.promptId} for ${item.code}`
    );

    const { sample, auditEntry } = resolveVerifiedVisualShortcutSample(
      item,
      guide
    );
    // Current verified shortcut-specific samples = 0/14; must NOT return portrait grading fallback
    assert.equal(
      sample,
      null,
      `${item.code} must not return unrelated parent guide sample`
    );
    assert.ok(auditEntry.auditReasonId.length > 20);
    assert.ok(auditEntry.auditReasonEn.length > 20);

    // Verify Short vs Master Prompt distinction in both ID and EN
    for (const lang of ['id', 'en'] as const) {
      const comparison = resolveVisualShortcutModeComparison(
        item,
        linkedPrompt,
        lang
      );
      assert.ok(comparison.shortPromptMode.targetAiApp.length > 10);
      assert.ok(comparison.shortPromptMode.actualOutput.length > 10);
      assert.ok(comparison.masterPromptMode.targetAiApp.length > 10);
      assert.ok(comparison.masterPromptMode.actualOutput.length > 10);
      assert.notEqual(
        comparison.shortPromptMode.targetAiApp,
        comparison.masterPromptMode.targetAiApp
      );
    }
  }
});

test('Phase 6B.1 Expected Output Contract: covers all 56 guides and all 176 effective Master Prompts in ID and EN', () => {
  let guideCount = 0;
  let promptCount = 0;
  let sampleCount = 0;

  for (const sub of PLAYBOOK_CATEGORIES) {
    for (const guide of sub.guides) {
      guideCount++;
      sampleCount += guide.samples.length;
      const ctx = resolveGuidePromptContext(
        guide,
        undefined,
        undefined,
        'id',
        sub.id
      );

      for (const prompt of ctx.prompts) {
        promptCount++;
        const idContract = resolvePromptOutputContract(
          guide,
          sub.id,
          prompt,
          'id',
          ctx.activePathway
        );
        const enContract = resolvePromptOutputContract(
          guide,
          sub.id,
          prompt,
          'en',
          ctx.activePathway
        );

        assert.equal(idContract.promptId, prompt.id);
        assert.equal(idContract.guideId, guide.id);
        assert.ok(
          idContract.expectedOutput.length > 20,
          `Missing ID expectedOutput for ${prompt.id}`
        );
        assert.ok(
          enContract.expectedOutput.length > 20,
          `Missing EN expectedOutput for ${prompt.id}`
        );
        assert.ok(idContract.targetAiApp.length > 8);
        assert.ok(enContract.targetAiApp.length > 8);
        assert.ok(idContract.followUpStageNote.length > 15);
        assert.ok(enContract.followUpStageNote.length > 15);
      }
    }
  }

  assert.equal(guideCount, 56);
  assert.equal(promptCount, 176);
  assert.equal(sampleCount, 69);

  // Explicit check for proposal-tender-klien-b2b output boundary
  const proposalGuide = getGuideById(
    'presentasi-pitching',
    'proposal-tender-klien-b2b'
  )!;
  const proposalCtx = resolveGuidePromptContext(
    proposalGuide,
    undefined,
    undefined,
    'id',
    'presentasi-pitching'
  );
  const proposalContractId = resolvePromptOutputContract(
    proposalGuide,
    'presentasi-pitching',
    proposalCtx.activePrompt,
    'id'
  );
  const proposalContractEn = resolvePromptOutputContract(
    proposalGuide,
    'presentasi-pitching',
    proposalCtx.activePrompt,
    'en'
  );
  assert.ok(proposalContractId.expectedOutput.includes('bukan file PPTX final'));
  assert.ok(proposalContractEn.expectedOutput.includes('not a final PPTX file'));
  assert.equal(proposalContractId.requiresFollowUpStage, true);
});

test('Phase 6B.1 Prompt-Sample Association & Safe Apply Impact: never silently misassociates or clobbers inputs', () => {
  const editGuide = getGuideById('edit-photo', 'color-grading-potret-editorial')!;
  const ctx = resolveGuidePromptContext(
    editGuide,
    undefined,
    undefined,
    'id',
    'edit-photo'
  );
  assert.equal(ctx.prompts.length, 19);
  const kickoff = ctx.prompts[0];
  const goldenPrompt = ctx.prompts.find((p) => p.id === 'mp12-owner-golden')!;
  const firstSample = editGuide.samples[0];

  // Viewing a supplementary prompt must label guide sample as general guide visual, NOT active prompt output
  const assocOnSupplementary = resolveSamplePromptAssociation(
    editGuide,
    firstSample,
    goldenPrompt,
    'id'
  );
  assert.equal(assocOnSupplementary.kind, 'guide-general-visual');
  assert.equal(assocOnSupplementary.appliesToActivePrompt, false);

  // Applying sample while on supplementary prompt with typed inputs flags both switch + overwrite
  const impact = describeSampleApplyImpact({
    guide: editGuide,
    sample: firstSample,
    activePrompt: goldenPrompt,
    kickoffPrompt: kickoff,
    currentValues: { Lokasi: 'Pantai Bali' },
    lang: 'id',
  });
  assert.equal(impact.willSwitchPrompt, true);
  assert.equal(impact.willOverwriteUserInputs, true);
  assert.equal(impact.filledUserFieldCount, 1);
  assert.ok(impact.summaryPoints.length >= 2);

  // Unmatched sample keys are surfaced transparently (jingle-laundry-ekspres)
  const jingleGuide = getGuideById('jingle-musik', 'jingle-brand-iklan')!;
  const jingleKickoff = resolveGuidePromptContext(jingleGuide).activePrompt;
  const laundrySample = jingleGuide.samples.find(
    (s) => s.id === 'jingle-laundry-ekspres'
  )!;
  const jingleImpact = describeSampleApplyImpact({
    guide: jingleGuide,
    sample: laundrySample,
    activePrompt: jingleKickoff,
    kickoffPrompt: jingleKickoff,
    currentValues: {},
    lang: 'id',
  });
  assert.deepEqual(jingleImpact.unmatchedSampleVarKeys, ['Genre & Instrumen']);
});

test('Phase 6B.1 Semantic Audit Register Markdown: exists and covers all 56 guides, 176 prompts, 69 samples, and 14 visual shortcuts', () => {
  const registerPath = resolve(
    process.cwd(),
    'docs/phase-6b1-semantic-audit-register.md'
  );
  assert.ok(existsSync(registerPath), 'Audit register markdown must exist');
  const content = readFileSync(registerPath, 'utf8');

  assert.ok(
    content.includes('BUKAN pengujian empiris'),
    'Register must explicitly distinguish semantic audit from empirical external AI testing'
  );
  assert.ok(content.includes('mp12-owner-colorize'));
  assert.ok(content.includes('film-pendek-brand-story-kickoff'));
  assert.ok(content.includes('jingle-laundry-ekspres'));

  for (const sub of PLAYBOOK_CATEGORIES) {
    for (const guide of sub.guides) {
      assert.ok(
        content.includes(`\`${guide.id}\``),
        `Register missing guideId: ${guide.id}`
      );
      const ctx = resolveGuidePromptContext(
        guide,
        undefined,
        undefined,
        'id',
        sub.id
      );
      for (const prompt of ctx.prompts) {
        assert.ok(
          content.includes(`\`${prompt.id}\``),
          `Register missing promptId: ${prompt.id}`
        );
      }
      for (const sample of guide.samples) {
        assert.ok(
          content.includes(`\`${sample.id}\``),
          `Register missing sampleId: ${sample.id}`
        );
      }
    }
  }

  for (const vs of CHEAT_POINT_SHORTCUTS) {
    assert.ok(
      content.includes(`\`${vs.code}\``),
      `Register missing visual shortcut code: ${vs.code}`
    );
  }
});
