import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../data/playbooks';
import { searchWorkspace } from '../utils/promptParser';
import { V2_PRIMARY_NAV, getV2FeaturedGuides } from './navigationMap';
import { resolveGuideVisualWorkflow } from './workflowVisualMapping';

test('Phase 1 Homepage: Clean Hero with exact copy, 5 uniform lowercase search examples, and exact section order', () => {
  const homeSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2HomeView.tsx'),
    'utf8'
  );

  // Exact hero headline & single description
  assert.ok(homeSrc.includes('Bekerja dengan AI, kini lebih mudah.'));
  assert.ok(
    homeSrc.includes(
      'Temukan Master Prompt siap pakai dan panduan bekerja dengan AI sesuai kebutuhanmu.'
    )
  );

  // Uniform lowercase search examples
  const expectedExamples = [
    'vibe coding',
    'buat poster',
    'tulis caption',
    'edit foto',
    'buat video',
  ];
  for (const ex of expectedExamples) {
    assert.ok(homeSrc.includes(`'${ex}'`), `Homepage must include search example "${ex}"`);
    const matches = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, ex);
    assert.ok(matches.length > 0, `Search example "${ex}" must return real results`);
  }

  // Hero has zero extra CTA buttons or clutter
  const heroStart = homeSrc.indexOf('data-testid="v2-home-hero"');
  const howStart = homeSrc.indexOf('data-testid="v2-home-how-it-works"');
  const featuredStart = homeSrc.indexOf('data-testid="v2-home-featured-tasks"');
  const benefitsStart = homeSrc.indexOf('data-testid="v2-home-benefits"');
  const digitalStart = homeSrc.indexOf('data-testid="v2-home-digital-products-section"');

  assert.ok(heroStart > 0 && howStart > heroStart);
  assert.ok(featuredStart > howStart);
  assert.ok(benefitsStart > featuredStart);
  assert.ok(digitalStart > benefitsStart);

  const heroSlice = homeSrc.slice(heroStart, howStart);
  assert.ok(!heroSlice.includes('Jelajahi Master Prompt'));
  assert.ok(!heroSlice.includes('gratis dan tanpa perlu akun'));

  // Curated Pekerjaan pilihan returns 3-6 real guides
  const featured = getV2FeaturedGuides();
  assert.ok(featured.length >= 3 && featured.length <= 6);
});

test('Phase 1 Navigation & Catalog: Master Prompt nav label, centered desktop header, Pilih pekerjaanmu heading, 56 guides intact', () => {
  assert.deepEqual(
    V2_PRIMARY_NAV.map((item) => ({ id: item.id, labelId: item.labelId, labelEn: item.labelEn })),
    [
      { id: 'beranda', labelId: 'Beranda', labelEn: 'Home' },
      { id: 'panduan', labelId: 'Master Prompt', labelEn: 'Master Prompt' },
      { id: 'belajar-ai', labelId: 'Belajar AI', labelEn: 'Learn AI' },
      { id: 'alat-bantu', labelId: 'Alat Bantu', labelEn: 'Tools' },
    ]
  );

  const headerSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2AppHeader.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('md:grid-cols-[1fr_auto_1fr]'));
  assert.ok(headerSrc.includes('Master Prompt'));
  assert.ok(!headerSrc.includes('Produk Digital'));

  const catalogSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2CatalogView.tsx'),
    'utf8'
  );
  assert.ok(catalogSrc.includes('Pilih pekerjaanmu'));
  assert.ok(catalogSrc.includes('Choose your task'));

  const totalGuides = PLAYBOOK_CATEGORIES.reduce((sum, c) => sum + c.guides.length, 0);
  const totalPrompts = PLAYBOOK_CATEGORIES.reduce(
    (sum, c) => sum + c.guides.reduce((gs, g) => gs + g.prompts.length, 0),
    0
  );
  assert.equal(PLAYBOOK_CATEGORIES.length, 29);
  assert.equal(totalGuides, 58);
  assert.equal(totalPrompts, 178);
});

test('Phase 1 CRITICAL FIX — Pathway-Accurate Workflow Diagram CTA & Modal Reset', () => {
  const motionSub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'video-motion-graphic')!;
  const reelsGuide = motionSub.guides.find((g) => g.id === 'reels-promosi-produk')!;
  const remotionPw = reelsGuide.pathways!.find((p) => p.id === 'claude-code-remotion')!;
  const neonPw = reelsGuide.pathways!.find((p) => p.id === 'google-gemini-neon')!;
  const aiGenPw = reelsGuide.pathways!.find((p) => p.id === 'ai-video-generator')!;

  // 1. Claude Code + Remotion -> NO Gemini Neon diagram CTA or poster
  for (const lang of ['id', 'en'] as const) {
    const remotion = resolveGuideVisualWorkflow(reelsGuide, motionSub, lang, remotionPw);
    assert.equal(remotion.showPosterCta, false);
    assert.equal(remotion.poster, null);
    assert.equal(remotion.posterButtonLabel, null);
    assert.equal(remotion.posterRelationNote, null);
    assert.ok(!remotion.patternTitle.includes('Gemini'));
    assert.ok(!(remotion.toolFlexibilityNote ?? '').includes('Gemini'));

    // 2. Google Gemini Neon -> SHOWS Poster A diagram CTA
    const neon = resolveGuideVisualWorkflow(reelsGuide, motionSub, lang, neonPw);
    assert.equal(neon.showPosterCta, true);
    assert.equal(neon.poster?.id, 'A');
    assert.equal(neon.poster?.assetPath, '/media/workflows/workflow-motion-graphic.webp');
    assert.ok(neon.posterButtonLabel && neon.posterButtonLabel.length > 5);

    // 3. AI Video Generator -> NO Gemini Neon diagram CTA or poster
    const aiGen = resolveGuideVisualWorkflow(reelsGuide, motionSub, lang, aiGenPw);
    assert.equal(aiGen.showPosterCta, false);
    assert.equal(aiGen.poster, null);
    assert.equal(aiGen.posterButtonLabel, null);
    assert.ok(!(aiGen.toolFlexibilityNote ?? '').includes('Gemini'));
  }

  // 4. All alternative-reference guides must NOT show mismatched poster CTA
  const altGuideIds = [
    ['video-motion-graphic', 'explainer-fitur-saas'],
    ['video-motion-graphic', 'intro-logo-dari-gambar-statis'],
    ['uiux-design-upgrade', 'redesign-dashboard-saas'],
    ['uiux-design-upgrade', 'audit-upgrade-checkout'],
  ] as const;

  for (const [subId, guideId] of altGuideIds) {
    const sub = PLAYBOOK_CATEGORIES.find((c) => c.id === subId)!;
    const guide = sub.guides.find((g) => g.id === guideId)!;
    const res = resolveGuideVisualWorkflow(guide, sub, 'id');
    assert.equal(res.showPosterCta, false, `${guideId} must NOT render mismatched poster CTA`);
    assert.equal(res.poster, null, `${guideId} must NOT attach mismatched poster`);
  }

  // 5. Genuine primary guides KEEP their matching posters (B, C, D)
  const vibeSub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'vibe-coding-fullstack')!;
  const vibeGuide = vibeSub.guides.find((g) => g.id === 'arsitektur-multi-role-vibe-coding')!;
  const vibeRes = resolveGuideVisualWorkflow(vibeGuide, vibeSub, 'id');
  assert.equal(vibeRes.showPosterCta, true);
  assert.equal(vibeRes.poster?.id, 'B');

  const uiuxSub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'uiux-design-upgrade')!;
  const uiuxGuide = uiuxSub.guides.find((g) => g.id === 'uiux-universal-website-aplikasi')!;
  const uiuxRes = resolveGuideVisualWorkflow(uiuxGuide, uiuxSub, 'id');
  assert.equal(uiuxRes.showPosterCta, true);
  assert.equal(uiuxRes.poster?.id, 'C');

  // 6. Component strictly guards poster button & modal AND resets modal state on pathway change
  const visualSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2GuideVisualWorkflowSection.tsx'),
    'utf8'
  );
  assert.ok(visualSrc.includes('canShowPoster && ('));
  assert.ok(visualSrc.includes('setPosterModalOpen(false)'));
  assert.ok(visualSrc.includes('[guide.id, activePathway?.id]'));
});

test('Phase 1 Guide Detail & Form Clarity: zero Belum diisi/Belum dipilih empty warning labels and workflow disclosure deduplication', () => {
  const promptTabSrc = readFileSync(
    resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'),
    'utf8'
  );
  assert.ok(!promptTabSrc.includes('Belum diisi'), 'Must remove Belum diisi empty warning label');
  assert.ok(!promptTabSrc.includes('Belum dipilih'), 'Must remove Belum dipilih empty warning label');
  assert.ok(!promptTabSrc.includes("'Not filled'"), 'Must remove Not filled empty warning label');
  assert.ok(!promptTabSrc.includes("'Not selected'"), 'Must remove Not selected empty warning label');
  assert.ok(
    !promptTabSrc.includes('border-amber-200/90 bg-amber-50/40'),
    'Must remove amber warning border/background from untouched empty form fields'
  );
  assert.ok(promptTabSrc.includes('Isi kebutuhanmu'));

  const unifiedSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2UnifiedGuideWorkspace.tsx'),
    'utf8'
  );
  assert.ok(unifiedSrc.includes('data-testid="unified-help-how-to-run"'));
  assert.ok(unifiedSrc.includes('Pilih cara pengerjaan'));
});
