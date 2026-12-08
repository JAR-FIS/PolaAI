import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PLAYBOOK_CATEGORIES, getGuideById } from '../data/playbooks';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import {
  extractVariables,
  isNonVariableMarker,
  normalizeLegacyPromptVariables,
  resolveGuidePromptContext,
} from '../utils/promptParser';
import {
  localizePromptTemplate,
  translatePromptMeta,
} from '../i18n/catalogTranslationsEn';
import { EXPLICIT_PROMPT_TITLE_EN } from '../i18n/promptTranslationsEn';
import {
  VERIFIED_VISUAL_SHORTCUT_SAMPLE_MAP,
  VISUAL_SHORTCUT_TEMPLATE_SPECS,
  resolveVerifiedVisualShortcutSample,
  resolveVisualShortcutModeComparison,
} from './visualShortcutAudit';
import {
  describeSampleApplyImpact,
  resolveSamplePromptAssociation,
} from './promptSampleAssociation';
import {
  PROMPT_ARCHETYPE_BINDINGS,
  SPECIFIC_PROMPT_CONTRACTS,
  resolvePromptOutputContract,
} from './promptOutputContract';

test('Phase 6B.1 CR-07: mp12-owner-colorize replaces viral/financial boilerplate with approved photo authenticity guardrail in ID & EN', () => {
  const guide = getGuideById('upgrade-photo', 'restorasi-dan-colorize-foto')!;
  const ctx = resolveGuidePromptContext(guide);
  const colorize = ctx.prompts.find((p) => p.id === 'mp12-owner-colorize')!;
  assert.ok(colorize);

  assert.ok(!/pasti viral|hasil finansial/i.test(colorize.template));
  assert.ok(
    colorize.template.includes(
      'Pertahankan identitas wajah, komposisi, tekstur, dan detail historis foto sumber sejauh memungkinkan.'
    )
  );
  assert.ok(
    colorize.template.includes(
      'Jika warna asli tidak diketahui, nyatakan bahwa warna hasil rekonstruksi merupakan perkiraan, bukan fakta historis.'
    )
  );
  assert.ok(
    colorize.template.includes('Jelaskan batasan alat AI yang digunakan.')
  );
  assert.deepEqual(
    colorize.variables?.map((v) => v.name),
    [
      'Foto Hitam Putih',
      'Era/Referensi Warna',
      'Bagian Tidak Pasti',
      'Tingkat Realisme',
    ]
  );

  const enTemplate = localizePromptTemplate(colorize, 'en');
  assert.ok(!/viral|financial/i.test(enTemplate));
  assert.ok(
    enTemplate.includes(
      'Preserve the facial identity, composition, texture, and historical details of the source photo'
    )
  );
  assert.ok(
    enTemplate.includes(
      'reconstructed colors are estimates rather than historical facts'
    )
  );
});

test('Phase 6B.1 CR-08: film-pendek-brand-story uses [Tagline Brand], keeps backward compatibility, and preserves [Tagline] lyric marker on jingle-brand-iklan', () => {
  const brandGuide = getGuideById('video-cinematic', 'film-pendek-brand-story')!;
  const ctx = resolveGuidePromptContext(brandGuide);
  const kickoff = ctx.prompts.find(
    (p) => p.id === 'film-pendek-brand-story-kickoff'
  )!;
  assert.ok(kickoff);

  assert.ok(kickoff.template.includes('[Tagline Brand]'));
  assert.ok(!kickoff.template.includes('[Tagline]\n'));
  const vars = extractVariables(kickoff.template);
  assert.ok(vars.includes('Tagline Brand'));
  assert.equal(vars.length, 5);

  const enTemplate = localizePromptTemplate(kickoff, 'en');
  assert.ok(enTemplate.includes('[Tagline Brand]'));

  // All samples of film-pendek-brand-story match kickoff placeholders with 0 unmatched keys
  for (const sample of brandGuide.samples) {
    const impact = describeSampleApplyImpact({
      guide: brandGuide,
      sample,
      activePrompt: kickoff,
      kickoffPrompt: kickoff,
      currentValues: {},
      lang: 'id',
    });
    assert.deepEqual(impact.unmatchedSampleVarKeys, []);
    assert.ok(sample.defaultVariables?.['Tagline Brand']);
  }

  // Legacy saved input key `Tagline` maps seamlessly to `Tagline Brand`
  const migrated = normalizeLegacyPromptVariables(
    'film-pendek-brand-story-kickoff',
    { Tagline: 'Cerita Asli Nusantara' }
  );
  assert.equal(migrated['Tagline Brand'], 'Cerita Asli Nusantara');

  // Explicit `Tagline Brand` is never overwritten by legacy `Tagline`
  const preserved = normalizeLegacyPromptVariables(
    'film-pendek-brand-story-kickoff',
    { Tagline: 'Lama', 'Tagline Brand': 'Baru' }
  );
  assert.equal(preserved['Tagline Brand'], 'Baru');

  // CRITICAL: `tagline` remains in NON_VARIABLE_BRACKET_MARKERS for jingle lyric tags
  assert.equal(isNonVariableMarker('Tagline'), true);
  const jingleGuide = getGuideById('jingle-musik', 'jingle-brand-iklan')!;
  const jingleKickoff = resolveGuidePromptContext(jingleGuide).activePrompt;
  const jingleVars = extractVariables(jingleKickoff.template);
  assert.ok(!jingleVars.includes('Tagline'));
  assert.ok(jingleVars.includes('Tagline Brand'));
});

test('Phase 6B.1 CR-09: jingle-laundry-ekspres splits Genre Musik & Instrumen cleanly with 0 unmatched keys', () => {
  const jingleGuide = getGuideById('jingle-musik', 'jingle-brand-iklan')!;
  const jingleKickoff = resolveGuidePromptContext(jingleGuide).activePrompt;
  const laundrySample = jingleGuide.samples.find(
    (s) => s.id === 'jingle-laundry-ekspres'
  )!;
  assert.ok(laundrySample);
  assert.equal(laundrySample.defaultVariables?.['Genre Musik'], 'Upbeat Pop');
  assert.equal(
    laundrySample.defaultVariables?.['Instrumen'],
    'Ukulele, tepuk tangan ritmis, dan synth bell.'
  );
  assert.equal(laundrySample.defaultVariables?.['Genre & Instrumen'], undefined);

  const impact = describeSampleApplyImpact({
    guide: jingleGuide,
    sample: laundrySample,
    activePrompt: jingleKickoff,
    kickoffPrompt: jingleKickoff,
    currentValues: { 'Nama Brand': 'Sudah Diisi User' },
    lang: 'id',
  });
  assert.deepEqual(impact.unmatchedSampleVarKeys, []);
  assert.equal(impact.willOverwriteUserInputs, true);
  assert.equal(impact.filledUserFieldCount, 1);
});

test('Phase 6B.1 CR-10: all 16 previously unlocalized Master Prompt titles have explicit EN localizations without changing template substance', () => {
  const expected16 = [
    'mp12-owner-cinematic',
    'mp12-owner-luxury',
    'mp12-owner-travel',
    'mp12-fantasy-karakter',
    'mp12-poster-ilustratif',
    'mp12-dunia-fantasi',
    'mp12-cyberpunk-city',
    'mp12-stasiun-space',
    'mp12-neon-desert',
    'mp12-n02',
    'mp12-riset-kompetitor',
    'mp12-artikel-edukasi-seo',
    'mp12-n04',
    'mp12-f07',
    'mp12-e03',
    'mp12-todo',
  ];

  assert.equal(Object.keys(EXPLICIT_PROMPT_TITLE_EN).length, 16);
  for (const id of expected16) {
    assert.ok(EXPLICIT_PROMPT_TITLE_EN[id], `Missing explicit EN title for ${id}`);
  }

  // Verify Indonesian words no longer leak in EN titles for the localized entries
  const byId = new Map<string, ReturnType<typeof resolveGuidePromptContext>['prompts'][number]>();
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const g of cat.guides) {
      for (const p of resolveGuidePromptContext(g).prompts) {
        byId.set(p.id, p);
      }
    }
  }
  assert.equal(
    translatePromptMeta(byId.get('mp12-stasiun-space')!, 'en').title,
    'Conceptual Space Station Interior'
  );
  assert.equal(
    translatePromptMeta(byId.get('mp12-f07')!, 'en').title,
    'Unit COGS, Overhead, Yield & Waste'
  );
  assert.equal(
    translatePromptMeta(byId.get('mp12-e03')!, 'en').title,
    'Diagnostics, Remedial & Enrichment'
  );
  assert.equal(
    translatePromptMeta(byId.get('mp12-n04')!, 'en').title,
    'Google Apps Script + Dashboard (Sheets → Web App)'
  );
});

test('Phase 6B.1 Visual Shortcut Integrity & CR-11 Template-Accurate Short vs Master Prompt comparison (all 14 shortcuts)', () => {
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);
  assert.equal(Object.keys(VISUAL_SHORTCUT_TEMPLATE_SPECS).length, 14);

  const detailViewSrc = readFileSync(
    resolve(process.cwd(), 'src/v2/components/tools/ShortcutDetailView.tsx'),
    'utf8'
  );
  assert.ok(
    !detailViewSrc.includes('guide?.samples.find((s) => Boolean(s.beforeAfter))'),
    'ShortcutDetailView must NOT fall back to the first beforeAfter sample of the parent guide'
  );

  const englishMasterPromptShortcuts = new Set([
    '/THROUGHOBJECT',
    '/WORMSVIEW',
    '/FREEZEACTION',
    '/CLONEEFFECT',
    '/SYMMETRICALSHOT',
    '/24MMWIDE',
    '/HANDWRITER',
    '/360VIEW',
  ]);

  for (const item of CHEAT_POINT_SHORTCUTS) {
    assert.ok(VERIFIED_VISUAL_SHORTCUT_SAMPLE_MAP[item.code]);
    const guide = getGuideById(item.subcategoryId, item.guideId)!;
    const linkedPrompt = guide.prompts.find((p) => p.id === item.promptId)!;
    assert.ok(linkedPrompt);

    const { sample } = resolveVerifiedVisualShortcutSample(item, guide);
    assert.equal(sample, null, `${item.code} has 0 verified samples`);

    const cmpId = resolveVisualShortcutModeComparison(item, linkedPrompt, 'id');
    const cmpEn = resolveVisualShortcutModeComparison(item, linkedPrompt, 'en');

    assert.notEqual(
      cmpId.shortPromptMode.targetAiApp,
      cmpId.masterPromptMode.targetAiApp
    );
    assert.notEqual(cmpId.masterPromptMode.actualOutput, cmpEn.masterPromptMode.actualOutput);

    // Only the 8 mp13-cheat-* prompts explicitly request English execution prompts
    if (englishMasterPromptShortcuts.has(item.code)) {
      assert.ok(
        cmpId.masterPromptMode.actualOutput.includes('Bahasa Inggris'),
        `${item.code} template requests English execution prompt`
      );
    } else {
      assert.ok(
        !cmpId.masterPromptMode.actualOutput.includes('Bahasa Inggris'),
        `${item.code} (mp12-owner-*) must NOT falsely claim English output`
      );
    }

    // /HANDWRITER does not require photo upload; the other 13 do
    if (item.code === '/HANDWRITER') {
      assert.ok(cmpId.shortPromptMode.actualOutput.includes('tanpa unggah foto'));
    } else {
      assert.ok(cmpId.shortPromptMode.targetAiApp.includes('unggah foto'));
    }
  }
});

test('Phase 6B.1 CR-11 Targeted Output Contracts: distinct deliverables, target AI apps, and follow-up behaviors by promptId & pathwayId (ID & EN)', () => {
  // 1. Naskah YouTube vs Brand Story Short Film (SAME guide, DIFFERENT deliverables!)
  const brandGuide = getGuideById('video-cinematic', 'film-pendek-brand-story')!;
  const brandPrompts = resolveGuidePromptContext(brandGuide).prompts;
  const brandKickoff = brandPrompts.find(
    (p) => p.id === 'film-pendek-brand-story-kickoff'
  )!;
  const ytScript = brandPrompts.find((p) => p.id === 'mp12-script-youtube')!;

  const ytId = resolvePromptOutputContract(brandGuide, 'video-cinematic', ytScript, 'id');
  const ytEn = resolvePromptOutputContract(brandGuide, 'video-cinematic', ytScript, 'en');
  const brandKickoffId = resolvePromptOutputContract(
    brandGuide,
    'video-cinematic',
    brandKickoff,
    'id'
  );

  assert.equal(ytId.contractSource, 'specific');
  assert.equal(ytId.deliverableType, 'text-draft');
  assert.ok(ytId.expectedOutput.includes('outline timecode'));
  assert.ok(ytId.expectedOutput.includes('B-roll'));
  assert.ok(ytId.expectedOutput.includes('catatan fakta'));
  assert.ok(ytId.expectedOutput.includes('CTA'));
  assert.ok(ytId.expectedOutput.includes('bukan storyboard'));
  assert.ok(!/prompt eksekusi video/i.test(ytId.expectedOutput));
  assert.ok(ytEn.expectedOutput.includes('timecode outline'));
  assert.ok(ytEn.expectedOutput.includes('B-roll'));
  assert.notEqual(ytId.expectedOutput, brandKickoffId.expectedOutput);
  assert.notEqual(ytId.deliverableType, brandKickoffId.deliverableType);

  // 2. Presentasi B2B + Pitch Deck 4 prompts in SAME guide with DIFFERENT deliverables & follow-ups
  const proposalGuide = getGuideById('presentasi-pitching', 'proposal-tender-klien-b2b')!;
  const proposalKickoff = resolveGuidePromptContext(proposalGuide).activePrompt;
  const propId = resolvePromptOutputContract(
    proposalGuide,
    'presentasi-pitching',
    proposalKickoff,
    'id'
  );
  const propEn = resolvePromptOutputContract(
    proposalGuide,
    'presentasi-pitching',
    proposalKickoff,
    'en'
  );
  assert.ok(propId.expectedOutput.includes('bukan file PPTX final'));
  assert.ok(propEn.expectedOutput.includes('not a final PPTX file'));

  const pitchGuide = getGuideById('presentasi-pitching', 'pitch-deck-investor-10-slide')!;
  const pitchPrompts = resolveGuidePromptContext(pitchGuide).prompts;
  const pitchKickoff = pitchPrompts.find(
    (p) => p.id === 'pitch-deck-investor-10-slide-kickoff'
  )!;
  const pitchSim = pitchPrompts.find((p) => p.id === 'mp12-simulasi-investor')!;
  const pitchResearch = pitchPrompts.find(
    (p) => p.id === 'mp12-creative-pitch-research'
  )!;

  const simC = resolvePromptOutputContract(pitchGuide, 'presentasi-pitching', pitchSim, 'id');
  const resC = resolvePromptOutputContract(
    pitchGuide,
    'presentasi-pitching',
    pitchResearch,
    'id'
  );
  const deckC = resolvePromptOutputContract(
    pitchGuide,
    'presentasi-pitching',
    pitchKickoff,
    'id'
  );
  assert.equal(simC.deliverableType, 'qa-review');
  assert.equal(simC.requiresFollowUpStage, false);
  assert.ok(simC.expectedOutput.includes('Simulasi sesi tanya-jawab investor'));
  assert.ok(resC.targetAiApp.includes('AI Riset Web'));
  assert.notEqual(simC.expectedOutput, deckC.expectedOutput);
  assert.notEqual(resC.expectedOutput, deckC.expectedOutput);

  // 3. Restorasi & Colorization: 3 distinct contracts in SAME guide
  const restGuide = getGuideById('upgrade-photo', 'restorasi-dan-colorize-foto')!;
  const restPrompts = resolveGuidePromptContext(restGuide).prompts;
  const cRestore = resolvePromptOutputContract(
    restGuide,
    'upgrade-photo',
    restPrompts.find((p) => p.id === 'mp12-owner-restore')!,
    'id'
  );
  const cUpscale = resolvePromptOutputContract(
    restGuide,
    'upgrade-photo',
    restPrompts.find((p) => p.id === 'mp12-owner-upscale')!,
    'id'
  );
  const cColorize = resolvePromptOutputContract(
    restGuide,
    'upgrade-photo',
    restPrompts.find((p) => p.id === 'mp12-owner-colorize')!,
    'id'
  );
  assert.ok(cRestore.expectedOutput.includes('restorasi foto konservatif'));
  assert.ok(cUpscale.expectedOutput.includes('tidak semua detail hilang'));
  assert.ok(cColorize.expectedOutput.includes('perkiraan bukan fakta historis'));
  assert.notEqual(cRestore.expectedOutput, cColorize.expectedOutput);

  // 4. Motion Graphic multi-pathway: contract changes by pathwayId!
  const motionGuide = getGuideById('video-motion-graphic', 'reels-promosi-produk')!;
  const motionKickoff = resolveGuidePromptContext(motionGuide).prompts.find(
    (p) => p.id === 'reels-promosi-produk-kickoff'
  )!;
  const pathways = motionGuide.pathways ?? [];
  assert.equal(pathways.length, 3);
  const pwRemotion = pathways.find((pw) => pw.id === 'claude-code-remotion')!;
  const pwNeon = pathways.find((pw) => pw.id === 'google-gemini-neon')!;
  const pwVideoGen = pathways.find((pw) => pw.id === 'ai-video-generator')!;

  const cRem = resolvePromptOutputContract(
    motionGuide,
    'video-motion-graphic',
    motionKickoff,
    'id',
    pwRemotion
  );
  const cNeon = resolvePromptOutputContract(
    motionGuide,
    'video-motion-graphic',
    motionKickoff,
    'id',
    pwNeon
  );
  const cVid = resolvePromptOutputContract(
    motionGuide,
    'video-motion-graphic',
    motionKickoff,
    'id',
    pwVideoGen
  );
  assert.equal(cRem.contractKey, 'reels-promosi-produk-kickoff::claude-code-remotion');
  assert.equal(cNeon.contractKey, 'reels-promosi-produk-kickoff::google-gemini-neon');
  assert.equal(cVid.contractKey, 'reels-promosi-produk-kickoff::ai-video-generator');
  assert.ok(cRem.expectedOutput.includes('Claude Code + Remotion'));
  assert.ok(cNeon.expectedOutput.includes('Gemini Task Model Neon'));
  assert.ok(cVid.expectedOutput.includes('AI Video Generator'));
  assert.notEqual(cRem.followUpStageNote, cNeon.followUpStageNote);

  // 5. Vibe Coding: planner vs PRD audit vs QA checklist vs debugging vs SQL vs single-agent polish
  const vibeGuide = getGuideById(
    'vibe-coding-fullstack',
    'arsitektur-multi-role-vibe-coding'
  )!;
  const vibePrompts = resolveGuidePromptContext(vibeGuide).prompts;
  const cAgentA = resolvePromptOutputContract(
    vibeGuide,
    'vibe-coding-fullstack',
    vibePrompts.find((p) => p.id === 'vibe-kickoff-agent-a')!,
    'id'
  );
  const cPrdAudit = resolvePromptOutputContract(
    vibeGuide,
    'vibe-coding-fullstack',
    vibePrompts.find((p) => p.id === 'vibe-audit-prd-gap')!,
    'id'
  );
  const cDebug = resolvePromptOutputContract(
    vibeGuide,
    'vibe-coding-fullstack',
    vibePrompts.find((p) => p.id === 'mp12-debugging')!,
    'id'
  );
  const cSql = resolvePromptOutputContract(
    vibeGuide,
    'vibe-coding-fullstack',
    vibePrompts.find((p) => p.id === 'mp12-sql')!,
    'id'
  );
  assert.equal(cAgentA.deliverableType, 'planning-blueprint');
  assert.equal(cPrdAudit.deliverableType, 'qa-review');
  assert.equal(cDebug.deliverableType, 'qa-review');
  assert.equal(cSql.deliverableType, 'code-prototype');
  assert.ok(cSql.expectedOutput.includes('SQL'));
  assert.ok(cPrdAudit.expectedOutput.includes('bukan kode'));

  // 6. Specific supplementary prompts in same guide: finance glossary vs journal, proofread vs prompt-optimizer
  const finGuide = getGuideById(
    'keuangan-akuntansi',
    'laporan-laba-rugi-analisis-kas'
  )!;
  const finPrompts = resolveGuidePromptContext(finGuide).prompts;
  const cGloss = resolvePromptOutputContract(
    finGuide,
    'keuangan-akuntansi',
    finPrompts.find((p) => p.id === 'mp12-glosarium-finance')!,
    'id'
  );
  const cF01 = resolvePromptOutputContract(
    finGuide,
    'keuangan-akuntansi',
    finPrompts.find((p) => p.id === 'mp12-f01')!,
    'id'
  );
  assert.equal(cGloss.requiresFollowUpStage, false);
  assert.equal(cGloss.deliverableType, 'text-draft');
  assert.equal(cF01.requiresFollowUpStage, true);
  assert.equal(cF01.deliverableType, 'spreadsheet-spec');

  const prodGuide = getGuideById(
    'produktivitas-operasional',
    'produktivitas-dan-kegiatan'
  )!;
  const prodPrompts = resolveGuidePromptContext(prodGuide).prompts;
  const cProof = resolvePromptOutputContract(
    prodGuide,
    'produktivitas-operasional',
    prodPrompts.find((p) => p.id === 'mp12-proofread')!,
    'id'
  );
  const cOpt = resolvePromptOutputContract(
    prodGuide,
    'produktivitas-operasional',
    prodPrompts.find((p) => p.id === 'mp12-prompt-optimizer')!,
    'id'
  );
  assert.equal(cProof.requiresFollowUpStage, false);
  assert.equal(cOpt.requiresFollowUpStage, true);
  assert.equal(cOpt.deliverableType, 'execution-prompt');

  // 7. Unknown/unmapped prompt triggers honest NEEDS REVIEW fallback (NO category fallback!)
  const unmapped = resolvePromptOutputContract(
    proposalGuide,
    'presentasi-pitching',
    {
      id: 'hypothetical-unmapped-prompt',
      title: 'Test',
      intent: 'Test',
      kind: 'supplementary',
      template: 'Test',
    },
    'id'
  );
  assert.equal(unmapped.contractSource, 'needs-review');
  assert.equal(unmapped.verificationStatus, 'NEEDS REVIEW');
  assert.ok(unmapped.expectedOutput.includes('NEEDS REVIEW'));
});

test('Phase 6B.1 CR-11 Complete Coverage & ID/EN Consistency across all 56 guides and 176 Master Prompts (0 NEEDS REVIEW, 0 orphan bindings)', () => {
  let guideCount = 0;
  let promptCount = 0;
  let sampleCount = 0;
  let specificCount = 0;
  let reusableCount = 0;
  const allPromptIds = new Set<string>();

  for (const sub of PLAYBOOK_CATEGORIES) {
    for (const guide of sub.guides) {
      guideCount++;
      sampleCount += guide.samples.length;
      const ctx = resolveGuidePromptContext(
        guide,
        undefined,
        undefined,
        'id',
        sub.id
      );

      for (const prompt of ctx.prompts) {
        promptCount++;
        allPromptIds.add(prompt.id);

        const idContract = resolvePromptOutputContract(
          guide,
          sub.id,
          prompt,
          'id',
          ctx.activePathway
        );
        const enContract = resolvePromptOutputContract(
          guide,
          sub.id,
          prompt,
          'en',
          ctx.activePathway
        );

        assert.equal(idContract.verificationStatus, 'VERIFIED', `Unverified prompt: ${prompt.id}`);
        assert.equal(enContract.verificationStatus, 'VERIFIED');
        assert.notEqual(idContract.contractSource, 'needs-review');
        assert.notEqual(
          idContract.expectedOutput,
          enContract.expectedOutput,
          `EN expectedOutput must be localized for ${prompt.id}`
        );
        assert.notEqual(
          idContract.followUpStageNote,
          enContract.followUpStageNote,
          `EN followUpStageNote must be localized for ${prompt.id}`
        );

        if (idContract.contractSource === 'specific') specificCount++;
        else if (idContract.contractSource === 'reusable') reusableCount++;
      }
    }
  }

  assert.equal(guideCount, 58);
  assert.equal(promptCount, 178);
  assert.equal(sampleCount, 69);
  assert.equal(specificCount + reusableCount, 178);

  // Zero orphan bindings
  for (const id of Object.keys(PROMPT_ARCHETYPE_BINDINGS)) {
    assert.ok(allPromptIds.has(id), `Orphan archetype binding: ${id}`);
  }
  for (const key of Object.keys(SPECIFIC_PROMPT_CONTRACTS)) {
    const baseId = key.split('::')[0];
    assert.ok(allPromptIds.has(baseId), `Orphan specific contract: ${key}`);
  }
});

test('Phase 6B.1 Prompt-Sample Association: never silently misassociates or clobbers inputs', () => {
  const editGuide = getGuideById('edit-photo', 'color-grading-potret-editorial')!;
  const ctx = resolveGuidePromptContext(editGuide, undefined, undefined, 'id', 'edit-photo');
  const kickoff = ctx.prompts[0];
  const goldenPrompt = ctx.prompts.find((p) => p.id === 'mp12-owner-golden')!;
  const firstSample = editGuide.samples[0];

  const assocOnSupplementary = resolveSamplePromptAssociation(
    editGuide,
    firstSample,
    goldenPrompt,
    'id'
  );
  assert.equal(assocOnSupplementary.kind, 'guide-general-visual');
  assert.equal(assocOnSupplementary.appliesToActivePrompt, false);

  const impact = describeSampleApplyImpact({
    guide: editGuide,
    sample: firstSample,
    activePrompt: goldenPrompt,
    kickoffPrompt: kickoff,
    currentValues: { Lokasi: 'Pantai Bali' },
    lang: 'id',
  });
  assert.equal(impact.willSwitchPrompt, true);
  assert.equal(impact.willOverwriteUserInputs, true);
  assert.equal(impact.filledUserFieldCount, 1);
  assert.ok(impact.summaryPoints.length >= 2);
});

test('Phase 6B.1 Semantic Audit Register Markdown: updated with CR-07..CR-11 closure and covers all 56 guides, 176 prompts, 69 samples, and 14 visual shortcuts', () => {
  const registerPath = resolve(
    process.cwd(),
    'docs/phase-6b1-semantic-audit-register.md'
  );
  assert.ok(existsSync(registerPath), 'Audit register markdown must exist');
  const content = readFileSync(registerPath, 'utf8');

  assert.ok(
    content.includes('BUKAN pengujian empiris'),
    'Register must explicitly distinguish semantic audit from empirical external AI testing'
  );
  assert.ok(content.includes('CR-07'));
  assert.ok(content.includes('CR-08'));
  assert.ok(content.includes('CR-09'));
  assert.ok(content.includes('CR-10'));
  assert.ok(content.includes('CR-11'));
  assert.ok(content.includes('PHASE 6B.1 — CLOSED'));

  for (const sub of PLAYBOOK_CATEGORIES) {
    for (const guide of sub.guides) {
      assert.ok(content.includes(`\`${guide.id}\``));
      const ctx = resolveGuidePromptContext(guide, undefined, undefined, 'id', sub.id);
      for (const prompt of ctx.prompts) {
        assert.ok(content.includes(`\`${prompt.id}\``));
      }
      for (const sample of guide.samples) {
        assert.ok(content.includes(`\`${sample.id}\``));
      }
    }
  }

  for (const vs of CHEAT_POINT_SHORTCUTS) {
    assert.ok(content.includes(`\`${vs.code}\``));
  }
});
