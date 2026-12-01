import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AI_SHORTCUT_CATEGORIES,
  AI_SHORTCUT_QUICK_STARTERS,
  buildCopyableShortcutInstruction,
  searchAiShortcuts,
} from './index';
import type { AiShortcutCurationReport, AiShortcutEntry } from './types';
import { CHEAT_POINT_SHORTCUTS } from '../cheatPointShortcuts';

const catalogPath = path.resolve(process.cwd(), 'src/data/aiShortcuts/catalog.json');
const reportPath = path.resolve(process.cwd(), 'src/data/aiShortcuts/curationReport.json');

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8')) as AiShortcutEntry[];
const report = JSON.parse(fs.readFileSync(reportPath, 'utf-8')) as AiShortcutCurationReport;

test('WS-05 Phase F: source extraction counts & curation accounting match verbatim documents', () => {
  assert.equal(report.sources.maverickAi.extractedRowCount, 413);
  assert.equal(report.sources.tMinusAi.extractedRowCount, 32);
  assert.equal(report.totals.rawExtractedTotal, 445);
  assert.equal(
    report.totals.rawExtractedTotal -
      report.totals.mergedDuplicatesCount -
      report.totals.excludedCount -
      report.totals.needsReviewCount,
    report.totals.approvedPublicCount
  );
  assert.equal(catalog.length, report.totals.approvedPublicCount);
  assert.equal(report.totals.needsReviewCount, 0);
});

test('WS-05 Phase F: every entry has unique id, valid 6-category taxonomy, complete bilingual copy, and source provenance', () => {
  const validCategories = new Set(AI_SHORTCUT_CATEGORIES.map((c) => c.id));
  assert.equal(validCategories.size, 6);
  assert.equal(AI_SHORTCUT_QUICK_STARTERS.length, 7);

  const seenIds = new Set<string>();
  const forbiddenClaims = /(bypass safety|jailbreak|tanpa filter keamanan|aktifkan mode rahasia|secret native command)/i;

  for (const item of catalog) {
    assert.ok(item.id && !seenIds.has(item.id), `Duplicate or missing id: ${item.id}`);
    seenIds.add(item.id);
    assert.ok(item.code.trim().length > 0, `Missing code for ${item.id}`);
    assert.ok(validCategories.has(item.category), `Invalid category ${item.category} on ${item.id}`);
    assert.equal(item.reviewStatus, 'approved');
    assert.ok(item.title.id.trim().length > 2, `Missing ID title for ${item.id}`);
    assert.ok(item.title.en.trim().length > 2, `Missing EN title for ${item.id}`);
    assert.ok(item.description.id.trim().length > 5, `Missing ID description for ${item.id}`);
    assert.ok(item.description.en.trim().length > 5, `Missing EN description for ${item.id}`);
    assert.ok(item.whenToUse.id.trim().length > 5, `Missing ID whenToUse for ${item.id}`);
    assert.ok(item.whatToPrepare.id.trim().length > 5, `Missing ID whatToPrepare for ${item.id}`);
    assert.ok(item.howToRun.id.trim().length > 5, `Missing ID howToRun for ${item.id}`);
    assert.ok(item.limitations.id.trim().length > 5, `Missing ID limitations for ${item.id}`);
    assert.ok(item.sources.length >= 1, `Missing source provenance on ${item.id}`);

    const copyId = buildCopyableShortcutInstruction(item, 'id');
    const copyEn = buildCopyableShortcutInstruction(item, 'en');
    assert.ok(copyId.length > item.code.length + 15, `Copy prompt ID too short/bare on ${item.id}`);
    assert.ok(copyEn.length > item.code.length + 15, `Copy prompt EN too short/bare on ${item.id}`);
    assert.notEqual(copyId.trim(), item.code.trim());
    assert.notEqual(copyEn.trim(), item.code.trim());

    const combinedText = `${item.title.id} ${item.description.id} ${item.limitations.id} ${item.examplePrompt.id}`;
    assert.equal(forbiddenClaims.test(combinedText), false, `Forbidden claim found in ${item.id}`);
  }
});

test('WS-05 Phase F: deduplication preserves aliases (/TLDL -> TLDR) and excludes unsafe/unsupported shortcuts', () => {
  const tldr = catalog.find((item) => item.id === 'tldr');
  assert.ok(tldr, 'TLDR must exist');
  assert.ok(tldr.aliases.includes('/TLDL'), 'TLDR must preserve /TLDL alias');
  assert.match(tldr.limitations.id, /TLDL/i, 'TLDR must document /TLDL vs TLDR spelling difference');
  assert.equal(tldr.sources.length, 2, 'TLDR should cite both Maverick AI and T-Minus AI');

  const excludedCodes = ['/nofilter', '/unlocked', '/contextdump', '/therapist', '/godmode'];
  for (const code of excludedCodes) {
    assert.equal(
      catalog.some((item) => item.code.toLowerCase() === code.toLowerCase()),
      false,
      `${code} must NOT appear in public catalog`
    );
    assert.equal(
      report.excludedEntries.some((item) => item.code.toLowerCase() === code.toLowerCase()),
      true,
      `${code} must be recorded in curationReport.excludedEntries`
    );
  }
});

test('WS-05 Phase F: platform-specific items are honestly categorized under khusus-platform', () => {
  const platformItems = catalog.filter((item) => item.kind === 'platform-capability');
  assert.ok(platformItems.length >= 20);
  for (const item of platformItems) {
    assert.equal(item.category, 'khusus-platform', `${item.code} should be in khusus-platform`);
  }
});

test('WS-05 Phase F: everyday Indonesian search queries return relevant top results', () => {
  const cases: Array<{ query: string; expectedAnyId: string[] }> = [
    { query: 'Ringkas dokumen panjang', expectedAnyId: ['tldr', 'exec-summary', 'keytakeaways'] },
    { query: 'Belajar matematika', expectedAnyId: ['step-by-step', 'eli5', 'feynman'] },
    { query: 'Memperbaiki tulisan', expectedAnyId: ['polish', 'tighten', 'rewrite-as-style'] },
    { query: 'Analisis risiko bisnis', expectedAnyId: ['riskmap', 'premortem', 'redteam'] },
    { query: 'Debug kode', expectedAnyId: ['debug', 'refactor', 'edgecases'] },
    { query: '/TLDL', expectedAnyId: ['tldr'] },
  ];

  for (const tc of cases) {
    const results = searchAiShortcuts(catalog, { query: tc.query });
    assert.ok(results.length > 0, `Expected results for query "${tc.query}"`);
    const topFiveIds = results.slice(0, 5).map((r) => r.id);
    assert.ok(
      tc.expectedAnyId.some((id) => topFiveIds.includes(id)),
      `Query "${tc.query}" top 5 [${topFiveIds.join(', ')}] did not contain any of [${tc.expectedAnyId.join(', ')}]`
    );
  }
});

test('WS-06 guard: existing 14 visual Cheat Point GPT shortcuts remain untouched', () => {
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
});
