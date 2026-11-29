import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEATURED_RECOMMENDATIONS,
  PILLARS,
  PLAYBOOK_CATEGORIES,
  PROFESSIONS,
  UTILITIES,
  getCategoryById,
  getGuideById,
  getSubCategoryCautions,
  getSubCategoriesByPillar,
} from './playbooks';
import { DIGITAL_PRODUCTS_CONFIG, DONATION_CONFIG } from './staticPages';
import {
  compilePrompt,
  resolveGuidePromptContext,
} from '../utils/promptParser';

test('PolaAI v1.1 dataset maintains 5 playbook pillars and 23 sub-categories with valid cautions and prompt catalogs', () => {
  const playbookPillars = PILLARS.filter((p) => p.id !== 'quick-utilities');
  assert.equal(playbookPillars.length, 5);
  assert.equal(PILLARS.length, 6);
  assert.equal(PLAYBOOK_CATEGORIES.length, 23);
  assert.equal(UTILITIES.length, 2);
  // 1 "Semua Profesi" + 20 specific professions -> Lainnya (+10) when 11 shown initially
  assert.equal(PROFESSIONS.length, 21);

  // Verify exact sub-category counts per pillar per PRD v1.1
  assert.equal(getSubCategoriesByPillar('visual-video-audio').length, 5);
  assert.equal(getSubCategoriesByPillar('marketing-konten').length, 5);
  assert.equal(getSubCategoriesByPillar('presentasi-deck').length, 3);
  assert.equal(getSubCategoriesByPillar('dev-uiux').length, 7);
  assert.equal(getSubCategoriesByPillar('work-finance-edu').length, 3);

  const expectedNewComingSoon = [
    'thumbnail-youtube',
    'video-affiliate',
    'chatbot-telegram',
    'google-apps-script-dashboard',
    'deployment-hosting',
    'dokumen-legal-kebijakan',
  ] as const;

  for (const subId of expectedNewComingSoon) {
    const sub = getCategoryById(subId);
    assert.ok(sub, `Sub-category ${subId} must exist`);
    assert.equal(sub.comingSoon, true, `${subId} should be marked comingSoon`);
    const cautions = getSubCategoryCautions(subId);
    assert.ok(
      cautions.length >= 3,
      `Coming-soon sub-category ${subId} must still have domain cautions`
    );
  }

  // Every published guide must have exactly 1 kickoff prompt and valid workflow/cautions
  let publishedGuides = 0;
  let zeroSampleGuides = 0;

  for (const category of PLAYBOOK_CATEGORIES) {
    assert.ok(
      category.roles.length >= 1,
      `Sub-category ${category.id} must map to at least 1 profession role`
    );

    if (category.comingSoon && category.guides.length === 0) {
      continue;
    }

    assert.ok(
      category.guides.length >= 1,
      `Active sub-category ${category.id} must have at least 1 guide`
    );

    for (const guide of category.guides) {
      publishedGuides += 1;
      if (guide.samples.length === 0) {
        zeroSampleGuides += 1;
      }

      const kickoffs = guide.prompts.filter((p) => p.kind === 'kickoff');
      assert.equal(
        kickoffs.length,
        1,
        `Published guide ${guide.id} must have exactly 1 primary kickoff prompt`
      );
      assert.ok(
        guide.cautions.length >= 3,
        `Guide ${guide.id} must have at least 3 cautions`
      );

      const resolved = resolveGuidePromptContext(guide);
      assert.equal(resolved.activePrompt.kind, 'kickoff');
      assert.ok(resolved.toolStack.length >= 2);
      assert.ok(resolved.workflowSteps.length >= 3);
      assert.ok(
        resolved.variableNames.length >= 2,
        `Guide ${guide.id} kickoff must have >= 2 variables`
      );
    }
  }

  assert.ok(publishedGuides >= 35);
  assert.ok(
    zeroSampleGuides >= 1,
    'At least one published guide should demonstrate 0-sample support'
  );

  for (const rec of FEATURED_RECOMMENDATIONS) {
    const guide = getGuideById(rec.subCategoryId, rec.guideId);
    assert.ok(
      guide,
      `Featured guide ${rec.guideId} must exist in ${rec.subCategoryId}`
    );
  }
});

test('Vibe Coding is project-agnostic, defines multi-role clearly, and neutral copy contains no kanban/inventaris/gudang defaults', () => {
  const vibeSub = getCategoryById('vibe-coding-fullstack');
  assert.ok(vibeSub);
  assert.equal(vibeSub.title, 'Vibe Coding — Web & Aplikasi');

  const multiRoleGuide = getGuideById(
    'vibe-coding-fullstack',
    'arsitektur-multi-role-vibe-coding'
  );
  assert.ok(multiRoleGuide);
  assert.equal(multiRoleGuide.workflowMode, 'multi-role');
  assert.ok(multiRoleGuide.prompts.length >= 3);

  const resolved = resolveGuidePromptContext(multiRoleGuide);
  assert.equal(resolved.activePrompt.kind, 'kickoff');

  // Compile with empty user inputs (default neutral state)
  const rawCompiled = compilePrompt(
    resolved.promptTemplate,
    {},
    resolved.variableNames
  );
  const lower = rawCompiled.toLowerCase();

  // Must NEVER leak narrow single-domain defaults like kanban/inventaris/gudang
  assert.equal(lower.includes('kanban'), false);
  assert.equal(lower.includes('inventaris'), false);
  assert.equal(lower.includes('multi-gudang'), false);
  assert.equal(lower.includes('gudang'), false);

  // Must clarify Owner, Agent A, Agent B, and that VS Code is an editor not a standalone agent
  assert.ok(lower.includes('agent a'));
  assert.ok(lower.includes('agent b'));
  assert.ok(lower.includes('approval'));
  assert.ok(lower.includes('vs code adalah editor, bukan agent mandiri'));

  // Second Vibe Coding guide demonstrates single-agent & 0 samples cleanly
  const singleAgentGuide = getGuideById(
    'vibe-coding-fullstack',
    'vibe-coding-prototipe-cepat'
  );
  assert.ok(singleAgentGuide);
  assert.equal(singleAgentGuide.workflowMode, 'single-agent');
  assert.equal(singleAgentGuide.samples.length, 0);
});

test('Owner static configurations for Produk Digital and Donasi match exact approved requirements', () => {
  assert.equal(
    DIGITAL_PRODUCTS_CONFIG.heading,
    'Ribuan tutorial & template produk digital siap pakai'
  );
  assert.equal(
    DIGITAL_PRODUCTS_CONFIG.externalUrl,
    'https://drive.google.com/drive/folders/1_oGdb6nd3FuMoo8Ivl2mYkOrz8xLkj1A?usp=sharing'
  );
  assert.equal(DIGITAL_PRODUCTS_CONFIG.isFree, true);
  assert.deepEqual(DIGITAL_PRODUCTS_CONFIG.items, []);

  assert.equal(DONATION_CONFIG.bankName, 'Bank Syariah Indonesia (BSI)');
  assert.equal(DONATION_CONFIG.accountNumber, '7307380506');
  assert.equal(DONATION_CONFIG.maskedAccountHolder, 'F**** **K*R**');
});
