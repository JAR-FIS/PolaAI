import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import { V2_PRIMARY_NAV } from './navigationMap';
import {
  GUIDE_WORKFLOW_VISUAL_MAP,
  WORKFLOW_EN_POSTER_NOTICE,
  WORKFLOW_POSTERS,
  resolveGuideVisualWorkflow,
  type WorkflowPosterId,
} from './workflowVisualMapping';

test('Phase 6A Poster Assets: all 4 local WebP workflow posters exist on disk and are crisp non-empty files', () => {
  const expectedFiles: Array<{ id: WorkflowPosterId; file: string; steps: number }> = [
    { id: 'A', file: 'public/media/workflows/workflow-motion-graphic.webp', steps: 10 },
    { id: 'B', file: 'public/media/workflows/workflow-vibe-coding.webp', steps: 9 },
    { id: 'C', file: 'public/media/workflows/workflow-uiux-design.webp', steps: 10 },
    { id: 'D', file: 'public/media/workflows/workflow-general.webp', steps: 5 },
  ];

  for (const item of expectedFiles) {
    const absPath = resolve(process.cwd(), item.file);
    assert.ok(existsSync(absPath), `Missing workflow poster file: ${item.file}`);
    const size = statSync(absPath).size;
    assert.ok(size > 50_000, `Poster file unexpectedly small (${size} bytes): ${item.file}`);
    assert.ok(size < 1_000_000, `Poster WebP file unexpectedly huge (${size} bytes): ${item.file}`);

    const def = WORKFLOW_POSTERS[item.id];
    assert.equal(def.assetPath, `/${item.file.replace(/^public\//, '')}`);
    assert.equal(def.transcriptSteps.length, item.steps, `Expected ${item.steps} transcript steps for Poster ${item.id}`);
    assert.ok(def.alt.id.length > 30, `Poster ${item.id} needs descriptive ID alt text`);
    assert.ok(def.alt.en.length > 30, `Poster ${item.id} needs descriptive EN alt text`);

    for (const s of def.transcriptSteps) {
      assert.ok(s.title.id.trim().length > 3);
      assert.ok(s.title.en.trim().length > 3);
      assert.ok(s.detail.id.trim().length > 10);
      assert.ok(s.detail.en.trim().length > 10);
    }
  }

  assert.ok(WORKFLOW_EN_POSTER_NOTICE.toLowerCase().includes('indonesian'));
});

test('Phase 6A 56-Guide Coverage: every single guide is explicitly mapped with 3-6 steps, honest roles, and zero sample contamination', () => {
  const allGuides: Array<{ subCategory: (typeof PLAYBOOK_CATEGORIES)[number]; guide: (typeof PLAYBOOK_CATEGORIES)[number]['guides'][number] }> = [];
  let totalSamples = 0;

  for (const subCategory of PLAYBOOK_CATEGORIES) {
    for (const guide of subCategory.guides) {
      allGuides.push({ subCategory, guide });
      totalSamples += guide.samples?.length ?? 0;

      // Verify posters are NEVER mixed into guide.samples
      for (const sample of guide.samples ?? []) {
        const beforeUrl = sample.beforeAfter?.imageUrl ?? '';
        const thumbUrl = sample.videoPreview?.thumbnailUrl ?? '';
        assert.ok(
          !beforeUrl.includes('/media/workflows/'),
          `Workflow poster must NOT be inside samples (${guide.id}/${sample.id})`
        );
        assert.ok(
          !thumbUrl.includes('/media/workflows/'),
          `Workflow poster must NOT be inside samples (${guide.id}/${sample.id})`
        );
      }
    }
  }

  assert.equal(allGuides.length, 58, 'Expected exactly 58 guides');
  assert.equal(totalSamples, 69, 'Sample count must remain untouched at 69');

  const mappedKeys = Object.keys(GUIDE_WORKFLOW_VISUAL_MAP);
  assert.equal(mappedKeys.length, 58, 'Expected explicit visual workflow mapping for all 58 guides');

  const countsByPoster: Record<WorkflowPosterId, number> = { A: 0, B: 0, C: 0, D: 0 };

  for (const { subCategory, guide } of allGuides) {
    assert.ok(
      GUIDE_WORKFLOW_VISUAL_MAP[guide.id],
      `Guide ${guide.id} (${subCategory.id}) is missing from explicit GUIDE_WORKFLOW_VISUAL_MAP`
    );

    const matchedPathway =
      guide.id === 'reels-promosi-produk'
        ? guide.pathways?.find((p) => p.id === 'google-gemini-neon') ?? null
        : guide.pathways?.[0] ?? null;

    const resolvedId = resolveGuideVisualWorkflow(guide, subCategory, 'id', matchedPathway);
    const resolvedEn = resolveGuideVisualWorkflow(guide, subCategory, 'en', matchedPathway);

    countsByPoster[GUIDE_WORKFLOW_VISUAL_MAP[guide.id].posterId]++;

    if (resolvedId.posterRelevance === 'primary') {
      assert.ok(resolvedId.poster !== null && resolvedId.showPosterCta === true);
    } else {
      assert.equal(resolvedId.poster, null);
      assert.equal(resolvedId.showPosterCta, false);
    }

    assert.ok(
      resolvedId.steps.length >= 3 && resolvedId.steps.length <= 6,
      `Guide ${guide.id} must have 3-6 visual workflow steps, got ${resolvedId.steps.length}`
    );
    assert.equal(resolvedId.steps.length, resolvedEn.steps.length);

    // Crucial guardrail: single-agent guides must NEVER force a 2-AI flow (planner + executor simultaneously)
    const effectiveMode = guide.workflowMode ?? 'single-agent';
    if (effectiveMode === 'single-agent') {
      const roles = new Set(resolvedId.steps.map((s) => s.role));
      assert.ok(
        !(roles.has('planner') && roles.has('executor')),
        `Single-agent guide ${guide.id} must not force 2 AI roles (planner + executor)`
      );
    }

    // Attribution must strictly match honest copy
    assert.ok(
      resolvedId.attributionText === 'Berdasarkan pengalaman praktik pengembang PolaAI.' ||
        resolvedId.attributionText === 'Pola kerja yang disesuaikan dengan panduan ini.',
      `Unexpected ID attribution for ${guide.id}: ${resolvedId.attributionText}`
    );
    assert.ok(
      resolvedEn.attributionText === "Based on the PolaAI developer's hands-on workflow experience." ||
        resolvedEn.attributionText === 'Workflow adapted to this guide.',
      `Unexpected EN attribution for ${guide.id}: ${resolvedEn.attributionText}`
    );
  }

  // Exact poster breakdown verification in mapping registry
  assert.equal(countsByPoster.A, 3, 'Expected 3 Motion Graphic guides mapped to Poster A');
  assert.equal(countsByPoster.B, 3, 'Expected 3 Multi-Role Coding guides mapped to Poster B');
  assert.equal(countsByPoster.C, 3, 'Expected 3 UI/UX guides mapped to Poster C');
  assert.equal(countsByPoster.D, 49, 'Expected 49 general/domain-adapted guides mapped to Poster D');
});

test('Phase 6A Pathway Honesty: reels-promosi-produk shows Poster A ONLY on Gemini Neon and hides it on Claude Code + Remotion', () => {
  const sub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'video-motion-graphic');
  assert.ok(sub);
  const guide = sub.guides.find((g) => g.id === 'reels-promosi-produk');
  assert.ok(guide && guide.pathways && guide.pathways.length === 3);

  const neonPathway = guide.pathways.find((p) => p.id === 'google-gemini-neon')!;
  const remotionPathway = guide.pathways.find((p) => p.id === 'claude-code-remotion')!;

  const neonRes = resolveGuideVisualWorkflow(guide, sub, 'id', neonPathway);
  const remotionRes = resolveGuideVisualWorkflow(guide, sub, 'id', remotionPathway);

  assert.equal(neonRes.poster?.id, 'A');
  assert.equal(neonRes.showPosterCta, true);
  assert.equal(remotionRes.poster, null);
  assert.equal(remotionRes.showPosterCta, false);
  assert.ok(neonRes.toolFlexibilityNote?.includes('Google Gemini Neon'));
  assert.ok(remotionRes.toolFlexibilityNote?.includes('Claude Code + Remotion'));
  assert.ok(!remotionRes.toolFlexibilityNote?.includes('Gemini'));
});

test('Phase 6A Product Digital Highlight & Navigation Guardrails: 4 primary nav menus preserved + Header and Homepage highlights wired', () => {
  assert.equal(V2_PRIMARY_NAV.length, 4, 'Primary navigation must remain exactly 4 menus');
  assert.deepEqual(
    V2_PRIMARY_NAV.map((n) => n.id),
    ['beranda', 'panduan', 'belajar-ai', 'alat-bantu']
  );

  const headerSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2AppHeader.tsx'),
    'utf8'
  );
  assert.ok(!headerSrc.includes('v2-header-digital-products-btn'));

  const homeSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2HomeView.tsx'),
    'utf8'
  );
  assert.ok(homeSrc.includes('Jelajahi 999++ Produk Digital'));
  assert.ok(homeSrc.includes('produk digital gratis'));
  assert.ok(homeSrc.includes('Lihat Produk Digital'));
  assert.ok(homeSrc.includes('v2-home-digital-products-section'));

  const footerSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2Footer.tsx'),
    'utf8'
  );
  assert.ok(!footerSrc.includes('Statis'));
  assert.ok(footerSrc.includes('100% Gratis'));

  const detailSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2GuideDetailView.tsx'),
    'utf8'
  );
  assert.ok(
    detailSrc.includes('<V2UnifiedGuideWorkspace'),
    'V2GuideDetailView must delegate all 58 guides to V2UnifiedGuideWorkspace'
  );

  const unifiedSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2UnifiedGuideWorkspace.tsx'),
    'utf8'
  );
  const introPos = unifiedSrc.indexOf('data-testid="v2-guide-intro"');
  const promptPos = unifiedSrc.indexOf('data-testid="v2-guide-section-prompt"');
  const visualPos = unifiedSrc.indexOf('<V2GuideVisualWorkflowSection');
  assert.ok(
    introPos > 0 && promptPos > introPos,
    'Unified Workspace must render compact intro before direct Master Prompt workspace'
  );
  assert.ok(
    visualPos > promptPos,
    'Visual workflow section must be consolidated in contextual help after the direct Master Prompt workspace'
  );
});
