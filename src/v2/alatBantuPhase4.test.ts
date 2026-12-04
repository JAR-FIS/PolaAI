import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES, getGuideById } from '../data/playbooks';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { searchAiShortcuts } from '../data/aiShortcuts';
import type { AiShortcutEntry } from '../data/aiShortcuts/types';
import { buildHashRoute, parseHashRoute } from '../utils/hashRouter';
import { composeSmartPrompt } from '../utils/smartPromptComposer';
import { transformCase } from '../utils/caseConverter';
import { resolveV2PrimaryMenuFromRoute } from './phase2Helpers';
import {
  ALAT_BANTU_HUB_ITEMS,
  CASE_CONVERTER_MODES,
  SMART_PROMPT_PLAIN_LABELS,
  filterTextShortcutsByPlatform,
  filterVisualShortcuts,
  getAlatBantuToolLabel,
  getAvailableTextPlatforms,
  paginateShortcutList,
} from './alatBantuPhase4Helpers';

const textCatalogPath = path.resolve(
  process.cwd(),
  'src/data/aiShortcuts/catalog.json'
);
const textCatalog = JSON.parse(
  fs.readFileSync(textCatalogPath, 'utf-8')
) as AiShortcutEntry[];

test('Phase 4 Alat Bantu Hub exposes the exact 4 requested tools with friendly Indonesian names and canonical routes', () => {
  assert.equal(ALAT_BANTU_HUB_ITEMS.length, 4);
  assert.deepEqual(
    ALAT_BANTU_HUB_ITEMS.map((item) => item.title.id),
    [
      'Penyusun Instruksi AI',
      'Pintasan AI',
      'Ubah Teks Menjadi Suara',
      'Pengubah Format Teks',
    ]
  );
  assert.deepEqual(
    ALAT_BANTU_HUB_ITEMS.map((item) => item.routeHash),
    ['#/smart-prompt', '#/cheat-point', '#/tools/tts', '#/tools/case-converter']
  );
  assert.equal(getAlatBantuToolLabel('tts', 'id'), 'Ubah Teks Menjadi Suara');
  assert.equal(
    getAlatBantuToolLabel('case-converter', 'id'),
    'Pengubah Format Teks'
  );
});

test('Phase 4 routing supports #/tools and #/alat-bantu while preserving existing tool routes and fallback', () => {
  assert.deepEqual(parseHashRoute('#/tools', PLAYBOOK_CATEGORIES, PILLARS), {
    view: 'tools-hub',
  });
  assert.deepEqual(
    parseHashRoute('#/alat-bantu', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'tools-hub' }
  );
  assert.equal(buildHashRoute({ view: 'tools-hub' }), '#/tools');
  assert.equal(
    resolveV2PrimaryMenuFromRoute({ view: 'tools-hub' }),
    'alat-bantu'
  );

  // Direct access via existing routes remains intact
  assert.deepEqual(
    parseHashRoute('#/tools/tts', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'utility', utilityId: 'tts' }
  );
  assert.deepEqual(
    parseHashRoute('#/tools/case-converter', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'utility', utilityId: 'case-converter' }
  );
  assert.deepEqual(
    parseHashRoute('#/tools/not-a-tool', PLAYBOOK_CATEGORIES, PILLARS),
    { view: 'home' }
  );
});

test('Phase 4 Penyusun Instruksi AI maps all 6 Smart Prompt sections to exact beginner-friendly Indonesian labels', () => {
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.ROLE.question.id,
    'AI perlu bertindak sebagai siapa?'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.TASK.question.id,
    'Apa yang ingin kamu kerjakan?'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.CONTEXT.question.id,
    'Informasi apa yang perlu diketahui AI?'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.REASONING.question.id,
    'Bagaimana AI sebaiknya mengerjakannya?'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.STOP.question.id,
    'Apa yang harus dibatasi atau dihindari?'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.OUTPUT.question.id,
    'Hasil seperti apa yang kamu inginkan?'
  );

  // Underlying deterministic compilation stays untouched
  const compiled = composeSmartPrompt(
    {
      category: 'vibe-coding',
      brief: 'Membuat aplikasi pencatatan stok sederhana untuk toko kecil.',
    },
    'id'
  );
  assert.equal(compiled.sections.length, 6);
  assert.equal(compiled.usedNeutralFallback, false);
});

test('Phase 4 Pintasan AI preserves all 14 Visual + all 416 Text shortcuts with valid deep links, filtering, and pagination', () => {
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
  assert.equal(textCatalog.length, 416);

  // Every visual shortcut must resolve to an exact existing Master Prompt in PLAYBOOK_CATEGORIES
  for (const item of CHEAT_POINT_SHORTCUTS) {
    const guide = getGuideById(item.subcategoryId, item.guideId);
    assert.ok(
      guide,
      `Visual shortcut ${item.code} guide ${item.subcategoryId}/${item.guideId} must exist`
    );
    const prompt = guide.prompts.find((p) => p.id === item.promptId);
    assert.ok(
      prompt,
      `Visual shortcut ${item.code} promptId ${item.promptId} must exist in guide`
    );
  }

  // Visual filter searches benefit & code cleanly
  const golden = filterVisualShortcuts(CHEAT_POINT_SHORTCUTS, '/GOLDENHOUR');
  assert.equal(golden.length, 1);
  assert.equal(golden[0].slug, 'goldenhour');

  const restorationGroup = filterVisualShortcuts(
    CHEAT_POINT_SHORTCUTS,
    '',
    'restoration'
  );
  assert.equal(restorationGroup.length, 3);

  // Text catalog platform filtering & pagination strictly use existing metadata
  const platforms = getAvailableTextPlatforms(textCatalog);
  assert.ok(platforms.length >= 2);
  const searchedTldr = searchAiShortcuts(textCatalog, { query: 'TLDR' });
  assert.ok(searchedTldr.some((item) => item.id === 'tldr'));

  const claudeOnly = filterTextShortcutsByPlatform(textCatalog, 'Claude');
  assert.ok(claudeOnly.length > 0);
  assert.ok(claudeOnly.every((item) => item.platforms.includes('Claude')));

  const page1 = paginateShortcutList(textCatalog, 24);
  assert.equal(page1.visibleItems.length, 24);
  assert.equal(page1.remainingCount, 392);
  assert.equal(page1.hasMore, true);
});

test('Phase 4 Pengubah Format Teks preserves all 8 conversion modes and removes legacy right-panel clutter', () => {
  assert.equal(CASE_CONVERTER_MODES.length, 8);
  const sample = '  halo   dunia polaai  ';

  assert.equal(transformCase(sample, 'uppercase'), '  HALO   DUNIA POLAAI  ');
  assert.equal(transformCase(sample, 'lowercase'), '  halo   dunia polaai  ');
  assert.equal(transformCase(sample, 'title'), '  Halo   Dunia Polaai  ');
  assert.equal(transformCase(sample, 'cleanSpaces'), 'halo dunia polaai');
  assert.equal(transformCase(sample, 'snake'), 'halo_dunia_polaai');
  assert.equal(transformCase(sample, 'kebab'), 'halo-dunia-polaai');
  assert.equal(transformCase(sample, 'camel'), 'haloDuniaPolaai');

  const caseUtilitySource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/CaseConverterUtility.tsx'),
    'utf-8'
  );
  assert.equal(
    caseUtilitySource.includes('CollapsibleRightPanel'),
    false,
    'CaseConverterUtility must NOT use legacy CollapsibleRightPanel'
  );
});
