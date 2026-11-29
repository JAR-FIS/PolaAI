import { useState } from 'react';
import { Clock, Film, Maximize2, Pause, Play } from 'lucide-react';
import type { VideoPreviewConfig } from '../types/playbook';

interface VideoPreviewCardProps {
  config: VideoPreviewConfig;
  onExpand?: () => void;
  expanded?: boolean;
}

export function VideoPreviewCard({
  config,
  onExpand,
  expanded = false,
}: VideoPreviewCardProps) {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [imgError, setImgError] = useState(false);

  const safeIndex = Math.min(activeFrameIndex, config.storyboard.length - 1);
  const activeFrame = config.storyboard[safeIndex];

  const handleTogglePlay = () => {
    setIsPlayingPreview((prev) => {
      const next = !prev;
      if (next) {
        setActiveFrameIndex((idx) => (idx + 1) % config.storyboard.length);
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {/* Main Video Stage */}
      <div
        className={`relative overflow-hidden rounded-xl border border-purple-100/90 bg-slate-950 dark:border-purple-900/40 ${
          expanded ? 'aspect-video max-h-[62vh]' : 'aspect-video'
        }`}
      >
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 p-6 text-center text-slate-300">
            <Film className="h-8 w-8 text-purple-400" aria-hidden="true" />
            <p className="text-xs">{config.thumbnailAlt}</p>
          </div>
        ) : (
          <img
            src={config.thumbnailUrl}
            alt={`${config.thumbnailAlt} — ${activeFrame?.label ?? 'Preview'}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{
              filter: activeFrame?.filterStyle,
              objectPosition: activeFrame?.objectPosition ?? '50% 50%',
              transform: isPlayingPreview ? 'scale(1.04)' : 'scale(1)',
            }}
            className="h-full w-full object-cover transition-transform duration-300"
          />
        )}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/40"
        />

        {/* Top Spec Strip */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between text-[11px] font-medium text-white/95">
          <span className="rounded-lg bg-slate-950/75 px-2.5 py-0.5 font-mono tabular-nums backdrop-blur-xs">
            Rasio {config.aspectRatio}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-0.5 font-mono tabular-nums backdrop-blur-xs">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {config.duration}
          </span>
        </div>

        {/* Center Play / Next Frame Button */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={
            isPlayingPreview
              ? 'Jeda pratinjau storyboard'
              : 'Putar adegan storyboard berikutnya'
          }
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#7C3AED] shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPlayingPreview ? (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          )}
        </button>

        {/* Bottom Active Scene Caption */}
        {activeFrame && (
          <div className="absolute inset-x-3 bottom-3 text-white">
            <div className="flex items-center justify-between gap-2 text-[11px] text-purple-200">
              <span className="font-semibold">{activeFrame.label}</span>
              <span className="font-mono tabular-nums">{activeFrame.timecode}</span>
            </div>
            <p className="mt-0.5 line-clamp-2 text-xs text-slate-100/95">
              {activeFrame.cameraNote}
            </p>
          </div>
        )}
      </div>

      {/* Video Metadata + Expand Button */}
      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="truncate font-mono tabular-nums whitespace-nowrap">
          {config.resolution.replace(' (4K)', '')} · {config.fps}
        </span>
        {onExpand && !expanded && (
          <button
            type="button"
            onClick={onExpand}
            aria-label="Perbesar pratinjau visual"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-2.5 py-1.5 text-[11px] font-medium text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/70 dark:border-purple-800/60 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-500"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Perbesar</span>
          </button>
        )}
      </div>

      {/* Storyboard Frame Selector */}
      <div className="pt-1">
        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          <span>Frame Storyboard</span>
          <span className="font-mono font-normal text-slate-500 tabular-nums dark:text-slate-400">
            {safeIndex + 1}/{config.storyboard.length}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {config.storyboard.map((frame, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={frame.timecode}
                type="button"
                onClick={() => {
                  setActiveFrameIndex(index);
                  setIsPlayingPreview(false);
                }}
                aria-pressed={isSelected}
                className={`rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  isSelected
                    ? 'border-[#7C3AED] bg-[#F6F4FF] text-[#523596] shadow-xs dark:border-[#8B5CF6] dark:bg-[#261E45] dark:text-purple-200'
                    : 'border-purple-100/80 bg-[#F6F4FF]/45 text-slate-700 hover:border-purple-200 hover:bg-[#F6F4FF] dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300 dark:hover:border-purple-700/60'
                }`}
              >
                <div className="font-mono text-[10px] opacity-75 tabular-nums">
                  {frame.timecode}
                </div>
                <div className="mt-0.5 truncate text-xs font-semibold">
                  {frame.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
