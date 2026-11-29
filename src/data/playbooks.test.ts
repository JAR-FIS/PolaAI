import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEATURED_RECOMMENDATIONS,
  PILLARS,
  PLAYBOOK_CATEGORIES,
  PROFESSIONS,
  UTILITIES,
  countSubCategorySamples,
  getCategoryById,
  getGuideById,
} from './playbooks';
import { extractVariables, resolveActivePathway } from '../utils/promptParser';

test('playbooks dataset follows 4-level hierarchy: 5 playbook pillars, 17 sub-categories, >= 35 guides, >= 70 samples, and cautions on every guide', () => {
  assert.equal(PILLARS.length, 6);
  assert.equal(PLAYBOOK_CATEGORIES.length, 17);
  assert.equal(UTILITIES.length, 2);
  assert.equal(PROFESSIONS.length, 21);

  let totalGuides = 0;
  let totalSamples = 0;

  for (const category of PLAYBOOK_CATEGORIES) {
    assert.ok(
      category.roles.length >= 1,
      `Sub-category ${category.id} must map to at least 1 profession role`
    );
    assert.ok(
      category.guides.length >= 2,
      `Sub-category ${category.id} must have at least 2 guides`
    );
    totalGuides += category.guides.length;

    const subSamples = countSubCategorySamples(category);
    assert.ok(subSamples >= 4, `Sub-category ${category.id} must have at least 4 samples`);

    for (const guide of category.guides) {
      assert.ok(guide.title.length > 0);
      assert.ok(
        guide.samples.length >= 2,
        `Guide ${guide.id} must have at least 2 samples`
      );
      assert.ok(
        guide.cautions.length >= 3,
        `Guide ${guide.id} must have at least 3 cautions for Perlu Diperhatikan tab`
      );
      totalSamples += guide.samples.length;

      for (const sample of guide.samples) {
        const resolved = resolveActivePathway(guide, sample);
        assert.ok(resolved.toolStack.length >= 2);
        assert.ok(resolved.workflowSteps.length >= 3);
        assert.ok(
          extractVariables(resolved.promptTemplate).length >= 3,
          `Guide ${guide.id} / Sample ${sample.id} must have at least 3 parsable prompt variables`
        );

        if (guide.pathways) {
          for (const pathway of guide.pathways) {
            assert.ok(pathway.toolStack.length >= 2);
            assert.ok(pathway.workflowSteps.length >= 3);
            const tpl = pathway.promptTemplate ?? guide.promptTemplate;
            assert.ok(extractVariables(tpl).length >= 3);
          }
        }

        if (category.id === 'edit-photo' || category.id === 'upgrade-photo') {
          assert.equal(sample.previewType, 'before-after');
          assert.ok(sample.beforeAfter?.imageUrl.startsWith('/src/assets/images/'));
        } else if (
          category.id === 'video-motion-graphic' ||
          category.id === 'video-cinematic'
        ) {
          assert.equal(sample.previewType, 'video');
          assert.ok((sample.videoPreview?.storyboard.length ?? 0) >= 4);
        } else {
          assert.equal(sample.previewType, 'mockup');
          assert.ok(sample.mockupPreview?.kind);
        }
      }
    }
  }

  // Tugas Harian & Excel specifically must have 3 guides (3, 2, 2 samples)
  const excelSub = getCategoryById('tugas-harian-excel');
  assert.ok(excelSub);
  assert.equal(excelSub.guides.length, 3);
  assert.equal(excelSub.guides[0].id, 'master-excel-surat-masuk-keluar');
  assert.equal(excelSub.guides[0].samples.length, 3);
  assert.equal(excelSub.guides[1].id, 'kalkulator-hpp-margin-bisnis');
  assert.equal(excelSub.guides[1].samples.length, 2);
  assert.equal(excelSub.guides[2].id, 'pencatatan-kas-sederhana');
  assert.equal(excelSub.guides[2].samples.length, 2);

  // Video Motion Graphic preserves 2-pathway workflow
  const motionSub = getCategoryById('video-motion-graphic');
  assert.ok(motionSub);
  assert.equal(motionSub.guides[0].pathways?.length, 2);

  assert.ok(totalGuides >= 35, `Expected >= 35 guides, found ${totalGuides}`);
  assert.ok(totalSamples >= 70, `Expected >= 70 samples, found ${totalSamples}`);

  for (const rec of FEATURED_RECOMMENDATIONS) {
    const guide = getGuideById(rec.subCategoryId, rec.guideId);
    assert.ok(guide, `Featured guide ${rec.guideId} must exist in ${rec.subCategoryId}`);
    if (rec.sampleId) {
      assert.ok(
        guide.samples.some((s) => s.id === rec.sampleId),
        `Featured sample ${rec.sampleId} must exist in guide ${rec.guideId}`
      );
    }
  }
});
