import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import { BEGINNER_LEARNING_MODULES } from '../data/beginnerLearning';
import {
  TUTORIAL_VIDEO_LIST,
  TUTORIAL_VIDEO_REGISTRY,
  VIDEO_EN_LANGUAGE_NOTICE,
  VIDEO_ILLUSTRATION_NOTICE,
  resolveBeginnerModuleTutorialVideo,
  resolveGuideTutorialVideo,
} from './tutorialVideos';

test('Tutorial Video Registry: exact 3 official PolaAI videos, youtube-nocookie embeds, 9:16, 60s, non-viral UI labels, and sample catalog untouched', () => {
  assert.equal(TUTORIAL_VIDEO_LIST.length, 3);

  const v1 = TUTORIAL_VIDEO_REGISTRY['polaai-overview'];
  assert.equal(v1.youtubeId, 'p0S5p1YWr8M');
  assert.equal(v1.youtubeUrl, 'https://youtube.com/shorts/p0S5p1YWr8M');
  assert.equal(v1.label.id, 'Cara menggunakan PolaAI');
  assert.equal(v1.label.en, 'How to use PolaAI');

  const v2 = TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'];
  assert.equal(v2.youtubeId, '9fT0_-2muNg');
  assert.equal(v2.youtubeUrl, 'https://youtube.com/shorts/9fT0_-2muNg');
  assert.equal(v2.label.id, 'Tutorial Motion Graphic dengan Gemini Neon');
  assert.equal(v2.label.en, 'Motion Graphic Tutorial with Gemini Neon');

  const v3 = TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'];
  assert.equal(v3.youtubeId, '1O_Sf9r2lL4');
  assert.equal(v3.youtubeUrl, 'https://youtube.com/shorts/1O_Sf9r2lL4');
  assert.equal(v3.label.id, 'Cara bekerja dengan dua AI');
  assert.equal(v3.label.en, 'How to work with two AI tools');

  for (const video of TUTORIAL_VIDEO_LIST) {
    assert.equal(video.durationSeconds, 60);
    assert.equal(video.aspectRatio, '9:16');
    assert.equal(video.language, 'id');
    assert.ok(
      video.embedUrl.startsWith('https://www.youtube-nocookie.com/embed/'),
      `Embed URL for ${video.id} must use privacy-enhanced youtube-nocookie.com`
    );
    assert.equal(
      /autoplay=1/i.test(video.embedUrl),
      false,
      `Embed URL for ${video.id} must not autoplay`
    );
    assert.equal(
      /\bviral\b|\brahasia\b/i.test(video.label.id + ' ' + video.label.en),
      false,
      `UI label for ${video.id} must be descriptive, not viral hype`
    );
  }

  assert.ok(VIDEO_ILLUSTRATION_NOTICE.id.length > 20);
  assert.ok(VIDEO_ILLUSTRATION_NOTICE.en.length > 20);
  assert.ok(/Indonesian/i.test(VIDEO_EN_LANGUAGE_NOTICE));
  assert.equal(/subtitle/i.test(VIDEO_EN_LANGUAGE_NOTICE), false);

  // Protected scope: 56 guides & 69 samples untouched
  const allGuides = PLAYBOOK_CATEGORIES.flatMap((c) => c.guides);
  const totalSamples = allGuides.reduce((acc, g) => acc + g.samples.length, 0);
  assert.equal(allGuides.length, 56);
  assert.equal(totalSamples, 69);
});

test('Contextual Guide & Pathway Mapping: conservative mapping, Video 02 exclusive to Gemini Neon, max 1 video per active guide context', () => {
  // A. reels-promosi-produk 3 pathways
  const neon = resolveGuideTutorialVideo('reels-promosi-produk', 'google-gemini-neon');
  assert.ok(neon);
  assert.equal(neon.video.id, 'gemini-neon-workflow');
  assert.equal(neon.triggerLabel.id, 'Tonton tutorial Gemini Neon');

  const remotion = resolveGuideTutorialVideo('reels-promosi-produk', 'claude-code-remotion');
  assert.ok(remotion);
  assert.equal(remotion.video.id, 'two-ai-collaboration');
  assert.equal(remotion.triggerLabel.id, 'Tonton cara kerja dua AI');
  assert.ok(remotion.contextNote?.id.includes('bukan tutorial teknis Remotion'));

  const aiGen = resolveGuideTutorialVideo('reels-promosi-produk', 'ai-video-generator');
  assert.ok(aiGen);
  assert.equal(aiGen.video.id, 'two-ai-collaboration');
  assert.ok(aiGen.contextNote?.id.includes('bukan tutorial generator video spesifik'));

  // B. arsitektur-multi-role-vibe-coding
  const vibe = resolveGuideTutorialVideo('arsitektur-multi-role-vibe-coding');
  assert.ok(vibe);
  assert.equal(vibe.video.id, 'two-ai-collaboration');

  // C. jingle-brand-iklan
  const jingle = resolveGuideTutorialVideo('jingle-brand-iklan');
  assert.ok(jingle);
  assert.equal(jingle.video.id, 'two-ai-collaboration');
  assert.ok(jingle.contextNote?.id.includes('bukan tutorial teknis Suno'));

  // D. uiux-universal-website-aplikasi (verified multi-role AI Perencana + AI Pelaksana workflow)
  const uiux = resolveGuideTutorialVideo('uiux-universal-website-aplikasi');
  assert.ok(uiux);
  assert.equal(uiux.video.id, 'two-ai-collaboration');

  // E. All other 52 guides must NOT receive a tutorial video (no bulk mapping)
  const allowedGuideIds = new Set([
    'reels-promosi-produk',
    'arsitektur-multi-role-vibe-coding',
    'jingle-brand-iklan',
    'uiux-universal-website-aplikasi',
  ]);

  let unmappedGuidesChecked = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      if (allowedGuideIds.has(guide.id)) {
        // Also verify Video 02 NEVER leaks onto any non-gemini-neon pathway
        if (guide.id !== 'reels-promosi-produk') {
          const res = resolveGuideTutorialVideo(guide.id);
          assert.notEqual(res?.video.id, 'gemini-neon-workflow');
        }
        continue;
      }
      unmappedGuidesChecked += 1;
      assert.equal(
        resolveGuideTutorialVideo(guide.id),
        null,
        `Guide ${guide.id} must not be bulk-mapped to a tutorial video`
      );
      for (const pw of guide.pathways ?? []) {
        assert.equal(
          resolveGuideTutorialVideo(guide.id, pw.id),
          null,
          `Guide ${guide.id}/${pw.id} must not be bulk-mapped to a tutorial video`
        );
      }
    }
  }
  assert.equal(unmappedGuidesChecked, 52);
});

test('Learning Experience Mapping & Modal Architecture Guardrails: 5 modules preserved, Video 03 only on module 04, click-to-load modal', () => {
  assert.equal(BEGINNER_LEARNING_MODULES.length, 5);

  for (const mod of BEGINNER_LEARNING_MODULES) {
    const res = resolveBeginnerModuleTutorialVideo(mod.id);
    if (mod.id === 'belajar-04-bekerja-sama-dengan-ai') {
      assert.ok(res);
      assert.equal(res.video.id, 'two-ai-collaboration');
    } else {
      assert.equal(res, null, `Module ${mod.id} should not map to Video 03`);
    }
  }

  // Modal renders iframe only when open === true (click-to-load guardrail)
  const modalSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2VideoTutorialModal.tsx'),
    'utf8'
  );
  assert.ok(modalSrc.includes('if (!open || !video) return null;'));
  assert.ok(modalSrc.includes('aspect-[9/16]'));
  assert.ok(modalSrc.includes('v2-video-youtube-fallback'));
  assert.ok(modalSrc.includes("event.key === 'Escape'"));
  assert.ok(modalSrc.includes('previousFocusRef.current?.focus()'));
});
