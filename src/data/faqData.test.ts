import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLEX_WORKFLOW_STEPS,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  LIVE_CATALOG_STATS,
  filterFaqItems,
} from './faqData';

test('FAQ catalog contains all 21 mandatory bilingual items across 4 categories with live stats', () => {
  assert.equal(FAQ_ITEMS.length, 21);
  assert.equal(FAQ_CATEGORIES.length, 5); // All + 4 topic categories
  assert.equal(COMPLEX_WORKFLOW_STEPS.length, 6);

  // Live catalog stats must stay synchronized with playbooks & shortcut sources
  assert.equal(LIVE_CATALOG_STATS.pillars, 5);
  assert.equal(LIVE_CATALOG_STATS.subCategories, 29);
  assert.equal(LIVE_CATALOG_STATS.guides, 58);
  assert.equal(LIVE_CATALOG_STATS.masterPrompts, 178);
  assert.equal(LIVE_CATALOG_STATS.visualShortcuts, 14);
  assert.ok(LIVE_CATALOG_STATS.textShortcuts >= 400);

  const faq01 = FAQ_ITEMS.find((item) => item.id === 'faq-01');
  assert.ok(faq01);
  assert.ok(faq01.answer.id.paragraphs.join(' ').includes('58 panduan'));
  assert.ok(faq01.answer.id.paragraphs.join(' ').includes('178 Master Prompt'));
  assert.ok(faq01.answer.en.paragraphs.join(' ').includes('58 structured guides'));
  assert.ok(faq01.answer.en.paragraphs.join(' ').includes('178 ready-to-use Master Prompts'));

  const seenIds = new Set<string>();
  const categoryCounts: Record<string, number> = {
    mengenal: 0,
    'prompt-ai': 0,
    'kompleks-agent': 0,
    'keamanan-bantuan': 0,
  };

  FAQ_ITEMS.forEach((item, index) => {
    const expectedNum = String(index + 1).padStart(2, '0');
    assert.equal(item.number, expectedNum);
    assert.equal(item.id, `faq-${expectedNum}`);
    assert.ok(!seenIds.has(item.id));
    seenIds.add(item.id);

    categoryCounts[item.category] += 1;

    // Bilingual completeness & non-duplicate check
    assert.ok(item.question.id.trim().length > 5);
    assert.ok(item.question.en.trim().length > 5);
    assert.notEqual(item.question.id.trim(), item.question.en.trim());

    assert.ok(item.answer.id.paragraphs.length > 0);
    assert.ok(item.answer.en.paragraphs.length > 0);
    assert.notEqual(
      item.answer.id.paragraphs[0],
      item.answer.en.paragraphs[0]
    );
  });

  // Every category has at least 4 FAQs
  assert.ok(categoryCounts.mengenal >= 4);
  assert.ok(categoryCounts['prompt-ai'] >= 6);
  assert.ok(categoryCounts['kompleks-agent'] >= 5);
  assert.ok(categoryCounts['keamanan-bantuan'] >= 4);

  // Required v1.5.7 FAQ topics exist in both ID and EN
  assert.ok(FAQ_ITEMS.some((i) => /Apakah PolaAI gratis/i.test(i.question.id)));
  assert.ok(FAQ_ITEMS.some((i) => /Pintasan AI/i.test(i.question.id) && /berfungsi di semua AI/i.test(i.question.id)));
  assert.ok(FAQ_ITEMS.some((i) => /bedanya Pintasan AI dan Master Prompt/i.test(i.question.id)));
  assert.ok(FAQ_ITEMS.some((i) => /Gunakan Contoh Prompt/i.test(i.question.id)));
  assert.ok(FAQ_ITEMS.some((i) => /n8n/i.test(i.question.id) && /Perencana/i.test(i.question.id)));
});

test('filterFaqItems filters cleanly by category and bilingual search query', () => {
  assert.equal(filterFaqItems(FAQ_ITEMS, 'all', '').length, 21);

  const mengenalOnly = filterFaqItems(FAQ_ITEMS, 'mengenal', '');
  assert.ok(mengenalOnly.length >= 4);
  assert.ok(mengenalOnly.every((item) => item.category === 'mengenal'));

  const agentMatchesId = filterFaqItems(FAQ_ITEMS, 'all', 'Agent A');
  assert.ok(agentMatchesId.some((item) => item.id === 'faq-11'));

  const plannerMatchesEn = filterFaqItems(FAQ_ITEMS, 'all', 'Planner');
  assert.ok(plannerMatchesEn.some((item) => item.id === 'faq-11'));

  const n8nMatches = filterFaqItems(FAQ_ITEMS, 'all', 'n8n');
  assert.ok(n8nMatches.some((item) => item.id === 'faq-21'));

  const noMatches = filterFaqItems(FAQ_ITEMS, 'all', 'zzznonexistentquery999');
  assert.equal(noMatches.length, 0);
});
