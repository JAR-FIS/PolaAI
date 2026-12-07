import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Wand2 } from 'lucide-react';
import type {
  AppLanguage,
  CategoryId,
  PlaybookPillarId,
  PustakaCrossLink,
  PustakaSectionId,
  SmartPromptCategoryId,
} from '../types/playbook';
import { PustakaLearningHub } from '../v2/components/pustaka/PustakaLearningHub';
import { PustakaDasarView } from '../v2/components/pustaka/PustakaDasarView';
import { PustakaTutorialView } from '../v2/components/pustaka/PustakaTutorialView';
import { PustakaToolsView } from '../v2/components/pustaka/PustakaToolsView';
import { PustakaComponentsView } from '../v2/components/pustaka/PustakaComponentsView';

const CHECKLIST_STORAGE_KEY = 'polaai_v14_tutorial_checklists';

interface PustakaPraktisViewProps {
  activeSection: PustakaSectionId;
  activeTutorialId?: string;
  activeItemId?: string;
  lang: AppLanguage;
  onChangeSection: (
    section: PustakaSectionId,
    tutorialId?: string,
    itemId?: string
  ) => void;
  onOpenCheatPoint: () => void;
  onOpenSmartPrompt: (preset?: SmartPromptCategoryId) => void;
  onSelectPillar: (pillarId: PlaybookPillarId) => void;
  onSelectSubCategory: (subCategoryId: CategoryId) => void;
  onSelectGuide: (subCategoryId: CategoryId, guideId: string) => void;
  onOpenCatalog?: () => void;
  onOpenFaq?: () => void;
  onShowToast: (message: string) => void;
}

function loadSavedChecklists(): Record<string, number[]> {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, number[]>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

export const PustakaPraktisView = ({
  activeSection,
  activeTutorialId,
  activeItemId,
  lang,
  onChangeSection,
  onOpenCheatPoint,
  onOpenSmartPrompt,
  onSelectPillar,
  onSelectSubCategory,
  onSelectGuide,
  onOpenCatalog,
  onOpenFaq,
  onShowToast,
}: PustakaPraktisViewProps) => {
  const [checklists, setChecklists] = useState<Record<string, number[]>>(() =>
    loadSavedChecklists()
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CHECKLIST_STORAGE_KEY,
        JSON.stringify(checklists)
      );
    } catch {
      // ignore storage errors
    }
  }, [checklists]);

  const toggleChecklistItem = (tutorialId: string, itemIdx: number) => {
    setChecklists((prev) => {
      const current = prev[tutorialId] ?? [];
      const exists = current.includes(itemIdx);
      const next = exists
        ? current.filter((i) => i !== itemIdx)
        : [...current, itemIdx].sort((a, b) => a - b);
      return { ...prev, [tutorialId]: next };
    });
  };

  const resetChecklist = (tutorialId: string) => {
    setChecklists((prev) => ({ ...prev, [tutorialId]: [] }));
  };

  const handleCopySnippet = async (copyKey: string, text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedKey(copyKey);
      onShowToast(
        lang === 'en' ? 'Copied to clipboard.' : 'Berhasil disalin.'
      );
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === copyKey ? null : curr));
      }, 2000);
    } catch {
      onShowToast(
        lang === 'en'
          ? 'Could not copy automatically. Please select and copy manually.'
          : 'Gagal menyalin otomatis. Silakan blok dan salin manual.'
      );
    }
  };

  const handleCrossLink = (link: PustakaCrossLink) => {
    if (link.type === 'tutorial' && link.tutorialId) {
      onChangeSection('tutorial', link.tutorialId);
      return;
    }
    if (link.type === 'repo') {
      onChangeSection('repo', undefined, link.repoId);
      return;
    }
    if (link.type === 'cheat-point') {
      onOpenCheatPoint();
      return;
    }
    if (link.type === 'smart-prompt') {
      onOpenSmartPrompt(link.smartCategory);
      return;
    }
    if (link.type === 'pillar' && link.pillarId) {
      onSelectPillar(link.pillarId);
      return;
    }
    if (link.type === 'subcategory' && link.subCategoryId) {
      onSelectSubCategory(link.subCategoryId);
      return;
    }
    if (link.type === 'guide' && link.subCategoryId && link.guideId) {
      onSelectGuide(link.subCategoryId, link.guideId);
    }
  };

  const handleOpenHub = () => onChangeSection('hub');

  if (activeSection === 'hub') {
    return (
      <PustakaLearningHub
        lang={lang}
        onOpenSection={(section, itemId) =>
          onChangeSection(section, undefined, itemId)
        }
        onOpenTutorial={(tutorialId) =>
          onChangeSection('tutorial', tutorialId)
        }
      />
    );
  }

  if (activeSection === 'dasar') {
    return (
      <PustakaDasarView
        lang={lang}
        activeItemId={activeItemId}
        onBackToHub={handleOpenHub}
        onSelectConcept={(conceptId) =>
          onChangeSection('dasar', undefined, conceptId)
        }
        onOpenTutorial={(tutorialId) =>
          onChangeSection('tutorial', tutorialId)
        }
        onOpenSection={(section, itemId) =>
          onChangeSection(section, undefined, itemId)
        }
        onSelectGuide={onSelectGuide}
        onOpenCatalog={onOpenCatalog}
        onOpenSmartPrompt={() => onOpenSmartPrompt()}
        onOpenFaq={onOpenFaq}
      />
    );
  }

  if (activeSection === 'tutorial') {
    return (
      <PustakaTutorialView
        lang={lang}
        activeTutorialId={activeTutorialId}
        checklists={checklists}
        copiedKey={copiedKey}
        onToggleChecklist={toggleChecklistItem}
        onResetChecklist={resetChecklist}
        onCopySnippet={handleCopySnippet}
        onBackToHub={handleOpenHub}
        onSelectTutorial={(tutorialId) =>
          onChangeSection('tutorial', tutorialId)
        }
        onOpenDasar={(conceptId) =>
          onChangeSection('dasar', undefined, conceptId)
        }
        onCrossLink={handleCrossLink}
      />
    );
  }

  if (activeSection === 'repo') {
    return (
      <PustakaToolsView
        lang={lang}
        activeItemId={activeItemId}
        onBackToHub={handleOpenHub}
        onSelectRepo={(repoId) => onChangeSection('repo', undefined, repoId)}
        onOpenDasarConcept={(conceptId) =>
          onChangeSection('dasar', undefined, conceptId)
        }
        onCrossLink={handleCrossLink}
      />
    );
  }

  if (activeSection === 'skills') {
    return (
      <PustakaComponentsView
        lang={lang}
        activeItemId={activeItemId}
        copiedKey={copiedKey}
        onCopySnippet={handleCopySnippet}
        onBackToHub={handleOpenHub}
        onSelectComponent={(componentId) =>
          onChangeSection('skills', undefined, componentId)
        }
        onOpenDasar={(conceptId) =>
          onChangeSection('dasar', undefined, conceptId)
        }
        onCrossLink={handleCrossLink}
      />
    );
  }

  // Legacy route compatibility: #/pustaka/cheat-sheet
  // Cheat Sheet is no longer a tab inside Pustaka Praktis — guide users directly to Alat Bantu tools.
  return (
    <section
      data-testid="pustaka-cheat-sheet-handoff"
      className="mx-auto max-w-[720px] space-y-6 pb-8"
    >
      <button
        type="button"
        onClick={handleOpenHub}
        className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>
          {lang === 'en' ? 'Back to Learn AI' : 'Kembali ke Belajar AI'}
        </span>
      </button>

      <div className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
            {lang === 'en' ? 'Moved to Tools' : 'Kini tersedia langsung di Alat Bantu'}
          </p>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[var(--v2-text)]">
            {lang === 'en'
              ? 'AI Shortcuts & Build Your Own AI Instruction'
              : 'Pintasan AI & Buat Instruksi AI Sendiri'}
          </h1>
          <p className="text-[15px] leading-[1.65] text-[var(--v2-text-secondary)]">
            {lang === 'en'
              ? 'To avoid duplication, ready-to-copy AI Shortcuts and Build Your Own AI Instruction are now directly under Tools in the top menu.'
              : 'Agar lebih ringkas dan tidak berulang, Pintasan AI siap pakai serta Buat Instruksi AI Sendiri kini bisa diakses langsung dari menu Alat Bantu.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onOpenCheatPoint}
            className="flex items-center justify-between gap-3 rounded-xl bg-[var(--v2-action)] px-4 py-3.5 text-left text-[14px] font-semibold text-white transition-opacity hover:opacity-95 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Tools → AI Shortcuts'
                  : 'Alat Bantu → Pintasan AI'}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenSmartPrompt('vibe-coding')}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-4 py-3.5 text-left text-[14px] font-semibold text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5">
              <Wand2
                className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>
                {lang === 'en'
                  ? 'Tools → Build Your Own AI Instruction'
                  : 'Alat Bantu → Buat Instruksi AI Sendiri'}
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--v2-text-secondary)]"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
