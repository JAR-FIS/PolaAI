import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleDrivePreviewUrl,
  buildYouTubeNoCookieEmbedUrl,
  isValidGoogleDriveFileId,
  resolveSafeGoogleDriveViewUrl,
  resolveSafeYouTubeWatchUrl,
} from './mediaUrlValidation';

test('WS-01 Google Drive URL validation accepts canonical file ID and rejects untrusted origins/payloads', () => {
  const fileId = '18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q';
  const originalUrl = `https://drive.google.com/file/d/${fileId}/view`;

  assert.equal(isValidGoogleDriveFileId(fileId), true);
  assert.equal(
    buildGoogleDrivePreviewUrl(fileId),
    `https://drive.google.com/file/d/${fileId}/preview`
  );
  assert.equal(resolveSafeGoogleDriveViewUrl(fileId, originalUrl), originalUrl);

  // Reject path traversal, javascript:, or non-Google Drive origins
  assert.equal(isValidGoogleDriveFileId('../etc/passwd'), false);
  assert.equal(buildGoogleDrivePreviewUrl('abc?evil=1'), null);
  assert.equal(
    resolveSafeGoogleDriveViewUrl(fileId, 'https://evil.example/file/d/18_nhPJxQVFM0OXohIb_DN6Wsvllg2a0Q/view'),
    null
  );
  assert.equal(
    resolveSafeGoogleDriveViewUrl(fileId, 'javascript:alert(1)'),
    null
  );
  assert.equal(
    resolveSafeGoogleDriveViewUrl(fileId, 'https://drive.google.com/file/d/DIFFERENT_ID_12345/view'),
    null
  );
});

test('WS-01 YouTube URL validation preserves existing samples and rejects invalid IDs/origins', () => {
  assert.equal(
    buildYouTubeNoCookieEmbedUrl('77e86hLOzbc'),
    'https://www.youtube-nocookie.com/embed/77e86hLOzbc?autoplay=1&rel=0'
  );
  assert.equal(
    resolveSafeYouTubeWatchUrl('77e86hLOzbc', 'https://youtu.be/77e86hLOzbc'),
    'https://youtu.be/77e86hLOzbc'
  );
  assert.equal(buildYouTubeNoCookieEmbedUrl('invalid'), null);
  assert.equal(
    resolveSafeYouTubeWatchUrl('77e86hLOzbc', 'https://malicious.example/watch?v=77e86hLOzbc'),
    null
  );
});
