import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SUPERTONIC_BASE_SIZE_MB,
  SUPERTONIC_EXPRESSION_TAGS,
  SUPERTONIC_LICENSE,
  SUPERTONIC_SAMPLE_RATE,
  SUPERTONIC_STEP_OPTIONS,
  SUPERTONIC_VOICES,
  chunkSupertonicText,
  getSupertonicVoiceMetadata,
  preprocessSupertonicText,
} from './supertonicCatalog';

test('WS-02 Supertonic 3 catalog exposes 10 verified voices (5 Female + 5 Male) under Open RAIL-M', () => {
  assert.equal(SUPERTONIC_VOICES.length, 10);
  const females = SUPERTONIC_VOICES.filter((v) => v.verifiedGender === 'female');
  const males = SUPERTONIC_VOICES.filter((v) => v.verifiedGender === 'male');
  assert.equal(females.length, 5);
  assert.equal(males.length, 5);
  assert.equal(SUPERTONIC_SAMPLE_RATE, 44100);
  assert.equal(SUPERTONIC_BASE_SIZE_MB, 380);
  assert.equal(SUPERTONIC_LICENSE, 'Open RAIL-M');

  for (const voice of SUPERTONIC_VOICES) {
    assert.ok(voice.displayName.id.length > 0);
    assert.ok(voice.displayName.en.length > 0);
    assert.equal(voice.license, 'Open RAIL-M');
    assert.equal(getSupertonicVoiceMetadata(voice.id)?.id, voice.id);
  }
});

test('WS-02 preprocessSupertonicText wraps Indonesian and English text cleanly and strips emojis', () => {
  const idTagged = preprocessSupertonicText(
    'Halo PolaAI 🚀 — mari kita uji suara Indonesia',
    'id'
  );
  assert.equal(idTagged, '<id>Halo PolaAI - mari kita uji suara Indonesia.</id>');

  const enTagged = preprocessSupertonicText('Hello PolaAI!', 'en');
  assert.equal(enTagged, '<en>Hello PolaAI!</en>');
});

test('WS-02 preprocessSupertonicText preserves supported expression tags like <laugh> and <breath>', () => {
  const withTags = preprocessSupertonicText(
    'Wah, akhirnya selesai juga <laugh> <breath> sekarang kita lanjut.',
    'id'
  );
  assert.ok(withTags.includes('<laugh>'));
  assert.ok(withTags.includes('<breath>'));
  assert.ok(withTags.startsWith('<id>') && withTags.endsWith('</id>'));
  assert.ok(SUPERTONIC_EXPRESSION_TAGS.length >= 3);
  assert.ok(SUPERTONIC_STEP_OPTIONS.some((opt) => opt.steps === 6));
});

test('WS-02 chunkSupertonicText splits multi-paragraph and long Indonesian scripts cleanly', () => {
  const longScript =
    'Paragraf pertama membahas promosi produk lokal yang segar dan renyah. '.repeat(6) +
    '\n\nParagraf kedua menjelaskan langkah tutorial dengan jelas.';
  const chunks = chunkSupertonicText(longScript, 200);
  assert.ok(chunks.length >= 3);
  for (const chunk of chunks) {
    assert.ok(chunk.length > 0 && chunk.length <= 200);
  }
});
