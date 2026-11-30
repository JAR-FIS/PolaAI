import type { AppLanguage } from '../types/playbook';

export type StudioTonePreset = 'netral' | 'cerah' | 'hangat' | 'tegas';

export interface StudioTonePresetOption {
  id: StudioTonePreset;
  label: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
}

/**
 * Honest post-synthesis DSP tone presets (NOT native model emotion synthesis).
 * Labeled transparently in UI as "Preset Nada (perkiraan)" / "Tone Preset (estimated)".
 */
export const STUDIO_TONE_PRESETS: StudioTonePresetOption[] = [
  {
    id: 'netral',
    label: { id: 'Netral (Asli Neural)', en: 'Neutral (Raw Neural)' },
    description: {
      id: 'Output asli langsung dari model suara neural tanpa filter tambahan.',
      en: 'Untouched output directly from the neural voice model with no extra DSP.',
    },
  },
  {
    id: 'cerah',
    label: { id: 'Cerah / Ringan (Perkiraan)', en: 'Bright / Light (Estimated)' },
    description: {
      id: 'Penyesuaian DSP ringan (+4% nada & high-shelf lembut) untuk kesan lebih cerah.',
      en: 'Subtle local DSP (+4% pitch lift & gentle high-shelf) for a lighter timbre.',
    },
  },
  {
    id: 'hangat',
    label: { id: 'Hangat / Tenang (Perkiraan)', en: 'Warm / Calm (Estimated)' },
    description: {
      id: 'Penyesuaian DSP ringan (-4% nada & low-pass halus) untuk kesan lebih hangat.',
      en: 'Subtle local DSP (-4% pitch shift & smooth low-pass) for a warmer tone.',
    },
  },
  {
    id: 'tegas',
    label: { id: 'Tegas / Narasi Broadcast (Perkiraan)', en: 'Crisp / Broadcast (Estimated)' },
    description: {
      id: 'Kompresi dinamis lembut & normalisasi puncak agar narasi terdengar lebih padat.',
      en: 'Gentle dynamic compression & peak normalization for steadier broadcast loudness.',
    },
  },
];

/**
 * Linearly resamples mono Float32 PCM by a pitch ratio (>1 raises pitch, <1 lowers pitch).
 */
function resampleLinear(input: Float32Array, ratio: number): Float32Array {
  if (Math.abs(ratio - 1) < 0.001 || input.length < 2) {
    return input;
  }
  const outputLength = Math.max(1, Math.floor(input.length / ratio));
  const output = new Float32Array(outputLength);
  for (let i = 0; i < outputLength; i++) {
    const srcIdx = i * ratio;
    const i0 = Math.floor(srcIdx);
    const i1 = Math.min(i0 + 1, input.length - 1);
    const frac = srcIdx - i0;
    output[i] = input[i0] * (1 - frac) + input[i1] * frac;
  }
  return output;
}

function normalizePeak(samples: Float32Array, targetPeak = 0.94): Float32Array {
  let maxAbs = 0;
  for (let i = 0; i < samples.length; i++) {
    const a = Math.abs(samples[i]);
    if (a > maxAbs) maxAbs = a;
  }
  if (maxAbs < 1e-6) return samples;
  const gain = Math.min(2.2, targetPeak / maxAbs);
  if (Math.abs(gain - 1) < 0.01) return samples;
  const out = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    out[i] = Math.max(-1, Math.min(1, samples[i] * gain));
  }
  return out;
}

/**
 * Applies honest, lightweight local DSP shaping to neural Float32 PCM.
 * 'netral' returns the raw PCM untouched.
 */
export function applyTonePresetDsp(
  pcm: Float32Array,
  sampleRate: number,
  preset: StudioTonePreset
): { pcm: Float32Array; sampleRate: number } {
  if (preset === 'netral' || pcm.length === 0) {
    return { pcm, sampleRate };
  }

  if (preset === 'cerah') {
    const shifted = resampleLinear(pcm, 1.04);
    const bright = new Float32Array(shifted.length);
    let prev = 0;
    for (let i = 0; i < shifted.length; i++) {
      const x = shifted[i];
      bright[i] = x - 0.16 * prev;
      prev = x;
    }
    return { pcm: normalizePeak(bright, 0.92), sampleRate };
  }

  if (preset === 'hangat') {
    const shifted = resampleLinear(pcm, 0.96);
    const warm = new Float32Array(shifted.length);
    let prevOut = 0;
    for (let i = 0; i < shifted.length; i++) {
      const y = 0.72 * shifted[i] + 0.28 * prevOut;
      warm[i] = y;
      prevOut = y;
    }
    return { pcm: normalizePeak(warm, 0.92), sampleRate };
  }

  // 'tegas': soft saturation compression + gentle presence lift
  const shaped = new Float32Array(pcm.length);
  const normFactor = Math.tanh(1.45);
  let prev = 0;
  for (let i = 0; i < pcm.length; i++) {
    const pre = pcm[i] - 0.1 * prev;
    prev = pcm[i];
    shaped[i] = Math.tanh(1.45 * pre) / normFactor;
  }
  return { pcm: normalizePeak(shaped, 0.95), sampleRate };
}

/**
 * Encodes mono Float32 PCM samples into a standards-compliant 16-bit PCM WAV (RIFF...WAVE).
 */
export function encodePcmToWav(
  pcm: Float32Array,
  sampleRate: number
): Uint8Array {
  const numChannels = 1;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const dataSize = pcm.length * numChannels * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  // RIFF chunk descriptor
  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(view, 8, 'WAVE');

  // fmt sub-chunk
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM subchunk size
  view.setUint16(20, 1, true); // AudioFormat 1 = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
  view.setUint16(32, numChannels * bytesPerSample, true);
  view.setUint16(34, bitsPerSample, true);

  // data sub-chunk
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < pcm.length; i++) {
    const clamped = Math.max(-1, Math.min(1, pcm[i]));
    const int16 =
      clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
    view.setInt16(offset, int16, true);
    offset += 2;
  }

  return new Uint8Array(buffer);
}

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

/**
 * Validates that a byte array is a real 16-bit PCM RIFF/WAVE file with non-empty audio data.
 */
export function isValidWavBytes(bytes: Uint8Array): boolean {
  if (bytes.length <= 44) return false;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const riff = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  const wave = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
  const fmt = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
  const data = String.fromCharCode(bytes[36], bytes[37], bytes[38], bytes[39]);
  if (riff !== 'RIFF' || wave !== 'WAVE' || fmt !== 'fmt ' || data !== 'data') {
    return false;
  }
  const audioFormat = view.getUint16(20, true);
  const dataSize = view.getUint32(40, true);
  return audioFormat === 1 && dataSize > 0 && bytes.length >= 44 + dataSize;
}

/**
 * Encodes mono Float32 PCM samples into a real MP3 stream using the lazy-loaded
 * LAME WASM encoder (`wasm-media-encoders`). Never renames WAV to MP3.
 */
export async function encodePcmToMp3(
  pcm: Float32Array,
  sampleRate: number,
  bitrate: 128 | 192 = 128
): Promise<Uint8Array> {
  if (pcm.length === 0) {
    throw new Error('Cannot encode empty PCM buffer to MP3.');
  }

  const { createMp3Encoder } = await import('wasm-media-encoders');
  const encoder = await createMp3Encoder();
  encoder.configure({
    sampleRate,
    channels: 1,
    bitrate,
  });

  const chunks: Uint8Array[] = [];
  const blockSize = 16384;
  for (let offset = 0; offset < pcm.length; offset += blockSize) {
    const slice = pcm.subarray(offset, Math.min(offset + blockSize, pcm.length));
    const encoded = encoder.encode([slice]);
    if (encoded.length > 0) {
      // Copy immediately because wasm-media-encoders reuses its internal WASM view
      chunks.push(new Uint8Array(encoded));
    }
  }

  const tail = encoder.finalize();
  if (tail.length > 0) {
    chunks.push(new Uint8Array(tail));
  }

  const totalLength = chunks.reduce((sum, c) => sum + c.length, 0);
  const merged = new Uint8Array(totalLength);
  let pos = 0;
  for (const chunk of chunks) {
    merged.set(chunk, pos);
    pos += chunk.length;
  }

  if (!isValidMp3Bytes(merged)) {
    throw new Error('MP3 encoder produced invalid or empty audio bytes.');
  }

  return merged;
}

/**
 * Validates that a byte array is a real MP3 bitstream (ID3 tag or MPEG Layer III frame sync).
 */
export function isValidMp3Bytes(bytes: Uint8Array): boolean {
  if (bytes.length < 128) return false;
  // ID3v2 header
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) {
    return true;
  }
  // MPEG audio frame sync (11 consecutive 1-bits: 0xFF followed by 0xE0 mask)
  const scanLimit = Math.min(bytes.length - 1, 512);
  for (let i = 0; i < scanLimit; i++) {
    if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) {
      return true;
    }
  }
  return false;
}

/**
 * Builds a clean, safe export filename for WAV or MP3 downloads.
 */
export function buildTtsExportFilename(
  langCode: 'id' | 'en',
  voiceId: string,
  ext: 'wav' | 'mp3'
): string {
  const safeVoice = voiceId
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);
  return `polaai-tts-${langCode}-${safeVoice || 'voice'}.${ext}`;
}
