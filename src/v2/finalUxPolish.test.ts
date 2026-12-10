import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import {
  resolveDesignPreferencesForPrompt,
  VISUAL_PROMPT_DESIGN_PROFILES,
} from '../data/creativeDesignPreferences';
import { buildDesignPreferencesHelperText } from '../components/OptionalSectionDisclosure';
import {
  GUIDE_HEADER_SUMMARIES,
  getConciseGuideHeaderDescription,
} from './guideHeaderSummaries';
import { resolveGuideHeaderTutorialVideo } from './tutorialVideos';

test('Final UX Polish A: Compact Sticky Guide Title uses IntersectionObserver, zero layout shift, and shows ONLY active guide title', () => {
  const stickySrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2StickyGuideTitleBar.tsx'),
    'utf8'
  );
  assert.ok(stickySrc.includes('IntersectionObserver'));
  assert.ok(stickySrc.includes('data-testid="v2-sticky-guide-title"'));
  assert.ok(stickySrc.includes('fixed inset-x-0 top-16'));
  assert.ok(stickySrc.includes('setIsVisible(false)'));
  assert.ok(stickySrc.includes('title={title}'));
  assert.equal(
    stickySrc.includes('V2VideoTutorialTrigger'),
    false,
    'Sticky title bar must never include the video card'
  );
  assert.equal(
    stickySrc.includes('WorkspaceBreadcrumb'),
    false,
    'Sticky title bar must never include breadcrumb'
  );

  const wsSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2UnifiedGuideWorkspace.tsx'),
    'utf8'
  );
  assert.ok(wsSrc.includes('<V2StickyGuideTitleBar'));
  assert.ok(wsSrc.includes('ref={mainTitleRef}'));
  assert.ok(wsSrc.includes('rect.top - 124'));
});

test('Final UX Polish B1: All 58/58 guides have concise, honest 1-sentence ID & EN header descriptions matching Owner examples without mutating playbooks.ts', () => {
  const allGuides = PLAYBOOK_CATEGORIES.flatMap((c) => c.guides);
  assert.equal(allGuides.length, 58);

  // Exact 5 Owner reference examples verbatim
  assert.equal(
    getConciseGuideHeaderDescription('poster-hard-selling-promo', 'id', ''),
    'Buat poster promosi yang menarik dan mendorong calon pembeli mengambil tindakan.'
  );
  assert.equal(
    getConciseGuideHeaderDescription('thumbnail-youtube-berbasis-tujuan', 'id', ''),
    'Rancang konsep dan instruksi visual thumbnail yang menarik dan sesuai isi video.'
  );
  assert.equal(
    getConciseGuideHeaderDescription('reels-promosi-produk', 'id', ''),
    'Rancang storyboard dan instruksi untuk membuat video animasi, edukasi, atau promosi dengan AI.'
  );
  assert.equal(
    getConciseGuideHeaderDescription('desain-poster-acara-undangan', 'id', ''),
    'Rancang konsep dan instruksi visual untuk poster acara, flyer, serta undangan.'
  );
  assert.equal(
    getConciseGuideHeaderDescription('presentasi-slide-powerpoint', 'id', ''),
    'Susun materi, alur cerita, dan desain presentasi sesuai kebutuhanmu.'
  );

  const summaryIds = new Set(Object.keys(GUIDE_HEADER_SUMMARIES));
  assert.equal(summaryIds.size, 58, 'Must cover all 58 guides with zero orphan entries');

  for (const guide of allGuides) {
    const idSummary = getConciseGuideHeaderDescription(guide.id, 'id', '');
    const enSummary = getConciseGuideHeaderDescription(guide.id, 'en', '');
    assert.ok(idSummary.length > 0, `Missing ID header summary for ${guide.id}`);
    assert.ok(enSummary.length > 0, `Missing EN header summary for ${guide.id}`);

    const idWords = idSummary.trim().split(/\s+/).length;
    const enWords = enSummary.trim().split(/\s+/).length;
    assert.ok(
      idWords >= 8 && idWords <= 25,
      `ID header summary for ${guide.id} should be concise (8–25 words), got ${idWords}: "${idSummary}"`
    );
    assert.ok(
      enWords >= 8 && enWords <= 25,
      `EN header summary for ${guide.id} should be concise (8–25 words), got ${enWords}: "${enSummary}"`
    );

    // Must be single sentence (no multi-sentence wall)
    const idSentenceBreaks = (idSummary.match(/[.!?]\s+[A-Z]/g) ?? []).length;
    const enSentenceBreaks = (enSummary.match(/[.!?]\s+[A-Z]/g) ?? []).length;
    assert.equal(idSentenceBreaks, 0, `ID summary for ${guide.id} must be 1 sentence`);
    assert.equal(enSentenceBreaks, 0, `EN summary for ${guide.id} must be 1 sentence`);

    // Must never make exaggerated guarantees
    assert.equal(
      /100%\s*(otomatis|guaranteed|berhasil)|dijamin\s+viral|tanpa\s+edit/i.test(
        `${idSummary} ${enSummary}`
      ),
      false,
      `Summary for ${guide.id} must not include exaggerated promises`
    );

    // Original guide.description in playbooks.ts stays intact
    assert.ok(
      guide.description.trim().length > 0,
      `Original description on ${guide.id} must stay intact`
    );
  }
});

test('Final UX Polish B2-B4: Header contextual video priority across all 58/58 guides, honest Video 01 general fallback, and zero duplication in workflow section', () => {
  const allGuides = PLAYBOOK_CATEGORIES.flatMap((c) => c.guides);

  // Priority A: Video 02 on reels-promosi-produk + google-gemini-neon
  const neon = resolveGuideHeaderTutorialVideo(
    'reels-promosi-produk',
    'google-gemini-neon'
  );
  assert.equal(neon.video.id, 'gemini-neon-workflow');
  assert.equal(neon.isGeneralFallback, false);
  assert.equal(neon.categoryBadge, null);

  // Priority C: Video 03 on non-Gemini-Neon Motion Graphic pathways
  for (const pId of ['claude-code-remotion', 'ai-video-generator'] as const) {
    const res = resolveGuideHeaderTutorialVideo('reels-promosi-produk', pId);
    assert.equal(
      res.video.id,
      'two-ai-collaboration',
      `Expected Video 03 on reels-promosi-produk/${pId}`
    );
    assert.equal(res.isGeneralFallback, false);
    assert.equal(res.categoryBadge, null);
  }

  // Priority B: 16 playbook-specific official tutorials (VIDEO 04–18; VIDEO 16 shared on Hard & Soft Selling)
  const playbookSpecificMap: Record<string, string> = {
    'jingle-brand-iklan': 'jingle-brand-tutorial',
    'kalender-konten-30-hari': 'content-calendar-tutorial',
    'modul-ajar-bank-soal-hots': 'teaching-module-tutorial',
    'kalkulator-hpp-margin-bisnis': 'business-margin-tutorial',
    'arsitektur-multi-role-vibe-coding': 'multi-role-vibe-coding-tutorial',
    'uiux-universal-website-aplikasi': 'uiux-redesign-tutorial',
    'iklan-sinematik-produk': 'cinematic-product-video-tutorial',
    'retouch-katalog-kopi': 'product-photo-retouch-tutorial',
    'carousel-edukasi-7-slide': 'educational-carousel-tutorial',
    'thumbnail-youtube-berbasis-tujuan': 'youtube-thumbnail-tutorial',
    'presentasi-slide-powerpoint': 'general-presentation-tutorial',
    'desain-poster-acara-undangan': 'event-poster-tutorial',
    'poster-hard-selling-promo': 'selling-poster-tutorial',
    'poster-soft-selling-edukasi': 'selling-poster-tutorial',
    'color-grading-potret-editorial': 'portrait-retouch-tutorial',
    'copywriting-marketing': 'copywriting-caption-tutorial',
  };
  for (const [gId, expectedVideoId] of Object.entries(playbookSpecificMap)) {
    const res = resolveGuideHeaderTutorialVideo(gId, null);
    assert.equal(
      res.video.id,
      expectedVideoId,
      `Expected ${expectedVideoId} on ${gId}`
    );
    assert.equal(res.isGeneralFallback, false);
    assert.equal(res.categoryBadge, null);
  }

  // Priority D (Fallback): Video 01 with explicit "Tutorial umum" / "General tutorial" badge on all other 41 guides
  const specificIds = new Set([
    'reels-promosi-produk',
    ...Object.keys(playbookSpecificMap),
  ]);
  let fallbackCount = 0;
  for (const g of allGuides) {
    if (specificIds.has(g.id)) continue;
    fallbackCount += 1;
    const res = resolveGuideHeaderTutorialVideo(g.id);
    assert.equal(res.video.id, 'polaai-overview');
    assert.equal(res.isGeneralFallback, true);
    assert.equal(res.categoryBadge?.id, 'Tutorial umum');
    assert.equal(res.categoryBadge?.en, 'General tutorial');
  }
  assert.equal(fallbackCount, 41);

  // Zero duplication: workspace passes hideTutorialVideo to V2GuideVisualWorkflowSection
  const wsSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2UnifiedGuideWorkspace.tsx'),
    'utf8'
  );
  assert.ok(wsSrc.includes('hideTutorialVideo'));
  assert.ok(wsSrc.includes('data-testid="v2-guide-header-video-slot"'));
  assert.equal(
    (wsSrc.match(/<V2VideoTutorialTrigger/g) ?? []).length,
    1,
    'Unified workspace must render strictly 1 video trigger per guide page'
  );
  assert.equal(
    (wsSrc.match(/<V2VideoTutorialModal/g) ?? []).length,
    1,
    'Unified workspace must reuse a single V2VideoTutorialModal instance'
  );
});

test('Final UX Polish C: Shared highlighted optional disclosures & honest dynamic design preference helper copy (zero font/CTA leak on photo prompts)', () => {
  const photoPromptIds = Object.entries(VISUAL_PROMPT_DESIGN_PROFILES)
    .filter(([, profile]) => profile === 'photo-edit' || profile === 'image-gen')
    .map(([promptId]) => promptId);
  assert.ok(photoPromptIds.length > 0);

  for (const pid of photoPromptIds) {
    const defs = resolveDesignPreferencesForPrompt(pid, []);
    const helperId = buildDesignPreferencesHelperText(defs, 'id');
    const helperEn = buildDesignPreferencesHelperText(defs, 'en');
    assert.equal(
      /\bfont\b|\bcta\b/i.test(`${helperId} ${helperEn}`),
      false,
      `Photo/image prompt ${pid} must not mention font or CTA in helper text`
    );
  }

  // Poster & presentation prompts DO include font -> helper text accurately mentions font
  for (const pid of [
    'poster-hard-selling-promo-kickoff',
    'desain-poster-acara-undangan-kickoff',
    'presentasi-slide-powerpoint-kickoff',
  ]) {
    const defs = resolveDesignPreferencesForPrompt(pid, []);
    const helperId = buildDesignPreferencesHelperText(defs, 'id');
    assert.equal(helperId, 'Sesuaikan gaya, warna, font, dan tampilan desain.');
  }

  // Both optional sections in PromptBuilderTab use OptionalSectionDisclosure
  const pbSrc = readFileSync(
    resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'),
    'utf8'
  );
  assert.equal(
    (pbSrc.match(/<OptionalSectionDisclosure/g) ?? []).length,
    2,
    'Both Informasi Tambahan and Preferensi desain must share OptionalSectionDisclosure'
  );
  assert.ok(
    pbSrc.includes('Tambahkan detail agar hasil AI lebih sesuai kebutuhanmu.')
  );
});

test('Final UX Polish D: Full Prompt Preview Modal single source of truth, exact CTA label, and full a11y guardrails', () => {
  const modalSrc = readFileSync(
    resolve(process.cwd(), 'src/components/FullPromptPreviewModal.tsx'),
    'utf8'
  );
  assert.ok(modalSrc.includes('role="dialog"'));
  assert.ok(modalSrc.includes('aria-modal="true"'));
  assert.ok(modalSrc.includes('aria-labelledby="full-prompt-preview-modal-title"'));
  assert.ok(modalSrc.includes("event.key === 'Escape'"));
  assert.ok(modalSrc.includes("event.key === 'Tab'"));
  assert.ok(modalSrc.includes('previousFocusRef.current?.focus()'));
  assert.ok(modalSrc.includes("document.body.style.overflow = 'hidden'"));
  assert.ok(modalSrc.includes('Instruksi AI Lengkap'));
  assert.ok(modalSrc.includes('Full AI Instructions'));
  assert.ok(modalSrc.includes('whitespace-pre-wrap break-words'));
  assert.ok(modalSrc.includes('data-testid="full-prompt-modal-copy-btn"'));

  const pbSrc = readFileSync(
    resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'),
    'utf8'
  );
  assert.ok(pbSrc.includes('Lihat instruksi lengkap'));
  assert.ok(pbSrc.includes('View full instructions'));
  assert.ok(pbSrc.includes('<FullPromptPreviewModal'));
  assert.ok(pbSrc.includes('compiledPrompt={compiledPrompt}'));
  assert.ok(pbSrc.includes('segments={segments}'));
  assert.ok(pbSrc.includes('onCopy={handleCopy}'));
  assert.equal(
    pbSrc.includes('setPreviewExpanded'),
    false,
    'Inline preview expansion must be replaced by FullPromptPreviewModal'
  );
  // Unfilled placeholders highlighted with soft amber mark; filled variables render as plain text
  assert.ok(modalSrc.includes("segment.type === 'variable' && !segment.filled"));
  assert.ok(modalSrc.includes('data-testid="full-prompt-modal-unfilled-placeholder"'));
  assert.ok(modalSrc.includes('bg-amber-100/90'));
  assert.ok(modalSrc.includes('dark:bg-amber-500/20'));
  assert.ok(modalSrc.includes("segment.type === 'variable' && segment.filled"));
  assert.ok(modalSrc.includes('data-placeholder-state="filled"'));
});

