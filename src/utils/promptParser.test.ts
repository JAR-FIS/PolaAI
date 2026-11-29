import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compilePrompt,
  countFilledVariables,
  extractVariables,
  filterCategoriesByRole,
  getPromptCopyFeedback,
  resolveActivePathway,
  searchWorkspace,
  tokenizePrompt,
} from './promptParser';
import {
  PILLARS,
  PLAYBOOK_CATEGORIES,
  PROFESSIONS,
  UTILITIES,
  getCategoryById,
} from '../data/playbooks';

test('extractVariables extracts unique bracketed variables preserving order', () => {
  const template =
    'Buat konten untuk [Topik] dengan gaya [Gaya Visual] bagi [Target Audiens]. Ulangi [Topik].';
  assert.deepEqual(extractVariables(template), [
    'Topik',
    'Gaya Visual',
    'Target Audiens',
  ]);
});

test('tokenizePrompt marks filled and unfilled variables accurately', () => {
  const template = 'Halo [Nama], mari buat [Jenis Konten]!';
  const segments = tokenizePrompt(template, { Nama: 'Budi' });
  assert.equal(segments.length, 5);
  assert.deepEqual(segments[1], {
    type: 'variable',
    variableName: 'Nama',
    content: 'Budi',
    filled: true,
  });
  assert.deepEqual(segments[3], {
    type: 'variable',
    variableName: 'Jenis Konten',
    content: '[Jenis Konten]',
    filled: false,
  });
});

test('compilePrompt substitutes ALL repeated occurrences globally and keeps unfilled placeholders', () => {
  const template =
    'Brand: [Nama Brand]. Buat tagline untuk [Nama Brand] agar audiens [Target Audiens] ingat [Nama Brand]!';
  const compiled = compilePrompt(template, {
    'Nama Brand': 'Kopi Nusantara',
    'Target Audiens': '   ',
  });
  assert.equal(
    compiled,
    'Brand: Kopi Nusantara. Buat tagline untuk Kopi Nusantara agar audiens [Target Audiens] ingat Kopi Nusantara!'
  );
  const segments = tokenizePrompt(template, { 'Nama Brand': 'Kopi Nusantara' });
  const filledBrandSegments = segments.filter(
    (s) => s.type === 'variable' && s.variableName === 'Nama Brand' && s.filled
  );
  assert.equal(filledBrandSegments.length, 3);
});

test('countFilledVariables counts only non-empty trimmed values', () => {
  assert.equal(
    countFilledVariables(['A', 'B', 'C'], { A: 'isi', B: '  ', C: 'ok' }),
    2
  );
});

test('getPromptCopyFeedback distinguishes fully filled prompts from raw templates with missing variables', () => {
  const allFilled = getPromptCopyFeedback(['Brand', 'Produk'], {
    Brand: 'Kopi Senja',
    Produk: 'Es Kopi Susu',
  });
  assert.deepEqual(allFilled, {
    allFilled: true,
    tone: 'default',
    message: 'Master Prompt berhasil disalin!',
  });

  const partiallyFilled = getPromptCopyFeedback(['Brand', 'Produk'], {
    Brand: 'Kopi Senja',
    Produk: '   ',
  });
  assert.deepEqual(partiallyFilled, {
    allFilled: false,
    tone: 'amber',
    message:
      'Template mentah disalin (masih ada variabel [...] yang belum diisi)',
  });

  const noneFilled = getPromptCopyFeedback(['Brand', 'Produk'], {});
  assert.equal(noneFilled.allFilled, false);
  assert.equal(noneFilled.tone, 'amber');
});

test('resolveActivePathway switches pathways and scopes sample prompts cleanly', () => {
  const motionSub = getCategoryById('video-motion-graphic');
  assert.ok(motionSub);
  const guide = motionSub.guides[0];
  assert.ok(guide.pathways && guide.pathways.length === 2);

  const sample1 = guide.samples[0];
  const sample2 = guide.samples[1];

  const option1 = resolveActivePathway(guide, sample1);
  assert.equal(option1.activePathway?.id, 'opsi-referensi-style');
  assert.ok(option1.toolStack.some((t) => t.includes('Referensi Style')));
  assert.ok(option1.promptTemplate.includes('[Durasi Video]'));

  const option2 = resolveActivePathway(guide, sample1, 'opsi-youtube-notebooklm');
  assert.equal(option2.activePathway?.id, 'opsi-youtube-notebooklm');
  assert.ok(option2.toolStack.some((t) => t.includes('NotebookLM')));
  assert.ok(option2.promptTemplate.includes('[Topik Video YouTube]'));

  // Workflow progress key stays scoped to guide+pathway across samples,
  // while promptScopeKey isolates variable inputs per sample
  const option1Sample2 = resolveActivePathway(guide, sample2);
  assert.equal(option1.workflowProgressKey, option1Sample2.workflowProgressKey);
  assert.notEqual(option1.promptScopeKey, option1Sample2.promptScopeKey);
});

test('filterCategoriesByRole returns all categories for Semua Profesi and valid subsets per role', () => {
  const all = filterCategoriesByRole(PLAYBOOK_CATEGORIES, 'Semua Profesi');
  assert.equal(all.length, 17);

  for (const role of PROFESSIONS) {
    const filtered = filterCategoriesByRole(PLAYBOOK_CATEGORIES, role);
    assert.ok(
      filtered.length >= 1,
      `Role ${role} should match at least 1 category`
    );
  }

  const guruCats = filterCategoriesByRole(PLAYBOOK_CATEGORIES, 'Guru');
  assert.ok(guruCats.some((c) => c.id === 'asisten-guru'));
  assert.ok(guruCats.some((c) => c.id === 'presentasi-bahan-ajar'));
});

test('searchWorkspace matches pillars, sub-categories, guides, samples, tools, profession roles, and utilities', () => {
  const flowMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Google Flow'
  );
  assert.ok(flowMatches.length >= 3);
  assert.ok(flowMatches.some((item) => item.subCategoryId === 'jingle-musik'));

  const excelGuideMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Pencatatan Kas'
  );
  assert.ok(
    excelGuideMatches.some(
      (item) =>
        item.type === 'guide' &&
        item.subCategoryId === 'tugas-harian-excel' &&
        item.guideId === 'pencatatan-kas-sederhana'
    )
  );

  const sampleMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Surat Sekolah'
  );
  assert.ok(
    sampleMatches.some(
      (item) =>
        item.type === 'guide' &&
        item.subCategoryId === 'tugas-harian-excel' &&
        item.guideId === 'master-excel-surat-masuk-keluar' &&
        item.sampleId === 'surat-sekolah-yayasan'
    )
  );

  const professionMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Fotografer'
  );
  assert.ok(professionMatches.some((item) => item.subCategoryId === 'edit-photo'));

  const utilMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'speech'
  );
  assert.ok(
    utilMatches.some(
      (item) => item.type === 'utility' && item.utilityId === 'tts'
    )
  );

  const noMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'kata-kunci-tidak-ada-xyz'
  );
  assert.equal(noMatches.length, 0);
});
