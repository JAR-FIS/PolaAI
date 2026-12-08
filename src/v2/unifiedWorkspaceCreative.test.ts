import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
  PILLARS,
  PLAYBOOK_CATEGORIES,
  UTILITIES,
  getCategoryById,
  getGuideById,
} from '../data/playbooks';
import {
  VISUAL_PROMPT_DESIGN_PROFILES,
  composeDesignPreferencesBlock,
  resolveDesignPreferencesForPrompt,
} from '../data/creativeDesignPreferences';
import {
  COLLABORATION_PROTOCOL_HEADING,
  composeMasterPromptFinal,
  countCollaborationProtocolOccurrences,
} from '../utils/collaborationProtocol';
import {
  resolveGuidePromptContext,
  searchWorkspace,
} from '../utils/promptParser';
import {
  UNIFIED_WORKSPACE_PILOT_GUIDE_IDS,
  getMissingRequiredVariableNames,
  getMotionPathwayRequirementNote,
  isUnifiedWorkspacePilotGuide,
  isVariableStrictlyRequired,
  resolveUnifiedDeepLinkTarget,
} from './unifiedWorkspaceHelpers';
import { resolvePromptOutputContract } from './promptOutputContract';
import { resolveAdaptiveGuideExperience } from './adaptiveGuideExperience';
import { translateGuideSummary } from '../i18n/catalogTranslationsEn';

test('Part A: Unified Workspace Pilot scope is strictly limited to 4 guides; other 54 guides remain untouched', () => {
  assert.deepEqual(
    [...UNIFIED_WORKSPACE_PILOT_GUIDE_IDS],
    [
      'reels-promosi-produk',
      'copywriting-marketing',
      'presentasi-slide-powerpoint',
      'desain-poster-acara-undangan',
    ]
  );

  let pilotCount = 0;
  let nonPilotCount = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      if (isUnifiedWorkspacePilotGuide(guide.id)) {
        pilotCount += 1;
      } else {
        nonPilotCount += 1;
      }
    }
  }
  assert.equal(pilotCount, 4);
  assert.equal(nonPilotCount, 54);

  // Backward-compatible deep-link mapping
  assert.equal(resolveUnifiedDeepLinkTarget('workflow'), 'help');
  assert.equal(resolveUnifiedDeepLinkTarget('cautions'), 'review');
  assert.equal(resolveUnifiedDeepLinkTarget('prompt'), 'prompt');
  assert.equal(
    resolveUnifiedDeepLinkTarget('workflow', 'mp12-copy-pas'),
    'prompt'
  );

  // Source guard: V2UnifiedGuideWorkspace does not render legacy stage tabs or mode toggles
  const unifiedSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/V2UnifiedGuideWorkspace.tsx'),
    'utf8'
  );
  assert.equal(unifiedSrc.includes('v2-toggle-full-guide-btn'), false);
  assert.equal(unifiedSrc.includes('tab-workflow'), false);
  assert.equal(unifiedSrc.includes('v2-guide-start-prompt-cta'), false);
  assert.equal(unifiedSrc.includes('type="file"'), false);
  assert.equal(unifiedSrc.includes('@google/genai'), false);
});

test('Part A3: Motion Graphic defaults to Google Gemini Neon with honest requirements for all 3 pathways', () => {
  const reels = getGuideById('video-motion-graphic', 'reels-promosi-produk');
  assert.ok(reels && reels.pathways);
  assert.deepEqual(
    reels.pathways.map((p) => p.id),
    ['google-gemini-neon', 'ai-video-generator', 'claude-code-remotion']
  );

  const defaultCtx = resolveGuidePromptContext(reels);
  assert.equal(defaultCtx.activePathway?.id, 'google-gemini-neon');

  // Explicit choice is still respected
  const remotionCtx = resolveGuidePromptContext(
    reels,
    undefined,
    'claude-code-remotion'
  );
  assert.equal(remotionCtx.activePathway?.id, 'claude-code-remotion');

  // Honest 1-line requirement notes never overclaim free/always easiest/universal
  for (const pwId of [
    'google-gemini-neon',
    'ai-video-generator',
    'claude-code-remotion',
  ]) {
    for (const lang of ['id', 'en'] as const) {
      const note = getMotionPathwayRequirementNote(pwId, lang);
      assert.ok(note && note.requirement.length > 20);
      assert.equal(
        /\bselalu paling mudah\b|\balways easiest\b|\b100% gratis\b|\bsemua akun pasti\b/i.test(
          note.requirement
        ),
        false,
        `Pathway note for ${pwId} (${lang}) must stay honest`
      );
    }
  }
});

test('Part B1 & B2: Two new creative playbooks exist with zero duplication, honest boundaries, and full search discovery', () => {
  // Pillar & subcategory verification without touching existing subcategories
  const presentasiUmum = getCategoryById('presentasi-umum');
  const posterAcara = getCategoryById('poster-acara-undangan');
  assert.ok(presentasiUmum && presentasiUmum.pillarId === 'presentasi-deck');
  assert.ok(posterAcara && posterAcara.pillarId === 'marketing-konten');

  // Existing neighbors untouched
  assert.ok(getCategoryById('presentasi-pitching'));
  assert.ok(getCategoryById('presentasi-produk'));
  assert.ok(getCategoryById('presentasi-bahan-ajar'));
  assert.ok(getCategoryById('poster-selling'));

  const pptGuide = getGuideById('presentasi-umum', 'presentasi-slide-powerpoint');
  const eventGuide = getGuideById(
    'poster-acara-undangan',
    'desain-poster-acara-undangan'
  );
  assert.ok(pptGuide);
  assert.ok(eventGuide);

  // Zero fake samples on both new playbooks
  assert.equal(pptGuide.samples.length, 0);
  assert.equal(eventGuide.samples.length, 0);

  // Both are Quick Start adaptive profiles with VERIFIED specific output contracts
  for (const [subId, guide] of [
    ['presentasi-umum', pptGuide],
    ['poster-acara-undangan', eventGuide],
  ] as const) {
    const exp = resolveAdaptiveGuideExperience({
      guide,
      subCategoryId: subId,
      activePrompt: guide.prompts[0],
      lang: 'id',
    });
    assert.equal(exp.pattern, 'quick-start');

    const contractId = resolvePromptOutputContract(
      guide,
      subId,
      guide.prompts[0],
      'id'
    );
    const contractEn = resolvePromptOutputContract(
      guide,
      subId,
      guide.prompts[0],
      'en'
    );
    assert.equal(contractId.verificationStatus, 'VERIFIED');
    assert.equal(contractEn.verificationStatus, 'VERIFIED');
    assert.equal(contractId.contractSource, 'specific');

    const enSummary = translateGuideSummary(guide, 'en');
    assert.notEqual(enSummary.title, guide.title);
    assert.ok(enSummary.description.length > 30);
  }

  // Honest PPTX boundary & no-fabrication rules
  assert.ok(/pptx/i.test(pptGuide.prompts[0].template));
  assert.ok(
    /jangan mengarang|tidak mengarang/i.test(pptGuide.prompts[0].template)
  );
  assert.ok(
    pptGuide.cautions.some((c) => /tidak menghasilkan file pptx/i.test(c.title))
  );

  // Honest Event Poster no-fabrication & AI text rendering caution
  assert.ok(
    /dilarang mengarang|jangan mengarang/i.test(eventGuide.prompts[0].template)
  );
  assert.ok(
    eventGuide.cautions.some((c) => /teks detail|qr code/i.test(c.title))
  );

  // Conditional "(Jika Relevan)" fields on Event Poster are never flagged as required errors
  const eventCtx = resolveGuidePromptContext(eventGuide);
  const dateVar = eventCtx.variableDefinitions.find(
    (v) => v.name === 'Tanggal dan Waktu (Jika Relevan)'
  );
  const locationVar = eventCtx.variableDefinitions.find(
    (v) => v.name === 'Lokasi atau Media Penyelenggaraan (Jika Relevan)'
  );
  assert.ok(dateVar && locationVar);
  assert.equal(isVariableStrictlyRequired(dateVar), false);
  assert.equal(isVariableStrictlyRequired(locationVar), false);

  const missingWithOnlyCore = getMissingRequiredVariableNames(
    eventCtx.variableDefinitions,
    {
      'Nama Acara': 'Seminar Komunitas Digital',
      'Jenis atau Konsep Acara': 'Seminar / Webinar',
      'Informasi Utama yang Perlu Ditampilkan':
        'Terbuka untuk umum, daftar via link panitia',
    }
  );
  assert.deepEqual(missingWithOnlyCore, []);

  // Search alias verification (B1 + B2)
  const pptQueries = [
    'ppt',
    'pptx',
    'powerpoint',
    'slide',
    'presentasi',
    'bikin ppt',
    'buat slide',
    'materi presentasi',
    'presentation',
  ];
  for (const q of pptQueries) {
    const results = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, q);
    assert.ok(
      results.some((r) => r.guideId === 'presentasi-slide-powerpoint'),
      `Expected Global Search query "${q}" to return presentasi-slide-powerpoint`
    );
  }

  const eventQueries = [
    'poster acara',
    'poster event',
    'flyer acara',
    'undangan',
    'seminar',
    'webinar',
    'kajian',
    'pengajian',
    'poster kegiatan',
    'event poster',
    'invitation',
  ];
  for (const q of eventQueries) {
    const results = searchWorkspace(PLAYBOOK_CATEGORIES, UTILITIES, PILLARS, q);
    assert.ok(
      results.some((r) => r.guideId === 'desain-poster-acara-undangan'),
      `Expected Global Search query "${q}" to return desain-poster-acara-undangan`
    );
  }
});

test('Part C: Creative Design Preferences integrate cleanly on visual prompts, deduplicate variables, support preset + custom, and stay off non-visual prompts', () => {
  // 1. Visual prompts resolve relevant contextual design preferences with ZERO duplicate variable names
  let mappedVisualPromptCount = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      for (const prompt of guide.prompts) {
        const ctx = resolveGuidePromptContext(
          guide,
          prompt.id,
          undefined,
          'id',
          cat.id
        );
        const fields = resolveDesignPreferencesForPrompt(
          prompt.id,
          ctx.variableNames
        );

        if (fields.length > 0) {
          mappedVisualPromptCount += 1;
          const nativeLower = new Set(
            ctx.variableNames.map((n) => n.toLowerCase())
          );
          for (const field of fields) {
            assert.equal(
              nativeLower.has(field.name.toLowerCase()),
              false,
              `Duplicate design preference "${field.name}" on ${prompt.id}`
            );
            assert.equal(isVariableStrictlyRequired(field), false);
          }

          // Photo-editing prompts must NEVER include font or CTA
          if (cat.id === 'edit-photo' || cat.id === 'upgrade-photo') {
            const keys = fields.map((f) => f.designPreferenceKey);
            assert.equal(
              keys.includes('font'),
              false,
              `Photo prompt ${prompt.id} must not expose font`
            );
            assert.equal(
              keys.includes('cta'),
              false,
              `Photo prompt ${prompt.id} must not expose CTA`
            );
          }

          // Thumbnail prompts must NOT force promotional CTA
          if (cat.id === 'thumbnail-youtube') {
            const keys = fields.map((f) => f.designPreferenceKey);
            assert.equal(
              keys.includes('cta'),
              false,
              `Thumbnail prompt ${prompt.id} must not force CTA`
            );
          }
        }
      }
    }
  }
  assert.equal(
    mappedVisualPromptCount,
    Object.keys(VISUAL_PROMPT_DESIGN_PROFILES).length,
    'Every audited visual profile must match its real catalog prompt and yield >= 1 deduplicated design preference'
  );

  // 2. Negative controls: non-visual prompts receive ZERO design preferences
  const nonVisualChecks: Array<[string, string]> = [
    ['copywriting-komunikasi', 'copywriting-marketing'],
    ['tugas-harian-excel', 'master-excel-surat-masuk-keluar'],
    ['keuangan-akuntansi', 'laporan-laba-rugi-analisis-kas'],
    ['dokumen-legal-kebijakan', 'draft-privacy-policy'],
  ];
  for (const [subId, guideId] of nonVisualChecks) {
    const guide = getGuideById(subId, guideId)!;
    const ctx = resolveGuidePromptContext(
      guide,
      undefined,
      undefined,
      'id',
      subId as any
    );
    const fields = resolveDesignPreferencesForPrompt(
      ctx.activePrompt.id,
      ctx.variableNames
    );
    assert.equal(
      fields.length,
      0,
      `Non-visual guide ${guideId} must NOT receive Creative Design Preferences`
    );
  }

  // 3. Preset + custom values compile cleanly BEFORE Work Instruction Guidelines with preview === copy parity
  const posterGuide = getGuideById(
    'poster-acara-undangan',
    'desain-poster-acara-undangan'
  )!;
  const posterCtx = resolveGuidePromptContext(posterGuide);
  const posterDesignFields = resolveDesignPreferencesForPrompt(
    posterCtx.activePrompt.id,
    posterCtx.variableNames
  );
  assert.ok(posterDesignFields.length >= 6);

  for (const lang of ['id', 'en'] as const) {
    // 3a. Empty ("Biarkan AI merekomendasikan") -> clean auto-recommend directive, zero [placeholders]
    const emptyBlock = composeDesignPreferencesBlock(
      posterDesignFields,
      {},
      lang
    );
    assert.ok(emptyBlock.length > 20);
    assert.equal(/\[[^\]]+\]/.test(emptyBlock), false);

    const composedEmpty = composeMasterPromptFinal(
      posterCtx.promptTemplate,
      { 'Nama Acara': 'Seminar Teknologi 2026' },
      {
        allowedVariables: posterCtx.variableNames,
        lang,
        designPreferencesBlock: emptyBlock,
      }
    );
    assert.equal(
      composedEmpty.segments.map((s) => s.content).join(''),
      composedEmpty.compiledPrompt
    );
    assert.equal(
      countCollaborationProtocolOccurrences(composedEmpty.compiledPrompt),
      1
    );

    // 3b. Preset + custom values -> reflected verbatim BEFORE Work Instruction Guidelines
    const filledBlock = composeDesignPreferencesBlock(
      posterDesignFields,
      {
        'Preferensi Gaya Desain': 'Editorial / Modern',
        'Preferensi Palet Warna':
          'Navy gelap & emas champagne (#0F172A, #D4AF37)',
        'Preferensi CTA': 'Daftar via bit.ly/seminar-2026 sebelum 20 Mei',
      },
      lang
    );
    assert.ok(filledBlock.includes('Editorial / Modern'));
    assert.ok(filledBlock.includes('Navy gelap & emas champagne'));
    assert.ok(filledBlock.includes('bit.ly/seminar-2026'));

    const composedFilled = composeMasterPromptFinal(
      posterCtx.promptTemplate,
      { 'Nama Acara': 'Seminar Teknologi 2026' },
      {
        allowedVariables: posterCtx.variableNames,
        lang,
        designPreferencesBlock: filledBlock,
      }
    );
    assert.equal(
      composedFilled.segments.map((s) => s.content).join(''),
      composedFilled.compiledPrompt
    );
    assert.equal(
      countCollaborationProtocolOccurrences(composedFilled.compiledPrompt),
      1
    );
    const designIdx = composedFilled.compiledPrompt.indexOf('Editorial / Modern');
    const guidelinesIdx = composedFilled.compiledPrompt.indexOf(
      COLLABORATION_PROTOCOL_HEADING[lang]
    );
    assert.ok(
      designIdx > 0 && guidelinesIdx > designIdx,
      'Design preferences block must appear before Work Instruction Guidelines'
    );
  }
});
