import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStepProgress,
  getToolBadgeStyle,
  parseInlineCodeTokens,
} from './workflowUtils';

test('parseInlineCodeTokens parses backtick tokens cleanly without leaving raw backticks', () => {
  const tokens = parseInlineCodeTokens(
    'Gunakan struktur `[Intro]` lalu lanjut `[Hook]` dan tutup `[Outro]`.'
  );
  assert.deepEqual(tokens, [
    { type: 'text', content: 'Gunakan struktur ' },
    { type: 'code', content: '[Intro]' },
    { type: 'text', content: ' lalu lanjut ' },
    { type: 'code', content: '[Hook]' },
    { type: 'text', content: ' dan tutup ' },
    { type: 'code', content: '[Outro]' },
    { type: 'text', content: '.' },
  ]);

  assert.deepEqual(parseInlineCodeTokens('Teks biasa tanpa kode'), [
    { type: 'text', content: 'Teks biasa tanpa kode' },
  ]);
  assert.deepEqual(parseInlineCodeTokens(''), []);
});

test('getToolBadgeStyle assigns distinct domain-appropriate icons and pastel classes', () => {
  assert.equal(getToolBadgeStyle('Gemini 2.5 Pro').iconKey, 'sparkles');
  assert.equal(getToolBadgeStyle('Google Flow Music').iconKey, 'music');
  assert.equal(getToolBadgeStyle('Google Flow (Veo)').iconKey, 'film');
  assert.equal(getToolBadgeStyle('CapCut Desktop').iconKey, 'scissors');
  assert.equal(getToolBadgeStyle('Audacity / Lightroom').iconKey, 'sliders');
  assert.equal(getToolBadgeStyle('NotebookLM').iconKey, 'book');
  assert.equal(getToolBadgeStyle('Claude Remotion').iconKey, 'bot');
  assert.equal(getToolBadgeStyle('VS Code / Antigravity').iconKey, 'code');
  assert.equal(getToolBadgeStyle('Microsoft Excel').iconKey, 'table');
});

test('computeStepProgress calculates deduplicated progress and percentages accurately', () => {
  assert.deepEqual(computeStepProgress(3, []), {
    completedCount: 0,
    totalCount: 3,
    percentage: 0,
  });
  assert.deepEqual(computeStepProgress(3, [1, 1, 2, 99]), {
    completedCount: 2,
    totalCount: 3,
    percentage: 67,
  });
  assert.deepEqual(computeStepProgress(4, [1, 2, 3, 4]), {
    completedCount: 4,
    totalCount: 4,
    percentage: 100,
  });
});
