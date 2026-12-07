import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PILLARS, PLAYBOOK_CATEGORIES } from '../data/playbooks';
import {
  CLAUDE_AND_N8N_SKILL_REPOS,
  PUSTAKA_REPOSITORIES,
  PUSTAKA_TUTORIALS,
  REMOTION_COMPONENTS,
  SKILL_CONCEPT_EXPLAINER,
} from '../data/pustakaPraktis';
import { buildHashRoute, parseHashRouteWithMeta } from '../utils/hashRouter';
import {
  getAllPustakaComponents,
  getFeaturedPustakaTutorials,
  getPustakaBasicConceptById,
  getPustakaBasicConcepts,
  getPustakaComponentById,
  getPustakaPathways,
  getTutorialProgressMetrics,
  searchPustakaHub,
} from './pustakaPhase3Helpers';

test('Phase 3 Learning Hub exposes exactly 4 structured pathways and at most 3 real featured tutorials', () => {
  const pathways = getPustakaPathways();
  assert.deepEqual(
    pathways.map((p) => p.id),
    ['dasar', 'tutorial', 'repo', 'skills']
  );
  assert.deepEqual(
    pathways.map((p) => p.title.id),
    [
      'Mulai dari Dasar',
      'Tutorial Praktik',
      'Referensi Alat',
      'Komponen AI & Materi Teknis',
    ]
  );

  const featured = getFeaturedPustakaTutorials();
  assert.ok(featured.length > 0 && featured.length <= 3);
  for (const tut of featured) {
    assert.ok(
      PUSTAKA_TUTORIALS.some((real) => real.id === tut.id),
      `Featured tutorial ${tut.id} must come from PUSTAKA_TUTORIALS`
    );
  }
});

test('Phase 3 preserves 100% of existing Pustaka Praktis content with zero dropped items', () => {
  const concepts = getPustakaBasicConcepts();
  const coreConcepts = concepts.filter((c) => c.group === 'core-concept');
  assert.equal(coreConcepts.length, SKILL_CONCEPT_EXPLAINER.length);
  for (const item of coreConcepts) {
    assert.ok(item.analogy && item.analogy.id.length > 10);
    assert.ok(getPustakaBasicConceptById(item.id));
  }

  // Deduplicated glossary: "Render" appears in 2 tutorials, should appear once citing both tutorials
  const renderEntries = concepts.filter(
    (c) => c.title.id.toLowerCase() === 'render'
  );
  assert.equal(renderEntries.length, 1);
  assert.equal(renderEntries[0].sourceTutorialIds.length, 2);

  // All 6 tutorials preserved
  assert.equal(PUSTAKA_TUTORIALS.length, 6);

  // All 19 repositories preserved
  assert.equal(PUSTAKA_REPOSITORIES.length, 19);

  // All 11 Remotion + 7 Claude/n8n = 18 AI Components preserved & reachable
  const allComponents = getAllPustakaComponents();
  assert.equal(
    allComponents.length,
    REMOTION_COMPONENTS.length + CLAUDE_AND_N8N_SKILL_REPOS.length
  );
  for (const comp of allComponents) {
    assert.ok(getPustakaComponentById(comp.id));
    assert.ok(comp.friendlyTitle.id.length > 0);
    assert.ok(comp.technicalName.length > 0);
    assert.ok(
      getPustakaBasicConceptById(comp.conceptId),
      `Component ${comp.id} must link to a valid basic concept`
    );
  }
});

test('Tutorial step count and final verification checklist count are tracked independently', () => {
  for (const tut of PUSTAKA_TUTORIALS) {
    const metrics = getTutorialProgressMetrics(tut, [0, 1, 999]);
    assert.equal(metrics.stepCount, tut.steps.length);
    assert.equal(metrics.checklistTotal, tut.checklist.length);
    assert.equal(metrics.checklistCompleted, Math.min(2, tut.checklist.length));
  }
  const n8nTutorial = PUSTAKA_TUTORIALS.find(
    (t) => t.id === 'otomasi-workflow-n8n-mcp'
  )!;
  assert.ok(n8nTutorial.securityCallout, 'n8n tutorial must retain securityCallout');
  assert.notEqual(n8nTutorial.steps.length, n8nTutorial.checklist.length);
});

test('Learning Hub search finds matching items across all 4 categories', () => {
  const skillHits = searchPustakaHub('Agent Skill', 'id');
  assert.ok(skillHits.some((h) => h.section === 'dasar'));

  const tutorialHits = searchPustakaHub('n8n-mcp', 'id');
  assert.ok(tutorialHits.some((h) => h.section === 'tutorial'));
  assert.ok(tutorialHits.some((h) => h.section === 'skills'));

  const repoHits = searchPustakaHub('LocalSend', 'id');
  assert.ok(repoHits.some((h) => h.section === 'repo' && h.itemId === 'localsend'));

  const remotionHits = searchPustakaHub('google-fonts', 'id');
  assert.ok(remotionHits.some((h) => h.section === 'skills'));
});

test('Phase 3 3-level hash routes parse, serialize, and recover invalid IDs safely', () => {
  const routesToVerify = [
    { hash: '#/pustaka', expected: { view: 'pustaka', section: 'hub' } },
    { hash: '#/pustaka/dasar', expected: { view: 'pustaka', section: 'dasar' } },
    {
      hash: '#/pustaka/dasar/concept-skill',
      expected: { view: 'pustaka', section: 'dasar', itemId: 'concept-skill' },
    },
    {
      hash: '#/pustaka/tutorial',
      expected: { view: 'pustaka', section: 'tutorial' },
    },
    {
      hash: '#/pustaka/tutorial/otomasi-workflow-n8n-mcp',
      expected: {
        view: 'pustaka',
        section: 'tutorial',
        tutorialId: 'otomasi-workflow-n8n-mcp',
      },
    },
    { hash: '#/pustaka/repo', expected: { view: 'pustaka', section: 'repo' } },
    {
      hash: '#/pustaka/repo/opencut',
      expected: { view: 'pustaka', section: 'repo', itemId: 'opencut' },
    },
    {
      hash: '#/pustaka/skills',
      expected: { view: 'pustaka', section: 'skills' },
    },
    {
      hash: '#/pustaka/skills/remotion-official-agent-skill',
      expected: {
        view: 'pustaka',
        section: 'skills',
        itemId: 'remotion-official-agent-skill',
      },
    },
    {
      hash: '#/pustaka/cheat-sheet',
      expected: { view: 'pustaka', section: 'cheat-sheet' },
    },
  ] as const;

  for (const item of routesToVerify) {
    const parsed = parseHashRouteWithMeta(item.hash, PLAYBOOK_CATEGORIES, PILLARS);
    assert.deepEqual(parsed.route, item.expected);
    assert.equal(buildHashRoute(parsed.route, PLAYBOOK_CATEGORIES), item.hash);
  }

  // Invalid item IDs safely recover to their parent catalog with a notice
  const badDasar = parseHashRouteWithMeta('#/pustaka/dasar/tidak-ada', PLAYBOOK_CATEGORIES, PILLARS);
  assert.deepEqual(badDasar.route, { view: 'pustaka', section: 'dasar' });
  assert.ok(badDasar.notice);

  const badRepo = parseHashRouteWithMeta('#/pustaka/repo/tidak-ada', PLAYBOOK_CATEGORIES, PILLARS);
  assert.deepEqual(badRepo.route, { view: 'pustaka', section: 'repo' });
  assert.ok(badRepo.notice);

  const badSkill = parseHashRouteWithMeta('#/pustaka/skills/tidak-ada', PLAYBOOK_CATEGORIES, PILLARS);
  assert.deepEqual(badSkill.route, { view: 'pustaka', section: 'skills' });
  assert.ok(badSkill.notice);
});

test('Anti-duplication: Komponen AI does not embed inline SKILL_CONCEPT_EXPLAINER wall', () => {
  const componentsViewSource = readFileSync(
    resolve(process.cwd(), 'src/v2/components/pustaka/PustakaComponentsView.tsx'),
    'utf8'
  );
  assert.equal(
    componentsViewSource.includes('SKILL_CONCEPT_EXPLAINER'),
    false,
    'PustakaComponentsView must link to Mulai dari Dasar instead of duplicating SKILL_CONCEPT_EXPLAINER inline'
  );
});
