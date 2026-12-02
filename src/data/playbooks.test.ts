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
import { CHEAT_POINT_SHORTCUTS } from './cheatPointShortcuts';
import { resolveVariablePlaceholder } from './variablePlaceholders';
import { localizePromptTemplate } from '../i18n/catalogTranslationsEn';
import type { CategoryId, PromptDefinition } from '../types/playbook';
import {
  compilePrompt,
  getPromptVariableDefinitions,
  isVariableVisible,
  resolveGuidePromptContext,
} from '../utils/promptParser';
import { getReferenceGuidanceForCategory } from './referenceGuidance';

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

  assert.equal(publishedGuides, 56);
  // 19 new v1.2 guides + 1 existing 0-sample Vibe Coding guide + 1 v1.5.5 Universal UI/UX guide = 21 zero-sample guides
  assert.equal(zeroSampleGuides, 21);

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

  // Edit Photo preserves legacy IDs/samples while hosting 19 prompts (13 v1.2 + 6 v1.3 Cheat Point)
  const editProduct = getGuideById('edit-photo', 'retouch-katalog-kopi');
  const editPortrait = getGuideById(
    'edit-photo',
    'color-grading-potret-editorial'
  );
  assert.ok(editProduct && editProduct.samples.length >= 1);
  assert.ok(editPortrait && editPortrait.samples.length >= 1);
  assert.equal(editPortrait.prompts.length, 19);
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

test('Owner static configurations for Produk Digital and Donasi match exact approved v1.3 requirements', () => {
  assert.equal(
    DIGITAL_PRODUCTS_CONFIG.heading,
    'Ribuan tutorial & template produk digital siap pakai (999++)'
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

test('PolaAI v1.3 F01-F11 acceptance checks: 174 prompts, 14 Cheat Point shortcuts, honest media, concrete placeholders, operational steps, AI-only photo/video, and bilingual token preservation', () => {
  // 1. Total prompts === 176 (175 v1.5.6 baseline + 1 v1.5.7 Short Movie Cinematic kickoff)
  const allPrompts = PLAYBOOK_CATEGORIES.flatMap((c) =>
    c.guides.flatMap((g) => g.prompts)
  );
  assert.equal(allPrompts.length, 176);

  // 2. All 14 exact Cheat Point GPT shortcuts exist and resolve to valid prompts
  const expectedCodes = [
    '/THROUGHOBJECT',
    '/WORMSVIEW',
    '/FREEZEACTION',
    '/CLONEEFFECT',
    '/GOLDENHOUR',
    '/SYMMETRICALSHOT',
    '/24MMWIDE',
    '/XRAY',
    '/HANDWRITER',
    '/BLUEPRINT',
    '/360VIEW',
    '/UPSCALE',
    '/RESTORE',
    '/COLORIZE',
  ];
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
  assert.deepEqual(
    CHEAT_POINT_SHORTCUTS.map((s) => s.code),
    expectedCodes
  );

  for (const shortcut of CHEAT_POINT_SHORTCUTS) {
    const targetGuide = getGuideById(shortcut.subcategoryId, shortcut.guideId);
    assert.ok(targetGuide, `Guide for ${shortcut.code} must exist`);
    const targetPrompt = targetGuide.prompts.find(
      (p) => p.id === shortcut.promptId
    );
    assert.ok(targetPrompt, `Prompt ${shortcut.promptId} for ${shortcut.code} must exist`);
    assert.ok(targetPrompt.template.trim().length > 20);
  }

  // 3. F01 Media honesty checks
  const reelsGuide = getGuideById('video-motion-graphic', 'reels-promosi-produk');
  assert.ok(reelsGuide);
  const reelsPrimaryMedia = reelsGuide.samples[0]?.videoPreview?.media;
  assert.ok(reelsPrimaryMedia);
  assert.equal(reelsPrimaryMedia.type, 'youtube');
  if (reelsPrimaryMedia.type === 'youtube') {
    assert.equal(reelsPrimaryMedia.videoId, '77e86hLOzbc');
    assert.equal(reelsPrimaryMedia.provenance, 'external-reference');
  }
  const reelsSecondMedia = reelsGuide.samples[1]?.videoPreview?.media;
  assert.ok(reelsSecondMedia);
  assert.equal(reelsSecondMedia.type, 'none');

  const explainerGuide = getGuideById('video-motion-graphic', 'explainer-fitur-saas');
  assert.ok(explainerGuide);
  assert.equal(explainerGuide.samples[0]?.previewType, 'mockup');
  assert.equal(explainerGuide.samples[0]?.mockupPreview?.kind, 'motion-ui-explainer');
  assert.equal(
    JSON.stringify(explainerGuide.samples).includes('video_motion_sneaker'),
    false
  );

  const cinematicAd = getGuideById('video-cinematic', 'iklan-sinematik-produk');
  assert.ok(cinematicAd);
  assert.equal(cinematicAd.samples[0]?.videoPreview?.media?.type, 'storyboard');

  // WS-06: film-pendek-brand-story stays intact WITHOUT Google Drive video / thumbnail
  const brandStory = getGuideById('video-cinematic', 'film-pendek-brand-story');
  assert.ok(brandStory);
  const brandStoryMedia = brandStory.samples[0]?.videoPreview?.media;
  assert.ok(brandStoryMedia);
  assert.equal(brandStoryMedia.type, 'none');
  assert.equal(brandStory.samples[0]?.videoPreview?.duration, undefined);
  assert.equal(brandStory.samples[0]?.videoPreview?.fps, undefined);
  assert.equal(brandStory.samples[0]?.videoPreview?.resolution, undefined);
  assert.equal(brandStory.samples[1]?.videoPreview?.media?.type, 'none');
  assert.equal(
    JSON.stringify(brandStory.samples).includes('18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q'),
    false
  );
  assert.equal(
    JSON.stringify(brandStory.samples).includes('film-pendek-thumbnail.png'),
    false
  );
  assert.equal(
    JSON.stringify(brandStory.samples).includes('video_cinematic_parfum'),
    false
  );
  assert.equal(
    JSON.stringify(brandStory.samples).includes('JcpIolOH52Q'),
    false
  );

  // WS-06: short-movie-cinematic exclusively owns the Google Drive video & thumbnail + 11 inputs + 14-point AI Planner prompt
  const shortMovie = getGuideById('video-cinematic', 'short-movie-cinematic');
  assert.ok(shortMovie, 'short-movie-cinematic guide must exist in video-cinematic');
  const shortMovieMedia = shortMovie.samples[0]?.videoPreview?.media;
  assert.ok(shortMovieMedia);
  assert.equal(shortMovieMedia.type, 'google-drive');
  if (shortMovieMedia.type === 'google-drive') {
    assert.equal(shortMovieMedia.fileId, '18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q');
    assert.equal(
      shortMovieMedia.url,
      'https://drive.google.com/file/d/18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q/view'
    );
    assert.equal(shortMovieMedia.thumbnailUrl, '/media/film-pendek-thumbnail.png');
    assert.equal(shortMovieMedia.provenance, 'external-reference');
  }
  const shortMovieResolved = resolveGuidePromptContext(
    shortMovie,
    undefined,
    undefined,
    'id',
    'video-cinematic'
  );
  assert.equal(shortMovieResolved.variableNames.length, 11);
  for (const requiredVar of [
    'Judul / Tema Cerita',
    'Genre',
    'Sinopsis / Ide Cerita',
    'Karakter Utama',
    'Latar Tempat & Waktu',
    'Suasana Visual',
    'Durasi Target',
    'Rasio Video',
    'Dialog / Narasi',
    'Gaya Audio',
    'Referensi Visual (Opsional)',
  ]) {
    assert.ok(
      shortMovieResolved.variableNames.includes(requiredVar),
      `short-movie-cinematic must include variable [${requiredVar}]`
    );
  }
  assert.ok(shortMovieResolved.promptTemplate.includes('14.'));
  assert.ok(/persetujuan|approval/i.test(shortMovieResolved.promptTemplate));

  // 4. F05 Concrete variable placeholders for 100% of variables in ID & EN
  for (const prompt of allPrompts) {
    const defsId = getPromptVariableDefinitions(prompt.template, prompt.variables, 'id');
    const defsEn = getPromptVariableDefinitions(prompt.template, prompt.variables, 'en');
    for (const def of defsId) {
      assert.ok(def.placeholder && def.placeholder.trim().length > 0);
      assert.equal(
        /^masukkan\b/i.test(def.placeholder),
        false,
        `Variable [${def.name}] on ${prompt.id} must not use generic "Masukkan..." placeholder (got: ${def.placeholder})`
      );
      assert.ok(resolveVariablePlaceholder(def.name, 'id').length > 0);
    }
    for (const def of defsEn) {
      assert.ok(def.placeholder && def.placeholder.trim().length > 0);
      assert.equal(
        /^enter\b/i.test(def.placeholder),
        false,
        `Variable [${def.name}] on ${prompt.id} must not use generic "Enter..." placeholder (got: ${def.placeholder})`
      );
    }

    // 7. F11 Bilingual token preservation
    const localizedEn = localizePromptTemplate(prompt, 'en');
    for (const def of defsId) {
      assert.ok(
        localizedEn.includes(`[${def.name}]`),
        `EN localized template for ${prompt.id} must preserve canonical [${def.name}]`
      );
    }
  }

  // 5. F06 Zero boilerplate "Catat keluaran tahap ini" across all 54 guides
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      const allSteps = [
        ...guide.workflowSteps,
        ...(guide.pathways?.flatMap((p) => p.workflowSteps) ?? []),
      ];
      for (const step of allSteps) {
        assert.equal(
          step.description.includes('Catat keluaran tahap ini'),
          false,
          `Guide ${guide.id} step ${step.stepNumber} still contains boilerplate copy`
        );
      }
    }
  }

  // 6. F09 AI-Only Photo & Video workflows: zero mandatory legacy manual editors
  const photoVideoSubIds: CategoryId[] = [
    'video-motion-graphic',
    'video-cinematic',
    'edit-photo',
    'upgrade-photo',
    'generasi-gambar-ai',
    'thumbnail-youtube',
    'video-affiliate',
  ];
  const forbiddenLegacyEditors = /\b(canva|figma|capcut|photoshop|lightroom)\b/i;

  for (const subId of photoVideoSubIds) {
    const sub = getCategoryById(subId);
    assert.ok(sub, `Sub-category ${subId} must exist`);
    for (const guide of sub.guides) {
      const allTools = [
        ...guide.toolStack,
        ...(guide.pathways?.flatMap((p) => p.toolStack) ?? []),
      ];
      for (const tool of allTools) {
        assert.equal(
          forbiddenLegacyEditors.test(tool),
          false,
          `Photo/video guide ${guide.id} toolStack must not require legacy manual editor: "${tool}"`
        );
      }

      const allSteps = [
        ...guide.workflowSteps,
        ...(guide.pathways?.flatMap((p) => p.workflowSteps) ?? []),
      ];
      for (const step of allSteps) {
        assert.equal(
          forbiddenLegacyEditors.test(step.tool),
          false,
          `Photo/video guide ${guide.id} step ${step.stepNumber} tool must not require legacy editor: "${step.tool}"`
        );
        assert.equal(
          forbiddenLegacyEditors.test(step.title) ||
            forbiddenLegacyEditors.test(step.description),
          false,
          `Photo/video guide ${guide.id} step ${step.stepNumber} must stay AI-only (found legacy editor mention)`
        );
      }
    }
  }
});

test('PolaAI v1.5.5 WS-01..WS-04: Motion Graphic 3 AI executors, Jingle Brand non-variable markers, Universal UI/UX guide, and 9-category reference guidance', () => {
  // WS-01: Motion Graphic reels-promosi-produk has 3 AI-only executors with preserveInputsOnSwitch
  const reels = getGuideById('video-motion-graphic', 'reels-promosi-produk');
  assert.ok(reels);
  assert.equal(reels.workflowMode, 'multi-role');
  assert.ok(reels.pathways && reels.pathways.length === 3);
  assert.deepEqual(
    reels.pathways.map((p) => p.id),
    ['claude-code-remotion', 'google-gemini-neon', 'ai-video-generator']
  );

  for (const pathway of reels.pathways) {
    assert.equal(pathway.preserveInputsOnSwitch, true);
    if (pathway.id === 'claude-code-remotion') {
      assert.equal(
        pathway.tutorialLink?.tutorialId,
        'motion-graphics-claude-code-remotion'
      );
    } else {
      assert.equal(pathway.tutorialLink, undefined);
    }
  }
  const neon = reels.pathways.find((p) => p.id === 'google-gemini-neon');
  assert.ok(neon);
  assert.ok(neon.ownerValidatedBadge?.id && neon.ownerValidatedBadge?.en);
  assert.ok(
    neon.limitations &&
      neon.limitations.id.trim().length > 20 &&
      neon.limitations.en.trim().length > 20
  );

  // WS-02: Jingle Brand excludes literal markers [Intro], [Hook], [Tagline]
  const jingle = getGuideById('jingle-musik', 'jingle-brand-iklan');
  assert.ok(jingle);
  const jingleResolved = resolveGuidePromptContext(jingle);
  assert.equal(jingleResolved.variableNames.includes('Intro'), false);
  assert.equal(jingleResolved.variableNames.includes('Hook'), false);
  assert.equal(jingleResolved.variableNames.includes('Tagline'), false);
  assert.ok(jingleResolved.variableNames.includes('Genre Musik'));
  assert.ok(jingleResolved.variableNames.includes('Instrumen'));
  assert.ok(jingleResolved.variableNames.includes('Mood Musik'));
  assert.ok(jingleResolved.variableNames.includes('Durasi Jingle'));

  // WS-03: Universal UI/UX is first guide in uiux-design-upgrade, preserves existing case studies
  const uiuxSub = getCategoryById('uiux-design-upgrade');
  assert.ok(uiuxSub);
  assert.equal(uiuxSub.guides[0].id, 'uiux-universal-website-aplikasi');
  assert.ok(uiuxSub.guides.some((g) => g.id === 'redesign-dashboard-saas'));
  assert.ok(uiuxSub.guides.some((g) => g.id === 'audit-upgrade-checkout'));
  const universalUiux = uiuxSub.guides[0];
  assert.equal(universalUiux.workflowMode, 'multi-role');
  assert.equal(universalUiux.samples.length, 0);
  const uiuxResolved = resolveGuidePromptContext(universalUiux);
  const existingIssuesDef = uiuxResolved.variableDefinitions.find(
    (d) => d.name === 'Permasalahan Existing'
  );
  assert.ok(existingIssuesDef);
  assert.equal(
    isVariableVisible(existingIssuesDef, { 'Jenis Pekerjaan': 'Buat Desain Baru' }),
    false
  );
  assert.equal(
    isVariableVisible(existingIssuesDef, { 'Jenis Pekerjaan': 'Upgrade Desain Existing' }),
    true
  );
  assert.equal(
    isVariableVisible(existingIssuesDef, { 'Jenis Pekerjaan': 'Audit UI/UX' }),
    true
  );

  // WS-04: Reference guidance covers exactly the 9 approved visual/UI categories
  const expectedRefCats: CategoryId[] = [
    'video-motion-graphic',
    'video-cinematic',
    'video-affiliate',
    'edit-photo',
    'upgrade-photo',
    'poster-selling',
    'poster-carousel',
    'thumbnail-youtube',
    'uiux-design-upgrade',
  ];
  for (const catId of expectedRefCats) {
    assert.ok(
      getReferenceGuidanceForCategory(catId),
      `Expected reference guidance for ${catId}`
    );
  }
  assert.equal(getReferenceGuidanceForCategory('tugas-harian-excel'), null);
});

