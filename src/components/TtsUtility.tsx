import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  Download,
  Eye,
  HardDrive,
  Info,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Sliders,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { computeTextStats } from '../utils/caseConverter';
import {
  NARRATION_STYLE_PRESETS,
  buildSpokenScriptPreview,
  getNarrationStylePreset,
  type NarrationStyleId,
} from '../utils/indonesianTtsProsody';
import {
  STUDIO_TONE_PRESETS,
  applyTonePresetDsp,
  buildTtsExportFilename,
  encodePcmToMp3,
  encodePcmToWav,
  type StudioTonePreset,
} from '../utils/ttsAudioExport';
import {
  SUPERTONIC_BASE_SIZE_MB,
  SUPERTONIC_EXPRESSION_TAGS,
  SUPERTONIC_LICENSE,
  SUPERTONIC_MAX_CHARS,
  SUPERTONIC_STEP_OPTIONS,
  SUPERTONIC_VOICES,
  getSupertonicVoiceMetadata,
  type SupertonicVoiceId,
} from '../utils/supertonicCatalog';
import type {
  StudioProgressEvent,
  StudioTextLanguage,
  StudioVoiceMetadata,
} from '../utils/ttsStudioEngine';
import { CollapsibleRightPanel } from './CollapsibleRightPanel';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

const SAMPLE_TEXT_ID =
  'Selamat datang di PolaAI. Gunakan alat Text-to-Speech ini untuk mendengarkan tempo baca naskah video promosi, narasi presentasi, atau materi ajar secara langsung di browser Anda.';

const SAMPLE_TEXT_EN =
  'Welcome to PolaAI. Use this browser-local Text-to-Speech studio to preview script pacing, voiceover rhythm, and export clean audio files without any external API.';

type TtsMode = 'fast' | 'studio';
type StudioEngineType = 'piper' | 'supertonic3';
type SpeechStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';
type FastLangFilter = 'all' | 'id' | 'en' | 'other';
type StudioStatus = 'idle' | 'loading' | 'ready' | 'error';

const STUDIO_VOICE_CATALOG_PREVIEW: Pick<
  StudioVoiceMetadata,
  | 'id'
  | 'language'
  | 'locale'
  | 'displayName'
  | 'character'
  | 'verifiedGender'
  | 'approxSizeMb'
  | 'license'
>[] = [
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
    license: 'Open-Source (rhasspy/piper-voices)',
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
    license: 'Public Domain',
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
    license: 'CC0 (Public Domain)',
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
    license: 'Public Domain',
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
    license: 'CC BY 4.0',
  },
];

const MAX_STUDIO_CHARS = 1500;

interface GeneratedStudioAudio {
  rawPcm: Float32Array;
  sampleRate: number;
  processedPcm: Float32Array;
  wavBytes: Uint8Array;
  wavUrl: string;
  durationSeconds: number;
  voiceId: string;
  language: StudioTextLanguage;
  tonePreset: StudioTonePreset;
  engine: StudioEngineType;
  backend?: 'webgpu' | 'wasm';
}

interface TtsUtilityProps {
  breadcrumbSegments?: BreadcrumbSegment[];
  onNotify: (message: string) => void;
  rightPanelCollapsed: boolean;
  onToggleRightPanel: () => void;
}

function triggerBlobDownload(bytes: Uint8Array, mime: string, filename: string) {
  const blob = new Blob([bytes as BlobPart], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function TtsUtility({
  breadcrumbSegments,
  onNotify,
  rightPanelCollapsed,
  onToggleRightPanel,
}: TtsUtilityProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const ts = ui.ttsStudio;

  const [mode, setMode] = useState<TtsMode>('fast');
  const [text, setText] = useState(SAMPLE_TEXT_ID);

  // ---------- Mode 1: TTS Cepat (Native Web Speech API) ----------
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [fastLangFilter, setFastLangFilter] = useState<FastLangFilter>('all');
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [rate, setRate] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [status, setStatus] = useState<SpeechStatus>(() =>
    typeof window !== 'undefined' && 'speechSynthesis' in window
      ? 'idle'
      : 'unsupported'
  );

  // ---------- Mode 2: TTS Studio (Default Piper VITS + Opt-In Supertonic 3) ----------
  const [studioEngine, setStudioEngine] = useState<StudioEngineType>('piper');
  const [studioTextLang, setStudioTextLang] = useState<StudioTextLanguage>('id');
  const [studioVoiceId, setStudioVoiceId] = useState<string>(
    'id_ID-news_tts-medium'
  );
  const [supertonicVoiceId, setSupertonicVoiceId] =
    useState<SupertonicVoiceId>('F1');
  const [supertonicSteps, setSupertonicSteps] = useState<number>(6);
  const [narrationStyle, setNarrationStyle] =
    useState<NarrationStyleId>('normal');
  const [studioSpeed, setStudioSpeed] = useState<number>(1.0);
  const [studioTone, setStudioTone] = useState<StudioTonePreset>('netral');
  const [spokenOverride, setSpokenOverride] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [studioStatus, setStudioStatus] = useState<StudioStatus>('idle');
  const [studioProgress, setStudioProgress] =
    useState<StudioProgressEvent | null>(null);
  const [studioError, setStudioError] = useState<string | null>(null);
  const [studioAudio, setStudioAudio] = useState<GeneratedStudioAudio | null>(
    null
  );
  const [isEncodingMp3, setIsEncodingMp3] = useState(false);
  const [cachedVoiceIds, setCachedVoiceIds] = useState<string[]>([]);
  const [supertonicBaseCached, setSupertonicBaseCached] = useState(false);
  const [cachedSupertonicVoiceIds, setCachedSupertonicVoiceIds] = useState<
    SupertonicVoiceId[]
  >([]);
  const [isConstrainedDevice, setIsConstrainedDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const deviceMem = (navigator as any).deviceMemory as number | undefined;
    return (
      window.innerWidth < 768 ||
      (typeof deviceMem === 'number' && deviceMem <= 4)
    );
  });

  const abortRef = useRef<AbortController | null>(null);
  const activeWavUrlRef = useRef<string | null>(null);

  const stats = useMemo(() => computeTextStats(text), [text]);
  const activeMaxStudioChars =
    studioEngine === 'supertonic3' ? SUPERTONIC_MAX_CHARS : MAX_STUDIO_CHARS;
  const activeNarrationPreset = useMemo(
    () => getNarrationStylePreset(narrationStyle),
    [narrationStyle]
  );
  const spokenPreview = useMemo(
    () =>
      buildSpokenScriptPreview({
        originalText: text.slice(0, activeMaxStudioChars),
        language: studioTextLang,
        styleId: narrationStyle,
        manualOverride: spokenOverride,
      }),
    [text, activeMaxStudioChars, studioTextLang, narrationStyle, spokenOverride]
  );

  const filteredFastVoices = useMemo(() => {
    return voices.filter((voice) => {
      const code = voice.lang.toLowerCase();
      if (fastLangFilter === 'id') return code.startsWith('id');
      if (fastLangFilter === 'en') return code.startsWith('en');
      if (fastLangFilter === 'other') {
        return !code.startsWith('id') && !code.startsWith('en');
      }
      return true;
    });
  }, [voices, fastLangFilter]);

  const studioVoicesForLang = useMemo(
    () =>
      STUDIO_VOICE_CATALOG_PREVIEW.filter((v) => v.language === studioTextLang),
    [studioTextLang]
  );

  const selectedStudioVoice = useMemo(
    () =>
      STUDIO_VOICE_CATALOG_PREVIEW.find((v) => v.id === studioVoiceId) ??
      studioVoicesForLang[0],
    [studioVoiceId, studioVoicesForLang]
  );

  const selectedSupertonicVoice = useMemo(
    () => getSupertonicVoiceMetadata(supertonicVoiceId) ?? SUPERTONIC_VOICES[0],
    [supertonicVoiceId]
  );

  const supertonicFemaleVoices = useMemo(
    () => SUPERTONIC_VOICES.filter((v) => v.verifiedGender === 'female'),
    []
  );

  const supertonicMaleVoices = useMemo(
    () => SUPERTONIC_VOICES.filter((v) => v.verifiedGender === 'male'),
    []
  );

  // Track mobile / low-RAM viewport changes for honest Supertonic 3 device advisory
  useEffect(() => {
    const updateDeviceCheck = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const deviceMem = (navigator as any).deviceMemory as number | undefined;
      setIsConstrainedDevice(
        window.innerWidth < 768 ||
          (typeof deviceMem === 'number' && deviceMem <= 4)
      );
    };
    window.addEventListener('resize', updateDeviceCheck);
    return () => window.removeEventListener('resize', updateDeviceCheck);
  }, []);

  // Keep selected voice valid when language filter changes in Mode 1
  useEffect(() => {
    if (filteredFastVoices.length === 0) return;
    if (!filteredFastVoices.some((v) => v.voiceURI === selectedVoiceURI)) {
      setSelectedVoiceURI(filteredFastVoices[0].voiceURI);
    }
  }, [filteredFastVoices, selectedVoiceURI]);

  // Keep selected Studio voice aligned with independent Script Language selector
  useEffect(() => {
    const validForLang = STUDIO_VOICE_CATALOG_PREVIEW.filter(
      (v) => v.language === studioTextLang
    );
    if (!validForLang.some((v) => v.id === studioVoiceId)) {
      setStudioVoiceId(validForLang[0]?.id ?? 'id_ID-news_tts-medium');
    }
  }, [studioTextLang, studioVoiceId]);

  // Load cached voice IDs lazily ONLY when user enters TTS Studio mode (for active engine)
  useEffect(() => {
    if (mode !== 'studio') return;
    let active = true;
    if (studioEngine === 'piper') {
      import('../utils/ttsStudioEngine')
        .then((engine) => engine.getCachedVoiceIds())
        .then((ids) => {
          if (active) setCachedVoiceIds(ids);
        })
        .catch(() => {
          // Ignore cache lookup failures
        });
    } else {
      import('../utils/supertonicStudioEngine')
        .then(async (engine) => {
          const [baseCached, cachedVoices] = await Promise.all([
            engine.isSupertonicBaseCached(),
            engine.getCachedSupertonicVoiceIds(),
          ]);
          if (active) {
            setSupertonicBaseCached(baseCached);
            setCachedSupertonicVoiceIds(cachedVoices);
          }
        })
        .catch(() => {
          // Ignore cache lookup failures
        });
    }
    return () => {
      active = false;
    };
  }, [mode, studioEngine]);

  // Load native browser voices for Mode 1
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatus('unsupported');
      return;
    }

    const synth = window.speechSynthesis;
    let isMounted = true;
    const retryTimers: number[] = [];

    const loadVoices = () => {
      if (!isMounted) return;
      let rawVoices: SpeechSynthesisVoice[] = [];
      try {
        rawVoices = synth.getVoices();
      } catch {
        rawVoices = [];
      }
      if (rawVoices.length === 0) return;

      const sorted = [...rawVoices].sort((a, b) => {
        const rank = (v: SpeechSynthesisVoice) => {
          const vLang = v.lang.toLowerCase();
          if (vLang.startsWith('id')) return 0;
          if (vLang === 'en-us') return 1;
          if (vLang.startsWith('en')) return 2;
          return 3;
        };
        const diff = rank(a) - rank(b);
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      });

      setVoices(sorted);
      setSelectedVoiceURI((current) => {
        if (current && sorted.some((v) => v.voiceURI === current)) {
          return current;
        }
        return sorted[0]?.voiceURI ?? '';
      });
    };

    const handleBeforeUnload = () => {
      try {
        synth.cancel();
      } catch {
        // Ignore
      }
    };

    loadVoices();
    synth.onvoiceschanged = loadVoices;
    synth.addEventListener?.('voiceschanged', loadVoices);
    window.addEventListener('beforeunload', handleBeforeUnload);
    retryTimers.push(window.setTimeout(loadVoices, 250));
    retryTimers.push(window.setTimeout(loadVoices, 900));

    return () => {
      isMounted = false;
      retryTimers.forEach((id) => window.clearTimeout(id));
      if (synth.onvoiceschanged === loadVoices) {
        synth.onvoiceschanged = null;
      }
      synth.removeEventListener?.('voiceschanged', loadVoices);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      try {
        synth.cancel();
      } catch {
        // Ignore
      }
    };
  }, []);

  // Cleanup generated Blob URLs and in-flight downloads on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (activeWavUrlRef.current) {
        URL.revokeObjectURL(activeWavUrlRef.current);
        activeWavUrlRef.current = null;
      }
    };
  }, []);

  const replaceStudioAudioUrl = (next: GeneratedStudioAudio | null) => {
    if (activeWavUrlRef.current) {
      URL.revokeObjectURL(activeWavUrlRef.current);
      activeWavUrlRef.current = null;
    }
    if (next) {
      activeWavUrlRef.current = next.wavUrl;
    }
    setStudioAudio(next);
  };

  // Re-apply honest local DSP tone preset instantly on already-synthesized PCM without re-running ONNX
  const handleChangeStudioTone = (nextPreset: StudioTonePreset) => {
    setStudioTone(nextPreset);
    if (!studioAudio) return;
    const shaped = applyTonePresetDsp(
      studioAudio.rawPcm,
      studioAudio.sampleRate,
      nextPreset
    );
    const wavBytes = encodePcmToWav(shaped.pcm, shaped.sampleRate);
    const wavUrl = URL.createObjectURL(
      new Blob([wavBytes as BlobPart], { type: 'audio/wav' })
    );
    replaceStudioAudioUrl({
      ...studioAudio,
      processedPcm: shaped.pcm,
      wavBytes,
      wavUrl,
      durationSeconds: shaped.pcm.length / shaped.sampleRate,
      tonePreset: nextPreset,
    });
  };

  // ---------- Mode 1 Handlers ----------
  const handlePlay = () => {
    if (status === 'unsupported') return;
    const trimmed = text.trim();
    if (!trimmed) {
      onNotify(ui.tts.emptyWarning);
      return;
    }

    const synth = window.speechSynthesis;
    if (status === 'paused') {
      synth.resume();
      setStatus('speaking');
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    const chosenVoice = filteredFastVoices.find(
      (v) => v.voiceURI === selectedVoiceURI
    );
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = 'id-ID';
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onstart = () => setStatus('speaking');
    utterance.onpause = () => setStatus('paused');
    utterance.onresume = () => setStatus('speaking');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');

    synth.speak(utterance);
    setStatus('speaking');
  };

  const handlePauseResume = () => {
    if (status === 'unsupported') return;
    const synth = window.speechSynthesis;
    if (status === 'speaking') {
      synth.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      synth.resume();
      setStatus('speaking');
    }
  };

  const handleStop = () => {
    if (status === 'unsupported') return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
    setStatus('idle');
  };

  const handleClear = () => {
    handleStop();
    setText('');
    setSpokenOverride(null);
  };

  const handleChangeNarrationStyle = (nextStyle: NarrationStyleId) => {
    setNarrationStyle(nextStyle);
    const preset = getNarrationStylePreset(nextStyle);
    setStudioSpeed(preset.defaultSpeed);
  };

  // ---------- Mode 2 Handlers ----------
  const handleSelectStudioEngine = (nextEngine: StudioEngineType) => {
    if (nextEngine === studioEngine) return;
    abortRef.current?.abort();
    setStudioStatus(studioAudio ? 'ready' : 'idle');
    setStudioProgress(null);
    setStudioError(null);
    setStudioEngine(nextEngine);

    // Proactively release inactive engine ONNX sessions to keep browser RAM clean
    if (nextEngine === 'piper') {
      import('../utils/supertonicStudioEngine')
        .then((mod) => mod.releaseSupertonicSessions())
        .catch(() => {});
    } else {
      import('../utils/ttsStudioEngine')
        .then((mod) => mod.releasePiperSessions())
        .catch(() => {});
    }
  };

  const handleInsertExpressionTag = (tag: string) => {
    setSpokenOverride(null);
    setText((prev) => {
      const trimmedEnd = prev.trimEnd();
      if (!trimmedEnd) return `${tag} `;
      return `${trimmedEnd} ${tag} `;
    });
  };

  const handleStudioGenerate = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      onNotify(ui.tts.emptyWarning);
      return;
    }

    handleStop();
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStudioStatus('loading');
    setStudioError(null);
    setStudioProgress({ stage: 'initializing', percent: 5 });

    try {
      if (studioEngine === 'supertonic3') {
        const engine = await import('../utils/supertonicStudioEngine');
        const result = await engine.synthesizeSupertonicSpeech({
          text: trimmed.slice(0, SUPERTONIC_MAX_CHARS),
          language: studioTextLang,
          voiceId: supertonicVoiceId,
          speed: studioSpeed,
          steps: supertonicSteps,
          narrationStyle,
          preNormalizedText: spokenPreview.spokenText,
          signal: controller.signal,
          onProgress: (evt) => setStudioProgress(evt),
        });

        const shaped = applyTonePresetDsp(
          result.pcm,
          result.sampleRate,
          studioTone
        );
        const wavBytes = encodePcmToWav(shaped.pcm, shaped.sampleRate);
        const wavUrl = URL.createObjectURL(
          new Blob([wavBytes as BlobPart], { type: 'audio/wav' })
        );

        replaceStudioAudioUrl({
          rawPcm: result.pcm,
          sampleRate: result.sampleRate,
          processedPcm: shaped.pcm,
          wavBytes,
          wavUrl,
          durationSeconds: shaped.pcm.length / shaped.sampleRate,
          voiceId: `supertonic3-${result.voiceId}`,
          language: studioTextLang,
          tonePreset: studioTone,
          engine: 'supertonic3',
          backend: result.backend,
        });

        setStudioStatus('ready');
        setStudioProgress(null);

        Promise.all([
          engine.isSupertonicBaseCached(),
          engine.getCachedSupertonicVoiceIds(),
        ])
          .then(([baseCached, cachedIds]) => {
            setSupertonicBaseCached(baseCached);
            setCachedSupertonicVoiceIds(cachedIds);
          })
          .catch(() => {});
      } else {
        const engine = await import('../utils/ttsStudioEngine');
        const result = await engine.synthesizeStudioSpeech({
          text: trimmed.slice(0, MAX_STUDIO_CHARS),
          voiceId: studioVoiceId,
          speed: studioSpeed,
          narrationStyle,
          preNormalizedText: spokenPreview.spokenText,
          signal: controller.signal,
          onProgress: (evt) => setStudioProgress(evt),
        });

        const shaped = applyTonePresetDsp(
          result.pcm,
          result.sampleRate,
          studioTone
        );
        const wavBytes = encodePcmToWav(shaped.pcm, shaped.sampleRate);
        const wavUrl = URL.createObjectURL(
          new Blob([wavBytes as BlobPart], { type: 'audio/wav' })
        );

        replaceStudioAudioUrl({
          rawPcm: result.pcm,
          sampleRate: result.sampleRate,
          processedPcm: shaped.pcm,
          wavBytes,
          wavUrl,
          durationSeconds: shaped.pcm.length / shaped.sampleRate,
          voiceId: result.voiceId,
          language: studioTextLang,
          tonePreset: studioTone,
          engine: 'piper',
          backend: 'wasm',
        });

        setStudioStatus('ready');
        setStudioProgress(null);

        // Refresh cached badge list
        engine
          .getCachedVoiceIds()
          .then(setCachedVoiceIds)
          .catch(() => {});
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        setStudioStatus(studioAudio ? 'ready' : 'idle');
        setStudioProgress(null);
        return;
      }

      const rawMsg = err instanceof Error ? err.message : String(err);
      const friendly =
        studioEngine === 'supertonic3'
          ? lang === 'en'
            ? `Supertonic 3 synthesis failed (${rawMsg}). Check your connection/memory or switch back to lightweight Piper VITS (~63 MB).`
            : `Sintesis Supertonic 3 gagal (${rawMsg}). Periksa koneksi/memori perangkat atau beralih kembali ke Piper VITS (~63 MB).`
          : lang === 'en'
            ? `Could not synthesize neural audio (${rawMsg}). Check your connection for first-time model download or retry.`
            : `Gagal menghasilkan suara neural (${rawMsg}). Periksa koneksi internet untuk unduhan model pertama kali lalu coba lagi.`;
      setStudioError(friendly);
      setStudioStatus('error');
      setStudioProgress(null);
    }
  };

  const handleStudioCancel = () => {
    abortRef.current?.abort();
    setStudioStatus(studioAudio ? 'ready' : 'idle');
    setStudioProgress(null);
  };

  const handleDownloadWav = () => {
    if (!studioAudio) return;
    const filename = buildTtsExportFilename(
      studioAudio.language,
      studioAudio.voiceId,
      'wav'
    );
    triggerBlobDownload(studioAudio.wavBytes, 'audio/wav', filename);
    onNotify(ts.studioExportWavToast);
  };

  const handleDownloadMp3 = async () => {
    if (!studioAudio || isEncodingMp3) return;
    setIsEncodingMp3(true);
    try {
      const mp3Bytes = await encodePcmToMp3(
        studioAudio.processedPcm,
        studioAudio.sampleRate,
        128
      );
      const filename = buildTtsExportFilename(
        studioAudio.language,
        studioAudio.voiceId,
        'mp3'
      );
      triggerBlobDownload(mp3Bytes, 'audio/mpeg', filename);
      onNotify(ts.studioExportMp3Toast);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      onNotify(
        lang === 'en'
          ? `MP3 export failed: ${msg}`
          : `Ekspor MP3 gagal: ${msg}`
      );
    } finally {
      setIsEncodingMp3(false);
    }
  };

  const handleClearModelCache = async () => {
    try {
      if (studioEngine === 'supertonic3') {
        const engine = await import('../utils/supertonicStudioEngine');
        await engine.clearSupertonicModelCache();
        setSupertonicBaseCached(false);
        setCachedSupertonicVoiceIds([]);
        onNotify(ts.supertonicCacheClearedToast);
      } else {
        const engine = await import('../utils/ttsStudioEngine');
        await engine.clearStudioModelCache();
        setCachedVoiceIds([]);
        onNotify(ts.studioCacheClearedToast);
      }
    } catch {
      // Ignore cache clear failures
    }
  };

  // ---------- Right Panel Controls (mode-aware) ----------
  const fastControlsPanel = (
    <div className="space-y-5">
      {/* Status Box */}
      <div className="rounded-xl border border-purple-100/80 bg-[#F6F4FF]/80 p-4 dark:border-purple-900/40 dark:bg-[#161229]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {ui.tts.statusTitle}
          </span>
          <span
            data-testid="tts-status-label"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              status === 'speaking'
                ? 'text-[#7C3AED] dark:text-purple-300'
                : status === 'paused'
                  ? 'text-amber-600 dark:text-amber-400'
                  : status === 'unsupported'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {status === 'unsupported' ? (
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {status === 'speaking'
                ? ui.tts.statusSpeaking
                : status === 'paused'
                  ? ui.tts.statusPaused
                  : status === 'unsupported'
                    ? ui.tts.statusUnsupported
                    : ui.tts.statusReady}
            </span>
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {status === 'speaking'
            ? ui.tts.statusDescSpeaking
            : status === 'paused'
              ? ui.tts.statusDescPaused
              : ui.tts.statusDescReady}
        </p>
      </div>

      {/* Language Filter for Browser Voices */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
          {ts.fastLangFilterLabel}
        </span>
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#F6F4FF] p-1 dark:bg-[#161229]">
          {(
            [
              { id: 'all', label: ts.fastFilterAll },
              { id: 'id', label: ts.fastFilterId },
              { id: 'en', label: ts.fastFilterEn },
              { id: 'other', label: ts.fastFilterOther },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFastLangFilter(f.id)}
              aria-pressed={fastLangFilter === f.id}
              className={`rounded-lg px-2 py-1.5 text-[11px] font-bold transition-all ${
                fastLangFilter === f.id
                  ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                  : 'text-slate-600 hover:text-[#523596] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Voice / Language Selector */}
      <div className="space-y-2">
        <label
          htmlFor="tts-voice-select"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {ui.tts.voiceLabel} ({filteredFastVoices.length})
        </label>
        <select
          id="tts-voice-select"
          value={selectedVoiceURI}
          onChange={(e) => setSelectedVoiceURI(e.target.value)}
          disabled={filteredFastVoices.length === 0}
          className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 disabled:opacity-60 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
        >
          {filteredFastVoices.length === 0 ? (
            <option value="">{ui.tts.defaultVoice}</option>
          ) : (
            filteredFastVoices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {voice.name} ({voice.lang})
              </option>
            ))
          )}
        </select>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {filteredFastVoices.length === 0 && voices.length > 0
            ? ts.fastNoVoices
            : ts.fastHonestNotice}
        </p>
      </div>

      {/* Speed Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label
            htmlFor="tts-rate-slider"
            className="font-semibold text-slate-700 dark:text-slate-200"
          >
            {ui.tts.rateLabel}
          </label>
          <span className="font-mono font-semibold text-[#7C3AED] tabular-nums dark:text-purple-300">
            {rate.toFixed(1)}x
          </span>
        </div>
        <input
          id="tts-rate-slider"
          type="range"
          min={0.5}
          max={2.0}
          step={0.1}
          value={rate}
          onChange={(e) => setRate(parseFloat(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-[#7C3AED] dark:accent-[#8B5CF6]"
        />
        <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
          <span>{ui.tts.rateSlow}</span>
          <span>{ui.tts.rateNormal}</span>
          <span>{ui.tts.rateFast}</span>
        </div>
      </div>

      {/* Pitch Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label
            htmlFor="tts-pitch-slider"
            className="font-semibold text-slate-700 dark:text-slate-200"
          >
            {ui.tts.pitchLabel}
          </label>
          <span className="font-mono font-semibold text-[#7C3AED] tabular-nums dark:text-purple-300">
            {pitch.toFixed(1)}
          </span>
        </div>
        <input
          id="tts-pitch-slider"
          type="range"
          min={0.5}
          max={2.0}
          step={0.1}
          value={pitch}
          onChange={(e) => setPitch(parseFloat(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-[#7C3AED] dark:accent-[#8B5CF6]"
        />
        <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
          <span>{ui.tts.pitchLow}</span>
          <span>{ui.tts.pitchStd}</span>
          <span>{ui.tts.pitchHigh}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setRate(1.0);
          setPitch(1.0);
          setFastLangFilter('all');
        }}
        className="w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3.5 py-2.5 text-xs font-medium text-[#523596] transition-colors hover:border-purple-300 hover:bg-[#F6F4FF] dark:border-purple-900/50 dark:bg-[#161229] dark:text-purple-200 dark:hover:bg-[#231C42]"
      >
        {ui.tts.resetDefaults}
      </button>
    </div>
  );

  const studioControlsPanel = (
    <div className="space-y-5">
      {/* Studio Neural Engine Selector (Piper Default | Supertonic 3 Opt-In) */}
      <div className="space-y-2">
        <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
          {ts.engineSelectorLabel}
        </span>
        <div
          role="radiogroup"
          aria-label={ts.engineSelectorLabel}
          className="space-y-2"
        >
          <button
            type="button"
            role="radio"
            aria-checked={studioEngine === 'piper'}
            data-testid="tts-engine-piper"
            disabled={studioStatus === 'loading'}
            onClick={() => handleSelectStudioEngine('piper')}
            className={`w-full rounded-xl border p-3 text-left transition-all disabled:opacity-60 ${
              studioEngine === 'piper'
                ? 'border-[#7C3AED] bg-[#F6F4FF] ring-1 ring-[#7C3AED]/30 dark:border-[#8B5CF6] dark:bg-[#261D45]'
                : 'border-purple-100 bg-white hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#161229]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {ts.enginePiperName}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-md bg-purple-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#523596] dark:bg-purple-500/20 dark:text-purple-200">
                ~63 MB
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {ts.enginePiperDesc}
            </p>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={studioEngine === 'supertonic3'}
            data-testid="tts-engine-supertonic3"
            disabled={studioStatus === 'loading'}
            onClick={() => handleSelectStudioEngine('supertonic3')}
            className={`w-full rounded-xl border p-3 text-left transition-all disabled:opacity-60 ${
              studioEngine === 'supertonic3'
                ? 'border-[#7C3AED] bg-[#F6F4FF] ring-1 ring-[#7C3AED]/30 dark:border-[#8B5CF6] dark:bg-[#261D45]'
                : 'border-purple-100 bg-white hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#161229]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {ts.engineSupertonicName}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-md bg-purple-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#523596] dark:bg-purple-500/20 dark:text-purple-200">
                ~{SUPERTONIC_BASE_SIZE_MB} MB
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {ts.engineSupertonicDesc}
            </p>
          </button>
        </div>
      </div>

      {/* Independent Script Language Switcher */}
      <div className="space-y-2">
        <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
          {ts.studioTextLangLabel}
        </span>
        <div
          role="group"
          aria-label={ts.studioTextLangLabel}
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F6F4FF] p-1 dark:bg-[#161229]"
        >
          <button
            type="button"
            data-testid="tts-studio-lang-id"
            aria-pressed={studioTextLang === 'id'}
            onClick={() => {
              setStudioTextLang('id');
              setSpokenOverride(null);
            }}
            className={`rounded-lg px-3 py-2 text-xs font-bold transition-all ${
              studioTextLang === 'id'
                ? 'bg-[#7C3AED] text-white shadow-xs dark:bg-[#8B5CF6]'
                : 'text-slate-600 hover:text-[#523596] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Bahasa Indonesia ({studioEngine === 'supertonic3' ? 10 : 1})
          </button>
          <button
            type="button"
            data-testid="tts-studio-lang-en"
            aria-pressed={studioTextLang === 'en'}
            onClick={() => {
              setStudioTextLang('en');
              setSpokenOverride(null);
            }}
            className={`rounded-lg px-3 py-2 text-xs font-bold transition-all ${
              studioTextLang === 'en'
                ? 'bg-[#7C3AED] text-white shadow-xs dark:bg-[#8B5CF6]'
                : 'text-slate-600 hover:text-[#523596] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            English ({studioEngine === 'supertonic3' ? 10 : 4})
          </button>
        </div>
        {studioEngine === 'piper' && studioTextLang === 'id' && (
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {ts.studioIdVoiceNotice}
          </p>
        )}
      </div>

      {/* Neural Voice Selector (Engine-Aware) */}
      <div className="space-y-2">
        <label
          htmlFor="tts-studio-voice-select"
          className="block text-xs font-bold text-slate-700 dark:text-slate-200"
        >
          {ts.studioVoiceLabel}
        </label>

        {studioEngine === 'supertonic3' ? (
          <>
            <select
              id="tts-studio-voice-select"
              data-testid="tts-studio-voice-select"
              value={supertonicVoiceId}
              onChange={(e) =>
                setSupertonicVoiceId(e.target.value as SupertonicVoiceId)
              }
              disabled={studioStatus === 'loading'}
              className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs font-medium text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 disabled:opacity-60 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
            >
              <optgroup label={ts.supertonicVoiceGroupFemale}>
                {supertonicFemaleVoices.map((voice) => (
                  <option key={voice.id} value={voice.id}>
                    {voice.displayName[lang]}
                    {cachedSupertonicVoiceIds.includes(voice.id) ? ' ✓' : ''}
                  </option>
                ))}
              </optgroup>
              <optgroup label={ts.supertonicVoiceGroupMale}>
                {supertonicMaleVoices.map((voice) => (
                  <option key={voice.id} value={voice.id}>
                    {voice.displayName[lang]}
                    {cachedSupertonicVoiceIds.includes(voice.id) ? ' ✓' : ''}
                  </option>
                ))}
              </optgroup>
            </select>

            <div className="rounded-xl border border-purple-100/80 bg-[#FAF9FF] p-3 text-[11px] leading-relaxed text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
              <p>{selectedSupertonicVoice.character[lang]}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                <span className="rounded-md bg-purple-100/80 px-2 py-0.5 text-[#523596] dark:bg-purple-500/20 dark:text-purple-200">
                  44.1 kHz · {ts.supertonicStyleSizeNote}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {ts.studioLicensePrefix}: {SUPERTONIC_LICENSE}
                </span>
                {supertonicBaseCached && (
                  <span
                    data-testid="tts-supertonic-cached-badge"
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200"
                  >
                    <HardDrive className="h-2.5 w-2.5" aria-hidden="true" />
                    {ts.supertonicBaseCachedBadge}
                  </span>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <select
              id="tts-studio-voice-select"
              data-testid="tts-studio-voice-select"
              value={studioVoiceId}
              onChange={(e) => setStudioVoiceId(e.target.value)}
              disabled={studioStatus === 'loading'}
              className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs font-medium text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 disabled:opacity-60 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
            >
              {studioVoicesForLang.map((voice) => (
                <option key={voice.id} value={voice.id}>
                  {voice.displayName[lang]}
                  {cachedVoiceIds.includes(voice.id) ? ' ✓' : ''}
                </option>
              ))}
            </select>

            {selectedStudioVoice && (
              <div className="rounded-xl border border-purple-100/80 bg-[#FAF9FF] p-3 text-[11px] leading-relaxed text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
                <p>{selectedStudioVoice.character[lang]}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                  <span className="rounded-md bg-purple-100/80 px-2 py-0.5 text-[#523596] dark:bg-purple-500/20 dark:text-purple-200">
                    {ts.studioSizePrefix}: ~{selectedStudioVoice.approxSizeMb} MB
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {ts.studioLicensePrefix}: {selectedStudioVoice.license}
                  </span>
                  {cachedVoiceIds.includes(selectedStudioVoice.id) && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                      <HardDrive className="h-2.5 w-2.5" aria-hidden="true" />
                      {ts.studioCachedBadge}
                    </span>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Supertonic 3 Denoising Steps Selector */}
      {studioEngine === 'supertonic3' && (
        <div className="space-y-2">
          <label
            htmlFor="tts-supertonic-steps-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            {ts.supertonicStepsLabel}
          </label>
          <select
            id="tts-supertonic-steps-select"
            data-testid="tts-supertonic-steps-select"
            value={supertonicSteps}
            onChange={(e) => setSupertonicSteps(Number(e.target.value))}
            disabled={studioStatus === 'loading'}
            className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 disabled:opacity-60 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
          >
            {SUPERTONIC_STEP_OPTIONS.map((opt) => (
              <option key={opt.steps} value={opt.steps}>
                {opt.label[lang]}
              </option>
            ))}
          </select>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {ts.supertonicStepsHint}
          </p>
        </div>
      )}

      {/* Gaya Pembacaan (Narration Tempo & Pause Preset) */}
      <div className="space-y-2">
        <label
          htmlFor="tts-narration-style-select"
          className="block text-xs font-bold text-slate-700 dark:text-slate-200"
        >
          {ts.narrationStyleLabel}
        </label>
        <select
          id="tts-narration-style-select"
          data-testid="tts-narration-style-select"
          value={narrationStyle}
          onChange={(e) =>
            handleChangeNarrationStyle(e.target.value as NarrationStyleId)
          }
          disabled={studioStatus === 'loading'}
          className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs font-medium text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 disabled:opacity-60 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
        >
          {NARRATION_STYLE_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label[lang]}
            </option>
          ))}
        </select>
        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
          {activeNarrationPreset.summary[lang]}
        </p>
        <p
          data-testid="tts-narration-style-disclaimer"
          className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400"
        >
          {ts.narrationStyleDisclaimer}
        </p>
      </div>

      {/* Neural Speed Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label
            htmlFor="tts-studio-speed-slider"
            className="font-semibold text-slate-700 dark:text-slate-200"
          >
            {ts.studioSpeedLabel}
          </label>
          <span className="font-mono font-semibold text-[#7C3AED] tabular-nums dark:text-purple-300">
            {studioSpeed.toFixed(2)}x
          </span>
        </div>
        <input
          id="tts-studio-speed-slider"
          type="range"
          min={0.75}
          max={1.4}
          step={0.01}
          value={studioSpeed}
          onChange={(e) => setStudioSpeed(parseFloat(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-[#7C3AED] dark:accent-[#8B5CF6]"
        />
        <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
          <span>0.75x</span>
          <span>1.00x</span>
          <span>1.40x</span>
        </div>
      </div>

      {/* Honest DSP Tone Preset */}
      <div className="space-y-2">
        <label
          htmlFor="tts-studio-tone-select"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {ts.studioToneLabel}
        </label>
        <select
          id="tts-studio-tone-select"
          data-testid="tts-studio-tone-select"
          value={studioTone}
          onChange={(e) =>
            handleChangeStudioTone(e.target.value as StudioTonePreset)
          }
          className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
        >
          {STUDIO_TONE_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label[lang]}
            </option>
          ))}
        </select>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {ts.studioToneDisclaimer}
        </p>
      </div>

      {/* Cache Management */}
      {studioEngine === 'supertonic3'
        ? supertonicBaseCached && (
            <button
              type="button"
              onClick={handleClearModelCache}
              disabled={studioStatus === 'loading'}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3.5 py-2 text-xs font-semibold text-[#523596] transition-colors hover:border-rose-300 hover:text-rose-600 disabled:opacity-50 dark:border-purple-900/50 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-rose-500/40 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ts.supertonicClearCacheBtn}</span>
            </button>
          )
        : cachedVoiceIds.length > 0 && (
            <button
              type="button"
              onClick={handleClearModelCache}
              disabled={studioStatus === 'loading'}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3.5 py-2 text-xs font-semibold text-[#523596] transition-colors hover:border-rose-300 hover:text-rose-600 disabled:opacity-50 dark:border-purple-900/50 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-rose-500/40 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {ts.studioClearCacheBtn} ({cachedVoiceIds.length})
              </span>
            </button>
          )}
    </div>
  );

  const activeControlsPanel =
    mode === 'fast' ? fastControlsPanel : studioControlsPanel;

  return (
    <div className="flex min-w-0 flex-1 overflow-hidden">
      {/* Center Column (Pure White / Obsidian) */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#FFFFFF] dark:bg-[#0C0A15]">
        <main className="column-scroll flex-1 overflow-y-auto px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
          <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
            {breadcrumbSegments && breadcrumbSegments.length > 0 && (
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
            )}

            {/* Header */}
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white">
                {ui.tts.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.tts.subtitle}
              </p>
            </div>

            {/* CR-09: Dual-Mode Switcher (TTS Cepat | TTS Studio) */}
            <section
              aria-label="Mode Text-to-Speech"
              data-testid="tts-mode-switcher"
              className="rounded-2xl border border-purple-200/80 bg-[#F8F6FF] p-2.5 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.14)] dark:border-purple-900/45 dark:bg-[#161229]"
            >
              <div
                role="tablist"
                aria-label="Pilih mode TTS"
                className="grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                <button
                  type="button"
                  role="tab"
                  data-testid="tts-mode-fast-tab"
                  aria-selected={mode === 'fast'}
                  onClick={() => setMode('fast')}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    mode === 'fast'
                      ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                      : 'border-purple-100 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{ts.modeFastTitle}</span>
                  </div>
                  <p
                    className={`mt-1 text-[11px] leading-relaxed ${
                      mode === 'fast'
                        ? 'text-purple-100'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {ts.modeFastDesc}
                  </p>
                </button>

                <button
                  type="button"
                  role="tab"
                  data-testid="tts-mode-studio-tab"
                  aria-selected={mode === 'studio'}
                  onClick={() => {
                    handleStop();
                    setMode('studio');
                  }}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    mode === 'studio'
                      ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                      : 'border-purple-100 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{ts.modeStudioTitle}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                        mode === 'studio'
                          ? 'bg-white/20 text-white'
                          : 'bg-purple-100 text-[#523596] dark:bg-purple-500/20 dark:text-purple-200'
                      }`}
                    >
                      WAV · MP3
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-[11px] leading-relaxed ${
                      mode === 'studio'
                        ? 'text-purple-100'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {ts.modeStudioDesc}
                  </p>
                </button>
              </div>
            </section>

            {/* Transparent Local Engine Notice in Studio Mode */}
            {mode === 'studio' && (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 rounded-2xl border border-purple-200/80 bg-[#F6F4FF]/85 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-purple-800/50 dark:bg-[#1A1530] dark:text-slate-300">
                  <Cpu
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[#523596] dark:text-purple-200">
                      {studioEngine === 'supertonic3'
                        ? ts.supertonicBadge
                        : ts.studioBadge}
                    </p>
                    <p className="mt-0.5">
                      {studioEngine === 'supertonic3'
                        ? ts.supertonicHonestNotice
                        : ts.studioHonestNotice}
                    </p>
                  </div>
                </div>

                {studioEngine === 'supertonic3' && isConstrainedDevice && (
                  <div
                    role="note"
                    data-testid="tts-supertonic-mobile-warning"
                    className="flex flex-col gap-2.5 rounded-2xl border border-amber-300/80 bg-amber-50/90 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <p>{ts.supertonicMobileWarning}</p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => handleSelectStudioEngine('piper')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-700 px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500"
                      >
                        <span>{ts.supertonicSwitchToPiperBtn}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile/Tablet Controls Card */}
            <div className="rounded-2xl border border-purple-100/90 bg-[#F6F4FF] p-3.5 sm:p-5 lg:hidden dark:border-purple-900/40 dark:bg-[#161229]">
              <div className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-sm sm:p-5 dark:border-purple-900/40 dark:bg-[#1E1933]">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Sliders
                    className="h-4 w-4 text-[#7C3AED] dark:text-purple-300"
                    aria-hidden="true"
                  />
                  <span>
                    {mode === 'studio'
                      ? ts.modeStudioTitle
                      : ui.tts.controlsTitle}
                  </span>
                </div>
                {activeControlsPanel}
              </div>
            </div>

            {/* Main Script Workspace Card */}
            <section className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-6 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <label
                  htmlFor="tts-input-textarea"
                  className="text-base font-semibold text-slate-900 dark:text-white"
                >
                  {ui.tts.scriptLabel}
                </label>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="tts-sample-id-btn"
                    onClick={() => {
                      handleStop();
                      setText(SAMPLE_TEXT_ID);
                      setSpokenOverride(null);
                      if (mode === 'studio') setStudioTextLang('id');
                    }}
                    className="rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1.5 text-xs font-medium text-[#523596] transition-colors hover:border-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500"
                  >
                    {ui.tts.sampleId}
                  </button>
                  <button
                    type="button"
                    data-testid="tts-sample-en-btn"
                    onClick={() => {
                      handleStop();
                      setText(SAMPLE_TEXT_EN);
                      setSpokenOverride(null);
                      if (mode === 'studio') setStudioTextLang('en');
                    }}
                    className="rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1.5 text-xs font-medium text-[#523596] transition-colors hover:border-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500"
                  >
                    {ui.tts.sampleEn}
                  </button>
                </div>
              </div>

              <textarea
                id="tts-input-textarea"
                data-testid="tts-input-textarea"
                rows={7}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setSpokenOverride(null);
                }}
                placeholder={ui.tts.placeholder}
                className="w-full resize-y rounded-xl border border-purple-100 bg-[#F6F4FF]/65 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#0C0A15] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#8B5CF6] dark:focus:bg-[#1E1933]"
              />

              {/* Collapsible Spoken Text Preview & Optional Pronunciation Override (Studio Mode) */}
              {mode === 'studio' && text.trim().length > 0 && (
                <div className="mt-3 rounded-xl border border-purple-200/75 bg-[#FAF9FF] dark:border-purple-900/45 dark:bg-[#1B1530]/80">
                  <button
                    type="button"
                    data-testid="tts-preview-toggle"
                    aria-expanded={previewOpen}
                    onClick={() => setPreviewOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold text-[#523596] transition-colors hover:bg-purple-50/70 dark:text-purple-200 dark:hover:bg-purple-900/20"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2">
                      <Eye
                        className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300"
                        aria-hidden="true"
                      />
                      <span className="truncate">{ts.spokenPreviewToggle}</span>
                      <span className="shrink-0 rounded-md bg-purple-100/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#523596] dark:bg-purple-500/20 dark:text-purple-200">
                        {spokenPreview.isManualOverride
                          ? ts.spokenPreviewBadgeManual
                          : `${spokenPreview.chunks.length} seg`}
                      </span>
                    </span>
                    {previewOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {previewOpen && (
                    <div
                      data-testid="tts-spoken-preview-panel"
                      className="space-y-3 border-t border-purple-100/90 px-3.5 py-3 dark:border-purple-900/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            spokenPreview.isManualOverride
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                              : 'bg-purple-100/90 text-[#523596] dark:bg-purple-500/20 dark:text-purple-200'
                          }`}
                        >
                          {spokenPreview.isManualOverride
                            ? ts.spokenPreviewBadgeManual
                            : ts.spokenPreviewBadgeAuto}
                        </span>

                        {spokenPreview.isManualOverride && (
                          <button
                            type="button"
                            data-testid="tts-spoken-reset-btn"
                            onClick={() => setSpokenOverride(null)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F6F4FF] dark:border-purple-800 dark:bg-[#161229] dark:text-purple-200"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            <span>{ts.spokenPreviewResetBtn}</span>
                          </button>
                        )}
                      </div>

                      <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {ts.spokenPreviewSubtitle}
                      </p>

                      <textarea
                        id="tts-spoken-preview-textarea"
                        data-testid="tts-spoken-preview-textarea"
                        aria-label={ts.spokenPreviewToggle}
                        rows={4}
                        value={
                          spokenOverride !== null
                            ? spokenOverride
                            : spokenPreview.autoNormalizedText
                        }
                        onChange={(e) => setSpokenOverride(e.target.value)}
                        className="w-full resize-y rounded-xl border border-purple-200/80 bg-white p-3 font-mono text-xs leading-relaxed text-slate-800 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-800/60 dark:bg-[#110D20] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
                      />

                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {ts.spokenPreviewOriginalSafeNote}
                      </p>

                      {spokenPreview.chunks.length > 0 && (
                        <div className="space-y-1.5">
                          <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                            {ts.spokenPreviewChunksLabel(
                              spokenPreview.chunks.length
                            )}
                          </span>
                          <div className="space-y-1.5">
                            {spokenPreview.chunks.map((chunk, idx) => {
                              const breakLabel =
                                chunk.breakAfter === 'paragraph'
                                  ? ts.spokenBreakParagraph
                                  : chunk.breakAfter === 'sentence'
                                    ? ts.spokenBreakSentence
                                    : chunk.breakAfter === 'clause'
                                      ? ts.spokenBreakClause
                                      : ts.spokenBreakEnd;
                              return (
                                <div
                                  key={`${idx}-${chunk.text.slice(0, 16)}`}
                                  className="rounded-lg border border-purple-100 bg-white/90 px-2.5 py-1.5 text-[11px] text-slate-700 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-200"
                                >
                                  <div className="mb-0.5 flex items-center justify-between gap-2 font-mono text-[10px] font-semibold text-[#7C3AED] dark:text-purple-300">
                                    <span>#{idx + 1}</span>
                                    <span>{breakLabel}</span>
                                  </div>
                                  <p className="leading-relaxed">{chunk.text}</p>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {mode === 'studio' && studioEngine === 'supertonic3' && (
                <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-purple-100/80 bg-[#FAF9FF] px-3 py-2 dark:border-purple-900/40 dark:bg-[#1E1933]/70">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {ts.supertonicExpressionLabel}:
                  </span>
                  {SUPERTONIC_EXPRESSION_TAGS.map((item) => (
                    <button
                      key={item.tag}
                      type="button"
                      onClick={() => handleInsertExpressionTag(item.tag)}
                      className="rounded-lg border border-purple-200/80 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F6F4FF] dark:border-purple-800 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-500"
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                  <p className="w-full text-[11px] text-slate-500 dark:text-slate-400">
                    {ts.supertonicExpressionHint}
                  </p>
                </div>
              )}

              {mode === 'studio' && text.length > activeMaxStudioChars && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{ts.studioCharLimitHint(activeMaxStudioChars)}</span>
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  <span>
                    {stats.characters} {ui.tts.chars}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {stats.words} {ui.tts.words}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    ~{Math.max(1, Math.round((stats.words / 130) * 60))}{' '}
                    {ui.tts.seconds}
                  </span>
                </div>

                {/* Action Buttons: Mode 1 vs Mode 2 */}
                {mode === 'fast' ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlay}
                      disabled={
                        status === 'unsupported' || text.trim().length === 0
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] transition-all hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                    >
                      <Play
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                      <span>
                        {status === 'paused' ? ui.tts.resume : ui.tts.play}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePauseResume}
                      disabled={status !== 'speaking' && status !== 'paused'}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#F6F4FF] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-200 dark:hover:bg-[#261E45]"
                    >
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {status === 'paused' ? ui.tts.resume : ui.tts.pause}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStop}
                      disabled={status === 'idle' || status === 'unsupported'}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#F6F4FF] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-200 dark:hover:bg-[#261E45]"
                    >
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ui.tts.stop}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={text.length === 0}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-300 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ui.tts.clear}</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-testid="tts-studio-generate-btn"
                      onClick={handleStudioGenerate}
                      disabled={
                        studioStatus === 'loading' || text.trim().length === 0
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] transition-all hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap shrink-0 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                    >
                      {studioStatus === 'loading' ? (
                        <>
                          <Loader2
                            className="h-3.5 w-3.5 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{ts.studioGeneratingBtn}</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {studioEngine === 'supertonic3' && !supertonicBaseCached
                              ? ts.supertonicDownloadAndGenerateBtn
                              : ts.studioGenerateBtn}
                          </span>
                        </>
                      )}
                    </button>

                    {studioStatus === 'loading' && (
                      <button
                        type="button"
                        onClick={handleStudioCancel}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-purple-50 dark:border-purple-800 dark:bg-[#1E1933] dark:text-slate-200"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ts.studioCancelBtn}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={
                        text.length === 0 || studioStatus === 'loading'
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-300 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ui.tts.clear}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Studio Loading Progress Bar */}
              {mode === 'studio' && studioStatus === 'loading' && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="tts-studio-progress"
                  className="mt-5 space-y-2 rounded-xl border border-purple-200/80 bg-[#F6F4FF] p-4 dark:border-purple-800/50 dark:bg-[#1E1933]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#523596] dark:text-purple-200">
                    <span className="inline-flex items-center gap-2">
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin text-[#7C3AED] dark:text-purple-300"
                        aria-hidden="true"
                      />
                      <span>
                        {studioProgress?.stage === 'downloading'
                          ? studioEngine === 'supertonic3' &&
                            studioProgress.loadedBytes !== undefined &&
                            studioProgress.totalBytes
                            ? ts.supertonicDownloadingDetail(
                                (studioProgress.loadedBytes / 1048576).toFixed(0),
                                (studioProgress.totalBytes / 1048576).toFixed(0),
                                studioProgress.percent
                              )
                            : ts.studioDownloadingLabel(studioProgress.percent)
                          : ts.studioSynthesizingLabel}
                      </span>
                    </span>
                    <span className="font-mono tabular-nums">
                      {studioProgress?.percent ?? 0}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-purple-200/70 dark:bg-purple-950">
                    <div
                      className="h-full rounded-full bg-[#7C3AED] transition-all duration-300 dark:bg-[#8B5CF6]"
                      style={{
                        width: `${Math.max(4, studioProgress?.percent ?? 10)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Studio Error Recovery Box */}
              {mode === 'studio' && studioStatus === 'error' && studioError && (
                <div
                  role="alert"
                  data-testid="tts-studio-error"
                  className="mt-5 flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50/90 p-4 text-xs text-rose-900 dark:border-rose-500/35 dark:bg-rose-950/30 dark:text-rose-100"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">{studioError}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleStudioGenerate}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#6D28D9]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ts.studioRetryBtn}</span>
                    </button>
                    {studioEngine === 'supertonic3' && (
                      <button
                        type="button"
                        data-testid="tts-studio-fallback-piper"
                        onClick={() => handleSelectStudioEngine('piper')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-bold text-rose-800 hover:bg-rose-50 dark:border-rose-700 dark:bg-[#1E1933] dark:text-rose-200"
                      >
                        <span>{ts.supertonicFallbackToPiperBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Studio Generated Audio Player & Real WAV/MP3 Export */}
              {mode === 'studio' && studioAudio && (
                <div
                  data-testid="tts-studio-result"
                  className="mt-5 space-y-3.5 rounded-2xl border border-emerald-200/90 bg-emerald-50/60 p-4 sm:p-5 dark:border-emerald-500/35 dark:bg-emerald-950/20"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{ts.studioReadyHeading}</span>
                    </div>
                    <span
                      data-testid="tts-studio-audio-meta"
                      className="font-mono text-[11px] font-semibold text-emerald-800 tabular-nums dark:text-emerald-300"
                    >
                      {studioAudio.engine === 'supertonic3'
                        ? 'Supertonic 3'
                        : 'Piper VITS'}{' '}
                      · {studioAudio.durationSeconds.toFixed(1)}s ·{' '}
                      {studioAudio.sampleRate} Hz
                      {studioAudio.backend
                        ? ` · ${studioAudio.backend.toUpperCase()}`
                        : ''}
                    </span>
                  </div>

                  <audio
                    key={studioAudio.wavUrl}
                    data-testid="tts-studio-audio-player"
                    controls
                    src={studioAudio.wavUrl}
                    className="w-full"
                  />

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      data-testid="tts-studio-download-wav"
                      onClick={handleDownloadWav}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ts.studioDownloadWav}</span>
                    </button>

                    <button
                      type="button"
                      data-testid="tts-studio-download-mp3"
                      onClick={handleDownloadMp3}
                      disabled={isEncodingMp3}
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2 text-xs font-bold text-[#523596] shadow-2xs transition-colors hover:border-[#7C3AED] hover:bg-[#F6F4FF] disabled:opacity-55 dark:border-purple-700/60 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:bg-[#261E45]"
                    >
                      {isEncodingMp3 ? (
                        <>
                          <Loader2
                            className="h-3.5 w-3.5 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{ts.studioEncodingMp3}</span>
                        </>
                      ) : (
                        <>
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{ts.studioDownloadMp3}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      {/* Collapsible Right Column Control Panel (380px / 68px Mini-Rail) */}
      <CollapsibleRightPanel
        ariaLabel={ui.tts.panelTitle}
        panelTitle={
          mode === 'studio' ? ts.modeStudioTitle : ui.tts.panelTitle
        }
        collapsedLabel={ui.tts.collapsedLabel}
        headerIcon={
          mode === 'studio' ? (
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400"
              aria-hidden="true"
            />
          ) : (
            <Sliders
              className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400"
              aria-hidden="true"
            />
          )
        }
        collapsed={rightPanelCollapsed}
        onToggleCollapse={onToggleRightPanel}
        railItems={[
          {
            id: 'voice-controls',
            label:
              mode === 'studio' ? ts.modeStudioTitle : ui.tts.controlsTitle,
            icon: <Sliders className="h-[17px] w-[17px]" aria-hidden="true" />,
          },
          {
            id: 'voice-status',
            label:
              mode === 'studio'
                ? studioStatus === 'ready'
                  ? 'WAV · MP3'
                  : ts.modeStudioTitle
                : status === 'speaking'
                  ? ui.tts.statusSpeaking
                  : status === 'paused'
                    ? ui.tts.statusPaused
                    : ui.tts.statusTitle,
            active:
              mode === 'studio'
                ? studioStatus === 'ready' || studioStatus === 'loading'
                : status === 'speaking',
            icon: <Volume2 className="h-[17px] w-[17px]" aria-hidden="true" />,
          },
        ]}
      >
        <div className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-6 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
          <div className="mb-5 flex items-center gap-2 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
            {mode === 'studio' ? (
              <Sparkles
                className="h-4 w-4 text-[#7C3AED] dark:text-purple-300"
                aria-hidden="true"
              />
            ) : (
              <Sliders
                className="h-4 w-4 text-[#7C3AED] dark:text-purple-300"
                aria-hidden="true"
              />
            )}
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {mode === 'studio' ? ts.modeStudioTitle : ui.tts.controlsTitle}
            </h2>
          </div>
          {activeControlsPanel}
        </div>
      </CollapsibleRightPanel>
    </div>
  );
}
