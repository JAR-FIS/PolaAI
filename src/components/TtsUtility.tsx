import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Pause,
  Play,
  Sliders,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import { computeTextStats } from '../utils/caseConverter';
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
  'Welcome to PolaAI. Use this built-in browser Text-to-Speech utility to preview your script pacing, voiceover rhythm, and pronunciation without any external API.';

type SpeechStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';

interface TtsUtilityProps {
  breadcrumbSegments?: BreadcrumbSegment[];
  onNotify: (message: string) => void;
  rightPanelCollapsed: boolean;
  onToggleRightPanel: () => void;
}

export function TtsUtility({
  breadcrumbSegments,
  onNotify,
  rightPanelCollapsed,
  onToggleRightPanel,
}: TtsUtilityProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const [text, setText] = useState(SAMPLE_TEXT_ID);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [rate, setRate] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [status, setStatus] = useState<SpeechStatus>(() =>
    typeof window !== 'undefined' && 'speechSynthesis' in window
      ? 'idle'
      : 'unsupported'
  );

  const stats = useMemo(() => computeTextStats(text), [text]);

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
        // Ignore browser speech cancellation errors
      }
    };

    loadVoices();
    synth.onvoiceschanged = loadVoices;
    synth.addEventListener?.('voiceschanged', loadVoices);
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Safe fallback retries for browsers that populate voices asynchronously without firing onvoiceschanged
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
        // Ignore cleanup errors
      }
    };
  }, []);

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
    const chosenVoice = voices.find((v) => v.voiceURI === selectedVoiceURI);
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
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  const handleClear = () => {
    handleStop();
    setText('');
  };

  const controlsPanel = (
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

      {/* Voice / Language Selector */}
      <div className="space-y-2">
        <label
          htmlFor="tts-voice-select"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {ui.tts.voiceLabel}
        </label>
        <select
          id="tts-voice-select"
          value={selectedVoiceURI}
          onChange={(e) => setSelectedVoiceURI(e.target.value)}
          disabled={voices.length === 0}
          className="h-10 w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3 text-xs text-slate-800 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 disabled:opacity-60 dark:border-purple-900/50 dark:bg-[#161229] dark:text-slate-100 dark:focus:border-[#8B5CF6]"
        >
          {voices.length === 0 ? (
            <option value="">{ui.tts.defaultVoice}</option>
          ) : (
            voices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {voice.name} ({voice.lang})
              </option>
            ))
          )}
        </select>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {ui.tts.voiceHint}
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
        }}
        className="w-full rounded-xl border border-purple-100 bg-[#F6F4FF]/70 px-3.5 py-2.5 text-xs font-medium text-[#523596] transition-colors hover:border-purple-300 hover:bg-[#F6F4FF] dark:border-purple-900/50 dark:bg-[#161229] dark:text-purple-200 dark:hover:bg-[#231C42]"
      >
        {ui.tts.resetDefaults}
      </button>
    </div>
  );

  return (
    <div className="flex min-w-0 flex-1 overflow-hidden">
      {/* Center Column (Pure White / Obsidian) */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#FFFFFF] dark:bg-[#0C0A15]">
        <main className="column-scroll flex-1 overflow-y-auto px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
          <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
            {breadcrumbSegments && breadcrumbSegments.length > 0 && (
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
            )}

            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl dark:text-white">
                {ui.tts.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.tts.subtitle}
              </p>
            </div>

            {/* Mobile/Tablet Controls Card */}
            <div className="rounded-2xl border border-purple-100/90 bg-[#F6F4FF] p-3.5 sm:p-5 lg:hidden dark:border-purple-900/40 dark:bg-[#161229]">
              <div className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-sm sm:p-5 dark:border-purple-900/40 dark:bg-[#1E1933]">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Sliders className="h-4 w-4 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
                  <span>{ui.tts.controlsTitle}</span>
                </div>
                {controlsPanel}
              </div>
            </div>

            {/* Main Input Workspace Card */}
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
                    onClick={() => {
                      handleStop();
                      setText(SAMPLE_TEXT_ID);
                    }}
                    className="rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1.5 text-xs font-medium text-[#523596] transition-colors hover:border-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500"
                  >
                    {ui.tts.sampleId}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleStop();
                      setText(SAMPLE_TEXT_EN);
                    }}
                    className="rounded-xl border border-purple-100 bg-[#F6F4FF] px-3 py-1.5 text-xs font-medium text-[#523596] transition-colors hover:border-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500"
                  >
                    {ui.tts.sampleEn}
                  </button>
                </div>
              </div>

              <textarea
                id="tts-input-textarea"
                rows={9}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={ui.tts.placeholder}
                className="w-full resize-y rounded-xl border border-purple-100 bg-[#F6F4FF]/65 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-purple-900/50 dark:bg-[#0C0A15] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#8B5CF6] dark:focus:bg-[#1E1933]"
              />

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

                {/* Primary Playback Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePlay}
                    disabled={status === 'unsupported' || text.trim().length === 0}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] transition-all hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{status === 'paused' ? ui.tts.resume : ui.tts.play}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePauseResume}
                    disabled={status !== 'speaking' && status !== 'paused'}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#F6F4FF] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-slate-200 dark:hover:bg-[#261E45]"
                  >
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{status === 'paused' ? ui.tts.resume : ui.tts.pause}</span>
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
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Collapsible Right Column Control Panel (380px / 68px Mini-Rail) */}
      <CollapsibleRightPanel
        ariaLabel={ui.tts.panelTitle}
        panelTitle={ui.tts.panelTitle}
        collapsedLabel={ui.tts.collapsedLabel}
        headerIcon={<Sliders className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400" aria-hidden="true" />}
        collapsed={rightPanelCollapsed}
        onToggleCollapse={onToggleRightPanel}
        railItems={[
          {
            id: 'voice-controls',
            label: ui.tts.controlsTitle,
            icon: <Sliders className="h-[17px] w-[17px]" aria-hidden="true" />,
          },
          {
            id: 'voice-status',
            label:
              status === 'speaking'
                ? ui.tts.statusSpeaking
                : status === 'paused'
                  ? ui.tts.statusPaused
                  : ui.tts.statusTitle,
            active: status === 'speaking',
            icon: <Volume2 className="h-[17px] w-[17px]" aria-hidden="true" />,
          },
        ]}
      >
        <div className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-6 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] dark:border-purple-900/40 dark:bg-[#1E1933] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]">
          <div className="mb-5 flex items-center gap-2 border-b border-purple-100/80 pb-4 dark:border-purple-900/40">
            <Sliders className="h-4 w-4 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {ui.tts.controlsTitle}
            </h2>
          </div>
          {controlsPanel}
        </div>
      </CollapsibleRightPanel>
    </div>
  );
}
