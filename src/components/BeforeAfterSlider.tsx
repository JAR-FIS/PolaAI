import { useCallback, useId, useRef, useState } from 'react';
import { Image as ImageIcon, Maximize2, MoveHorizontal } from 'lucide-react';
import type { BeforeAfterConfig } from '../types/playbook';
import { useLanguage } from '../i18n/LanguageContext';
import { translateBeforeAfterLabel } from '../i18n/catalogTranslationsEn';
import { translateIndonesianProseToEn } from '../i18n/promptTranslationsEn';

interface BeforeAfterSliderProps {
  config: BeforeAfterConfig;
  onExpand?: () => void;
  expanded?: boolean;
}

export function BeforeAfterSlider({
  config,
  onExpand,
  expanded = false,
}: BeforeAfterSliderProps) {
  const { lang } = useLanguage();
  const [position, setPosition] = useState(50);
  const [imgError, setImgError] = useState(false);
  const rangeId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const beforeLabel = translateBeforeAfterLabel(config.beforeLabel, lang);
  const afterLabel = translateBeforeAfterLabel(config.afterLabel, lang);
  const beforeCaption =
    lang === 'en'
      ? translateIndonesianProseToEn(config.beforeCaption)
      : config.beforeCaption;
  const afterCaption =
    lang === 'en'
      ? translateIndonesianProseToEn(config.afterCaption)
      : config.afterCaption;
  const imageAlt =
    lang === 'en'
      ? translateIndonesianProseToEn(config.imageAlt)
      : config.imageAlt;

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, Math.round(rawPct)));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic or unsupported touch events
    }
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    draggingRef.current = true;
    updatePositionFromClientX(touch.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    updatePositionFromClientX(touch.clientX);
  };

  const handleTouchEnd = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        data-testid="before-after-stage"
        className={`relative w-full select-none overflow-hidden rounded-xl border border-purple-100/90 bg-slate-100 touch-none cursor-ew-resize dark:border-purple-900/40 dark:bg-slate-900 ${
          expanded ? 'aspect-[4/3] max-h-[68vh]' : 'aspect-[4/3]'
        }`}
      >
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-purple-50 to-slate-100 p-6 text-center dark:from-purple-950/40 dark:to-slate-900">
            <ImageIcon className="h-8 w-8 text-[#7C3AED]" aria-hidden="true" />
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {imageAlt}
            </p>
          </div>
        ) : (
          <>
            {/* After Layer (Full Right / Base) */}
            <img
              src={config.imageUrl}
              alt={`${imageAlt} — ${afterLabel}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              draggable={false}
              style={{
                filter: config.afterFilter,
                transform: config.afterTransform,
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Before Layer (Clipped Left Side) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={config.imageUrl}
                alt={`${imageAlt} — ${beforeLabel}`}
                referrerPolicy="no-referrer"
                draggable={false}
                style={{
                  filter: config.beforeFilter,
                  transform: config.beforeTransform,
                }}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Compact single-line Before / After overlay pills */}
            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[11px] font-bold">
              <span className="whitespace-nowrap rounded-full bg-slate-950/75 px-3 py-1 text-white backdrop-blur-xs">
                {lang === 'en' ? 'Before' : 'Sebelum'}
              </span>
              <span className="whitespace-nowrap rounded-full bg-[#7C3AED]/95 px-3 py-1 text-white backdrop-blur-xs">
                {lang === 'en' ? 'After' : 'Sesudah'}
              </span>
            </div>

            {/* Divider Line + Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#7C3AED] text-white shadow-md">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Accessible keyboard & fine-tune range control + expand */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-nowrap sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <label
            htmlFor={rangeId}
            className="text-[11px] font-medium text-slate-500 whitespace-nowrap tabular-nums dark:text-slate-400"
          >
            {lang === 'en' ? `Slide (${position}%)` : `Geser (${position}%)`}
          </label>
          <input
            id={rangeId}
            type="range"
            min={5}
            max={95}
            value={position}
            aria-label={
              lang === 'en'
                ? 'Before and After comparison slider'
                : 'Slider perbandingan Sebelum dan Sesudah'
            }
            onChange={(e) => setPosition(Number(e.target.value))}
            className="h-1.5 w-full min-w-[80px] cursor-pointer accent-[#7C3AED] dark:accent-[#8B5CF6]"
          />
        </div>

        {onExpand && !expanded && (
          <button
            type="button"
            onClick={onExpand}
            aria-label={
              lang === 'en'
                ? 'Expand comparison preview'
                : 'Perbesar pratinjau perbandingan'
            }
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-2.5 py-1.5 text-[11px] font-semibold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/70 dark:border-purple-800/60 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-500"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'Expand' : 'Perbesar'}</span>
          </button>
        )}
      </div>

      {/* Concise comparison notes */}
      <div className="grid grid-cols-1 gap-2.5 text-[11px] leading-relaxed sm:grid-cols-2 sm:gap-3">
        <div className="rounded-xl bg-[#F6F4FF]/65 p-3 dark:bg-[#161229]">
          <div className="font-semibold text-slate-700 dark:text-slate-200">
            {beforeLabel}
          </div>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            {beforeCaption}
          </p>
        </div>
        <div className="rounded-xl bg-[#F6F4FF] p-3 ring-1 ring-purple-100 dark:bg-[#231C42] dark:ring-purple-800/40">
          <div className="font-semibold text-[#523596] dark:text-purple-200">
            {afterLabel}
          </div>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            {afterCaption}
          </p>
        </div>
      </div>
    </div>
  );
}
