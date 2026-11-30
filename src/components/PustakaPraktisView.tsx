import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Code2,
  ExternalLink,
  FolderGit2,
  HelpCircle,
  Info,
  Layers,
  Search,
  ShieldAlert,
  Sparkles,
  Square,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import type {
  AppLanguage,
  CategoryId,
  PlaybookPillarId,
  PustakaCrossLink,
  PustakaRepoCategory,
  PustakaSectionId,
  PustakaTutorial,
  PustakaTutorialTrack,
  RemotionComponentKind,
  SmartPromptCategoryId,
  ToastTone,
} from '../types/playbook';
import {
  CLAUDE_AND_N8N_SKILL_REPOS,
  PUSTAKA_REPOSITORIES,
  PUSTAKA_REPO_CATEGORIES,
  PUSTAKA_TUTORIALS,
  REMOTION_COMPONENTS,
  SKILL_CONCEPT_EXPLAINER,
  getPustakaTutorialById,
} from '../data/pustakaPraktis';
import { UI_STRINGS } from '../i18n/uiTranslations';

interface PustakaPraktisViewProps {
  activeSection: PustakaSectionId;
  activeTutorialId?: string;
  lang: AppLanguage;
  onChangeSection: (section: PustakaSectionId, tutorialId?: string) => void;
  onOpenCheatPoint: () => void;
  onOpenSmartPrompt: (presetCategory?: SmartPromptCategoryId) => void;
  onSelectPillar: (pillarId: PlaybookPillarId) => void;
  onSelectSubCategory: (subCategoryId: CategoryId) => void;
  onSelectGuide: (subCategoryId: CategoryId, guideId: string) => void;
  onShowToast: (message: string, tone?: ToastTone) => void;
}

const CHECKLIST_STORAGE_KEY = 'polaai_v14_tutorial_checklists';

function loadChecklists(): Record<string, number[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

const REMOTION_KIND_LABELS: Record<
  RemotionComponentKind,
  { id: string; en: string; style: string }
> = {
  'official-skill': {
    id: 'Official Agent Skill',
    en: 'Official Agent Skill',
    style:
      'bg-[#F3EEFF] text-[#5B21B6] border-[#DDD6FE] dark:bg-[#2A204C] dark:text-[#DDD6FE] dark:border-[#4B3886]',
  },
  'official-library': {
    id: 'Official npm Library',
    en: 'Official npm Library',
    style:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/45 dark:text-emerald-300 dark:border-emerald-800/60',
  },
  'community-pattern': {
    id: 'Pola / Template Komunitas',
    en: 'Community / Reference Pattern',
    style:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/45 dark:text-sky-300 dark:border-sky-800/60',
  },
  'project-guardrail': {
    id: 'Project Guardrail / Custom Rule',
    en: 'Project Guardrail / Custom Rule',
    style:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/45 dark:text-amber-300 dark:border-amber-800/60',
  },
};

export const PustakaPraktisView: React.FC<PustakaPraktisViewProps> = ({
  activeSection,
  activeTutorialId,
  lang,
  onChangeSection,
  onOpenCheatPoint,
  onOpenSmartPrompt,
  onSelectPillar,
  onSelectSubCategory,
  onSelectGuide,
  onShowToast,
}) => {
  const ui = UI_STRINGS[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [tutorialTrack, setTutorialTrack] = useState<'all' | PustakaTutorialTrack>('all');
  const [repoCategory, setRepoCategory] = useState<'all' | PustakaRepoCategory>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedTechSteps, setExpandedTechSteps] = useState<Record<string, boolean>>({});
  const [checklists, setChecklists] = useState<Record<string, number[]>>(() =>
    loadChecklists()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklists));
    } catch {
      // ignore storage errors
    }
  }, [checklists]);

  const activeTutorial: PustakaTutorial | undefined = useMemo(
    () =>
      activeSection === 'tutorial'
        ? getPustakaTutorialById(activeTutorialId)
        : undefined,
    [activeSection, activeTutorialId]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTutorials = useMemo(() => {
    return PUSTAKA_TUTORIALS.filter((tut) => {
      if (tutorialTrack !== 'all' && tut.track !== tutorialTrack) return false;
      if (!normalizedQuery) return true;
      const hay = [
        tut.title.id,
        tut.title.en,
        tut.subtitle.id,
        tut.subtitle.en,
        tut.expectedOutcome.id,
        tut.expectedOutcome.en,
        ...tut.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [tutorialTrack, normalizedQuery]);

  const filteredRepos = useMemo(() => {
    return PUSTAKA_REPOSITORIES.filter((repo) => {
      if (repoCategory !== 'all' && repo.category !== repoCategory) return false;
      if (!normalizedQuery) return true;
      const hay = [
        repo.name,
        repo.summary.id,
        repo.summary.en,
        repo.primaryUseCase.id,
        repo.primaryUseCase.en,
        repo.category,
        ...repo.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [repoCategory, normalizedQuery]);

  const filteredRemotion = useMemo(() => {
    if (!normalizedQuery) return REMOTION_COMPONENTS;
    return REMOTION_COMPONENTS.filter((item) => {
      const hay = [
        item.name,
        item.summary.id,
        item.summary.en,
        item.usageOrCommand,
        item.kind,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const filteredSkillRepos = useMemo(() => {
    if (!normalizedQuery) return CLAUDE_AND_N8N_SKILL_REPOS;
    return CLAUDE_AND_N8N_SKILL_REPOS.filter((item) => {
      const hay = [
        item.name,
        item.summary.id,
        item.summary.en,
        item.whenToUse.id,
        item.whenToUse.en,
        item.artifactKind,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const handleCopySnippet = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onShowToast(
        lang === 'en' ? 'Snippet copied to clipboard!' : 'Teks perintah berhasil disalin!',
        'default'
      );
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onShowToast(ui.promptBuilder.clipboardError, 'amber');
    }
  };

  const handleToggleChecklistItem = (tutorialId: string, idx: number) => {
    setChecklists((prev) => {
      const current = prev[tutorialId] ?? [];
      const next = current.includes(idx)
        ? current.filter((item) => item !== idx)
        : [...current, idx];
      return { ...prev, [tutorialId]: next };
    });
  };

  const handleCrossLink = (link: PustakaCrossLink) => {
    switch (link.type) {
      case 'subcategory':
        if (link.subCategoryId) onSelectSubCategory(link.subCategoryId);
        break;
      case 'guide':
        if (link.subCategoryId && link.guideId) {
          onSelectGuide(link.subCategoryId, link.guideId);
        }
        break;
      case 'pillar':
        if (link.pillarId) onSelectPillar(link.pillarId);
        break;
      case 'tutorial':
        if (link.tutorialId) onChangeSection('tutorial', link.tutorialId);
        break;
      case 'repo':
        onChangeSection('repo');
        if (link.repoId) {
          const target = PUSTAKA_REPOSITORIES.find((r) => r.id === link.repoId);
          if (target) {
            setRepoCategory('all');
            setSearchQuery(target.name);
          }
        }
        break;
      case 'cheat-point':
        onOpenCheatPoint();
        break;
      case 'smart-prompt':
        onOpenSmartPrompt(link.smartCategory);
        break;
    }
  };

  const getCrossLinkActionIcon = (type: PustakaCrossLink['type']) => {
    if (type === 'tutorial') return <BookOpen className="w-3.5 h-3.5" />;
    if (type === 'repo') return <FolderGit2 className="w-3.5 h-3.5" />;
    if (type === 'smart-prompt') return <Layers className="w-3.5 h-3.5" />;
    if (type === 'cheat-point') return <Zap className="w-3.5 h-3.5" />;
    return <Sparkles className="w-3.5 h-3.5" />;
  };

  // =========================================================================
  // TUTORIAL DETAIL READER VIEW
  // =========================================================================
  if (activeTutorial) {
    const doneIndices = checklists[activeTutorial.id] ?? [];
    return (
      <div className="space-y-6 pb-8">
        <div>
          <button
            type="button"
            onClick={() => onChangeSection('tutorial')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDFB] dark:border-[#322857] bg-white dark:bg-[#141026] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-[#F7F4FF] dark:hover:bg-[#1E173B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{ui.pustaka.backToTutorials}</span>
          </button>
        </div>

        {/* Header Card */}
        <section className="rounded-3xl border border-[#E5DDFB] dark:border-[#322857] bg-gradient-to-br from-[#F7F4FF] via-[#FBF9FF] to-[#F2ECFF] dark:from-[#1A1433] dark:via-[#151029] dark:to-[#1E173B] p-6 sm:p-8 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] text-white px-2.5 py-1">
              <BookOpen className="w-3.5 h-3.5" />
              {activeTutorial.track === 'motion-graphics'
                ? ui.pustaka.trackMotion.replace(/\s*\(\d+\)/, '')
                : ui.pustaka.trackClaudeN8n.replace(/\s*\(\d+\)/, '')}
            </span>
            <span className="rounded-lg bg-white/85 dark:bg-[#251D45] border border-[#DDD6FE] dark:border-[#3F3170] px-2.5 py-1 text-[#5B21B6] dark:text-[#DDD6FE]">
              {ui.guide.difficultyPrefix} {activeTutorial.difficulty}
            </span>
            <span className="rounded-lg bg-white/85 dark:bg-[#251D45] border border-[#DDD6FE] dark:border-[#3F3170] px-2.5 py-1 text-slate-700 dark:text-slate-200">
              {ui.guide.estimatePrefix} {activeTutorial.estimatedTime[lang]}
            </span>
          </div>

          <h1 className="mt-4 text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
            {activeTutorial.title[lang]}
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {activeTutorial.subtitle[lang]}
          </p>
        </section>

        {/* Security Callout (e.g. n8n API key guardrails) */}
        {activeTutorial.securityCallout && (
          <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/90 dark:bg-rose-950/35 p-4 sm:p-5 text-xs sm:text-sm text-rose-900 dark:text-rose-200">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-semibold">
              {activeTutorial.securityCallout[lang]}
            </p>
          </div>
        )}

        {/* PART 1: BEGINNER SUMMARY */}
        <div
          data-testid="tutorial-part-1"
          className="space-y-4 rounded-3xl border border-[#EAE6F8] dark:border-[#2A2347] bg-[#FAF8FF]/70 dark:bg-[#141026]/80 p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-[#523596] dark:bg-[#7C3AED] px-2.5 py-1 text-xs font-extrabold text-white">
              {ui.pustaka.part1Badge}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {ui.pustaka.part1Heading}
            </h2>
          </div>

          {/* Overview Grid: Expected Outcome + Suitable For */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)]">
              <h3 className="text-sm font-extrabold text-[#5B21B6] dark:text-[#C4B5FD] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {ui.pustaka.expectedOutcomeHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {activeTutorial.expectedOutcome[lang]}
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)]">
              <h3 className="text-sm font-extrabold text-[#5B21B6] dark:text-[#C4B5FD] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {ui.pustaka.suitableForHeading}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {activeTutorial.suitableFor.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#7C3AED] shrink-0" />
                    <span className="leading-relaxed">{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tools & Accounts + Prerequisites */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                {ui.pustaka.toolsNeededHeading}
              </h3>
              <div className="space-y-2.5">
                {activeTutorial.requiredToolsAndAccounts.map((tool, i) => {
                  const badgeClass =
                    tool.costStatus === 'free-open-source'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60'
                      : tool.costStatus === 'paid-account-needed'
                        ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60'
                        : 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#1E1936] dark:text-slate-300 dark:border-[#352C59]';
                  const badgeText =
                    tool.costStatus === 'free-open-source'
                      ? ui.pustaka.costFree
                      : tool.costStatus === 'paid-account-needed'
                        ? ui.pustaka.costPaid
                        : ui.pustaka.costCheck;
                  return (
                    <div
                      key={i}
                      className="rounded-xl border border-[#F0ECFA] dark:border-[#262042] bg-[#FAF8FF] dark:bg-[#17122B] p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {tool.name}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${badgeClass}`}
                        >
                          {badgeText}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {tool.note[lang]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Info className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                {ui.pustaka.prerequisitesHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {activeTutorial.prerequisites.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EDE7FF] dark:bg-[#2A204C] text-[11px] font-extrabold text-[#5B21B6] dark:text-[#DDD6FE] shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{req[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Beginner Glossary */}
          {activeTutorial.glossary.length > 0 && (
            <div className="rounded-2xl border border-[#E5DDFB] dark:border-[#322857] bg-white dark:bg-[#120F21] p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-[#5B21B6] dark:text-[#DDD6FE] flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                {ui.pustaka.glossaryHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {activeTutorial.glossary.map((g) => (
                  <div
                    key={g.term}
                    className="rounded-xl border border-[#EAE4FA] dark:border-[#2B234A] bg-[#FAF8FF] dark:bg-[#17122B] p-3"
                  >
                    <p className="text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
                      {g.term}
                    </p>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {g.meaning[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PART 2: STEP-BY-STEP PRACTICE GUIDE */}
        <section data-testid="tutorial-part-2" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-[#7C3AED] px-2.5 py-1 text-xs font-extrabold text-white">
                {ui.pustaka.part2Badge}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />
                <span>{ui.pustaka.practiceStepsLabel(activeTutorial.steps.length)}</span>
              </h2>
            </div>
          </div>

          <div className="space-y-3.5">
            {activeTutorial.steps.map((step) => {
              const snippetKey = `${activeTutorial.id}-step-${step.stepNumber}`;
              const isTechOpen = Boolean(expandedTechSteps[snippetKey]);
              return (
                <div
                  key={step.stepNumber}
                  className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(82,53,150,0.12)] space-y-3.5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C3AED] text-white text-xs font-extrabold shrink-0">
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                        {step.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {step.explanation[lang]}
                      </p>
                    </div>
                  </div>

                  {step.commandOrPrompt && (
                    <div className="rounded-xl border border-[#E4DEF7] dark:border-[#2E2552] bg-[#F7F4FF] dark:bg-[#0D0A18] overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#EFEAFF]/70 dark:bg-[#16112B]">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedTechSteps((prev) => ({
                              ...prev,
                              [snippetKey]: !prev[snippetKey],
                            }))
                          }
                          aria-expanded={isTechOpen}
                          data-testid={`toggle-tech-${step.stepNumber}`}
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5B21B6] dark:text-[#C4B5FD] hover:underline cursor-pointer"
                        >
                          {isTechOpen ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {step.commandLabel?.[lang] ?? 'Snippet'} ·{' '}
                            {isTechOpen
                              ? ui.pustaka.hideTechDetails
                              : ui.pustaka.showTechDetails}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopySnippet(snippetKey, step.commandOrPrompt!)
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-[#231B42] border border-[#DDD6FE] dark:border-[#3E316B] px-2.5 py-1 text-xs font-bold text-[#6D28D9] dark:text-[#DDD6FE] hover:bg-[#F5F2FF] cursor-pointer"
                        >
                          {copiedKey === snippetKey ? (
                            <>
                              <Check className="w-3 h-3" />
                              {ui.pustaka.snippetCopied}
                            </>
                          ) : (
                            <>
                              <ClipboardCopy className="w-3 h-3" />
                              {ui.pustaka.copySnippet}
                            </>
                          )}
                        </button>
                      </div>
                      {isTechOpen && (
                        <pre className="p-3.5 border-t border-[#EAE5FA] dark:border-[#251E42] font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-wrap break-words overflow-x-auto">
                          {step.commandOrPrompt}
                        </pre>
                      )}
                    </div>
                  )}

                  {step.securityNote && (
                    <div className="flex items-start gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 px-3.5 py-2.5 text-xs sm:text-[13px] text-rose-800 dark:text-rose-200">
                      <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed font-semibold">
                        {step.securityNote[lang]}
                      </p>
                    </div>
                  )}

                  <div className="flex items-start gap-2 rounded-xl bg-emerald-50/75 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/50 px-3.5 py-2.5 text-xs sm:text-[13px] text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <span className="font-extrabold">
                        {ui.pustaka.expectedResultLabel}{' '}
                      </span>
                      {step.expectedResult[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 sm:p-6 space-y-3.5">
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            {ui.pustaka.troubleshootingHeading}
          </h2>
          <div className="space-y-2.5">
            {activeTutorial.troubleshooting.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-200/75 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 p-3.5 space-y-1"
              >
                <p className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
                  {item.symptom[lang]}
                </p>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.solution[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Final Verification Checklist (explicitly distinguished from Practice Steps) */}
        <section
          data-testid="tutorial-final-checklist"
          className="rounded-2xl border border-[#E5DDFB] dark:border-[#322857] bg-[#FAF8FF] dark:bg-[#16112B] p-5 sm:p-6 space-y-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
              {ui.pustaka.finalChecklistLabel(activeTutorial.checklist.length)}
            </h2>
            <span className="rounded-lg bg-[#EDE7FF] dark:bg-[#2A204C] px-2.5 py-1 text-xs font-extrabold text-[#5B21B6] dark:text-[#DDD6FE]">
              {ui.pustaka.checklistProgress(
                doneIndices.length,
                activeTutorial.checklist.length
              )}
            </span>
          </div>
          <div className="space-y-2">
            {activeTutorial.checklist.map((item, idx) => {
              const checked = doneIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleToggleChecklistItem(activeTutorial.id, idx)}
                  className={`w-full text-left flex items-start gap-2.5 rounded-xl border p-3 text-xs sm:text-sm transition-colors cursor-pointer ${
                    checked
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'border-[#EAE6F8] dark:border-[#2B234A] bg-white dark:bg-[#120F21] text-slate-700 dark:text-slate-200 hover:border-[#C4B5FD]'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className={checked ? 'line-through opacity-85' : ''}>
                    {item[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Honest Sample Note */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#E5DDFB] dark:border-[#312854] bg-white dark:bg-[#120F21] px-4 py-3.5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300">
          <Info className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{activeTutorial.honestSampleNote[lang]}</p>
        </div>

        {/* Cross-Content Related Links */}
        {activeTutorial.relatedLinks.length > 0 && (
          <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {ui.pustaka.relatedHeading}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {activeTutorial.relatedLinks.map((link, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCrossLink(link)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-3.5 py-2 text-xs font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-[#EFEAFF] dark:hover:bg-[#29204A] transition-colors cursor-pointer"
                >
                  {getCrossLinkActionIcon(link.type)}
                  <span>{link.label[lang]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // PUSTAKA PRAKTIS HUB (4 TABS)
  // =========================================================================
  return (
    <div className="space-y-6 pb-8">
      {/* Header Card */}
      <section className="rounded-3xl border border-[#E5DDFB] dark:border-[#322857] bg-gradient-to-br from-[#F7F4FF] via-[#FBF9FF] to-[#F2ECFF] dark:from-[#1A1433] dark:via-[#151029] dark:to-[#1E173B] p-6 sm:p-8 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] dark:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.5)]">
        <div className="inline-flex items-center gap-2 rounded-xl bg-white/85 dark:bg-[#251D45] border border-[#DDD6FE] dark:border-[#3F3170] px-3 py-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{ui.pustaka.badge}</span>
        </div>

        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {ui.pustaka.title}
        </h1>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
          {ui.pustaka.subtitle}
        </p>
      </section>

      {/* 4 Section Tabs Card */}
      <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-[#F8F6FF] dark:bg-[#141026] p-2.5 shadow-[0_6px_20px_-10px_rgba(82,53,150,0.12)]">
        <div
          role="tablist"
          aria-label={ui.pustaka.title}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {(
            [
              {
                id: 'tutorial' as PustakaSectionId,
                label: ui.pustaka.tabTutorial,
                icon: BookOpen,
              },
              {
                id: 'repo' as PustakaSectionId,
                label: ui.pustaka.tabRepo,
                icon: FolderGit2,
              },
              {
                id: 'skills' as PustakaSectionId,
                label: ui.pustaka.tabSkills,
                icon: Code2,
              },
              {
                id: 'cheat-sheet' as PustakaSectionId,
                label: ui.pustaka.tabCheatSheet,
                icon: Zap,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeSection(tab.id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-white/75 dark:bg-[#1B1533] text-slate-700 dark:text-slate-200 border border-[#EAE6F8]/80 dark:border-[#2D244D] hover:bg-white dark:hover:bg-[#231C42]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Bar (for tutorial, repo, skills tabs) */}
      {activeSection !== 'cheat-sheet' && (
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.pustaka.searchPlaceholder}
            className="w-full rounded-2xl border border-[#E5DDFB] dark:border-[#2E264F] bg-white dark:bg-[#120F21] pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 1: TUTORIAL LANGKAH DEMI LANGKAH (6 TUTORIALS)                */}
      {/* ================================================================= */}
      {activeSection === 'tutorial' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `${ui.pustaka.filterAll} (6)` },
                { id: 'motion-graphics', label: ui.pustaka.trackMotion },
                { id: 'claude-n8n', label: ui.pustaka.trackClaudeN8n },
              ] as const
            ).map((chip) => {
              const active = tutorialTrack === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setTutorialTrack(chip.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-extrabold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-white dark:bg-[#141026] text-slate-700 dark:text-slate-200 border-[#E5DDFB] dark:border-[#2D254D] hover:bg-[#F7F4FF] dark:hover:bg-[#1E173B]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {filteredTutorials.length === 0 ? (
            <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {ui.pustaka.noResults(searchQuery)}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredTutorials.map((tut) => {
                const doneCount = (checklists[tut.id] ?? []).length;
                return (
                  <article
                    key={tut.id}
                    className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 sm:p-6 shadow-[0_10px_30px_-12px_rgba(82,53,150,0.14)] flex flex-col justify-between gap-4 hover:border-[#C4B5FD] dark:hover:border-[#4C3A85] transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold">
                        <span
                          className={`rounded-lg px-2.5 py-1 border ${
                            tut.track === 'motion-graphics'
                              ? 'bg-[#F3EEFF] text-[#5B21B6] border-[#DDD6FE] dark:bg-[#2A204C] dark:text-[#DDD6FE] dark:border-[#4B3886]'
                              : 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/45 dark:text-sky-300 dark:border-sky-800/60'
                          }`}
                        >
                          {tut.track === 'motion-graphics'
                            ? ui.pustaka.trackMotion.replace(/\s*\(\d+\)/, '')
                            : ui.pustaka.trackClaudeN8n.replace(/\s*\(\d+\)/, '')}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {tut.difficulty} · {tut.estimatedTime[lang]}
                        </span>
                      </div>

                      <h2 className="text-base sm:text-[17px] font-extrabold text-slate-900 dark:text-white leading-snug">
                        {tut.title[lang]}
                      </h2>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {tut.subtitle[lang]}
                      </p>

                      <div className="rounded-xl bg-[#FAF8FF] dark:bg-[#17122B] border border-[#EFEAFA] dark:border-[#272045] p-3 text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-extrabold text-[#5B21B6] dark:text-[#C4B5FD]">
                          {ui.pustaka.expectedOutcomeHeading}:{' '}
                        </span>
                        {tut.expectedOutcome[lang]}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F2EFFA] dark:border-[#241E3D]">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {tut.steps.length} {lang === 'en' ? 'steps' : 'langkah'} ·{' '}
                        {ui.pustaka.checklistProgress(doneCount, tut.checklist.length)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeSection('tutorial', tut.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{ui.pustaka.readTutorialCta}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: TOOLS & REPOSITORY GITHUB (19 REPOS)                       */}
      {/* ================================================================= */}
      {activeSection === 'repo' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRepoCategory('all')}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold border transition-colors cursor-pointer ${
                  repoCategory === 'all'
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-white dark:bg-[#141026] text-slate-700 dark:text-slate-200 border-[#E5DDFB] dark:border-[#2D254D] hover:bg-[#F7F4FF]'
                }`}
              >
                {ui.pustaka.filterAll} ({PUSTAKA_REPOSITORIES.length})
              </button>
              {PUSTAKA_REPO_CATEGORIES.map((cat) => {
                const count = PUSTAKA_REPOSITORIES.filter(
                  (r) => r.category === cat.id
                ).length;
                const active = repoCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setRepoCategory(cat.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-extrabold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                        : 'bg-white dark:bg-[#141026] text-slate-700 dark:text-slate-200 border-[#E5DDFB] dark:border-[#2D254D] hover:bg-[#F7F4FF] dark:hover:bg-[#1E173B]'
                    }`}
                  >
                    {cat.label[lang]} ({count})
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {ui.pustaka.repoCountLabel(
                filteredRepos.length,
                PUSTAKA_REPOSITORIES.length
              )}
            </span>
          </div>

          {filteredRepos.length === 0 ? (
            <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {ui.pustaka.noResults(searchQuery)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRepos.map((repo) => {
                const catMeta = PUSTAKA_REPO_CATEGORIES.find(
                  (c) => c.id === repo.category
                );
                return (
                  <article
                    key={repo.id}
                    className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 shadow-[0_10px_30px_-12px_rgba(82,53,150,0.13)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {repo.name}
                        </h2>
                        <span className="rounded-lg border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F5F2FF] dark:bg-[#221A3E] px-2.5 py-0.5 text-[11px] font-extrabold text-[#5B21B6] dark:text-[#DDD6FE]">
                          {catMeta?.label[lang] ?? repo.category}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {repo.summary[lang]}
                      </p>

                      <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
                        <p>
                          <span className="font-extrabold text-slate-800 dark:text-slate-100">
                            {lang === 'en' ? 'Primary use: ' : 'Kegunaan utama: '}
                          </span>
                          {repo.primaryUseCase[lang]}
                        </p>
                        <p>
                          <span className="font-extrabold text-slate-800 dark:text-slate-100">
                            {lang === 'en' ? 'Requirements: ' : 'Kebutuhan pasang: '}
                          </span>
                          {repo.requirements[lang]}
                        </p>
                      </div>

                      <div className="flex items-start gap-2 rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 px-3 py-2 text-[11px] text-amber-900 dark:text-amber-200">
                        <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{repo.verificationNote[lang]}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F2EFFA] dark:border-[#241E3D]">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-3.5 py-2 text-xs font-extrabold transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>{ui.pustaka.openRepoCta}</span>
                        <ExternalLink className="w-3 h-3 opacity-85" />
                      </a>

                      {repo.relatedLinks && repo.relatedLinks.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {repo.relatedLinks.map((link, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleCrossLink(link)}
                              className="inline-flex items-center gap-1 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-2.5 py-1.5 text-[11px] font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-[#EFEAFF] cursor-pointer"
                            >
                              <span>{link.label[lang]}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: AI SKILLS & KOMPONEN PENDUKUNG                             */}
      {/* ================================================================= */}
      {activeSection === 'skills' && (
        <div className="space-y-8">
          {/* Concept Explainer: Skill vs Plugin vs Library vs Repository */}
          <section className="rounded-2xl border border-[#E5DDFB] dark:border-[#322857] bg-[#FAF8FF] dark:bg-[#16112B] p-5 sm:p-6 space-y-4">
            <h2 className="text-sm sm:text-base font-extrabold text-[#5B21B6] dark:text-[#DDD6FE] flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              {ui.pustaka.conceptGuideHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_CONCEPT_EXPLAINER.map((item) => (
                <div
                  key={item.kind}
                  className="rounded-xl border border-[#EAE4FA] dark:border-[#2B234A] bg-white dark:bg-[#120F21] p-4 space-y-1.5"
                >
                  <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {item.title[lang]}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.meaning[lang]}
                  </p>
                  <p className="text-[11px] font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                    {item.example[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 11 Motion Graphics / Remotion Components */}
          <section className="space-y-4">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {ui.pustaka.remotionHeading}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {ui.pustaka.remotionSubtitle}
              </p>
            </div>

            {filteredRemotion.length === 0 ? (
              <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-6 text-center text-sm text-slate-500">
                {ui.pustaka.noResults(searchQuery)}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredRemotion.map((comp) => {
                  const kindMeta = REMOTION_KIND_LABELS[comp.kind];
                  const copyId = `remotion-${comp.id}`;
                  return (
                    <article
                      key={comp.id}
                      className={`rounded-2xl border p-5 flex flex-col justify-between gap-3.5 ${
                        comp.priorityFoundation
                          ? 'border-[#C4B5FD] dark:border-[#5B3FD1] bg-[#FCFAFF] dark:bg-[#18122E] shadow-[0_10px_28px_-12px_rgba(124,58,237,0.22)]'
                          : 'border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] shadow-[0_8px_24px_-12px_rgba(82,53,150,0.1)]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#7C3AED] text-white px-1.5 text-[11px] font-extrabold">
                            #{comp.order}
                          </span>
                          <span
                            className={`rounded-lg border px-2 py-0.5 text-[10.5px] font-extrabold ${kindMeta.style}`}
                          >
                            {kindMeta[lang]}
                          </span>
                          {comp.priorityFoundation && (
                            <span className="rounded-lg bg-[#523596] text-white px-2 py-0.5 text-[10.5px] font-extrabold">
                              {ui.pustaka.priorityFoundationBadge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                          {comp.name}
                        </h3>
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {comp.summary[lang]}
                        </p>

                        <div className="rounded-xl border border-[#E6E0F8] dark:border-[#2C244D] bg-[#F7F4FF] dark:bg-[#0D0A18] p-3">
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[10.5px] font-extrabold text-[#5B21B6] dark:text-[#C4B5FD]">
                              {lang === 'en' ? 'Command / Setup' : 'Perintah / Penerapan'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopySnippet(copyId, comp.usageOrCommand)
                              }
                              className="inline-flex items-center gap-1 rounded-md bg-white dark:bg-[#221A3E] border border-[#DDD6FE] dark:border-[#3E316B] px-2 py-0.5 text-[10.5px] font-bold text-[#6D28D9] dark:text-[#DDD6FE] cursor-pointer"
                            >
                              {copiedKey === copyId ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  {ui.pustaka.snippetCopied}
                                </>
                              ) : (
                                <>
                                  <ClipboardCopy className="w-3 h-3" />
                                  {ui.pustaka.copySnippet}
                                </>
                              )}
                            </button>
                          </div>
                          <code className="block font-mono text-[11px] sm:text-xs text-slate-800 dark:text-slate-100 whitespace-pre-wrap break-words">
                            {comp.usageOrCommand}
                          </code>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0ECFA] dark:border-[#241E3D]">
                        <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400 flex-1">
                          {comp.honestNote[lang]}
                        </p>
                        {comp.officialUrl && (
                          <a
                            href={comp.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-2.5 py-1 text-[11px] font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-[#EFEAFF] shrink-0"
                          >
                            <span>{ui.pustaka.openRepoCta}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Claude Code & n8n Supporting Repos (Promaster + 5 Claude Repos + n8n-MCP) */}
          <section className="space-y-4">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {ui.pustaka.claudeReposHeading}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {ui.pustaka.claudeReposSubtitle}
              </p>
            </div>

            {filteredSkillRepos.length === 0 ? (
              <div className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-6 text-center text-sm text-slate-500">
                {ui.pustaka.noResults(searchQuery)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSkillRepos.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#EAE6F8] dark:border-[#2A2347] bg-white dark:bg-[#120F21] p-5 shadow-[0_10px_28px_-12px_rgba(82,53,150,0.12)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {item.name}
                        </h3>
                        <span className="rounded-lg border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F5F2FF] dark:bg-[#221A3E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-[#5B21B6] dark:text-[#DDD6FE]">
                          {item.artifactKind}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.summary[lang]}
                      </p>

                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-extrabold text-slate-800 dark:text-slate-100">
                          {lang === 'en' ? 'When to use: ' : 'Kapan dipakai: '}
                        </span>
                        {item.whenToUse[lang]}
                      </p>

                      <div className="rounded-xl bg-[#FAF8FF] dark:bg-[#17122B] border border-[#EFEAFA] dark:border-[#272045] p-3 text-[11px] space-y-1 text-slate-600 dark:text-slate-300">
                        <p className="font-semibold">{item.licenseNote[lang]}</p>
                        <p className="text-amber-800 dark:text-amber-300">
                          {item.honestQualification[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F2EFFA] dark:border-[#241E3D]">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-3.5 py-2 text-xs font-extrabold transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>{ui.pustaka.openRepoCta}</span>
                        <ExternalLink className="w-3 h-3 opacity-85" />
                      </a>

                      {item.relatedLinks && item.relatedLinks.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.relatedLinks.map((link, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleCrossLink(link)}
                              className="inline-flex items-center gap-1 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-2.5 py-1.5 text-[11px] font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-[#EFEAFF] cursor-pointer"
                            >
                              <span>{link.label[lang]}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: CHEAT SHEET (DIRECT BRIDGE TO EXISTING #/cheat-point)      */}
      {/* ================================================================= */}
      {activeSection === 'cheat-sheet' && (
        <section className="rounded-3xl border border-[#DDD6FE] dark:border-[#3A2F63] bg-white dark:bg-[#120F21] p-6 sm:p-8 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] space-y-5">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#F3EEFF] dark:bg-[#251C47] text-[#7C3AED] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {ui.pustaka.cheatBridgeTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                {ui.pustaka.cheatBridgeDesc}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCheatPoint}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-3 text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>{ui.pustaka.cheatBridgeCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenSmartPrompt('vibe-coding')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DDD6FE] dark:border-[#3E316B] bg-[#F8F5FF] dark:bg-[#1E1838] px-4 py-3 text-sm font-bold text-[#5B21B6] dark:text-[#DDD6FE] hover:bg-[#EFEAFF] transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>{ui.smartPrompt.homeCardCta}</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
