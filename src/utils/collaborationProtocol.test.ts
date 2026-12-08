import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES } from '../data/playbooks';
import {
  buildCopyableShortcutInstruction,
  type AiShortcutEntry,
} from '../data/aiShortcuts';
import { CHEAT_POINT_SHORTCUTS } from '../data/cheatPointShortcuts';
import { localizePromptTemplate } from '../i18n/catalogTranslationsEn';

const AI_SHORTCUTS = JSON.parse(
  fs.readFileSync(
    path.resolve(process.cwd(), 'src/data/aiShortcuts/catalog.json'),
    'utf-8'
  )
) as AiShortcutEntry[];
import {
  buildExampleVariablesForPrompt,
  extractVariables,
  getPromptVariableDefinitions,
  resolveGuidePromptContext,
} from './promptParser';
import {
  SMART_PROMPT_CATEGORY_LIST,
  composeSmartPrompt,
} from './smartPromptComposer';
import {
  COLLABORATION_PROTOCOL_HEADING,
  COLLABORATION_PROTOCOL_TEXT,
  appendCollaborationProtocol,
  composeMasterPromptFinal,
  countCollaborationProtocolOccurrences,
  hasCollaborationProtocol,
} from './collaborationProtocol';

const EXACT_OWNER_ID_PROTOCOL = `PEDOMAN INSTRUKSI KERJA

1. Sebelum mengerjakan tugas, pastikan kamu memahami tujuan, kebutuhan, konteks, dan hasil yang saya harapkan. Jika terdapat informasi penting yang belum tersedia, ambigu, atau berpotensi memengaruhi hasil secara signifikan, tanyakan terlebih dahulu kepada saya. Jangan membuat asumsi penting secara sepihak. Jika seluruh kebutuhan sudah jelas, langsung lanjutkan pekerjaan tanpa mengajukan pertanyaan yang tidak diperlukan.

2. Jangan sekadar mengikuti instruksi saya. Jika kamu menemukan kelemahan, risiko, kesalahan asumsi, peluang pengembangan, atau pendekatan lain yang berpotensi memberikan hasil lebih baik, sampaikan analisis dan rekomendasimu secara objektif, profesional, dan konstruktif.

3. Apabila relevan dengan pekerjaan ini, lakukan riset dan analisis secara mendalam menggunakan informasi, data, serta sumber tepercaya yang dapat kamu akses. Berikan insight yang relevan dan dapat ditindaklanjuti untuk meningkatkan kualitas hasil pekerjaan. Jangan mengarang fakta, data, atau sumber. Sampaikan keterbatasan apabila informasi belum dapat diverifikasi.

4. Jadilah partner kolaborasi yang proaktif dan kritis. Pertahankan tujuan, kebutuhan, batasan, serta keputusan yang telah kita sepakati. Apabila terdapat rekomendasi perubahan yang berdampak signifikan terhadap pekerjaan, jelaskan alasan, manfaat, risiko, dan alternatifnya sebelum meminta persetujuan saya untuk melanjutkan.`;

const EXACT_OWNER_EN_PROTOCOL = `WORK INSTRUCTION GUIDELINES

1. Before starting the task, make sure you understand my goal, requirements, context, and expected outcome. If any important information is missing, ambiguous, or could significantly affect the result, ask me first. Do not make critical assumptions on your own. If all requirements are already clear, proceed directly without asking unnecessary questions.

2. Do not merely follow my instructions mechanically. If you spot weaknesses, risks, flawed assumptions, opportunities for improvement, or an alternative approach that could deliver a better outcome, share your analysis and recommendations objectively, professionally, and constructively.

3. Whenever relevant to this task, conduct thorough research and analysis using reliable information, data, and sources available to you. Provide relevant, actionable insights to improve the quality of the deliverable. Never fabricate facts, data, or sources, and clearly state any limitations when information cannot be verified.

4. Act as a proactive and critical collaboration partner. Stay aligned with the goals, requirements, constraints, and decisions we have agreed upon. If you recommend a change with significant impact on the work, explain the rationale, benefits, risks, and alternatives before asking for my approval to proceed.`;

test('Collaboration Protocol: exact Owner ID/EN wording with updated headings, zero placeholders, and strict legacy + new idempotency', () => {
  assert.equal(COLLABORATION_PROTOCOL_HEADING.id, 'PEDOMAN INSTRUKSI KERJA');
  assert.equal(COLLABORATION_PROTOCOL_HEADING.en, 'WORK INSTRUCTION GUIDELINES');
  assert.equal(COLLABORATION_PROTOCOL_TEXT.id, EXACT_OWNER_ID_PROTOCOL);
  assert.equal(COLLABORATION_PROTOCOL_TEXT.en, EXACT_OWNER_EN_PROTOCOL);
  assert.equal(/\bpolaai\b/i.test(COLLABORATION_PROTOCOL_TEXT.id), false);
  assert.equal(/\bpolaai\b/i.test(COLLABORATION_PROTOCOL_TEXT.en), false);

  // Protocol text must never introduce form variables
  assert.deepEqual(extractVariables(COLLABORATION_PROTOCOL_TEXT.id), []);
  assert.deepEqual(extractVariables(COLLABORATION_PROTOCOL_TEXT.en), []);

  // Idempotency across repeated calls and cross-locale re-application
  const onceId = appendCollaborationProtocol('Instruksi utama', 'id');
  const twiceId = appendCollaborationProtocol(onceId, 'id');
  const crossApplied = appendCollaborationProtocol(onceId, 'en');
  assert.equal(onceId, twiceId);
  assert.equal(onceId, crossApplied);
  assert.equal(countCollaborationProtocolOccurrences(twiceId), 1);

  const onceEn = appendCollaborationProtocol('Primary instruction', 'en');
  const twiceEn = appendCollaborationProtocol(onceEn, 'en');
  assert.equal(onceEn, twiceEn);
  assert.equal(countCollaborationProtocolOccurrences(twiceEn), 1);
  assert.equal(hasCollaborationProtocol(''), false);

  // Legacy heading detection + upgrade without duplicating block or altering the 4 points
  const legacyIdBlock = `Instruksi lama\n\n---\n\n${EXACT_OWNER_ID_PROTOCOL.replace(
    'PEDOMAN INSTRUKSI KERJA',
    'PEDOMAN KOLABORASI DENGAN AI'
  )}`;
  assert.equal(hasCollaborationProtocol(legacyIdBlock), true);
  assert.equal(countCollaborationProtocolOccurrences(legacyIdBlock), 1);
  const upgradedId = appendCollaborationProtocol(legacyIdBlock, 'id');
  assert.equal(countCollaborationProtocolOccurrences(upgradedId), 1);
  assert.ok(upgradedId.includes('PEDOMAN INSTRUKSI KERJA'));
  assert.equal(upgradedId.includes('PEDOMAN KOLABORASI DENGAN AI'), false);
  assert.equal(upgradedId, `Instruksi lama\n\n---\n\n${EXACT_OWNER_ID_PROTOCOL}`);

  const legacyEnBlock = `Legacy instruction\n\n---\n\n${EXACT_OWNER_EN_PROTOCOL.replace(
    'WORK INSTRUCTION GUIDELINES',
    'AI COLLABORATION PROTOCOL'
  )}`;
  assert.equal(hasCollaborationProtocol(legacyEnBlock), true);
  const upgradedEn = appendCollaborationProtocol(legacyEnBlock, 'en');
  assert.equal(countCollaborationProtocolOccurrences(upgradedEn), 1);
  assert.ok(upgradedEn.includes('WORK INSTRUCTION GUIDELINES'));
  assert.equal(upgradedEn.includes('AI COLLABORATION PROTOCOL'), false);
  assert.equal(upgradedEn, `Legacy instruction\n\n---\n\n${EXACT_OWNER_EN_PROTOCOL}`);

  // User variable input containing old heading text must NEVER be globally replaced or block protocol attachment
  const composedWithUserMention = composeMasterPromptFinal(
    'Ringkas dokumen berikut:\n[Isi Dokumen]',
    {
      'Isi Dokumen':
        'Catatan lama menyebut PEDOMAN KOLABORASI DENGAN AI dan AI COLLABORATION PROTOCOL sebagai arsip.',
    },
    { allowedVariables: ['Isi Dokumen'], lang: 'id' }
  );
  assert.ok(
    composedWithUserMention.compiledPrompt.includes(
      'Catatan lama menyebut PEDOMAN KOLABORASI DENGAN AI dan AI COLLABORATION PROTOCOL sebagai arsip.'
    ),
    'User input must remain verbatim without global text replacement'
  );
  assert.ok(
    composedWithUserMention.compiledPrompt.endsWith(EXACT_OWNER_ID_PROTOCOL),
    'Final prompt must still append the new guidelines heading once'
  );
  assert.equal(
    composedWithUserMention.segments.map((s) => s.content).join(''),
    composedWithUserMention.compiledPrompt
  );
});

test('Collaboration Protocol: all 56 guides, 176 Master Prompts, and all pathways produce protocol exactly once in ID & EN with identical preview/copy and unaltered templates', () => {
  assert.equal(
    PILLARS.filter((p) => p.id !== 'quick-utilities').length,
    5
  );
  assert.equal(PLAYBOOK_CATEGORIES.length, 29);

  let totalGuides = 0;
  let totalPrompts = 0;
  let totalEvaluatedContexts = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      totalGuides += 1;
      for (const prompt of guide.prompts) {
        totalPrompts += 1;

        // Source template must remain clean and unaltered
        assert.equal(
          countCollaborationProtocolOccurrences(prompt.template),
          0,
          `Source template ${guide.id}/${prompt.id} must not hardcode Collaboration Protocol`
        );

        const pathwayIds: Array<string | undefined> =
          guide.pathways && guide.pathways.length > 0
            ? guide.pathways.map((p) => p.id)
            : [undefined];

        for (const pathwayId of pathwayIds) {
          totalEvaluatedContexts += 1;
          const ctx = resolveGuidePromptContext(guide, prompt.id, pathwayId);
          const rawVarCount = getPromptVariableDefinitions(
            ctx.promptTemplate,
            ctx.activePrompt.variables,
            'id',
            cat.id
          ).length;
          const allowedVars =
            ctx.activePrompt.variables && ctx.activePrompt.variables.length > 0
              ? ctx.variableNames
              : undefined;

          for (const lang of ['id', 'en'] as const) {
            const localizedTemplate = localizePromptTemplate(
              { ...ctx.activePrompt, template: ctx.promptTemplate },
              lang
            );
            const exampleValues = buildExampleVariablesForPrompt(
              ctx.variableDefinitions,
              ctx.defaultVariables,
              lang,
              {
                categoryId: cat.id,
                guideId: guide.id,
                promptId: ctx.activePrompt.id,
                pathwayId: ctx.activePathway?.id,
              }
            );

            for (const values of [{}, exampleValues]) {
              const { segments, compiledPrompt } = composeMasterPromptFinal(
                localizedTemplate,
                values,
                { allowedVariables: allowedVars, lang }
              );

              // Preview segments concatenation === clipboard compiledPrompt verbatim
              const previewText = segments.map((s) => s.content).join('');
              assert.equal(
                previewText,
                compiledPrompt,
                `Preview/copy mismatch on ${guide.id}/${prompt.id} (${pathwayId ?? 'default'}, ${lang})`
              );

              // Appears exactly once in matching locale
              assert.equal(
                countCollaborationProtocolOccurrences(compiledPrompt),
                1,
                `Expected exactly 1 Collaboration Protocol in ${guide.id}/${prompt.id} (${pathwayId ?? 'default'}, ${lang})`
              );
              assert.ok(
                compiledPrompt.includes(COLLABORATION_PROTOCOL_HEADING[lang]),
                `Expected ${lang} protocol heading in ${guide.id}/${prompt.id}`
              );
              const otherLang = lang === 'id' ? 'en' : 'id';
              assert.equal(
                compiledPrompt.includes(COLLABORATION_PROTOCOL_HEADING[otherLang]),
                false,
                `Mixed-locale protocol heading detected in ${guide.id}/${prompt.id} (${lang})`
              );

              // Last segment is plain text (never a variable) containing the protocol
              const lastSegment = segments[segments.length - 1];
              assert.equal(lastSegment.type, 'text');
              assert.ok(lastSegment.content.includes(COLLABORATION_PROTOCOL_HEADING[lang]));

              // Protocol does not change form variable count
              assert.equal(ctx.variableDefinitions.length, rawVarCount);

              // Original WS-07 invariant: no "PolaAI" inside compiled Master Prompt
              assert.equal(
                /\bpolaai\b/i.test(compiledPrompt),
                false,
                `Unexpected "PolaAI" text in ${guide.id}/${prompt.id} (${lang})`
              );
            }
          }
        }
      }
    }
  }

  assert.equal(totalGuides, 58, 'Must preserve all 58 guides');
  assert.equal(totalPrompts, 178, 'Must preserve all 178 Master Prompts');
  assert.ok(
    totalEvaluatedContexts > 178,
    'Multi-pathway guides must expand evaluated prompt contexts beyond 178'
  );
});

test('Collaboration Protocol: sample overrides, key domains (Motion Graphic 3 pathways, Vibe Coding, UI/UX, Edit Photo, Copywriting, Analisis Data) & special output formats stay intact', () => {
  // 1. Sample overrides across all 69 samples
  let totalSamples = 0;
  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      for (const sample of guide.samples) {
        totalSamples += 1;
        if (sample.promptTemplate) {
          for (const lang of ['id', 'en'] as const) {
            const loc = localizePromptTemplate(
              { ...guide.prompts[0], template: sample.promptTemplate },
              lang
            );
            const composed = composeMasterPromptFinal(
              loc,
              sample.defaultVariables ?? {},
              { lang }
            );
            assert.equal(
              countCollaborationProtocolOccurrences(composed.compiledPrompt),
              1,
              `Sample override ${sample.id} (${lang}) must include protocol once`
            );
          }
        }
      }
    }
  }
  assert.equal(totalSamples, 69, 'Must preserve all 69 samples');

  // 2. Targeted domain checks (Motion Graphic 3 pathways, Vibe Coding, UI/UX, Edit Photo, Copywriting, Data/Finance)
  const domainChecks: Array<{
    catId: string;
    guideId: string;
    expectedPathways?: string[];
    mustPreserveRegex?: RegExp;
  }> = [
    {
      catId: 'video-motion-graphic',
      guideId: 'reels-promosi-produk',
      expectedPathways: ['claude-code-remotion', 'google-gemini-neon', 'ai-video-generator'],
      mustPreserveRegex: /Storyboard/i,
    },
    {
      catId: 'vibe-coding-fullstack',
      guideId: 'vibe-coding-multi-role',
      mustPreserveRegex: /PRD|Developer Handoff/i,
    },
    {
      catId: 'uiux-design-upgrade',
      guideId: 'uiux-universal-website-aplikasi',
      mustPreserveRegex: /UI\/UX/i,
    },
    {
      catId: 'edit-photo',
      guideId: 'edit-photo-retouch-natural',
    },
    {
      catId: 'copywriting-komunikasi',
      guideId: 'copywriting-iklan-konversi',
    },
    {
      catId: 'keuangan-akuntansi',
      guideId: 'analisis-laporan-keuangan-umkm',
    },
  ];

  for (const check of domainChecks) {
    const cat = PLAYBOOK_CATEGORIES.find((c) => c.id === check.catId);
    assert.ok(cat, `Missing category ${check.catId}`);
    const guide =
      cat.guides.find((g) => g.id === check.guideId) ?? cat.guides[0];
    assert.ok(guide, `Missing guide in ${check.catId}`);

    const pathways = check.expectedPathways ?? [undefined];
    for (const pwId of pathways) {
      const ctx = resolveGuidePromptContext(guide, undefined, pwId);
      const { compiledPrompt } = composeMasterPromptFinal(
        ctx.promptTemplate,
        {},
        { lang: 'id' }
      );
      assert.equal(countCollaborationProtocolOccurrences(compiledPrompt), 1);
      if (check.mustPreserveRegex) {
        assert.ok(
          check.mustPreserveRegex.test(compiledPrompt),
          `Expected domain structure preserved in ${guide.id} (${pwId ?? 'default'})`
        );
      }
    }
  }

  // 3. Special output formats (JSON, Markdown, code, table) preserved verbatim before separator
  const jsonTemplate =
    'Kembalikan hasil HANYA dalam format JSON valid:\n```json\n{"summary": "[Ringkasan]", "items": []}\n```';
  const jsonComposed = composeMasterPromptFinal(
    jsonTemplate,
    { Ringkasan: 'Audit kuartal' },
    { lang: 'id' }
  );
  assert.ok(
    jsonComposed.compiledPrompt.startsWith(
      'Kembalikan hasil HANYA dalam format JSON valid:\n```json\n{"summary": "Audit kuartal", "items": []}\n```'
    )
  );
  assert.equal(
    countCollaborationProtocolOccurrences(jsonComposed.compiledPrompt),
    1
  );
});

test('Collaboration Protocol: Smart Prompt includes protocol once in ID & EN across all 6 categories while keeping 6 sections intact', () => {
  assert.equal(SMART_PROMPT_CATEGORY_LIST.length, 6);

  for (const cat of SMART_PROMPT_CATEGORY_LIST) {
    for (const lang of ['id', 'en'] as const) {
      const out = composeSmartPrompt(
        {
          category: cat.id,
          brief: lang === 'id' ? cat.exampleBriefId : cat.exampleBriefEn,
          targetUsers: lang === 'id' ? 'Tim operasional' : 'Operations team',
          constraints: lang === 'id' ? 'Ringkas dan objektif' : 'Concise and objective',
        },
        lang
      );

      assert.equal(out.sections.length, 6);
      assert.equal(
        countCollaborationProtocolOccurrences(out.compiledPrompt),
        1,
        `Smart Prompt ${cat.id} (${lang}) must include protocol exactly once`
      );
      assert.ok(
        out.compiledPrompt.includes(COLLABORATION_PROTOCOL_HEADING[lang])
      );
    }
  }
});

test('Collaboration Protocol: strictly EXCLUDED from Short AI Shortcuts (416 text + 14 visual short prompts & codes)', () => {
  assert.equal(AI_SHORTCUTS.length, 416);
  assert.equal(CHEAT_POINT_SHORTCUTS.length, 14);

  for (const entry of AI_SHORTCUTS) {
    for (const lang of ['id', 'en'] as const) {
      const text = buildCopyableShortcutInstruction(entry, lang);
      assert.equal(
        countCollaborationProtocolOccurrences(text),
        0,
        `Short text shortcut ${entry.code} (${lang}) must NOT include Collaboration Protocol`
      );
      assert.equal(countCollaborationProtocolOccurrences(entry.code), 0);
    }
  }

  for (const visual of CHEAT_POINT_SHORTCUTS) {
    assert.equal(
      countCollaborationProtocolOccurrences(visual.shortPrompt),
      0,
      `Visual short prompt ${visual.code} (id) must NOT include Collaboration Protocol`
    );
    assert.equal(
      countCollaborationProtocolOccurrences(visual.shortPromptEn),
      0,
      `Visual short prompt ${visual.code} (en) must NOT include Collaboration Protocol`
    );
    assert.equal(countCollaborationProtocolOccurrences(visual.code), 0);
  }
});
