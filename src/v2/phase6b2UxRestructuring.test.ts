import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../data/playbooks';
import { searchWorkspace } from '../utils/promptParser';
import { SMART_PROMPT_PLAIN_LABELS } from './alatBantuPhase4Helpers';
import {
  computeStageScrollTop,
  extractPreActionEssentials,
  GUIDE_COMPLETE_HEADING_IDS,
  GUIDE_STAGE_HEADING_IDS,
  resolveInitialDeepLinkStage,
  resolveScrollBehavior,
  shouldAutoScrollForReason,
} from './guideNavigationHelpers';
import { resolvePromptOutputContract } from './promptOutputContract';
import { resolveGuideVisualWorkflow } from './workflowVisualMapping';

test('Phase 6B.2 Stage Scroll & Focus Helpers: computes accurate sticky-offset scroll and never scrolls on variable edits', () => {
  // Never auto-scroll when typing/editing variables or switching prompts inline
  assert.equal(shouldAutoScrollForReason('variable-change'), false);
  assert.equal(shouldAutoScrollForReason('prompt-switch'), false);

  // Explicit stage navigation & deep-links DO scroll to stage heading
  assert.equal(shouldAutoScrollForReason('tab-click'), true);
  assert.equal(shouldAutoScrollForReason('next-button'), true);
  assert.equal(shouldAutoScrollForReason('back-button'), true);
  assert.equal(shouldAutoScrollForReason('cta-start-prompt'), true);
  assert.equal(shouldAutoScrollForReason('cta-learn-workflow'), true);
  assert.equal(shouldAutoScrollForReason('shortcut-deeplink'), true);
  assert.equal(shouldAutoScrollForReason('sample-apply'), true);
  assert.equal(shouldAutoScrollForReason('url-deeplink'), true);

  // Sticky offset calculation: elementTop 620, scrollY 300, header 64, stageNav 58, gap 16 -> 782
  assert.equal(
    computeStageScrollTop({
      elementTop: 620,
      currentScrollY: 300,
      stickyHeaderHeight: 64,
      stickyStageNavHeight: 58,
      extraBreathingGap: 16,
    }),
    782
  );
  // Clamps cleanly at 0 when heading is near top of document
  assert.equal(
    computeStageScrollTop({
      elementTop: 40,
      currentScrollY: 0,
      stickyHeaderHeight: 64,
      stickyStageNavHeight: 58,
    }),
    0
  );

  // Respects prefers-reduced-motion
  assert.equal(resolveScrollBehavior(true), 'auto');
  assert.equal(resolveScrollBehavior(false), 'smooth');

  // Deep-link initial stage resolution
  assert.equal(resolveInitialDeepLinkStage({ promptId: 'mp12-owner-golden' }), 'prompt');
  assert.equal(resolveInitialDeepLinkStage({ tab: 'prompt' }), 'prompt');
  assert.equal(resolveInitialDeepLinkStage({ tab: 'cautions' }), 'cautions');
  assert.equal(resolveInitialDeepLinkStage({ tab: 'workflow' }), null);
  assert.equal(resolveInitialDeepLinkStage({}), null);

  // Heading IDs are unique across Guided and Complete modes
  const allHeadingIds = [
    ...Object.values(GUIDE_STAGE_HEADING_IDS),
    ...Object.values(GUIDE_COMPLETE_HEADING_IDS),
  ];
  assert.equal(new Set(allHeadingIds).size, 6);
});

test('Phase 6B.2 No top-0 scroll bugs remain in V2GuideDetailView and Action-First 3-Zone IA is intact', () => {
  const detailSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2GuideDetailView.tsx'),
    'utf8'
  );
  assert.ok(
    !detailSrc.includes('window.scrollTo'),
    'V2GuideDetailView must NOT call window.scrollTo directly (must use centralized scrollToAndFocusGuideTarget)'
  );
  assert.ok(detailSrc.includes('data-testid="v2-guide-intro"'));
  assert.ok(detailSrc.includes('data-testid="v2-guide-start-prompt-cta"'));
  assert.ok(detailSrc.includes('data-testid="v2-guide-learn-workflow-cta"'));
  assert.ok(detailSrc.includes('Mulai Isi Instruksi AI'));
  assert.ok(detailSrc.includes('Master Prompt'));
  assert.ok(detailSrc.includes('Pelajari Cara Kerjanya'));
  assert.ok(detailSrc.includes('data-testid="v2-guide-workspace"'));
  assert.ok(detailSrc.includes('data-testid="v2-guide-supporting-info"'));

  // Zone order: Intro -> Pathway Selector -> Stage Nav -> Supporting Info (Samples)
  const introPos = detailSrc.indexOf('data-testid="v2-guide-intro"');
  const pathwayPos = detailSrc.indexOf('data-testid="workflow-pathway-selector"');
  const stageNavPos = detailSrc.indexOf('data-testid="v2-guide-stage-nav"');
  const supportingPos = detailSrc.indexOf('data-testid="v2-guide-supporting-info"');
  assert.ok(introPos > 0 && pathwayPos > introPos);
  assert.ok(stageNavPos > pathwayPos);
  assert.ok(supportingPos > stageNavPos);
});

test('Phase 6B.2 Pathway & Poster Honesty: alternative-pathway guides mark posters accurately without contradiction', () => {
  const motionSub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'video-motion-graphic')!;
  const reelsGuide = motionSub.guides.find((g) => g.id === 'reels-promosi-produk')!;
  const explainerGuide = motionSub.guides.find((g) => g.id === 'explainer-fitur-saas')!;
  const logoGuide = motionSub.guides.find((g) => g.id === 'intro-logo-dari-gambar-statis')!;

  const neonPw = reelsGuide.pathways!.find((p) => p.id === 'google-gemini-neon')!;
  const remotionPw = reelsGuide.pathways!.find((p) => p.id === 'claude-code-remotion')!;
  const aiGenPw = reelsGuide.pathways!.find((p) => p.id === 'ai-video-generator')!;

  const neonRes = resolveGuideVisualWorkflow(reelsGuide, motionSub, 'id', neonPw);
  assert.equal(neonRes.posterRelevance, 'primary');
  assert.equal(neonRes.steps.length, 5);

  const remotionRes = resolveGuideVisualWorkflow(reelsGuide, motionSub, 'id', remotionPw);
  assert.equal(remotionRes.posterRelevance, 'alternative-reference');
  assert.equal(remotionRes.showPosterCta, false);
  assert.equal(remotionRes.poster, null);
  assert.equal(remotionRes.posterRelationNote, null);
  assert.ok(
    remotionRes.steps.some((s) => s.detail.includes('Claude Code') || s.detail.includes('Remotion')),
    'Remotion pathway summary steps must describe Claude Code + Remotion, not Gemini Neon'
  );

  const aiGenRes = resolveGuideVisualWorkflow(reelsGuide, motionSub, 'id', aiGenPw);
  assert.equal(aiGenRes.posterRelevance, 'alternative-reference');
  assert.equal(aiGenRes.showPosterCta, false);
  assert.equal(aiGenRes.poster, null);
  assert.ok(aiGenRes.steps.some((s) => s.detail.includes('Veo') || s.detail.includes('Runway')));

  // Other motion graphic guides with non-Neon pathways mark Poster A as alternative-reference
  assert.equal(
    resolveGuideVisualWorkflow(explainerGuide, motionSub, 'id').posterRelevance,
    'alternative-reference'
  );
  assert.equal(
    resolveGuideVisualWorkflow(logoGuide, motionSub, 'id').posterRelevance,
    'alternative-reference'
  );

  // Single-agent UI/UX guides mark multi-role Poster C as alternative-reference
  const uiuxSub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'uiux-design-upgrade')!;
  const redesignGuide = uiuxSub.guides.find((g) => g.id === 'redesign-dashboard-saas')!;
  const checkoutGuide = uiuxSub.guides.find((g) => g.id === 'audit-upgrade-checkout')!;
  assert.equal(
    resolveGuideVisualWorkflow(redesignGuide, uiuxSub, 'id').posterRelevance,
    'alternative-reference'
  );
  assert.equal(
    resolveGuideVisualWorkflow(checkoutGuide, uiuxSub, 'id').posterRelevance,
    'alternative-reference'
  );
});

test('Phase 6B.2 Pre-Action Essentials extracts critical security/privacy cautions cleanly', () => {
  const botSub = PLAYBOOK_CATEGORIES.find((c) => c.id === 'chatbot-telegram')!;
  const botGuide = botSub.guides[0];
  const prompt = botGuide.prompts[0];
  const contract = resolvePromptOutputContract(botGuide, botSub.id, prompt, 'id');

  const essentials = extractPreActionEssentials(
    botGuide,
    {
      prerequisites: ['Siapkan akun Telegram dan ide perintah bot.'],
      cautions: botGuide.cautions.map((c) => `${c.title}: ${c.detail}`),
    },
    prompt,
    contract,
    'id'
  );
  assert.ok(
    essentials.securityCaution && /token|botfather|api key|rahasia/i.test(essentials.securityCaution),
    'Telegram bot guide must surface credential/token security caution pre-action'
  );
});

test('Phase 6B.2 Beranda Vibe Coding search example, Smart Prompt ROLE label, Katalog Filter Tambahan, and Mulai dari Dasar intro', () => {
  // 1. Beranda Vibe Coding search example resolves real Vibe Coding guides
  const results = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, 'Vibe Coding');
  assert.ok(
    results.some(
      (r) =>
        (r.type === 'guide' || r.type === 'prompt') &&
        r.subCategoryId === 'vibe-coding-fullstack'
    ),
    'Searching "Vibe Coding" must return Vibe Coding guides/prompts'
  );

  const homeSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2HomeView.tsx'),
    'utf8'
  );
  assert.ok(homeSrc.includes('v2-home-search-example-vibe-coding'));
  assert.ok(!homeSrc.includes('v2-home-vibe-coding-hint'));
  assert.ok(!homeSrc.includes('Membuat website & aplikasi dengan AI'));

  // 2. Smart Prompt ROLE label refined for beginners (ID + EN)
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.ROLE.question.id,
    'Pekerjaanmu termasuk bidang apa?'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.ROLE.question.en,
    'Which work area fits your task?'
  );

  // 3. Katalog collapsible "Filter Tambahan"
  const catalogSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2CatalogView.tsx'),
    'utf8'
  );
  assert.ok(catalogSrc.includes('v2-catalog-more-filters-btn'));
  assert.ok(catalogSrc.includes('Filter Tambahan'));

  // 4. Mulai dari Dasar beginner intro appears BEFORE technical terms
  const dasarSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/pustaka/PustakaDasarView.tsx'),
    'utf8'
  );
  const introPos = dasarSrc.indexOf('data-testid="pustaka-dasar-beginner-intro"');
  const techTermsPos = dasarSrc.indexOf('4 Istilah Teknis Utama');
  assert.ok(
    introPos > 0 && techTermsPos > introPos,
    'Beginner orientation intro must appear before technical terms in Mulai dari Dasar'
  );

  // 5. PromptBuilderTab clear Master Prompt intro heading & primary CTA
  const promptTabSrc = readFileSync(
    resolve(process.cwd(), 'src/components/PromptBuilderTab.tsx'),
    'utf8'
  );
  assert.ok(promptTabSrc.includes('Siapkan Instruksi untuk AI'));
  assert.ok(
    promptTabSrc.includes(
      'Master Prompt adalah template instruksi untuk membantu AI memahami pekerjaanmu.'
    )
  );
  assert.ok(promptTabSrc.includes('Salin Instruksi AI'));
});
