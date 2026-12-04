import test from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS, PLAYBOOK_CATEGORIES } from '../data/playbooks';
import {
  buildHashRoute,
  buildShareableUrl,
  parseHashRoute,
  parseHashRouteWithMeta,
} from './hashRouter';

test('parseHashRoute resolves home, static pages, category, sub-category, utilities, and unknown routes cleanly', () => {
  assert.deepEqual(parseHashRoute('', PLAYBOOK_CATEGORIES, PILLARS), {
    view: 'home',
  });
  assert.deepEqual(parseHashRoute('#/', PLAYBOOK_CATEGORIES, PILLARS), {
    view: 'home',
  });
  assert.deepEqual(
    parseHashRoute('#/produk-digital', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'digital-products' }
  );
  assert.deepEqual(parseHashRoute('#/donasi', PLAYBOOK_CATEGORIES, PILLARS), {
    view: 'donation',
  });
  assert.deepEqual(
    parseHashRoute('#/kategori/work-finance-edu', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'category', pillarId: 'work-finance-edu' }
  );
  assert.deepEqual(
    parseHashRoute('#/sub/tugas-harian-excel', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'subcategory', subCategoryId: 'tugas-harian-excel' }
  );
  assert.deepEqual(
    parseHashRoute('#/sub/chatbot-telegram', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'subcategory', subCategoryId: 'chatbot-telegram' }
  );
  assert.deepEqual(
    parseHashRoute('#/tools/tts', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'utility', utilityId: 'tts' }
  );
  assert.deepEqual(
    parseHashRoute('#/tools/case-converter', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'utility', utilityId: 'case-converter' }
  );

  // Unknown or malformed routes fall back cleanly to home
  assert.deepEqual(
    parseHashRoute('#/unknown/route', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'home' }
  );
  assert.deepEqual(
    parseHashRoute('#/kategori/not-a-pillar', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'home' }
  );
  assert.deepEqual(
    parseHashRoute('#/sub/not-a-sub', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'home' }
  );
  assert.deepEqual(
    parseHashRoute('#/tools/not-a-tool', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'home' }
  );
  assert.deepEqual(
    parseHashRoute('#/%E0%A4%A', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'home' }
  );
});

test('parseHashRoute supports canonical #/panduan/{sub}/{guide}, 0-sample guides, legacy URLs, and safe invalid-ID recovery', () => {
  const excelSub = PLAYBOOK_CATEGORIES.find(
    (c) => c.id === 'tugas-harian-excel'
  )!;
  const firstGuide = excelSub.guides[0];
  const secondSample = firstGuide.samples[1];

  // Canonical guide route without sampleId
  assert.deepEqual(
    parseHashRoute(
      `#/panduan/tugas-harian-excel/${firstGuide.id}`,
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'tugas-harian-excel',
      guideId: firstGuide.id,
    }
  );

  // 0-sample guide opens cleanly via canonical route without sampleId
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/vibe-coding-fullstack/vibe-coding-prototipe-cepat',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'vibe-coding-fullstack',
      guideId: 'vibe-coding-prototipe-cepat',
    }
  );

  // Deep-link with valid sampleId remains supported
  assert.deepEqual(
    parseHashRoute(
      `#/panduan/tugas-harian-excel/${firstGuide.id}/${secondSample.id}`,
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'tugas-harian-excel',
      guideId: firstGuide.id,
      sampleId: secondSample.id,
    }
  );

  // Invalid sampleId MUST NOT silently swap guide — stays on valid guide without sample + notice
  const invalidSampleResult = parseHashRouteWithMeta(
    `#/panduan/tugas-harian-excel/${firstGuide.id}/sample-tidak-ada`,
    PLAYBOOK_CATEGORIES,
    PILLARS
  );
  assert.deepEqual(invalidSampleResult.route, {
    view: 'guide',
    subCategoryId: 'tugas-harian-excel',
    guideId: firstGuide.id,
  });
  assert.ok(invalidSampleResult.notice);

  // Invalid guideId falls back to valid parent sub-category (never silently swaps to another guide)
  const invalidGuideResult = parseHashRouteWithMeta(
    '#/panduan/tugas-harian-excel/non-existent-guide',
    PLAYBOOK_CATEGORIES,
    PILLARS
  );
  assert.deepEqual(invalidGuideResult.route, {
    view: 'subcategory',
    subCategoryId: 'tugas-harian-excel',
  });
  assert.ok(invalidGuideResult.notice);

  // Legacy #/playbook/{categoryId}/{guideId} remains backward compatible
  assert.deepEqual(
    parseHashRoute(
      `#/playbook/tugas-harian-excel/${firstGuide.id}`,
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'tugas-harian-excel',
      guideId: firstGuide.id,
    }
  );

  // Legacy Vibe Coding renamed guide ID maps cleanly to new multi-role guide
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/vibe-coding-fullstack/sistem-manajemen-fullstack',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'vibe-coding-fullstack',
      guideId: 'arsitektur-multi-role-vibe-coding',
    }
  );
});

test('buildHashRoute and buildShareableUrl construct canonical shareable URLs', () => {
  const excelSub = PLAYBOOK_CATEGORIES.find(
    (c) => c.id === 'tugas-harian-excel'
  )!;
  const firstGuide = excelSub.guides[0];
  const thirdSample = firstGuide.samples[2];

  assert.equal(buildHashRoute({ view: 'home' }), '#/');
  assert.equal(buildHashRoute({ view: 'digital-products' }), '#/produk-digital');
  assert.equal(buildHashRoute({ view: 'donation' }), '#/donasi');
  assert.equal(
    buildHashRoute({ view: 'category', pillarId: 'dev-uiux' }),
    '#/kategori/dev-uiux'
  );
  assert.equal(
    buildHashRoute({ view: 'subcategory', subCategoryId: 'tugas-harian-excel' }),
    '#/sub/tugas-harian-excel'
  );
  assert.equal(
    buildHashRoute({ view: 'utility', utilityId: 'tts' }),
    '#/tools/tts'
  );
  assert.equal(
    buildHashRoute({ view: 'utility', utilityId: 'case-converter' }),
    '#/tools/case-converter'
  );

  // Canonical guide route omits sampleId when not explicitly selected
  assert.equal(
    buildHashRoute(
      {
        view: 'guide',
        subCategoryId: 'tugas-harian-excel',
        guideId: firstGuide.id,
      },
      PLAYBOOK_CATEGORIES
    ),
    `#/panduan/tugas-harian-excel/${firstGuide.id}`
  );

  // When sampleId is explicitly present and valid, includes it
  assert.equal(
    buildHashRoute(
      {
        view: 'guide',
        subCategoryId: 'tugas-harian-excel',
        guideId: firstGuide.id,
        sampleId: thirdSample.id,
      },
      PLAYBOOK_CATEGORIES
    ),
    `#/panduan/tugas-harian-excel/${firstGuide.id}/${thirdSample.id}`
  );

  assert.equal(
    buildShareableUrl(
      'https://polaai.example.com/#/old-hash',
      {
        view: 'guide',
        subCategoryId: 'vibe-coding-fullstack',
        guideId: 'vibe-coding-prototipe-cepat',
      },
      PLAYBOOK_CATEGORIES
    ),
    'https://polaai.example.com/#/panduan/vibe-coding-fullstack/vibe-coding-prototipe-cepat'
  );
});

test('hashRouter resolves all new v1.2 sub-categories, published guides, and preserved legacy Edit Photo routes', () => {
  assert.deepEqual(
    parseHashRoute('#/sub/generasi-gambar-ai', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'subcategory', subCategoryId: 'generasi-gambar-ai' }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/generasi-gambar-ai/foto-produk-dan-komersial',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'generasi-gambar-ai',
      guideId: 'foto-produk-dan-komersial',
    }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/chatbot-telegram/chatbot-telegram-pengembangan',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'chatbot-telegram',
      guideId: 'chatbot-telegram-pengembangan',
    }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/upgrade-photo/restorasi-dan-colorize-foto',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'upgrade-photo',
      guideId: 'restorasi-dan-colorize-foto',
    }
  );
  // Preserved legacy Edit Photo routes
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/retouch-katalog-kopi',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'retouch-katalog-kopi',
    }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/color-grading-potret-editorial',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
    }
  );
});

test('hashRouter v1.3 supports #/cheat-point and ?prompt={promptId} deep linking', () => {
  assert.deepEqual(
    parseHashRoute('#/cheat-point', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'cheat-point' }
  );
  assert.deepEqual(
    parseHashRoute('#/shortcuts', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'cheat-point' }
  );
  assert.equal(buildHashRoute({ view: 'cheat-point' }), '#/cheat-point');

  // Deep link to specific Cheat Point prompt via ?prompt=
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/color-grading-potret-editorial?prompt=mp12-owner-blueprint',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
      promptId: 'mp12-owner-blueprint',
    }
  );

  // Round-trip buildHashRoute preserves ?prompt= when valid
  assert.equal(
    buildHashRoute(
      {
        view: 'guide',
        subCategoryId: 'edit-photo',
        guideId: 'color-grading-potret-editorial',
        promptId: 'mp12-owner-blueprint',
      },
      PLAYBOOK_CATEGORIES
    ),
    '#/panduan/edit-photo/color-grading-potret-editorial?prompt=mp12-owner-blueprint'
  );

  // Unknown ?prompt= falls back safely to valid guide without promptId
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/color-grading-potret-editorial?prompt=does-not-exist',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
    }
  );
});

test('hashRouter v1.4 supports #/smart-prompt and #/pustaka sections, tutorial deep links, and safe fallback', () => {
  assert.deepEqual(
    parseHashRoute('#/smart-prompt', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'smart-prompt' }
  );
  assert.deepEqual(
    parseHashRoute('#/smart-prompt/automation-n8n', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'smart-prompt', presetCategory: 'automation-n8n' }
  );
  assert.equal(
    buildHashRoute({ view: 'smart-prompt', presetCategory: 'finance' }),
    '#/smart-prompt/finance'
  );

  assert.deepEqual(
    parseHashRoute('#/pustaka', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'hub' }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/dasar', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'dasar' }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/dasar/concept-skill', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'dasar', itemId: 'concept-skill' }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/tutorial', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'tutorial' }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/repo', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'repo' }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/repo/opencut', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'repo', itemId: 'opencut' }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/skills', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'skills' }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/pustaka/skills/remotion-official-agent-skill',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'pustaka',
      section: 'skills',
      itemId: 'remotion-official-agent-skill',
    }
  );
  assert.deepEqual(
    parseHashRoute('#/pustaka/cheat-sheet', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'pustaka', section: 'cheat-sheet' }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/pustaka/tutorial/otomasi-workflow-n8n-mcp',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'pustaka',
      section: 'tutorial',
      tutorialId: 'otomasi-workflow-n8n-mcp',
    }
  );

  // Invalid tutorial ID falls back cleanly to Pustaka Praktis tutorial list with notice
  const invalidTut = parseHashRouteWithMeta(
    '#/pustaka/tutorial/tidak-ada-xyz',
    PLAYBOOK_CATEGORIES,
    PILLARS
  );
  assert.deepEqual(invalidTut.route, { view: 'pustaka', section: 'tutorial' });
  assert.ok(invalidTut.notice);

  assert.equal(buildHashRoute({ view: 'pustaka', section: 'hub' }), '#/pustaka');
  assert.equal(
    buildHashRoute({ view: 'pustaka', section: 'tutorial' }),
    '#/pustaka/tutorial'
  );
  assert.equal(
    buildHashRoute({
      view: 'pustaka',
      section: 'tutorial',
      tutorialId: 'promaster-hemat-kredit',
    }),
    '#/pustaka/tutorial/promaster-hemat-kredit'
  );
  assert.equal(
    buildHashRoute({ view: 'pustaka', section: 'repo' }),
    '#/pustaka/repo'
  );
  assert.equal(
    buildHashRoute({ view: 'pustaka', section: 'repo', itemId: 'opencut' }),
    '#/pustaka/repo/opencut'
  );
  assert.equal(
    buildHashRoute({
      view: 'pustaka',
      section: 'skills',
      itemId: 'n8n-mcp',
    }),
    '#/pustaka/skills/n8n-mcp'
  );
});

test('hashRouter v1.5.1 supports canonical #/faq and #/kritik-saran routes', () => {
  assert.deepEqual(
    parseHashRoute('#/faq', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'faq' }
  );
  assert.deepEqual(
    parseHashRoute('#/kritik-saran', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'feedback' }
  );
  assert.deepEqual(
    parseHashRoute('#/feedback', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'feedback' }
  );
  assert.equal(buildHashRoute({ view: 'faq' }), '#/faq');
  assert.equal(buildHashRoute({ view: 'feedback' }), '#/kritik-saran');
});

test('hashRouter v1.5.5 supports #/cheat-point/teks, #/cheat-point/text, and ?q= query round-trip', () => {
  assert.deepEqual(
    parseHashRoute('#/cheat-point/teks', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'cheat-point', tab: 'text' }
  );
  assert.deepEqual(
    parseHashRoute('#/cheat-point/text?q=TLDR', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'cheat-point', tab: 'text', query: 'TLDR' }
  );
  assert.equal(
    buildHashRoute({ view: 'cheat-point', tab: 'text' }),
    '#/cheat-point/teks'
  );
  assert.equal(
    buildHashRoute({ view: 'cheat-point', tab: 'text', query: 'ringkas dokumen' }),
    '#/cheat-point/teks?q=ringkas%20dokumen'
  );
});

test('hashRouter v1.5.7 preserves optional guide workspace ?tab= and ?prompt= precedence cleanly', () => {
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/color-grading-potret-editorial?tab=prompt',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
      tab: 'prompt',
    }
  );
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/color-grading-potret-editorial?tab=cautions',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
      tab: 'cautions',
    }
  );
  // ?prompt= takes precedence over ?tab= so canonical URLs stay clean
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/edit-photo/color-grading-potret-editorial?prompt=mp12-owner-golden&tab=cautions',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'edit-photo',
      guideId: 'color-grading-potret-editorial',
      promptId: 'mp12-owner-golden',
    }
  );
  assert.equal(
    buildHashRoute(
      {
        view: 'guide',
        subCategoryId: 'edit-photo',
        guideId: 'color-grading-potret-editorial',
        tab: 'prompt',
      },
      PLAYBOOK_CATEGORIES
    ),
    '#/panduan/edit-photo/color-grading-potret-editorial?tab=prompt'
  );
  // Default workflow tab omits ?tab= to preserve canonical guide URLs
  assert.equal(
    buildHashRoute(
      {
        view: 'guide',
        subCategoryId: 'edit-photo',
        guideId: 'color-grading-potret-editorial',
        tab: 'workflow',
      },
      PLAYBOOK_CATEGORIES
    ),
    '#/panduan/edit-photo/color-grading-potret-editorial'
  );
});






