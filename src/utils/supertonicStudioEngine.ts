import {
  SUPERTONIC_SAMPLE_RATE,
  SUPERTONIC_VOICES,
  getSupertonicVoiceMetadata,
  preprocessSupertonicText,
  type SupertonicVoiceId,
} from './supertonicCatalog';
import {
  buildSpokenScriptPreview,
  concatenatePcmWithPauses,
  getNarrationStylePreset,
  type NarrationStyleId,
  type PcmChunkSegment,
} from './indonesianTtsProsody';
import type { StudioProgressEvent, StudioTextLanguage } from './ttsStudioEngine';

/**
 * Strictly lazy-loaded local browser neural TTS engine powered by
 * Official `Supertone/supertonic-3` ONNX models (Open RAIL-M license).
 *
 * CRITICAL CONSTRAINTS:
 * - Dynamically imported ONLY when the user opts into Supertonic 3 inside TTS Studio.
 * - Never imported statically by main entry bundles or non-TTS routes.
 * - Uses official HuggingFace `Supertone/supertonic-3` files (verified HTTP 200 + CORS).
 * - Tries WebGPU first when a real adapter is available; falls back cleanly to WASM.
 * - Caches downloaded ONNX models + voice style JSONs locally via OPFS (Cache API fallback).
 * - Zero paid APIs, zero server calls, zero subscription/keys.
 */

const HF_BASE = 'https://huggingface.co/Supertone/supertonic-3/resolve/main';
const ONNX_WASM_CDN =
  'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const OPFS_DIR = 'polaai-supertonic3-models';
const CACHE_NAME = 'polaai-supertonic3-models-v1';

const BASE_ASSETS = [
  { key: 'tts.json', path: 'onnx/tts.json', approxBytes: 10_000 },
  {
    key: 'unicode_indexer.json',
    path: 'onnx/unicode_indexer.json',
    approxBytes: 270_000,
  },
  {
    key: 'duration_predictor.onnx',
    path: 'onnx/duration_predictor.onnx',
    approxBytes: 3_700_000,
  },
  {
    key: 'text_encoder.onnx',
    path: 'onnx/text_encoder.onnx',
    approxBytes: 36_420_000,
  },
  {
    key: 'vector_estimator.onnx',
    path: 'onnx/vector_estimator.onnx',
    approxBytes: 256_540_000,
  },
  {
    key: 'vocoder.onnx',
    path: 'onnx/vocoder.onnx',
    approxBytes: 101_430_000,
  },
] as const;

type BaseAssetKey = (typeof BASE_ASSETS)[number]['key'];

interface SupertonicTtsConfig {
  ae: {
    sample_rate: number;
    base_chunk_size: number;
  };
  ttl: {
    chunk_compress_factor: number;
    latent_dim: number;
  };
}

interface VoiceStyleJson {
  style_ttl: {
    dims: number[];
    data: unknown;
  };
  style_dp: {
    dims: number[];
    data: unknown;
  };
}

export type SupertonicBackend = 'webgpu' | 'wasm';

export interface SupertonicSynthesisResult {
  pcm: Float32Array;
  sampleRate: number;
  durationSeconds: number;
  voiceId: SupertonicVoiceId;
  backend: SupertonicBackend;
}

interface LoadedSupertonicRuntime {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ort: any;
  backend: SupertonicBackend;
  cfgs: SupertonicTtsConfig;
  unicodeIndexer: number[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dpSession: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  textEncSession: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  vectorEstSession: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  vocoderSession: any;
}

let activeRuntime: LoadedSupertonicRuntime | null = null;
const loadedStyleCache = new Map<
  SupertonicVoiceId,
  { ttlData: Float32Array; ttlDims: number[]; dpData: Float32Array; dpDims: number[] }
>();

// ---------- Local Cache (OPFS with Cache API fallback) ----------

async function readCachedBlob(url: string, filename: string): Promise<Blob | null> {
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

async function getCachedFilenames(): Promise<Set<string>> {
  const names = new Set<string>();

  try {
    if (navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      const dir = await root.getDirectoryHandle(OPFS_DIR, { create: true });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for await (const name of (dir as any).keys()) {
        if (typeof name === 'string') names.add(name);
      }
    }
  } catch {
    // Ignore OPFS errors
  }

  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(CACHE_NAME);
      for (const asset of BASE_ASSETS) {
        const match = await cache.match(`${HF_BASE}/${asset.path}`);
        if (match) names.add(asset.key);
      }
      for (const voice of SUPERTONIC_VOICES) {
        const url = `${HF_BASE}/voice_styles/${voice.id}.json`;
        const match = await cache.match(url);
        if (match) names.add(`style_${voice.id}.json`);
      }
    }
  } catch {
    // Ignore Cache API errors
  }

  return names;
}

export async function isSupertonicBaseCached(): Promise<boolean> {
  const names = await getCachedFilenames();
  return BASE_ASSETS.every((asset) => names.has(asset.key));
}

export async function getCachedSupertonicVoiceIds(): Promise<SupertonicVoiceId[]> {
  const names = await getCachedFilenames();
  if (!BASE_ASSETS.every((asset) => names.has(asset.key))) {
    return [];
  }
  return SUPERTONIC_VOICES.filter((v) =>
    names.has(`style_${v.id}.json`)
  ).map((v) => v.id);
}

export async function releaseSupertonicSessions(): Promise<void> {
  if (!activeRuntime) return;
  const rt = activeRuntime;
  activeRuntime = null;
  const sessions = [
    rt.dpSession,
    rt.textEncSession,
    rt.vectorEstSession,
    rt.vocoderSession,
  ];
  for (const sess of sessions) {
    try {
      await sess?.release?.();
    } catch {
      // Ignore release errors
    }
  }
}

export async function clearSupertonicModelCache(): Promise<void> {
  await releaseSupertonicSessions();
  loadedStyleCache.clear();

  try {
    if (navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      await root.removeEntry(OPFS_DIR, { recursive: true });
    }
  } catch {
    // Ignore if directory does not exist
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

// ---------- ONNX Runtime Web (WebGPU-first with clean WASM fallback) ----------

async function detectWebGpuSupport(): Promise<boolean> {
  try {
    if (typeof navigator === 'undefined') return false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const gpu = (navigator as any).gpu;
    if (!gpu || typeof gpu.requestAdapter !== 'function') return false;
    const adapter = await gpu.requestAdapter();
    return Boolean(adapter);
  } catch {
    return false;
  }
}

async function createOrtSessions(
  blobs: Record<BaseAssetKey, Blob>,
  signal?: AbortSignal
): Promise<{
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ort: any;
  backend: SupertonicBackend;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dpSession: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  textEncSession: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  vectorEstSession: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  vocoderSession: any;
}> {
  const [dpBytes, teBytes, veBytes, vocBytes] = await Promise.all([
    blobs['duration_predictor.onnx'].arrayBuffer().then((b) => new Uint8Array(b)),
    blobs['text_encoder.onnx'].arrayBuffer().then((b) => new Uint8Array(b)),
    blobs['vector_estimator.onnx'].arrayBuffer().then((b) => new Uint8Array(b)),
    blobs['vocoder.onnx'].arrayBuffer().then((b) => new Uint8Array(b)),
  ]);

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  const hasWebGpu = await detectWebGpuSupport();
  if (hasWebGpu) {
    try {
      const mod = await import('onnxruntime-web/webgpu');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ort = (mod as any).default ?? mod;
      if (ort.env?.wasm) {
        ort.env.wasm.wasmPaths = ONNX_WASM_CDN;
        ort.env.wasm.numThreads =
          typeof globalThis !== 'undefined' && globalThis.crossOriginIsolated
            ? Math.min(4, navigator.hardwareConcurrency || 2)
            : 1;
      }
      const opts = { executionProviders: ['webgpu'] };
      const dpSession = await ort.InferenceSession.create(dpBytes, opts);
      const textEncSession = await ort.InferenceSession.create(teBytes, opts);
      const vectorEstSession = await ort.InferenceSession.create(veBytes, opts);
      const vocoderSession = await ort.InferenceSession.create(vocBytes, opts);
      return {
        ort,
        backend: 'webgpu',
        dpSession,
        textEncSession,
        vectorEstSession,
        vocoderSession,
      };
    } catch {
      // Gracefully fall back to WASM if WebGPU shader compilation or adapter fails
    }
  }

  const mod = await import('onnxruntime-web/wasm');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ort = (mod as any).default ?? mod;
  if (ort.env?.wasm) {
    ort.env.wasm.wasmPaths = ONNX_WASM_CDN;
    ort.env.wasm.numThreads =
      typeof globalThis !== 'undefined' && globalThis.crossOriginIsolated
        ? Math.min(4, navigator.hardwareConcurrency || 2)
        : 1;
  }

  const wasmOpts = { executionProviders: ['wasm'] };
  const dpSession = await ort.InferenceSession.create(dpBytes, wasmOpts);
  const textEncSession = await ort.InferenceSession.create(teBytes, wasmOpts);
  const vectorEstSession = await ort.InferenceSession.create(veBytes, wasmOpts);
  const vocoderSession = await ort.InferenceSession.create(vocBytes, wasmOpts);

  return {
    ort,
    backend: 'wasm',
    dpSession,
    textEncSession,
    vectorEstSession,
    vocoderSession,
  };
}

async function ensureSupertonicRuntime(
  signal?: AbortSignal,
  onProgress?: (event: StudioProgressEvent) => void
): Promise<LoadedSupertonicRuntime> {
  if (activeRuntime) {
    onProgress?.({ stage: 'initializing', percent: 100 });
    return activeRuntime;
  }

  const blobs = {} as Record<BaseAssetKey, Blob>;
  const missingAssets: (typeof BASE_ASSETS)[number][] = [];

  for (const asset of BASE_ASSETS) {
    const url = `${HF_BASE}/${asset.path}`;
    const cached = await readCachedBlob(url, asset.key);
    if (cached) {
      blobs[asset.key] = cached;
    } else {
      missingAssets.push(asset);
    }
  }

  if (missingAssets.length > 0) {
    const expectedTotalBytes = missingAssets.reduce(
      (sum, item) => sum + item.approxBytes,
      0
    );
    let completedBytes = 0;

    onProgress?.({
      stage: 'downloading',
      percent: 1,
      loadedBytes: 0,
      totalBytes: expectedTotalBytes,
    });

    for (const asset of missingAssets) {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      const url = `${HF_BASE}/${asset.path}`;
      const blob = await fetchBlobWithProgress(url, signal, (loaded, total) => {
        const assetTotal = total > 0 ? total : asset.approxBytes;
        const aggregateLoaded = completedBytes + Math.min(loaded, assetTotal);
        const pct = Math.max(
          1,
          Math.min(99, Math.round((aggregateLoaded / expectedTotalBytes) * 100))
        );
        onProgress?.({
          stage: 'downloading',
          percent: pct,
          loadedBytes: aggregateLoaded,
          totalBytes: expectedTotalBytes,
        });
      });

      await writeCachedBlob(url, asset.key, blob);
      blobs[asset.key] = blob;
      completedBytes += blob.size || asset.approxBytes;
    }
  }

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  onProgress?.({ stage: 'initializing', percent: 94 });
  const cfgs = JSON.parse(await blobs['tts.json'].text()) as SupertonicTtsConfig;
  const unicodeIndexer = JSON.parse(
    await blobs['unicode_indexer.json'].text()
  ) as number[];

  const sessions = await createOrtSessions(blobs, signal);

  activeRuntime = {
    ort: sessions.ort,
    backend: sessions.backend,
    cfgs,
    unicodeIndexer,
    dpSession: sessions.dpSession,
    textEncSession: sessions.textEncSession,
    vectorEstSession: sessions.vectorEstSession,
    vocoderSession: sessions.vocoderSession,
  };

  return activeRuntime;
}

function flattenNestedNumbers(input: unknown, out: number[]): void {
  if (typeof input === 'number') {
    out.push(input);
    return;
  }
  if (Array.isArray(input)) {
    for (let i = 0; i < input.length; i++) {
      flattenNestedNumbers(input[i], out);
    }
  }
}

async function ensureVoiceStyle(
  voiceId: SupertonicVoiceId,
  signal?: AbortSignal
) {
  const existing = loadedStyleCache.get(voiceId);
  if (existing) return existing;

  const url = `${HF_BASE}/voice_styles/${voiceId}.json`;
  const filename = `style_${voiceId}.json`;

  let blob = await readCachedBlob(url, filename);
  if (!blob) {
    blob = await fetchBlobWithProgress(url, signal);
    await writeCachedBlob(url, filename, blob);
  }

  const parsed = JSON.parse(await blob.text()) as VoiceStyleJson;
  const ttlFlat: number[] = [];
  const dpFlat: number[] = [];
  flattenNestedNumbers(parsed.style_ttl.data, ttlFlat);
  flattenNestedNumbers(parsed.style_dp.data, dpFlat);

  const entry = {
    ttlData: Float32Array.from(ttlFlat),
    ttlDims: parsed.style_ttl.dims,
    dpData: Float32Array.from(dpFlat),
    dpDims: parsed.style_dp.dims,
  };
  loadedStyleCache.set(voiceId, entry);
  return entry;
}

function encodeUnicodeIds(
  taggedText: string,
  unicodeIndexer: number[]
): { ids: BigInt64Array; mask: Float32Array; length: number } {
  const codes: number[] = [];
  for (let i = 0; i < taggedText.length; i++) {
    codes.push(taggedText.charCodeAt(i));
  }
  const length = codes.length;
  const ids = new BigInt64Array(length);
  const mask = new Float32Array(length);

  for (let i = 0; i < length; i++) {
    const code = codes[i];
    const mapped =
      code < unicodeIndexer.length && unicodeIndexer[code] !== undefined
        ? unicodeIndexer[code]
        : -1;
    ids[i] = BigInt(mapped);
    mask[i] = 1.0;
  }

  return { ids, mask, length };
}

function sampleNoisyLatent(
  durationSec: number,
  sampleRate: number,
  baseChunkSize: number,
  chunkCompress: number,
  latentDim: number
): { latent: Float32Array; latentMask: Float32Array; latentDimVal: number; latentLen: number; wavLen: number } {
  const wavLen = Math.max(1, Math.floor(durationSec * sampleRate));
  const chunkSize = baseChunkSize * chunkCompress;
  const latentLen = Math.max(1, Math.floor((wavLen + chunkSize - 1) / chunkSize));
  const latentDimVal = latentDim * chunkCompress;

  const latent = new Float32Array(latentDimVal * latentLen);
  for (let i = 0; i < latent.length; i++) {
    const u1 = Math.max(1e-4, Math.random());
    const u2 = Math.random();
    latent[i] = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  }

  const latentMask = new Float32Array(latentLen);
  latentMask.fill(1.0);

  return { latent, latentMask, latentDimVal, latentLen, wavLen };
}

/**
 * Runs genuine local browser neural TTS synthesis using official `Supertone/supertonic-3`
 * on ONNX Runtime Web (WebGPU-first, WASM fallback).
 */
export async function synthesizeSupertonicSpeech(params: {
  text: string;
  language: StudioTextLanguage;
  voiceId: SupertonicVoiceId;
  speed?: number;
  steps?: number;
  narrationStyle?: NarrationStyleId;
  preNormalizedText?: string;
  signal?: AbortSignal;
  onProgress?: (event: StudioProgressEvent) => void;
}): Promise<SupertonicSynthesisResult> {
  const voice = getSupertonicVoiceMetadata(params.voiceId);
  if (!voice) {
    throw new Error(`Unknown Supertonic 3 voice: ${params.voiceId}`);
  }

  const trimmed = params.text.trim();
  if (!trimmed) {
    throw new Error('Text input is empty.');
  }

  const styleId: NarrationStyleId = params.narrationStyle ?? 'normal';
  const preset = getNarrationStylePreset(styleId);
  const speed = Math.max(0.75, Math.min(1.4, params.speed ?? preset.defaultSpeed));
  const totalSteps = Math.max(4, Math.min(12, Math.round(params.steps ?? 6)));

  const runtime = await ensureSupertonicRuntime(params.signal, params.onProgress);
  const style = await ensureVoiceStyle(params.voiceId, params.signal);

  const preview = buildSpokenScriptPreview({
    originalText: trimmed,
    language: params.language,
    styleId,
    manualOverride: params.preNormalizedText,
  });
  const chunks = preview.chunks;
  if (chunks.length === 0) {
    throw new Error('Text input produced no synthesizable chunks.');
  }

  const { ort, cfgs } = runtime;
  const sampleRate = cfgs.ae?.sample_rate ?? SUPERTONIC_SAMPLE_RATE;
  const pcmSegments: PcmChunkSegment[] = [];

  const styleTtlTensor = new ort.Tensor('float32', style.ttlData, style.ttlDims);
  const styleDpTensor = new ort.Tensor('float32', style.dpData, style.dpDims);

  try {
    for (let c = 0; c < chunks.length; c++) {
      if (params.signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      const chunk = chunks[c];
      const tagged = preprocessSupertonicText(chunk.text, params.language);
      if (!tagged) continue;

      const { ids, mask, length } = encodeUnicodeIds(
        tagged,
        runtime.unicodeIndexer
      );

      const textIdsTensor = new ort.Tensor('int64', ids, [1, length]);
      const textMaskTensor = new ort.Tensor('float32', mask, [1, 1, length]);

      params.onProgress?.({
        stage: 'synthesizing',
        percent: Math.round(((c + 0.05) / chunks.length) * 100),
        chunkIndex: c + 1,
        totalChunks: chunks.length,
      });

      const dpOut = await runtime.dpSession.run({
        text_ids: textIdsTensor,
        style_dp: styleDpTensor,
        text_mask: textMaskTensor,
      });
      const rawDuration = Number(dpOut.duration?.data?.[0] ?? 1.5);
      const scaledDuration = Math.max(0.25, rawDuration / speed);
      dpOut.duration?.dispose?.();

      const textEncOut = await runtime.textEncSession.run({
        text_ids: textIdsTensor,
        style_ttl: styleTtlTensor,
        text_mask: textMaskTensor,
      });
      const textEmbTensor = textEncOut.text_emb;

      const { latent, latentMask, latentDimVal, latentLen, wavLen } =
        sampleNoisyLatent(
          scaledDuration,
          sampleRate,
          cfgs.ae.base_chunk_size,
          cfgs.ttl.chunk_compress_factor,
          cfgs.ttl.latent_dim
        );

      const latentMaskTensor = new ort.Tensor('float32', latentMask, [
        1,
        1,
        latentLen,
      ]);
      const totalStepTensor = new ort.Tensor(
        'float32',
        new Float32Array([totalSteps]),
        [1]
      );

      let currentLatent = latent;

      for (let step = 0; step < totalSteps; step++) {
        if (params.signal?.aborted) {
          textIdsTensor.dispose?.();
          textMaskTensor.dispose?.();
          textEmbTensor?.dispose?.();
          latentMaskTensor.dispose?.();
          totalStepTensor.dispose?.();
          throw new DOMException('Aborted', 'AbortError');
        }

        const noisyTensor = new ort.Tensor('float32', currentLatent, [
          1,
          latentDimVal,
          latentLen,
        ]);
        const currentStepTensor = new ort.Tensor(
          'float32',
          new Float32Array([step]),
          [1]
        );

        const veOut = await runtime.vectorEstSession.run({
          noisy_latent: noisyTensor,
          text_emb: textEmbTensor,
          style_ttl: styleTtlTensor,
          latent_mask: latentMaskTensor,
          text_mask: textMaskTensor,
          current_step: currentStepTensor,
          total_step: totalStepTensor,
        });

        currentLatent = new Float32Array(
          veOut.denoised_latent.data as Float32Array
        );
        noisyTensor.dispose?.();
        currentStepTensor.dispose?.();
        veOut.denoised_latent?.dispose?.();

        const chunkFraction = (step + 1) / (totalSteps + 1);
        params.onProgress?.({
          stage: 'synthesizing',
          percent: Math.min(
            99,
            Math.round(((c + chunkFraction) / chunks.length) * 100)
          ),
          chunkIndex: c + 1,
          totalChunks: chunks.length,
        });
      }

      const finalLatentTensor = new ort.Tensor('float32', currentLatent, [
        1,
        latentDimVal,
        latentLen,
      ]);
      const vocOut = await runtime.vocoderSession.run({
        latent: finalLatentTensor,
      });

      const rawWav = vocOut.wav_tts?.data as Float32Array | undefined;
      if (!rawWav || rawWav.length === 0) {
        throw new Error('Supertonic 3 vocoder produced empty audio output.');
      }

      const trimLen = Math.min(rawWav.length, wavLen);
      pcmSegments.push({
        pcm: new Float32Array(rawWav.subarray(0, trimLen)),
        breakAfter: chunk.breakAfter,
        isDramaticCue: chunk.isDramaticCue,
      });

      finalLatentTensor.dispose?.();
      vocOut.wav_tts?.dispose?.();
      textIdsTensor.dispose?.();
      textMaskTensor.dispose?.();
      textEmbTensor?.dispose?.();
      latentMaskTensor.dispose?.();
      totalStepTensor.dispose?.();

      params.onProgress?.({
        stage: 'synthesizing',
        percent: Math.round(((c + 1) / chunks.length) * 100),
        chunkIndex: c + 1,
        totalChunks: chunks.length,
      });
    }
  } finally {
    styleTtlTensor.dispose?.();
    styleDpTensor.dispose?.();
  }

  const merged = concatenatePcmWithPauses(pcmSegments, sampleRate, styleId);

  return {
    pcm: merged,
    sampleRate,
    durationSeconds: merged.length / sampleRate,
    voiceId: params.voiceId,
    backend: runtime.backend,
  };
}
