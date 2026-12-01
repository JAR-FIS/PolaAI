import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SMART_PROMPT_CATEGORY_LIST,
  composeSmartPrompt,
  countMissingSmartPromptTokens,
  evaluateSmartPromptCompleteness,
  getSmartPromptPlaceholders,
  hasMissingSmartPromptTokens,
  inferSmartPromptCategory,
  isComplexSubCategory,
  tokenizeSmartPromptText,
} from './smartPromptComposer';

test('composeSmartPrompt deterministically outputs all 6 inspectable components for the approved example brief', () => {
  const draft = {
    category: 'vibe-coding' as const,
    brief:
      'Saya ingin membuat aplikasi pencatatan transaksi untuk usaha kecil yang digunakan beberapa karyawan.',
    targetUsers: 'Pemilik usaha dan 4 karyawan kasir',
    constraints: 'Mudah dipakai di HP, pisahkan hak akses pemilik dan kasir',
    desiredOutput: 'Daftar peran, struktur data, dan rencana implementasi bertahap',
  };

  const out1 = composeSmartPrompt(draft, 'id');
  const out2 = composeSmartPrompt(draft, 'id');

  // 100% deterministic
  assert.deepEqual(out1, out2);

  // Exact 6 ordered sections
  assert.deepEqual(
    out1.sections.map((s) => s.key),
    ['ROLE', 'TASK', 'CONTEXT', 'REASONING', 'STOP', 'OUTPUT']
  );

  // Brief appears verbatim without fabrication
  assert.ok(out1.compiledPrompt.includes(draft.brief));
  assert.ok(out1.compiledPrompt.includes('### ROLE'));
  assert.ok(out1.compiledPrompt.includes('### REASONING'));
  assert.ok(out1.compiledPrompt.includes('### STOP'));
  assert.ok(out1.compiledPrompt.includes('### OUTPUT'));

  // REASONING explicitly asks for inspectable rationale, NEVER hidden chain-of-thought
  const reasoningSection = out1.sections.find((s) => s.key === 'REASONING')!;
  assert.ok(reasoningSection.content.toLowerCase().includes('bukan pikiran internal'));
  assert.equal(out1.usedNeutralFallback, false);
  assert.equal(out1.completeness.passedCount, 6);
  assert.equal(out1.completeness.percent, 100);
});

test('composeSmartPrompt safely falls back to neutral & clarification guardrails when brief is empty or ambiguous', () => {
  const emptyOut = composeSmartPrompt({ category: 'vibe-coding', brief: '   ' }, 'id');
  assert.equal(emptyOut.usedNeutralFallback, true);
  assert.equal(emptyOut.effectiveCategory, 'neutral');
  assert.equal(emptyOut.completeness.isAmbiguous, true);
  assert.ok(emptyOut.compiledPrompt.includes('JANGAN langsung membuat hasil final'));
  assert.ok(emptyOut.compiledPrompt.includes('Jangan mengarang'));

  const shortOut = composeSmartPrompt({ category: 'finance', brief: 'buat laporan' }, 'en');
  assert.equal(shortOut.completeness.isAmbiguous, true);
  const stopSection = shortOut.sections.find((s) => s.key === 'STOP')!;
  assert.ok(stopSection.content.includes('clarifying questions'));
  // Never fabricates user audience/constraints
  const contextSection = shortOut.sections.find((s) => s.key === 'CONTEXT')!;
  assert.ok(contextSection.content.includes('Not yet specified'));
});

test('evaluateSmartPromptCompleteness is strictly rule-based across all 6 form rules', () => {
  const none = evaluateSmartPromptCompleteness({ category: 'neutral', brief: '' });
  assert.equal(none.passedCount, 0);
  assert.equal(none.totalCount, 6);
  assert.equal(none.percent, 0);

  const partial = evaluateSmartPromptCompleteness({
    category: 'automation-n8n',
    brief: 'Otomasi rangkuman pesan pelanggan dari formulir ke spreadsheet',
  });
  // brief-present, brief-specific, domain-context = 3/6
  assert.equal(partial.passedCount, 3);
  assert.equal(partial.percent, 50);
  assert.equal(partial.isAmbiguous, false);
});

test('supports all 6 domain categories in both Indonesian and English plus sub-category inference', () => {
  assert.equal(SMART_PROMPT_CATEGORY_LIST.length, 6);
  for (const cat of SMART_PROMPT_CATEGORY_LIST) {
    const idOut = composeSmartPrompt({ category: cat.id, brief: cat.exampleBriefId }, 'id');
    const enOut = composeSmartPrompt({ category: cat.id, brief: cat.exampleBriefEn }, 'en');
    assert.equal(idOut.sections.length, 6);
    assert.equal(enOut.sections.length, 6);
    assert.notEqual(idOut.compiledPrompt, enOut.compiledPrompt);
  }

  assert.equal(inferSmartPromptCategory('vibe-coding-fullstack'), 'vibe-coding');
  assert.equal(inferSmartPromptCategory('keuangan-akuntansi'), 'finance');
  assert.equal(inferSmartPromptCategory('video-motion-graphic'), 'video-production');
  assert.equal(inferSmartPromptCategory('chatbot-telegram'), 'automation-n8n');
  assert.equal(inferSmartPromptCategory('strategi-bisnis-riset'), 'business-analysis');
  assert.equal(inferSmartPromptCategory('edit-photo'), 'neutral');

  assert.equal(isComplexSubCategory('vibe-coding-fullstack'), true);
  assert.equal(isComplexSubCategory('edit-photo'), false);
});

test('getSmartPromptPlaceholders returns distinct, domain-relevant placeholders per category and language', () => {
  const seenBriefId = new Set<string>();
  const seenBriefEn = new Set<string>();

  for (const cat of SMART_PROMPT_CATEGORY_LIST) {
    const idPh = getSmartPromptPlaceholders(cat.id, 'id');
    const enPh = getSmartPromptPlaceholders(cat.id, 'en');

    assert.ok(idPh.brief.trim().length > 15, `${cat.id} ID brief placeholder too short`);
    assert.ok(enPh.brief.trim().length > 15, `${cat.id} EN brief placeholder too short`);
    assert.ok(idPh.targetUsers.trim().length > 5);
    assert.ok(enPh.targetUsers.trim().length > 5);
    assert.ok(idPh.constraints.trim().length > 5);
    assert.ok(enPh.constraints.trim().length > 5);
    assert.ok(idPh.desiredOutput.trim().length > 5);
    assert.ok(enPh.desiredOutput.trim().length > 5);

    assert.notEqual(idPh.brief, enPh.brief, `${cat.id} brief placeholder should differ between ID and EN`);
    assert.notEqual(idPh.desiredOutput, enPh.desiredOutput, `${cat.id} output placeholder should differ between ID and EN`);

    seenBriefId.add(idPh.brief);
    seenBriefEn.add(enPh.brief);
  }

  // All 6 categories must have distinct brief placeholders
  assert.equal(seenBriefId.size, 6);
  assert.equal(seenBriefEn.size, 6);
});

test('WS-04: tokenizeSmartPromptText marks ONLY missing brief/users/constraints placeholders and clears reactively in ID & EN', () => {
  for (const lang of ['id', 'en'] as const) {
    // 1. Completely empty draft: TASK has 1 missing brief token, CONTEXT has 2 missing optional tokens; ROLE/REASONING/STOP/OUTPUT have 0
    const emptyOut = composeSmartPrompt({ category: 'vibe-coding', brief: '' }, lang);
    const byKey = new Map(emptyOut.sections.map((s) => [s.key, s.content]));

    assert.equal(countMissingSmartPromptTokens(byKey.get('ROLE')!), 0);
    assert.equal(countMissingSmartPromptTokens(byKey.get('TASK')!), 1);
    assert.equal(countMissingSmartPromptTokens(byKey.get('CONTEXT')!), 2);
    assert.equal(countMissingSmartPromptTokens(byKey.get('REASONING')!), 0);
    assert.equal(countMissingSmartPromptTokens(byKey.get('STOP')!), 0);
    assert.equal(countMissingSmartPromptTokens(byKey.get('OUTPUT')!), 0);
    assert.equal(countMissingSmartPromptTokens(emptyOut.compiledPrompt), 3);
    assert.equal(hasMissingSmartPromptTokens(emptyOut.compiledPrompt), true);

    // Token concatenation must reproduce exact original compiledPrompt verbatim
    const rebuilt = tokenizeSmartPromptText(emptyOut.compiledPrompt)
      .map((t) => t.content)
      .join('');
    assert.equal(rebuilt, emptyOut.compiledPrompt);

    // 2. Filling brief clears TASK missing token immediately, leaving only 2 optional CONTEXT tokens
    const briefFilled = composeSmartPrompt(
      {
        category: 'vibe-coding',
        brief: 'Saya ingin membuat aplikasi kasir sederhana untuk kedai kopi lokal.',
      },
      lang
    );
    const briefTask = briefFilled.sections.find((s) => s.key === 'TASK')!.content;
    assert.equal(countMissingSmartPromptTokens(briefTask), 0);
    assert.equal(countMissingSmartPromptTokens(briefFilled.compiledPrompt), 2);

    // 3. Filling brief + targetUsers + constraints clears ALL missing tokens to 0
    const fullDraft = composeSmartPrompt(
      {
        category: 'vibe-coding',
        brief: 'Saya ingin membuat aplikasi kasir sederhana untuk kedai kopi lokal.',
        targetUsers: 'Pemilik kedai dan 2 barista',
        constraints: 'Harus nyaman di layar HP dan tanpa login rumit',
      },
      lang
    );
    assert.equal(countMissingSmartPromptTokens(fullDraft.compiledPrompt), 0);
    assert.equal(hasMissingSmartPromptTokens(fullDraft.compiledPrompt), false);
  }
});

