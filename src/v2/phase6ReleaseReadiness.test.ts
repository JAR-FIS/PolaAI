import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../data/playbooks';
import {
  PUSTAKA_TUTORIALS,
  PUSTAKA_REPOSITORIES,
  REMOTION_COMPONENTS,
  CLAUDE_AND_N8N_SKILL_REPOS,
} from '../data/pustakaPraktis';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { loadAiShortcutCatalog } from '../data/aiShortcuts';
import { FAQ_ITEMS } from '../data/faqData';
import { DIGITAL_PRODUCTS_CONFIG, DONATION_CONFIG } from '../data/staticPages';
import { FEEDBACK_CONFIG } from '../utils/feedbackUtils';
import {
  extractVariables,
  getGuidePrompts,
  buildExampleVariablesForPrompt,
  resolveGuidePromptContext,
} from '../utils/promptParser';
import { parseHashRoute, buildHashRoute } from '../utils/hashRouter';

test('Phase 6 Content Integrity: 5 playbook pillars, 27 subcategories, 56 guides, 176 Master Prompts with unique IDs and valid variables', () => {
  const playbookPillars = PILLARS.filter((p) => p.id !== 'quick-utilities');
  assert.equal(playbookPillars.length, 5, 'Expected exactly 5 Playbook pillars');
  const pillarIds = new Set(PILLARS.map((p) => p.id));

  assert.equal(PLAYBOOK_CATEGORIES.length, 27, 'Expected exactly 27 subcategories');
  const categoryIds = new Set<string>();
  const guideIds = new Set<string>();
  const promptIds = new Set<string>();

  let totalGuides = 0;
  let totalPrompts = 0;
  let totalSamples = 0;
  let guidesWithoutSamples = 0;
  let multiPathwayGuides = 0;
  const promptCountsByGuide = new Map<string, number>();

  for (const cat of PLAYBOOK_CATEGORIES) {
    assert.ok(!categoryIds.has(cat.id), `Duplicate subcategory ID: ${cat.id}`);
    categoryIds.add(cat.id);
    assert.ok(pillarIds.has(cat.pillarId), `Orphaned subcategory ${cat.id} references unknown pillar ${cat.pillarId}`);

    for (const guide of cat.guides) {
      totalGuides++;
      assert.ok(!guideIds.has(guide.id), `Duplicate guide ID: ${guide.id}`);
      guideIds.add(guide.id);
      assert.ok(guide.title.trim().length > 0, `Guide ${guide.id} missing title`);

      const prompts = getGuidePrompts(guide);
      assert.ok(prompts.length >= 1, `Guide ${guide.id} must have at least 1 Master Prompt`);
      promptCountsByGuide.set(guide.id, prompts.length);

      if ((guide.pathways?.length ?? 0) >= 2) {
        multiPathwayGuides++;
        for (const pw of guide.pathways ?? []) {
          assert.ok(pw.workflowSteps.length >= 1, `Pathway ${pw.id} in ${guide.id} has empty workflowSteps`);
        }
      } else {
        assert.ok(guide.workflowSteps.length >= 1, `Guide ${guide.id} has empty workflowSteps`);
      }

      for (const prompt of prompts) {
        totalPrompts++;
        assert.ok(!promptIds.has(prompt.id), `Duplicate Master Prompt ID: ${prompt.id}`);
        promptIds.add(prompt.id);
        assert.ok(prompt.template.trim().length > 20, `Prompt ${prompt.id} template unexpectedly short`);

        // Verify variable extraction and context resolution work cleanly without throwing
        const vars = extractVariables(prompt.template);
        assert.ok(Array.isArray(vars));
        const ctx = resolveGuidePromptContext(guide, prompt.id);
        assert.equal(ctx.activePrompt.id, prompt.id);
        const examples = buildExampleVariablesForPrompt(
          ctx.variableDefinitions,
          ctx.defaultVariables,
          'id',
          { categoryId: cat.id, guideId: guide.id, promptId: prompt.id }
        );
        assert.equal(typeof examples, 'object');
      }

      const samples = guide.samples ?? [];
      if (samples.length === 0) {
        guidesWithoutSamples++;
      } else {
        const localSampleIds = new Set<string>();
        for (const sample of samples) {
          totalSamples++;
          assert.ok(!localSampleIds.has(sample.id), `Duplicate sample ID ${sample.id} in ${guide.id}`);
          localSampleIds.add(sample.id);

          // Verify any local public asset paths referenced in beforeAfter or videoPreview exist on disk
          const imageCandidates: string[] = [];
          if (sample.beforeAfter?.imageUrl) imageCandidates.push(sample.beforeAfter.imageUrl);
          if (sample.videoPreview?.thumbnailUrl) imageCandidates.push(sample.videoPreview.thumbnailUrl);

          for (const url of imageCandidates) {
            if (url.startsWith('/')) {
              const publicPath = resolve(process.cwd(), 'public', url.slice(1));
              const rootPath = resolve(process.cwd(), url.slice(1));
              assert.ok(
                existsSync(publicPath) || existsSync(rootPath),
                `Broken local sample asset in ${guide.id}/${sample.id}: ${url}`
              );
            }
          }
        }
      }
    }
  }

  assert.equal(totalGuides, 56, 'Expected exactly 56 guides');
  assert.equal(totalPrompts, 176, 'Expected exactly 176 Master Prompts');
  assert.equal(totalSamples, 69, 'Expected all 69 samples preserved');
  assert.ok(guidesWithoutSamples >= 1, 'Guides without samples must remain valid and optional');
  assert.ok(multiPathwayGuides >= 1, 'Multi-pathway guides must remain intact');

  // Specific high-prompt-count guides required by Phase 6 Journey B
  assert.equal(promptCountsByGuide.get('color-grading-potret-editorial'), 19);
  assert.equal(promptCountsByGuide.get('copywriting-marketing'), 13);
  assert.equal(promptCountsByGuide.get('strategi-peluncuran-dan-pertumbuhan'), 11);
});

test('Phase 6 Content Integrity: 6 tutorials, 19 repos, 18 AI components, 416 text shortcuts, 14 visual shortcuts, 21 FAQs with zero broken links', async () => {
  assert.equal(PUSTAKA_TUTORIALS.length, 6, 'Expected 6 tutorials');
  assert.equal(PUSTAKA_REPOSITORIES.length, 19, 'Expected 19 repositories');
  assert.equal(REMOTION_COMPONENTS.length, 11, 'Expected 11 Remotion components');
  assert.equal(CLAUDE_AND_N8N_SKILL_REPOS.length, 7, 'Expected 7 Claude/n8n skill repos');
  assert.equal(REMOTION_COMPONENTS.length + CLAUDE_AND_N8N_SKILL_REPOS.length, 18, 'Expected 18 AI components total');
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14, 'Expected 14 visual shortcuts');
  assert.equal(FAQ_ITEMS.length, 21, 'Expected 21 FAQ items');
  assert.equal(UTILITIES.length, 2, 'Expected 2 utilities (TTS + Case Converter)');

  const textShortcuts = await loadAiShortcutCatalog();
  assert.equal(textShortcuts.length, 416, 'Expected 416 text shortcuts');
  const textShortcutIds = new Set(textShortcuts.map((s) => s.id));
  assert.equal(textShortcutIds.size, 416, 'All 416 text shortcut IDs must be unique');

  // Build lookup tables for cross-link integrity
  const guideMap = new Map<string, Set<string>>();
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const g of cat.guides) {
      guideMap.set(`${cat.id}/${g.id}`, new Set(getGuidePrompts(g).map((p) => p.id)));
    }
  }
  const tutorialIds = new Set(PUSTAKA_TUTORIALS.map((t) => t.id));
  const repoIds = new Set(PUSTAKA_REPOSITORIES.map((r) => r.id));
  assert.equal(tutorialIds.size, 6, 'Tutorial IDs must be unique');
  assert.equal(repoIds.size, 19, 'Repo IDs must be unique');

  // Verify every visual shortcut maps to a REAL guide and REAL Master Prompt
  for (const vs of CHEAT_POINT_SHORTCUTS) {
    const promptSet = guideMap.get(`${vs.subcategoryId}/${vs.guideId}`);
    assert.ok(promptSet, `Visual shortcut ${vs.code} targets missing guide ${vs.subcategoryId}/${vs.guideId}`);
    assert.ok(
      promptSet.has(vs.promptId),
      `Visual shortcut ${vs.code} targets missing promptId ${vs.promptId} in ${vs.guideId}`
    );
  }

  const categoryIdSet = new Set(PLAYBOOK_CATEGORIES.map((c) => c.id));
  // Verify all Pustaka tutorial cross-links resolve cleanly
  for (const tut of PUSTAKA_TUTORIALS) {
    for (const link of tut.relatedLinks ?? []) {
      if (link.type === 'tutorial' && link.tutorialId) {
        assert.ok(tutorialIds.has(link.tutorialId), `Broken tutorial cross-link ${link.tutorialId} in ${tut.id}`);
      } else if (link.type === 'repo' && link.repoId) {
        assert.ok(repoIds.has(link.repoId), `Broken repo cross-link ${link.repoId} in ${tut.id}`);
      } else if (link.type === 'subcategory' && link.subCategoryId) {
        assert.ok(categoryIdSet.has(link.subCategoryId), `Broken subcategory cross-link ${link.subCategoryId} in ${tut.id}`);
      } else if (link.type === 'guide' && link.subCategoryId && link.guideId) {
        assert.ok(
          guideMap.has(`${link.subCategoryId}/${link.guideId}`),
          `Broken guide cross-link ${link.subCategoryId}/${link.guideId} in ${tut.id}`
        );
      }
    }
  }

  // Verify FAQ IDs unique
  const faqIds = new Set(FAQ_ITEMS.map((f) => f.id));
  assert.equal(faqIds.size, 21, 'All 21 FAQ IDs must be unique');
});

test('Phase 6 External URL Hygiene: Digital Products, Repositories, AI Components, and Feedback endpoint are valid HTTPS URLs', () => {
  const urls: Array<{ source: string; url: string }> = [
    { source: 'DIGITAL_PRODUCTS_CONFIG', url: DIGITAL_PRODUCTS_CONFIG.externalUrl },
    { source: 'FEEDBACK_CONFIG.endpoint', url: FEEDBACK_CONFIG.endpoint },
  ];

  for (const repo of PUSTAKA_REPOSITORIES) {
    urls.push({ source: `repo:${repo.id}`, url: repo.url });
  }
  for (const comp of REMOTION_COMPONENTS) {
    if (comp.officialUrl) urls.push({ source: `remotion:${comp.id}`, url: comp.officialUrl });
  }
  for (const skill of CLAUDE_AND_N8N_SKILL_REPOS) {
    urls.push({ source: `skill:${skill.id}`, url: skill.url });
  }

  for (const entry of urls) {
    assert.ok(!/\s/.test(entry.url), `URL contains whitespace in ${entry.source}: ${entry.url}`);
    const parsed = new URL(entry.url);
    assert.equal(parsed.protocol, 'https:', `URL must use https in ${entry.source}: ${entry.url}`);
  }

  // Verify Donation bank config intact
  assert.equal(DONATION_CONFIG.accountNumber, '7307380506');
  assert.equal(DONATION_CONFIG.maskedAccountHolder, 'F**** **K*R**');
});

test('Phase 6 Routing Parity: All canonical and legacy hash routes parse and round-trip deterministically', () => {
  const cases: Array<{ input: string; expectedView: string }> = [
    { input: '#/', expectedView: 'home' },
    { input: '#/panduan', expectedView: 'catalog' },
    { input: '#/katalog', expectedView: 'catalog' },
    { input: '#/panduan/edit-photo/color-grading-potret-editorial?prompt=mp12-owner-golden&tab=builder&sample=grading-potret-founder', expectedView: 'guide' },
    { input: '#/pustaka', expectedView: 'pustaka' },
    { input: '#/pustaka/dasar', expectedView: 'pustaka' },
    { input: '#/pustaka/tutorial/motion-graphics-claude-code-remotion', expectedView: 'pustaka' },
    { input: '#/pustaka/repo', expectedView: 'pustaka' },
    { input: '#/pustaka/skills', expectedView: 'pustaka' },
    { input: '#/tools', expectedView: 'tools-hub' },
    { input: '#/alat-bantu', expectedView: 'tools-hub' },
    { input: '#/smart-prompt', expectedView: 'smart-prompt' },
    { input: '#/cheat-point', expectedView: 'cheat-point' },
    { input: '#/cheat-point/teks?q=TLDR', expectedView: 'cheat-point' },
    { input: '#/cheat-point/visual', expectedView: 'cheat-point' },
    { input: '#/tools/tts', expectedView: 'utility' },
    { input: '#/tools/case-converter', expectedView: 'utility' },
    { input: '#/produk-digital', expectedView: 'digital-products' },
    { input: '#/faq', expectedView: 'faq' },
    { input: '#/kritik-saran', expectedView: 'feedback' },
    { input: '#/feedback', expectedView: 'feedback' },
    { input: '#/donasi', expectedView: 'donation' },
  ];

  for (const c of cases) {
    const parsed = parseHashRoute(c.input, PLAYBOOK_CATEGORIES, PILLARS);
    assert.equal(parsed.view, c.expectedView, `Route ${c.input} parsed as ${parsed.view}, expected ${c.expectedView}`);
    const serialized = buildHashRoute(parsed, PLAYBOOK_CATEGORIES);
    const reparsed = parseHashRoute(serialized, PLAYBOOK_CATEGORIES, PILLARS);
    assert.equal(reparsed.view, c.expectedView, `Round-trip failed for ${c.input} -> ${serialized}`);
  }
});

test('Phase 6 Non-Negotiable UX & TTS Development Freeze Guardrails', () => {
  const appSrc = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('V2AppHeader'), 'App must use v2 horizontal navigation header');
  assert.ok(appSrc.includes('V2Footer'), 'App must use v2 global footer');
  assert.ok(!appSrc.includes('<Sidebar '), 'App must not mount permanent v1 left Sidebar');
  assert.ok(!appSrc.includes('<RightInspector '), 'App must not mount permanent v1 RightInspector');

  const builderSrc = readFileSync(resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'), 'utf8');
  assert.ok(!builderSrc.includes('SmartPromptBuilder'), 'Smart Prompt must remain decoupled from Playbook PromptBuilderTab');

  // TTS freeze guardrail: engine/utility files intact and completely decoupled from v2 redesign layer
  const ttsFiles = [
    'src/components/TtsUtility.tsx',
    'src/utils/ttsStudioEngine.ts',
    'src/utils/indonesianTtsProsody.ts',
    'src/utils/ttsAudioExport.ts',
    'src/utils/supertonicCatalog.ts',
  ];
  for (const rel of ttsFiles) {
    const abs = resolve(process.cwd(), rel);
    assert.ok(existsSync(abs), `Frozen TTS file missing: ${rel}`);
    const content = readFileSync(abs, 'utf8');
    assert.ok(!content.includes('../v2/'), `Frozen TTS file ${rel} must not be refactored into v2 modules`);
  }
});
