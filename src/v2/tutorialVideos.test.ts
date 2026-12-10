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
  resolveTutorialVideoCta,
  type TutorialVideoId,
} from './tutorialVideos';

interface SingleGuideVideoSpec {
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
}

const EXPECTED_SINGLE_GUIDE_VIDEOS: SingleGuideVideoSpec[] = [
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
  {
    id: 'general-presentation-tutorial',
    code: 'VIDEO 14',
    youtubeId: '0vwqx3oRyos',
    youtubeUrl: 'https://youtube.com/shorts/0vwqx3oRyos?feature=share',
    originalTitle: 'Punya Materi Berantakan? Ubah Jadi Presentasi Rapi Pakai AI!',
    labelId: 'Membuat presentasi dengan AI',
    labelEn: 'Create presentations with AI',
    ctaId: 'Buat presentasi',
    ctaEn: 'Create a presentation',
    subCategoryId: 'presentasi-umum',
    guideId: 'presentasi-slide-powerpoint',
  },
  {
    id: 'event-poster-tutorial',
    code: 'VIDEO 15',
    youtubeId: 'SxccJLfA0zo',
    youtubeUrl: 'https://youtube.com/shorts/SxccJLfA0zo?feature=share',
    originalTitle: 'Bikin Poster Acara Pakai AI, Tanpa Harus Jago Desain!',
    labelId: 'Membuat poster acara dan undangan',
    labelEn: 'Create event posters and invitations',
    ctaId: 'Buat poster acara',
    ctaEn: 'Create an event poster',
    subCategoryId: 'poster-acara-undangan',
    guideId: 'desain-poster-acara-undangan',
  },
  {
    id: 'portrait-retouch-tutorial',
    code: 'VIDEO 17',
    youtubeId: 'k0AlGgkuKy0',
    youtubeUrl: 'https://youtube.com/shorts/k0AlGgkuKy0',
    originalTitle: 'Ubah Foto Biasa Jadi Foto Profesional dengan AI Tanpa Ubah Wajah!',
    labelId: 'Edit foto potret dengan AI',
    labelEn: 'Edit portrait photos with AI',
    ctaId: 'Mulai edit foto',
    ctaEn: 'Start editing photos',
    subCategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
  },
  {
    id: 'copywriting-caption-tutorial',
    code: 'VIDEO 18',
    youtubeId: 'u21xGJF6_hU',
    youtubeUrl: 'https://youtube.com/shorts/u21xGJF6_hU',
    originalTitle: "Jangan Cuma Bilang 'Buatkan Caption' ke ChatGPT! Ini Bedanya",
    labelId: 'Membuat caption dengan AI',
    labelEn: 'Write captions with AI',
    ctaId: 'Buat caption',
    ctaEn: 'Write a caption',
    subCategoryId: 'copywriting-komunikasi',
    guideId: 'copywriting-marketing',
  },
];

test('Tutorial Video Registry: exact 19 official PolaAI videos, unique YouTube IDs, youtube-nocookie embeds, honest nullable duration, and protected catalog untouched', () => {
  assert.equal(TUTORIAL_VIDEO_LIST.length, 19);
  assert.equal(Object.keys(TUTORIAL_VIDEO_REGISTRY).length, 19);

  // Zero duplicate internal IDs, codes, or YouTube IDs
  assert.equal(new Set(TUTORIAL_VIDEO_LIST.map((v) => v.id)).size, 19);
  assert.equal(new Set(TUTORIAL_VIDEO_LIST.map((v) => v.code)).size, 19);
  assert.equal(new Set(TUTORIAL_VIDEO_LIST.map((v) => v.youtubeId)).size, 19);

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
  assert.equal(v2.durationSeconds, 60);

  const v3 = TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'];
  assert.equal(v3.code, 'VIDEO 03');
  assert.equal(v3.youtubeId, '1O_Sf9r2lL4');
  assert.equal(v3.durationSeconds, 60);

  // Single-guide VIDEO 04–15, 17, 18 exact specs & honest nullable duration metadata
  for (const spec of EXPECTED_SINGLE_GUIDE_VIDEOS) {
    const entry = TUTORIAL_VIDEO_REGISTRY[spec.id];
    assert.ok(entry, `Missing registry entry for ${spec.id}`);
    assert.equal(entry.code, spec.code);
    assert.equal(entry.youtubeId, spec.youtubeId);
    assert.equal(entry.youtubeUrl, spec.youtubeUrl);
    assert.equal(entry.originalTitle, spec.originalTitle);
    assert.equal(entry.label.id, spec.labelId);
    assert.equal(entry.label.en, spec.labelEn);
    assert.equal(entry.durationSeconds, null);
    assert.equal(entry.durationLabel, null);
  }

  // VIDEO 16 (dual-destination Hard/Soft Selling)
  const v16 = TUTORIAL_VIDEO_REGISTRY['selling-poster-tutorial'];
  assert.equal(v16.code, 'VIDEO 16');
  assert.equal(v16.youtubeId, '_RQMLbgJ25c');
  assert.equal(v16.youtubeUrl, 'https://youtube.com/shorts/_RQMLbgJ25c?feature=share');
  assert.equal(
    v16.originalTitle,
    'Satu Produk, Dua Gaya Poster Jualan Pakai AI (Hard vs Soft Selling)!'
  );
  assert.equal(v16.label.id, 'Membuat poster jualan dengan AI');
  assert.equal(v16.label.en, 'Create sales posters with AI');
  assert.equal(v16.durationSeconds, null);
  assert.equal(v16.durationLabel, null);

  // VIDEO 19 (Smart Prompt Alat Bantu)
  const v19 = TUTORIAL_VIDEO_REGISTRY['smart-prompt-tutorial'];
  assert.equal(v19.code, 'VIDEO 19');
  assert.equal(v19.youtubeId, 'Es9WmMLyi6M');
  assert.equal(v19.youtubeUrl, 'https://youtube.com/shorts/Es9WmMLyi6M');
  assert.equal(
    v19.originalTitle,
    'Jangan Asal Kasih Perintah ke AI! Coba Susun Prompt dengan 6 Komponen Ini'
  );
  assert.equal(v19.label.id, 'Cara membuat instruksi AI sendiri');
  assert.equal(v19.label.en, 'How to create your own AI instructions');
  assert.equal(v19.durationSeconds, null);
  assert.equal(v19.durationLabel, null);

  // Global guardrails for all 19 videos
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

test('Contextual Guide & Pathway Mapping: Priority A -> B -> C -> D across all 58 guides (17 specific + 41 fallback), VIDEO 16 shared on Hard/Soft Selling, VIDEO 17 never overrides VIDEO 11', () => {
  // Priority A & C: reels-promosi-produk 3 pathways
  const neon = resolveGuideTutorialVideo(
    'reels-promosi-produk',
    'google-gemini-neon'
  );
  assert.ok(neon);
  assert.equal(neon.video.id, 'gemini-neon-workflow');

  const remotion = resolveGuideTutorialVideo(
    'reels-promosi-produk',
    'claude-code-remotion'
  );
  assert.ok(remotion);
  assert.equal(remotion.video.id, 'two-ai-collaboration');

  const aiGen = resolveGuideTutorialVideo(
    'reels-promosi-produk',
    'ai-video-generator'
  );
  assert.ok(aiGen);
  assert.equal(aiGen.video.id, 'two-ai-collaboration');

  // Priority B: All 14 single-guide specific playbooks
  for (const spec of EXPECTED_SINGLE_GUIDE_VIDEOS) {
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

  // Priority B: VIDEO 16 shared on BOTH Hard Selling & Soft Selling without duplicating registry
  for (const sellingGuideId of [
    'poster-hard-selling-promo',
    'poster-soft-selling-edukasi',
  ]) {
    const resolved = resolveGuideTutorialVideo(sellingGuideId);
    assert.ok(resolved);
    assert.equal(resolved.video.id, 'selling-poster-tutorial');
    const headerRes = resolveGuideHeaderTutorialVideo(sellingGuideId);
    assert.equal(headerRes.video.id, 'selling-poster-tutorial');
    assert.equal(headerRes.isGeneralFallback, false);
    assert.equal(headerRes.categoryBadge, null);
  }

  // Explicitly ensure VIDEO 17 (portrait) NEVER replaces VIDEO 11 (product photo)
  assert.equal(
    resolveGuideTutorialVideo('retouch-katalog-kopi')?.video.id,
    'product-photo-retouch-tutorial'
  );
  assert.equal(
    resolveGuideTutorialVideo('color-grading-potret-editorial')?.video.id,
    'portrait-retouch-tutorial'
  );

  // Priority D: Remaining 41 guides must fall back to VIDEO 01 ("Tutorial umum" / "General tutorial")
  const specificGuideIds = new Set<string>([
    'reels-promosi-produk',
    'poster-hard-selling-promo',
    'poster-soft-selling-edukasi',
    ...EXPECTED_SINGLE_GUIDE_VIDEOS.map((spec) => spec.guideId),
  ]);
  assert.equal(specificGuideIds.size, 17);

  let fallbackGuidesChecked = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      if (specificGuideIds.has(guide.id)) {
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
  assert.equal(fallbackGuidesChecked, 41);
});

test('Learning Experience Mapping, Smart Prompt Header Integration & Modal/App Guardrails', () => {
  assert.equal(BEGINNER_LEARNING_MODULES.length, 5);

  for (const mod of BEGINNER_LEARNING_MODULES) {
    const res = resolveBeginnerModuleTutorialVideo(mod.id);
    if (mod.id === 'belajar-03-membuat-instruksi-jelas') {
      assert.ok(res, 'Module 03 must map to VIDEO 19 (smart-prompt-tutorial)');
      assert.equal(res.video.id, 'smart-prompt-tutorial');
    } else if (mod.id === 'belajar-04-bekerja-sama-dengan-ai') {
      assert.ok(res, 'Module 04 must stay mapped to VIDEO 03 (two-ai-collaboration)');
      assert.equal(res.video.id, 'two-ai-collaboration');
    } else {
      assert.equal(res, null, `Module ${mod.id} should not map to a module video`);
    }
  }

  // Modal renders iframe only when open === true (click-to-load guardrail) & no hardcoded totals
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
  assert.ok(modalSrc.includes('resolveTutorialVideoCta'));
  assert.ok(modalSrc.includes('v2-video-dual-cta'));
  assert.ok(modalSrc.includes('openSmartPrompt'));
  assert.equal(
    /dari 3\b|of 3\b|dari 13\b|of 13\b|dari 19\b|of 19\b/.test(modalSrc),
    false,
    'Modal must compute total video count dynamically instead of hardcoding 3, 13, or 19'
  );

  // SmartPromptPage integrates VIDEO 19 cleanly while preserving local-only transparency
  const smartPromptPageSrc = readFileSync(
    resolve(process.cwd(), 'src/components/SmartPromptPage.tsx'),
    'utf8'
  );
  assert.ok(smartPromptPageSrc.includes("getTutorialVideoById('smart-prompt-tutorial')"));
  assert.ok(smartPromptPageSrc.includes('data-testid="smart-prompt-header-video-slot"'));
  assert.ok(smartPromptPageSrc.includes('V2VideoTutorialTrigger'));
  assert.ok(smartPromptPageSrc.includes('V2VideoTutorialModal'));
  assert.ok(smartPromptPageSrc.includes("originContext={{ page: 'smart-prompt' }}"));
  assert.ok(smartPromptPageSrc.includes('langsung di browser'));
  assert.ok(smartPromptPageSrc.includes('locally into 6 clear parts'));

  // App.tsx preserves both guide state and Smart Prompt drafts when CTA targets current view
  const appSrc = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('openGuide: handleOpenGuideFromTutorial'));
  assert.ok(appSrc.includes('openSmartPrompt: handleOpenSmartPromptFromTutorial'));
  assert.ok(appSrc.includes('isAlreadyOnTargetGuide'));
  assert.ok(appSrc.includes('isAlreadyOnSmartPrompt'));
});

test('Tutorial Video Navigation: fixed 01 -> 19 order, non-looping Previous/Next traversal, and dynamic ID/EN position indicator', () => {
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
    '0vwqx3oRyos',
    'SxccJLfA0zo',
    '_RQMLbgJ25c',
    'k0AlGgkuKy0',
    'u21xGJF6_hU',
    'Es9WmMLyi6M',
  ];
  assert.deepEqual(
    TUTORIAL_VIDEO_LIST.map((v) => v.youtubeId),
    expectedYoutubeIds
  );

  // Non-looping start & end boundaries
  assert.equal(getTutorialVideoIndex('polaai-overview'), 0);
  assert.equal(getTutorialVideoIndex('smart-prompt-tutorial'), 18);
  assert.equal(getPreviousTutorialVideo('polaai-overview'), null);
  assert.equal(getNextTutorialVideo('smart-prompt-tutorial'), null);

  // Forward traversal 0 -> 18 visits all 19 videos in exact order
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

  // Backward traversal 18 -> 0 reverses cleanly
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

  // Dynamic position indicator formatting for 19 videos in ID & EN
  const total = TUTORIAL_VIDEO_LIST.length;
  assert.equal(formatTutorialVideoPosition(0, total, 'id'), '1 dari 19');
  assert.equal(formatTutorialVideoPosition(15, total, 'id'), '16 dari 19');
  assert.equal(formatTutorialVideoPosition(18, total, 'id'), '19 dari 19');
  assert.equal(formatTutorialVideoPosition(0, total, 'en'), '1 of 19');
  assert.equal(formatTutorialVideoPosition(18, total, 'en'), '19 of 19');
});

test('Tutorial Video Contextual CTA Mapping: all 19 CTAs valid, VIDEO 16 context-aware Hard/Soft Selling vs dual-choice, VIDEO 19 opens Smart Prompt', () => {
  // VIDEO 01 & 03 -> open-global-search
  for (const id of ['polaai-overview', 'two-ai-collaboration'] as const) {
    const entry = TUTORIAL_VIDEO_REGISTRY[id];
    assert.equal(entry.cta.kind, 'open-global-search');
    assert.equal(entry.cta.label.id, 'Cari pekerjaanmu');
    assert.equal(entry.cta.label.en, 'Find your task');
  }

  // VIDEO 02 -> open-guide-pathway (Gemini Neon)
  const v2 = TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'];
  assert.equal(v2.cta.kind, 'open-guide-pathway');
  if (v2.cta.kind === 'open-guide-pathway') {
    const dest = v2.cta.destination;
    assert.equal(dest.subCategoryId, 'video-motion-graphic');
    assert.equal(dest.guideId, 'reels-promosi-produk');
    assert.equal(dest.pathwayId, 'google-gemini-neon');
  }

  // All 14 single-guide videos -> valid catalog destinations & no fake pathwayId
  for (const spec of EXPECTED_SINGLE_GUIDE_VIDEOS) {
    const entry = TUTORIAL_VIDEO_REGISTRY[spec.id];
    assert.equal(entry.cta.kind, 'open-guide', `${spec.code} must use open-guide CTA`);
    assert.equal(entry.cta.label.id, spec.ctaId);
    assert.equal(entry.cta.label.en, spec.ctaEn);

    if (entry.cta.kind === 'open-guide') {
      const dest = entry.cta.destination;
      assert.equal(dest.subCategoryId, spec.subCategoryId);
      assert.equal(dest.guideId, spec.guideId);
      assert.equal(dest.pathwayId, undefined);

      const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === dest.subCategoryId);
      assert.ok(cat, `Subcategory ${spec.subCategoryId} must exist`);
      const guide = cat.guides.find((g) => g.id === dest.guideId);
      assert.ok(guide, `Guide ${spec.guideId} must exist in ${spec.subCategoryId}`);
    }
  }

  // VIDEO 16 -> context-aware Hard/Soft Selling single CTA vs neutral dual-choice CTA
  const v16 = TUTORIAL_VIDEO_REGISTRY['selling-poster-tutorial'];
  assert.equal(v16.cta.kind, 'open-guide-choice');
  if (v16.cta.kind === 'open-guide-choice') {
    for (const choice of v16.cta.choices) {
      const cat = PLAYBOOK_CATEGORIES.find(
        (c) => c.id === choice.destination.subCategoryId
      );
      assert.ok(cat);
      assert.ok(cat.guides.some((g) => g.id === choice.destination.guideId));
    }
  }

  const v16FromHard = resolveTutorialVideoCta(v16, {
    page: 'guide',
    subCategoryId: 'poster-selling',
    guideId: 'poster-hard-selling-promo',
  });
  assert.equal(v16FromHard.mode, 'single');
  if (v16FromHard.mode === 'single' && v16FromHard.kind === 'open-guide') {
    assert.equal(v16FromHard.label.id, 'Buat poster jualan');
    assert.equal(v16FromHard.label.en, 'Create a sales poster');
    assert.equal(v16FromHard.destination.guideId, 'poster-hard-selling-promo');
  }

  const v16FromSoft = resolveTutorialVideoCta(v16, {
    page: 'guide',
    subCategoryId: 'poster-selling',
    guideId: 'poster-soft-selling-edukasi',
  });
  assert.equal(v16FromSoft.mode, 'single');
  if (v16FromSoft.mode === 'single' && v16FromSoft.kind === 'open-guide') {
    assert.equal(v16FromSoft.label.id, 'Buat poster jualan');
    assert.equal(v16FromSoft.label.en, 'Create a sales poster');
    assert.equal(v16FromSoft.destination.guideId, 'poster-soft-selling-edukasi');
  }

  for (const neutralOrigin of [
    null,
    undefined,
    { page: 'home' as const },
    { page: 'smart-prompt' as const },
    { page: 'guide' as const, subCategoryId: 'jingle-musik' as const, guideId: 'jingle-brand-iklan' },
  ]) {
    const v16Choice = resolveTutorialVideoCta(v16, neutralOrigin);
    assert.equal(v16Choice.mode, 'choice');
    if (v16Choice.mode === 'choice') {
      assert.equal(v16Choice.choices.length, 2);
      assert.equal(v16Choice.choices[0].label.id, 'Buat poster Hard Selling');
      assert.equal(v16Choice.choices[0].label.en, 'Create a hard-selling poster');
      assert.equal(v16Choice.choices[0].destination.guideId, 'poster-hard-selling-promo');
      assert.equal(v16Choice.choices[1].label.id, 'Buat poster Soft Selling');
      assert.equal(v16Choice.choices[1].label.en, 'Create a soft-selling poster');
      assert.equal(v16Choice.choices[1].destination.guideId, 'poster-soft-selling-edukasi');
    }
  }

  // VIDEO 19 -> open-smart-prompt (no fake guideId/subCategoryId)
  const v19 = TUTORIAL_VIDEO_REGISTRY['smart-prompt-tutorial'];
  assert.equal(v19.cta.kind, 'open-smart-prompt');
  assert.equal(v19.cta.label.id, 'Buat instruksi AI sendiri');
  assert.equal(v19.cta.label.en, 'Create your own AI instructions');
  assert.equal('destination' in v19.cta, false);
});
