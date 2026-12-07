import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES, getGuideById } from '../data/playbooks';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { localizePromptTemplate } from '../i18n/catalogTranslationsEn';
import {
  COLLABORATION_PROTOCOL_HEADING,
  COLLABORATION_PROTOCOL_TEXT,
  LEGACY_COLLABORATION_PROTOCOL_HEADING,
  appendCollaborationProtocol,
  composeMasterPromptFinal,
  countCollaborationProtocolOccurrences,
  hasCollaborationProtocol,
} from '../utils/collaborationProtocol';
import {
  SMART_PROMPT_CATEGORY_LIST,
  composeSmartPrompt,
} from '../utils/smartPromptComposer';
import { parseHashRoute } from '../utils/hashRouter';
import {
  V2_BELAJAR_AI_SUBMENU,
  V2_PRIMARY_NAV,
} from './navigationMap';
import { resolveV2PrimaryMenuFromRoute } from './phase2Helpers';
import { getPustakaPathways } from './pustakaPhase3Helpers';

test('Final Minor Enhancement 1: Work Instruction Guidelines headings (ID/EN), 4 points preserved, legacy idempotency & Visual Shortcuts / Smart Prompt consistency', () => {
  assert.equal(COLLABORATION_PROTOCOL_HEADING.id, 'PEDOMAN INSTRUKSI KERJA');
  assert.equal(COLLABORATION_PROTOCOL_HEADING.en, 'WORK INSTRUCTION GUIDELINES');
  assert.equal(
    LEGACY_COLLABORATION_PROTOCOL_HEADING.id,
    'PEDOMAN KOLABORASI DENGAN AI'
  );
  assert.equal(
    LEGACY_COLLABORATION_PROTOCOL_HEADING.en,
    'AI COLLABORATION PROTOCOL'
  );

  // Legacy template passed into composeMasterPromptFinal upgrades heading once without touching user input
  const legacyTemplate = [
    'Tulis ringkasan untuk [Topik].',
    '',
    '---',
    '',
    COLLABORATION_PROTOCOL_TEXT.id.replace(
      'PEDOMAN INSTRUKSI KERJA',
      'PEDOMAN KOLABORASI DENGAN AI'
    ),
  ].join('\n');

  const composed = composeMasterPromptFinal(
    legacyTemplate,
    { Topik: 'Arsip PEDOMAN KOLABORASI DENGAN AI internal' },
    { allowedVariables: ['Topik'], lang: 'id' }
  );
  assert.equal(countCollaborationProtocolOccurrences(composed.compiledPrompt), 1);
  assert.equal(
    (composed.compiledPrompt.match(/PEDOMAN INSTRUKSI KERJA/g) ?? []).length,
    1
  );
  assert.ok(
    composed.compiledPrompt.includes(
      'Tulis ringkasan untuk Arsip PEDOMAN KOLABORASI DENGAN AI internal.'
    ),
    'User input must never be globally rewritten'
  );
  assert.equal(
    composed.segments.map((s) => s.content).join(''),
    composed.compiledPrompt
  );

  // Full Master Prompt on all 14 Visual Shortcuts uses new heading once in ID & EN (exact ShortcutDetailView path)
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
  for (const shortcut of CHEAT_POINT_SHORTCUTS) {
    const guide = getGuideById(shortcut.subcategoryId, shortcut.guideId);
    assert.ok(guide, `Missing linked guide for ${shortcut.code}`);
    const linkedPrompt = guide.prompts.find((p) => p.id === shortcut.promptId);
    assert.ok(linkedPrompt, `Missing linked prompt for ${shortcut.code}`);

    const fullId = appendCollaborationProtocol(
      localizePromptTemplate(linkedPrompt, 'id'),
      'id'
    );
    const fullEn = appendCollaborationProtocol(
      localizePromptTemplate(linkedPrompt, 'en'),
      'en'
    );
    assert.equal(countCollaborationProtocolOccurrences(fullId), 1);
    assert.ok(fullId.includes('PEDOMAN INSTRUKSI KERJA'));
    assert.equal(fullId.includes('PEDOMAN KOLABORASI DENGAN AI'), false);
    assert.equal(countCollaborationProtocolOccurrences(fullEn), 1);
    assert.ok(fullEn.includes('WORK INSTRUCTION GUIDELINES'));
    assert.equal(fullEn.includes('AI COLLABORATION PROTOCOL'), false);
  }

  // Smart Prompt uses new heading once in ID & EN and never legacy heading
  for (const cat of SMART_PROMPT_CATEGORY_LIST) {
    for (const lang of ['id', 'en'] as const) {
      const out = composeSmartPrompt(
        {
          category: cat.id,
          brief: lang === 'id' ? cat.exampleBriefId : cat.exampleBriefEn,
          targetUsers: 'Umum',
          constraints: '',
        },
        lang
      );
      assert.equal(countCollaborationProtocolOccurrences(out.compiledPrompt), 1);
      assert.ok(out.compiledPrompt.includes(COLLABORATION_PROTOCOL_HEADING[lang]));
      assert.equal(
        out.compiledPrompt.includes(LEGACY_COLLABORATION_PROTOCOL_HEADING[lang]),
        false
      );
    }
  }

  // Legacy heading detection works standalone for both ID and EN
  assert.equal(hasCollaborationProtocol('PEDOMAN KOLABORASI DENGAN AI\n\n1. Test'), true);
  assert.equal(hasCollaborationProtocol('AI COLLABORATION PROTOCOL\n\n1. Test'), true);
  assert.equal(hasCollaborationProtocol('PEDOMAN INSTRUKSI KERJA\n\n1. Test'), true);
  assert.equal(hasCollaborationProtocol('WORK INSTRUCTION GUIDELINES\n\n1. Test'), true);
});

test('Final Minor Enhancement 2: Belajar AI submenu has exact 4 compact destinations matching existing Pustaka routes and active state across all subpages', () => {
  assert.equal(V2_PRIMARY_NAV.length, 4);
  assert.deepEqual(
    V2_PRIMARY_NAV.map((n) => n.id),
    ['beranda', 'panduan', 'belajar-ai', 'alat-bantu']
  );

  assert.equal(V2_BELAJAR_AI_SUBMENU.length, 4);
  assert.deepEqual(
    V2_BELAJAR_AI_SUBMENU.map((item) => ({
      section: item.section,
      labelId: item.labelId,
      labelEn: item.labelEn,
      targetHash: item.targetHash,
    })),
    [
      {
        section: 'hub',
        labelId: 'Belajar AI dari nol',
        labelEn: 'Learn AI from scratch',
        targetHash: '#/pustaka',
      },
      {
        section: 'tutorial',
        labelId: 'Tutorial Praktik',
        labelEn: 'Practical Tutorials',
        targetHash: '#/pustaka/tutorial',
      },
      {
        section: 'repo',
        labelId: 'Referensi Alat',
        labelEn: 'Tool References',
        targetHash: '#/pustaka/repo',
      },
      {
        section: 'skills',
        labelId: 'Komponen AI & Materi Teknis',
        labelEn: 'AI Components & Technical Materials',
        targetHash: '#/pustaka/skills',
      },
    ]
  );

  // Destinations match the 3 advanced cards in PustakaLearningHub verbatim
  const advancedCardIds = getPustakaPathways()
    .filter((p) => p.id !== 'dasar')
    .map((p) => p.id);
  assert.deepEqual(
    V2_BELAJAR_AI_SUBMENU.slice(1).map((i) => i.section),
    advancedCardIds
  );

  // Every Belajar AI route and detail route keeps primary nav active state on 'belajar-ai'
  const belajarHashes = [
    '#/pustaka',
    '#/pustaka/dasar',
    '#/pustaka/tutorial',
    '#/pustaka/tutorial/claude-code-remotion-motion-graphic',
    '#/pustaka/repo',
    '#/pustaka/repo/localsend',
    '#/pustaka/skills',
    '#/pustaka/skills/remotion-best-practices',
  ];
  for (const hash of belajarHashes) {
    const parsed = parseHashRoute(hash, PLAYBOOK_CATEGORIES, PILLARS);
    assert.equal(
      parsed.view,
      'pustaka',
      `Hash ${hash} must resolve to pustaka view`
    );
    assert.equal(
      resolveV2PrimaryMenuFromRoute(parsed),
      'belajar-ai',
      `Hash ${hash} must keep Belajar AI active`
    );
  }

  // Header implementation preserves centered 3-column grid, desktop dropdown, mobile submenu, and zero Produk Digital button
  const headerSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2AppHeader.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('md:grid-cols-[1fr_auto_1fr]'));
  assert.ok(headerSrc.includes('data-testid="v2-dropdown-belajar-ai"'));
  assert.ok(headerSrc.includes('data-testid="v2-mobile-belajar-toggle"'));
  assert.ok(headerSrc.includes('data-testid="v2-mobile-belajar-submenu"'));
  assert.ok(headerSrc.includes('V2_BELAJAR_AI_SUBMENU'));
  assert.ok(headerSrc.includes('handleDropdownMenuKeyDown'));
  assert.ok(!headerSrc.includes('Produk Digital'));
  assert.ok(!headerSrc.includes('Digital Products'));
});
