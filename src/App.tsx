import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircleHelp,
  Clock,
  Compass,
  Layers,
  Link2,
  ListChecks,
  MessageSquareHeart,
  Signal,
  TerminalSquare,
} from 'lucide-react';
import {
  PILLARS,
  PLAYBOOK_CATEGORIES,
  UTILITIES,
  getCategoryById,
  getGuideById,
  getPillarById,
  getPillarTitle,
} from './data/playbooks';
import {
  buildExampleVariablesForPrompt,
  resolveGuidePromptContext,
} from './utils/promptParser';
import {
  buildHashRoute,
  buildShareableUrl,
  parseHashRouteWithMeta,
} from './utils/hashRouter';
import type {
  AppRoute,
  CategoryId,
  GlobalSearchResult,
  GuideSample,
  PlaybookPillarId,
  ProfessionRole,
  PustakaSectionId,
  SmartPromptCategoryId,
  SpecificProfessionRole,
  ToastTone,
  UtilityId,
  WorkspaceTab,
} from './types/playbook';
import { getPustakaTutorialById } from './data/pustakaPraktis';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import {
  HomeMasterMenuCenter,
  HomeRightInspector,
} from './components/HomeMasterMenu';
import { CategoryOverviewView } from './components/CategoryOverviewView';
import { SubCategoryDirectoryView } from './components/SubCategoryDirectoryView';
import { CheatPointView } from './components/CheatPointView';
import { SmartPromptPage } from './components/SmartPromptPage';
import { PustakaPraktisView } from './components/PustakaPraktisView';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './components/WorkspaceBreadcrumb';
import { WorkflowTab } from './components/WorkflowTab';
import { PromptBuilderTab } from './components/PromptBuilderTab';
import { CautionsTab } from './components/CautionsTab';
import { SampleInspector } from './components/SampleInspector';
import { LightboxModal } from './components/LightboxModal';
import { TtsUtility } from './components/TtsUtility';
import { CaseConverterUtility } from './components/CaseConverterUtility';
import { DigitalProductsPage } from './components/DigitalProductsPage';
import { DonationPage } from './components/DonationPage';
import { FaqPage } from './components/FaqPage';
import { FeedbackPage } from './components/FeedbackPage';
import { StaticWebToolChoices } from './components/StaticWebToolChoices';
import type { FaqLinkTarget } from './data/faqData';
import { Toast } from './components/Toast';
import { useLanguage } from './i18n/LanguageContext';
import { UI_STRINGS } from './i18n/uiTranslations';
import {
  translateDifficulty,
  translateEstimatedTime,
  translateGuideSummary,
  translatePathway,
  translatePillar,
  translateProfession,
  translateSample,
  translateSubCategory,
  translateToolLabel,
} from './i18n/catalogTranslationsEn';

interface ToastState {
  message: string;
  tone: ToastTone;
}

interface SamplePromptOverride {
  guideId: string;
  sampleId: string;
  sampleTitle: string;
  template?: string;
}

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

function getInitialSidebarCollapsed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('polaai-sidebar-collapsed') === 'true';
  } catch {
    return false;
  }
}

function getInitialParsedHash() {
  if (typeof window === 'undefined') {
    return { route: { view: 'home' } as AppRoute, notice: undefined };
  }
  return parseHashRouteWithMeta(
    window.location.hash,
    PLAYBOOK_CATEGORIES,
    PILLARS
  );
}

function getInitialCompletedSteps(): Record<string, number[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem('polaai-completed-steps');
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const sanitized: Record<string, number[]> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(val)) {
        sanitized[key] = val.filter(
          (n): n is number =>
            typeof n === 'number' && Number.isInteger(n) && n > 0
        );
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

export default function App() {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const initialParsed = useMemo(() => getInitialParsedHash(), []);

  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(
    getInitialSidebarCollapsed
  );
  const [rightPanelCollapsed, setRightPanelCollapsed] =
    useState<boolean>(false);

  const [route, setRoute] = useState<AppRoute>(initialParsed.route);
  const [selectedRole, setSelectedRole] =
    useState<ProfessionRole>('Semua Profesi');
  const [breadcrumbProfession, setBreadcrumbProfession] =
    useState<SpecificProfessionRole | null>(null);

  const [selectedPathwayByGuide, setSelectedPathwayByGuide] = useState<
    Record<string, string>
  >({});
  const [selectedPromptByGuide, setSelectedPromptByGuide] = useState<
    Record<string, string>
  >(() => {
    if (
      initialParsed.route.view === 'guide' &&
      initialParsed.route.promptId
    ) {
      return {
        [initialParsed.route.guideId]: initialParsed.route.promptId,
      };
    }
    return {};
  });
  const [samplePromptOverride, setSamplePromptOverride] =
    useState<SamplePromptOverride | null>(null);

  const [completedStepsByKey, setCompletedStepsByKey] = useState<
    Record<string, number[]>
  >(getInitialCompletedSteps);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(() => {
    if (initialParsed.route.view !== 'guide') return 'workflow';
    if (initialParsed.route.promptId) return 'prompt';
    return initialParsed.route.tab ?? 'workflow';
  });
  const [promptVarsByKey, setPromptVarsByKey] = useState<
    Record<string, Record<string, string>>
  >({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxSample, setLightboxSample] = useState<GuideSample | null>(
    null
  );
  const [toastState, setToastState] = useState<ToastState | null>(null);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const linkCopyTimerRef = useRef<number | null>(null);
  const lastCommittedHashRef = useRef<string | null>(null);

  const showToast = useCallback(
    (message: string, tone: ToastTone = 'default') => {
      setToastState({ message, tone });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(
        () => {
          setToastState(null);
        },
        tone === 'amber' ? 3200 : 2600
      );
    },
    []
  );

  // Surface non-blocking fallback notice if initial URL had an invalid sample/guide ID
  useEffect(() => {
    if (initialParsed.notice) {
      showToast(initialParsed.notice, 'amber');
    }
  }, [initialParsed.notice, showToast]);

  // Sync Tailwind v4 .dark class and persist in localStorage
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
      // Ignore storage quota / privacy mode errors
    }
  }, [isDark]);

  // Persist sidebar collapse preference
  useEffect(() => {
    try {
      localStorage.setItem(
        'polaai-sidebar-collapsed',
        sidebarCollapsed ? 'true' : 'false'
      );
    } catch {
      // Ignore storage errors
    }
  }, [sidebarCollapsed]);

  // Persist step completion progress in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        'polaai-completed-steps',
        JSON.stringify(completedStepsByKey)
      );
    } catch {
      // Ignore storage errors
    }
  }, [completedStepsByKey]);

  // Listen to real Browser Back/Forward (popstate) and manual hash edits (hashchange)
  useEffect(() => {
    const syncFromBrowserLocation = () => {
      const currentRawHash = window.location.hash;
      const parsedResult = parseHashRouteWithMeta(
        currentRawHash,
        PLAYBOOK_CATEGORIES,
        PILLARS
      );
      const parsed = parsedResult.route;
      const canonicalHash = buildHashRoute(parsed, PLAYBOOK_CATEGORIES);

      if (currentRawHash !== canonicalHash) {
        window.history.replaceState(null, '', canonicalHash);
      }

      // Skip redundant duplicate events (e.g. popstate followed immediately by hashchange for same hash)
      if (lastCommittedHashRef.current === canonicalHash) {
        return;
      }
      lastCommittedHashRef.current = canonicalHash;

      setRoute(parsed);
      setSamplePromptOverride(null);
      if (parsed.view === 'guide') {
        if (parsed.promptId) {
          setSelectedPromptByGuide((prev) => ({
            ...prev,
            [parsed.guideId]: parsed.promptId!,
          }));
          setActiveTab('prompt');
        } else {
          // Restore kickoff prompt when navigating Back from ?prompt=... to guide root
          setSelectedPromptByGuide((prev) => {
            if (!(parsed.guideId in prev)) return prev;
            const next = { ...prev };
            delete next[parsed.guideId];
            return next;
          });
          setActiveTab(parsed.tab ?? 'workflow');
        }
      }
      if (
        parsed.view === 'home' ||
        parsed.view === 'cheat-point' ||
        parsed.view === 'smart-prompt' ||
        parsed.view === 'pustaka' ||
        parsed.view === 'utility' ||
        parsed.view === 'digital-products' ||
        parsed.view === 'donation' ||
        parsed.view === 'faq' ||
        parsed.view === 'feedback'
      ) {
        setBreadcrumbProfession(null);
      }
      if (parsedResult.notice) {
        showToast(parsedResult.notice, 'amber');
      }
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    };

    window.addEventListener('popstate', syncFromBrowserLocation);
    window.addEventListener('hashchange', syncFromBrowserLocation);
    return () => {
      window.removeEventListener('popstate', syncFromBrowserLocation);
      window.removeEventListener('hashchange', syncFromBrowserLocation);
    };
  }, [showToast]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (linkCopyTimerRef.current)
        window.clearTimeout(linkCopyTimerRef.current);
    };
  }, []);

  const handlePromptCopySuccess = useCallback(
    (message: string, tone: ToastTone = 'default') => {
      setCopiedRecently(true);
      showToast(message, tone);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedRecently(false);
      }, 1800);
    },
    [showToast]
  );

  // Derived active entities from route
  const activeSubCategory = useMemo(() => {
    if (route.view === 'subcategory' || route.view === 'guide') {
      return getCategoryById(route.subCategoryId) ?? null;
    }
    return null;
  }, [route]);

  const activeGuide = useMemo(() => {
    if (route.view !== 'guide' || !activeSubCategory) return null;
    return getGuideById(activeSubCategory.id, route.guideId) ?? null;
  }, [route, activeSubCategory]);

  // Active sample is optional (0..n): null when guide has 0 samples
  const activeSample = useMemo<GuideSample | null>(() => {
    if (route.view !== 'guide' || !activeGuide) return null;
    if (activeGuide.samples.length === 0) return null;
    if (route.sampleId) {
      return (
        activeGuide.samples.find((s) => s.id === route.sampleId) ??
        activeGuide.samples[0]
      );
    }
    return activeGuide.samples[0];
  }, [route, activeGuide]);

  // Decoupled workflow + prompt catalog resolution (sample NEVER overrides kickoff)
  const resolvedWorkflow = useMemo(() => {
    if (!activeGuide) return null;
    return resolveGuidePromptContext(
      activeGuide,
      selectedPromptByGuide[activeGuide.id],
      selectedPathwayByGuide[activeGuide.id],
      lang,
      activeSubCategory?.id
    );
  }, [activeGuide, activeSubCategory, selectedPromptByGuide, selectedPathwayByGuide, lang]);

  const activeUtility = useMemo(() => {
    if (route.view !== 'utility') return null;
    return UTILITIES.find((u) => u.id === route.utilityId) ?? UTILITIES[0];
  }, [route]);

  // Keep browser history cleanly synchronized with explicit route navigation (zero self-triggered hashchange race)
  useEffect(() => {
    const targetHash = buildHashRoute(route, PLAYBOOK_CATEGORIES);

    // Initial mount normalization uses replaceState (never pushes a duplicate entry)
    if (lastCommittedHashRef.current === null) {
      lastCommittedHashRef.current = targetHash;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      return;
    }

    if (
      lastCommittedHashRef.current !== targetHash &&
      window.location.hash !== targetHash
    ) {
      lastCommittedHashRef.current = targetHash;
      window.history.pushState(null, '', targetHash);
    } else {
      lastCommittedHashRef.current = targetHash;
    }
  }, [route]);

  // Keep document.title & meta description synchronized with active route & language
  // (canonical & Open Graph tags in index.html remain untouched for consistent site-wide sharing)
  useEffect(() => {
    const defaultTitle =
      lang === 'en'
        ? 'PolaAI — Practical Guide to Working with AI'
        : 'PolaAI — Panduan Praktis Bekerja dengan AI';
    const defaultDescription =
      lang === 'en'
        ? 'A free practical guide to working with AI. Explore playbooks, master prompts, tutorials, and shortcuts to help you complete everyday and complex tasks.'
        : 'Panduan gratis untuk bekerja dengan AI. Temukan Playbook, Master Prompt, tutorial, dan pintasan praktis untuk membantu menyelesaikan berbagai pekerjaan.';

    let pageTitle = defaultTitle;
    let pageDescription = defaultDescription;

    if (route.view === 'faq') {
      pageTitle = `PolaAI — ${ui.faq.title}`;
      pageDescription =
        lang === 'en'
          ? 'Answers to common questions about PolaAI, how external AI tools work, privacy, free access, and Playbook usage.'
          : 'Jawaban pertanyaan umum tentang PolaAI, cara kerja aplikasi AI eksternal, privasi, akses gratis, dan penggunaan Playbook.';
    } else if (route.view === 'feedback') {
      pageTitle = `PolaAI — ${ui.nav.feedback}`;
      pageDescription =
        lang === 'en'
          ? 'Send suggestions, bug reports, or new Playbook requests to help improve PolaAI.'
          : 'Kirim saran, laporan kendala, atau usulan topik Playbook baru untuk pengembangan PolaAI.';
    } else if (route.view === 'smart-prompt') {
      pageTitle = `PolaAI — ${ui.nav.smartPrompt}`;
      pageDescription =
        lang === 'en'
          ? 'Turn everyday goals into structured 6-part AI instructions (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) ready to copy.'
          : 'Ubah kebutuhan bahasa sehari-hari menjadi instruksi AI terstruktur 6 bagian (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) siap salin.';
    } else if (route.view === 'pustaka') {
      pageTitle = `PolaAI — ${ui.nav.pustakaPraktis}`;
      pageDescription =
        lang === 'en'
          ? 'Practical beginner tutorials, curated GitHub tools, and quick AI references for daily work.'
          : 'Tutorial pemula bertahap, referensi tools GitHub pilihan, dan panduan praktis bekerja dengan AI.';
    } else if (route.view === 'cheat-point') {
      pageTitle = `PolaAI — ${ui.nav.cheatPoint}`;
      pageDescription =
        lang === 'en'
          ? 'Browse visual photo shortcuts and everyday text prompt shortcuts ready to copy and use in your AI tool.'
          : 'Jelajahi koleksi pintasan visual foto dan pintasan teks kerja siap salin untuk dipakai di aplikasi AI pilihanmu.';
    } else if (route.view === 'digital-products') {
      pageTitle = `PolaAI — ${ui.nav.digitalProducts}`;
    } else if (route.view === 'donation') {
      pageTitle = `PolaAI — ${ui.nav.supportPolaAi}`;
    } else if (route.view === 'utility' && activeUtility) {
      pageTitle = `PolaAI — ${activeUtility.title}`;
      pageDescription = activeUtility.description || defaultDescription;
    } else if (route.view === 'guide' && activeGuide) {
      const translatedGuide = translateGuideSummary(activeGuide, lang);
      pageTitle = `PolaAI — ${translatedGuide.title}`;
      pageDescription = translatedGuide.description || defaultDescription;
    } else if (route.view === 'subcategory' && activeSubCategory) {
      const translatedSub = translateSubCategory(activeSubCategory, lang);
      pageTitle = `PolaAI — ${translatedSub.title}`;
      pageDescription = translatedSub.description || defaultDescription;
    } else if (route.view === 'category') {
      const matchedPillar = getPillarById(route.pillarId);
      if (matchedPillar) {
        const translatedPillar = translatePillar(matchedPillar, lang);
        pageTitle = `PolaAI — ${translatedPillar.title}`;
        if (translatedPillar.description) {
          pageDescription = translatedPillar.description;
        }
      }
    }

    document.title = pageTitle;
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (metaDesc && metaDesc.content !== pageDescription) {
      metaDesc.content = pageDescription;
    }
  }, [route, lang, ui, activeUtility, activeGuide, activeSubCategory]);

  // Navigation handlers
  const handleGoHome = useCallback((resetProfession = true) => {
    setRoute({ view: 'home' });
    setBreadcrumbProfession(null);
    if (resetProfession) {
      setSelectedRole('Semua Profesi');
    }
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleReturnToProfession = useCallback(
    (profession: SpecificProfessionRole) => {
      setSelectedRole(profession);
      setBreadcrumbProfession(null);
      setRoute({ view: 'home' });
      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenPillar = useCallback((pillarId: PlaybookPillarId) => {
    setRoute({ view: 'category', pillarId });
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleOpenSubCategoryFromHome = useCallback(
    (subCategoryId: CategoryId) => {
      if (selectedRole !== 'Semua Profesi') {
        setBreadcrumbProfession(selectedRole);
      } else {
        setBreadcrumbProfession(null);
      }
      setRoute({ view: 'subcategory', subCategoryId });
      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    [selectedRole]
  );

  const handleOpenSubCategoryDirect = useCallback(
    (subCategoryId: CategoryId, preserveProfession = false) => {
      if (!preserveProfession) {
        setBreadcrumbProfession(null);
      }
      setRoute({ view: 'subcategory', subCategoryId });
      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenGuide = useCallback(
    (
      subCategoryId: CategoryId,
      guideId: string,
      sampleId?: string,
      preserveProfession = false,
      promptId?: string
    ) => {
      const cat = getCategoryById(subCategoryId);
      const guide = cat?.guides.find((g) => g.id === guideId);
      if (!cat) return;

      if (!guide) {
        setRoute({ view: 'subcategory', subCategoryId: cat.id });
        setMobileMenuOpen(false);
        return;
      }

      const validSampleId =
        sampleId && guide.samples.some((s) => s.id === sampleId)
          ? sampleId
          : undefined;
      const validPromptId =
        promptId && guide.prompts.some((p) => p.id === promptId)
          ? promptId
          : undefined;

      if (!preserveProfession) {
        setBreadcrumbProfession(null);
      }
      setRoute({
        view: 'guide',
        subCategoryId: cat.id,
        guideId: guide.id,
        ...(validSampleId ? { sampleId: validSampleId } : {}),
        ...(validPromptId ? { promptId: validPromptId } : {}),
      });

      if (validPromptId) {
        setSelectedPromptByGuide((prev) => ({
          ...prev,
          [guide.id]: validPromptId,
        }));
        setActiveTab('prompt');
      } else {
        setSelectedPromptByGuide((prev) => {
          if (!(guide.id in prev)) return prev;
          const next = { ...prev };
          delete next[guide.id];
          return next;
        });
        setActiveTab('workflow');
      }

      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenCheatPoint = useCallback(
    (tab: 'visual' | 'text' = 'visual', query?: string) => {
      setBreadcrumbProfession(null);
      setRoute({
        view: 'cheat-point',
        ...(tab === 'text' ? { tab: 'text' } : {}),
        ...(query && query.trim() ? { query: query.trim() } : {}),
      });
      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenSmartPrompt = useCallback(
    (presetCategory?: SmartPromptCategoryId) => {
      setBreadcrumbProfession(null);
      setRoute({
        view: 'smart-prompt',
        ...(presetCategory ? { presetCategory } : {}),
      });
      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenPustaka = useCallback(
    (section: PustakaSectionId = 'tutorial', tutorialId?: string) => {
      setBreadcrumbProfession(null);
      setRoute({
        view: 'pustaka',
        section,
        ...(section === 'tutorial' && tutorialId ? { tutorialId } : {}),
      });
      setSamplePromptOverride(null);
      setMobileMenuOpen(false);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenUtility = useCallback((utilityId: UtilityId) => {
    setBreadcrumbProfession(null);
    setRoute({ view: 'utility', utilityId });
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleOpenDigitalProducts = useCallback(() => {
    setBreadcrumbProfession(null);
    setRoute({ view: 'digital-products' });
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleOpenDonation = useCallback(() => {
    setBreadcrumbProfession(null);
    setRoute({ view: 'donation' });
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleOpenFaq = useCallback(() => {
    setBreadcrumbProfession(null);
    setRoute({ view: 'faq' });
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleOpenFeedback = useCallback(() => {
    setBreadcrumbProfession(null);
    setRoute({ view: 'feedback' });
    setSamplePromptOverride(null);
    setMobileMenuOpen(false);
    setCopiedRecently(false);
    setLinkCopied(false);
  }, []);

  const handleFaqTargetNavigate = useCallback(
    (target: FaqLinkTarget) => {
      switch (target) {
        case 'home':
          handleGoHome(true);
          return;
        case 'smart-prompt':
          handleOpenSmartPrompt();
          return;
        case 'pustaka':
          handleOpenPustaka('tutorial');
          return;
        case 'cheat-point':
          handleOpenCheatPoint();
          return;
        case 'feedback':
          handleOpenFeedback();
          return;
        case 'guide-vibe-coding':
          handleOpenGuide(
            'vibe-coding-fullstack',
            'arsitektur-multi-role-vibe-coding',
            undefined,
            false
          );
          return;
        case 'tts':
          handleOpenUtility('tts');
          return;
        case 'case-converter':
          handleOpenUtility('case-converter');
          return;
      }
    },
    [
      handleGoHome,
      handleOpenSmartPrompt,
      handleOpenPustaka,
      handleOpenCheatPoint,
      handleOpenFeedback,
      handleOpenGuide,
      handleOpenUtility,
    ]
  );

  // Selecting a sample updates ONLY the visual sample preview/hash;
  // it NEVER silently changes kickoff template or fills prompt inputs.
  const handleSelectSample = useCallback(
    (sampleId: string) => {
      if (route.view !== 'guide') return;
      setRoute({
        ...route,
        sampleId,
      });
      setLinkCopied(false);
    },
    [route]
  );

  const handleSelectPathway = useCallback(
    (pathwayId: string) => {
      if (!activeGuide) return;
      setSelectedPathwayByGuide((prev) => ({
        ...prev,
        [activeGuide.id]: pathwayId,
      }));
      setSamplePromptOverride(null);
      setCopiedRecently(false);
    },
    [activeGuide]
  );

  const handleSelectWorkspaceTab = useCallback(
    (nextTab: WorkspaceTab) => {
      setActiveTab(nextTab);
      if (route.view !== 'guide') return;
      if (nextTab === 'prompt') {
        const currentPromptId = activeGuide
          ? selectedPromptByGuide[activeGuide.id]
          : undefined;
        const chosen = activeGuide?.prompts.find(
          (p) => p.id === currentPromptId
        );
        const keepPromptId =
          chosen && chosen.kind !== 'kickoff' ? chosen.id : undefined;
        setRoute({
          view: 'guide',
          subCategoryId: route.subCategoryId,
          guideId: route.guideId,
          ...(route.sampleId ? { sampleId: route.sampleId } : {}),
          ...(keepPromptId ? { promptId: keepPromptId } : { tab: 'prompt' }),
        });
      } else if (nextTab === 'cautions') {
        setRoute({
          view: 'guide',
          subCategoryId: route.subCategoryId,
          guideId: route.guideId,
          ...(route.sampleId ? { sampleId: route.sampleId } : {}),
          tab: 'cautions',
        });
      } else {
        setRoute({
          view: 'guide',
          subCategoryId: route.subCategoryId,
          guideId: route.guideId,
          ...(route.sampleId ? { sampleId: route.sampleId } : {}),
        });
      }
    },
    [activeGuide, route, selectedPromptByGuide]
  );

  const handleSelectPrompt = useCallback(
    (promptId: string) => {
      if (!activeGuide) return;
      setSelectedPromptByGuide((prev) => ({
        ...prev,
        [activeGuide.id]: promptId,
      }));
      setActiveTab('prompt');
      if (route.view === 'guide') {
        const chosen = activeGuide.prompts.find((p) => p.id === promptId);
        const nextRoute: AppRoute = {
          view: 'guide',
          subCategoryId: route.subCategoryId,
          guideId: route.guideId,
          ...(route.sampleId ? { sampleId: route.sampleId } : {}),
          ...(chosen && chosen.kind !== 'kickoff'
            ? { promptId }
            : { tab: 'prompt' }),
        };
        setRoute(nextRoute);
      }
      setSamplePromptOverride(null);
      setCopiedRecently(false);
    },
    [activeGuide, route]
  );

  const handleSelectSearchResult = useCallback(
    (result: GlobalSearchResult) => {
      setBreadcrumbProfession(null);
      if (result.type === 'shortcut' && result.shortcutTab === 'text') {
        handleOpenCheatPoint('text', result.shortcutQuery);
        return;
      }
      if (result.type === 'smart-prompt') {
        handleOpenSmartPrompt(result.smartCategory);
        return;
      }
      if (result.type === 'tutorial') {
        handleOpenPustaka('tutorial', result.tutorialId);
        return;
      }
      if (result.type === 'repository') {
        handleOpenPustaka('repo');
        return;
      }
      if (result.type === 'skill') {
        handleOpenPustaka('skills');
        return;
      }
      if (result.type === 'utility' && result.utilityId) {
        handleOpenUtility(result.utilityId);
        return;
      }
      if (result.type === 'subcategory' && result.subCategoryId) {
        handleOpenSubCategoryDirect(result.subCategoryId, false);
        return;
      }
      if (result.subCategoryId && result.guideId) {
        handleOpenGuide(
          result.subCategoryId,
          result.guideId,
          result.sampleId,
          false,
          result.promptId
        );
      }
    },
    [
      handleOpenCheatPoint,
      handleOpenGuide,
      handleOpenPustaka,
      handleOpenSmartPrompt,
      handleOpenSubCategoryDirect,
      handleOpenUtility,
    ]
  );

  const handleCopyShareLink = useCallback(async () => {
    if (route.view !== 'guide') return;
    const shareUrl = buildShareableUrl(
      window.location.href,
      route,
      PLAYBOOK_CATEGORIES
    );
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const temp = document.createElement('textarea');
        temp.value = shareUrl;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        copied = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setLinkCopied(true);
      showToast(ui.guide.linkCopiedToast);
      if (linkCopyTimerRef.current)
        window.clearTimeout(linkCopyTimerRef.current);
      linkCopyTimerRef.current = window.setTimeout(() => {
        setLinkCopied(false);
      }, 2000);
    } else {
      showToast(ui.guide.linkManualToast);
    }
  }, [route, showToast, ui.guide.linkCopiedToast, ui.guide.linkManualToast]);

  // Build contextual clickable breadcrumb segments for the Center Workspace
  const breadcrumbSegments = useMemo<BreadcrumbSegment[]>(() => {
    if (route.view === 'home') return [];

    const resolvePillarLabel = (pillarId: PlaybookPillarId) => {
      const pillar = getPillarById(pillarId);
      return pillar ? translatePillar(pillar, lang).title : getPillarTitle(pillarId);
    };

    const segments: BreadcrumbSegment[] = [
      {
        id: 'home',
        label: ui.nav.home,
        isHome: true,
        onClick: () => handleGoHome(true),
      },
    ];

    if (route.view === 'cheat-point') {
      segments.push({
        id: 'cheat-point',
        label: ui.nav.cheatPoint,
      });
      return segments;
    }

    if (route.view === 'smart-prompt') {
      segments.push({
        id: 'smart-prompt',
        label: ui.nav.smartPrompt,
      });
      return segments;
    }

    if (route.view === 'pustaka') {
      const matchedTut = route.tutorialId
        ? getPustakaTutorialById(route.tutorialId)
        : undefined;
      if (matchedTut) {
        segments.push({
          id: 'pustaka',
          label: ui.nav.pustakaPraktis,
          onClick: () => handleOpenPustaka('tutorial'),
        });
        segments.push({
          id: `pustaka-tut-${matchedTut.id}`,
          label: matchedTut.title[lang],
        });
      } else {
        segments.push({
          id: 'pustaka',
          label: ui.nav.pustakaPraktis,
        });
      }
      return segments;
    }

    if (route.view === 'digital-products') {
      segments.push({
        id: 'digital-products',
        label: ui.nav.digitalProducts,
      });
      return segments;
    }

    if (route.view === 'donation') {
      segments.push({
        id: 'donation',
        label: ui.nav.supportPolaAi,
      });
      return segments;
    }

    if (route.view === 'faq') {
      segments.push({
        id: 'faq',
        label: ui.nav.faq,
      });
      return segments;
    }

    if (route.view === 'feedback') {
      segments.push({
        id: 'feedback',
        label: ui.nav.feedback,
      });
      return segments;
    }

    if (route.view === 'utility' && activeUtility) {
      segments.push({
        id: `utility-${activeUtility.id}`,
        label: activeUtility.title,
      });
      return segments;
    }

    if (breadcrumbProfession) {
      segments.push({
        id: `profession-${breadcrumbProfession}`,
        label: translateProfession(breadcrumbProfession, lang),
        isProfession: true,
        onClick: () => handleReturnToProfession(breadcrumbProfession),
      });
    }

    if (route.view === 'category') {
      segments.push({
        id: `pillar-${route.pillarId}`,
        label: resolvePillarLabel(route.pillarId),
      });
      return segments;
    }

    if (route.view === 'subcategory' && activeSubCategory) {
      const subLabel = translateSubCategory(activeSubCategory, lang).title;
      segments.push({
        id: `pillar-${activeSubCategory.pillarId}`,
        label: resolvePillarLabel(activeSubCategory.pillarId),
        onClick: () => handleOpenPillar(activeSubCategory.pillarId),
      });
      segments.push({
        id: `sub-${activeSubCategory.id}`,
        label: subLabel,
      });
      return segments;
    }

    if (route.view === 'guide' && activeSubCategory && activeGuide) {
      const subLabel = translateSubCategory(activeSubCategory, lang).title;
      const guideLabel = translateGuideSummary(activeGuide, lang).title;
      segments.push({
        id: `pillar-${activeSubCategory.pillarId}`,
        label: resolvePillarLabel(activeSubCategory.pillarId),
        onClick: () => handleOpenPillar(activeSubCategory.pillarId),
      });
      segments.push({
        id: `sub-${activeSubCategory.id}`,
        label: subLabel,
        onClick: () => handleOpenSubCategoryDirect(activeSubCategory.id, true),
      });
      segments.push({
        id: `guide-${activeGuide.id}`,
        label: guideLabel,
      });
      return segments;
    }

    return segments;
  }, [
    route,
    lang,
    ui.nav.home,
    ui.nav.cheatPoint,
    ui.nav.smartPrompt,
    ui.nav.pustakaPraktis,
    ui.nav.digitalProducts,
    ui.nav.supportPolaAi,
    ui.nav.faq,
    ui.nav.feedback,
    activeUtility,
    breadcrumbProfession,
    activeSubCategory,
    activeGuide,
    handleGoHome,
    handleOpenPustaka,
    handleReturnToProfession,
    handleOpenPillar,
    handleOpenSubCategoryDirect,
  ]);

  // Scoped keys: workflow steps persist per guide+pathway;
  // prompt variable inputs isolate cleanly per guide+prompt+pathway (NEVER bleeding across samples or variants)
  const workflowProgressKey = resolvedWorkflow?.workflowProgressKey ?? '';
  const promptScopeKey = resolvedWorkflow?.promptScopeKey ?? '';

  const activeSampleOverride =
    activeGuide && samplePromptOverride?.guideId === activeGuide.id
      ? samplePromptOverride
      : null;

  const effectivePromptTemplate =
    activeSampleOverride?.template ?? resolvedWorkflow?.promptTemplate ?? '';

  const activeVariables = promptScopeKey
    ? (promptVarsByKey[promptScopeKey] ?? {})
    : {};
  const activeCompletedSteps = workflowProgressKey
    ? (completedStepsByKey[workflowProgressKey] ?? [])
    : [];

  const handleToggleStepComplete = (stepNumber: number) => {
    if (!workflowProgressKey) return;
    setCompletedStepsByKey((prev) => {
      const current = prev[workflowProgressKey] ?? [];
      const exists = current.includes(stepNumber);
      const next = exists
        ? current.filter((n) => n !== stepNumber)
        : [...current, stepNumber];
      return {
        ...prev,
        [workflowProgressKey]: next,
      };
    });
  };

  const handleResetStepProgress = () => {
    if (!workflowProgressKey) return;
    setCompletedStepsByKey((prev) => ({
      ...prev,
      [workflowProgressKey]: [],
    }));
    showToast(ui.toasts.progressReset);
  };

  const handleChangeVariable = (name: string, value: string) => {
    if (!promptScopeKey) return;
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: {
        ...(prev[promptScopeKey] ?? {}),
        [name]: value,
      },
    }));
  };

  const handleFillExample = () => {
    if (!promptScopeKey || !resolvedWorkflow) return;
    const exampleValues = buildExampleVariablesForPrompt(
      resolvedWorkflow.variableDefinitions,
      resolvedWorkflow.defaultVariables,
      lang,
      {
        categoryId: activeSubCategory?.id,
        guideId: activeGuide?.id,
        promptId: resolvedWorkflow.activePrompt.id,
        pathwayId: resolvedWorkflow.activePathway?.id,
      }
    );
    if (Object.keys(exampleValues).length === 0) return;
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: exampleValues,
    }));
    showToast(ui.toasts.exampleFilled);
  };

  const handleResetVariables = () => {
    if (!promptScopeKey) return;
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: {},
    }));
    setSamplePromptOverride(null);
    showToast(ui.toasts.variablesReset);
  };

  // Explicit opt-in handler when user intentionally clicks "Gunakan Prompt Contoh" on a Sample
  const handleApplySampleExample = useCallback(
    (sample: GuideSample) => {
      if (!activeGuide || !resolvedWorkflow) return;
      const kickoffPrompt =
        resolvedWorkflow.prompts.find((p) => p.kind === 'kickoff') ??
        resolvedWorkflow.prompts[0];
      if (!kickoffPrompt) return;

      const pathwaySuffix =
        resolvedWorkflow.activePathway &&
        !resolvedWorkflow.activePathway.preserveInputsOnSwitch
          ? `::${resolvedWorkflow.activePathway.id}`
          : '';
      const targetScopeKey = `${activeGuide.id}::${kickoffPrompt.id}${pathwaySuffix}`;

      setSelectedPromptByGuide((prev) => ({
        ...prev,
        [activeGuide.id]: kickoffPrompt.id,
      }));
      setSamplePromptOverride({
        guideId: activeGuide.id,
        sampleId: sample.id,
        sampleTitle: sample.title,
        template: sample.promptTemplate,
      });
      if (sample.defaultVariables) {
        setPromptVarsByKey((prev) => ({
          ...prev,
          [targetScopeKey]: { ...sample.defaultVariables },
        }));
      }
      setActiveTab('prompt');
      if (route.view === 'guide') {
        setRoute({
          view: 'guide',
          subCategoryId: route.subCategoryId,
          guideId: route.guideId,
          sampleId: sample.id,
          tab: 'prompt',
        });
      }
      showToast(ui.toasts.sampleApplied(sample.title));
    },
    [activeGuide, resolvedWorkflow, route, showToast, ui.toasts]
  );

  const handleClearSampleOverride = useCallback(() => {
    if (!promptScopeKey) return;
    setSamplePromptOverride(null);
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: {},
    }));
    showToast(ui.toasts.backToNeutral);
  }, [promptScopeKey, showToast, ui.toasts.backToNeutral]);

  const sidebarActiveSubCategoryId: CategoryId | null =
    route.view === 'subcategory' || route.view === 'guide'
      ? route.subCategoryId
      : null;

  const sidebarActivePillarId: PlaybookPillarId | null =
    route.view === 'category' ? route.pillarId : null;

  const activeUtilityId: UtilityId | null =
    route.view === 'utility' ? route.utilityId : null;

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#FFFFFF] text-slate-900 dark:bg-[#0C0A15] dark:text-slate-100">
      {/* Zone 1: Collapsible Royal Purple Left Sidebar (276px Expanded / 76px Mini-Rail) */}
      <Sidebar
        isHomeActive={route.view === 'home'}
        isCheatPointActive={route.view === 'cheat-point'}
        isSmartPromptActive={route.view === 'smart-prompt'}
        isPustakaActive={route.view === 'pustaka'}
        isDigitalProductsActive={route.view === 'digital-products'}
        isFaqActive={route.view === 'faq'}
        isFeedbackActive={route.view === 'feedback'}
        isDonationActive={route.view === 'donation'}
        activeSubCategoryId={sidebarActiveSubCategoryId}
        activePillarId={sidebarActivePillarId}
        activeUtilityId={activeUtilityId}
        onSelectHome={() => handleGoHome(true)}
        onSelectCheatPoint={() => handleOpenCheatPoint('visual')}
        onSelectSmartPrompt={() => handleOpenSmartPrompt()}
        onSelectPustaka={() => handleOpenPustaka('tutorial')}
        onSelectSubCategory={(subId) =>
          handleOpenSubCategoryDirect(subId, false)
        }
        onSelectUtility={handleOpenUtility}
        onSelectDigitalProducts={handleOpenDigitalProducts}
        onSelectFaq={handleOpenFaq}
        onSelectFeedback={handleOpenFeedback}
        onSelectDonation={handleOpenDonation}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Right of Sidebar: Fixed Global Top Header spanning above Center Workspace + Right Inspector */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar
          activeUtilityId={activeUtilityId}
          isDigitalProductsActive={route.view === 'digital-products'}
          isFaqActive={route.view === 'faq'}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenUtility={handleOpenUtility}
          onOpenDigitalProducts={handleOpenDigitalProducts}
          onOpenFaq={handleOpenFaq}
          onSelectSearchResult={handleSelectSearchResult}
        />

        {/* Below Header: Zone 2 (Pure White Center Workspace) + Zone 3 (Soft Lavender Right Inspector) */}
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          {route.view === 'home' ? (
            <>
              <HomeMasterMenuCenter
                selectedRole={selectedRole}
                onSelectRole={setSelectedRole}
                onOpenPillar={handleOpenPillar}
                onOpenSubCategory={handleOpenSubCategoryFromHome}
                onOpenGuide={(subId, guideId, sampleId) =>
                  handleOpenGuide(subId, guideId, sampleId, false)
                }
                onOpenCheatPoint={() => handleOpenCheatPoint('visual')}
                onOpenSmartPrompt={() => handleOpenSmartPrompt()}
                onOpenPustaka={() => handleOpenPustaka('tutorial')}
                onOpenDigitalProducts={handleOpenDigitalProducts}
                onOpenFaq={handleOpenFaq}
                onOpenFeedback={handleOpenFeedback}
                onOpenUtility={handleOpenUtility}
              />
              <HomeRightInspector
                onOpenGuide={(subId, guideId, sampleId) =>
                  handleOpenGuide(subId, guideId, sampleId, false)
                }
                onOpenUtility={handleOpenUtility}
                collapsed={rightPanelCollapsed}
                onToggleCollapse={() =>
                  setRightPanelCollapsed((prev) => !prev)
                }
              />
            </>
          ) : route.view === 'smart-prompt' ? (
            <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
              <div className="mx-auto max-w-5xl space-y-5">
                <WorkspaceBreadcrumb segments={breadcrumbSegments} />
                <SmartPromptPage
                  presetCategory={route.presetCategory}
                  lang={lang}
                  onSelectCategory={(cat) => handleOpenSmartPrompt(cat)}
                  onShowToast={showToast}
                  onOpenPustaka={handleOpenPustaka}
                />
              </div>
            </main>
          ) : route.view === 'pustaka' ? (
            <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
              <div className="mx-auto max-w-5xl space-y-5">
                <WorkspaceBreadcrumb segments={breadcrumbSegments} />
                <PustakaPraktisView
                  activeSection={route.section ?? 'tutorial'}
                  activeTutorialId={route.tutorialId}
                  lang={lang}
                  onChangeSection={handleOpenPustaka}
                  onOpenCheatPoint={() => handleOpenCheatPoint('visual')}
                  onOpenSmartPrompt={handleOpenSmartPrompt}
                  onSelectPillar={handleOpenPillar}
                  onSelectSubCategory={(subId) =>
                    handleOpenSubCategoryDirect(subId, false)
                  }
                  onSelectGuide={(subId, guideId) =>
                    handleOpenGuide(subId, guideId, undefined, false)
                  }
                  onShowToast={showToast}
                />
              </div>
            </main>
          ) : route.view === 'cheat-point' ? (
            <CheatPointView
              breadcrumbSegments={breadcrumbSegments}
              activeTab={route.tab ?? 'visual'}
              initialQuery={route.query}
              onChangeTab={(tab) => handleOpenCheatPoint(tab)}
              onOpenPrompt={(subId, guideId, promptId) =>
                handleOpenGuide(subId, guideId, undefined, false, promptId)
              }
              onOpenGuide={(subId, guideId, sampleId) =>
                handleOpenGuide(subId, guideId, sampleId, false)
              }
              onOpenUtility={handleOpenUtility}
              onShowToast={showToast}
            />
          ) : route.view === 'digital-products' ? (
            <DigitalProductsPage breadcrumbSegments={breadcrumbSegments} />
          ) : route.view === 'donation' ? (
            <DonationPage
              breadcrumbSegments={breadcrumbSegments}
              onNotify={(msg) => showToast(msg)}
            />
          ) : route.view === 'faq' ? (
            <FaqPage
              breadcrumbSegments={breadcrumbSegments}
              onNavigateTarget={handleFaqTargetNavigate}
            />
          ) : route.view === 'feedback' ? (
            <FeedbackPage
              breadcrumbSegments={breadcrumbSegments}
              onOpenFaq={handleOpenFaq}
            />
          ) : route.view === 'category' ? (
            <>
              <CategoryOverviewView
                pillarId={route.pillarId}
                breadcrumbSegments={breadcrumbSegments}
                onOpenSubCategory={(subId) =>
                  handleOpenSubCategoryDirect(subId, true)
                }
                onOpenGuide={(subId, guideId, sampleId) =>
                  handleOpenGuide(subId, guideId, sampleId, false)
                }
                onOpenUtility={handleOpenUtility}
              />
              <HomeRightInspector
                onOpenGuide={(subId, guideId, sampleId) =>
                  handleOpenGuide(subId, guideId, sampleId, false)
                }
                onOpenUtility={handleOpenUtility}
                collapsed={rightPanelCollapsed}
                onToggleCollapse={() =>
                  setRightPanelCollapsed((prev) => !prev)
                }
              />
            </>
          ) : route.view === 'subcategory' && activeSubCategory ? (
            <>
              <SubCategoryDirectoryView
                subCategory={activeSubCategory}
                breadcrumbSegments={breadcrumbSegments}
                onOpenGuide={(subId, guideId, sampleId, promptId) =>
                  handleOpenGuide(subId, guideId, sampleId, true, promptId)
                }
                onOpenUtility={handleOpenUtility}
                onGoHome={() => handleGoHome(true)}
              />
              <HomeRightInspector
                onOpenGuide={(subId, guideId, sampleId) =>
                  handleOpenGuide(subId, guideId, sampleId, false)
                }
                onOpenUtility={handleOpenUtility}
                collapsed={rightPanelCollapsed}
                onToggleCollapse={() =>
                  setRightPanelCollapsed((prev) => !prev)
                }
              />
            </>
          ) : route.view === 'utility' && route.utilityId === 'tts' ? (
            <TtsUtility
              breadcrumbSegments={breadcrumbSegments}
              onNotify={(msg) => showToast(msg)}
              rightPanelCollapsed={rightPanelCollapsed}
              onToggleRightPanel={() =>
                setRightPanelCollapsed((prev) => !prev)
              }
            />
          ) : route.view === 'utility' &&
            route.utilityId === 'case-converter' ? (
            <CaseConverterUtility
              breadcrumbSegments={breadcrumbSegments}
              onNotify={(msg) => showToast(msg)}
              rightPanelCollapsed={rightPanelCollapsed}
              onToggleRightPanel={() =>
                setRightPanelCollapsed((prev) => !prev)
              }
            />
          ) : (
            activeSubCategory &&
            activeGuide &&
            resolvedWorkflow && (
              <>
                {/* Zone 2: Center Main Workspace (Pure White Light / Obsidian Dark) */}
                <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
                  <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
                    {/* Contextual Clickable Breadcrumb */}
                    <WorkspaceBreadcrumb segments={breadcrumbSegments} />

                    {/* Standalone Centered 3-Tab Switcher Card */}
                    <section
                      aria-label="Navigasi Tab Panduan"
                      data-testid="playbook-tabs-card"
                      className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-2 shadow-[0_10px_30px_-10px_rgba(82,53,150,0.14)] dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
                    >
                      <div
                        role="tablist"
                        aria-label="Mode tampilan panduan"
                        data-testid="playbook-header-tabs"
                        className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-[#F6F4FF] p-1.5 md:grid md:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center xl:grid xl:grid-cols-3 dark:bg-[#1E1933]/90"
                      >
                        <button
                          type="button"
                          role="tab"
                          id="tab-workflow"
                          aria-selected={activeTab === 'workflow'}
                          aria-controls="panel-workflow"
                          onClick={() => handleSelectWorkspaceTab('workflow')}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-center text-xs font-bold transition-all whitespace-nowrap md:w-full lg:w-auto xl:w-full ${
                            activeTab === 'workflow'
                              ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                              : 'text-slate-600 hover:bg-white/70 hover:text-[#523596] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                          }`}
                        >
                          <ListChecks
                            className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                          <span>{ui.guide.tabWorkflow}</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          id="tab-prompt"
                          aria-selected={activeTab === 'prompt'}
                          aria-controls="panel-prompt"
                          onClick={() => handleSelectWorkspaceTab('prompt')}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-center text-xs font-bold transition-all whitespace-nowrap md:w-full lg:w-auto xl:w-full ${
                            activeTab === 'prompt'
                              ? 'bg-[#7C3AED] text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.5)] dark:bg-[#8B5CF6]'
                              : 'text-slate-600 hover:bg-white/70 hover:text-[#523596] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                          }`}
                        >
                          <TerminalSquare
                            className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                          <span>{ui.guide.tabPrompt}</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          id="tab-cautions"
                          aria-selected={activeTab === 'cautions'}
                          aria-controls="panel-cautions"
                          onClick={() => handleSelectWorkspaceTab('cautions')}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-center text-xs font-bold transition-all whitespace-nowrap md:w-full lg:w-auto xl:w-full ${
                            activeTab === 'cautions'
                              ? 'border border-amber-300/90 bg-amber-100 text-amber-950 shadow-sm dark:border-amber-500/40 dark:bg-amber-500/20 dark:text-amber-200'
                              : 'text-amber-700 hover:bg-amber-50/90 hover:text-amber-900 dark:text-amber-300/90 dark:hover:bg-amber-500/10 dark:hover:text-amber-200'
                          }`}
                        >
                          <AlertTriangle
                            className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                          <span>{ui.guide.tabCautions}</span>
                        </button>
                      </div>

                      {/* 7-Stage Progressive Guide Orientation Strip (v1.5) */}
                      <div
                        data-testid="guide-7-stage-strip"
                        aria-label={
                          lang === 'id'
                            ? 'Tahap penggunaan panduan'
                            : 'Guide journey stages'
                        }
                        className="mt-2 flex flex-wrap items-center justify-center gap-1.5 border-t border-purple-100/80 px-1 pt-2 dark:border-purple-900/40"
                      >
                        {(
                          [
                            {
                              num: 1,
                              label: lang === 'id' ? 'Tujuan' : 'Goal',
                              tab: 'workflow' as WorkspaceTab,
                            },
                            {
                              num: 2,
                              label: lang === 'id' ? 'Persiapan' : 'Setup',
                              tab: 'workflow' as WorkspaceTab,
                            },
                            {
                              num: 3,
                              label: lang === 'id' ? 'Alur' : 'Flow',
                              tab: 'workflow' as WorkspaceTab,
                            },
                            {
                              num: 4,
                              label: lang === 'id' ? 'Langkah' : 'Steps',
                              tab: 'workflow' as WorkspaceTab,
                            },
                            {
                              num: 5,
                              label:
                                lang === 'id' ? 'Isi & Salin' : 'Fill & Copy',
                              tab: 'prompt' as WorkspaceTab,
                            },
                            {
                              num: 6,
                              label:
                                lang === 'id' ? 'Jalankan AI' : 'Run in AI',
                              tab: 'prompt' as WorkspaceTab,
                            },
                            {
                              num: 7,
                              label: lang === 'id' ? 'Periksa' : 'Verify',
                              tab: 'cautions' as WorkspaceTab,
                            },
                          ] as const
                        ).map((stage) => {
                          const isStageActive = activeTab === stage.tab;
                          return (
                            <button
                              key={stage.num}
                              type="button"
                              onClick={() => handleSelectWorkspaceTab(stage.tab)}
                              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors ${
                                isStageActive
                                  ? stage.tab === 'cautions'
                                    ? 'bg-amber-100/90 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                                    : 'bg-[#F6F4FF] text-[#523596] dark:bg-[#241C42] dark:text-purple-200'
                                  : 'text-slate-500 hover:bg-purple-50/70 hover:text-[#523596] dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-purple-200'
                              }`}
                            >
                              <span className="font-mono text-[10px] font-bold opacity-75">
                                {stage.num}.
                              </span>
                              <span>{stage.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </section>

                    {/* Responsive Mobile/Tablet Sample Switcher + Preview (renders null if 0 samples) */}
                    <SampleInspector
                      guide={activeGuide}
                      activeSample={activeSample}
                      onSelectSample={handleSelectSample}
                      onApplySampleExample={handleApplySampleExample}
                      onOpenLightbox={setLightboxSample}
                      variant="mobile"
                    />

                    {/* Playbook Header Card */}
                    {(() => {
                      const guideCopy = translateGuideSummary(activeGuide, lang);
                      const modeKey = activeGuide.workflowMode ?? 'single-agent';
                      return (
                        <section
                          aria-label="Ringkasan Panduan Aktif"
                          className="rounded-2xl border border-purple-200/80 bg-gradient-to-br from-[#F4F0FF] via-[#F7F4FF] to-[#EFEAFF] p-4 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.16)] sm:p-6 lg:p-7 dark:border-purple-700/45 dark:bg-gradient-to-br dark:from-[#211A3B] dark:via-[#1D1735] dark:to-[#18132E] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.5)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                              <span className="inline-flex items-center gap-1 font-bold text-[#7C3AED] dark:text-purple-300">
                                <Signal className="h-3.5 w-3.5" aria-hidden="true" />
                                {ui.guide.difficultyPrefix}{' '}
                                {translateDifficulty(activeGuide.difficulty, lang)}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {ui.guide.estimatePrefix}{' '}
                                {translateEstimatedTime(
                                  activeGuide.estimatedTime,
                                  lang
                                )}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#523596] dark:text-purple-200">
                                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                                {ui.workflowModes[modeKey].short}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Layers
                                  className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                                  aria-hidden="true"
                                />
                                {activeGuide.samples.length > 0
                                  ? ui.guide.samplesCount(
                                      activeGuide.samples.length
                                    )
                                  : ui.guide.promptsCount(
                                      resolvedWorkflow.prompts.length
                                    )}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={handleCopyShareLink}
                              aria-label={ui.guide.copyLink}
                              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-purple-200/80 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#523596] shadow-xs transition-all hover:border-purple-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:border-purple-700/50 dark:bg-[#141026]/85 dark:text-purple-200 dark:hover:border-purple-500 dark:hover:bg-[#1E1838]"
                            >
                              {linkCopied ? (
                                <>
                                  <Check
                                    className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                  />
                                  <span>{ui.guide.linkCopied}</span>
                                </>
                              ) : (
                                <>
                                  <Link2
                                    className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                                    aria-hidden="true"
                                  />
                                  <span>{ui.guide.copyLink}</span>
                                </>
                              )}
                            </button>
                          </div>

                          <h1 className="mt-3 text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl dark:text-white">
                            {guideCopy.title}
                          </h1>

                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {guideCopy.description}
                          </p>

                          {/* Active Sample Context Strip (only when guide has visual samples) */}
                          {activeSample &&
                            (() => {
                              const localizedSample = translateSample(
                                activeSample,
                                lang
                              );
                              return (
                                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-purple-200/75 bg-white/85 px-3 py-2 text-xs shadow-xs dark:border-purple-700/45 dark:bg-[#141026]/80">
                                  <span className="font-bold text-[#7C3AED] dark:text-purple-300">
                                    {ui.guide.samplePreviewLabel}
                                  </span>
                                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                                    {localizedSample.title}
                                  </span>
                                  {localizedSample.subtitle && (
                                    <span className="hidden text-slate-500 sm:inline dark:text-slate-400">
                                      — {localizedSample.subtitle}
                                    </span>
                                  )}
                                </div>
                              );
                            })()}

                          {/* Dynamic Tool Stack Flow (syncs with active Pathway) */}
                          <div className="mt-5 border-t border-purple-200/75 pt-4 sm:pt-5 dark:border-purple-700/35">
                            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                              <span>{ui.guide.toolFlowHeading}</span>
                              {resolvedWorkflow.activePathway && (
                                <span className="text-[11px] font-semibold text-[#7C3AED] dark:text-purple-300">
                                  {
                                    translatePathway(
                                      resolvedWorkflow.activePathway,
                                      lang
                                    ).label
                                  }
                                </span>
                              )}
                            </div>
                            <div
                              data-testid="tool-stack-flow"
                              aria-label={ui.guide.toolFlowHeading}
                              className="flex flex-wrap items-center gap-2"
                            >
                              {resolvedWorkflow.toolStack.map((tool, index) => (
                                <div
                                  key={`${tool}-${index}`}
                                  className="flex max-w-full items-center gap-1.5 sm:gap-2"
                                >
                                  <span className="max-w-full break-words rounded-xl border border-purple-200/75 bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-[#523596] shadow-xs sm:px-3 dark:border-purple-700/45 dark:bg-[#141026]/80 dark:text-purple-200">
                                    {translateToolLabel(tool, lang)}
                                  </span>
                                  {index <
                                    resolvedWorkflow.toolStack.length - 1 && (
                                    <ArrowRight
                                      className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300"
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>
                      );
                    })()}

                    {/* CR-04: Platform choices exclusively for static-web-mobile */}
                    {activeSubCategory.id === 'static-web-mobile' && (
                      <StaticWebToolChoices lang={lang} compact />
                    )}

                    {/* Active Tab Panel */}
                    {activeTab === 'workflow' ? (
                      <div
                        id="panel-workflow"
                        role="tabpanel"
                        aria-labelledby="tab-workflow"
                      >
                        <WorkflowTab
                          workflowKey={workflowProgressKey}
                          subCategoryId={activeSubCategory.id}
                          workflowMode={activeGuide.workflowMode}
                          steps={resolvedWorkflow.workflowSteps}
                          completedSteps={activeCompletedSteps}
                          onToggleStepComplete={handleToggleStepComplete}
                          onResetProgress={handleResetStepProgress}
                          pathways={activeGuide.pathways}
                          activePathwayId={resolvedWorkflow.activePathway?.id}
                          onSelectPathway={handleSelectPathway}
                          onOpenPromptBuilder={() => handleSelectWorkspaceTab('prompt')}
                          onOpenTutorial={(tutorialId) =>
                            handleOpenPustaka('tutorial', tutorialId)
                          }
                        />
                      </div>
                    ) : activeTab === 'prompt' ? (
                      <div
                        id="panel-prompt"
                        role="tabpanel"
                        aria-labelledby="tab-prompt"
                      >
                        <PromptBuilderTab
                          key={activeGuide.id}
                          subCategoryId={activeSubCategory.id}
                          guideId={activeGuide.id}
                          pathwayId={resolvedWorkflow.activePathway?.id}
                          workflowMode={activeGuide.workflowMode}
                          prompts={resolvedWorkflow.prompts}
                          activePrompt={resolvedWorkflow.activePrompt}
                          onSelectPrompt={handleSelectPrompt}
                          variableDefinitions={
                            resolvedWorkflow.variableDefinitions
                          }
                          promptTemplate={effectivePromptTemplate}
                          defaultVariables={resolvedWorkflow.defaultVariables}
                          activePathwayLabel={
                            resolvedWorkflow.activePathway
                              ? translatePathway(
                                  resolvedWorkflow.activePathway,
                                  lang
                                ).label
                              : undefined
                          }
                          sampleExampleBanner={
                            activeSampleOverride
                              ? {
                                  sampleTitle:
                                    activeGuide.samples.find(
                                      (s) => s.id === activeSampleOverride.sampleId
                                    )
                                      ? translateSample(
                                          activeGuide.samples.find(
                                            (s) =>
                                              s.id === activeSampleOverride.sampleId
                                          )!,
                                          lang
                                        ).title
                                      : activeSampleOverride.sampleTitle,
                                  onClear: handleClearSampleOverride,
                                }
                              : null
                          }
                          values={activeVariables}
                          onChangeVariable={handleChangeVariable}
                          onFillExample={handleFillExample}
                          onResetVariables={handleResetVariables}
                          onCopySuccess={handlePromptCopySuccess}
                          onOpenPustaka={handleOpenPustaka}
                          copiedRecently={copiedRecently}
                        />
                      </div>
                    ) : (
                      <div
                        id="panel-cautions"
                        role="tabpanel"
                        aria-labelledby="tab-cautions"
                      >
                        <CautionsTab
                          guideTitle={
                            translateGuideSummary(activeGuide, lang).title
                          }
                          cautions={activeGuide.cautions}
                        />
                      </div>
                    )}

                    {/* Subtle Contextual Help Footer on Guide Detail */}
                    <section
                      aria-label={ui.faq.guideFooterPrompt}
                      data-testid="guide-help-strip"
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100/90 bg-[#FAF8FF] px-4 py-3.5 sm:px-5 dark:border-purple-900/45 dark:bg-[#151127]"
                    >
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {ui.faq.guideFooterPrompt}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleOpenFaq}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F4F0FF] cursor-pointer dark:border-purple-700/60 dark:bg-[#1E173B] dark:text-purple-200"
                        >
                          <CircleHelp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{ui.faq.homeStripFaqLink}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleOpenFeedback}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-[#F4F0FF] cursor-pointer dark:border-purple-700/60 dark:bg-[#1E173B] dark:text-purple-200"
                        >
                          <MessageSquareHeart
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>{ui.faq.homeStripFeedbackLink}</span>
                        </button>
                      </div>
                    </section>
                  </div>
                </main>

                {/* Zone 3: Collapsible Right Inspector (Samples OR Context Overview when 0 samples) */}
                <SampleInspector
                  guide={activeGuide}
                  activeSample={activeSample}
                  onSelectSample={handleSelectSample}
                  onApplySampleExample={handleApplySampleExample}
                  onOpenLightbox={setLightboxSample}
                  variant="desktop"
                  collapsed={rightPanelCollapsed}
                  onToggleCollapse={() =>
                    setRightPanelCollapsed((prev) => !prev)
                  }
                />
              </>
            )
          )}
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Previews */}
      <LightboxModal
        sample={lightboxSample}
        onClose={() => setLightboxSample(null)}
      />

      {/* Toast Feedback */}
      <Toast
        message={toastState?.message ?? null}
        tone={toastState?.tone ?? 'default'}
      />
    </div>
  );
}
