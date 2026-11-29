import test from 'node:test';
import assert from 'node:assert/strict';
import { computeTextStats, transformCase } from './caseConverter';

test('computeTextStats handles empty and multiline Indonesian text accurately', () => {
  assert.deepEqual(computeTextStats(''), {
    characters: 0,
    words: 0,
    sentences: 0,
    lines: 0,
  });

  const sample = 'Halo PolaAI. Ini baris pertama!\nBaris kedua siap digunakan.';
  assert.deepEqual(computeTextStats(sample), {
    characters: sample.length,
    words: 9,
    sentences: 3,
    lines: 2,
  });
});

test('transformCase converts across all 8 required modes cleanly', () => {
  assert.equal(transformCase('halo dunia ai', 'uppercase'), 'HALO DUNIA AI');
  assert.equal(transformCase('HALO DUNIA', 'lowercase'), 'halo dunia');
  assert.equal(
    transformCase('halo polaAI. ini kalimat KEDUA! apa kabar?', 'sentence'),
    'Halo polaai. Ini kalimat kedua! Apa kabar?'
  );
  assert.equal(
    transformCase('panduan alur kerja ai', 'title'),
    'Panduan Alur Kerja Ai'
  );
  assert.equal(transformCase('Master Prompt Builder', 'camel'), 'masterPromptBuilder');
  assert.equal(transformCase('Master Prompt Builder', 'snake'), 'master_prompt_builder');
  assert.equal(transformCase('Master Prompt Builder', 'kebab'), 'master-prompt-builder');
  assert.equal(
    transformCase('  Halo    dunia   PolaAI  \n\n\n  Baris   baru  ', 'cleanSpaces'),
    'Halo dunia PolaAI\n\nBaris baru'
  );
});

test('Sentence case and Title Case preserve line breaks, punctuation, apostrophes, and empty input safely', () => {
  assert.equal(transformCase('', 'sentence'), '');
  assert.equal(transformCase('', 'title'), '');

  assert.equal(
    transformCase(
      'kalimat pertama... kalimat kedua?!\n\n"baris baru!" lanjut lagi.\n- poin penting',
      'sentence'
    ),
    'Kalimat pertama... Kalimat kedua?!\n\n"Baris baru!" Lanjut lagi.\n- Poin penting'
  );

  assert.equal(
    transformCase(
      "don't stop learning\n\njadwal jum'at: \"promo spesial\" & 'diskon'",
      'title'
    ),
    "Don't Stop Learning\n\nJadwal Jum'at: \"Promo Spesial\" & 'Diskon'"
  );
});
