import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PLAYBOOK_CATEGORIES,
  PILLARS,
  UTILITIES,
} from './playbooks';
import {
  buildExampleVariablesForPrompt,
  compilePrompt,
  isVariableVisible,
  resolveGuidePromptContext,
  searchWorkspace,
} from '../utils/promptParser';
import { parseCheckboxSelections } from './smartVariableControls';
import { CHEAT_POINT_SHORTCUTS } from './cheatPointShortcuts';
import { resolveVariablePlaceholder } from './variablePlaceholders';
import { translateMasterPromptToEn } from '../i18n/promptTranslationsEn';
import {
  getExternalAiLinksForDomain,
  getPostCopySteps,
} from '../components/PostCopyNextSteps';
import type { AppLanguage, CategoryId } from '../types/playbook';

interface AuditedContext {
  categoryId: CategoryId;
  guideId: string;
  promptId: string;
  pathwayId?: string;
}

function collectAllPromptContexts(): AuditedContext[] {
  const contexts: AuditedContext[] = [];
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      const pathways =
        guide.pathways && guide.pathways.length > 0
          ? guide.pathways
          : [undefined];
      const seenKeys = new Set<string>();

      for (const pathway of pathways) {
        const baseResolved = resolveGuidePromptContext(
          guide,
          undefined,
          pathway?.id,
          'id',
          cat.id
        );
        for (const prompt of baseResolved.prompts) {
          const dedupeKey =
            prompt.kind === 'kickoff' && pathway?.promptTemplate
              ? `${guide.id}::${prompt.id}::${pathway.id}`
              : `${guide.id}::${prompt.id}`;
          if (seenKeys.has(dedupeKey)) continue;
          seenKeys.add(dedupeKey);
          contexts.push({
            categoryId: cat.id,
            guideId: guide.id,
            promptId: prompt.id,
            pathwayId: pathway?.id,
          });
        }
      }
    }
  }
  return contexts;
}

const GENERIC_PLACEHOLDER_PATTERNS = [
  /^detail spesifik/i,
  /^specific detail/i,
  /^masukkan\s+/i,
  /^enter\s+your\s+/i,
  /^contoh\s+\[/i,
];

test('WS-01: Context-aware variable controls prevent cross-domain option mismatches', () => {
  const findGuide = (guideId: string) => {
    for (const cat of PLAYBOOK_CATEGORIES) {
      const g = cat.guides.find((item) => item.id === guideId);
      if (g) return { cat, guide: g };
    }
    throw new Error(`Guide not found: ${guideId}`);
  };

  // 1. Vibe Coding "Tujuan Utama" must be a textarea, NOT a marketing campaign goal dropdown
  const vibeQuick = findGuide('vibe-coding-prototipe-cepat');
  const vibeQuickCtx = resolveGuidePromptContext(
    vibeQuick.guide,
    undefined,
    undefined,
    'id',
    vibeQuick.cat.id
  );
  const tujuanDef = vibeQuickCtx.variableDefinitions.find((v) => v.name === 'Tujuan Utama');
  assert.ok(tujuanDef, 'Expected Tujuan Utama variable in vibe-coding-prototipe-cepat');
  assert.equal(tujuanDef.controlType, 'textarea');

  // 2. Vibe Coding "Platform Target" must offer software platforms, NOT TikTok/Instagram
  const vibeMulti = findGuide('arsitektur-multi-role-vibe-coding');
  const vibeMultiCtx = resolveGuidePromptContext(
    vibeMulti.guide,
    undefined,
    undefined,
    'id',
    vibeMulti.cat.id
  );
  const platformDef = vibeMultiCtx.variableDefinitions.find((v) => v.name === 'Platform Target');
  assert.ok(platformDef, 'Expected Platform Target variable in arsitektur-multi-role-vibe-coding');
  const platformValues = (platformDef.options ?? []).map((o) => o.value.toLowerCase());
  assert.ok(
    platformValues.some((v) => v.includes('web') || v.includes('mobile')),
    `Expected software platform options, got: ${platformValues.join(', ')}`
  );
  assert.ok(
    !platformValues.some((v) => v.includes('tiktok') || v.includes('instagram')),
    `Vibe Coding Platform Target must not contain social media options: ${platformValues.join(', ')}`
  );

  // 3. Edit Photo "Jenis Produk" must be free text, NOT SaaS/Dashboard UIUX dropdown
  const editPhotoCat = PLAYBOOK_CATEGORIES.find((c) => c.id === 'edit-photo')!;
  for (const guide of editPhotoCat.guides) {
    const ctx = resolveGuidePromptContext(guide, undefined, undefined, 'id', editPhotoCat.id);
    for (const v of ctx.variableDefinitions) {
      if (v.name.toLowerCase() === 'jenis produk') {
        assert.notEqual(
          v.controlType,
          'select',
          `edit-photo ${guide.id} Jenis Produk should not use UIUX select`
        );
      }
    }
  }

  // 4. UI/UX Universal "Jenis Produk" still uses structured UIUX product select
  const uiux = findGuide('uiux-universal-website-aplikasi');
  const uiuxCtx = resolveGuidePromptContext(
    uiux.guide,
    undefined,
    undefined,
    'id',
    uiux.cat.id
  );
  const uiuxProductDef = uiuxCtx.variableDefinitions.find((v) => v.name === 'Jenis Produk');
  assert.ok(uiuxProductDef);
  assert.equal(uiuxProductDef.controlType, 'select');
  assert.ok(uiuxProductDef.options?.some((o) => o.value === 'Dashboard'));

  // 5. Asisten Guru "Durasi" uses teaching/class durations, NOT 15-second video reels durations
  const guruCat = PLAYBOOK_CATEGORIES.find((c) => c.id === 'asisten-guru')!;
  const guruDurasiDefs = guruCat.guides.flatMap((g) => {
    const ctx = resolveGuidePromptContext(g, undefined, undefined, 'id', guruCat.id);
    return ctx.variableDefinitions.filter((v) => v.name.toLowerCase() === 'durasi');
  });
  for (const def of guruDurasiDefs) {
    const vals = (def.options ?? []).map((o) => o.value.toLowerCase());
    assert.ok(
      !vals.some((v) => v.includes('15 detik')),
      `Asisten Guru Durasi must not suggest 15 detik video duration: ${vals.join(', ')}`
    );
  }
});

test('WS-02 & WS-03: Full Prompt Builder Audit across ALL contexts achieves 0 generic placeholders and 100% valid bilingual examples', () => {
  const contexts = collectAllPromptContexts();
  assert.ok(contexts.length >= 175, `Expected at least 175 audited contexts, got ${contexts.length}`);

  const languages: AppLanguage[] = ['id', 'en'];
  const genericPlaceholderIssues: string[] = [];
  const exampleCoverageIssues: string[] = [];
  const optionMismatchIssues: string[] = [];
  const compileResidualIssues: string[] = [];

  for (const lang of languages) {
    for (const ctxMeta of contexts) {
      const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === ctxMeta.categoryId)!;
      const guide = cat.guides.find((g) => g.id === ctxMeta.guideId)!;
      const resolved = resolveGuidePromptContext(
        guide,
        ctxMeta.promptId,
        ctxMeta.pathwayId,
        lang,
        cat.id
      );

      // 1. Placeholder quality check on every variable
      for (const def of resolved.variableDefinitions) {
        const ph = (def.placeholder ?? '').trim();
        if (ph.length < 6) {
          genericPlaceholderIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: ${def.name} placeholder too short: "${ph}"`
          );
        }
        if (GENERIC_PLACEHOLDER_PATTERNS.some((rx) => rx.test(ph))) {
          genericPlaceholderIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: ${def.name} has generic placeholder: "${ph}"`
          );
        }
        if (/sk-[a-z0-9]{10,}|api\s*key\s*asli/i.test(ph)) {
          genericPlaceholderIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: ${def.name} placeholder references API key`
          );
        }
      }

      if (resolved.variableDefinitions.length === 0) continue;

      // 2. Universal Example generation check
      const exampleValues = buildExampleVariablesForPrompt(
        resolved.variableDefinitions,
        resolved.defaultVariables,
        lang,
        {
          categoryId: cat.id,
          guideId: guide.id,
          promptId: resolved.activePrompt.id,
          pathwayId: resolved.activePathway?.id,
        }
      );

      const visibleDefs = resolved.variableDefinitions.filter((def) =>
        isVariableVisible(def, exampleValues)
      );

      for (const def of visibleDefs) {
        const val = (exampleValues[def.name] ?? '').trim();
        if (!val) {
          exampleCoverageIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: missing example for visible variable "${def.name}"`
          );
          continue;
        }
        if (/^contoh\s+\[|^example\s+\[|^detail spesifik/i.test(val)) {
          exampleCoverageIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: placeholder-like example "${val}" for "${def.name}"`
          );
        }

        // Option compatibility checks
        const options = def.options ?? [];
        const optionSet = new Set(options.map((o) => o.value));

        if (def.controlType === 'radio' && options.length > 0) {
          if (!optionSet.has(val)) {
            optionMismatchIssues.push(
              `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: radio "${def.name}" value "${val}" not in [${options.map((o) => o.value).join(', ')}]`
            );
          }
        } else if (def.controlType === 'select' && options.length > 0 && !def.allowCustomOption) {
          if (!optionSet.has(val)) {
            optionMismatchIssues.push(
              `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: strict select "${def.name}" value "${val}" not in [${options.map((o) => o.value).join(', ')}]`
            );
          }
        } else if (def.controlType === 'checkbox' && options.length > 0) {
          const matchedSelections = parseCheckboxSelections(val, options);
          const rawTokens = val
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
          const customTokens = rawTokens.filter((tok) => !optionSet.has(tok));
          const totalSelected = matchedSelections.length + (def.allowCustomOption ? customTokens.length : 0);

          if (matchedSelections.length === 0 && !(def.allowCustomOption && customTokens.length > 0)) {
            optionMismatchIssues.push(
              `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: checkbox "${def.name}" produced 0 selections from "${val}"`
            );
          }
          if (!def.allowCustomOption && customTokens.length > 0) {
            optionMismatchIssues.push(
              `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: strict checkbox "${def.name}" has unrecognized custom value "${customTokens.join(', ')}"`
            );
          }
          if (def.minSelections && totalSelected < def.minSelections) {
            optionMismatchIssues.push(
              `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: checkbox "${def.name}" selected ${totalSelected} < minSelections ${def.minSelections}`
            );
          }
          if (def.maxSelections && totalSelected > def.maxSelections) {
            optionMismatchIssues.push(
              `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: checkbox "${def.name}" selected ${totalSelected} > maxSelections ${def.maxSelections}`
            );
          }
        }
      }

      // 3. Compiled prompt must have 0 unfilled visible variables
      const visibleNames = visibleDefs.map((d) => d.name);
      const compiled = compilePrompt(
        resolved.promptTemplate,
        exampleValues,
        visibleNames
      );
      for (const name of visibleNames) {
        if (compiled.includes(`[${name}]`)) {
          compileResidualIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: compiled prompt still contains raw token [${name}]`
          );
        }
      }
    }
  }

  assert.deepEqual(
    genericPlaceholderIssues.slice(0, 10),
    [],
    `Found ${genericPlaceholderIssues.length} generic placeholder issues:\n${genericPlaceholderIssues.slice(0, 10).join('\n')}`
  );
  assert.deepEqual(
    exampleCoverageIssues.slice(0, 10),
    [],
    `Found ${exampleCoverageIssues.length} example coverage issues:\n${exampleCoverageIssues.slice(0, 10).join('\n')}`
  );
  assert.deepEqual(
    optionMismatchIssues.slice(0, 10),
    [],
    `Found ${optionMismatchIssues.length} option mismatch issues:\n${optionMismatchIssues.slice(0, 10).join('\n')}`
  );
  assert.deepEqual(
    compileResidualIssues.slice(0, 10),
    [],
    `Found ${compileResidualIssues.length} residual token issues:\n${compileResidualIssues.slice(0, 10).join('\n')}`
  );
});

test('WS-06 / UAT-09: Global workspace search covers Playbooks, visual shortcuts, text shortcuts, aliases, and empty results', () => {
  // 1. Playbook / Master Prompt search
  const posterResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'poster'
  );
  assert.ok(posterResults.length > 0, 'Expected results for "poster"');
  assert.ok(
    posterResults.some((r) => r.type === 'guide' || r.type === 'prompt'),
    'Expected guide/prompt hit for "poster"'
  );

  // 2. Visual AI Shortcut search
  const wormsResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    '/WORMSVIEW'
  );
  assert.ok(
    wormsResults.some((r) => r.type === 'shortcut' && r.shortcutTab === 'visual' && r.shortcutCode === '/WORMSVIEW'),
    'Expected /WORMSVIEW visual shortcut result'
  );

  // 3. Text & Work AI Shortcut search via alias (/TLDL -> TLDR) and Indonesian function ("ringkas dokumen")
  const tldlResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    '/TLDL'
  );
  assert.ok(
    tldlResults.some((r) => r.type === 'shortcut' && r.shortcutTab === 'text' && r.shortcutCode === 'TLDR'),
    'Expected /TLDL alias to resolve TLDR text shortcut'
  );

  const ringkasResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'ringkas dokumen'
  );
  assert.ok(
    ringkasResults.some((r) => r.type === 'shortcut' && r.shortcutTab === 'text'),
    'Expected "ringkas dokumen" to surface text shortcut'
  );

  // 4. Expanded everyday text shortcuts (e.g., /FEYNMAN -> FEYNMAN)
  const feynmanResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    '/FEYNMAN'
  );
  assert.ok(
    feynmanResults.some((r) => r.type === 'shortcut' && r.shortcutTab === 'text' && r.shortcutCode === 'FEYNMAN'),
    'Expected /FEYNMAN text shortcut in global search'
  );

  // 5. Empty / non-matching search returns clean empty array
  const emptyResults = searchWorkspace(
    PLAYBOOK_CATEGORIES,
    UTILITIES,
    PILLARS,
    'xyz_tidak_ada_sama_sekali_999'
  );
  assert.equal(emptyResults.length, 0);
});

test('WS-09 Layer 2 Semantic Quality Gate: 0 cross-domain leaks, 0 instructional examples, 0 PolaAI in copied prompts across all 178 contexts (ID & EN)', () => {
  const contexts = collectAllPromptContexts();
  assert.equal(contexts.length, 178);

  const FINANCE_CATS = new Set<CategoryId>([
    'keuangan-akuntansi',
    'tugas-harian-excel',
    'strategi-bisnis-riset',
    'presentasi-pitching',
    'presentasi-produk',
    'poster-selling',
    'produktivitas-operasional',
  ]);
  const SCHOOL_CATS = new Set<CategoryId>([
    'asisten-guru',
    'presentasi-bahan-ajar',
  ]);

  const semanticIssues: string[] = [];

  for (const lang of ['id', 'en'] as const) {
    for (const ctxMeta of contexts) {
      const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === ctxMeta.categoryId)!;
      const guide = cat.guides.find((g) => g.id === ctxMeta.guideId)!;
      const resolved = resolveGuidePromptContext(
        guide,
        ctxMeta.promptId,
        ctxMeta.pathwayId,
        lang,
        cat.id
      );
      const examples = buildExampleVariablesForPrompt(
        resolved.variableDefinitions,
        resolved.defaultVariables,
        lang,
        {
          categoryId: cat.id,
          guideId: guide.id,
          promptId: resolved.activePrompt.id,
          pathwayId: resolved.activePathway?.id,
        }
      );

      const localizedTemplate =
        lang === 'en'
          ? translateMasterPromptToEn(resolved.promptTemplate)
          : resolved.promptTemplate;
      const compiled = compilePrompt(
        localizedTemplate,
        examples,
        resolved.variableNames
      );

      // WS-07: Zero internal "PolaAI" wording inside copied Master Prompts
      if (/\bpolaai\b/i.test(compiled)) {
        semanticIssues.push(
          `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: compiled Master Prompt still mentions "PolaAI"`
        );
      }

      for (const def of resolved.variableDefinitions) {
        const ph = (def.placeholder ?? '').trim();
        const ex = (examples[def.name] ?? '').trim();
        const combined = `${ph} || ${ex}`;

        if (
          /Tuliskan .* sesuai konteks proyek Anda|Describe .* tailored to your project context/i.test(
            ph
          )
        ) {
          semanticIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: unmapped fallback placeholder on "${def.name}"`
          );
        }
        if (lang === 'en' && /^Contoh\s*:/i.test(ph)) {
          semanticIssues.push(
            `[en] ${ctxMeta.guideId}/${ctxMeta.promptId} :: Indonesian "Contoh:" leaked into EN placeholder for "${def.name}"`
          );
        }
        if (
          !FINANCE_CATS.has(cat.id) &&
          /(Harga jual Rp|HPP Rp|margin bersih 40%|Retail price \$25|COGS \$10)/i.test(
            combined
          )
        ) {
          semanticIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: finance leak on "${def.name}": ${combined}`
          );
        }
        if (
          !SCHOOL_CATS.has(cat.id) &&
          /(SMP Kelas VIII|IPA Terpadu|Grade 8 Science|pilihan ganda)/i.test(
            combined
          )
        ) {
          semanticIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: school leak on "${def.name}": ${combined}`
          );
        }
        if (/Q2 2027/i.test(combined)) {
          semanticIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: hardcoded Q2 2027 leak on "${def.name}"`
          );
        }
        if (
          /^(tempel|masukkan|isikan|tuliskan|paste|enter|input|describe)\s/i.test(
            ex
          )
        ) {
          semanticIssues.push(
            `[${lang}] ${ctxMeta.guideId}/${ctxMeta.promptId} :: instructional text in example for "${def.name}": ${ex}`
          );
        }
      }
    }
  }

  assert.deepEqual(
    semanticIssues.slice(0, 15),
    [],
    `Found ${semanticIssues.length} Layer 2 semantic issues:\n${semanticIssues.slice(0, 15).join('\n')}`
  );
});

test('WS-04 & WS-09 Mandatory Regression Fixtures: CR-01..CR-06, Substring Collision Protection, Conditional Non-Leakage & WS-05 n8n Steps', () => {
  const getCtx = (categoryId: CategoryId, guideId: string, promptId?: string) => {
    const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === categoryId)!;
    const guide = cat.guides.find((g) => g.id === guideId)!;
    const resolved = resolveGuidePromptContext(guide, promptId, undefined, 'id', categoryId);
    const examples = buildExampleVariablesForPrompt(
      resolved.variableDefinitions,
      resolved.defaultVariables,
      'id',
      {
        categoryId,
        guideId,
        promptId: resolved.activePrompt.id,
        pathwayId: resolved.activePathway?.id,
      }
    );
    return { resolved, examples };
  };

  // CR-01: /GOLDENHOUR (mp12-owner-golden)
  const cr01 = getCtx('edit-photo', 'color-grading-potret-editorial', 'mp12-owner-golden');
  const cr01LokasiPh = cr01.resolved.variableDefinitions.find((v) => v.name === 'Lokasi')?.placeholder ?? '';
  assert.equal(
    cr01LokasiPh,
    'Contoh: Taman terbuka saat sore hari, dengan pepohonan dan cahaya hangat.'
  );
  assert.equal(
    cr01.examples['Lokasi'],
    'Taman terbuka dengan pepohonan dan cahaya matahari sore menjelang matahari terbenam.'
  );
  assert.equal(/harga|hpp|margin|kas/i.test(cr01LokasiPh + cr01.examples['Lokasi']), false);

  // CR-02: /BLUEPRINT (mp12-owner-blueprint)
  const cr02 = getCtx('edit-photo', 'color-grading-potret-editorial', 'mp12-owner-blueprint');
  const cr02LabelPh = cr02.resolved.variableDefinitions.find((v) => v.name === 'Label Teknis')?.placeholder ?? '';
  assert.equal(
    cr02LabelPh,
    'Contoh: Tampak depan, tampak samping, garis ukur ilustratif, dan nama bagian objek.'
  );
  assert.equal(
    cr02.examples['Label Teknis'],
    'Tampak depan dan samping, garis proyeksi, penanda bagian utama objek, serta dimensi ilustratif jika diperlukan.'
  );
  assert.ok(
    cr02.resolved.promptTemplate.includes(
      'Jangan mengarang dimensi, ukuran teknis, maupun spesifikasi rekayasa'
    )
  );
  assert.equal(/85mm|1200W|baja tahan karat|garansi 2 tahun/i.test(cr02LabelPh + cr02.examples['Label Teknis']), false);

  // CR-03: Upscale 4K Foto Properti & Interior
  const cr03 = getCtx('upgrade-photo', 'upscale-properti-interior');
  const cr03MatPh = cr03.resolved.variableDefinitions.find((v) => v.name === 'Daftar Material')?.placeholder ?? '';
  assert.equal(
    cr03MatPh,
    'Contoh: Lantai marmer, panel kayu, sofa kain linen, dinding beton ekspos.'
  );
  assert.equal(
    cr03.examples['Daftar Material'],
    'Lantai marmer krem, panel kayu oak, sofa kain linen, dan jendela kaca berbingkai hitam.'
  );
  assert.equal(/smp|kelas|soal|ipa/i.test(cr03MatPh + cr03.examples['Daftar Material']), false);

  // CR-04: Sistem Repurposing: 1 Materi Jadi 10 Konten
  const cr04 = getCtx('bank-content', 'repurposing-1-jadi-10');
  assert.equal(
    cr04.examples['Topik Materi Utama'],
    'Video edukasi berdurasi 10 menit tentang cara menyusun strategi konten pemasaran untuk bisnis kecil.'
  );
  assert.equal(
    cr04.examples['Poin Inti Materi'],
    'Menentukan target audiens, memilih pilar konten, membuat hook, menyesuaikan format dengan platform, dan mengukur performa.'
  );
  assert.equal(
    /smp|kelas viii|ipa terpadu/i.test(
      (cr04.resolved.variableDefinitions.find((v) => v.name === 'Topik Materi Utama')?.placeholder ?? '') +
        cr04.examples['Topik Materi Utama'] +
        cr04.examples['Poin Inti Materi']
    ),
    false
  );

  // CR-05: Thumbnail YouTube (mp12-n01)
  const cr05 = getCtx('thumbnail-youtube', 'thumbnail-youtube-berbasis-tujuan', 'mp12-n01');
  assert.equal(
    cr05.examples['Target Audiens'],
    'Penonton usia remaja akhir hingga dewasa yang ingin belajar membuat video cinematic menggunakan AI.'
  );
  assert.equal(/umkm/i.test(cr05.examples['Target Audiens']), false);
  assert.equal(/80 kata/i.test(cr05.examples['Batas Kata']), false);

  // CR-06: All 14 Visual Shortcuts coherent & zero PolaAI leak
  for (const shortcut of CHEAT_POINT_SHORTCUTS) {
    const sc = getCtx(shortcut.subcategoryId, shortcut.guideId, shortcut.promptId);
    const compiled = compilePrompt(
      sc.resolved.promptTemplate,
      sc.examples,
      sc.resolved.variableNames
    );
    assert.equal(/\bpolaai\b/i.test(compiled), false, `${shortcut.code} must not contain PolaAI in compiled prompt`);
    assert.equal(/Harga jual Rp|SMP Kelas VIII|85mm|1200W/i.test(compiled), false, `${shortcut.code} must not have cross-domain leaks`);
  }

  // Substring collision protection (kas != lokasi/publikasi/ringkasan; materi != material)
  assert.equal(
    /harga|hpp|margin/i.test(
      resolveVariablePlaceholder('Lokasi', 'id', undefined, { categoryId: 'edit-photo' }) +
        resolveVariablePlaceholder('Platform Publikasi', 'id', undefined, { categoryId: 'poster-carousel' }) +
        resolveVariablePlaceholder('Ringkasan Pengalaman', 'id', undefined, { categoryId: 'static-web-mobile' })
    ),
    false
  );
  assert.equal(
    /smp|ipa|soal/i.test(
      resolveVariablePlaceholder('Daftar Material', 'id', undefined, { categoryId: 'upgrade-photo' }) +
        resolveVariablePlaceholder('Material', 'id', undefined, { categoryId: 'edit-photo' })
    ),
    false
  );

  // WS-03 C: Hidden conditional variable does NOT leak stale value into compiled prompt
  const uiux = getCtx('uiux-design-upgrade', 'uiux-universal-website-aplikasi');
  const staleRawValues: Record<string, string> = {
    ...uiux.examples,
    'Jenis Pekerjaan': 'Buat Desain Baru',
    'Permasalahan Existing': 'STALE_HIDDEN_VALUE_MUST_NOT_APPEAR',
  };
  const visibleDefs = uiux.resolved.variableDefinitions.filter((d) =>
    isVariableVisible(d, staleRawValues)
  );
  const visibleNames = new Set(visibleDefs.map((d) => d.name));
  assert.equal(visibleNames.has('Permasalahan Existing'), false);
  const effectiveValues: Record<string, string> = {};
  for (const [k, v] of Object.entries(staleRawValues)) {
    if (visibleNames.has(k)) effectiveValues[k] = v;
  }
  const compiledUiux = compilePrompt(
    uiux.resolved.promptTemplate,
    effectiveValues,
    uiux.resolved.variableNames
  );
  assert.equal(compiledUiux.includes('STALE_HIDDEN_VALUE_MUST_NOT_APPEAR'), false);

  // WS-05: automation-n8n executor guidance (4 exact steps, n8n.io link, NOT a chatbot, credential safety)
  const n8nLinks = getExternalAiLinksForDomain('automation', 'multi-role');
  assert.ok(n8nLinks.some((l) => l.id === 'n8n' && l.url === 'https://n8n.io/'));
  for (const lang of ['id', 'en'] as const) {
    const steps = getPostCopySteps('automation', 'multi-role', lang);
    assert.equal(steps.length, 4);
    const joined = steps.join(' ');
    assert.ok(/bukan chatbot|not a chatbot/i.test(joined));
    assert.ok(/json/i.test(joined));
    assert.ok(/api key/i.test(joined));
  }
});
