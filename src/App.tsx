import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Clock,
  Compass,
  Layers,
  Link2,
  ListChecks,
  Signal,
  TerminalSquare,
} from 'lucide-react';
import {
  PILLARS,
  PLAYBOOK_CATEGORIES,
  UTILITIES,
  getCategoryById,
  getGuideById,
  getPillarTitle,
} from './data/playbooks';
import { resolveGuidePromptContext } from './utils/promptParser';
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
  SpecificProfessionRole,
  ToastTone,
  UtilityId,
  WorkflowMode,
} from './types/playbook';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import {
  HomeMasterMenuCenter,
  HomeRightInspector,
} from './components/HomeMasterMenu';
import { CategoryOverviewView } from './components/CategoryOverviewView';
import { SubCategoryDirectoryView } from './components/SubCategoryDirectoryView';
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
import { Toast } from './components/Toast';

type WorkspaceTab = 'workflow' | 'prompt' | 'cautions';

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

const WORKFLOW_MODE_LABELS: Record<WorkflowMode, string> = {
  'multi-role': 'Multi-Role',
  'multi-tool': 'Multi-Tool',
  'single-agent': 'Single-Agent',
};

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
  >({});
  const [samplePromptOverride, setSamplePromptOverride] =
    useState<SamplePromptOverride | null>(null);

  const [completedStepsByKey, setCompletedStepsByKey] = useState<
    Record<string, number[]>
  >(getInitialCompletedSteps);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('workflow');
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
  const isInitialHashSyncRef = useRef(true);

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

  // Listen to browser Back/Forward hash navigation & normalize safely
  useEffect(() => {
    const handleHashChange = () => {
      const parsedResult = parseHashRouteWithMeta(
        window.location.hash,
        PLAYBOOK_CATEGORIES,
        PILLARS
      );
      const parsed = parsedResult.route;
      const canonicalHash = buildHashRoute(parsed, PLAYBOOK_CATEGORIES);
      if (window.location.hash !== canonicalHash) {
        window.history.replaceState(null, '', canonicalHash);
      }

      setRoute(parsed);
      if (
        parsed.view === 'home' ||
        parsed.view === 'utility' ||
        parsed.view === 'digital-products' ||
        parsed.view === 'donation'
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

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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
      selectedPathwayByGuide[activeGuide.id]
    );
  }, [activeGuide, selectedPromptByGuide, selectedPathwayByGuide]);

  const activeUtility = useMemo(() => {
    if (route.view !== 'utility') return null;
    return UTILITIES.find((u) => u.id === route.utilityId) ?? UTILITIES[0];
  }, [route]);

  // Keep window.location.hash in sync with active route
  useEffect(() => {
    const targetHash = buildHashRoute(route, PLAYBOOK_CATEGORIES);

    if (isInitialHashSyncRef.current) {
      isInitialHashSyncRef.current = false;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      return;
    }

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, [route]);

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

      if (!preserveProfession) {
        setBreadcrumbProfession(null);
      }
      setRoute({
        view: 'guide',
        subCategoryId: cat.id,
        guideId: guide.id,
        ...(validSampleId ? { sampleId: validSampleId } : {}),
      });

      if (promptId && guide.prompts.some((p) => p.id === promptId)) {
        setSelectedPromptByGuide((prev) => ({
          ...prev,
          [guide.id]: promptId,
        }));
        setActiveTab('prompt');
      } else {
        setActiveTab('workflow');
      }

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

  const handleSelectPrompt = useCallback(
    (promptId: string) => {
      if (!activeGuide) return;
      setSelectedPromptByGuide((prev) => ({
        ...prev,
        [activeGuide.id]: promptId,
      }));
      setSamplePromptOverride(null);
      setCopiedRecently(false);
    },
    [activeGuide]
  );

  const handleSelectSearchResult = useCallback(
    (result: GlobalSearchResult) => {
      setBreadcrumbProfession(null);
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
    [handleOpenGuide, handleOpenSubCategoryDirect, handleOpenUtility]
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
      showToast('Link langsung panduan berhasil disalin');
      if (linkCopyTimerRef.current)
        window.clearTimeout(linkCopyTimerRef.current);
      linkCopyTimerRef.current = window.setTimeout(() => {
        setLinkCopied(false);
      }, 2000);
    } else {
      showToast('Salin link langsung dari bilah alamat browser');
    }
  }, [route, showToast]);

  // Build contextual clickable breadcrumb segments for the Center Workspace
  const breadcrumbSegments = useMemo<BreadcrumbSegment[]>(() => {
    if (route.view === 'home') return [];

    const segments: BreadcrumbSegment[] = [
      {
        id: 'home',
        label: 'Beranda',
        isHome: true,
        onClick: () => handleGoHome(true),
      },
    ];

    if (route.view === 'digital-products') {
      segments.push({
        id: 'digital-products',
        label: 'Produk Digital',
      });
      return segments;
    }

    if (route.view === 'donation') {
      segments.push({
        id: 'donation',
        label: 'Dukung PolaAI',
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
        label: breadcrumbProfession,
        isProfession: true,
        onClick: () => handleReturnToProfession(breadcrumbProfession),
      });
    }

    if (route.view === 'category') {
      segments.push({
        id: `pillar-${route.pillarId}`,
        label: getPillarTitle(route.pillarId),
      });
      return segments;
    }

    if (route.view === 'subcategory' && activeSubCategory) {
      segments.push({
        id: `pillar-${activeSubCategory.pillarId}`,
        label: getPillarTitle(activeSubCategory.pillarId),
        onClick: () => handleOpenPillar(activeSubCategory.pillarId),
      });
      segments.push({
        id: `sub-${activeSubCategory.id}`,
        label: activeSubCategory.title,
      });
      return segments;
    }

    if (route.view === 'guide' && activeSubCategory && activeGuide) {
      segments.push({
        id: `pillar-${activeSubCategory.pillarId}`,
        label: getPillarTitle(activeSubCategory.pillarId),
        onClick: () => handleOpenPillar(activeSubCategory.pillarId),
      });
      segments.push({
        id: `sub-${activeSubCategory.id}`,
        label: activeSubCategory.title,
        onClick: () => handleOpenSubCategoryDirect(activeSubCategory.id, true),
      });
      segments.push({
        id: `guide-${activeGuide.id}`,
        label: activeGuide.title,
      });
      return segments;
    }

    return segments;
  }, [
    route,
    activeUtility,
    breadcrumbProfession,
    activeSubCategory,
    activeGuide,
    handleGoHome,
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
    showToast('Progres praktik direset ke awal');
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
    if (!promptScopeKey || !resolvedWorkflow?.defaultVariables) return;
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: { ...resolvedWorkflow.defaultVariables },
    }));
    showToast('Contoh variabel berhasil diisi');
  };

  const handleResetVariables = () => {
    if (!promptScopeKey) return;
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: {},
    }));
    setSamplePromptOverride(null);
    showToast('Semua variabel dikosongkan kembali');
  };

  // Explicit opt-in handler when user intentionally clicks "Gunakan Prompt Contoh" on a Sample
  const handleApplySampleExample = useCallback(
    (sample: GuideSample) => {
      if (!activeGuide || !resolvedWorkflow) return;
      const kickoffPrompt =
        resolvedWorkflow.prompts.find((p) => p.kind === 'kickoff') ??
        resolvedWorkflow.prompts[0];
      if (!kickoffPrompt) return;

      const pathwaySuffix = resolvedWorkflow.activePathway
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
      showToast(`Prompt contoh "${sample.title}" diterapkan`);
    },
    [activeGuide, resolvedWorkflow, showToast]
  );

  const handleClearSampleOverride = useCallback(() => {
    if (!promptScopeKey) return;
    setSamplePromptOverride(null);
    setPromptVarsByKey((prev) => ({
      ...prev,
      [promptScopeKey]: {},
    }));
    showToast('Kembali ke Kickoff Utama netral');
  }, [promptScopeKey, showToast]);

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
        isDigitalProductsActive={route.view === 'digital-products'}
        isDonationActive={route.view === 'donation'}
        activeSubCategoryId={sidebarActiveSubCategoryId}
        activePillarId={sidebarActivePillarId}
        onSelectHome={() => handleGoHome(true)}
        onSelectSubCategory={(subId) =>
          handleOpenSubCategoryDirect(subId, false)
        }
        onSelectDigitalProducts={handleOpenDigitalProducts}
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
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenUtility={handleOpenUtility}
          onOpenDigitalProducts={handleOpenDigitalProducts}
          onSelectSearchResult={handleSelectSearchResult}
        />

        {/* Below Header: Zone 2 (Pure White Center Workspace) + Zone 3 (Soft Lavender Right Inspector) */}
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          {route.view === 'home' ? (
            <>
              <HomeMasterMenuCenter
                selectedRole={selectedRole}
                onSelectRole={setSelectedRole}
                onOpenSubCategory={handleOpenSubCategoryFromHome}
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
          ) : route.view === 'digital-products' ? (
            <>
              <DigitalProductsPage breadcrumbSegments={breadcrumbSegments} />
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
          ) : route.view === 'donation' ? (
            <>
              <DonationPage
                breadcrumbSegments={breadcrumbSegments}
                onNotify={(msg) => showToast(msg)}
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
                onOpenGuide={(subId, guideId, sampleId) =>
                  handleOpenGuide(subId, guideId, sampleId, true)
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
                          onClick={() => setActiveTab('workflow')}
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
                          <span>Panduan &amp; Alur Kerja</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          id="tab-prompt"
                          aria-selected={activeTab === 'prompt'}
                          aria-controls="panel-prompt"
                          onClick={() => setActiveTab('prompt')}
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
                          <span>Master Prompt Builder</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          id="tab-cautions"
                          aria-selected={activeTab === 'cautions'}
                          aria-controls="panel-cautions"
                          onClick={() => setActiveTab('cautions')}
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
                          <span>Perlu Diperhatikan</span>
                        </button>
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
                    <section
                      aria-label="Ringkasan Panduan Aktif"
                      className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-4 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-6 lg:p-7 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.45)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 font-bold text-[#7C3AED] dark:text-purple-300">
                            <Signal className="h-3.5 w-3.5" aria-hidden="true" />
                            Tingkat {activeGuide.difficulty}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            Estimasi {activeGuide.estimatedTime}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#523596] dark:text-purple-300">
                            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                            {
                              WORKFLOW_MODE_LABELS[
                                activeGuide.workflowMode ?? 'single-agent'
                              ]
                            }
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Layers
                              className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-400"
                              aria-hidden="true"
                            />
                            {activeGuide.samples.length > 0
                              ? `${activeGuide.samples.length} sampel`
                              : `${resolvedWorkflow.prompts.length} prompt`}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyShareLink}
                          aria-label="Salin link langsung panduan"
                          className="inline-flex items-center gap-1.5 rounded-full border border-purple-100 bg-[#F6F4FF] px-3 py-1 text-[11px] font-semibold text-[#523596] transition-all hover:border-purple-300 hover:bg-purple-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] whitespace-nowrap shrink-0 dark:border-purple-800/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500 dark:hover:bg-[#261E45]"
                        >
                          {linkCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>Link Disalin</span>
                            </>
                          ) : (
                            <>
                              <Link2
                                className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-300"
                                aria-hidden="true"
                              />
                              <span>Salin Link</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h1 className="mt-3 text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl dark:text-white">
                        {activeGuide.title}
                      </h1>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {activeGuide.description}
                      </p>

                      {/* Active Sample Context Strip (only when guide has visual samples) */}
                      {activeSample && (
                        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-purple-100/80 bg-[#F6F4FF]/70 px-3 py-2 text-xs dark:border-purple-900/40 dark:bg-[#1E1933]/80">
                          <span className="font-bold text-[#7C3AED] dark:text-purple-300">
                            Pratinjau Sampel:
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-100">
                            {activeSample.title}
                          </span>
                          {activeSample.subtitle && (
                            <span className="hidden text-slate-500 sm:inline dark:text-slate-400">
                              — {activeSample.subtitle}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Dynamic Tool Stack Flow (syncs with active Pathway) */}
                      <div className="mt-5 border-t border-purple-100/80 pt-4 sm:pt-5 dark:border-white/10">
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                          <span>Alur Tool &amp; Peran</span>
                          {resolvedWorkflow.activePathway && (
                            <span className="text-[11px] font-semibold text-[#7C3AED] dark:text-purple-300">
                              {resolvedWorkflow.activePathway.label}
                            </span>
                          )}
                        </div>
                        <div
                          data-testid="tool-stack-flow"
                          aria-label="Alur kombinasi tool AI"
                          className="flex flex-wrap items-center gap-2"
                        >
                          {resolvedWorkflow.toolStack.map((tool, index) => (
                            <div
                              key={`${tool}-${index}`}
                              className="flex max-w-full items-center gap-1.5 sm:gap-2"
                            >
                              <span className="max-w-full break-words rounded-xl border border-purple-100 bg-[#F6F4FF] px-2.5 py-1.5 text-xs font-semibold text-[#523596] sm:px-3 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200">
                                {tool}
                              </span>
                              {index <
                                resolvedWorkflow.toolStack.length - 1 && (
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* Active Tab Panel */}
                    {activeTab === 'workflow' ? (
                      <div
                        id="panel-workflow"
                        role="tabpanel"
                        aria-labelledby="tab-workflow"
                      >
                        <WorkflowTab
                          workflowKey={workflowProgressKey}
                          steps={resolvedWorkflow.workflowSteps}
                          completedSteps={activeCompletedSteps}
                          onToggleStepComplete={handleToggleStepComplete}
                          onResetProgress={handleResetStepProgress}
                          pathways={activeGuide.pathways}
                          activePathwayId={resolvedWorkflow.activePathway?.id}
                          onSelectPathway={handleSelectPathway}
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
                          prompts={resolvedWorkflow.prompts}
                          activePrompt={resolvedWorkflow.activePrompt}
                          onSelectPrompt={handleSelectPrompt}
                          variableDefinitions={
                            resolvedWorkflow.variableDefinitions
                          }
                          promptTemplate={effectivePromptTemplate}
                          defaultVariables={resolvedWorkflow.defaultVariables}
                          activePathwayLabel={
                            resolvedWorkflow.activePathway?.label
                          }
                          sampleExampleBanner={
                            activeSampleOverride
                              ? {
                                  sampleTitle: activeSampleOverride.sampleTitle,
                                  onClear: handleClearSampleOverride,
                                }
                              : null
                          }
                          values={activeVariables}
                          onChangeVariable={handleChangeVariable}
                          onFillExample={handleFillExample}
                          onResetVariables={handleResetVariables}
                          onCopySuccess={handlePromptCopySuccess}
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
                          guideTitle={activeGuide.title}
                          cautions={activeGuide.cautions}
                        />
                      </div>
                    )}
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
