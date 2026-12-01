import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildExampleVariablesForPrompt,
  compilePrompt,
  countFilledVariables,
  extractVariables,
  filterCategoriesByRole,
  getPromptCopyFeedback,
  getPromptVariableDefinitions,
  isNonVariableMarker,
  isVariableVisible,
  resolveActivePathway,
  resolveGuidePromptContext,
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
import type { PlaybookGuide, PromptDefinition } from '../types/playbook';

test('extractVariables extracts unique bracketed variables preserving order', () => {
  const template =
    'Buat konten untuk [Topik] dengan gaya [Gaya Visual] bagi [Target Audiens]. Ulangi [Topik].';
  assert.deepEqual(extractVariables(template), [
    'Topik',
    'Gaya Visual',
    'Target Audiens',
  ]);
});

test('explicit variable definitions prevent literal [brackets] in code/instructions from being mis-detected', () => {
  const template =
    'Gunakan struktur JSON items: [string] dan akses arr[0] untuk proyek [Nama Proyek]. Pastikan [Nama Proyek] merespons status [200/400].';
  const explicit = [{ name: 'Nama Proyek' }];

  const defs = getPromptVariableDefinitions(template, explicit);
  assert.deepEqual(
    defs.map((d) => d.name),
    ['Nama Proyek']
  );

  const allowed = defs.map((d) => d.name);
  const segments = tokenizePrompt(template, { 'Nama Proyek': 'Aplikasi Kas' }, allowed);
  const variableSegments = segments.filter((s) => s.type === 'variable');
  assert.equal(variableSegments.length, 2);
  assert.ok(variableSegments.every((s) => s.variableName === 'Nama Proyek'));

  const compiled = compilePrompt(template, { 'Nama Proyek': 'Aplikasi Kas' }, allowed);
  assert.equal(
    compiled,
    'Gunakan struktur JSON items: [string] dan akses arr[0] untuk proyek Aplikasi Kas. Pastikan Aplikasi Kas merespons status [200/400].'
  );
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

test('countFilledVariables and getPromptCopyFeedback distinguish complete vs incomplete prompts', () => {
  assert.equal(
    countFilledVariables(['A', 'B', 'C'], { A: 'isi', B: '  ', C: 'ok' }),
    2
  );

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
});

test('sample selection NEVER silently overrides kickoff template or prompt scope key', () => {
  const excelSub = getCategoryById('tugas-harian-excel');
  assert.ok(excelSub);
  const guide = excelSub.guides[0];
  assert.ok(guide.samples.length >= 2);

  const resolvedWithSample1 = resolveActivePathway(guide, guide.samples[0]);
  const resolvedWithSample2 = resolveActivePathway(guide, guide.samples[1]);

  // Prompt template, active kickoff, and scope key MUST stay identical when browsing samples
  assert.equal(
    resolvedWithSample1.promptTemplate,
    resolvedWithSample2.promptTemplate
  );
  assert.equal(
    resolvedWithSample1.promptScopeKey,
    resolvedWithSample2.promptScopeKey
  );
  assert.equal(resolvedWithSample1.activePrompt.kind, 'kickoff');
});

test('pathway switching updates workflow & preserves inputs when preserveInputsOnSwitch is enabled', () => {
  const motionSub = getCategoryById('video-motion-graphic');
  assert.ok(motionSub);
  const guide = motionSub.guides[0];
  assert.ok(guide.pathways && guide.pathways.length === 3);

  const option0 = resolveGuidePromptContext(guide, undefined, 'claude-code-remotion');
  assert.equal(option0.activePathway?.id, 'claude-code-remotion');
  assert.ok(option0.promptTemplate.includes('[Rasio]'));
  assert.ok(option0.promptTemplate.includes('[Durasi Video]'));
  assert.ok(option0.toolStack.some((t) => t.includes('Remotion')));

  const option1 = resolveGuidePromptContext(guide, undefined, 'google-gemini-neon');
  assert.equal(option1.activePathway?.id, 'google-gemini-neon');
  assert.ok(option1.toolStack.some((t) => t.includes('Gemini Neon')));
  assert.ok(option1.promptTemplate.includes('[Durasi Video]'));

  const option2 = resolveGuidePromptContext(guide, undefined, 'ai-video-generator');
  assert.equal(option2.activePathway?.id, 'ai-video-generator');
  assert.ok(option2.toolStack.some((t) => t.includes('AI Video Generator')));
  assert.ok(option2.promptTemplate.includes('[Durasi Video]'));

  // Workflow progress stays isolated per executor while Prompt Builder inputs persist across executors
  assert.notEqual(option0.workflowProgressKey, option1.workflowProgressKey);
  assert.notEqual(option1.workflowProgressKey, option2.workflowProgressKey);
  assert.equal(option0.promptScopeKey, option1.promptScopeKey);
  assert.equal(option1.promptScopeKey, option2.promptScopeKey);
});

/**
 * TEST FIXTURE ONLY (NOT production content):
 * Proves PolaAI v1.1 Prompt Catalog scales cleanly to 1 primary kickoff + >=10
 * supplementary variants inside a single guide (e.g., Edit Photo variants),
 * with selection, neutral empty defaults, Isi Contoh, Reset, Copy feedback,
 * and strict state isolation across variants.
 */
test('Prompt Catalog scalability fixture: 1 primary kickoff + 11 supplementary Edit Photo variants work with full state isolation', () => {
  const supplementarySpecs: Array<{
    id: string;
    title: string;
    intent: string;
    varName: string;
    exampleValue: string;
  }> = [
    { id: 'ep-retouch-kulit', title: 'Retouch Kulit Natural', intent: 'Haluskan noda ringan tanpa merusak tekstur kulit asli', varName: 'Subjek Potret', exampleValue: 'Model katalog hijab outdoor' },
    { id: 'ep-hapus-objek', title: 'Hapus Objek Pengganggu', intent: 'Bersihkan kabel, tong sampah, atau orang di latar', varName: 'Objek Dihapus', exampleValue: 'Kabel listrik dan tiang di sudut kiri' },
    { id: 'ep-ganti-background', title: 'Ganti Background Studio', intent: 'Ubah latar berantakan menjadi studio bersih profesional', varName: 'Nuansa Latar', exampleValue: 'Abu-abu muda lembut dengan bayangan lantai tipis' },
    { id: 'ep-ecommerce-putih', title: 'Foto Produk E-Commerce Latar Putih', intent: 'Standarisasi foto marketplace dengan bayangan kontak natural', varName: 'Produk Utama', exampleValue: 'Botol tumbler stainless 500ml' },
    { id: 'ep-perbaikan-exposure', title: 'Koreksi Exposure & Backlight', intent: 'Pulihkan detail wajah gelap akibat backlight berlebih', varName: 'Area Gelap', exampleValue: 'Wajah subjek yang menghadap jendela terang' },
    { id: 'ep-color-grading', title: 'Color Grading Konsisten Brand', intent: 'Samakan tone warna satu seri foto katalog', varName: 'Palet Brand', exampleValue: 'Hangat pastel krem dan cokelat kopi' },
    { id: 'ep-refleksi-kaca', title: 'Kurangi Silau & Pantulan Kaca', intent: 'Redam pantulan lampu pada kacamata atau kemasan mengilap', varName: 'Permukaan Pantul', exampleValue: 'Lensa kacamata dan botol kaca serum' },
    { id: 'ep-foto-makanan', title: 'Enhancement Foto Kuliner', intent: 'Tonjolkan tekstur, kesegaran warna, dan uap makanan', varName: 'Menu Kuliner', exampleValue: 'Ramen kuah kental dengan topping telur rebus' },
    { id: 'ep-crop-rasio', title: 'Adaptasi Rasio Multi-Platform', intent: 'Perluas kanvas (outpainting) ke 1:1, 4:5, dan 9:16 tanpa memotong subjek', varName: 'Rasio Target', exampleValue: '9:16 untuk Instagram Story dan 4:5 untuk Feed' },
    { id: 'ep-bayangan-natural', title: 'Rekonstruksi Bayangan Natural', intent: 'Tambahkan bayangan lembut agar objek tidak tampak melayang', varName: 'Arah Cahaya', exampleValue: 'Cahaya jendela lembut dari sisi kiri atas 45 derajat' },
    { id: 'ep-batch-konsisten', title: 'Checklist Konsistensi Batch Katalog', intent: 'Menjaga white balance dan framing seragam untuk 20+ foto', varName: 'Jumlah Foto', exampleValue: '25 foto SKU katalog koleksi terbaru' },
  ];

  const fixturePrompts: PromptDefinition[] = [
    {
      id: 'ep-kickoff-utama',
      title: 'Kickoff Utama — Rencana Edit Photo Menyeluruh',
      intent: 'Menentukan urutan koreksi pencahayaan, komposisi, dan retouch sebelum eksekusi.',
      kind: 'kickoff',
      variables: [{ name: 'Jenis Foto' }, { name: 'Hasil Diinginkan' }],
      template: 'Susun rencana edit untuk foto [Jenis Foto] agar mencapai [Hasil Diinginkan].',
      defaultVariables: {
        'Jenis Foto': 'Foto katalog produk UMKM',
        'Hasil Diinginkan': 'Bersih, terang merata, dan siap unggah marketplace',
      },
    },
    ...supplementarySpecs.map<PromptDefinition>((spec) => ({
      id: spec.id,
      title: spec.title,
      intent: spec.intent,
      kind: 'supplementary',
      variables: [{ name: spec.varName }],
      template: `Fokus varian ${spec.title}: proses [${spec.varName}] secara presisi tanpa mengubah identitas objek utama.`,
      defaultVariables: { [spec.varName]: spec.exampleValue },
    })),
  ];

  const fixtureGuide: PlaybookGuide = {
    id: 'fixture-edit-photo-12-variants',
    title: 'Fixture Uji Skalabilitas Edit Photo',
    subtitle: 'Fixture internal unit test (bukan konten produksi)',
    description: 'Menguji 1 kickoff + 11 varian pelengkap dalam satu panduan.',
    difficulty: 'Pemula',
    estimatedTime: '15 menit',
    workflowMode: 'single-agent',
    toolStack: ['Tool A', 'Tool B'],
    workflowSteps: [
      { stepNumber: 1, title: 'Langkah 1', tool: 'Tool A', description: 'Deskripsi 1', proTip: 'Tip 1' },
      { stepNumber: 2, title: 'Langkah 2', tool: 'Tool B', description: 'Deskripsi 2', proTip: 'Tip 2' },
      { stepNumber: 3, title: 'Langkah 3', tool: 'Tool B', description: 'Deskripsi 3', proTip: 'Tip 3' },
    ],
    prompts: fixturePrompts,
    promptTemplate: fixturePrompts[0].template,
    cautions: [
      { category: 'batasan-ai', title: 'C1', detail: 'D1' },
      { category: 'akun-tool', title: 'C2', detail: 'D2' },
      { category: 'jebakan-umum', title: 'C3', detail: 'D3' },
    ],
    samples: [],
  };

  assert.equal(fixtureGuide.prompts.length, 12);
  assert.equal(fixtureGuide.prompts.filter((p) => p.kind === 'kickoff').length, 1);
  assert.equal(fixtureGuide.prompts.filter((p) => p.kind === 'supplementary').length, 11);

  // Default resolves to primary kickoff
  const defaultResolved = resolveGuidePromptContext(fixtureGuide);
  assert.equal(defaultResolved.activePrompt.id, 'ep-kickoff-utama');

  // Simulate scoped state map per promptScopeKey
  const stateByScope: Record<string, Record<string, string>> = {};
  const scopeKeys = new Set<string>();

  for (const prompt of fixtureGuide.prompts) {
    const resolved = resolveGuidePromptContext(fixtureGuide, prompt.id);
    assert.equal(resolved.activePrompt.id, prompt.id);
    scopeKeys.add(resolved.promptScopeKey);

    // 1. Neutral empty state by default -> warning feedback on copy
    const emptyValues = stateByScope[resolved.promptScopeKey] ?? {};
    assert.equal(
      getPromptCopyFeedback(resolved.variableNames, emptyValues).tone,
      'amber'
    );

    // 2. Explicit Isi Contoh populates only this variant's scope
    stateByScope[resolved.promptScopeKey] = { ...resolved.defaultVariables };
    const filledCompiled = compilePrompt(
      resolved.promptTemplate,
      stateByScope[resolved.promptScopeKey],
      resolved.variableNames
    );
    assert.equal(filledCompiled.includes('['), false);
    assert.equal(
      getPromptCopyFeedback(resolved.variableNames, stateByScope[resolved.promptScopeKey]).tone,
      'default'
    );
  }

  // Every one of the 12 prompts has a unique isolated scope key
  assert.equal(scopeKeys.size, 12);

  // 3. Resetting one variant clears ONLY that variant and does not touch others
  const variant5 = resolveGuidePromptContext(fixtureGuide, 'ep-perbaikan-exposure');
  const variant6 = resolveGuidePromptContext(fixtureGuide, 'ep-color-grading');
  stateByScope[variant5.promptScopeKey] = {};
  assert.equal(
    countFilledVariables(variant5.variableNames, stateByScope[variant5.promptScopeKey]),
    0
  );
  assert.equal(
    countFilledVariables(variant6.variableNames, stateByScope[variant6.promptScopeKey]),
    1
  );
});

test('filterCategoriesByRole returns all 27 categories for Semua Profesi and valid subsets per role', () => {
  const all = filterCategoriesByRole(PLAYBOOK_CATEGORIES, 'Semua Profesi');
  assert.equal(all.length, 27);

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

test('searchWorkspace matches prompts, intents, keywords, outcomes, published v1.2 sub-categories, guides, samples, tools, professions, and utilities', () => {
  // Match by prompt title / keyword
  const agentAMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'handoff Agent B'
  );
  assert.ok(
    agentAMatches.some(
      (item) =>
        item.subCategoryId === 'vibe-coding-fullstack' &&
        item.guideId === 'arsitektur-multi-role-vibe-coding'
    )
  );

  // Match newly published v1.2 guides (previously comingSoon)
  const telegramMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Telegram'
  );
  assert.ok(
    telegramMatches.some(
      (item) =>
        item.subCategoryId === 'chatbot-telegram' &&
        item.guideId === 'chatbot-telegram-pengembangan'
    )
  );

  const legalMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Privacy Policy'
  );
  assert.ok(
    legalMatches.some(
      (item) =>
        item.subCategoryId === 'dokumen-legal-kebijakan' &&
        item.guideId === 'draft-privacy-policy'
    )
  );

  // Match new v1.2 sub-category & specific v1.2 prompt names
  const genImageMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Generate Gambar AI'
  );
  assert.ok(
    genImageMatches.some(
      (item) =>
        item.subCategoryId === 'generasi-gambar-ai' &&
        item.guideId === 'foto-produk-dan-komersial'
    )
  );

  const rekonsiliasiMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Rekonsiliasi Bank'
  );
  assert.ok(
    rekonsiliasiMatches.some(
      (item) =>
        item.subCategoryId === 'keuangan-akuntansi' &&
        item.guideId === 'laporan-laba-rugi-analisis-kas' &&
        item.promptId === 'mp12-f03'
    )
  );

  // Match existing tool, guide, sample, profession, and utility
  const flowMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Google Flow'
  );
  assert.ok(flowMatches.some((item) => item.subCategoryId === 'jingle-musik'));

  const sampleMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Surat Sekolah'
  );
  assert.ok(
    sampleMatches.some(
      (item) =>
        item.subCategoryId === 'tugas-harian-excel' &&
        item.guideId === 'master-excel-surat-masuk-keluar' &&
        item.sampleId === 'surat-sekolah-yayasan'
    )
  );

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

test('v1.3 searchWorkspace finds Cheat Point GPT shortcuts and getPromptCopyFeedback supports English', () => {
  const goldenMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    '/GOLDENHOUR'
  );
  assert.ok(
    goldenMatches.some(
      (item) =>
        item.type === 'shortcut' &&
        item.shortcutCode === '/GOLDENHOUR' &&
        item.promptId === 'mp12-owner-golden'
    )
  );

  const blueprintMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    '/BLUEPRINT'
  );
  assert.ok(
    blueprintMatches.some(
      (item) =>
        item.type === 'shortcut' &&
        item.shortcutCode === '/BLUEPRINT' &&
        item.promptId === 'mp12-owner-blueprint'
    )
  );

  const enFilled = getPromptCopyFeedback(['Brand'], { Brand: 'PolaAI' }, 'en');
  assert.equal(enFilled.tone, 'default');
  assert.equal(enFilled.message, 'Master Prompt copied to clipboard!');

  const enEmpty = getPromptCopyFeedback(['Brand'], {}, 'en');
  assert.equal(enEmpty.tone, 'amber');
  assert.ok(enEmpty.message.includes('still empty'));
});

test('v1.4 searchWorkspace indexes Smart Prompt Anatomy, 6 tutorials, 19 GitHub repos, and AI skills', () => {
  const smartMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Smart Prompt'
  );
  assert.ok(smartMatches.some((item) => item.type === 'smart-prompt'));

  const remotionMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Remotion'
  );
  assert.ok(
    remotionMatches.some(
      (item) =>
        item.type === 'tutorial' &&
        item.tutorialId === 'motion-graphics-claude-code-remotion'
    )
  );
  assert.ok(remotionMatches.some((item) => item.type === 'skill'));

  const upscaylMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'Upscayl'
  );
  assert.ok(
    upscaylMatches.some(
      (item) =>
        item.type === 'repository' &&
        item.externalUrl === 'https://github.com/upscayl/upscayl'
    )
  );

  const n8nMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'n8n-mcp'
  );
  assert.ok(
    n8nMatches.some(
      (item) =>
        item.type === 'tutorial' &&
        item.tutorialId === 'otomasi-workflow-n8n-mcp'
    )
  );
  assert.ok(n8nMatches.some((item) => item.type === 'skill'));
});

test('v1.5.5 non-variable markers, visibleWhen, buildExampleVariablesForPrompt, and text shortcuts search', () => {
  assert.equal(isNonVariableMarker('Intro'), true);
  assert.equal(isNonVariableMarker('Hook'), true);
  assert.equal(isNonVariableMarker('Tagline'), true);
  assert.equal(isNonVariableMarker('Verse'), true);
  assert.equal(isNonVariableMarker('Nama Brand'), false);

  const extracted = extractVariables(
    'Struktur: [Intro], [Hook], [Tagline] untuk [Nama Brand] bergenre [Genre Musik].'
  );
  assert.deepEqual(extracted, ['Nama Brand', 'Genre Musik']);

  assert.equal(
    isVariableVisible(
      {
        name: 'Permasalahan Existing',
        visibleWhen: {
          variableName: 'Tujuan Proyek',
          values: ['Upgrade Desain Existing', 'Audit UI/UX'],
        },
      },
      { 'Tujuan Proyek': 'Buat Desain Baru' }
    ),
    false
  );
  assert.equal(
    isVariableVisible(
      {
        name: 'Permasalahan Existing',
        visibleWhen: {
          variableName: 'Tujuan Proyek',
          values: ['Upgrade Desain Existing', 'Audit UI/UX'],
        },
      },
      { 'Tujuan Proyek': 'Audit UI/UX' }
    ),
    true
  );

  const built = buildExampleVariablesForPrompt(
    [
      { name: 'Nama Brand', placeholder: 'Kopi Senja Nusantara' },
      {
        name: 'Genre Musik',
        controlType: 'select',
        options: [
          { value: 'Pop Ceria', label: { id: 'Pop Ceria', en: 'Upbeat Pop' } },
          { value: 'Lo-Fi', label: { id: 'Lo-Fi', en: 'Lo-Fi' } },
        ],
      },
    ],
    {},
    'id'
  );
  assert.equal(built['Nama Brand'], 'Kopi Senja Nusantara');
  assert.equal(built['Genre Musik'], 'Pop Ceria');

  const tldrMatches = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'TLDR'
  );
  assert.ok(
    tldrMatches.some(
      (item) => item.type === 'shortcut' && item.shortcutTab === 'text'
    )
  );
});



