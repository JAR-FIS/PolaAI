import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  PILLARS,
  PLAYBOOK_CATEGORIES,
  UTILITIES,
  getCategoryById,
  getGuideById,
} from './data/playbooks';
import {
  buildExampleVariablesForPrompt,
  normalizeLegacyPromptVariables,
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
  PustakaSectionId,
  SmartPromptCategoryId,
  ToastTone,
  UtilityId,
  WorkspaceTab,
} from './types/playbook';
import {
  getPustakaRepoById,
  getPustakaTutorialById,
} from './data/pustakaPraktis';
import {
  getPustakaBasicConceptById,
  getPustakaComponentById,
  getPustakaSectionTitle,
} from './v2/pustakaPhase3Helpers';
import { CheatPointView } from './components/CheatPointView';
import { SmartPromptPage } from './components/SmartPromptPage';
import { PustakaPraktisView } from './components/PustakaPraktisView';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './components/WorkspaceBreadcrumb';
import { LightboxModal } from './components/LightboxModal';
import { TtsUtility } from './components/TtsUtility';
import { CaseConverterUtility } from './components/CaseConverterUtility';
import { DigitalProductsPage } from './components/DigitalProductsPage';
import { DonationPage } from './components/DonationPage';
import { FaqPage } from './components/FaqPage';
import { FeedbackPage } from './components/FeedbackPage';
import type { FaqLinkTarget } from './data/faqData';
import { Toast } from './components/Toast';
import { useLanguage } from './i18n/LanguageContext';
import { UI_STRINGS } from './i18n/uiTranslations';
import {
  translateGuideSummary,
  translatePathway,
  translateSample,
  translateSubCategory,
} from './i18n/catalogTranslationsEn';
import {
  getV2PillarDisplayTitle,
  getV2PillarShortDescription,
} from './v2/phase2Helpers';
import { V2AppHeader } from './v2/components/V2AppHeader';
import { V2HomeView } from './v2/components/V2HomeView';
import { V2CatalogView } from './v2/components/V2CatalogView';
import { V2SubCategoryView } from './v2/components/V2SubCategoryView';
import {
  V2GuideDetailView,
  type GuideStageFocusRequest,
} from './v2/components/V2GuideDetailView';
import { V2Footer } from './v2/components/V2Footer';
import { AlatBantuHubView } from './v2/components/tools/AlatBantuHubView';
import { getAlatBantuToolLabel } from './v2/alatBantuPhase4Helpers';
import { resolveInitialDeepLinkStage } from './v2/guideNavigationHelpers';
import { VideoTutorialActionProvider } from './v2/VideoTutorialActionContext';
import type { TutorialVideoGuideDestination } from './v2/tutorialVideos';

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
  const { lang, setLang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const initialParsed = useMemo(() => getInitialParsedHash(), []);

  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);
  const [rightPanelCollapsed, setRightPanelCollapsed] =
    useState<boolean>(false);

  const [route, setRoute] = useState<AppRoute>(initialParsed.route);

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
  const [guideStageFocusRequest, setGuideStageFocusRequest] =
    useState<GuideStageFocusRequest | null>(() => {
      if (initialParsed.route.view !== 'guide') return null;
      const stage = resolveInitialDeepLinkStage({
        promptId: initialParsed.route.promptId,
        tab: initialParsed.route.tab,
      });
      if (!stage) return null;
      return {
        stage,
        reason: 'url-deeplink',
        token: 1,
      };
    });
  const [promptVarsByKey, setPromptVarsByKey] = useState<
    Record<string, Record<string, string>>
  >({});
  const [lightboxSample, setLightboxSample] = useState<GuideSample | null>(
    null
  );
  const [toastState, setToastState] = useState<ToastState | null>(null);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [globalSearchOpenToken, setGlobalSearchOpenToken] = useState(0);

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
          setGuideStageFocusRequest({
            stage: 'prompt',
            reason: 'url-deeplink',
            token: Date.now(),
          });
        } else {
          // Restore kickoff prompt when navigating Back from ?prompt=... to guide root
          setSelectedPromptByGuide((prev) => {
            if (!(parsed.guideId in prev)) return prev;
            const next = { ...prev };
            delete next[parsed.guideId];
            return next;
          });
          const nextTab = parsed.tab ?? 'workflow';
          setActiveTab(nextTab);
          const deepStage = resolveInitialDeepLinkStage({ tab: parsed.tab });
          setGuideStageFocusRequest(
            deepStage
              ? {
                  stage: deepStage,
                  reason: 'url-deeplink',
                  token: Date.now(),
                }
              : null
          );
        }
      } else {
        setGuideStageFocusRequest(null);
      }
      if (parsedResult.notice) {
        showToast(parsedResult.notice, 'amber');
      }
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
          ? 'Answers to common questions about PolaAI, how external AI tools work, privacy, free access, and guide usage.'
          : 'Jawaban pertanyaan umum tentang PolaAI, cara kerja aplikasi AI eksternal, privasi, akses gratis, dan penggunaan Panduan.';
    } else if (route.view === 'feedback') {
      pageTitle = `PolaAI — ${ui.nav.feedback}`;
      pageDescription =
        lang === 'en'
          ? 'Send suggestions, bug reports, or new guide requests to help improve PolaAI.'
          : 'Kirim saran, laporan kendala, atau usulan topik Panduan baru untuk pengembangan PolaAI.';
    } else if (route.view === 'tools-hub') {
      pageTitle = lang === 'en' ? 'PolaAI — Tools' : 'PolaAI — Alat Bantu';
      pageDescription =
        lang === 'en'
          ? 'Practical browser-based tools to build structured AI instructions, browse shortcuts, convert text to speech, and format text.'
          : 'Alat bantu praktis di browser untuk menyusun instruksi AI, mencari pintasan, mengubah teks menjadi suara, dan merapikan format teks.';
    } else if (route.view === 'smart-prompt') {
      pageTitle = `PolaAI — ${getAlatBantuToolLabel('smart-prompt', lang)}`;
      pageDescription =
        lang === 'en'
          ? 'Turn everyday goals into structured 6-part AI instructions (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) ready to copy.'
          : 'Ubah kebutuhan bahasa sehari-hari menjadi instruksi AI terstruktur 6 bagian (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) siap salin.';
    } else if (route.view === 'pustaka') {
      const section = route.section ?? 'hub';
      const sectionLabel = getPustakaSectionTitle(section, lang);
      if (section === 'tutorial' && route.tutorialId) {
        const tut = getPustakaTutorialById(route.tutorialId);
        pageTitle = tut ? `PolaAI — ${tut.title[lang]}` : `PolaAI — ${sectionLabel}`;
      } else if (section === 'dasar' && route.itemId) {
        const concept = getPustakaBasicConceptById(route.itemId);
        pageTitle = concept
          ? `PolaAI — ${concept.title[lang]}`
          : `PolaAI — ${sectionLabel}`;
      } else if (section === 'repo' && route.itemId) {
        const repo = getPustakaRepoById(route.itemId);
        pageTitle = repo ? `PolaAI — ${repo.name}` : `PolaAI — ${sectionLabel}`;
      } else if (section === 'skills' && route.itemId) {
        const comp = getPustakaComponentById(route.itemId);
        pageTitle = comp
          ? `PolaAI — ${comp.friendlyTitle[lang]}`
          : `PolaAI — ${sectionLabel}`;
      } else if (section !== 'hub') {
        pageTitle = `PolaAI — ${sectionLabel}`;
      } else {
        pageTitle = `PolaAI — ${ui.nav.pustakaPraktis}`;
      }
      pageDescription =
        lang === 'en'
          ? 'Learn AI fundamentals, follow step-by-step tutorials, and find tools that support your work.'
          : 'Pelajari dasar-dasar AI, ikuti tutorial praktik, dan temukan alat yang membantu pekerjaanmu.';
    } else if (route.view === 'cheat-point') {
      pageTitle = `PolaAI — ${getAlatBantuToolLabel('cheat-point', lang)}`;
      pageDescription =
        lang === 'en'
          ? 'Browse visual photo shortcuts and everyday text prompt shortcuts ready to copy and use in your AI tool.'
          : 'Jelajahi koleksi pintasan visual foto dan pintasan teks kerja siap salin untuk dipakai di aplikasi AI pilihanmu.';
    } else if (route.view === 'digital-products') {
      pageTitle = `PolaAI — ${ui.nav.digitalProducts}`;
    } else if (route.view === 'donation') {
      pageTitle = `PolaAI — ${ui.nav.supportPolaAi}`;
    } else if (route.view === 'utility' && activeUtility) {
      pageTitle = `PolaAI — ${getAlatBantuToolLabel(activeUtility.id, lang)}`;
      pageDescription = activeUtility.description || defaultDescription;
    } else if (route.view === 'guide' && activeGuide) {
      const translatedGuide = translateGuideSummary(activeGuide, lang);
      pageTitle = `PolaAI — ${translatedGuide.title}`;
      pageDescription = translatedGuide.description || defaultDescription;
    } else if (route.view === 'subcategory' && activeSubCategory) {
      const translatedSub = translateSubCategory(activeSubCategory, lang);
      pageTitle = `PolaAI — ${translatedSub.title}`;
      pageDescription = translatedSub.description || defaultDescription;
    } else if (route.view === 'catalog') {
      pageTitle =
        lang === 'en' ? 'PolaAI — Master Prompt' : 'PolaAI — Master Prompt';
      pageDescription =
        lang === 'en'
          ? 'Explore practical AI playbooks across 5 work domains, complete with step-by-step workflows and ready-to-use instructions.'
          : 'Jelajahi panduan praktis bekerja dengan AI dalam 5 bidang pekerjaan, lengkap dengan alur kerja dan instruksi siap pakai.';
    } else if (route.view === 'category') {
      pageTitle = `PolaAI — ${getV2PillarDisplayTitle(route.pillarId, lang)}`;
      pageDescription = getV2PillarShortDescription(route.pillarId, lang);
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
  const handleGoHome = useCallback(() => {
    setRoute({ view: 'home' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenCatalog = useCallback(() => {
    setRoute({ view: 'catalog' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenPillar = useCallback((pillarId: PlaybookPillarId) => {
    setRoute({ view: 'category', pillarId });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenSubCategoryDirect = useCallback(
    (subCategoryId: CategoryId) => {
      setRoute({ view: 'subcategory', subCategoryId });
      setSamplePromptOverride(null);
      setCopiedRecently(false);
      setLinkCopied(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleOpenGuide = useCallback(
    (
      subCategoryId: CategoryId,
      guideId: string,
      sampleId?: string,
      promptId?: string
    ) => {
      const cat = getCategoryById(subCategoryId);
      const guide = cat?.guides.find((g) => g.id === guideId);
      if (!cat) return;

      if (!guide) {
        setRoute({ view: 'subcategory', subCategoryId: cat.id });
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
        setGuideStageFocusRequest({
          stage: 'prompt',
          reason: 'shortcut-deeplink',
          token: Date.now(),
        });
      } else {
        setSelectedPromptByGuide((prev) => {
          if (!(guide.id in prev)) return prev;
          const next = { ...prev };
          delete next[guide.id];
          return next;
        });
        setActiveTab('workflow');
        setGuideStageFocusRequest(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      setSamplePromptOverride(null);
      setCopiedRecently(false);
      setLinkCopied(false);
    },
    []
  );

  const handleOpenGlobalSearch = useCallback(() => {
    setGlobalSearchOpenToken((prev) => prev + 1);
  }, []);

  const handleOpenGuideFromTutorial = useCallback(
    ({ subCategoryId, guideId, pathwayId }: TutorialVideoGuideDestination) => {
      const cat = getCategoryById(subCategoryId);
      const guide = cat?.guides.find((g) => g.id === guideId);
      if (!cat || !guide) return;

      const validPathwayId =
        pathwayId && guide.pathways?.some((p) => p.id === pathwayId)
          ? pathwayId
          : undefined;

      if (validPathwayId) {
        setSelectedPathwayByGuide((prev) => ({
          ...prev,
          [guide.id]: validPathwayId,
        }));
      }

      const isAlreadyOnTargetGuide =
        route.view === 'guide' &&
        route.subCategoryId === cat.id &&
        route.guideId === guide.id;

      // If already on the target guide, simply focus/scroll the Master Prompt workspace
      // without resetting active prompt, user inputs, pathway (unless explicitly requested), or copy state.
      if (!isAlreadyOnTargetGuide) {
        setRoute({
          view: 'guide',
          subCategoryId: cat.id,
          guideId: guide.id,
        });
        setSamplePromptOverride(null);
        setCopiedRecently(false);
        setLinkCopied(false);
      }

      setActiveTab('prompt');
      setGuideStageFocusRequest({
        stage: 'prompt',
        reason: 'shortcut-deeplink',
        token: Date.now(),
      });
    },
    [route]
  );

  const handleOpenSmartPromptFromTutorial = useCallback(() => {
    const isAlreadyOnSmartPrompt = route.view === 'smart-prompt';

    if (!isAlreadyOnSmartPrompt) {
      setRoute({ view: 'smart-prompt' });
      setSamplePromptOverride(null);
      setCopiedRecently(false);
      setLinkCopied(false);
    }

    // Focus the Smart Prompt brief workspace cleanly without resetting existing user drafts or selections
    window.setTimeout(() => {
      const briefInput = document.getElementById(
        'smart-prompt-brief-input'
      ) as HTMLElement | null;
      const composerRoot = document.querySelector<HTMLElement>(
        '[data-testid="smart-prompt-composer"]'
      );
      const scrollTarget = composerRoot ?? briefInput;
      if (scrollTarget) {
        const rect = scrollTarget.getBoundingClientRect();
        const targetTop = Math.max(0, window.scrollY + rect.top - 96);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
      if (briefInput) {
        briefInput.focus({ preventScroll: true });
      }
    }, 60);
  }, [route]);

  const videoTutorialActions = useMemo(
    () => ({
      openGlobalSearch: handleOpenGlobalSearch,
      openGuide: handleOpenGuideFromTutorial,
      openGuideWithPathway: handleOpenGuideFromTutorial,
      openSmartPrompt: handleOpenSmartPromptFromTutorial,
    }),
    [
      handleOpenGlobalSearch,
      handleOpenGuideFromTutorial,
      handleOpenSmartPromptFromTutorial,
    ]
  );

  const handleOpenToolsHub = useCallback(() => {
    setRoute({ view: 'tools-hub' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenCheatPoint = useCallback(
    (tab: 'visual' | 'text' = 'visual', query?: string) => {
      setRoute({
        view: 'cheat-point',
        ...(tab === 'text' ? { tab: 'text' } : {}),
        ...(query && query.trim() ? { query: query.trim() } : {}),
      });
      setSamplePromptOverride(null);
      setCopiedRecently(false);
      setLinkCopied(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleOpenSmartPrompt = useCallback(
    (presetCategory?: SmartPromptCategoryId) => {
      setRoute({
        view: 'smart-prompt',
        ...(presetCategory ? { presetCategory } : {}),
      });
      setSamplePromptOverride(null);
      setCopiedRecently(false);
      setLinkCopied(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleOpenPustaka = useCallback(
    (
      section: PustakaSectionId = 'hub',
      tutorialId?: string,
      itemId?: string
    ) => {
      setRoute({
        view: 'pustaka',
        section,
        ...(section === 'tutorial' && tutorialId ? { tutorialId } : {}),
        ...((section === 'dasar' || section === 'repo' || section === 'skills') &&
        itemId
          ? { itemId }
          : {}),
      });
      setSamplePromptOverride(null);
      setCopiedRecently(false);
      setLinkCopied(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleOpenUtility = useCallback((utilityId: UtilityId) => {
    setRoute({ view: 'utility', utilityId });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenDigitalProducts = useCallback(() => {
    setRoute({ view: 'digital-products' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenDonation = useCallback(() => {
    setRoute({ view: 'donation' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenFaq = useCallback(() => {
    setRoute({ view: 'faq' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenFeedback = useCallback(() => {
    setRoute({ view: 'feedback' });
    setSamplePromptOverride(null);
    setCopiedRecently(false);
    setLinkCopied(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleFaqTargetNavigate = useCallback(
    (target: FaqLinkTarget) => {
      switch (target) {
        case 'home':
          handleGoHome();
          return;
        case 'smart-prompt':
          handleOpenSmartPrompt();
          return;
        case 'pustaka':
          handleOpenPustaka('hub');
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
            'arsitektur-multi-role-vibe-coding'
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
      if (result.type === 'shortcut' && result.shortcutTab === 'text') {
        handleOpenCheatPoint('text', result.shortcutQuery);
        return;
      }
      if (result.type === 'smart-prompt') {
        handleOpenSmartPrompt(result.smartCategory);
        return;
      }
      if (result.type === 'tutorial') {
        if (result.pustakaSection === 'dasar') {
          const conceptId =
            result.pustakaItemId ?? result.id.replace(/^dasar:/, '');
          handleOpenPustaka('dasar', undefined, conceptId || undefined);
          return;
        }
        handleOpenPustaka('tutorial', result.tutorialId);
        return;
      }
      if (result.type === 'repository') {
        const repoId = result.id.replace(/^repo:/, '');
        handleOpenPustaka('repo', undefined, repoId || undefined);
        return;
      }
      if (result.type === 'skill') {
        const compId = result.id.replace(/^(remotion-comp|skill-repo):/, '');
        handleOpenPustaka('skills', undefined, compId || undefined);
        return;
      }
      if (result.type === 'utility' && result.utilityId) {
        handleOpenUtility(result.utilityId);
        return;
      }
      if (result.type === 'subcategory' && result.subCategoryId) {
        handleOpenSubCategoryDirect(result.subCategoryId);
        return;
      }
      if (result.subCategoryId && result.guideId) {
        handleOpenGuide(
          result.subCategoryId,
          result.guideId,
          result.sampleId,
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

  // Build contextual clickable breadcrumb segments for the centered workspace
  const breadcrumbSegments = useMemo<BreadcrumbSegment[]>(() => {
    if (route.view === 'home') return [];

    const resolvePillarLabel = (pillarId: PlaybookPillarId) =>
      getV2PillarDisplayTitle(pillarId, lang);

    const segments: BreadcrumbSegment[] = [
      {
        id: 'home',
        label: ui.nav.home,
        isHome: true,
        onClick: handleGoHome,
      },
    ];

    if (route.view === 'catalog') {
      segments.push({
        id: 'catalog',
        label: 'Master Prompt',
      });
      return segments;
    }

    if (route.view === 'tools-hub') {
      segments.push({
        id: 'tools-hub',
        label: lang === 'en' ? 'Tools' : 'Alat Bantu',
      });
      return segments;
    }

    if (route.view === 'cheat-point') {
      segments.push({
        id: 'tools-hub',
        label: lang === 'en' ? 'Tools' : 'Alat Bantu',
        onClick: handleOpenToolsHub,
      });
      segments.push({
        id: 'cheat-point',
        label: getAlatBantuToolLabel('cheat-point', lang),
      });
      return segments;
    }

    if (route.view === 'smart-prompt') {
      segments.push({
        id: 'tools-hub',
        label: lang === 'en' ? 'Tools' : 'Alat Bantu',
        onClick: handleOpenToolsHub,
      });
      segments.push({
        id: 'smart-prompt',
        label: getAlatBantuToolLabel('smart-prompt', lang),
      });
      return segments;
    }

    if (route.view === 'pustaka') {
      const section = route.section ?? 'hub';
      const hubLabel = lang === 'en' ? 'Learn AI' : 'Belajar AI';

      if (section === 'hub') {
        segments.push({
          id: 'pustaka-hub',
          label: hubLabel,
        });
        return segments;
      }

      segments.push({
        id: 'pustaka-hub',
        label: hubLabel,
        onClick: () => handleOpenPustaka('hub'),
      });

      const sectionLabel = getPustakaSectionTitle(section, lang);

      if (section === 'tutorial' && route.tutorialId) {
        const matchedTut = getPustakaTutorialById(route.tutorialId);
        segments.push({
          id: 'pustaka-tutorial',
          label: sectionLabel,
          onClick: () => handleOpenPustaka('tutorial'),
        });
        if (matchedTut) {
          segments.push({
            id: `pustaka-tut-${matchedTut.id}`,
            label: matchedTut.title[lang],
          });
        }
        return segments;
      }

      if (section === 'dasar' && route.itemId) {
        const matchedConcept = getPustakaBasicConceptById(route.itemId);
        segments.push({
          id: 'pustaka-dasar',
          label: sectionLabel,
          onClick: () => handleOpenPustaka('dasar'),
        });
        if (matchedConcept) {
          segments.push({
            id: `pustaka-dasar-${matchedConcept.id}`,
            label: matchedConcept.title[lang],
          });
        }
        return segments;
      }

      if (section === 'repo' && route.itemId) {
        const matchedRepo = getPustakaRepoById(route.itemId);
        segments.push({
          id: 'pustaka-repo',
          label: sectionLabel,
          onClick: () => handleOpenPustaka('repo'),
        });
        if (matchedRepo) {
          segments.push({
            id: `pustaka-repo-${matchedRepo.id}`,
            label: matchedRepo.name,
          });
        }
        return segments;
      }

      if (section === 'skills' && route.itemId) {
        const matchedComp = getPustakaComponentById(route.itemId);
        segments.push({
          id: 'pustaka-skills',
          label: sectionLabel,
          onClick: () => handleOpenPustaka('skills'),
        });
        if (matchedComp) {
          segments.push({
            id: `pustaka-skills-${matchedComp.id}`,
            label: matchedComp.friendlyTitle[lang],
          });
        }
        return segments;
      }

      segments.push({
        id: `pustaka-${section}`,
        label: sectionLabel,
      });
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
        id: 'tools-hub',
        label: lang === 'en' ? 'Tools' : 'Alat Bantu',
        onClick: handleOpenToolsHub,
      });
      segments.push({
        id: `utility-${activeUtility.id}`,
        label: getAlatBantuToolLabel(activeUtility.id, lang),
      });
      return segments;
    }

    if (route.view === 'category') {
      segments.push({
        id: 'catalog',
        label: 'Master Prompt',
        onClick: handleOpenCatalog,
      });
      segments.push({
        id: `pillar-${route.pillarId}`,
        label: resolvePillarLabel(route.pillarId),
      });
      return segments;
    }

    if (route.view === 'subcategory' && activeSubCategory) {
      const subLabel = translateSubCategory(activeSubCategory, lang).title;
      segments.push({
        id: 'catalog',
        label: 'Master Prompt',
        onClick: handleOpenCatalog,
      });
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
        id: 'catalog',
        label: 'Master Prompt',
        onClick: handleOpenCatalog,
      });
      segments.push({
        id: `pillar-${activeSubCategory.pillarId}`,
        label: resolvePillarLabel(activeSubCategory.pillarId),
        onClick: () => handleOpenPillar(activeSubCategory.pillarId),
      });
      segments.push({
        id: `sub-${activeSubCategory.id}`,
        label: subLabel,
        onClick: () => handleOpenSubCategoryDirect(activeSubCategory.id),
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
    activeSubCategory,
    activeGuide,
    handleGoHome,
    handleOpenCatalog,
    handleOpenToolsHub,
    handleOpenPustaka,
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

  const activeVariables = useMemo(() => {
    const raw = promptScopeKey ? (promptVarsByKey[promptScopeKey] ?? {}) : {};
    return normalizeLegacyPromptVariables(
      resolvedWorkflow?.activePrompt.id,
      raw
    );
  }, [promptScopeKey, promptVarsByKey, resolvedWorkflow?.activePrompt.id]);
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

  const handleOpenSecondaryPage = useCallback(
    (page: 'digital-products' | 'faq' | 'feedback' | 'donation') => {
      switch (page) {
        case 'digital-products':
          handleOpenDigitalProducts();
          return;
        case 'faq':
          handleOpenFaq();
          return;
        case 'feedback':
          handleOpenFeedback();
          return;
        case 'donation':
          handleOpenDonation();
          return;
      }
    },
    [
      handleOpenDigitalProducts,
      handleOpenFaq,
      handleOpenFeedback,
      handleOpenDonation,
    ]
  );

  const handleFooterBaselineHash = useCallback(
    (hash: string) => {
      switch (hash) {
        case '#/produk-digital':
          handleOpenDigitalProducts();
          return;
        case '#/faq':
          handleOpenFaq();
          return;
        case '#/kritik-saran':
          handleOpenFeedback();
          return;
        case '#/dukungan':
          handleOpenDonation();
          return;
        default:
          window.location.hash = hash;
      }
    },
    [
      handleOpenDigitalProducts,
      handleOpenFaq,
      handleOpenFeedback,
      handleOpenDonation,
    ]
  );

  return (
    <VideoTutorialActionProvider value={videoTutorialActions}>
      <div
        data-testid="polaai-v2-shell"
        className="polaai-v2 flex min-h-dvh w-full flex-col bg-[var(--v2-bg)] text-[var(--v2-text)]"
      >
        {/* Global V2 Horizontal Navigation Header */}
        <V2AppHeader
          route={route}
          lang={lang}
          isDark={isDark}
          onChangeLang={setLang}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onGoHome={handleGoHome}
          onOpenCatalog={handleOpenCatalog}
          onOpenPustaka={handleOpenPustaka}
          onOpenToolsHub={handleOpenToolsHub}
          onOpenCheatPoint={handleOpenCheatPoint}
          onOpenSmartPrompt={handleOpenSmartPrompt}
          onOpenUtility={handleOpenUtility}
          onOpenSecondaryPage={handleOpenSecondaryPage}
          onSelectSearchResult={handleSelectSearchResult}
          externalSearchOpenToken={globalSearchOpenToken}
        />

      {/* Active Route View */}
      <div className="flex flex-1 flex-col">
        {route.view === 'home' ? (
          <V2HomeView
            lang={lang}
            onOpenCatalog={handleOpenCatalog}
            onOpenPustaka={handleOpenPustaka}
            onOpenSmartPrompt={handleOpenSmartPrompt}
            onOpenCheatPoint={handleOpenCheatPoint}
            onOpenGuide={handleOpenGuide}
            onOpenDigitalProducts={handleOpenDigitalProducts}
            onSelectSearchResult={handleSelectSearchResult}
          />
        ) : route.view === 'catalog' ? (
          <V2CatalogView
            lang={lang}
            initialPillarId="all"
            onSelectPillarRoute={(pillarId) => {
              if (pillarId === 'all') {
                handleOpenCatalog();
              } else {
                handleOpenPillar(pillarId);
              }
            }}
            onOpenSubCategory={handleOpenSubCategoryDirect}
            onOpenGuide={handleOpenGuide}
          />
        ) : route.view === 'category' ? (
          <V2CatalogView
            lang={lang}
            initialPillarId={route.pillarId}
            onSelectPillarRoute={(pillarId) => {
              if (pillarId === 'all') {
                handleOpenCatalog();
              } else {
                handleOpenPillar(pillarId);
              }
            }}
            onOpenSubCategory={handleOpenSubCategoryDirect}
            onOpenGuide={handleOpenGuide}
          />
        ) : route.view === 'subcategory' && activeSubCategory ? (
          <V2SubCategoryView
            subCategory={activeSubCategory}
            lang={lang}
            breadcrumbSegments={breadcrumbSegments}
            onOpenGuide={handleOpenGuide}
            onOpenCatalog={handleOpenCatalog}
          />
        ) : route.view === 'guide' &&
          activeSubCategory &&
          activeGuide &&
          resolvedWorkflow ? (
          <V2GuideDetailView
            subCategory={activeSubCategory}
            guide={activeGuide}
            workflowKey={workflowProgressKey}
            workflowMode={activeGuide.workflowMode}
            workflowSteps={resolvedWorkflow.workflowSteps}
            toolStack={resolvedWorkflow.toolStack}
            prompts={resolvedWorkflow.prompts}
            activePathway={resolvedWorkflow.activePathway ?? null}
            activeSample={activeSample}
            explicitSampleDeepLinkId={route.sampleId}
            activeTab={activeTab}
            activePrompt={resolvedWorkflow.activePrompt}
            variableDefinitions={resolvedWorkflow.variableDefinitions}
            promptTemplate={effectivePromptTemplate}
            defaultVariables={resolvedWorkflow.defaultVariables}
            activePathwayLabel={
              resolvedWorkflow.activePathway
                ? translatePathway(resolvedWorkflow.activePathway, lang).label
                : undefined
            }
            sampleExampleBanner={
              activeSampleOverride
                ? {
                    sampleTitle: activeGuide.samples.find(
                      (s) => s.id === activeSampleOverride.sampleId
                    )
                      ? translateSample(
                          activeGuide.samples.find(
                            (s) => s.id === activeSampleOverride.sampleId
                          )!,
                          lang
                        ).title
                      : activeSampleOverride.sampleTitle,
                    onClear: handleClearSampleOverride,
                  }
                : null
            }
            variableValues={activeVariables}
            completedSteps={activeCompletedSteps}
            linkCopied={linkCopied}
            copiedRecently={copiedRecently}
            lang={lang}
            breadcrumbSegments={breadcrumbSegments}
            deepLinkStageRequest={guideStageFocusRequest}
            onCopyLink={handleCopyShareLink}
            onSelectTab={handleSelectWorkspaceTab}
            onSelectPathway={handleSelectPathway}
            onToggleStep={handleToggleStepComplete}
            onResetProgress={handleResetStepProgress}
            onSelectSample={handleSelectSample}
            onOpenLightbox={setLightboxSample}
            onUseSamplePrompt={handleApplySampleExample}
            onSelectPrompt={handleSelectPrompt}
            onChangeVariable={handleChangeVariable}
            onFillExample={handleFillExample}
            onResetVariables={handleResetVariables}
            onCopySuccess={handlePromptCopySuccess}
            onOpenPustaka={handleOpenPustaka}
            onOpenFaq={handleOpenFaq}
            onOpenFeedback={handleOpenFeedback}
          />
        ) : route.view === 'tools-hub' ? (
          <main className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
              <AlatBantuHubView
                lang={lang}
                onOpenSmartPrompt={handleOpenSmartPrompt}
                onOpenCheatPoint={handleOpenCheatPoint}
                onOpenUtility={handleOpenUtility}
                onOpenDigitalProducts={handleOpenDigitalProducts}
                onOpenFaq={handleOpenFaq}
              />
            </div>
          </main>
        ) : route.view === 'smart-prompt' ? (
          <main className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <div className="space-y-5">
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
          <main className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <WorkspaceBreadcrumb segments={breadcrumbSegments} />
              <PustakaPraktisView
                activeSection={route.section ?? 'hub'}
                activeTutorialId={route.tutorialId}
                activeItemId={route.itemId}
                lang={lang}
                onChangeSection={handleOpenPustaka}
                onOpenCheatPoint={() => handleOpenCheatPoint('visual')}
                onOpenSmartPrompt={handleOpenSmartPrompt}
                onOpenCatalog={handleOpenCatalog}
                onOpenFaq={handleOpenFaq}
                onSelectPillar={handleOpenPillar}
                onSelectSubCategory={handleOpenSubCategoryDirect}
                onSelectGuide={(subId, guideId) =>
                  handleOpenGuide(subId, guideId)
                }
                onShowToast={showToast}
              />
            </div>
          </main>
        ) : route.view === 'cheat-point' ? (
          <div className="mx-auto flex w-full max-w-[1120px] flex-1">
            <CheatPointView
              breadcrumbSegments={breadcrumbSegments}
              activeTab={route.tab ?? 'visual'}
              initialQuery={route.query}
              onChangeTab={(tab) => handleOpenCheatPoint(tab)}
              onOpenPrompt={(subId, guideId, promptId) =>
                handleOpenGuide(subId, guideId, undefined, promptId)
              }
              onOpenGuide={(subId, guideId, sampleId) =>
                handleOpenGuide(subId, guideId, sampleId)
              }
              onOpenUtility={handleOpenUtility}
              onShowToast={showToast}
            />
          </div>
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
        ) : route.view === 'utility' && route.utilityId === 'tts' ? (
          <div className="mx-auto flex min-h-[720px] w-full max-w-[1200px] flex-1">
            <TtsUtility
              breadcrumbSegments={breadcrumbSegments}
              onNotify={(msg) => showToast(msg)}
              rightPanelCollapsed={rightPanelCollapsed}
              onToggleRightPanel={() =>
                setRightPanelCollapsed((prev) => !prev)
              }
            />
          </div>
        ) : route.view === 'utility' &&
          route.utilityId === 'case-converter' ? (
          <CaseConverterUtility
            breadcrumbSegments={breadcrumbSegments}
            onNotify={(msg) => showToast(msg)}
          />
        ) : null}
      </div>

      {/* Global V2 Footer */}
      <V2Footer
        lang={lang}
        onSelectMenu={(menuId) => {
          if (menuId === 'beranda') handleGoHome();
          else if (menuId === 'panduan') handleOpenCatalog();
          else if (menuId === 'belajar-ai') handleOpenPustaka('hub');
          else if (menuId === 'alat-bantu') handleOpenToolsHub();
        }}
        onOpenBaselineHash={handleFooterBaselineHash}
      />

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
    </VideoTutorialActionProvider>
  );
}
