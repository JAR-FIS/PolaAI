import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { V2Header } from './components/V2Header';
import { V2Footer } from './components/V2Footer';
import { V2HomePrototype } from './components/V2HomePrototype';
import { V2GuideDirectionPreview } from './components/V2GuideDirectionPreview';
import { V2ArchitectureSheet } from './components/V2ArchitectureSheet';
import type { V2PreviewSection, V2PrimaryMenuId } from './navigationMap';

function getInitialDarkTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('polaai-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

interface V2Phase1ShellProps {
  initialSection: V2PreviewSection;
  onExitToBaseline: (hash: string) => void;
}

export function V2Phase1Shell({
  initialSection,
  onExitToBaseline,
}: V2Phase1ShellProps) {
  const { lang, setLang } = useLanguage();
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);
  const [section, setSection] = useState<V2PreviewSection>(initialSection);
  const [guideCaseId, setGuideCaseId] = useState<string | undefined>(undefined);
  const [focusSearchSignal, setFocusSearchSignal] = useState(0);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('polaai-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.title =
      lang === 'en'
        ? 'PolaAI v2.0 Preview — Phase 1 Design Foundation'
        : 'Pratinjau PolaAI v2.0 — Fase 1 Fondasi Desain';
  }, [lang]);

  const navigateSection = useCallback((nextSection: V2PreviewSection) => {
    setSection(nextSection);
    const targetHash =
      nextSection === 'beranda'
        ? '#/v2-preview'
        : `#/v2-preview/${nextSection}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectMenu = useCallback(
    (menuId: V2PrimaryMenuId) => {
      if (menuId === 'beranda') {
        navigateSection('beranda');
        return;
      }
      if (menuId === 'panduan') {
        navigateSection('panduan');
        return;
      }
      if (menuId === 'belajar-ai') {
        onExitToBaseline('#/pustaka');
        return;
      }
      if (menuId === 'alat-bantu') {
        onExitToBaseline('#/smart-prompt');
      }
    },
    [navigateSection, onExitToBaseline]
  );

  const handleFocusSearch = useCallback(() => {
    if (section !== 'beranda') {
      navigateSection('beranda');
      window.setTimeout(() => {
        setFocusSearchSignal((n) => n + 1);
      }, 60);
      return;
    }
    setFocusSearchSignal((n) => n + 1);
  }, [navigateSection, section]);

  const handleOpenGuidePreview = useCallback(
    (caseId: string) => {
      setGuideCaseId(caseId);
      navigateSection('panduan');
    },
    [navigateSection]
  );

  const activeMenu: V2PrimaryMenuId =
    section === 'panduan' ? 'panduan' : 'beranda';

  return (
    <div
      data-testid="v2-phase1-prototype"
      className="polaai-v2 flex min-h-dvh flex-col"
    >
      {/* Non-sticky Owner Review Strip (keeps mobile sticky budget well below 15%) */}
      <div
        role="region"
        aria-label={
          lang === 'id'
            ? 'Navigasi Pratinjau Fase 1'
            : 'Phase 1 Preview Controls'
        }
        className="border-b border-[var(--v2-border)] bg-[var(--v2-soft-accent)] text-[13px]"
      >
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="hidden font-semibold text-[var(--v2-brand)] sm:inline">
              {lang === 'id'
                ? 'Pratinjau Fase 1:'
                : 'Phase 1 Preview:'}
            </span>
            {(
              [
                {
                  id: 'beranda' as const,
                  labelId: 'Beranda v2',
                  labelEn: 'Homepage v2',
                },
                {
                  id: 'panduan' as const,
                  labelId: 'Arah Halaman Panduan',
                  labelEn: 'Guide Direction',
                },
                {
                  id: 'arsitektur' as const,
                  labelId: 'Peta Navigasi & Risiko',
                  labelEn: 'IA & Risks',
                },
              ] as const
            ).map((tab) => {
              const isCurrent = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateSection(tab.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded-lg px-2.5 py-1 text-[12.5px] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                    isCurrent
                      ? 'bg-[var(--v2-surface)] font-semibold text-[var(--v2-brand)] shadow-2xs'
                      : 'font-medium text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                  }`}
                >
                  {lang === 'id' ? tab.labelId : tab.labelEn}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onExitToBaseline('#/')}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[12.5px] font-semibold text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'id' ? 'Kembali ke v1.5.8' : 'Back to v1.5.8'}
            </span>
          </button>
        </div>
      </div>

      {/* Horizontal v2 Header */}
      <V2Header
        activeMenu={activeMenu}
        lang={lang}
        isDark={isDark}
        onSelectMenu={handleSelectMenu}
        onFocusSearch={handleFocusSearch}
        onChangeLang={setLang}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenBaselineHash={onExitToBaseline}
      />

      {/* Active Phase 1 Prototype Canvas */}
      <div className="flex-1">
        {section === 'beranda' ? (
          <V2HomePrototype
            lang={lang}
            focusSearchSignal={focusSearchSignal}
            onOpenSection={navigateSection}
            onOpenBaselineHash={onExitToBaseline}
            onOpenGuidePreview={handleOpenGuidePreview}
          />
        ) : section === 'panduan' ? (
          <V2GuideDirectionPreview
            lang={lang}
            initialCaseId={guideCaseId}
            onOpenBaselineHash={onExitToBaseline}
          />
        ) : (
          <V2ArchitectureSheet
            lang={lang}
            onOpenBaselineHash={onExitToBaseline}
          />
        )}
      </div>

      {/* Structured Footer */}
      <V2Footer
        lang={lang}
        onSelectMenu={handleSelectMenu}
        onOpenBaselineHash={onExitToBaseline}
      />
    </div>
  );
}
