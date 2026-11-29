import test from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS, PLAYBOOK_CATEGORIES } from '../data/playbooks';
import {
  buildHashRoute,
  buildShareableUrl,
  parseHashRoute,
} from './hashRouter';

test('parseHashRoute resolves home, category overview, sub-category directory, tools, and unknown routes cleanly', () => {
  assert.deepEqual(parseHashRoute('', PLAYBOOK_CATEGORIES, PILLARS), {
    view: 'home',
  });
  assert.deepEqual(parseHashRoute('#/', PLAYBOOK_CATEGORIES, PILLARS), {
    view: 'home',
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

test('parseHashRoute resolves exact guide + sample routes and falls back cleanly on missing/legacy routes', () => {
  const excelSub = PLAYBOOK_CATEGORIES.find(
    (c) => c.id === 'tugas-harian-excel'
  )!;
  const firstGuide = excelSub.guides[0];
  const secondSample = firstGuide.samples[1];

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

  // Missing sampleId falls back to first sample of the guide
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
      sampleId: firstGuide.samples[0].id,
    }
  );

  // Invalid guideId falls back cleanly to first guide of the sub-category
  assert.deepEqual(
    parseHashRoute(
      '#/panduan/tugas-harian-excel/non-existent-guide',
      PLAYBOOK_CATEGORIES,
      PILLARS
    ),
    {
      view: 'guide',
      subCategoryId: 'tugas-harian-excel',
      guideId: firstGuide.id,
      sampleId: firstGuide.samples[0].id,
    }
  );

  // Legacy #/playbook/{categoryId}/{guideOrSampleId} remains backward compatible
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
      sampleId: firstGuide.samples[0].id,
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
        subCategoryId: 'tugas-harian-excel',
        guideId: firstGuide.id,
        sampleId: thirdSample.id,
      },
      PLAYBOOK_CATEGORIES
    ),
    `https://polaai.example.com/#/panduan/tugas-harian-excel/${firstGuide.id}/${thirdSample.id}`
  );
});
