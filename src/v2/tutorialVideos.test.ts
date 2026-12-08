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
  formatTutorialVideoPosition,
  getNextTutorialVideo,
  getPreviousTutorialVideo,
  getTutorialVideoIndex,
  resolveBeginnerModuleTutorialVideo,
  resolveGuideHeaderTutorialVideo,
  resolveGuideTutorialVideo,
  type TutorialVideoId,
} from './tutorialVideos';

const EXPECTED_NEW_VIDEOS: Array<{
  id: TutorialVideoId;
  code: string;
  youtubeId: string;
  youtubeUrl: string;
  originalTitle: string;
  labelId: string;
  labelEn: string;
  ctaId: string;
  ctaEn: string;
  subCategoryId: string;
  guideId: string;
}> = [
  {
    id: 'jingle-brand-tutorial',
    code: 'VIDEO 04',
    youtubeId: 'UlqYqDf4PHc',
    youtubeUrl: 'https://youtube.com/shorts/UlqYqDf4PHc?feature=share',
    originalTitle: 'Bikin Lagu Jingle Iklan untuk Brand Sendiri Pakai AI (2 Tahap)',
    labelId: 'Cara membuat jingle brand',
    labelEn: 'How to create a brand jingle',
    ctaId: 'Mulai buat jingle',
    ctaEn: 'Start creating a jingle',
    subCategoryId: 'jingle-musik',
    guideId: 'jingle-brand-iklan',
  },
  {
    id: 'content-calendar-tutorial',
    code: 'VIDEO 05',
    youtubeId: 'ZrjcWHXEysM',
    youtubeUrl: 'https://youtube.com/shorts/ZrjcWHXEysM?feature=share',
    originalTitle: 'Bingung Mau Posting Apa? Susun Kalender Konten 30 Hari Pakai AI!',
    labelId: 'Membuat kalender konten 30 hari',
    labelEn: 'Create a 30-day content calendar',
    ctaId: 'Susun kalender konten',
    ctaEn: 'Create a content calendar',
    subCategoryId: 'bank-content',
    guideId: 'kalender-konten-30-hari',
  },
  {
    id: 'teaching-module-tutorial',
    code: 'VIDEO 06',
    youtubeId: 'ZE_HB4m-W_o',
    youtubeUrl: 'https://youtube.com/shorts/ZE_HB4m-W_o?feature=share',
    originalTitle: 'Cara Guru Menyiapkan Draf Modul Ajar & Bank Soal HOTS dengan Bantuan AI!',
    labelId: 'Membuat modul ajar dan bank soal',
    labelEn: 'Create teaching modules and question banks',
    ctaId: 'Buat materi ajar',
    ctaEn: 'Create teaching materials',
    subCategoryId: 'asisten-guru',
    guideId: 'modul-ajar-bank-soal-hots',
  },
  {
    id: 'business-margin-tutorial',
    code: 'VIDEO 07',
    youtubeId: '0PLedWROKik',
    youtubeUrl: 'https://youtube.com/shorts/0PLedWROKik?feature=share',
    originalTitle: 'Bingung Menentukan Harga Jual? Hitung HPP & Margin Untung Pakai AI!',
    labelId: 'Menghitung HPP dan margin bisnis',
    labelEn: 'Calculate product costs and profit margins',
    ctaId: 'Hitung HPP & margin',
    ctaEn: 'Calculate costs and margins',
    subCategoryId: 'tugas-harian-excel',
    guideId: 'kalkulator-hpp-margin-bisnis',
  },
  {
    id: 'multi-role-vibe-coding-tutorial',
    code: 'VIDEO 08',
    youtubeId: 'QtFXQZ7St2A',
    youtubeUrl: 'https://youtube.com/shorts/QtFXQZ7St2A?feature=share',
    originalTitle: 'Dari Ide Sampai Jadi Prototipe Aplikasi dengan AI (Workflow Multi-Role Vibe Coding)',
    labelId: 'Membuat prototipe aplikasi dengan AI',
    labelEn: 'Build an app prototype with AI',
    ctaId: 'Mulai rancang aplikasi',
    ctaEn: 'Start planning an app',
    subCategoryId: 'vibe-coding-fullstack',
    guideId: 'arsitektur-multi-role-vibe-coding',
  },
  {
    id: 'uiux-redesign-tutorial',
    code: 'VIDEO 09',
    youtubeId: 'fWNVfXG5psw',
    youtubeUrl: 'https://youtube.com/shorts/fWNVfXG5psw?feature=share',
    originalTitle: 'Website Kurang Menarik? Audit & Redesign Tampilannya Pakai AI!',
    labelId: 'Audit dan redesign UI/UX dengan AI',
    labelEn: 'Audit and redesign UI/UX with AI',
    ctaId: 'Mulai redesign',
    ctaEn: 'Start redesigning',
    subCategoryId: 'uiux-design-upgrade',
    guideId: 'uiux-universal-website-aplikasi',
  },
  {
    id: 'cinematic-product-video-tutorial',
    code: 'VIDEO 10',
    youtubeId: 'iKyykb6059A',
    youtubeUrl: 'https://youtube.com/shorts/iKyykb6059A?feature=share',
    originalTitle: 'Bikin Video Iklan Produk Sinematik dengan Google Flow & AI (Alur Planning-First)!',
    labelId: 'Membuat video iklan sinematik',
    labelEn: 'Create cinematic product ads',
    ctaId: 'Rancang video iklan',
    ctaEn: 'Plan a video advertisement',
    subCategoryId: 'video-cinematic',
    guideId: 'iklan-sinematik-produk',
  },
  {
    id: 'product-photo-retouch-tutorial',
    code: 'VIDEO 11',
    youtubeId: '347W2fQWJXA',
    youtubeUrl: 'https://youtube.com/shorts/347W2fQWJXA?feature=share',
    originalTitle: 'Modal Foto HP, Bikin Foto Produk ala Studio Tanpa Ubah Kemasan!',
    labelId: 'Edit foto produk ala studio',
    labelEn: 'Studio-style product photo editing',
    ctaId: 'Mulai edit foto produk',
    ctaEn: 'Start editing product photos',
    subCategoryId: 'edit-photo',
    guideId: 'retouch-katalog-kopi',
  },
  {
    id: 'educational-carousel-tutorial',
    code: 'VIDEO 12',
    youtubeId: 'NwrBQR6Hvek',
    youtubeUrl: 'https://youtube.com/shorts/NwrBQR6Hvek?feature=share',
    originalTitle: 'Ubah Satu Ide Jadi 7 Slide Konten Carousel Instagram dengan AI!',
    labelId: 'Membuat carousel Instagram 7 slide',
    labelEn: 'Create a seven-slide Instagram carousel',
    ctaId: 'Buat konten carousel',
    ctaEn: 'Create carousel content',
    subCategoryId: 'poster-carousel',
    guideId: 'carousel-edukasi-7-slide',
  },
  {
    id: 'youtube-thumbnail-tutorial',
    code: 'VIDEO 13',
    youtubeId: 'HVrUKjA0DfM',
    youtubeUrl: 'https://youtube.com/shorts/HVrUKjA0DfM?feature=share',
    originalTitle: 'Bikin Konsep Thumbnail YouTube yang Jelas & Kebaca di HP Pakai AI!',
    labelId: 'Membuat konsep thumbnail YouTube',
    labelEn: 'Create YouTube thumbnail concepts',
    ctaId: 'Rancang thumbnail',
    ctaEn: 'Design a thumbnail',
    subCategoryId: 'thumbnail-youtube',
    guideId: 'thumbnail-youtube-berbasis-tujuan',
  },
];

test('Tutorial Video Registry: exact 13 official PolaAI videos, unique YouTube IDs, youtube-nocookie embeds, honest nullable duration, and protected catalog untouched', () => {
  assert.equal(TUTORIAL_VIDEO_LIST.length, 13);
  assert.equal(Object.keys(TUTORIAL_VIDEO_REGISTRY).length, 13);

  // Zero duplicate internal IDs, codes, or YouTube IDs
  assert.equal(new Set(TUTORIAL_VIDEO_LIST.map((v) => v.id)).size, 13);
  assert.equal(new Set(TUTORIAL_VIDEO_LIST.map((v) => v.code)).size, 13);
  assert.equal(new Set(TUTORIAL_VIDEO_LIST.map((v) => v.youtubeId)).size, 13);

  // Existing VIDEO 01–03 untouched
  const v1 = TUTORIAL_VIDEO_REGISTRY['polaai-overview'];
  assert.equal(v1.code, 'VIDEO 01');
  assert.equal(v1.youtubeId, 'p0S5p1YWr8M');
  assert.equal(v1.youtubeUrl, 'https://youtube.com/shorts/p0S5p1YWr8M');
  assert.equal(v1.label.id, 'Cara menggunakan PolaAI');
  assert.equal(v1.label.en, 'How to use PolaAI');
  assert.equal(v1.durationSeconds, 60);
  assert.equal(v1.durationLabel?.id, '1 menit');
  assert.equal(v1.durationLabel?.en, '1 min');

  const v2 = TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'];
  assert.equal(v2.code, 'VIDEO 02');
  assert.equal(v2.youtubeId, '9fT0_-2muNg');
  assert.equal(v2.youtubeUrl, 'https://youtube.com/shorts/9fT0_-2muNg');
  assert.equal(v2.label.id, 'Tutorial Motion Graphic dengan Gemini Neon');
  assert.equal(v2.label.en, 'Motion Graphic Tutorial with Gemini Neon');
  assert.equal(v2.durationSeconds, 60);

  const v3 = TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'];
  assert.equal(v3.code, 'VIDEO 03');
  assert.equal(v3.youtubeId, '1O_Sf9r2lL4');
  assert.equal(v3.youtubeUrl, 'https://youtube.com/shorts/1O_Sf9r2lL4');
  assert.equal(v3.label.id, 'Cara bekerja dengan dua AI');
  assert.equal(v3.label.en, 'How to work with two AI tools');
  assert.equal(v3.durationSeconds, 60);

  // New VIDEO 04–13 exact specs & honest nullable duration metadata
  for (const spec of EXPECTED_NEW_VIDEOS) {
    const entry = TUTORIAL_VIDEO_REGISTRY[spec.id];
    assert.ok(entry, `Missing registry entry for ${spec.id}`);
    assert.equal(entry.code, spec.code);
    assert.equal(entry.youtubeId, spec.youtubeId);
    assert.equal(entry.youtubeUrl, spec.youtubeUrl);
    assert.equal(entry.originalTitle, spec.originalTitle);
    assert.equal(entry.label.id, spec.labelId);
    assert.equal(entry.label.en, spec.labelEn);
    assert.equal(
      entry.durationSeconds,
      null,
      `${spec.code} must use null durationSeconds when unverified`
    );
    assert.equal(
      entry.durationLabel,
      null,
      `${spec.code} must use null durationLabel when unverified`
    );
  }

  // Global guardrails for all 13 videos
  for (const video of TUTORIAL_VIDEO_LIST) {
    assert.equal(video.aspectRatio, '9:16');
    assert.equal(video.language, 'id');
    assert.ok(video.description.id.trim().length >= 30);
    assert.ok(video.description.en.trim().length >= 30);
    assert.ok(
      video.embedUrl.startsWith(
        `https://www.youtube-nocookie.com/embed/${video.youtubeId}`
      ),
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

  // Protected scope: 58 guides, 178 Master Prompts, 69 samples untouched
  const allGuides = PLAYBOOK_CATEGORIES.flatMap((c) => c.guides);
  const totalPrompts = allGuides.reduce((acc, g) => acc + g.prompts.length, 0);
  const totalSamples = allGuides.reduce((acc, g) => acc + g.samples.length, 0);
  assert.equal(allGuides.length, 58);
  assert.equal(totalPrompts, 178);
  assert.equal(totalSamples, 69);
});

test('Contextual Guide & Pathway Mapping: Priority A -> B -> C -> D across all 58 guides, zero bulk category mapping', () => {
  // Priority A & C: reels-promosi-produk 3 pathways
  const neon = resolveGuideTutorialVideo(
    'reels-promosi-produk',
    'google-gemini-neon'
  );
  assert.ok(neon);
  assert.equal(neon.video.id, 'gemini-neon-workflow');
  assert.equal(neon.triggerLabel.id, 'Tonton tutorial Gemini Neon');

  const remotion = resolveGuideTutorialVideo(
    'reels-promosi-produk',
    'claude-code-remotion'
  );
  assert.ok(remotion);
  assert.equal(remotion.video.id, 'two-ai-collaboration');
  assert.equal(remotion.triggerLabel.id, 'Tonton cara kerja dua AI');
  assert.ok(remotion.contextNote?.id.includes('bukan tutorial teknis Remotion'));

  const aiGen = resolveGuideTutorialVideo(
    'reels-promosi-produk',
    'ai-video-generator'
  );
  assert.ok(aiGen);
  assert.equal(aiGen.video.id, 'two-ai-collaboration');
  assert.ok(
    aiGen.contextNote?.id.includes('bukan tutorial generator video spesifik')
  );

  // Priority B: All 10 specific destination playbooks map directly to VIDEO 04..13
  // (explicitly replacing generic VIDEO 03 on jingle-brand-iklan, arsitektur-multi-role-vibe-coding, uiux-universal-website-aplikasi)
  for (const spec of EXPECTED_NEW_VIDEOS) {
    const resolved = resolveGuideTutorialVideo(spec.guideId);
    assert.ok(resolved, `Guide ${spec.guideId} must resolve to ${spec.id}`);
    assert.equal(resolved.video.id, spec.id);
    assert.equal(resolved.triggerLabel.id, spec.labelId);
    assert.equal(resolved.triggerLabel.en, spec.labelEn);

    const headerRes = resolveGuideHeaderTutorialVideo(spec.guideId);
    assert.equal(headerRes.video.id, spec.id);
    assert.equal(headerRes.isGeneralFallback, false);
    assert.equal(headerRes.categoryBadge, null);
  }

  // Priority D: Remaining 47 guides must NOT receive specific tutorial mapping (no bulk category mapping)
  const specificGuideIds = new Set<string>([
    'reels-promosi-produk',
    ...EXPECTED_NEW_VIDEOS.map((spec) => spec.guideId),
  ]);
  assert.equal(specificGuideIds.size, 11);

  let fallbackGuidesChecked = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      if (specificGuideIds.has(guide.id)) {
        // Verify Video 02 NEVER leaks onto any non-motion-graphic guide
        if (guide.id !== 'reels-promosi-produk') {
          const res = resolveGuideTutorialVideo(guide.id);
          assert.notEqual(res?.video.id, 'gemini-neon-workflow');
        }
        continue;
      }

      fallbackGuidesChecked += 1;
      assert.equal(
        resolveGuideTutorialVideo(guide.id),
        null,
        `Guide ${guide.id} (category ${cat.id}) must NOT be bulk-mapped to a specific tutorial video`
      );
      for (const pw of guide.pathways ?? []) {
        assert.equal(
          resolveGuideTutorialVideo(guide.id, pw.id),
          null,
          `Guide ${guide.id}/${pw.id} must NOT be bulk-mapped to a specific tutorial video`
        );
      }

      const headerFallback = resolveGuideHeaderTutorialVideo(guide.id);
      assert.equal(headerFallback.video.id, 'polaai-overview');
      assert.equal(headerFallback.isGeneralFallback, true);
      assert.equal(headerFallback.categoryBadge?.id, 'Tutorial umum');
      assert.equal(headerFallback.categoryBadge?.en, 'General tutorial');
    }
  }
  assert.equal(fallbackGuidesChecked, 47);
});

test('Learning Experience Mapping & Modal/App Guardrails: 5 modules preserved, click-to-load modal, dynamic counts, nullable duration safe, same-guide state preservation', () => {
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
  assert.ok(modalSrc.includes('key={activeVideo.youtubeId}'));
  assert.ok(modalSrc.includes('skipRestoreFocusRef.current = true'));
  assert.ok(modalSrc.includes("event.key === 'Tab'"));
  assert.ok(modalSrc.includes('TUTORIAL_VIDEO_LIST.length'));
  assert.ok(modalSrc.includes("activeVideo.cta.kind === 'open-guide'"));
  assert.ok(modalSrc.includes("activeVideo.cta.kind === 'open-guide-pathway'"));
  assert.ok(modalSrc.includes('data-testid="v2-video-duration-badge"'));
  assert.equal(
    /dari 3\b|of 3\b|dari 13\b|of 13\b/.test(modalSrc),
    false,
    'Modal must compute total video count dynamically instead of hardcoding 3 or 13'
  );
  assert.equal(
    modalSrc.includes('Video tidak muncul di browser?'),
    false,
    'Redundant helper question should stay removed from simplified modal footer'
  );

  // App.tsx preserves same-guide state on CTA click and supports optional pathwayId
  const appSrc = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('openGuide: handleOpenGuideFromTutorial'));
  assert.ok(appSrc.includes('isAlreadyOnTargetGuide'));
  assert.ok(appSrc.includes('setGuideStageFocusRequest'));
});

test('Tutorial Video Navigation: fixed 01 -> 13 order, non-looping Previous/Next traversal, and dynamic ID/EN position indicator', () => {
  const expectedYoutubeIds = [
    'p0S5p1YWr8M',
    '9fT0_-2muNg',
    '1O_Sf9r2lL4',
    'UlqYqDf4PHc',
    'ZrjcWHXEysM',
    'ZE_HB4m-W_o',
    '0PLedWROKik',
    'QtFXQZ7St2A',
    'fWNVfXG5psw',
    'iKyykb6059A',
    '347W2fQWJXA',
    'NwrBQR6Hvek',
    'HVrUKjA0DfM',
  ];
  assert.deepEqual(
    TUTORIAL_VIDEO_LIST.map((v) => v.youtubeId),
    expectedYoutubeIds
  );

  // Non-looping start & end boundaries
  assert.equal(getTutorialVideoIndex('polaai-overview'), 0);
  assert.equal(getTutorialVideoIndex('youtube-thumbnail-tutorial'), 12);
  assert.equal(getPreviousTutorialVideo('polaai-overview'), null);
  assert.equal(getNextTutorialVideo('youtube-thumbnail-tutorial'), null);

  // Forward traversal 0 -> 12 visits all 13 videos in exact order
  const visitedForward: TutorialVideoId[] = [];
  let cursor = TUTORIAL_VIDEO_LIST[0];
  while (cursor) {
    visitedForward.push(cursor.id);
    const next = getNextTutorialVideo(cursor.id);
    if (!next) break;
    cursor = next;
  }
  assert.deepEqual(
    visitedForward,
    TUTORIAL_VIDEO_LIST.map((v) => v.id)
  );

  // Backward traversal 12 -> 0 reverses cleanly
  const visitedBackward: TutorialVideoId[] = [];
  cursor = TUTORIAL_VIDEO_LIST[TUTORIAL_VIDEO_LIST.length - 1];
  while (cursor) {
    visitedBackward.push(cursor.id);
    const prev = getPreviousTutorialVideo(cursor.id);
    if (!prev) break;
    cursor = prev;
  }
  assert.deepEqual(
    visitedBackward,
    [...TUTORIAL_VIDEO_LIST].reverse().map((v) => v.id)
  );

  // Dynamic position indicator formatting for 13 videos in ID & EN
  const total = TUTORIAL_VIDEO_LIST.length;
  assert.equal(formatTutorialVideoPosition(0, total, 'id'), '1 dari 13');
  assert.equal(formatTutorialVideoPosition(3, total, 'id'), '4 dari 13');
  assert.equal(formatTutorialVideoPosition(7, total, 'id'), '8 dari 13');
  assert.equal(formatTutorialVideoPosition(12, total, 'id'), '13 dari 13');
  assert.equal(formatTutorialVideoPosition(0, total, 'en'), '1 of 13');
  assert.equal(formatTutorialVideoPosition(12, total, 'en'), '13 of 13');
});

test('Tutorial Video Contextual CTA Mapping: all 13 CTAs have exact ID/EN labels, valid destinations in playbooks.ts, and zero fabricated pathways', () => {
  const v1 = TUTORIAL_VIDEO_REGISTRY['polaai-overview'];
  assert.equal(v1.cta.kind, 'open-global-search');
  assert.equal(v1.cta.label.id, 'Cari pekerjaanmu');
  assert.equal(v1.cta.label.en, 'Find your task');

  const v2 = TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'];
  assert.equal(v2.cta.kind, 'open-guide-pathway');
  assert.equal(v2.cta.label.id, 'Mulai buat Motion Graphic');
  assert.equal(v2.cta.label.en, 'Start creating motion graphics');
  if (v2.cta.kind === 'open-guide-pathway') {
    const dest = v2.cta.destination;
    assert.equal(dest.subCategoryId, 'video-motion-graphic');
    assert.equal(dest.guideId, 'reels-promosi-produk');
    assert.equal(dest.pathwayId, 'google-gemini-neon');

    const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === dest.subCategoryId);
    assert.ok(cat, 'Target subcategory video-motion-graphic must exist');
    const guide = cat.guides.find((g) => g.id === dest.guideId);
    assert.ok(guide, 'Target guide reels-promosi-produk must exist');
    assert.ok(
      guide.pathways?.some((p) => p.id === dest.pathwayId),
      'Target pathway google-gemini-neon must exist on reels-promosi-produk'
    );
  }

  const v3 = TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'];
  assert.equal(v3.cta.kind, 'open-global-search');
  assert.equal(v3.cta.label.id, 'Cari pekerjaanmu');
  assert.equal(v3.cta.label.en, 'Find your task');

  // VIDEO 04–13 -> open-guide with exact valid catalog destinations & no fake pathwayId
  for (const spec of EXPECTED_NEW_VIDEOS) {
    const entry = TUTORIAL_VIDEO_REGISTRY[spec.id];
    assert.equal(
      entry.cta.kind,
      'open-guide',
      `${spec.code} must use open-guide CTA kind`
    );
    assert.equal(entry.cta.label.id, spec.ctaId);
    assert.equal(entry.cta.label.en, spec.ctaEn);

    if (entry.cta.kind === 'open-guide') {
      const dest = entry.cta.destination;
      assert.equal(dest.subCategoryId, spec.subCategoryId);
      assert.equal(dest.guideId, spec.guideId);
      assert.equal(
        dest.pathwayId,
        undefined,
        `${spec.code} must NOT invent a fake pathwayId`
      );

      const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === dest.subCategoryId);
      assert.ok(
        cat,
        `Target subcategory ${spec.subCategoryId} for ${spec.code} must exist in PLAYBOOK_CATEGORIES`
      );
      const guide = cat.guides.find((g) => g.id === dest.guideId);
      assert.ok(
        guide,
        `Target guide ${spec.guideId} for ${spec.code} must exist in subcategory ${spec.subCategoryId}`
      );
    }
  }
});
