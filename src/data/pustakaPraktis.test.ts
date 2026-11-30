import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLAUDE_AND_N8N_SKILL_REPOS,
  PUSTAKA_REPOSITORIES,
  PUSTAKA_REPO_CATEGORIES,
  PUSTAKA_TUTORIALS,
  REMOTION_COMPONENTS,
  SKILL_CONCEPT_EXPLAINER,
} from './pustakaPraktis';
import { PILLARS } from './playbooks';

test('Pustaka Praktis maintains exactly 5 main Playbook pillars (no 6th pillar added)', () => {
  const mainPillars = PILLARS.filter((p) => p.id !== 'quick-utilities');
  assert.equal(mainPillars.length, 5);
});

test('PUSTAKA_TUTORIALS contains exactly 6 complete bilingual tutorials (3 Motion Graphics + 3 Claude/n8n) with all mandatory sections', () => {
  assert.equal(PUSTAKA_TUTORIALS.length, 6);

  const motionTutorials = PUSTAKA_TUTORIALS.filter((t) => t.track === 'motion-graphics');
  const claudeN8nTutorials = PUSTAKA_TUTORIALS.filter((t) => t.track === 'claude-n8n');
  assert.equal(motionTutorials.length, 3);
  assert.equal(claudeN8nTutorials.length, 3);

  for (const tut of PUSTAKA_TUTORIALS) {
    assert.ok(tut.title.id.length > 5 && tut.title.en.length > 5);
    assert.ok(tut.expectedOutcome.id.length > 10 && tut.expectedOutcome.en.length > 10);
    assert.ok(tut.suitableFor.length >= 1);
    assert.ok(tut.requiredToolsAndAccounts.length >= 1);
    assert.ok(tut.prerequisites.length >= 1);
    assert.ok(tut.glossary.length >= 1);
    assert.ok(tut.steps.length >= 4);
    assert.ok(tut.troubleshooting.length >= 1);
    assert.ok(tut.checklist.length >= 3);
    assert.ok(tut.honestSampleNote.id.length > 10 && tut.honestSampleNote.en.length > 10);
    for (const step of tut.steps) {
      assert.ok(step.expectedResult.id.length > 5 && step.expectedResult.en.length > 5);
    }
  }

  // Motion Graphics tutorials must NOT mandate Canva, Figma, or CapCut
  for (const mt of motionTutorials) {
    const toolsText = mt.requiredToolsAndAccounts.map((t) => t.name.toLowerCase()).join(' ');
    assert.equal(toolsText.includes('canva'), false);
    assert.equal(toolsText.includes('figma'), false);
    assert.equal(toolsText.includes('capcut'), false);
  }

  // n8n tutorial must include explicit security guardrails against pasting API key into public chat
  const n8nTutorial = PUSTAKA_TUTORIALS.find((t) => t.id === 'otomasi-workflow-n8n-mcp')!;
  assert.ok(n8nTutorial);
  assert.ok(n8nTutorial.securityCallout);
  assert.ok(n8nTutorial.securityCallout.id.toLowerCase().includes('jangan pernah'));
  assert.ok(n8nTutorial.securityCallout.id.includes('.env'));
  assert.ok(n8nTutorial.securityCallout.id.includes('.gitignore'));
  assert.ok(n8nTutorial.securityCallout.en.toLowerCase().includes('never paste'));
});

test('PUSTAKA_REPOSITORIES contains all 19 exact verified Owner GitHub repos with unique URLs and valid categories', () => {
  assert.equal(PUSTAKA_REPOSITORIES.length, 19);

  const expectedUrls = [
    'https://github.com/opencut-app/opencut',
    'https://github.com/localsend/localsend',
    'https://github.com/Stirling-Tools/stirling-pdf',
    'https://github.com/capsoftware/cap',
    'https://github.com/janhq/jan',
    'https://github.com/upscayl/upscayl',
    'https://github.com/chidiwilliams/buzz',
    'https://github.com/anjok07/ultimatevocalremovergui',
    'https://github.com/Zackriya-Solutions/meetily',
    'https://github.com/resemble-ai/chatterbox',
    'https://github.com/lfnovo/open-notebook',
    'https://github.com/langgenius/dify',
    'https://github.com/open-webui/open-webui',
    'https://github.com/langflow-ai/langflow',
    'https://github.com/usestrix/strix',
    'https://github.com/coollabsio/coolify',
    'https://github.com/jitsi/jitsi-meet',
    'https://github.com/toeverything/affine',
    'https://github.com/thedotmack/claude-mem',
  ];

  const actualUrls = PUSTAKA_REPOSITORIES.map((r) => r.url);
  assert.equal(new Set(actualUrls).size, 19);
  for (const url of expectedUrls) {
    assert.ok(actualUrls.includes(url), `Missing expected Owner repo URL: ${url}`);
  }

  const validCats = new Set(PUSTAKA_REPO_CATEGORIES.map((c) => c.id));
  for (const repo of PUSTAKA_REPOSITORIES) {
    assert.ok(validCats.has(repo.category));
    assert.ok(repo.summary.id.length > 10 && repo.summary.en.length > 10);
    assert.ok(repo.verificationNote.id.length > 10);
    // Must not blindly claim "100% gratis" or "tanpa watermark"
    const combined = `${repo.summary.id} ${repo.primaryUseCase.id}`.toLowerCase();
    assert.equal(combined.includes('100% gratis'), false);
    assert.equal(combined.includes('tanpa watermark'), false);
  }
});

test('REMOTION_COMPONENTS classifies all 11 components honestly and avoids broken @remotion/skills npm install', () => {
  assert.equal(REMOTION_COMPONENTS.length, 11);

  const priorityOrders = REMOTION_COMPONENTS.filter((c) => c.priorityFoundation).map((c) => c.order);
  assert.deepEqual(priorityOrders, [1, 9, 11]);

  const comp1 = REMOTION_COMPONENTS[0];
  assert.equal(comp1.kind, 'official-skill');
  assert.ok(comp1.usageOrCommand.includes('npx create-video@latest --skills'));
  assert.ok(comp1.usageOrCommand.includes('remotion-dev/skills'));
  assert.equal(comp1.usageOrCommand.includes('npx skills @remotion/skills'), false);

  const officialLibraries = REMOTION_COMPONENTS.filter((c) => c.kind === 'official-library');
  assert.equal(officialLibraries.length, 4);
  const communityPatterns = REMOTION_COMPONENTS.filter((c) => c.kind === 'community-pattern');
  assert.equal(communityPatterns.length, 4);
  const guardrails = REMOTION_COMPONENTS.filter((c) => c.kind === 'project-guardrail');
  assert.equal(guardrails.length, 2);
});

test('CLAUDE_AND_N8N_SKILL_REPOS covers Promaster, 5 Claude repos, and n8n-MCP with honest qualifications', () => {
  assert.equal(CLAUDE_AND_N8N_SKILL_REPOS.length, 7);
  assert.equal(SKILL_CONCEPT_EXPLAINER.length, 4);

  const expectedUrls = [
    'https://github.com/nidhinjs/prompt-master',
    'https://github.com/blader/humanizer',
    'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    'https://github.com/mvanhorn/last30days-skill',
    'https://github.com/dietrichgebert/ponytail',
    'https://github.com/morluto/rea',
    'https://github.com/czlonkowski/n8n-mcp',
  ];

  const actualUrls = CLAUDE_AND_N8N_SKILL_REPOS.map((r) => r.url);
  for (const url of expectedUrls) {
    assert.ok(actualUrls.includes(url), `Missing expected skill repo URL: ${url}`);
  }

  // Must NOT repeat unverified star counts (e.g. 429.000 or 11.000)
  for (const item of CLAUDE_AND_N8N_SKILL_REPOS) {
    const text = `${item.summary.id} ${item.honestQualification.id} ${item.licenseNote.id}`;
    assert.equal(text.includes('429.000'), false);
    assert.equal(text.includes('11.000'), false);
  }
});
