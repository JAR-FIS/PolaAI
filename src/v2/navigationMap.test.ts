import test from 'node:test';
import assert from 'node:assert/strict';
import {
  V2_COLORS_LIGHT,
  V2_RADIUS_SCALE_PX,
  V2_SPACING_SCALE_PX,
  V2_TYPOGRAPHY,
} from './designTokens';
import {
  V2_EXISTING_ROUTE_MAP,
  V2_PHASE_RISKS,
  V2_PRIMARY_NAV,
  V2_PUSTAKA_FOUR_PILLARS,
  V2_SECONDARY_NAV,
  getBaselineCatalogSnapshot,
  getV2FeaturedGuides,
  getV2GuidePreviewCases,
  parseV2PreviewMode,
} from './navigationMap';

test('Phase 1 design tokens match Owner visual design system exactly', () => {
  assert.equal(V2_COLORS_LIGHT.brand, '#523596');
  assert.equal(V2_COLORS_LIGHT.primaryAction, '#6D42C7');
  assert.equal(V2_COLORS_LIGHT.softAccent, '#F3EFFB');
  assert.equal(V2_COLORS_LIGHT.surface, '#FFFFFF');
  assert.equal(V2_COLORS_LIGHT.background, '#F8F9FC');
  assert.equal(V2_COLORS_LIGHT.textPrimary, '#182230');
  assert.equal(V2_COLORS_LIGHT.textSecondary, '#526071');
  assert.equal(V2_COLORS_LIGHT.border, '#E4E7EC');

  assert.ok(V2_TYPOGRAPHY.fontSans.includes('Plus Jakarta Sans'));
  assert.ok(V2_TYPOGRAPHY.fontMono.includes('JetBrains Mono'));
  assert.equal(V2_TYPOGRAPHY.bodySizePx, 16);
  assert.deepEqual([...V2_SPACING_SCALE_PX], [4, 8, 12, 16, 24, 32, 48, 64]);
  assert.deepEqual(V2_RADIUS_SCALE_PX, { sm: 8, md: 12, lg: 16 });
});

test('Information Architecture defines exactly 4 primary menus, 4 secondary footer items, and 4 Pustaka categories', () => {
  assert.deepEqual(
    V2_PRIMARY_NAV.map((item) => item.labelId),
    ['Beranda', 'Master Prompt', 'Belajar AI', 'Alat Bantu']
  );

  assert.deepEqual(
    V2_SECONDARY_NAV.map((item) => item.labelId),
    ['Produk Digital', 'FAQ', 'Kritik & Saran', 'Donasi']
  );

  assert.deepEqual(
    V2_PUSTAKA_FOUR_PILLARS.map((item) => item.titleId),
    ['Pengetahuan Umum', 'Tutorial Khusus', 'Referensi Alat', 'Komponen AI']
  );

  // Every major v1.5.8 route family is explicitly mapped without dropping URL compatibility
  assert.ok(V2_EXISTING_ROUTE_MAP.length >= 9);
  assert.ok(
    V2_EXISTING_ROUTE_MAP.some((r) => r.v158Pattern.includes('#/smart-prompt') && r.v2Menu === 'Alat Bantu')
  );
  assert.ok(
    V2_EXISTING_ROUTE_MAP.some((r) => r.v158Pattern.includes('#/pustaka') && r.v2Menu === 'Belajar AI')
  );
  assert.ok(V2_PHASE_RISKS.length >= 4);
});

test('Homepage featured guides returns 3 to 6 real baseline guides', () => {
  const featured = getV2FeaturedGuides();
  assert.ok(featured.length >= 3 && featured.length <= 6);
  for (const item of featured) {
    assert.ok(item.guide.title.length > 0);
    assert.ok(item.guide.workflowSteps.length > 0);
  }
});

test('Guide layout preview covers both WITH and WITHOUT example output plus >10 prompt guides from real data', () => {
  const cases = getV2GuidePreviewCases();
  const withSample = cases.find((c) => c.id === 'with-sample-many-prompts');
  const withoutSample = cases.find((c) => c.id === 'without-sample-many-prompts');
  const multiPathway = cases.find((c) => c.id === 'with-sample-multi-pathway');

  assert.ok(withSample && withSample.guide.samples.length > 0);
  assert.ok(withSample && withSample.guide.prompts.length > 10);

  assert.ok(withoutSample && withoutSample.guide.samples.length === 0);
  assert.ok(withoutSample && withoutSample.guide.prompts.length > 10);

  assert.ok(multiPathway && (multiPathway.guide.pathways?.length ?? 0) >= 3);

  const snapshot = getBaselineCatalogSnapshot();
  assert.ok(snapshot.totalGuides >= 56);
  assert.ok(snapshot.guidesWithoutSamples > 0);
  assert.ok(snapshot.guidesOverTenPrompts.length >= 3);
});

test('parseV2PreviewMode isolates #/v2-preview strictly and never hijacks baseline routes', () => {
  assert.deepEqual(parseV2PreviewMode('#/v2-preview'), { active: true, section: 'beranda' });
  assert.deepEqual(parseV2PreviewMode('#/v2-preview/panduan'), { active: true, section: 'panduan' });
  assert.deepEqual(parseV2PreviewMode('#/v2-preview/arsitektur'), { active: true, section: 'arsitektur' });
  assert.deepEqual(parseV2PreviewMode('', '?preview=v2'), { active: true, section: 'beranda' });
  assert.deepEqual(parseV2PreviewMode('', '?preview=v2&section=panduan'), { active: true, section: 'panduan' });

  // Baseline routes MUST stay false
  assert.equal(parseV2PreviewMode('').active, false);
  assert.equal(parseV2PreviewMode('#/').active, false);
  assert.equal(parseV2PreviewMode('#/panduan/edit-photo/color-grading-potret-editorial').active, false);
  assert.equal(parseV2PreviewMode('#/smart-prompt').active, false);
  assert.equal(parseV2PreviewMode('#/pustaka').active, false);
  assert.equal(parseV2PreviewMode('#/tools/tts').active, false);
  assert.equal(parseV2PreviewMode('#/faq').active, false);
});
