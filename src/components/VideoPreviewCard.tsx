import { useEffect, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Info,
  Maximize2,
  Play,
  VideoOff,
} from 'lucide-react';
import type { SampleMedia, VideoPreviewConfig } from '../types/playbook';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  buildGoogleDrivePreviewUrl,
  buildYouTubeNoCookieEmbedUrl,
  resolveSafeGoogleDriveViewUrl,
  resolveSafeYouTubeWatchUrl,
} from '../utils/mediaUrlValidation';

interface VideoPreviewCardProps {
  config: VideoPreviewConfig;
  onExpand?: () => void;
  expanded?: boolean;
}

function resolveSampleMedia(config: VideoPreviewConfig): SampleMedia {
  if (config.media) return config.media;
  if (config.thumbnailUrl) {
    return {
      type: 'storyboard',
      provenance: 'storyboard-concept',
      thumbnailUrl: config.thumbnailUrl,
      thumbnailAlt: config.thumbnailAlt,
      aspectRatio: config.aspectRatio,
      duration: config.duration ?? '',
      fps: config.fps ?? '',
      resolution: config.resolution ?? '',
      storyboard: config.storyboard,
    };
  }
  return {
    type: 'none',
    title: 'Sample video belum tersedia',
    provenance: 'unavailable',
    reason: 'Sample video belum tersedia untuk panduan ini.',
  };
}

export function VideoPreviewCard({
  config,
  onExpand,
  expanded = false,
}: VideoPreviewCardProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const media = resolveSampleMedia(config);

  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [embedActive, setEmbedActive] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Reset playback state when switching to a different video config
  useEffect(() => {
    setActiveFrameIndex(0);
    setEmbedActive(false);
    setImgError(false);
  }, [config]);

  const safeIndex = Math.min(
    activeFrameIndex,
    Math.max(0, config.storyboard.length - 1)
  );
  const activeFrame = config.storyboard[safeIndex];
  const isVertical = config.aspectRatio.includes('9:16');

  const stageSizeClass = expanded
    ? isVertical
      ? 'mx-auto aspect-[9/16] max-h-[62vh] w-auto'
      : 'aspect-video max-h-[62vh]'
    : media.type === 'youtube' && isVertical
      ? 'mx-auto aspect-[9/16] max-h-[380px] w-full max-w-[230px]'
      : 'aspect-video';

  const safeYouTubeEmbedUrl =
    media.type === 'youtube' ? buildYouTubeNoCookieEmbedUrl(media.videoId) : null;
  const safeYouTubeWatchUrl =
    media.type === 'youtube'
      ? resolveSafeYouTubeWatchUrl(media.videoId, media.url)
      : null;

  const safeGoogleDrivePreviewUrl =
    media.type === 'google-drive'
      ? buildGoogleDrivePreviewUrl(media.fileId)
      : null;
  const safeGoogleDriveViewUrl =
    media.type === 'google-drive'
      ? resolveSafeGoogleDriveViewUrl(media.fileId, media.url)
      : null;

  return (
    <div className="space-y-4">
      {/* Honest Provenance Strip */}
      {media.type === 'youtube' && (
        <div
          data-testid="video-provenance-banner"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-3 py-2 text-[11px] dark:border-purple-800/50 dark:bg-[#161229]"
        >
          <span className="inline-flex min-w-0 items-start gap-1.5 font-bold leading-snug text-[#523596] dark:text-purple-200">
            <Film className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <span>
              {media.sourceAuthor
                ? ui.video.externalAttribution(media.sourceAuthor)
                : ui.provenance[media.provenance]}
            </span>
          </span>
          {safeYouTubeWatchUrl && (
            <a
              href={safeYouTubeWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="youtube-fallback-link"
              className="inline-flex shrink-0 items-center gap-1 font-bold text-[#7C3AED] underline-offset-2 hover:underline dark:text-purple-300"
            >
              <span>{ui.video.watchOnYoutube}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {media.type === 'google-drive' && (
        <div
          data-testid="video-provenance-banner"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-3 py-2 text-[11px] dark:border-purple-800/50 dark:bg-[#161229]"
        >
          <span className="inline-flex min-w-0 items-start gap-1.5 font-bold leading-snug text-[#523596] dark:text-purple-200">
            <Film className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <span>{ui.provenance[media.provenance]}</span>
          </span>
          {safeGoogleDriveViewUrl && (
            <a
              href={safeGoogleDriveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="google-drive-fallback-link"
              className="inline-flex shrink-0 items-center gap-1 font-bold text-[#7C3AED] underline-offset-2 hover:underline dark:text-purple-300"
            >
              <span>{ui.video.openInGoogleDrive}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {media.type === 'storyboard' && (
        <div
          data-testid="storyboard-honest-badge"
          className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/80 px-3 py-2 text-[11px] text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200"
        >
          <ImageIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div className="min-w-0">
            <span className="font-bold">
              {lang === 'en'
                ? 'Storyboard (static image)'
                : 'Storyboard (gambar diam)'}
            </span>
            <span className="ml-1 opacity-90">— {ui.video.storyboardNotice}</span>
          </div>
        </div>
      )}

      {/* Main Media Stage */}
      {media.type === 'youtube' ? (
        <div
          data-testid="youtube-video-stage"
          className={`relative overflow-hidden rounded-xl border border-purple-200/90 bg-slate-950 shadow-sm dark:border-purple-800/50 ${stageSizeClass}`}
        >
          {embedActive && safeYouTubeEmbedUrl ? (
            <iframe
              src={safeYouTubeEmbedUrl}
              title={media.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full border-0"
            />
          ) : (
            <>
              {imgError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 p-6 text-center text-slate-300">
                  <Film className="h-8 w-8 text-purple-400" aria-hidden="true" />
                  <p className="text-xs">{media.title}</p>
                </div>
              ) : (
                <img
                  src={
                    media.thumbnailUrl ??
                    `https://i.ytimg.com/vi/${media.videoId}/hq2.jpg`
                  }
                  alt={media.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/45"
              />

              <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between text-[10px] font-medium text-white/95">
                <span className="rounded-lg bg-slate-950/75 px-2 py-0.5 font-mono tabular-nums backdrop-blur-xs">
                  {ui.video.ratioPrefix} {config.aspectRatio}
                </span>
                {config.duration && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2 py-0.5 font-mono tabular-nums backdrop-blur-xs">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {config.duration}
                  </span>
                )}
              </div>

              {/* REAL Play button: mounts actual YouTube iframe embed */}
              <button
                type="button"
                data-testid="play-youtube-embed"
                onClick={() => setEmbedActive(true)}
                aria-label={`${ui.video.playReference}: ${media.title}`}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#7C3AED] shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-slate-100">
                  {media.title}
                </p>
              </div>
            </>
          )}
        </div>
      ) : media.type === 'google-drive' ? (
        safeGoogleDrivePreviewUrl ? (
          <div
            data-testid="google-drive-video-stage"
            className={`relative w-full overflow-hidden rounded-xl border border-purple-200/90 bg-slate-950 shadow-sm dark:border-purple-800/50 ${
              expanded ? 'aspect-video max-h-[62vh]' : 'aspect-video'
            }`}
          >
            {embedActive ? (
              <iframe
                data-testid="google-drive-iframe"
                src={safeGoogleDrivePreviewUrl}
                title={media.title}
                loading="lazy"
                allow="fullscreen; encrypted-media"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full border-0"
              />
            ) : (
              <>
                {media.thumbnailUrl && !imgError ? (
                  <img
                    data-testid="google-drive-thumbnail"
                    src={media.thumbnailUrl}
                    alt={config.thumbnailAlt || media.title}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    data-testid="google-drive-thumbnail-fallback"
                    className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2E1A5E] via-[#1C1238] to-slate-950 p-6 text-center text-slate-200"
                  >
                    <Film className="h-9 w-9 text-purple-300" aria-hidden="true" />
                    <p className="text-xs font-semibold text-purple-100">
                      {media.title}
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/50"
                />

                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2 text-[10px] font-semibold text-white/95">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#523596]/90 px-2.5 py-0.5 backdrop-blur-xs">
                    <Film className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{ui.provenance[media.provenance]}</span>
                  </span>
                  <span className="rounded-lg bg-slate-950/75 px-2 py-0.5 font-mono tabular-nums backdrop-blur-xs">
                    {ui.video.ratioPrefix} {config.aspectRatio}
                  </span>
                </div>

                <button
                  type="button"
                  data-testid="play-google-drive-embed"
                  onClick={() => setEmbedActive(true)}
                  aria-label={`${ui.video.playReference}: ${media.title}`}
                  className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#7C3AED] shadow-[0_10px_28px_-4px_rgba(12,10,21,0.75)] ring-4 ring-[#7C3AED]/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </button>

                <div className="absolute inset-x-3 bottom-3 text-white">
                  <p
                    data-testid="google-drive-stage-title"
                    className="line-clamp-2 text-xs font-bold leading-snug text-white drop-shadow-xs sm:text-sm"
                  >
                    {media.title}
                  </p>
                </div>
              </>
            )}
          </div>
        ) : (
          <div
            data-testid="video-unavailable-stage"
            className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-purple-200 bg-[#F6F4FF]/80 p-6 text-center dark:border-purple-800/50 dark:bg-[#161229]"
          >
            <VideoOff className="h-5 w-5 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {ui.video.googleDriveInvalidFallback}
            </p>
          </div>
        )
      ) : media.type === 'video' ? (
        <div
          data-testid="native-video-stage"
          className={`relative overflow-hidden rounded-xl border border-purple-100/90 bg-slate-950 dark:border-purple-900/40 ${stageSizeClass}`}
        >
          <video
            controls
            playsInline
            poster={media.posterUrl}
            aria-label={media.title}
            className="h-full w-full object-contain"
          >
            <source src={media.src} />
          </video>
        </div>
      ) : media.type === 'storyboard' ? (
        /* Static Storyboard Image — STRICTLY ZERO FAKE PLAY BUTTON */
        <div
          data-testid="storyboard-static-stage"
          className={`relative overflow-hidden rounded-xl border border-purple-100/90 bg-slate-950 dark:border-purple-900/40 ${
            expanded ? 'aspect-video max-h-[62vh]' : 'aspect-video'
          }`}
        >
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 p-6 text-center text-slate-300">
              <ImageIcon className="h-8 w-8 text-purple-400" aria-hidden="true" />
              <p className="text-xs">{media.thumbnailAlt}</p>
            </div>
          ) : (
            <img
              src={media.thumbnailUrl}
              alt={`${media.thumbnailAlt} — ${activeFrame?.label ?? 'Storyboard'}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              style={{
                filter: activeFrame?.filterStyle,
                objectPosition: activeFrame?.objectPosition ?? '50% 50%',
              }}
              className="h-full w-full object-cover"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-slate-950/45"
          />

          <div className="absolute inset-x-3 top-3 flex items-center justify-between text-[11px] font-medium text-white/95">
            <span className="rounded-lg bg-slate-950/75 px-2.5 py-0.5 font-mono tabular-nums backdrop-blur-xs">
              {ui.video.ratioPrefix} {config.aspectRatio}
            </span>
            {config.duration && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-0.5 font-mono tabular-nums backdrop-blur-xs">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {config.duration}
              </span>
            )}
          </div>

          {activeFrame && (
            <div className="absolute inset-x-3 bottom-3 text-white">
              <div className="flex items-center justify-between gap-2 text-[11px] text-purple-200">
                <span className="font-semibold">{activeFrame.label}</span>
                <span className="font-mono tabular-nums">
                  {activeFrame.timecode}
                </span>
              </div>
              <p className="mt-0.5 line-clamp-2 text-xs text-slate-100/95">
                {activeFrame.cameraNote}
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Honest Unavailable State */
        <div
          data-testid="video-unavailable-stage"
          className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-purple-200 bg-[#F6F4FF]/80 p-6 text-center dark:border-purple-800/50 dark:bg-[#161229]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED] dark:bg-purple-900/40 dark:text-purple-300">
            <VideoOff className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-bold text-slate-800 dark:text-white">
            {ui.video.unavailableHeading}
          </p>
          <p className="max-w-xs text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            {media.reason}
          </p>
        </div>
      )}

      {/* Optional Note for External Reference Videos */}
      {media.type === 'youtube' && media.note && (
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
          <span>
            {lang === 'en'
              ? 'External reference video provided by the Owner as a narrative and visual style reference; not generated inside PolaAI.'
              : media.note}
          </span>
        </p>
      )}

      {media.type === 'google-drive' && (
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
          <span>{ui.video.googleDriveNote}</span>
        </p>
      )}

      {/* Video Metadata + Expand / Fallback */}
      {(config.resolution || config.fps || (onExpand && !expanded)) && (
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="truncate font-mono tabular-nums whitespace-nowrap">
            {[config.resolution?.replace(' (4K)', ''), config.fps]
              .filter(Boolean)
              .join(' · ')}
          </span>
          {onExpand && !expanded && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={ui.video.expand}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-2.5 py-1.5 text-[11px] font-medium text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/70 dark:border-purple-800/60 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-500"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.video.expand}</span>
            </button>
          )}
        </div>
      )}

      {/* Storyboard Scene Notes Selector */}
      {config.storyboard.length > 0 && (
        <div className="pt-1">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <span>{ui.video.storyboardFrames}</span>
            <span className="font-mono font-normal text-slate-500 tabular-nums dark:text-slate-400">
              {safeIndex + 1}/{config.storyboard.length}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {config.storyboard.map((frame, index) => {
              const isSelected = index === safeIndex;
              return (
                <button
                  key={`${frame.timecode}-${index}`}
                  type="button"
                  onClick={() => setActiveFrameIndex(index)}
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
          {activeFrame &&
            (media.type === 'youtube' ||
              media.type === 'google-drive' ||
              media.type === 'none') && (
            <div className="mt-2.5 rounded-xl border border-purple-100/80 bg-[#F6F4FF]/70 px-3 py-2 text-[11px] leading-relaxed text-slate-600 dark:border-purple-900/40 dark:bg-[#161229] dark:text-slate-300">
              <span className="font-bold text-[#523596] dark:text-purple-200">
                {activeFrame.label} ({activeFrame.timecode}):
              </span>{' '}
              {activeFrame.cameraNote}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
