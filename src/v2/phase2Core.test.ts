import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES, getGuideById } from '../data/playbooks';
import { buildHashRoute, parseHashRoute } from '../utils/hashRouter';
import {
  V2_PILLAR_ORDER,
  filterCatalogGuides,
  getPromptSelectionTier,
  getV2PillarDisplayTitle,
  getV2ProvenanceMeta,
  groupPromptsByVerifiedUsage,
  resolveV2PrimaryMenuFromRoute,
} from './phase2Helpers';

test('Phase 2 pillar labels map all 5 canonical pillars to plain Indonesian work-domain names', () => {
  assert.equal(V2_PILLAR_ORDER.length, 5);
  assert.equal(
    getV2PillarDisplayTitle('visual-video-audio', 'id'),
    'Desain, Video & Audio'
  );
  assert.equal(
    getV2PillarDisplayTitle('marketing-konten', 'id'),
    'Marketing & Konten'
  );
  assert.equal(getV2PillarDisplayTitle('presentasi-deck', 'id'), 'Presentasi');
  assert.equal(
    getV2PillarDisplayTitle('dev-uiux', 'id'),
    'Website & Aplikasi'
  );
  assert.equal(
    getV2PillarDisplayTitle('work-finance-edu', 'id'),
    'Pekerjaan, Keuangan & Pendidikan'
  );
  // EN fallback works cleanly
  assert.equal(
    getV2PillarDisplayTitle('dev-uiux', 'en'),
    'Websites & Apps'
  );
});

test('getPromptSelectionTier returns adaptive tiers for 1, 2-5, 6-10, and >10 prompts', () => {
  assert.equal(getPromptSelectionTier(1), 'direct');
  assert.equal(getPromptSelectionTier(2), 'compact-toggle');
  assert.equal(getPromptSelectionTier(5), 'compact-toggle');
  assert.equal(getPromptSelectionTier(6), 'searchable-picker');
  assert.equal(getPromptSelectionTier(10), 'searchable-picker');
  assert.equal(getPromptSelectionTier(11), 'grouped-searchable-picker');
  assert.equal(getPromptSelectionTier(19), 'grouped-searchable-picker');
});

test('groupPromptsByVerifiedUsage handles real >10 prompt guides using strictly verified metadata', () => {
  // 1) edit-photo / color-grading-potret-editorial (19 prompts: 1 kickoff + 14 verified Cheat Point visual shortcuts + 4 additional)
  const photoGuide = getGuideById('edit-photo', 'color-grading-potret-editorial');
  assert.ok(photoGuide, 'Expected color-grading-potret-editorial guide');
  assert.equal(
    getPromptSelectionTier(photoGuide.prompts.length),
    'grouped-searchable-picker'
  );
  const photoGrouped = groupPromptsByVerifiedUsage(photoGuide.prompts);
  const photoKickoff = photoGrouped.groups.find((g) => g.id === 'kickoff');
  const photoVisual = photoGrouped.groups.find((g) => g.id === 'visual-shortcut');
  const photoAdditional = photoGrouped.groups.find((g) => g.id === 'additional');
  assert.equal(photoKickoff?.prompts.length, 1);
  assert.ok(
    (photoVisual?.prompts.length ?? 0) >= 1,
    'Expected verified Cheat Point visual shortcuts in photo guide'
  );
  assert.equal(
    (photoKickoff?.prompts.length ?? 0) +
      (photoVisual?.prompts.length ?? 0) +
      (photoAdditional?.prompts.length ?? 0),
    photoGuide.prompts.length
  );

  // 2) copywriting-komunikasi / copywriting-marketing (13 prompts: 1 kickoff + 12 additional, no fabricated grouping)
  const copyGuide = getGuideById('copywriting-komunikasi', 'copywriting-marketing');
  assert.ok(copyGuide, 'Expected copywriting-marketing guide');
  assert.equal(
    getPromptSelectionTier(copyGuide.prompts.length),
    'grouped-searchable-picker'
  );
  const copyGrouped = groupPromptsByVerifiedUsage(copyGuide.prompts);
  assert.equal(copyGrouped.groups.find((g) => g.id === 'kickoff')?.prompts.length, 1);
  assert.equal(copyGrouped.hasUnmappedLargeAdditionalGroup, true);

  // 3) strategi-bisnis-riset / strategi-peluncuran-dan-pertumbuhan (11 prompts)
  const launchGuide = getGuideById(
    'strategi-bisnis-riset',
    'strategi-peluncuran-dan-pertumbuhan'
  );
  assert.ok(launchGuide, 'Expected strategi-peluncuran-dan-pertumbuhan guide');
  const launchGrouped = groupPromptsByVerifiedUsage(launchGuide.prompts);
  assert.equal(launchGrouped.groups.find((g) => g.id === 'kickoff')?.prompts.length, 1);
  assert.equal(launchGrouped.hasUnmappedLargeAdditionalGroup, true);
});

test('getV2ProvenanceMeta distinguishes verified outputs, concept illustrations, and external references honestly', () => {
  const verified = getV2ProvenanceMeta('verified-output', 'id');
  const concept = getV2ProvenanceMeta('storyboard-concept', 'id');
  const external = getV2ProvenanceMeta('external-reference', 'id');

  assert.equal(verified.label, 'Contoh Hasil');
  assert.equal(concept.label, 'Ilustrasi Konsep');
  assert.equal(external.label, 'Referensi Eksternal');
  assert.notEqual(verified.label, concept.label);
  assert.notEqual(concept.label, external.label);
});

test('filterCatalogGuides returns all published guides and filters deterministically by pillar, subcategory, role, and query', () => {
  const allGuides = filterCatalogGuides(PLAYBOOK_CATEGORIES, {
    pillarId: 'all',
    subCategoryId: 'all',
    role: 'all',
    query: '',
    lang: 'id',
  });
  assert.ok(allGuides.length >= 55, `Expected >=55 guides, got ${allGuides.length}`);

  const devGuides = filterCatalogGuides(PLAYBOOK_CATEGORIES, {
    pillarId: 'dev-uiux',
    subCategoryId: 'all',
    role: 'all',
    query: '',
    lang: 'id',
  });
  assert.ok(devGuides.length > 0);
  assert.ok(devGuides.every((item) => item.category.pillarId === 'dev-uiux'));

  const posterQuery = filterCatalogGuides(PLAYBOOK_CATEGORIES, {
    pillarId: 'all',
    subCategoryId: 'all',
    role: 'all',
    query: 'poster promosi',
    lang: 'id',
  });
  assert.ok(posterQuery.length > 0);
  assert.ok(
    posterQuery.some((item) => item.category.id === 'poster-selling')
  );
});

test('hashRouter supports #/panduan and #/katalog while preserving all existing canonical routes and deep links', () => {
  const parsedPanduan = parseHashRoute('#/panduan', PLAYBOOK_CATEGORIES, PILLARS);
  assert.deepEqual(parsedPanduan, { view: 'catalog' });
  assert.equal(buildHashRoute({ view: 'catalog' }, PLAYBOOK_CATEGORIES), '#/panduan');

  const parsedKatalog = parseHashRoute('#/katalog', PLAYBOOK_CATEGORIES, PILLARS);
  assert.deepEqual(parsedKatalog, { view: 'catalog' });

  // Existing deep-link compatibility
  const deepLink = parseHashRoute(
    '#/panduan/edit-photo/color-grading-potret-editorial?prompt=mp12-owner-blueprint',
    PLAYBOOK_CATEGORIES,
    PILLARS
  );
  assert.deepEqual(deepLink, {
    view: 'guide',
    subCategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp12-owner-blueprint',
  });

  const pillarRoute = parseHashRoute(
    '#/kategori/visual-video-audio',
    PLAYBOOK_CATEGORIES,
    PILLARS
  );
  assert.deepEqual(pillarRoute, {
    view: 'category',
    pillarId: 'visual-video-audio',
  });
});

test('resolveV2PrimaryMenuFromRoute maps primary routes accurately and leaves secondary pages unhighlighted', () => {
  assert.equal(resolveV2PrimaryMenuFromRoute({ view: 'home' }), 'beranda');
  assert.equal(resolveV2PrimaryMenuFromRoute({ view: 'catalog' }), 'panduan');
  assert.equal(
    resolveV2PrimaryMenuFromRoute({
      view: 'category',
      pillarId: 'visual-video-audio',
    }),
    'panduan'
  );
  assert.equal(
    resolveV2PrimaryMenuFromRoute({ view: 'pustaka', section: 'tutorial' }),
    'belajar-ai'
  );
  assert.equal(
    resolveV2PrimaryMenuFromRoute({ view: 'cheat-point' }),
    'alat-bantu'
  );
  assert.equal(
    resolveV2PrimaryMenuFromRoute({ view: 'smart-prompt' }),
    'alat-bantu'
  );
  assert.equal(
    resolveV2PrimaryMenuFromRoute({ view: 'utility', utilityId: 'tts' }),
    'alat-bantu'
  );
  assert.equal(resolveV2PrimaryMenuFromRoute({ view: 'faq' }), null);
  assert.equal(resolveV2PrimaryMenuFromRoute({ view: 'feedback' }), null);
  assert.equal(
    resolveV2PrimaryMenuFromRoute({ view: 'digital-products' }),
    null
  );
  assert.equal(resolveV2PrimaryMenuFromRoute({ view: 'donation' }), null);
});

test('Smart Prompt mode toggle is completely separated from PromptBuilderTab', () => {
  const promptBuilderSource = readFileSync(
    resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'),
    'utf8'
  );
  assert.equal(
    promptBuilderSource.includes('SmartPromptComposer'),
    false,
    'PromptBuilderTab must NOT import or render SmartPromptComposer'
  );
  assert.equal(
    promptBuilderSource.includes('prompt-builder-mode-bar'),
    false,
    'PromptBuilderTab must NOT render the old Prompt Builder | Smart Prompt mode toggle bar'
  );
});
