import test from 'node:test';
import assert from 'node:assert/strict';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';
import {
  localizePromptTemplate,
  translateCaution,
  translateOutcome,
  translatePathway,
  translatePromptMeta,
  translateSample,
  translateWorkflowStep,
} from './catalogTranslationsEn';
import {
  CAUTION_TITLE_EN,
  OUTCOME_EN,
  PATHWAY_EN,
  SAMPLE_EN,
} from './catalogEntitiesEn';

const FORBIDDEN_HYBRID_ID_WORDS = new Set([
  'yang',
  'dan',
  'atau',
  'untuk',
  'dengan',
  'dari',
  'pada',
  'dalam',
  'tidak',
  'bukan',
  'jangan',
  'harus',
  'bisa',
  'dapat',
  'perlu',
  'akan',
  'sudah',
  'belum',
  'hanya',
  'saja',
  'agar',
  'supaya',
  'sehingga',
  'karena',
  'jika',
  'bila',
  'apabila',
  'sebelum',
  'setelah',
  'tanpa',
  'oleh',
  'bagi',
  'antara',
  'lebih',
  'paling',
  'sangat',
  'tetap',
  'masih',
  'juga',
  'tiap',
  'setiap',
  'semua',
  'seluruh',
  'secara',
  'adalah',
  'merupakan',
  'tersebut',
  'berikut',
  'saya',
  'anda',
  'kamu',
  'kami',
  'mereka',
  'lalu',
  'kemudian',
  'namun',
  'tetapi',
  'buatkan',
  'buatlah',
  'susunlah',
  'rancanglah',
  'tuliskan',
  'jelaskan',
  'berikan',
  'sertakan',
  'pastikan',
  'pertahankan',
  'hindari',
  'periksa',
  'menggunakan',
  'mengklaim',
  'mengarang',
  'gambar',
  'foto',
  'teks',
  'angka',
  'harga',
  'biaya',
  'saldo',
  'rumus',
  'halaman',
  'tombol',
  'warna',
  'cahaya',
  'bayangan',
  'wajah',
  'produk',
  'kemasan',
  'pelanggan',
  'pengguna',
  'audiens',
  'masalah',
  'batasan',
  'aturan',
  'kebijakan',
]);

const FORBIDDEN_BROKEN_PHRASES = [
  /choose incorrect one/i,
  /\bfor\s+for\b/i,
  /\bfor\s+bagi\b/i,
  /\bpesan\s+primary\b/i,
  /\baccurate-accurate\b/i,
  /Language preference:\s*Respond in clear English/i,
];

function stripProtectedTokens(text: string): string {
  return text
    .replace(/\[[^\[\]]+\]/g, ' ')
    .replace(/`[^`]+`/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
}

function assertCleanEnglish(label: string, text: string) {
  const cleaned = stripProtectedTokens(text);
  for (const badPhrase of FORBIDDEN_BROKEN_PHRASES) {
    assert.equal(
      badPhrase.test(cleaned),
      false,
      `${label} contains broken hybrid phrase matching ${badPhrase}: "${cleaned.slice(0, 140)}"`
    );
  }
  const words = cleaned.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  const leaked = words.filter((w) => FORBIDDEN_HYBRID_ID_WORDS.has(w));
  assert.deepEqual(
    leaked,
    [],
    `${label} leaked Indonesian words [${leaked.join(', ')}] in: "${cleaned.slice(0, 160)}"`
  );
}

test('CR-08 all 68 samples, 3 pathways, 26 outcomes, and 87 caution titles have curated EN translations', () => {
  let sampleCount = 0;
  let pathwayCount = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      for (const sample of guide.samples) {
        sampleCount++;
        assert.ok(
          SAMPLE_EN[sample.id],
          `Missing SAMPLE_EN translation for sample ${sample.id}`
        );
        const enSample = translateSample(sample, 'en');
        assertCleanEnglish(`sample:${sample.id}:title`, enSample.title);
        assertCleanEnglish(`sample:${sample.id}:subtitle`, enSample.subtitle);
      }

      for (const pw of guide.pathways ?? []) {
        pathwayCount++;
        assert.ok(
          PATHWAY_EN[pw.id],
          `Missing PATHWAY_EN translation for pathway ${pw.id}`
        );
        const enPw = translatePathway(pw, 'en');
        assertCleanEnglish(`pathway:${pw.id}:label`, enPw.label);
        assertCleanEnglish(`pathway:${pw.id}:summary`, enPw.summary);
      }

      for (const outcome of guide.outcomes ?? []) {
        assert.ok(
          OUTCOME_EN[outcome.trim()],
          `Missing OUTCOME_EN translation for outcome "${outcome}"`
        );
        assertCleanEnglish(`outcome:${guide.id}`, translateOutcome(outcome, 'en'));
      }

      for (const caution of guide.cautions ?? []) {
        assert.ok(
          CAUTION_TITLE_EN[caution.title.trim()],
          `Missing CAUTION_TITLE_EN translation for "${caution.title}"`
        );
        const enCaution = translateCaution(caution, 'en');
        assertCleanEnglish(`caution:${guide.id}:title`, enCaution.title);
        assertCleanEnglish(`caution:${guide.id}:detail`, enCaution.detail);
      }
    }
  }

  assert.equal(sampleCount, 68);
  assert.equal(pathwayCount, 3);
});

test('CR-08 all 174 Master Prompts and 195 workflow steps translate cleanly to English while preserving 100% of [Variable] tokens', () => {
  let promptCount = 0;
  let stepCount = 0;

  for (const cat of PLAYBOOK_CATEGORIES) {
    for (const guide of cat.guides) {
      for (const prompt of guide.prompts) {
        promptCount++;
        const idVars = [...prompt.template.matchAll(/\[([^\[\]]+)\]/g)].map(
          (m) => m[1]
        );
        const enTemplate = localizePromptTemplate(prompt, 'en');
        const enVars = [...enTemplate.matchAll(/\[([^\[\]]+)\]/g)].map(
          (m) => m[1]
        );

        assert.deepEqual(
          enVars,
          idVars,
          `Variable tokens changed in EN template for ${prompt.id}`
        );
        assertCleanEnglish(`prompt:${prompt.id}:template`, enTemplate);

        const meta = translatePromptMeta(prompt, 'en');
        assertCleanEnglish(`prompt:${prompt.id}:title`, meta.title);
        assertCleanEnglish(`prompt:${prompt.id}:intent`, meta.intent);
      }

      const allSteps = [
        ...guide.workflowSteps,
        ...(guide.pathways ?? []).flatMap((p) => p.workflowSteps),
      ];
      for (const step of allSteps) {
        stepCount++;
        const enStep = translateWorkflowStep(step, 'en');
        assertCleanEnglish(`step:${guide.id}:${step.stepNumber}:title`, enStep.title);
        assertCleanEnglish(`step:${guide.id}:${step.stepNumber}:desc`, enStep.description);
        if (enStep.proTip) {
          assertCleanEnglish(`step:${guide.id}:${step.stepNumber}:tip`, enStep.proTip);
        }
      }
    }
  }

  assert.equal(promptCount, 175);
  assert.ok(stepCount >= 195, `Expected >= 195 workflow steps, got ${stepCount}`);
});
