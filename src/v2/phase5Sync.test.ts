import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  V2_SEARCH_GROUPS,
  resolveSearchGroupId,
  searchBasicConceptsForGlobal,
  formatSearchResultDisplay,
  groupGlobalSearchResults,
  PHASE5_SEARCH_SUGGESTIONS,
} from './phase5SearchHelpers';
import { searchWorkspace } from '../utils/promptParser';
import { PLAYBOOK_CATEGORIES, UTILITIES, PILLARS } from '../data/playbooks';
import { UI_STRINGS } from '../i18n/uiTranslations';
import { FAQ_ITEMS } from '../data/faqData';
import { DIGITAL_PRODUCTS_CONFIG, DONATION_CONFIG } from '../data/staticPages';
import { FEEDBACK_CONFIG } from '../utils/feedbackUtils';

test('V2_SEARCH_GROUPS defines exact 6 standardized groups in ID and EN', () => {
  assert.equal(V2_SEARCH_GROUPS.length, 6);
  assert.deepEqual(
    V2_SEARCH_GROUPS.map((g) => g.labelId),
    [
      'Panduan Pekerjaan',
      'Instruksi AI',
      'Materi Belajar',
      'Referensi Alat',
      'Pintasan AI',
      'Alat Bantu',
    ]
  );
  assert.deepEqual(
    V2_SEARCH_GROUPS.map((g) => g.labelEn),
    [
      'Work Guides',
      'AI Instructions',
      'Learning Materials',
      'Tool References',
      'AI Shortcuts',
      'Tools',
    ]
  );
});

test('groupGlobalSearchResults omits empty groups and preserves exact promptId for /GOLDENHOUR', () => {
  const raw = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, '/GOLDENHOUR');
  const grouped = groupGlobalSearchResults(raw, 'id', { query: '/GOLDENHOUR' });

  assert.ok(grouped.sections.length > 0, 'Expected non-empty grouped sections');
  for (const section of grouped.sections) {
    assert.ok(section.items.length > 0, `Empty group "${section.label}" must be omitted`);
  }

  const goldenMatch = grouped.flatVisibleItems.find(
    (item) => item.result.shortcutCode === '/GOLDENHOUR' || item.result.promptId === 'mp12-owner-golden'
  );
  assert.ok(goldenMatch, 'Expected /GOLDENHOUR search match');
  assert.equal(goldenMatch.result.promptId, 'mp12-owner-golden');
  assert.equal(goldenMatch.groupId, 'pintasan');
  assert.equal(goldenMatch.codeBadge, '/GOLDENHOUR');
  assert.ok(
    !goldenMatch.displayTitle.startsWith('/GOLDENHOUR'),
    'Shortcut displayTitle should lead with benefit title, not raw code'
  );
});

test('groupGlobalSearchResults puts TLDR under Pintasan AI with benefit-first title and code badge', () => {
  const raw = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, 'TLDR');
  const grouped = groupGlobalSearchResults(raw, 'id', { query: 'TLDR' });

  const pintasanSection = grouped.sections.find((s) => s.id === 'pintasan');
  assert.ok(pintasanSection, 'Expected Pintasan AI section for TLDR');
  const tldrItem = pintasanSection.items.find((item) => item.codeBadge === 'TLDR');
  assert.ok(tldrItem, 'Expected TLDR item with codeBadge');
  assert.equal(tldrItem.result.shortcutTab, 'text');
  assert.ok(
    !tldrItem.displayTitle.startsWith('TLDR'),
    'TLDR displayTitle should lead with benefit rather than repeating code prefix'
  );
});

test('searchBasicConceptsForGlobal surfaces Mulai dari Dasar concepts under Materi Belajar', () => {
  const matches = searchBasicConceptsForGlobal('sop', 'id');
  assert.ok(matches.length >= 1, 'Expected beginner concept match for "sop"');
  assert.equal(matches[0].pustakaSection, 'dasar');
  assert.ok(matches[0].pustakaItemId, 'Expected pustakaItemId for direct concept navigation');
  assert.equal(resolveSearchGroupId(matches[0]), 'belajar');

  const grouped = groupGlobalSearchResults([], 'id', { query: 'sop' });
  const belajarSection = grouped.sections.find((s) => s.id === 'belajar');
  assert.ok(belajarSection, 'Expected Materi Belajar section when querying beginner concept');
  assert.equal(belajarSection.label, 'Materi Belajar');
});

test('formatSearchResultDisplay standardizes Alat Bantu tool names in ID and EN', () => {
  const smartPromptFormattedId = formatSearchResultDisplay(
    {
      type: 'smart-prompt',
      id: 'smart-prompt',
      title: 'Kompleks Smart Prompt',
      subtitle: 'Legacy subtitle',
      categoryTitle: 'Smart Prompt',
      pillarTitle: 'Tools',
    },
    'id'
  );
  assert.equal(smartPromptFormattedId.groupId, 'alat-bantu');
  assert.equal(
    smartPromptFormattedId.displayTitle,
    'Buat Instruksi AI Sendiri'
  );

  const ttsFormattedId = formatSearchResultDisplay(
    {
      type: 'utility',
      id: 'util-tts',
      title: 'TTS',
      subtitle: 'Legacy TTS',
      categoryTitle: 'Utility',
      pillarTitle: 'Tools',
      utilityId: 'tts',
    },
    'id'
  );
  assert.equal(ttsFormattedId.displayTitle, 'Ubah Teks Menjadi Suara');

  const caseFormattedEn = formatSearchResultDisplay(
    {
      type: 'utility',
      id: 'util-case',
      title: 'Case Converter',
      subtitle: 'Legacy Case',
      categoryTitle: 'Utility',
      pillarTitle: 'Tools',
      utilityId: 'case-converter',
    },
    'en'
  );
  assert.equal(caseFormattedEn.displayTitle, 'Text Format Converter');
});

test('PHASE5_SEARCH_SUGGESTIONS provides helpful suggestions in ID and EN', () => {
  assert.ok(PHASE5_SEARCH_SUGGESTIONS.id.length >= 5);
  assert.ok(PHASE5_SEARCH_SUGGESTIONS.en.length >= 5);
  assert.ok(PHASE5_SEARCH_SUGGESTIONS.id.includes('/GOLDENHOUR'));
  assert.ok(PHASE5_SEARCH_SUGGESTIONS.id.includes('TLDR'));
});

test('UI_STRINGS synchronizes Phase 5 terminology and v2.0 version across ID and EN', () => {
  assert.equal(UI_STRINGS.id.nav.smartPrompt, 'Buat Instruksi AI Sendiri');
  assert.equal(
    UI_STRINGS.en.nav.smartPrompt,
    'Build Your Own AI Instruction'
  );
  assert.equal(UI_STRINGS.id.guide.tabWorkflow, 'Alur Pekerjaan');
  assert.equal(UI_STRINGS.en.guide.tabWorkflow, 'Workflow');
  assert.equal(UI_STRINGS.id.topBar.groupGuides, 'Panduan Pekerjaan');
  assert.equal(UI_STRINGS.id.topBar.groupPrompts, 'Instruksi AI');
  assert.equal(UI_STRINGS.id.topBar.groupTutorials, 'Materi Belajar');
  assert.equal(UI_STRINGS.id.topBar.groupRepos, 'Referensi Alat');
  assert.equal(UI_STRINGS.id.topBar.groupShortcuts, 'Pintasan AI');
  assert.equal(UI_STRINGS.id.topBar.groupUtilities, 'Alat Bantu');
  assert.ok(UI_STRINGS.id.nav.footerVersion.includes('v2.0'));
  assert.ok(UI_STRINGS.en.nav.footerVersion.includes('v2.0'));
  assert.ok(UI_STRINGS.id.faq.badge.includes('21'), 'ID FAQ badge must match 21 FAQ items');
  assert.ok(UI_STRINGS.en.faq.badge.includes('21'), 'EN FAQ badge must match 21 FAQ items');

  const posterRaw = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, 'poster');
  const posterGrouped = groupGlobalSearchResults(posterRaw, 'id', { query: 'poster' });
  for (const item of posterGrouped.flatVisibleItems) {
    assert.ok(
      !/\bKickoff\b/i.test(item.displayDescription),
      `Search description should not leak legacy "Kickoff" wording: ${item.displayDescription}`
    );
  }
});

test('Secondary pages preserve critical business data, v2.0 tokens, and single <main> structure', () => {
  assert.equal(FAQ_ITEMS.length, 21, 'Expected all 21 FAQ items preserved');

  const secondaryFiles = [
    'src/components/DigitalProductsPage.tsx',
    'src/components/DonationPage.tsx',
    'src/components/FaqPage.tsx',
    'src/components/FeedbackPage.tsx',
  ];

  for (const relPath of secondaryFiles) {
    const content = readFileSync(resolve(process.cwd(), relPath), 'utf8');
    assert.ok(content.includes('--v2-surface'), `${relPath} must use v2.0 surface tokens`);
    assert.ok(content.includes('--v2-border'), `${relPath} must use v2.0 border tokens`);
    assert.ok(!content.includes('from-[#523596]'), `${relPath} must not contain legacy v1 purple gradient`);
    assert.ok(!content.includes('bg-[#0C0A15]'), `${relPath} must not contain legacy v1 obsidian surface`);
    assert.equal(
      (content.match(/<main\b/g) ?? []).length,
      1,
      `${relPath} must render exactly one <main> landmark`
    );
  }

  assert.equal(DONATION_CONFIG.accountNumber, '7307380506', 'BSI account number must remain intact');
  assert.equal(DONATION_CONFIG.maskedAccountHolder, 'F**** **K*R**', 'Masked account holder must remain intact');
  assert.ok(
    DIGITAL_PRODUCTS_CONFIG.externalUrl.startsWith('https://drive.google.com/'),
    'External Google Drive link must remain intact'
  );
  assert.ok(FEEDBACK_CONFIG.endpoint.includes('formsubmit.co'), 'FormSubmit endpoint must remain intact');

  const feedbackSrc = readFileSync(resolve(process.cwd(), 'src/components/FeedbackPage.tsx'), 'utf8');
  assert.ok(feedbackSrc.includes('AlertCircle'), 'Feedback errors must include non-color-only icon');
});
