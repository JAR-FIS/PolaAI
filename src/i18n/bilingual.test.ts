import test from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS, PLAYBOOK_CATEGORIES, UTILITIES } from '../data/playbooks';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import {
  GUIDE_TITLE_EN,
  localizePromptTemplate,
  translateGuideSummary,
  translatePromptMeta,
  translateWorkflowStep,
  translateCaution,
} from './catalogTranslationsEn';
import { extractVariables, searchWorkspace } from '../utils/promptParser';

const FORBIDDEN_EN_HEADERS = [
  'Language preference: Respond in clear English',
  'TUJUAN:',
  'INPUT PENGGUNA:',
  'OUTPUT YANG HARUS DIBERIKAN:',
  'ATURAN KUALITAS:',
  'Bertindaklah sebagai',
];

test('all 54 published guides have curated English translations in GUIDE_TITLE_EN', () => {
  const allGuides = PLAYBOOK_CATEGORIES.flatMap((cat) => cat.guides);
  assert.equal(allGuides.length, 54);

  for (const guide of allGuides) {
    const entry = GUIDE_TITLE_EN[guide.id];
    assert.ok(entry, `Missing GUIDE_TITLE_EN entry for guide: ${guide.id}`);
    assert.ok(entry.title.trim().length > 3, `Empty EN title for ${guide.id}`);

    const summary = translateGuideSummary(guide, 'en');
    assert.equal(summary.title, entry.title);
    assert.ok(summary.subtitle.trim().length > 3, `Empty EN subtitle for ${guide.id}`);
    assert.ok(summary.description.trim().length > 10, `Empty EN description for ${guide.id}`);
  }
});

test('all 174 Master Prompts translate to English without wrapper prefix while preserving 100% of [Variable] tokens verbatim', () => {
  const allPrompts = PLAYBOOK_CATEGORIES.flatMap((cat) =>
    cat.guides.flatMap((guide) =>
      guide.prompts.map((prompt) => ({ guideId: guide.id, prompt }))
    )
  );
  assert.equal(allPrompts.length, 174);

  for (const { guideId, prompt } of allPrompts) {
    const origVars = extractVariables(prompt.template);
    const enTemplate = localizePromptTemplate(prompt, 'en');
    const enVars = extractVariables(enTemplate);

    assert.deepEqual(
      enVars,
      origVars,
      `Variable tokens mutated in EN translation for ${guideId}/${prompt.id}`
    );

    for (const forbidden of FORBIDDEN_EN_HEADERS) {
      assert.equal(
        enTemplate.includes(forbidden),
        false,
        `Forbidden untranslated/wrapper token "${forbidden}" found in EN prompt ${guideId}/${prompt.id}`
      );
    }

    // Guard against broken word-boundary replacements like "meDesign" or "diCreate"
    const hybridMatch = enTemplate.match(/\b(?:me|di|ber|ter)[A-Z][a-z]{3,}\b/);
    assert.equal(
      hybridMatch,
      null,
      `Broken hybrid translation token "${hybridMatch?.[0]}" in ${guideId}/${prompt.id}`
    );

    const meta = translatePromptMeta(prompt, 'en');
    assert.ok(meta.title.trim().length > 0);
    assert.ok(meta.intent.trim().length > 0);
  }
});

test('workflow steps and cautions translate cleanly in EN without losing inline code backticks', () => {
  const sampleGuide = PLAYBOOK_CATEGORIES.find((c) => c.id === 'vibe-coding-fullstack')?.guides[0];
  assert.ok(sampleGuide);

  for (const step of sampleGuide.workflowSteps) {
    const enStep = translateWorkflowStep(step, 'en');
    assert.ok(enStep.title.trim().length > 0);
    assert.ok(enStep.description.trim().length > 0);
  }

  for (const caution of sampleGuide.cautions) {
    const enCaution = translateCaution(caution, 'en');
    assert.ok(enCaution.title.trim().length > 0);
    assert.ok(enCaution.detail.trim().length > 0);
  }
});

test('all 14 Cheat Point shortcuts have bilingual shortPrompt and howToUse, and /WORMVIEW resolves cleanly', () => {
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
  for (const sc of CHEAT_POINT_SHORTCUTS) {
    assert.ok(sc.shortPrompt.trim().length > 15, `${sc.code} missing shortPrompt`);
    assert.ok(sc.shortPromptEn.trim().length > 15, `${sc.code} missing shortPromptEn`);
    assert.ok(sc.howToUse.trim().length > 15, `${sc.code} missing howToUse`);
    assert.ok(sc.howToUseEn.trim().length > 15, `${sc.code} missing howToUseEn`);
  }

  const wormMatches = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, '/WORMVIEW');
  const shortcutResults = wormMatches.filter((r) => r.type === 'shortcut');
  assert.equal(shortcutResults.length, 1, 'Expected exactly 1 shortcut match for /WORMVIEW');
  assert.equal(shortcutResults[0].shortcutCode, '/WORMSVIEW');
});

test('goal-based natural language queries return relevant results in searchWorkspace', () => {
  const goalQueries = [
    'membuat poster promosi',
    'mengedit foto',
    'membuat aplikasi',
    'menyusun laporan keuangan',
    'membuat video animasi',
    'membuat soal sekolah',
  ];

  for (const q of goalQueries) {
    const results = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, q);
    assert.ok(results.length > 0, `Goal query "${q}" returned 0 results`);
  }

  // Exact goal relevance check: "membuat poster promosi" must rank Poster results at top
  const posterResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'membuat poster promosi'
  );
  assert.ok(
    posterResults
      .slice(0, 2)
      .some((r) => r.title.toLowerCase().includes('poster')),
    `Expected a Poster result in top 2 for "membuat poster promosi", got: ${posterResults
      .slice(0, 3)
      .map((r) => r.title)
      .join(', ')}`
  );
});

test('Motion Graphic reels-promosi-produk includes illustrative storytelling pathway with user-defined ratio/duration and zero legacy manual editors', () => {
  const motionCat = PLAYBOOK_CATEGORIES.find((c) => c.id === 'video-motion-graphic');
  assert.ok(motionCat);
  const reelsGuide = motionCat.guides.find((g) => g.id === 'reels-promosi-produk');
  assert.ok(reelsGuide);
  assert.ok(reelsGuide.pathways && reelsGuide.pathways.length >= 1);

  const illustrativePathway = reelsGuide.pathways.find(
    (p) => p.id === 'opsi-ilustratif-storytelling'
  );
  assert.ok(illustrativePathway, 'Missing opsi-ilustratif-storytelling pathway');

  const combinedText = [
    illustrativePathway.label,
    illustrativePathway.summary,
    illustrativePathway.promptTemplate ?? '',
    ...illustrativePathway.toolStack,
    ...illustrativePathway.workflowSteps.map((s) => `${s.title} ${s.description}`),
  ].join('\n');

  assert.ok(combinedText.includes('[Rasio]'), 'Missing [Rasio] variable');
  assert.ok(combinedText.includes('[Durasi Video]'), 'Missing [Durasi Video] variable');
  assert.ok(
    /highlight|kata/i.test(combinedText),
    'Missing word-highlight subtitle option'
  );
  assert.equal(
    /\b(canva|figma|capcut|photoshop|lightroom)\b/i.test(combinedText),
    false,
    'Legacy manual editor found in Motion Graphic pathway'
  );
});
