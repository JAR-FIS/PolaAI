import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import { CURATED_VARIABLE_CONTROLS } from '../data/smartVariableControls';
import {
  buildExampleVariablesForPrompt,
  compilePrompt,
  extractVariables,
  normalizeLegacyPromptVariables,
  resolveGuidePromptContext,
} from '../utils/promptParser';
import { resolvePromptOutputContract } from './promptOutputContract';
import {
  describeSampleApplyImpact,
  resolveSamplePromptAssociation,
} from './promptSampleAssociation';

function getMotionGraphicGuide() {
  const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === 'video-motion-graphic');
  assert.ok(cat, 'video-motion-graphic subcategory must exist');
  const guide = cat.guides.find((g) => g.id === 'reels-promosi-produk');
  assert.ok(guide, 'reels-promosi-produk guide must exist');
  return { cat, guide };
}

test('Phase 6B.3 Owner UI Requests: Beranda lowercase vibe coding without extra hint row & centered desktop header grid', () => {
  const homeSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2HomeView.tsx'),
    'utf8'
  );
  assert.ok(
    homeSrc.includes("id: ['vibe coding'") && homeSrc.includes("en: ['vibe coding'"),
    'Beranda search examples must use all-lowercase "vibe coding" in ID and EN'
  );
  assert.ok(
    !homeSrc.includes('v2-home-vibe-coding-hint'),
    'Extra Vibe Coding hint row must be removed from Beranda'
  );
  assert.ok(
    !homeSrc.includes('Membuat website & aplikasi dengan AI'),
    'Extra ID Vibe Coding hint text must be removed'
  );
  assert.ok(
    !homeSrc.includes('Build websites & apps with AI'),
    'Extra EN Vibe Coding hint text must be removed'
  );

  const headerSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2AppHeader.tsx'),
    'utf8'
  );
  assert.ok(
    headerSrc.includes('md:grid-cols-[1fr_auto_1fr]'),
    'Desktop header must center navigation with CSS Grid 1fr auto 1fr'
  );
  assert.ok(
    headerSrc.includes('justify-self-center'),
    'Primary nav must be centered in middle grid column'
  );
  assert.ok(
    !headerSrc.includes('Produk Digital') && !headerSrc.includes('Digital Products'),
    'Header must NOT include Produk Digital button'
  );
});

test('Phase 6B.3 CR-12: Motion Graphic uses universal variables across all 3 pathways without forcing product/brand fields', () => {
  const { guide } = getMotionGraphicGuide();
  assert.equal(guide.id, 'reels-promosi-produk');
  assert.ok(guide.pathways && guide.pathways.length === 3);

  const expectedCoreVars = [
    'Topik / Judul Cerita',
    'Ide & Isi Cerita',
    'Target Penonton',
    'Gaya Animasi',
    'Durasi',
    'Rasio',
    'Pesan Utama / Penutup',
    'Referensi Visual (Opsional)',
    'Palet Warna (Opsional)',
    'Detail Karakter / Narasi / Audio (Opsional)',
  ];

  const legacyForbiddenVars = ['Nama Produk', 'Warna Brand', 'Durasi Video'];

  for (const pw of guide.pathways) {
    const ctx = resolveGuidePromptContext(guide, 'reels-promosi-produk-kickoff', pw.id);
    assert.equal(ctx.activePrompt.id, 'reels-promosi-produk-kickoff');
    const vars = extractVariables(ctx.promptTemplate);

    for (const v of expectedCoreVars) {
      assert.ok(
        vars.includes(v),
        `Pathway "${pw.id}" must include universal variable [${v}]`
      );
    }
    for (const forbidden of legacyForbiddenVars) {
      assert.equal(
        vars.includes(forbidden),
        false,
        `Pathway "${pw.id}" must NOT require legacy product-only variable [${forbidden}]`
      );
    }

    // Verify storytelling input without any product/brand name compiles cleanly
    const storyValues: Record<string, string> = {
      'Topik / Judul Cerita': 'Mengapa penting memisahkan uang usaha dan uang pribadi?',
      'Ide & Isi Cerita':
        'Karakter pemilik usaha kecil kesulitan mencatat pengeluaran karena uang usaha bercampur dengan uang pribadi.',
      'Target Penonton': 'Pemilik usaha pemula',
      'Gaya Animasi': 'Animasi karakter 2D dengan infografis sederhana',
      Durasi: '30 detik',
      Rasio: '9:16',
      'Pesan Utama / Penutup': 'Pisahkan pencatatan uang usaha dan uang pribadi.',
    };
    const compiled = compilePrompt(ctx.promptTemplate, storyValues);
    assert.ok(compiled.includes('Mengapa penting memisahkan uang usaha dan uang pribadi?'));
    assert.ok(compiled.includes('30 detik'));
    assert.ok(compiled.includes('9:16'));
    assert.equal(/skincare|luminara|serum/i.test(compiled), false);
  }

  // Backward compatibility: legacy persisted variable keys normalize cleanly
  const normalized = normalizeLegacyPromptVariables(
    'reels-promosi-produk-kickoff',
    {
      'Nama Produk': 'KasirCepat App',
      'Manfaat Utama': 'Catat omzet harian otomatis',
      'Target Audiens': 'Pemilik kedai kopi',
      'Gaya Visual': 'Animasi infografis & grafik data',
      'Durasi Video': '45 detik',
      'Warna Brand': 'Biru & putih',
      CTA: 'Coba gratis hari ini',
    }
  );
  assert.equal(normalized['Topik / Judul Cerita'], 'KasirCepat App');
  assert.equal(normalized['Ide & Isi Cerita'], 'Catat omzet harian otomatis');
  assert.equal(normalized['Target Penonton'], 'Pemilik kedai kopi');
  assert.equal(normalized['Gaya Animasi'], 'Animasi infografis & grafik data');
  assert.equal(normalized['Durasi'], '45 detik');
  assert.equal(normalized['Palet Warna (Opsional)'], 'Biru & putih');
  assert.equal(normalized['Pesan Utama / Penutup'], 'Coba gratis hari ini');

  // Phase 4 Release Validation regression: a canonical field deliberately cleared by the user ("")
  // must stay empty and NEVER be refilled unintentionally by a legacy key still present in storage.
  const intentionallyCleared = normalizeLegacyPromptVariables(
    'reels-promosi-produk-kickoff',
    {
      'Nama Produk': 'KasirCepat App',
      'Topik / Judul Cerita': '',
      'Warna Brand': 'Biru & putih',
      'Palet Warna (Opsional)': '',
      CTA: 'Coba gratis hari ini',
      'Pesan Utama / Penutup': '',
    }
  );
  assert.equal(intentionallyCleared['Topik / Judul Cerita'], '');
  assert.equal(intentionallyCleared['Palet Warna (Opsional)'], '');
  assert.equal(intentionallyCleared['Pesan Utama / Penutup'], '');
});

test('Phase 6B.3 CR-13: Motion Graphic example inputs are 100% coherent cashflow storytelling (0 skincare leakage) in ID & EN across all 3 pathways', () => {
  const { guide } = getMotionGraphicGuide();
  const skincareLeakRegex = /\b(skincare|serum|luminara|niacinamide|wanita)\b/i;

  for (const pw of guide.pathways ?? []) {
    const ctx = resolveGuidePromptContext(guide, 'reels-promosi-produk-kickoff', pw.id);
    for (const lang of ['id', 'en'] as const) {
      const example = buildExampleVariablesForPrompt(
        ctx.variableDefinitions,
        ctx.defaultVariables,
        lang,
        {
          promptId: ctx.activePrompt.id,
          guideId: guide.id,
          categoryId: 'video-motion-graphic',
          pathwayId: pw.id,
        }
      );

      assert.equal(
        example['Topik / Judul Cerita'],
        lang === 'id'
          ? 'Mengapa penting memisahkan uang usaha dan uang pribadi?'
          : 'Why is it important to separate business money from personal money?'
      );
      assert.equal(example['Durasi'], '30 detik');
      assert.equal(example['Rasio'], '9:16');
      assert.equal(
        example['Gaya Animasi'],
        'Animasi karakter 2D dengan infografis sederhana'
      );

      // Verify structured option controls match valid option values
      const hasOption = (
        opts: readonly (string | { value: string })[] | undefined,
        val: string
      ) => Boolean(opts?.some((o) => (typeof o === 'string' ? o : o.value) === val));

      const styleCtrl = CURATED_VARIABLE_CONTROLS['gaya animasi'];
      assert.ok(hasOption(styleCtrl?.options, example['Gaya Animasi']));
      const durCtrl = CURATED_VARIABLE_CONTROLS['durasi'];
      assert.ok(hasOption(durCtrl?.options, example['Durasi']));
      const rasioCtrl = CURATED_VARIABLE_CONTROLS['rasio'];
      assert.ok(hasOption(rasioCtrl?.options, example['Rasio']));

      const combined = Object.values(example).join(' ');
      assert.equal(
        skincareLeakRegex.test(combined),
        false,
        `Skincare leakage detected in ${pw.id} (${lang}): ${combined}`
      );
    }
  }
});

test('Phase 6B.3 CR-14: Milyty external reference & Skincare concept variation stay cleanly separated with honest badges', () => {
  const { guide } = getMotionGraphicGuide();
  const totalSamples = PLAYBOOK_CATEGORIES.reduce(
    (sum, c) => sum + c.guides.reduce((gs, g) => gs + g.samples.length, 0),
    0
  );
  assert.equal(totalSamples, 69, 'All 69 catalog samples must remain intact');

  const militySample = guide.samples.find((s) => s.id === 'reels-sneaker-urban');
  const skincareSample = guide.samples.find((s) => s.id === 'reels-skincare-serum');
  assert.ok(militySample, 'Milyty external reference sample must exist');
  assert.ok(skincareSample, 'Skincare concept variation sample must exist');

  // Primary sample retains Milyty YouTube Shorts URL & external-reference provenance
  const milityMedia = militySample.videoPreview?.media;
  assert.ok(milityMedia && milityMedia.type === 'youtube');
  assert.equal(milityMedia.url, 'https://www.youtube.com/shorts/77e86hLOzbc');
  assert.equal(milityMedia.sourceAuthor, 'Milyty');
  assert.equal(militySample.videoPreview?.provenance, 'external-reference');

  const milityAssocId = resolveSamplePromptAssociation(
    guide,
    militySample,
    guide.prompts[0],
    'id'
  );
  assert.equal(milityAssocId.badgeLabel, 'Referensi gaya eksternal');

  // Skincare variation MUST NOT inherit Milyty YouTube video
  assert.equal(skincareSample.videoPreview?.media?.type, 'none');
  assert.equal(skincareSample.videoPreview?.provenance, 'unavailable');

  const skincareAssocId = resolveSamplePromptAssociation(
    guide,
    skincareSample,
    guide.prompts[0],
    'id'
  );
  assert.equal(skincareAssocId.badgeLabel, 'Contoh konsep / storyboard');

  // Skincare variation variables must align 100% with the new universal Motion Graphic template
  const kickoff = guide.prompts[0];
  const impact = describeSampleApplyImpact({
    guide,
    sample: skincareSample,
    activePrompt: kickoff,
    kickoffPrompt: kickoff,
    currentValues: {},
    lang: 'id',
  });
  assert.equal(
    impact.unmatchedSampleVarKeys.length,
    0,
    `Skincare sample must have 0 unmatched variable keys, got: ${impact.unmatchedSampleVarKeys.join(', ')}`
  );
});

test('Phase 6B.3 CR-15: Guide Detail mobile tabs (Alur/Instruksi/Periksa), deduplicated goal, pathway guidance, Stage 2 prep note, and simplified UI terms', () => {
  const detailSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2GuideDetailView.tsx'),
    'utf8'
  );

  // Mobile short labels match Owner spec with zero truncate class on mobile short labels
  assert.ok(detailSrc.includes("shortLabel: lang === 'en' ? 'Workflow' : 'Alur'"));
  assert.ok(detailSrc.includes("shortLabel: lang === 'en' ? 'Instruction' : 'Instruksi'"));
  assert.ok(detailSrc.includes("shortLabel: lang === 'en' ? 'Review' : 'Periksa'"));
  assert.ok(detailSrc.includes('tab-short-label-'));
  assert.ok(detailSrc.includes('v2-active-pathway-guidance'));
  assert.ok(detailSrc.includes('v2-stage2-prep-note'));

  // Stacked mobile sticky nav layout separates 3-stage tabs from Lihat Seluruh Panduan on <sm
  assert.ok(
    detailSrc.includes('flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between')
  );

  // Output contracts for all 3 Motion Graphic pathways use plain AI Perencana wording (no "/ Agent A" clutter)
  const { guide } = getMotionGraphicGuide();
  for (const pw of guide.pathways ?? []) {
    const contractId = resolvePromptOutputContract(
      guide,
      'video-motion-graphic',
      guide.prompts[0],
      'id',
      pw
    );
    assert.ok(contractId.targetAiApp.includes('AI Perencana'));
    assert.equal(contractId.targetAiApp.includes('Agent A'), false);

    const contractEn = resolvePromptOutputContract(
      guide,
      'video-motion-graphic',
      guide.prompts[0],
      'en',
      pw
    );
    assert.ok(contractEn.targetAiApp.includes('AI Planner'));
    assert.equal(contractEn.targetAiApp.includes('Agent A'), false);
  }

  // Zero leftover "Kickoff Utama" titles in materialized catalog prompts
  const leftoverKickoffTitles: string[] = [];
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const g of cat.guides) {
      for (const p of g.prompts) {
        if (/Kickoff Utama/i.test(p.title)) {
          leftoverKickoffTitles.push(`${g.id}/${p.id}: ${p.title}`);
        }
      }
    }
  }
  assert.deepEqual(
    leftoverKickoffTitles,
    [],
    `Found leftover "Kickoff Utama" prompt titles: ${leftoverKickoffTitles.join('; ')}`
  );
});
