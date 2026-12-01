import type { AppLanguage } from '../types/playbook';

/**
 * Lazy-loaded local browser neural TTS engine powered by Piper VITS models
 * running on ONNX Runtime Web (WASM) + espeak-ng (WASM).
 *
 * CRITICAL CONSTRAINTS:
 * - Strictly dynamically imported ONLY when the user activates TTS Studio.
 *   Never imported statically in main entry bundles.
 * - Uses official HuggingFace `rhasspy/piper-voices` repository (verified HTTP 200 + CORS `*`).
 * - Caches downloaded ONNX voice models locally via OPFS with Cache API fallback.
 * - Zero paid APIs, zero server calls, zero fabricated voice gender/emotion metadata.
 */

export type StudioTextLanguage = 'id' | 'en';

export interface StudioVoiceMetadata {
  id: string;
  language: StudioTextLanguage;
  locale: string;
  displayName: Record<AppLanguage, string>;
  character: Record<AppLanguage, string>;
  /** Only populated when explicitly documented by the voice dataset; never guessed */
  verifiedGender?: 'female' | 'male';
  approxSizeMb: number;
  sampleRate: number;
  license: string;
  modelPath: string;
}

const RHASSPY_HF_BASE =
  'https://huggingface.co/rhasspy/piper-voices/resolve/main';
const PIPER_WASM_BASE =
  'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
const ONNX_WASM_CDN =
  'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const CACHE_NAME = 'polaai-tts-studio-models-v1';
const OPFS_DIR = 'polaai-piper-models';

export const MAX_STUDIO_CHARACTERS = 1500;

/**
 * Verified permissively licensed voices available directly from `rhasspy/piper-voices`.
 * - Bahasa Indonesia: 1 verified open-source neural voice (`id_ID-news_tts-medium`).
 * - English: 4 genuinely distinct voices (3 Female, 1 Male; US & British accents).
 */
export const TTS_STUDIO_VOICES: StudioVoiceMetadata[] = [
  {
    id: 'id_ID-news_tts-medium',
    language: 'id',
    locale: 'id-ID',
    displayName: {
      id: 'Berita Indonesia — News TTS (Standar)',
      en: 'Indonesian News TTS (Standard)',
    },
    character: {
      id: 'Pelafalan Bahasa Indonesia jelas & stabil (gaya pembaca berita). 1 suara neural open-source terverifikasi.',
      en: 'Clear, steady Indonesian pronunciation (news-reader dataset). Single verified open-source Indonesian neural voice.',
    },
    approxSizeMb: 63,
    sampleRate: 22050,
    license: 'Open-Source (rhasspy/piper-voices)',
    modelPath: 'id/id_ID/news_tts/medium/id_ID-news_tts-medium.onnx',
  },
  {
    id: 'en_US-kristin-medium',
    language: 'en',
    locale: 'en-US',
    displayName: {
      id: 'Kristin — US English (Wanita · Jernih)',
      en: 'Kristin — US English (Female · Clear)',
    },
    character: {
      id: 'Suara wanita aksen Amerika yang jernih dan modern, cocok untuk explainer & presentasi.',
      en: 'Clear, modern US English female voice well-suited for explainers and product demos.',
    },
    verifiedGender: 'female',
    approxSizeMb: 63,
    sampleRate: 22050,
    license: 'Public Domain',
    modelPath: 'en/en_US/kristin/medium/en_US-kristin-medium.onnx',
  },
  {
    id: 'en_US-joe-medium',
    language: 'en',
    locale: 'en-US',
    displayName: {
      id: 'Joe — US English (Pria · Tenang)',
      en: 'Joe — US English (Male · Calm)',
    },
    character: {
      id: 'Suara pria aksen Amerika yang tenang dan berwibawa untuk narasi bisnis atau dokumenter.',
      en: 'Calm, grounded US English male voice for narration, tutorials, and business decks.',
    },
    verifiedGender: 'male',
    approxSizeMb: 63,
    sampleRate: 22050,
    license: 'CC0 (Public Domain)',
    modelPath: 'en/en_US/joe/medium/en_US-joe-medium.onnx',
  },
  {
    id: 'en_US-ljspeech-medium',
    language: 'en',
    locale: 'en-US',
    displayName: {
      id: 'LJ Speech — US English (Wanita · Narator)',
      en: 'LJ Speech — US English (Female · Narrator)',
    },
    character: {
      id: 'Suara narator wanita klasik dengan artikulasi rapi untuk bacaan panjang & materi edukasi.',
      en: 'Classic articulate US English female narrator voice ideal for audiobooks and lessons.',
    },
    verifiedGender: 'female',
    approxSizeMb: 63,
    sampleRate: 22050,
    license: 'Public Domain',
    modelPath: 'en/en_US/ljspeech/medium/en_US-ljspeech-medium.onnx',
  },
  {
    id: 'en_GB-alba-medium',
    language: 'en',
    locale: 'en-GB',
    displayName: {
      id: 'Alba — British English (Wanita · Hangat)',
      en: 'Alba — British English (Female · Warm)',
    },
    character: {
      id: 'Suara wanita aksen Inggris (UK) yang hangat dan alami untuk storytelling.',
      en: 'Warm, natural British English female voice great for storytelling and brand voiceovers.',
    },
    verifiedGender: 'female',
    approxSizeMb: 63,
    sampleRate: 22050,
    license: 'CC BY 4.0',
    modelPath: 'en/en_GB/alba/medium/en_GB-alba-medium.onnx',
  },
];

export function getVoicesByLanguage(
  language: StudioTextLanguage
): StudioVoiceMetadata[] {
  return TTS_STUDIO_VOICES.filter((v) => v.language === language);
}

export function getVoiceMetadata(
  voiceId: string
): StudioVoiceMetadata | undefined {
  return TTS_STUDIO_VOICES.find((v) => v.id === voiceId);
}

interface PiperModelConfig {
  audio: { sample_rate: number };
  espeak: { voice: string };
  inference?: {
    noise_scale?: number;
    length_scale?: number;
    noise_w?: number;
  };
  phoneme_id_map?: Record<string, number[]>;
  speaker_id_map?: Record<string, number>;
}

interface PiperPhonemizeInstance {
  callMain: (args: string[]) => void;
}

type CreatePiperPhonemizeFn = (moduleArg: {
  print?: (data: string) => void;
  printErr?: (message: string) => void;
  locateFile?: (url: string) => string;
}) => Promise<PiperPhonemizeInstance>;

export interface StudioProgressEvent {
  stage: 'downloading' | 'initializing' | 'synthesizing';
  percent: number;
  loadedBytes?: number;
  totalBytes?: number;
  chunkIndex?: number;
  totalChunks?: number;
}

export interface StudioSynthesisResult {
  pcm: Float32Array;
  sampleRate: number;
  durationSeconds: number;
  voiceId: string;
}

// Runtime singletons (kept strictly inside lazy chunk)
let phonemizerScriptPromise: Promise<CreatePiperPhonemizeFn> | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ortNamespace: any = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const loadedSessions = new Map<
  string,
  { session: any; config: PiperModelConfig }
>();

function getModelUrls(voice: StudioVoiceMetadata) {
  return {
    onnxUrl: `${RHASSPY_HF_BASE}/${voice.modelPath}`,
    configUrl: `${RHASSPY_HF_BASE}/${voice.modelPath}.json`,
    onnxFilename: `${voice.id}.onnx`,
    configFilename: `${voice.id}.onnx.json`,
  };
}

// ---------- Local Model Cache (OPFS with Cache API fallback) ----------

async function readCachedBlob(
  url: string,
  filename: string
): Promise<Blob | null> {
  // Try OPFS first
  try {
    if (navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      const dir = await root.getDirectoryHandle(OPFS_DIR, { create: true });
      const handle = await dir.getFileHandle(filename);
      const file = await handle.getFile();
      if (file.size > 0) return file;
    }
  } catch {
    // Miss or OPFS unavailable
  }

  // Fallback to Cache API
  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(CACHE_NAME);
      const match = await cache.match(url);
      if (match) {
        const blob = await match.blob();
        if (blob.size > 0) return blob;
      }
    }
  } catch {
    // Cache API unavailable
  }

  return null;
}

async function writeCachedBlob(
  url: string,
  filename: string,
  blob: Blob
): Promise<void> {
  let saved = false;
  try {
    if (navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      const dir = await root.getDirectoryHandle(OPFS_DIR, { create: true });
      const handle = await dir.getFileHandle(filename, { create: true });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      saved = true;
    }
  } catch {
    saved = false;
  }

  if (!saved) {
    try {
      if (typeof caches !== 'undefined') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(
          url,
          new Response(blob, {
            headers: { 'Content-Type': blob.type || 'application/octet-stream' },
          })
        );
      }
    } catch {
      // Ignore quota errors gracefully; synthesis still succeeds from memory
    }
  }
}

export async function getCachedVoiceIds(): Promise<string[]> {
  const cached = new Set<string>();

  try {
    if (navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      const dir = await root.getDirectoryHandle(OPFS_DIR, { create: true });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for await (const name of (dir as any).keys()) {
        if (typeof name === 'string' && name.endsWith('.onnx')) {
          const voiceId = name.replace(/\.onnx$/, '');
          if (TTS_STUDIO_VOICES.some((v) => v.id === voiceId)) {
            cached.add(voiceId);
          }
        }
      }
    }
  } catch {
    // Ignore OPFS errors
  }

  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(CACHE_NAME);
      for (const v of TTS_STUDIO_VOICES) {
        const { onnxUrl } = getModelUrls(v);
        const match = await cache.match(onnxUrl);
        if (match) cached.add(v.id);
      }
    }
  } catch {
    // Ignore Cache API errors
  }

  return Array.from(cached);
}

export async function releasePiperSessions(): Promise<void> {
  // Dispose active ONNX sessions to release WASM heap memory
  for (const [, entry] of loadedSessions) {
    try {
      await entry.session?.release?.();
    } catch {
      // Ignore release errors
    }
  }
  loadedSessions.clear();
}

export async function clearStudioModelCache(): Promise<void> {
  await releasePiperSessions();

  try {
    if (navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      await root.removeEntry(OPFS_DIR, { recursive: true });
    }
  } catch {
    // Directory may not exist
  }

  try {
    if (typeof caches !== 'undefined') {
      await caches.delete(CACHE_NAME);
    }
  } catch {
    // Ignore Cache API errors
  }
}

// ---------- Streaming Fetch with Progress & Abort ----------

async function fetchBlobWithProgress(
  url: string,
  signal?: AbortSignal,
  onProgress?: (loaded: number, total: number) => void
): Promise<Blob> {
  const response = await fetch(url, { signal, mode: 'cors' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while downloading ${url}`);
  }

  const contentLength = Number(response.headers.get('Content-Length') ?? 0);
  const reader = response.body?.getReader();
  if (!reader) {
    const blob = await response.blob();
    onProgress?.(blob.size, blob.size);
    return blob;
  }

  const chunks: Uint8Array[] = [];
  let loaded = 0;

  while (true) {
    if (signal?.aborted) {
      await reader.cancel();
      throw new DOMException('Aborted', 'AbortError');
    }
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loaded += value.byteLength;
      onProgress?.(loaded, contentLength);
    }
  }

  return new Blob(chunks as BlobPart[], {
    type: response.headers.get('Content-Type') ?? 'application/octet-stream',
  });
}

// ---------- Lazy Script & ONNX Runtime Initialization ----------

function loadPiperPhonemizer(): Promise<CreatePiperPhonemizeFn> {
  if (phonemizerScriptPromise) return phonemizerScriptPromise;

  phonemizerScriptPromise = new Promise<CreatePiperPhonemizeFn>(
    (resolve, reject) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const existing = (window as any).createPiperPhonemize as
        | CreatePiperPhonemizeFn
        | undefined;
      if (typeof existing === 'function') {
        resolve(existing);
        return;
      }

      const script = document.createElement('script');
      script.src = `${PIPER_WASM_BASE}.js`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const fn = (window as any).createPiperPhonemize as
          | CreatePiperPhonemizeFn
          | undefined;
        if (typeof fn === 'function') {
          resolve(fn);
        } else {
          phonemizerScriptPromise = null;
          reject(
            new Error('Piper phonemizer script loaded without global factory.')
          );
        }
      };
      script.onerror = () => {
        phonemizerScriptPromise = null;
        reject(
          new Error(
            'Failed to load Piper phonemizer runtime from jsDelivr CDN.'
          )
        );
      };
      document.head.appendChild(script);
    }
  );

  return phonemizerScriptPromise;
}

async function getOrtRuntime() {
  if (ortNamespace) return ortNamespace;
  const mod = await import('onnxruntime-web/wasm');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ort = (mod as any).default ?? mod;
  if (ort.env?.wasm) {
    // Use single-threaded WASM unless Cross-Origin Isolated (SharedArrayBuffer available)
    ort.env.wasm.numThreads =
      typeof globalThis !== 'undefined' && globalThis.crossOriginIsolated
        ? Math.min(4, navigator.hardwareConcurrency || 2)
        : 1;
    ort.env.wasm.wasmPaths = ONNX_WASM_CDN;
  }
  ortNamespace = ort;
  return ort;
}

async function ensureVoiceSession(
  voice: StudioVoiceMetadata,
  signal?: AbortSignal,
  onProgress?: (event: StudioProgressEvent) => void
) {
  const existing = loadedSessions.get(voice.id);
  if (existing) {
    onProgress?.({ stage: 'initializing', percent: 100 });
    return existing;
  }

  // Keep memory footprint modest by retaining only the active voice session in RAM
  for (const [oldId, oldEntry] of loadedSessions) {
    if (oldId !== voice.id) {
      try {
        await oldEntry.session?.release?.();
      } catch {
        // Ignore
      }
      loadedSessions.delete(oldId);
    }
  }

  const { onnxUrl, configUrl, onnxFilename, configFilename } =
    getModelUrls(voice);

  let configBlob = await readCachedBlob(configUrl, configFilename);
  if (!configBlob) {
    configBlob = await fetchBlobWithProgress(configUrl, signal);
    await writeCachedBlob(configUrl, configFilename, configBlob);
  }
  const config = JSON.parse(await configBlob.text()) as PiperModelConfig;

  let modelBlob = await readCachedBlob(onnxUrl, onnxFilename);
  if (!modelBlob) {
    onProgress?.({ stage: 'downloading', percent: 1 });
    modelBlob = await fetchBlobWithProgress(
      onnxUrl,
      signal,
      (loaded, total) => {
        const expectedTotal = total > 0 ? total : voice.approxSizeMb * 1024 * 1024;
        const pct = Math.max(
          1,
          Math.min(99, Math.round((loaded / expectedTotal) * 100))
        );
        onProgress?.({
          stage: 'downloading',
          percent: pct,
          loadedBytes: loaded,
          totalBytes: expectedTotal,
        });
      }
    );
    await writeCachedBlob(onnxUrl, onnxFilename, modelBlob);
  }

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  onProgress?.({ stage: 'initializing', percent: 95 });
  const ort = await getOrtRuntime();
  const modelBytes = new Uint8Array(await modelBlob.arrayBuffer());
  const session = await ort.InferenceSession.create(modelBytes, {
    executionProviders: ['wasm'],
  });

  const entry = { session, config };
  loadedSessions.set(voice.id, entry);
  return entry;
}

/**
 * Splits long text cleanly along sentence boundaries to keep WASM synthesis responsive.
 */
export function splitStudioTextChunks(text: string, maxLen = 320): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.match(/[^.!?…]+[.!?…]*\s*/g) ?? [cleaned];
  const chunks: string[] = [];
  let current = '';

  const flush = () => {
    const trimmed = current.trim();
    if (trimmed) chunks.push(trimmed);
    current = '';
  };

  for (const sentence of sentences) {
    if ((current + sentence).length > maxLen) {
      flush();
    }
    if (sentence.length > maxLen) {
      let piece = '';
      for (const word of sentence.split(/\s+/)) {
        if ((piece + ' ' + word).trim().length > maxLen) {
          if (piece.trim()) chunks.push(piece.trim());
          piece = word;
        } else {
          piece = piece ? `${piece} ${word}` : word;
        }
      }
      current = piece;
    } else {
      current += sentence;
    }
  }
  flush();
  return chunks;
}

async function phonemizeChunk(
  text: string,
  config: PiperModelConfig
): Promise<number[]> {
  const createPiperPhonemize = await loadPiperPhonemizer();
  const input = JSON.stringify([{ text: text.trim() }]);

  const phonemeIds = await new Promise<number[]>((resolve, reject) => {
    let settled = false;
    createPiperPhonemize({
      print: (data: string) => {
        if (settled) return;
        try {
          const parsed = JSON.parse(data) as {
            phoneme_ids?: number[];
            phonemes?: string[];
          };
          // Prefer mapping explicit IPA phonemes through model's phoneme_id_map when available
          if (
            Array.isArray(parsed.phonemes) &&
            parsed.phonemes.length > 0 &&
            config.phoneme_id_map
          ) {
            const map = config.phoneme_id_map;
            const pad = map['_'] ?? [0];
            const bos = map['^'] ?? [1];
            const eos = map['$'] ?? [2];
            const ids: number[] = [...bos, ...pad];
            for (const ph of parsed.phonemes) {
              const mapped = map[ph];
              if (mapped && mapped.length > 0) {
                ids.push(...mapped, ...pad);
              }
            }
            ids.push(...eos);
            settled = true;
            resolve(ids);
            return;
          }
          if (Array.isArray(parsed.phoneme_ids) && parsed.phoneme_ids.length > 0) {
            settled = true;
            resolve(parsed.phoneme_ids);
            return;
          }
          settled = true;
          reject(new Error('Phonemizer returned no phoneme IDs.'));
        } catch (err) {
          settled = true;
          reject(err);
        }
      },
      printErr: (message: string) => {
        // espeak-ng may emit non-fatal warnings; ignore unless fatal
        if (message && /error|fatal/i.test(message) && !settled) {
          settled = true;
          reject(new Error(message));
        }
      },
      locateFile: (url: string) => {
        if (url.endsWith('.wasm')) return `${PIPER_WASM_BASE}.wasm`;
        if (url.endsWith('.data')) return `${PIPER_WASM_BASE}.data`;
        return url;
      },
    })
      .then((module) => {
        module.callMain([
          '-l',
          config.espeak.voice,
          '--input',
          input,
          '--espeak_data',
          '/espeak-ng-data',
        ]);
      })
      .catch((err) => {
        if (!settled) {
          settled = true;
          reject(err);
        }
      });
  });

  return phonemeIds;
}

/**
 * Runs genuine local browser neural TTS synthesis using Piper VITS on ONNX Runtime Web WASM.
 * Returns raw Float32 PCM samples + exact model sample rate.
 */
export async function synthesizeStudioSpeech(params: {
  text: string;
  voiceId: string;
  speed?: number;
  signal?: AbortSignal;
  onProgress?: (event: StudioProgressEvent) => void;
}): Promise<StudioSynthesisResult> {
  const voice = getVoiceMetadata(params.voiceId);
  if (!voice) {
    throw new Error(`Unknown TTS Studio voice: ${params.voiceId}`);
  }

  const trimmed = params.text.trim();
  if (!trimmed) {
    throw new Error('Text input is empty.');
  }

  const speed = Math.max(0.65, Math.min(1.5, params.speed ?? 1.0));
  const { session, config } = await ensureVoiceSession(
    voice,
    params.signal,
    params.onProgress
  );

  const chunks = splitStudioTextChunks(trimmed);
  const ort = await getOrtRuntime();
  const sampleRate = config.audio?.sample_rate ?? voice.sampleRate;
  const noiseScale = config.inference?.noise_scale ?? 0.667;
  const baseLengthScale = config.inference?.length_scale ?? 1.0;
  const lengthScale = baseLengthScale / speed;
  const noiseW = config.inference?.noise_w ?? 0.8;
  const hasSpeakers =
    config.speaker_id_map && Object.keys(config.speaker_id_map).length > 1;

  const pcmParts: Float32Array[] = [];
  // Short 180ms natural pause between chunks
  const pauseSamples = Math.round(sampleRate * 0.18);

  for (let i = 0; i < chunks.length; i++) {
    if (params.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    params.onProgress?.({
      stage: 'synthesizing',
      percent: Math.round(((i + 0.25) / chunks.length) * 100),
      chunkIndex: i + 1,
      totalChunks: chunks.length,
    });

    const phonemeIds = await phonemizeChunk(chunks[i], config);
    const inputTensor = new ort.Tensor(
      'int64',
      BigInt64Array.from(phonemeIds.map((id) => BigInt(id))),
      [1, phonemeIds.length]
    );
    const lengthsTensor = new ort.Tensor(
      'int64',
      BigInt64Array.from([BigInt(phonemeIds.length)]),
      [1]
    );
    const scalesTensor = new ort.Tensor(
      'float32',
      new Float32Array([noiseScale, lengthScale, noiseW]),
      [3]
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const feeds: Record<string, any> = {
      input: inputTensor,
      input_lengths: lengthsTensor,
      scales: scalesTensor,
    };
    if (hasSpeakers) {
      feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
    }

    const outputs = await session.run(feeds);
    const rawPcm = outputs.output?.data as Float32Array | undefined;
    if (!rawPcm || rawPcm.length === 0) {
      throw new Error('Neural TTS model produced empty audio output.');
    }

    pcmParts.push(new Float32Array(rawPcm));
    if (i < chunks.length - 1) {
      pcmParts.push(new Float32Array(pauseSamples));
    }

    params.onProgress?.({
      stage: 'synthesizing',
      percent: Math.round(((i + 1) / chunks.length) * 100),
      chunkIndex: i + 1,
      totalChunks: chunks.length,
    });
  }

  const totalSamples = pcmParts.reduce((sum, part) => sum + part.length, 0);
  const merged = new Float32Array(totalSamples);
  let offset = 0;
  for (const part of pcmParts) {
    merged.set(part, offset);
    offset += part.length;
  }

  return {
    pcm: merged,
    sampleRate,
    durationSeconds: merged.length / sampleRate,
    voiceId: voice.id,
  };
}
