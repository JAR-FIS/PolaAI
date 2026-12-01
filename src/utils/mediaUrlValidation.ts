/**
 * Strict origin & format validation for external embedded media URLs (WS-01).
 * Only explicitly allowlisted Google Drive and YouTube embed/view URLs are accepted.
 */

const GOOGLE_DRIVE_FILE_ID_REGEX = /^[A-Za-z0-9_-]{10,120}$/;
const YOUTUBE_VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

const ALLOWED_GOOGLE_DRIVE_ORIGINS = new Set(['https://drive.google.com']);
const ALLOWED_YOUTUBE_ORIGINS = new Set([
  'https://youtu.be',
  'https://www.youtube.com',
  'https://youtube.com',
  'https://www.youtube-nocookie.com',
]);

export function isValidGoogleDriveFileId(fileId: string): boolean {
  return GOOGLE_DRIVE_FILE_ID_REGEX.test(fileId.trim());
}

/**
 * Builds the canonical Google Drive iframe preview URL strictly from a validated file ID.
 * Returns null if the file ID fails validation.
 */
export function buildGoogleDrivePreviewUrl(fileId: string): string | null {
  const trimmed = fileId.trim();
  if (!isValidGoogleDriveFileId(trimmed)) {
    return null;
  }
  return `https://drive.google.com/file/d/${trimmed}/preview`;
}

/**
 * Builds or validates the canonical Google Drive view fallback URL.
 * Rejects any non-HTTPS or non-drive.google.com origin or mismatched file ID.
 */
export function resolveSafeGoogleDriveViewUrl(
  fileId: string,
  configuredUrl?: string
): string | null {
  const trimmedId = fileId.trim();
  if (!isValidGoogleDriveFileId(trimmedId)) {
    return null;
  }
  const canonical = `https://drive.google.com/file/d/${trimmedId}/view`;
  if (!configuredUrl) {
    return canonical;
  }
  try {
    const parsed = new URL(configuredUrl);
    if (
      parsed.protocol !== 'https:' ||
      !ALLOWED_GOOGLE_DRIVE_ORIGINS.has(parsed.origin)
    ) {
      return null;
    }
    const expectedPrefix = `/file/d/${trimmedId}/`;
    if (
      parsed.pathname !== `/file/d/${trimmedId}/view` &&
      !parsed.pathname.startsWith(expectedPrefix)
    ) {
      return null;
    }
    return canonical;
  } catch {
    return null;
  }
}

export function isValidYouTubeVideoId(videoId: string): boolean {
  return YOUTUBE_VIDEO_ID_REGEX.test(videoId.trim());
}

export function buildYouTubeNoCookieEmbedUrl(videoId: string): string | null {
  const trimmed = videoId.trim();
  if (!isValidYouTubeVideoId(trimmed)) {
    return null;
  }
  return `https://www.youtube-nocookie.com/embed/${trimmed}?autoplay=1&rel=0`;
}

export function resolveSafeYouTubeWatchUrl(
  videoId: string,
  configuredUrl?: string
): string | null {
  const trimmedId = videoId.trim();
  if (!isValidYouTubeVideoId(trimmedId)) {
    return null;
  }
  const canonical = `https://youtu.be/${trimmedId}`;
  if (!configuredUrl) {
    return canonical;
  }
  try {
    const parsed = new URL(configuredUrl);
    if (
      parsed.protocol !== 'https:' ||
      !ALLOWED_YOUTUBE_ORIGINS.has(parsed.origin)
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}
