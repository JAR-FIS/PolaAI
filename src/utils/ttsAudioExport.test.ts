import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_TONE_PRESETS,
  applyTonePresetDsp,
  buildTtsExportFilename,
  encodePcmToMp3,
  encodePcmToWav,
  isValidMp3Bytes,
  isValidWavBytes,
} from './ttsAudioExport';

function makeTestSineWave(sampleRate = 22050, durationSec = 0.6): Float32Array {
  const total = Math.floor(sampleRate * durationSec);
  const samples = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    samples[i] = 0.35 * Math.sin((2 * Math.PI * 440 * i) / sampleRate);
  }
  return samples;
}

test('CR-09 encodePcmToWav produces valid RIFF/WAVE 16-bit PCM bytes', () => {
  const samples = makeTestSineWave(22050, 0.5);
  const wav = encodePcmToWav(samples, 22050);

  assert.equal(isValidWavBytes(wav), true);
  assert.equal(wav.byteLength, 44 + samples.length * 2);

  // Verify sample rate in header (offset 24, little-endian uint32)
  const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  assert.equal(view.getUint32(24, true), 22050);
  assert.equal(view.getUint16(22, true), 1); // mono
  assert.equal(view.getUint16(34, true), 16); // 16-bit
});

test('CR-09 encodePcmToMp3 produces genuine MPEG Layer III frames via LAME WASM (not renamed WAV)', async () => {
  const samples = makeTestSineWave(22050, 0.75);
  const mp3 = await encodePcmToMp3(samples, 22050, 128);

  assert.ok(mp3.byteLength > 1000, `Expected substantial MP3 output, got ${mp3.byteLength} bytes`);
  assert.equal(isValidWavBytes(mp3), false, 'MP3 must NEVER be a renamed RIFF/WAVE file');
  assert.equal(isValidMp3Bytes(mp3), true, 'MP3 must start with valid MPEG frame sync or ID3 header');
});

test('CR-09 applyTonePresetDsp transforms audio cleanly across all 4 honest tone presets without NaN/clipping', () => {
  assert.equal(STUDIO_TONE_PRESETS.length, 4);
  const raw = makeTestSineWave(22050, 0.4);

  for (const preset of STUDIO_TONE_PRESETS) {
    const out = applyTonePresetDsp(raw, 22050, preset.id);
    assert.equal(out.sampleRate, 22050);
    assert.ok(out.pcm.length > 0);
    for (let i = 0; i < out.pcm.length; i++) {
      assert.equal(Number.isFinite(out.pcm[i]), true);
      assert.ok(out.pcm[i] >= -1 && out.pcm[i] <= 1);
    }
  }
});

test('CR-09 buildTtsExportFilename generates clean deterministic filenames for wav and mp3', () => {
  const wavName = buildTtsExportFilename('id', 'id_ID-news_tts-medium', 'wav');
  const mp3Name = buildTtsExportFilename('en', 'en_US-kristin-medium', 'mp3');

  assert.equal(wavName, 'polaai-tts-id-id-id-news-tts-medium.wav');
  assert.equal(mp3Name, 'polaai-tts-en-en-us-kristin-medium.mp3');
});

test('WS-02 44.1 kHz Supertonic PCM encodes to valid 44.1 kHz WAV and real LAME WASM MP3', async () => {
  const samples = makeTestSineWave(44100, 0.75);
  const wav = encodePcmToWav(samples, 44100);
  assert.equal(isValidWavBytes(wav), true);
  const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  assert.equal(view.getUint32(24, true), 44100);

  const mp3 = await encodePcmToMp3(samples, 44100, 128);
  assert.ok(mp3.byteLength > 1000);
  assert.equal(isValidWavBytes(mp3), false);
  assert.equal(isValidMp3Bytes(mp3), true);
});

