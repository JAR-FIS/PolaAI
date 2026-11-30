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
import {
  V12_NEW_GUIDE_SPECS,
  V12_PROMPTS,
  V12_SUBCATEGORY_ADDITIONS,
} from './promptCatalogV12';
import { DIGITAL_PRODUCTS_CONFIG, DONATION_CONFIG } from './staticPages';
import type { PromptDefinition } from '../types/playbook';
import {
  compilePrompt,
  getPromptVariableDefinitions,
  resolveGuidePromptContext,
} from '../utils/promptParser';

test('PolaAI v1.2 dataset maintains 5 playbook pillars, 27 published sub-categories, and 54 published guides', () => {
  const playbookPillars = PILLARS.filter((p) => p.id !== 'quick-utilities');
  assert.equal(playbookPillars.length, 5);
  assert.equal(PILLARS.length, 6);
  assert.equal(PLAYBOOK_CATEGORIES.length, 27);
  assert.equal(UTILITIES.length, 2);
  assert.equal(PROFESSIONS.length, 21);

  // Exact sub-category counts per pillar (23 v1.1 baseline + 4 v1.2 approved additions)
  assert.equal(getSubCategoriesByPillar('visual-video-audio').length, 6);
  assert.equal(getSubCategoriesByPillar('marketing-konten').length, 7);
  assert.equal(getSubCategoriesByPillar('presentasi-deck').length, 3);
  assert.equal(getSubCategoriesByPillar('dev-uiux').length, 7);
  assert.equal(getSubCategoriesByPillar('work-finance-edu').length, 4);

  // All 4 v1.2 approved taxonomy additions exist and are published
  for (const added of V12_SUBCATEGORY_ADDITIONS) {
    const sub = getCategoryById(added.id);
    assert.ok(sub, `New sub-category ${added.id} must exist`);
    assert.notEqual(sub.comingSoon, true, `${added.id} must be published`);
    assert.ok(sub.guides.length >= 2, `${added.id} must contain its v1.2 guides`);
    assert.ok(
      getSubCategoryCautions(added.id).length >= 3,
      `${added.id} must have >= 3 domain cautions`
    );
  }

  // All 6 previously comingSoon sub-categories are now published with guides
  const publishedFromComingSoon = [
    'thumbnail-youtube',
    'video-affiliate',
    'chatbot-telegram',
    'google-apps-script-dashboard',
    'deployment-hosting',
    'dokumen-legal-kebijakan',
  ] as const;

  for (const subId of publishedFromComingSoon) {
    const sub = getCategoryById(subId);
    assert.ok(sub, `Sub-category ${subId} must exist`);
    assert.notEqual(sub.comingSoon, true, `${subId} should now be published`);
    assert.ok(sub.guides.length >= 1, `${subId} must have at least 1 guide`);
    assert.ok(
      getSubCategoryCautions(subId).length >= 3,
      `${subId} must retain >= 3 domain cautions`
    );
  }

  // Validate all 54 guides & every single prompt across the entire catalog
  let publishedGuides = 0;
  let zeroSampleGuides = 0;
  const seenGuideIds = new Set<string>();
  const seenPromptIds = new Set<string>();

  for (const category of PLAYBOOK_CATEGORIES) {
    assert.notEqual(
      category.comingSoon,
      true,
      `Sub-category ${category.id} should be published in v1.2`
    );
    assert.ok(
      category.roles.length >= 1,
      `Sub-category ${category.id} must map to at least 1 profession role`
    );
    assert.ok(
      category.guides.length >= 1,
      `Sub-category ${category.id} must have at least 1 guide`
    );

    for (const guide of category.guides) {
      publishedGuides += 1;
      assert.equal(
        seenGuideIds.has(guide.id),
        false,
        `Duplicate guide ID found: ${guide.id}`
      );
      seenGuideIds.add(guide.id);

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

      for (const prompt of guide.prompts) {
        assert.equal(
          seenPromptIds.has(prompt.id),
          false,
          `Duplicate prompt ID found: ${prompt.id}`
        );
        seenPromptIds.add(prompt.id);

        const defs = getPromptVariableDefinitions(
          prompt.template,
          prompt.variables
        );
        assert.ok(
          defs.length >= 1,
          `Prompt ${prompt.id} must declare/extract >= 1 variable`
        );
        for (const def of defs) {
          assert.ok(
            prompt.template.includes(`[${def.name}]`),
            `Variable [${def.name}] on prompt ${prompt.id} must exist in its template`
          );
        }
      }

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

  assert.equal(publishedGuides, 54);
  // 19 new v1.2 guides + 1 existing 0-sample Vibe Coding guide = 20 zero-sample guides
  assert.equal(zeroSampleGuides, 20);

  for (const rec of FEATURED_RECOMMENDATIONS) {
    const guide = getGuideById(rec.subCategoryId, rec.guideId);
    assert.ok(
      guide,
      `Featured guide ${rec.guideId} must exist in ${rec.subCategoryId}`
    );
  }
});

test('All 128 v1.2 canonical prompts and 19 new guides are integrated on exact targets with zero fabricated samples', () => {
  assert.equal(V12_PROMPTS.length, 128);

  const newGuideIds = new Set<string>();
  for (const group of V12_NEW_GUIDE_SPECS) {
    for (const spec of group.guides) {
      newGuideIds.add(`${group.subcategoryId}::${spec.id}`);
      const guide = getGuideById(group.subcategoryId, spec.id);
      assert.ok(
        guide,
        `New v1.2 guide ${group.subcategoryId}/${spec.id} must exist`
      );
      assert.equal(
        guide.samples.length,
        0,
        `New v1.2 guide ${spec.id} must have samples: [] (no fake samples)`
      );
      assert.equal(
        guide.defaultVariables,
        undefined,
        `New v1.2 guide ${spec.id} must have empty runtime defaultVariables`
      );
      const resolved = resolveGuidePromptContext(guide);
      assert.deepEqual(resolved.defaultVariables, {});
    }
  }
  assert.equal(newGuideIds.size, 19);

  for (const entry of V12_PROMPTS) {
    const guide = getGuideById(entry.subcategoryId, entry.targetGuideId);
    assert.ok(
      guide,
      `Target guide ${entry.subcategoryId}/${entry.targetGuideId} for prompt ${entry.id} must exist`
    );
    const matched = guide.prompts.find((p) => p.id === entry.id);
    assert.ok(
      matched,
      `Canonical prompt ${entry.id} must be attached to ${entry.subcategoryId}/${entry.targetGuideId}`
    );
    assert.equal(matched.kind, entry.kind);
    assert.equal(matched.template, entry.template);
  }

  // Upgrade Photo includes new restorasi-dan-colorize-foto while keeping legacy guides
  const upgradeSub = getCategoryById('upgrade-photo');
  assert.ok(upgradeSub);
  assert.ok(
    upgradeSub.guides.some((g) => g.id === 'restorasi-dan-colorize-foto')
  );
  assert.ok(upgradeSub.guides.length >= 2);

  // Edit Photo preserves legacy IDs/samples while hosting 13 prompts on portrait/style guide
  const editProduct = getGuideById('edit-photo', 'retouch-katalog-kopi');
  const editPortrait = getGuideById(
    'edit-photo',
    'color-grading-potret-editorial'
  );
  assert.ok(editProduct && editProduct.samples.length >= 1);
  assert.ok(editPortrait && editPortrait.samples.length >= 1);
  assert.equal(editPortrait.prompts.length, 13);
  assert.equal(editPortrait.prompts[0].kind, 'kickoff');
});

test('Vibe Coding preserves project-agnostic multi-role pattern and attaches v1.2 coding prompts as supplementary options only', () => {
  const vibeSub = getCategoryById('vibe-coding-fullstack');
  assert.ok(vibeSub);
  assert.equal(vibeSub.title, 'Vibe Coding — Web & Aplikasi');

  const multiRoleGuide = getGuideById(
    'vibe-coding-fullstack',
    'arsitektur-multi-role-vibe-coding'
  );
  assert.ok(multiRoleGuide);
  assert.equal(multiRoleGuide.workflowMode, 'multi-role');
  assert.ok(multiRoleGuide.prompts.length >= 8);

  const expectedV12Supplementary = [
    'mp12-debugging',
    'mp12-kontrak-api',
    'mp12-sql',
    'mp12-python-csv',
    'mp12-validasi-password',
  ];
  for (const id of expectedV12Supplementary) {
    const matchedPrompt: PromptDefinition | undefined =
      multiRoleGuide.prompts.find((p) => p.id === id);
    if (!matchedPrompt) {
      assert.fail(`Vibe Coding supplementary ${id} must exist`);
    }
    assert.equal(matchedPrompt.kind, 'supplementary');
  }

  const resolved = resolveGuidePromptContext(multiRoleGuide);
  assert.equal(resolved.activePrompt.kind, 'kickoff');

  const rawCompiled = compilePrompt(
    resolved.promptTemplate,
    {},
    resolved.variableNames
  );
  const lower = rawCompiled.toLowerCase();

  assert.equal(lower.includes('kanban'), false);
  assert.equal(lower.includes('inventaris'), false);
  assert.equal(lower.includes('multi-gudang'), false);
  assert.equal(lower.includes('gudang'), false);

  assert.ok(lower.includes('agent a'));
  assert.ok(lower.includes('agent b'));
  assert.ok(lower.includes('approval'));
  assert.ok(lower.includes('vs code adalah editor, bukan agent mandiri'));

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
