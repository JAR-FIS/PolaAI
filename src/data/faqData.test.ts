import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLEX_WORKFLOW_STEPS,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  filterFaqItems,
} from './faqData';

test('FAQ catalog contains all 18 mandatory bilingual items across 4 categories', () => {
  assert.equal(FAQ_ITEMS.length, 18);
  assert.equal(FAQ_CATEGORIES.length, 5); // All + 4 topic categories
  assert.equal(COMPLEX_WORKFLOW_STEPS.length, 6);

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
  assert.ok(categoryCounts['prompt-ai'] >= 4);
  assert.ok(categoryCounts['kompleks-agent'] >= 4);
  assert.ok(categoryCounts['keamanan-bantuan'] >= 4);
});

test('filterFaqItems filters cleanly by category and bilingual search query', () => {
  assert.equal(filterFaqItems(FAQ_ITEMS, 'all', '').length, 18);

  const mengenalOnly = filterFaqItems(FAQ_ITEMS, 'mengenal', '');
  assert.ok(mengenalOnly.length >= 4);
  assert.ok(mengenalOnly.every((item) => item.category === 'mengenal'));

  const agentMatchesId = filterFaqItems(FAQ_ITEMS, 'all', 'Agent A');
  assert.ok(agentMatchesId.some((item) => item.id === 'faq-11'));

  const plannerMatchesEn = filterFaqItems(FAQ_ITEMS, 'all', 'Planner');
  assert.ok(plannerMatchesEn.some((item) => item.id === 'faq-11'));

  const noMatches = filterFaqItems(FAQ_ITEMS, 'all', 'zzznonexistentquery999');
  assert.equal(noMatches.length, 0);
});
