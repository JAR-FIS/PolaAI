import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
  PILLARS,
  PLAYBOOK_CATEGORIES,
  UTILITIES,
} from '../data/playbooks';
import {
  VISUAL_PROMPT_DESIGN_PROFILES,
  composeDesignPreferencesBlock,
  resolveDesignPreferencesForPrompt,
} from '../data/creativeDesignPreferences';
import {
  composeMasterPromptFinal,
  countCollaborationProtocolOccurrences,
} from '../utils/collaborationProtocol';
import {
  resolveGuidePromptContext,
  searchWorkspace,
} from '../utils/promptParser';
import {
  normalizeSearchText,
  parseSearchQuery,
} from '../utils/searchRelevance';
import { resolveAdaptiveGuideExperience } from './adaptiveGuideExperience';
import { filterCatalogGuides } from './phase2Helpers';
import {
  groupGlobalSearchResults,
  type V2SearchGroupId,
} from './phase5SearchHelpers';
import {
  UNIFIED_WORKSPACE_ROLLOUT_MODE,
  getMissingRequiredVariableNames,
  isUnifiedWorkspaceGuide,
  resolveUnifiedDeepLinkTarget,
} from './unifiedWorkspaceHelpers';
import { TUTORIAL_VIDEO_LIST } from './tutorialVideos';
import { WORKFLOW_POSTERS } from './workflowVisualMapping';

test('Part A: Shared PromptBuilderTab form uses strict top alignment across breakpoints with consistent control heights', () => {
  const promptTabSrc = readFileSync(
    resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'),
    'utf8'
  );

  // Must use top alignment (items-start), NEVER bottom alignment (items-end) on variable grids
  assert.equal(
    promptTabSrc.includes('items-end'),
    false,
    'PromptBuilderTab variable grids must not use items-end bottom alignment'
  );
  assert.ok(promptTabSrc.includes('data-form-alignment="top"'));
  assert.ok(promptTabSrc.includes('sm:items-start'));
  assert.ok(promptTabSrc.includes('xl:items-start'));
  assert.ok(promptTabSrc.includes('data-form-field-wrapper="true"'));
  assert.ok(promptTabSrc.includes('min-h-[42px]'));
});

test('Part B: Search normalization, 58/58 guide indexing, zero duplicates per group, and group expansion work cleanly', () => {
  assert.equal(
    normalizeSearchText('  Desain Poster-Acara & Undangan! '),
    'desain poster acara undangan'
  );
  assert.deepEqual(parseSearchQuery('Poster   Acara!').meaningfulTokens, [
    'poster',
    'acara',
  ]);

  // Every single one of the 58 guides MUST appear under Panduan Pekerjaan (type: 'guide')
  // when searched by its title — including guides with 0 samples!
  let totalGuides = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      totalGuides += 1;
      const raw = searchWorkspace(
        PLAYBOOK_CATEGORIES,
        UTILITIES,
        PILLARS,
        guide.title
      );
      const guideMatch = raw.find(
        (r) => r.type === 'guide' && r.guideId === guide.id
      );
      assert.ok(
        guideMatch,
        `Guide "${guide.id}" ("${guide.title}") must be indexed as type="guide" in Global Search`
      );

      const catalogMatches = filterCatalogGuides(PLAYBOOK_CATEGORIES, {
        pillarId: 'all',
        subCategoryId: 'all',
        role: 'all',
        query: guide.title,
        lang: 'id',
      });
      assert.ok(
        catalogMatches.some((item) => item.guide.id === guide.id),
        `Guide "${guide.id}" must be indexed in Catalog Search`
      );
    }
  }
  assert.equal(totalGuides, 58);

  // Zero duplicate IDs inside any grouped search section & expand toggle reveals remaining items
  const posterRaw = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'poster'
  );
  const collapsed = groupGlobalSearchResults(posterRaw, 'id', {
    maxPerGroup: 3,
    query: 'poster',
  });
  for (const section of collapsed.sections) {
    const ids = section.items.map((i) => i.result.id);
    assert.equal(
      new Set(ids).size,
      ids.length,
      `Duplicate items found in search group "${section.id}"`
    );
  }

  const guidesSectionCollapsed = collapsed.sections.find(
    (s) => s.id === 'panduan'
  );
  assert.ok(guidesSectionCollapsed);
  if (guidesSectionCollapsed.totalInGroup > 3) {
    assert.equal(guidesSectionCollapsed.items.length, 3);
    const expanded = groupGlobalSearchResults(posterRaw, 'id', {
      maxPerGroup: 3,
      query: 'poster',
      expandedGroups: new Set<V2SearchGroupId>(['panduan']),
    });
    const guidesSectionExpanded = expanded.sections.find(
      (s) => s.id === 'panduan'
    );
    assert.ok(guidesSectionExpanded);
    assert.equal(
      guidesSectionExpanded.items.length,
      guidesSectionExpanded.totalInGroup
    );
  }
});

test('Part B6: All 17+ Global Search & Catalog Search regression queries rank target playbooks accurately', () => {
  const exactTop1Queries: Array<{
    query: string;
    expectedGuideId: string;
    lang?: 'id' | 'en';
  }> = [
    { query: 'poster acara', expectedGuideId: 'desain-poster-acara-undangan' },
    {
      query: 'desain poster acara',
      expectedGuideId: 'desain-poster-acara-undangan',
    },
    { query: 'undangan', expectedGuideId: 'desain-poster-acara-undangan' },
    { query: 'flyer acara', expectedGuideId: 'desain-poster-acara-undangan' },
    { query: 'ppt', expectedGuideId: 'presentasi-slide-powerpoint' },
    { query: 'powerpoint', expectedGuideId: 'presentasi-slide-powerpoint' },
    { query: 'buat slide', expectedGuideId: 'presentasi-slide-powerpoint' },
    {
      query: 'event poster',
      expectedGuideId: 'desain-poster-acara-undangan',
      lang: 'en',
    },
    {
      query: 'invitation',
      expectedGuideId: 'desain-poster-acara-undangan',
      lang: 'en',
    },
    {
      query: 'general presentation',
      expectedGuideId: 'presentasi-slide-powerpoint',
      lang: 'en',
    },
    {
      query: 'poster hard selling',
      expectedGuideId: 'poster-hard-selling-promo',
    },
    {
      query: 'poster soft selling',
      expectedGuideId: 'poster-soft-selling-edukasi',
    },
    {
      query: 'thumbnail youtube',
      expectedGuideId: 'thumbnail-youtube-berbasis-tujuan',
    },
    { query: 'carousel', expectedGuideId: 'carousel-edukasi-7-slide' },
    { query: 'motion graphic', expectedGuideId: 'reels-promosi-produk' },
    {
      query: 'vibe coding',
      expectedGuideId: 'arsitektur-multi-role-vibe-coding',
    },
    // Neighbor preservation checks
    {
      query: 'pitch deck investor',
      expectedGuideId: 'pitch-deck-investor-10-slide',
    },
    {
      query: 'materi ajar',
      expectedGuideId: 'slide-mengajar-interaktif-kurmer',
    },
  ];

  for (const { query, expectedGuideId, lang = 'id' } of exactTop1Queries) {
    // 1. Global Search -> Panduan Pekerjaan group #1
    const raw = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, query);
    const grouped = groupGlobalSearchResults(raw, lang, {
      maxPerGroup: 4,
      query,
    });
    const guidesSection = grouped.sections.find((s) => s.id === 'panduan');
    assert.ok(
      guidesSection && guidesSection.items.length > 0,
      `Global Search "${query}" must return results in Panduan Pekerjaan`
    );
    assert.equal(
      guidesSection.items[0].result.guideId,
      expectedGuideId,
      `Global Search "${query}" expected #1 guide "${expectedGuideId}", got "${guidesSection.items[0].result.guideId}" (top 4: ${guidesSection.items.map((i) => i.result.guideId ?? i.result.subCategoryId).join(', ')})`
    );

    // 2. Catalog Search -> #1
    const catalog = filterCatalogGuides(PLAYBOOK_CATEGORIES, {
      pillarId: 'all',
      subCategoryId: 'all',
      role: 'all',
      query,
      lang,
    });
    assert.ok(
      catalog.length > 0,
      `Catalog Search "${query}" must return results`
    );
    assert.equal(
      catalog[0].guide.id,
      expectedGuideId,
      `Catalog Search "${query}" expected #1 guide "${expectedGuideId}", got "${catalog[0].guide.id}"`
    );
  }

  // Edit foto: must surface photo editing playbooks at top of both Global & Catalog search
  const editFotoPhotoIds = new Set([
    'color-grading-potret-editorial',
    'retouching-komersial-natural',
    'ganti-pakaian-latar-foto',
    'upscale-restorasi-4k',
    'perbaikan-pencahayaan-lowlight',
    'foto-produk-studio-komersial',
    'foto-produk-lifestyle-natural',
  ]);
  const editFotoRaw = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'edit foto'
  );
  const editFotoGrouped = groupGlobalSearchResults(editFotoRaw, 'id', {
    maxPerGroup: 4,
    query: 'edit foto',
  });
  const editFotoGuides = editFotoGrouped.sections.find(
    (s) => s.id === 'panduan'
  );
  assert.ok(editFotoGuides && editFotoGuides.items.length >= 2);
  assert.ok(
    editFotoGuides.items.some((item) =>
      editFotoPhotoIds.has(item.result.guideId ?? '')
    ),
    `Global Search "edit foto" expected photo guides in top results, got "${editFotoGuides.items.map((i) => i.result.guideId ?? i.result.id).join(', ')}"`
  );

  const editFotoCatalog = filterCatalogGuides(PLAYBOOK_CATEGORIES, {
    pillarId: 'all',
    subCategoryId: 'all',
    role: 'all',
    query: 'edit foto',
    lang: 'id',
  });
  assert.ok(
    editFotoCatalog.length >= 2 &&
      editFotoPhotoIds.has(editFotoCatalog[0].guide.id),
    `Catalog Search "edit foto" expected photo guide at #1, got "${editFotoCatalog[0]?.guide.id}"`
  );
});

test('Part C & D: 58/58 Unified Workspace Rollout, 0 legacy layout, full inventory, and 178/178 Master Prompt integrity', () => {
  assert.equal(UNIFIED_WORKSPACE_ROLLOUT_MODE, 'all-guides');

  // Verify V2GuideDetailView delegates unconditionally to V2UnifiedGuideWorkspace (0 legacy layout)
  const detailSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2GuideDetailView.tsx'),
    'utf8'
  );
  assert.ok(detailSrc.includes('<V2UnifiedGuideWorkspace'));
  assert.equal(detailSrc.includes('isUnifiedWorkspacePilotGuide'), false);
  assert.equal(detailSrc.includes('v2-guide-stage-nav'), false);
  assert.equal(detailSrc.includes('v2-toggle-full-guide-btn'), false);
  assert.equal(detailSrc.includes('v2-guide-start-prompt-cta'), false);
  assert.equal(detailSrc.includes('readingMode'), false);

  const unifiedSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2UnifiedGuideWorkspace.tsx'),
    'utf8'
  );
  assert.ok(unifiedSrc.includes('data-workspace-mode="unified"'));
  assert.ok(unifiedSrc.includes('<StaticWebToolChoices'));
  assert.equal(unifiedSrc.includes('v2-guide-stage-nav'), false);
  assert.equal(unifiedSrc.includes('v2-toggle-full-guide-btn'), false);
  assert.equal(unifiedSrc.includes('type="file"'), false);
  assert.equal(unifiedSrc.includes('@google/genai'), false);

  // Backward-compatible deep-link resolution (including ?sample= support)
  assert.equal(resolveUnifiedDeepLinkTarget('workflow'), 'help');
  assert.equal(resolveUnifiedDeepLinkTarget('cautions'), 'review');
  assert.equal(resolveUnifiedDeepLinkTarget('prompt'), 'prompt');
  assert.equal(resolveUnifiedDeepLinkTarget(undefined, 'mp1'), 'prompt');
  assert.equal(
    resolveUnifiedDeepLinkTarget(undefined, undefined, 'sample-1'),
    'examples'
  );

  // Full inventory audit across all 5 work pillars
  const workPillars = PILLARS.filter((p) => p.id !== 'quick-utilities');
  assert.equal(workPillars.length, 5);
  assert.equal(PLAYBOOK_CATEGORIES.length, 29);
  assert.equal(Object.keys(WORKFLOW_POSTERS).length, 4);
  assert.equal(TUTORIAL_VIDEO_LIST.length, 19);

  let unifiedGuideCount = 0;
  let quickStartCount = 0;
  let guidedWorkflowCount = 0;
  let totalPrompts = 0;
  let totalSamples = 0;
  let designPrefPromptCount = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      assert.equal(isUnifiedWorkspaceGuide(guide.id), true);
      unifiedGuideCount += 1;
      totalSamples += guide.samples.length;

      const exp = resolveAdaptiveGuideExperience({
        guide,
        subCategoryId: cat.id,
        activePrompt: guide.prompts[0],
        activePathway: guide.pathways?.[0] ?? null,
        lang: 'id',
      });
      if (exp.pattern === 'quick-start') quickStartCount += 1;
      else guidedWorkflowCount += 1;

      for (const prompt of guide.prompts) {
        totalPrompts += 1;
        const ctx = resolveGuidePromptContext(
          guide,
          prompt.id,
          guide.pathways?.[0]?.id,
          'id',
          cat.id
        );
        const designFields = resolveDesignPreferencesForPrompt(
          prompt.id,
          ctx.variableNames
        );
        if (designFields.length > 0) {
          designPrefPromptCount += 1;
        }

        // Verify empty design preferences never trigger required errors
        const filledAllCore: Record<string, string> = {};
        for (const v of ctx.variableDefinitions) {
          filledAllCore[v.name] = 'Contoh Nilai Valid';
        }
        assert.deepEqual(
          getMissingRequiredVariableNames(
            [...ctx.variableDefinitions, ...designFields],
            filledAllCore
          ),
          [],
          `Optional/design fields must never report missing required errors on ${guide.id}/${prompt.id}`
        );

        // Verify Pedoman Instruksi Kerja appears exactly once in both ID and EN
        for (const lang of ['id', 'en'] as const) {
          const designBlock =
            designFields.length > 0
              ? composeDesignPreferencesBlock(designFields, {}, lang)
              : undefined;
          const composed = composeMasterPromptFinal(
            ctx.promptTemplate,
            filledAllCore,
            {
              allowedVariables: ctx.variableNames,
              lang,
              designPreferencesBlock: designBlock,
            }
          );
          assert.equal(
            countCollaborationProtocolOccurrences(composed.compiledPrompt),
            1,
            `Expected Work Instruction Guidelines exactly once on ${guide.id}/${prompt.id} (${lang})`
          );
          assert.equal(
            composed.segments.map((s) => s.content).join(''),
            composed.compiledPrompt,
            `Preview vs Copy mismatch on ${guide.id}/${prompt.id} (${lang})`
          );
        }
      }
    }
  }

  assert.equal(unifiedGuideCount, 58);
  assert.equal(quickStartCount, 36);
  assert.equal(guidedWorkflowCount, 22);
  assert.equal(totalPrompts, 178);
  assert.equal(totalSamples, 69);
  assert.equal(designPrefPromptCount, 65);
  assert.equal(Object.keys(VISUAL_PROMPT_DESIGN_PROFILES).length, 65);
});
