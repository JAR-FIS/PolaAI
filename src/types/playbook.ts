export type PlaybookPillarId =
  | 'visual-video-audio'
  | 'marketing-konten'
  | 'presentasi-deck'
  | 'dev-uiux'
  | 'work-finance-edu';

export type PillarId = PlaybookPillarId | 'quick-utilities';

export type CategoryId =
  | 'video-motion-graphic'
  | 'video-cinematic'
  | 'jingle-musik'
  | 'edit-photo'
  | 'upgrade-photo'
  | 'generasi-gambar-ai'
  | 'poster-selling'
  | 'poster-carousel'
  | 'bank-content'
  | 'thumbnail-youtube'
  | 'video-affiliate'
  | 'strategi-bisnis-riset'
  | 'copywriting-komunikasi'
  | 'presentasi-pitching'
  | 'presentasi-produk'
  | 'presentasi-bahan-ajar'
  | 'vibe-coding-fullstack'
  | 'static-web-mobile'
  | 'uiux-design-upgrade'
  | 'chatbot-telegram'
  | 'google-apps-script-dashboard'
  | 'deployment-hosting'
  | 'dokumen-legal-kebijakan'
  | 'tugas-harian-excel'
  | 'keuangan-akuntansi'
  | 'asisten-guru'
  | 'produktivitas-operasional';

export type UtilityId = 'tts' | 'case-converter';

export type SpecificProfessionRole =
  | 'Digital Marketing'
  | 'Content Creator'
  | 'Owner UMKM & Bisnis'
  | 'Desain Grafis'
  | 'Motion Grafis'
  | 'Video Editor'
  | 'Sosmed Analis'
  | 'Copywriter & Strategist'
  | 'UI/UX Designer'
  | 'IT Software Dev'
  | 'Guru'
  | 'Dosen & Trainer'
  | 'Akuntan'
  | 'Finance'
  | 'Sales & Business Dev'
  | 'Admin & Operasional'
  | 'Fotografer'
  | 'IT Support'
  | 'IT Broadcast'
  | 'Mahasiswa';

export type ProfessionRole = 'Semua Profesi' | SpecificProfessionRole;

export type PreviewType = 'before-after' | 'video' | 'mockup';

export type DifficultyLevel = 'Pemula' | 'Menengah' | 'Lanjutan';

export type WorkflowMode = 'single-agent' | 'multi-tool' | 'multi-role';

export type EditorialStatus = 'published' | 'coming-soon';

export type PromptKind = 'kickoff' | 'supplementary';

export type CardAccentTone =
  | 'lavender'
  | 'iris'
  | 'amethyst'
  | 'lilac'
  | 'rose';

export type CategoryIconName =
  | 'Clapperboard'
  | 'Film'
  | 'Music2'
  | 'Image'
  | 'SlidersHorizontal'
  | 'Sparkles'
  | 'Megaphone'
  | 'GalleryHorizontalEnd'
  | 'CalendarDays'
  | 'CalendarRange'
  | 'ImagePlay'
  | 'ShoppingBag'
  | 'TrendingUp'
  | 'Presentation'
  | 'PackageCheck'
  | 'BookOpen'
  | 'Code2'
  | 'Smartphone'
  | 'LayoutDashboard'
  | 'Bot'
  | 'FileSpreadsheet'
  | 'Rocket'
  | 'ShieldCheck'
  | 'Table2'
  | 'Wallet'
  | 'Calculator'
  | 'GraduationCap';

export type ToastTone = 'default' | 'amber';

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  tool: string;
  description: string;
  proTip: string;
}

export interface WorkflowPathway {
  id: string;
  label: string;
  badge?: string;
  summary: string;
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  promptTemplate?: string;
  defaultVariables?: Record<string, string>;
}

export interface PromptVariableDefinition {
  name: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  required?: boolean;
  multiline?: boolean;
}

export interface PromptDefinition {
  id: string;
  title: string;
  intent: string;
  kind: PromptKind;
  template: string;
  variables?: PromptVariableDefinition[];
  defaultVariables?: Record<string, string>;
  pathwayId?: string;
  keywords?: string[];
  status?: EditorialStatus;
}

export type CautionCategory = 'batasan-ai' | 'akun-tool' | 'jebakan-umum';

export interface GuideCaution {
  category: CautionCategory;
  title: string;
  detail: string;
}

export interface BeforeAfterConfig {
  imageUrl: string;
  imageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFilter: string;
  afterFilter: string;
  beforeTransform?: string;
  afterTransform?: string;
  beforeCaption: string;
  afterCaption: string;
}

export interface VideoStoryboardFrame {
  timecode: string;
  label: string;
  cameraNote: string;
  filterStyle: string;
  objectPosition?: string;
}

export interface VideoPreviewConfig {
  thumbnailUrl: string;
  thumbnailAlt: string;
  aspectRatio: '9:16' | '16:9';
  duration: string;
  fps: string;
  resolution: string;
  storyboard: VideoStoryboardFrame[];
}

export type MockupKind =
  | 'audio-jingle'
  | 'poster-selling'
  | 'poster-carousel'
  | 'bank-content'
  | 'deck-pitching'
  | 'deck-produk'
  | 'deck-ajar'
  | 'fullstack-architecture'
  | 'saas-kanban'
  | 'portfolio-cv'
  | 'mobile-catalog'
  | 'dashboard-redesign'
  | 'checkout-upgrade'
  | 'excel-surat'
  | 'excel-hpp'
  | 'excel-cashbook'
  | 'finance-pnl'
  | 'finance-cashflow'
  | 'edu-modul'
  | 'edu-rubrik';

export interface MockupPreviewConfig {
  kind: MockupKind;
  caption: string;
  resolutionLabel: string;
  highlights: string[];
}

/**
 * Individual selectable Sample inside a Guide (Level 4: Samples).
 * Optional (0..n per guide). Selecting a sample NEVER silently overwrites the
 * guide's kickoff prompt template or variable inputs.
 */
export interface GuideSample {
  id: string;
  title: string;
  subtitle: string;
  contextNote?: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  promptTemplate?: string;
  defaultVariables?: Record<string, string>;
  previewType: PreviewType;
  beforeAfter?: BeforeAfterConfig;
  videoPreview?: VideoPreviewConfig;
  mockupPreview?: MockupPreviewConfig;
}

/**
 * Guide inside a Sub-Category (Level 3: Guides).
 * Owns its workflow steps, optional pathways, cautions, prompt catalog (1 primary
 * kickoff + 0..n supplementary prompts), and 0..n selectable visual samples.
 */
export interface PlaybookGuide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  workflowMode?: WorkflowMode;
  status?: EditorialStatus;
  outcomes?: string[];
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  pathways?: WorkflowPathway[];
  /** Primary prompt catalog: published guides must have exactly 1 kickoff + 0..n supplementary */
  prompts: PromptDefinition[];
  /** Legacy kickoff template retained for backward compatibility */
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  cautions: GuideCaution[];
  /** 0..n optional visual samples */
  samples: GuideSample[];
}

/** Backward-compatibility alias for LightboxModal and older consumers */
export type PlaybookSample = GuideSample;

export interface PlaybookCategory {
  id: CategoryId;
  pillarId: PlaybookPillarId;
  title: string;
  shortTitle: string;
  description: string;
  iconName: CategoryIconName;
  accentTone: CardAccentTone;
  roles: SpecificProfessionRole[];
  comingSoon?: boolean;
  /** Guides inside this Sub-Category (0..n; empty for comingSoon) */
  guides: PlaybookGuide[];
}

export interface PillarDefinition {
  id: PillarId;
  title: string;
  description?: string;
}

export interface UtilityNavItem {
  id: UtilityId;
  pillarId: 'quick-utilities';
  title: string;
  description: string;
  iconName: 'Volume2' | 'CaseSensitive';
}

export interface FeaturedRecommendation {
  subCategoryId: CategoryId;
  guideId: string;
  sampleId?: string;
  tag: string;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'category'; pillarId: PlaybookPillarId }
  | { view: 'subcategory'; subCategoryId: CategoryId }
  | {
      view: 'guide';
      subCategoryId: CategoryId;
      guideId: string;
      sampleId?: string;
    }
  | { view: 'utility'; utilityId: UtilityId }
  | { view: 'digital-products' }
  | { view: 'donation' };

export interface GlobalSearchResult {
  type: 'guide' | 'sample' | 'prompt' | 'subcategory' | 'utility';
  id: string;
  title: string;
  subtitle: string;
  categoryTitle: string;
  pillarTitle: string;
  subCategoryId?: CategoryId;
  guideId?: string;
  sampleId?: string;
  promptId?: string;
  utilityId?: UtilityId;
  matchedTools?: string[];
  comingSoon?: boolean;
}

export interface DigitalProductItem {
  id: string;
  title: string;
  summary: string;
  externalUrl: string;
}

export interface DigitalProductsConfig {
  heading: string;
  badgeText: string;
  description: string;
  externalUrl: string;
  externalPlatformName: string;
  externalNotice: string;
  ctaLabel: string;
  isFree: boolean;
  /** Extensible catalog array for future Owner-curated items */
  items: DigitalProductItem[];
}

export interface DonationConfig {
  pageTitle: string;
  subtitle: string;
  bankName: string;
  accountNumber: string;
  maskedAccountHolder: string;
  purpose: string;
  transparencyNote: string;
}
