import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES } from '../data/playbooks';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import {
  CLAUDE_AND_N8N_SKILL_REPOS,
  PUSTAKA_REPOSITORIES,
  PUSTAKA_TUTORIALS,
  REMOTION_COMPONENTS,
  SKILL_CONCEPT_EXPLAINER,
} from '../data/pustakaPraktis';
import {
  BEGINNER_GLOSSARY_TERMS,
  BEGINNER_LEARNING_MODULES,
  getBeginnerGlossaryTermById,
  getBeginnerLearningModuleById,
} from '../data/beginnerLearning';
import {
  WORKFLOW_POSTERS,
  resolveGuideVisualWorkflow,
} from './workflowVisualMapping';
import {
  ADAPTIVE_GUIDE_PROFILES,
  resolveAdaptiveGuideExperience,
} from './adaptiveGuideExperience';
import {
  getAllPustakaComponents,
  getPustakaBasicConceptById,
  getPustakaBasicConcepts,
  getPustakaPathways,
  searchPustakaHub,
} from './pustakaPhase3Helpers';
import {
  ALAT_BANTU_HUB_ITEMS,
  SMART_PROMPT_PLAIN_LABELS,
} from './alatBantuPhase4Helpers';
import { composeSmartPrompt } from '../utils/smartPromptComposer';
import { countCollaborationProtocolOccurrences } from '../utils/collaborationProtocol';
import { buildHashRoute, parseHashRouteWithMeta } from '../utils/hashRouter';
import { buildCopyableShortcutInstruction } from '../data/aiShortcuts';
import type { AiShortcutEntry } from '../data/aiShortcuts/types';

const textCatalog = JSON.parse(
  readFileSync(resolve(process.cwd(), 'src/data/aiShortcuts/catalog.json'), 'utf8')
) as AiShortcutEntry[];

function findGuide(subCatId: string, guideId: string) {
  const category = PLAYBOOK_CATEGORIES.find((c) => c.id === subCatId);
  assert.ok(category, `Category ${subCatId} must exist`);
  const guide = category.guides.find((g) => g.id === guideId);
  assert.ok(guide, `Guide ${guideId} must exist`);
  return { category, guide };
}

test('Phase 3B Section 1: Final Owner classification decisions yield 34 Quick Start, 22 Guided Workflow, and 0 needsOwnerConfirmation', () => {
  // Exact 5 Owner decisions
  assert.equal(
    ADAPTIVE_GUIDE_PROFILES['jingle-brand-iklan'].pattern,
    'guided-workflow'
  );
  assert.equal(
    ADAPTIVE_GUIDE_PROFILES['pitch-deck-investor-10-slide'].pattern,
    'guided-workflow'
  );
  assert.equal(
    ADAPTIVE_GUIDE_PROFILES['vibe-coding-prototipe-cepat'].pattern,
    'guided-workflow'
  );
  assert.equal(
    ADAPTIVE_GUIDE_PROFILES['master-excel-surat-masuk-keluar'].pattern,
    'quick-start'
  );
  assert.equal(
    ADAPTIVE_GUIDE_PROFILES['operasional-sop-dan-hr'].pattern,
    'quick-start'
  );

  // Full 56-guide distribution and zero pending confirmations
  const profiles = Object.values(ADAPTIVE_GUIDE_PROFILES);
  assert.equal(profiles.length, 56);
  const quickCount = profiles.filter((p) => p.pattern === 'quick-start').length;
  const guidedCount = profiles.filter((p) => p.pattern === 'guided-workflow').length;
  const needsConfirm = profiles.filter((p) => p.needsOwnerConfirmation).length;

  assert.equal(quickCount, 34);
  assert.equal(guidedCount, 22);
  assert.equal(needsConfirm, 0);

  // Verify runtime resolution for jingle-brand-iklan & pitch-deck-investor-10-slide
  const jingleCat = PLAYBOOK_CATEGORIES.find((c) =>
    c.guides.some((g) => g.id === 'jingle-brand-iklan')
  );
  assert.ok(jingleCat, 'jingle-brand-iklan must exist in catalog');
  const jingleGuide = jingleCat.guides.find((g) => g.id === 'jingle-brand-iklan')!;
  const jingleResolved = resolveAdaptiveGuideExperience({
    guide: jingleGuide,
    subCategoryId: jingleCat.id,
    activePrompt: jingleGuide.prompts[0],
    lang: 'id',
  });
  assert.equal(jingleResolved.pattern, 'guided-workflow');

  const pitchCat = PLAYBOOK_CATEGORIES.find((c) =>
    c.guides.some((g) => g.id === 'pitch-deck-investor-10-slide')
  );
  assert.ok(pitchCat, 'pitch-deck-investor-10-slide must exist in catalog');
  const pitchGuide = pitchCat.guides.find(
    (g) => g.id === 'pitch-deck-investor-10-slide'
  )!;
  const pitchResolved = resolveAdaptiveGuideExperience({
    guide: pitchGuide,
    subCategoryId: pitchCat.id,
    activePrompt: pitchGuide.prompts[0],
    lang: 'id',
  });
  assert.equal(pitchResolved.pattern, 'guided-workflow');
});

test('Phase 3B Section 2A: redesign-dashboard-saas hides Poster C CTA/modal and has zero stale diagram references', () => {
  const { category, guide } = findGuide(
    'uiux-design-upgrade',
    'redesign-dashboard-saas'
  );
  for (const lang of ['id', 'en'] as const) {
    const resolved = resolveGuideVisualWorkflow(guide, category, lang);
    assert.equal(resolved.posterRelevance, 'alternative-reference');
    assert.equal(resolved.showPosterCta, false);
    assert.equal(resolved.poster, null);
    const flexNote = (resolved.toolFlexibilityNote ?? '').toLowerCase();
    assert.ok(
      !flexNote.includes('diagram lengkap'),
      `Stale diagram reference found in ${lang} toolFlexibilityNote`
    );
    assert.ok(
      !flexNote.includes('full diagram'),
      `Stale EN diagram reference found in ${lang} toolFlexibilityNote`
    );
  }
});

test('Phase 3B Section 2B: Claude Code + Remotion Post-Copy clearly separates Claude Code (Coding Agent) and Remotion (Video Framework)', () => {
  const postCopySrc = readFileSync(
    resolve(process.cwd(), 'src/components/PostCopyNextSteps.tsx'),
    'utf8'
  );
  assert.ok(postCopySrc.includes('data-testid="post-copy-remotion-role-note"'));
  assert.ok(postCopySrc.includes('Coding Agent Pelaksana'));
  assert.ok(postCopySrc.includes('Framework Produksi Video'));
  assert.ok(
    postCopySrc.includes(
      'Claude Code adalah coding agent yang menulis dan menjalankan proyek di komputermu, sedangkan Remotion adalah framework produksi videonya'
    )
  );
  assert.ok(postCopySrc.includes("pathwayId === 'claude-code-remotion'"));
});

test('Phase 3B Sections 3-6: Belajar AI delivers beginner-first path (5 modules), compact 10-term glossary, unified search, and preserves 100% of Pustaka Praktis', () => {
  // 5 Beginner Learning Modules
  assert.equal(BEGINNER_LEARNING_MODULES.length, 5);
  assert.deepEqual(
    BEGINNER_LEARNING_MODULES.map((m) => m.title.id),
    [
      'Mengenal AI',
      'Mengenal Prompt',
      'Membuat Instruksi yang Jelas',
      'Bekerja Sama dengan AI',
      'Memeriksa dan Memperbaiki Hasil',
    ]
  );

  for (const mod of BEGINNER_LEARNING_MODULES) {
    assert.ok(getBeginnerLearningModuleById(mod.id));
    assert.ok(mod.explanation.id.length > 40 && mod.explanation.en.length > 40);
    assert.ok(mod.keyPoints.length >= 3);
    assert.ok(mod.example.text.id.length > 30 && mod.example.text.en.length > 30);
    assert.ok(mod.practiceDirection.id.length > 20);
    assert.ok(mod.relatedActions.length >= 1);
    // Deep-linkable via existing #/pustaka/dasar/:id route
    const route = {
      view: 'pustaka' as const,
      section: 'dasar' as const,
      itemId: mod.id,
    };
    const hash = buildHashRoute(route);
    const parsed = parseHashRouteWithMeta(hash, PLAYBOOK_CATEGORIES, PILLARS);
    assert.equal(parsed.route.view, 'pustaka');
    if (parsed.route.view === 'pustaka') {
      assert.equal(parsed.route.section, 'dasar');
      assert.equal(parsed.route.itemId, mod.id);
    }
  }

  // Module 04 introduces Collaboration Protocol simply
  const mod4 = getBeginnerLearningModuleById('belajar-04-bekerja-sama-dengan-ai');
  assert.ok(mod4);
  assert.ok(
    mod4.keyPoints.some((p) => p.id.toLowerCase().includes('klarifikasi'))
  );
  assert.ok(
    mod4.keyPoints.some((p) => p.id.toLowerCase().includes('pedoman kolaborasi'))
  );
  assert.ok(
    mod4.practiceDirection.id.toLowerCase().includes('pedoman kolaborasi')
  );

  // 10 Everyday Beginner Glossary Terms (technical terms NOT mixed in)
  assert.equal(BEGINNER_GLOSSARY_TERMS.length, 10);
  const beginnerTermIds = BEGINNER_GLOSSARY_TERMS.map((t) => t.id);
  for (const id of beginnerTermIds) {
    assert.ok(getBeginnerGlossaryTermById(id));
    assert.ok(getPustakaBasicConceptById(id));
  }
  const beginnerTermsLower = BEGINNER_GLOSSARY_TERMS.map((t) =>
    t.term.id.toLowerCase()
  );
  for (const techTerm of ['agent skill', 'mcp', 'library', 'repository', 'api']) {
    assert.ok(
      !beginnerTermsLower.some((t) => t.includes(techTerm)),
      `Technical term "${techTerm}" must stay separated from beginner glossary`
    );
  }

  // Unified learning search works for all 4 beginner examples AND technical terms
  const beginnerQueriesId = [
    'Apa itu AI?',
    'Apa itu prompt?',
    'Cara menggunakan ChatGPT',
    'Cara memeriksa hasil AI',
  ];
  for (const q of beginnerQueriesId) {
    const hits = searchPustakaHub(q, 'id');
    assert.ok(
      hits.length > 0,
      `Beginner learning search query "${q}" must return relevant materials`
    );
  }
  const beginnerQueriesEn = [
    'What is AI?',
    'What is a prompt?',
    'How to use ChatGPT',
    'How to check AI results',
  ];
  for (const q of beginnerQueriesEn) {
    const hits = searchPustakaHub(q, 'en');
    assert.ok(
      hits.length > 0,
      `Beginner EN search query "${q}" must return relevant materials`
    );
  }
  for (const techQ of ['Agent Skill', 'n8n-mcp', 'LocalSend', 'Remotion']) {
    const hits = searchPustakaHub(techQ, 'id');
    assert.ok(
      hits.length > 0,
      `Technical learning search query "${techQ}" must still return relevant materials`
    );
  }

  // Preserved 100% of existing Pustaka Praktis inventory
  assert.equal(PUSTAKA_TUTORIALS.length, 6);
  assert.equal(PUSTAKA_REPOSITORIES.length, 19);
  assert.equal(
    getAllPustakaComponents().length,
    REMOTION_COMPONENTS.length + CLAUDE_AND_N8N_SKILL_REPOS.length
  );
  assert.equal(getAllPustakaComponents().length, 18);
  const basicConcepts = getPustakaBasicConcepts();
  assert.equal(
    basicConcepts.filter((c) => c.group === 'core-concept').length,
    SKILL_CONCEPT_EXPLAINER.length
  );
  assert.equal(getPustakaPathways()[3].title.id, 'Komponen AI & Materi Teknis');

  // Hub copy checks: "Belajar AI dari nol", honest search disclaimer, no quiz/account
  const hubSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/pustaka/PustakaLearningHub.tsx'),
    'utf8'
  );
  assert.ok(hubSrc.includes('Belajar AI dari nol'));
  assert.ok(
    hubSrc.includes(
      'Kenali cara menggunakan AI untuk membantu pekerjaan sehari-hari.'
    )
  );
  assert.ok(hubSrc.includes('bukan chatbot atau pembuat jawaban AI'));
});

test('Phase 3B Sections 7-8: Alat Bantu Hub, Smart Prompt 6 exact labels, Pintasan AI, and zero unsubstantiated popularity badges', () => {
  // 4 core functions on Alat Bantu Hub
  assert.equal(ALAT_BANTU_HUB_ITEMS.length, 4);
  assert.deepEqual(
    ALAT_BANTU_HUB_ITEMS.map((i) => i.title.id),
    [
      'Buat Instruksi AI Sendiri',
      'Pintasan AI',
      'Ubah Teks Menjadi Suara',
      'Pengubah Format Teks',
    ]
  );

  // AlatBantuHubView has NO "Paling berguna", visually prioritizes core tool, and includes Produk Digital + FAQ supporting links
  const hubViewSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/tools/AlatBantuHubView.tsx'),
    'utf8'
  );
  assert.ok(!hubViewSrc.toLowerCase().includes('paling berguna'));
  assert.ok(hubViewSrc.includes('data-core-tool="true"'));
  assert.ok(hubViewSrc.includes('data-testid="alat-bantu-supporting-links"'));
  assert.ok(hubViewSrc.includes('Jelajahi 999++ Produk Digital'));
  assert.ok(hubViewSrc.includes('Pertanyaan Umum (FAQ)'));

  // Exact 6 plain Indonesian labels for Smart Prompt
  assert.equal(SMART_PROMPT_PLAIN_LABELS.TASK.question.id, 'Apa tugasnya?');
  assert.equal(SMART_PROMPT_PLAIN_LABELS.ROLE.question.id, 'Peran AI');
  assert.equal(SMART_PROMPT_PLAIN_LABELS.CONTEXT.question.id, 'Latar belakang');
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.REASONING.question.id,
    'Cara kerja dan pertimbangan'
  );
  assert.equal(
    SMART_PROMPT_PLAIN_LABELS.STOP.question.id,
    'Batasan pekerjaan'
  );
  assert.equal(SMART_PROMPT_PLAIN_LABELS.OUTPUT.question.id, 'Bentuk hasil');

  // Smart Prompt deterministic 6-part compiler + exactly 1x Collaboration Protocol
  const compiledId = composeSmartPrompt(
    {
      category: 'vibe-coding',
      brief: 'Menyusun rencana aplikasi pencatatan stok sederhana untuk usaha katering.',
      targetUsers: 'Pemilik usaha katering dan admin gudang',
      constraints: 'Jangan mengarang angka penjualan atau fitur berbayar',
      desiredOutput: 'Tabel rencana layar dan alur fitur utama',
    },
    'id'
  );
  assert.equal(compiledId.sections.length, 6);
  assert.equal(
    countCollaborationProtocolOccurrences(compiledId.compiledPrompt),
    1
  );

  const compiledEn = composeSmartPrompt(
    {
      category: 'vibe-coding',
      brief: 'Create a simple inventory tracking web app plan for a small catering team.',
    },
    'en'
  );
  assert.equal(compiledEn.sections.length, 6);
  assert.equal(
    countCollaborationProtocolOccurrences(compiledEn.compiledPrompt),
    1
  );

  // Pintasan AI preserves 416 Text + 14 Visual, and short instructions do NOT include Collaboration Protocol
  assert.equal(textCatalog.length, 416);
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
  const sampleTextInstruction = buildCopyableShortcutInstruction(
    textCatalog[0],
    'id'
  );
  assert.equal(countCollaborationProtocolOccurrences(sampleTextInstruction), 0);
  for (const vis of CHEAT_POINT_SHORTCUTS) {
    assert.equal(countCollaborationProtocolOccurrences(vis.shortPrompt), 0);
    assert.equal(countCollaborationProtocolOccurrences(vis.shortPromptEn), 0);
  }
});

test('Phase 3B Section 11: Protected PolaAI inventory remains 100% intact (6 pillars, 27 subcategories, 56 guides, 176 prompts, 69 samples, 4 posters)', () => {
  assert.equal(PILLARS.length, 6);
  assert.equal(PLAYBOOK_CATEGORIES.length, 27);
  let guideCount = 0;
  let promptCount = 0;
  let sampleCount = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    guideCount += cat.guides.length;
    for (const guide of cat.guides) {
      promptCount += guide.prompts.length;
      sampleCount += guide.samples.length;
    }
  }
  assert.equal(guideCount, 56);
  assert.equal(promptCount, 176);
  assert.equal(sampleCount, 69);
  assert.equal(Object.keys(WORKFLOW_POSTERS).length, 4);
});
