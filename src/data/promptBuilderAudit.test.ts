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
