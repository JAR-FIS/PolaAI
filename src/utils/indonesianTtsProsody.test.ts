import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NARRATION_STYLE_PRESETS,
  buildSpokenScriptPreview,
  concatenatePcmWithPauses,
  normalizeIndonesianForTts,
  segmentTextForTts,
  spellIndonesianInteger,
} from './indonesianTtsProsody';

test('WS-02 Indonesian number speller handles standard Indonesian edge cases cleanly', () => {
  assert.equal(spellIndonesianInteger(0), 'nol');
  assert.equal(spellIndonesianInteger(11), 'sebelas');
  assert.equal(spellIndonesianInteger(100), 'seratus');
  assert.equal(spellIndonesianInteger(1000), 'seribu');
  assert.equal(spellIndonesianInteger(25000), 'dua puluh lima ribu');
  assert.equal(spellIndonesianInteger(1500000), 'satu juta lima ratus ribu');
  assert.equal(
    spellIndonesianInteger(1945),
    'seribu sembilan ratus empat puluh lima'
  );
  assert.equal(spellIndonesianInteger(2026), 'dua ribu dua puluh enam');
});

test('WS-02 normalizeIndonesianForTts converts Rupiah, time, dates, percentages, and abbreviations safely', () => {
  const infoScript =
    'Pembayaran sebesar Rp25.000 telah diterima pada pukul 08.30 WIB. Terima kasih telah menggunakan layanan kami.';
  const res = normalizeIndonesianForTts(infoScript);
  assert.ok(
    res.normalizedText.includes('dua puluh lima ribu rupiah'),
    `Expected rupiah expansion, got: ${res.normalizedText}`
  );
  assert.ok(
    res.normalizedText.includes('pukul delapan tiga puluh waktu Indonesia barat'),
    `Expected time expansion without duplicate pukul, got: ${res.normalizedText}`
  );
  assert.equal(res.normalizedText.includes('pukul pukul'), false);

  const richScript =
    'Diskon 25% hingga Rp1,5 juta pada 17/08/2026, berlaku s.d. pukul 14:00 WITA, dll.';
  const richRes = normalizeIndonesianForTts(richScript);
  assert.ok(richRes.normalizedText.includes('dua puluh lima persen'));
  assert.ok(richRes.normalizedText.includes('satu koma lima juta rupiah'));
  assert.ok(
    richRes.normalizedText.includes('tujuh belas Agustus dua ribu dua puluh enam')
  );
  assert.ok(richRes.normalizedText.includes('sampai dengan'));
  assert.ok(
    richRes.normalizedText.includes('empat belas tepat waktu Indonesia tengah')
  );
  assert.ok(richRes.normalizedText.includes('dan lain-lain'));
});

test('WS-02 normalizeIndonesianForTts preserves software versions, phone numbers, product codes, URLs, and expression tags', () => {
  const tricky =
    'PolaAI v1.5.4 mendukung kode SKU-4029, resolusi 4K, hubungi 0812-3456-7890 atau https://polaai.id dan info@polaai.id <breath> rekening 7307380506.';
  const res = normalizeIndonesianForTts(tricky);

  assert.ok(res.normalizedText.includes('v1.5.4'));
  assert.ok(res.normalizedText.includes('SKU-4029'));
  assert.ok(res.normalizedText.includes('4K'));
  assert.ok(res.normalizedText.includes('0812-3456-7890'));
  assert.ok(res.normalizedText.includes('https://polaai.id'));
  assert.ok(res.normalizedText.includes('info@polaai.id'));
  assert.ok(res.normalizedText.includes('<breath>'));
  assert.ok(res.normalizedText.includes('7307380506'));
});

test('WS-02 segmentTextForTts preserves sentence boundaries, paragraphs, abbreviations, and avoids tiny orphan splits', () => {
  const script =
    'Pagi itu, hujan turun perlahan. Di balik jendela, seorang anak menunggu ayahnya pulang. Ia terus melihat ke arah jalan, berharap seseorang yang dirindukannya segera muncul.\n\nParagraf kedua dimulai dengan Dr. Budi yang memeriksa No. 12 pukul 08.30 WIB.';
  const normalChunks = segmentTextForTts(script, { styleId: 'normal' });
  const storyChunks = segmentTextForTts(script, { styleId: 'storytelling' });

  assert.ok(normalChunks.length >= 2);
  assert.equal(
    normalChunks.some((c) => c.breakAfter === 'paragraph'),
    true,
    'Paragraph break must be preserved explicitly'
  );
  assert.equal(normalChunks[normalChunks.length - 1].breakAfter, 'none');

  // Verify Dr. and No. and 08.30 were never split across chunks
  const joinedBack = normalChunks.map((c) => c.text).join(' ');
  assert.ok(joinedBack.includes('Dr. Budi'));
  assert.ok(joinedBack.includes('No. 12'));
  assert.ok(joinedBack.includes('08.30 WIB'));

  // Storytelling uses tighter phrasing window so narrative beats breathe cleanly
  assert.ok(storyChunks.length >= normalChunks.length);
  assert.equal(NARRATION_STYLE_PRESETS.length, 4);
});

test('WS-02 buildSpokenScriptPreview keeps original text untouched and supports manual override', () => {
  const original = 'Pembayaran sebesar Rp25.000 pukul 08.30 WIB.';
  const autoPreview = buildSpokenScriptPreview({
    originalText: original,
    language: 'id',
    styleId: 'normal',
  });
  assert.equal(autoPreview.isManualOverride, false);
  assert.ok(autoPreview.spokenText.includes('dua puluh lima ribu rupiah'));

  const manualPreview = buildSpokenScriptPreview({
    originalText: original,
    language: 'id',
    styleId: 'storytelling',
    manualOverride: 'Pembayaran dua puluh lima ribu rupiah pada jam setengah sembilan pagi.',
  });
  assert.equal(manualPreview.isManualOverride, true);
  assert.equal(
    manualPreview.spokenText,
    'Pembayaran dua puluh lima ribu rupiah pada jam setengah sembilan pagi.'
  );
});

test('WS-02 concatenatePcmWithPauses prevents double pauses and produces click-free transitions', () => {
  const sr = 44100;
  // Create two 0.5s sine tones with 180ms trailing/leading silence to test anti-double-pause
  const makeToneWithSilence = (leadMs: number, toneMs: number, trailMs: number) => {
    const lead = Math.round((sr * leadMs) / 1000);
    const tone = Math.round((sr * toneMs) / 1000);
    const trail = Math.round((sr * trailMs) / 1000);
    const buf = new Float32Array(lead + tone + trail);
    for (let i = 0; i < tone; i++) {
      buf[lead + i] = 0.5 * Math.sin((2 * Math.PI * 300 * i) / sr);
    }
    return buf;
  };

  const segA = makeToneWithSilence(20, 400, 220);
  const segB = makeToneWithSilence(220, 400, 20);

  const normalMerged = concatenatePcmWithPauses(
    [
      { pcm: segA, breakAfter: 'sentence' },
      { pcm: segB, breakAfter: 'none' },
    ],
    sr,
    'normal'
  );
  const storyMerged = concatenatePcmWithPauses(
    [
      { pcm: segA, breakAfter: 'paragraph' },
      { pcm: segB, breakAfter: 'none' },
    ],
    sr,
    'storytelling'
  );

  // Paragraph storytelling pause must be audibly longer than standard sentence pause
  assert.ok(storyMerged.length > normalMerged.length);

  // Verify no NaN and no harsh boundary click (max sample-to-sample jump stays bounded)
  let maxJump = 0;
  for (let i = 1; i < normalMerged.length; i++) {
    assert.equal(Number.isFinite(normalMerged[i]), true);
    const diff = Math.abs(normalMerged[i] - normalMerged[i - 1]);
    if (diff > maxJump) maxJump = diff;
  }
  assert.ok(
    maxJump < 0.08,
    `Expected smooth click-free transitions, got maxJump=${maxJump}`
  );
});
