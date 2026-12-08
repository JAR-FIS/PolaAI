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
  | 'poster-acara-undangan'
  | 'poster-carousel'
  | 'bank-content'
  | 'thumbnail-youtube'
  | 'video-affiliate'
  | 'strategi-bisnis-riset'
  | 'copywriting-komunikasi'
  | 'presentasi-umum'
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
  labelEn?: string;
  badge?: string;
  badgeEn?: string;
  summary: string;
  summaryEn?: string;
  executorQuestion?: BilingualText;
  ownerValidatedBadge?: BilingualText;
  preparation?: BilingualText;
  expectedOutcome?: BilingualText;
  limitations?: BilingualText;
  tutorialLink?: {
    tutorialId: string;
    label: BilingualText;
  };
  preserveInputsOnSwitch?: boolean;
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  promptTemplate?: string;
  defaultVariables?: Record<string, string>;
}

export type PromptVariableControlType =
  | 'text'
  | 'textarea'
  | 'radio'
  | 'checkbox'
  | 'select';

export interface PromptVariableOption {
  value: string;
  label: { id: string; en: string };
}

export interface PromptVariableVisibilityRule {
  variableName: string;
  values: string[];
}

export interface PromptVariableDefinition {
  name: string;
  label?: string;
  labelEn?: string;
  placeholder?: string;
  placeholderEn?: string;
  helperText?: string | { id: string; en: string };
  required?: boolean;
  multiline?: boolean;
  controlType?: PromptVariableControlType;
  options?: PromptVariableOption[];
  minSelections?: number;
  maxSelections?: number;
  allowCustomOption?: boolean;
  customOptionPlaceholder?: { id: string; en: string };
  visibleWhen?: PromptVariableVisibilityRule;
  /** Optional explicit form grouping ('core' keeps a conditional field visible above disclosure without making it mandatory). */
  section?: 'core' | 'optional';
  /** Marks a reusable visual design preference variable rendered inside Preferensi desain (opsional). */
  isDesignPreference?: boolean;
  /** Semantic visual preference key when bound to reusable Creative Design Preferences. */
  designPreferenceKey?: string;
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

export type AppLanguage = 'id' | 'en';

export type MediaProvenance =
  | 'verified-output'
  | 'storyboard-concept'
  | 'external-reference'
  | 'unavailable';

export interface YouTubeSampleMedia {
  type: 'youtube';
  videoId: string;
  url: string;
  title: string;
  sourceAuthor: string;
  sourcePlatform: 'YouTube';
  thumbnailUrl?: string;
  aspectRatio?: '9:16' | '16:9';
  provenance: MediaProvenance;
  note?: string;
}

export interface GoogleDriveSampleMedia {
  type: 'google-drive';
  fileId: string;
  url: string;
  title: string;
  sourcePlatform: 'Google Drive';
  thumbnailUrl?: string;
  aspectRatio?: '9:16' | '16:9';
  provenance: MediaProvenance;
  note?: string;
}

export interface DirectVideoSampleMedia {
  type: 'video';
  src: string;
  posterUrl?: string;
  title: string;
  aspectRatio?: '9:16' | '16:9';
  provenance: MediaProvenance;
  note?: string;
}

export interface StoryboardSampleMedia {
  type: 'storyboard';
  thumbnailUrl?: string;
  thumbnailAlt: string;
  aspectRatio: '9:16' | '16:9';
  duration: string;
  fps: string;
  resolution: string;
  storyboard: VideoStoryboardFrame[];
  provenance: 'storyboard-concept';
  note?: string;
}

export interface UnavailableSampleMedia {
  type: 'none';
  title: string;
  reason: string;
  provenance: 'unavailable';
}

export type SampleMedia =
  | YouTubeSampleMedia
  | GoogleDriveSampleMedia
  | DirectVideoSampleMedia
  | StoryboardSampleMedia
  | UnavailableSampleMedia;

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
  duration?: string;
  fps?: string;
  resolution?: string;
  storyboard: VideoStoryboardFrame[];
  /** Explicit v1.3 media discriminator; defaults to storyboard when omitted */
  media?: SampleMedia;
  provenance?: MediaProvenance;
}

export type MockupKind =
  | 'motion-ui-explainer'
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
  provenance?: MediaProvenance;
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
  provenance?: MediaProvenance;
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

export interface CheatShortcutDefinition {
  /** Exact PolaAI shortcut label, e.g. '/GOLDENHOUR' */
  code: string;
  slug: string;
  group: 'camera-angle' | 'visual-style' | 'restoration';
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  /** Concise ready-to-paste instruction for immediate use without filling long forms */
  shortPrompt: string;
  shortPromptEn: string;
  howToUse: string;
  howToUseEn: string;
  photoRequirements: string;
  photoRequirementsEn: string;
  exampleInput: string;
  exampleInputEn: string;
  caution: string;
  cautionEn: string;
  subcategoryId: CategoryId;
  guideId: string;
  promptId: string;
  keywords: string[];
}

export type SmartPromptCategoryId =
  | 'vibe-coding'
  | 'automation-n8n'
  | 'business-analysis'
  | 'finance'
  | 'video-production'
  | 'neutral';

export type SmartPromptSectionKey =
  | 'ROLE'
  | 'TASK'
  | 'CONTEXT'
  | 'REASONING'
  | 'STOP'
  | 'OUTPUT';

export interface SmartPromptDraft {
  category: SmartPromptCategoryId;
  brief: string;
  targetUsers?: string;
  constraints?: string;
  desiredOutput?: string;
}

export interface SmartPromptSection {
  key: SmartPromptSectionKey;
  labelId: string;
  labelEn: string;
  purposeId: string;
  purposeEn: string;
  content: string;
}

export interface SmartPromptCompletenessRule {
  id: string;
  labelId: string;
  labelEn: string;
  passed: boolean;
  hintId: string;
  hintEn: string;
}

export interface SmartPromptCompletenessReport {
  passedCount: number;
  totalCount: number;
  percent: number;
  isAmbiguous: boolean;
  rules: SmartPromptCompletenessRule[];
}

export interface SmartPromptOutput {
  category: SmartPromptCategoryId;
  effectiveCategory: SmartPromptCategoryId;
  usedNeutralFallback: boolean;
  sections: SmartPromptSection[];
  compiledPrompt: string;
  completeness: SmartPromptCompletenessReport;
}

export type PustakaSectionId =
  | 'hub'
  | 'dasar'
  | 'tutorial'
  | 'repo'
  | 'skills'
  | 'cheat-sheet';

export type PustakaTutorialTrack = 'motion-graphics' | 'claude-n8n';

export type PustakaRepoCategory =
  | 'ai-coding'
  | 'video-audio'
  | 'produktivitas'
  | 'transfer-file'
  | 'deployment'
  | 'security';

export interface BilingualText {
  id: string;
  en: string;
}

export interface GlossaryItem {
  term: string;
  meaning: BilingualText;
}

export interface TutorialStepItem {
  stepNumber: number;
  title: BilingualText;
  explanation: BilingualText;
  commandOrPrompt?: string;
  commandLabel?: BilingualText;
  expectedResult: BilingualText;
  securityNote?: BilingualText;
}

export interface TutorialTroubleshootItem {
  symptom: BilingualText;
  solution: BilingualText;
}

export interface PustakaCrossLink {
  type: 'guide' | 'subcategory' | 'pillar' | 'tutorial' | 'repo' | 'cheat-point' | 'smart-prompt';
  label: BilingualText;
  subCategoryId?: CategoryId;
  guideId?: string;
  pillarId?: PlaybookPillarId;
  tutorialId?: string;
  repoId?: string;
  smartCategory?: SmartPromptCategoryId;
}

export interface PustakaTutorial {
  id: string;
  track: PustakaTutorialTrack;
  order: number;
  title: BilingualText;
  subtitle: BilingualText;
  difficulty: DifficultyLevel;
  estimatedTime: BilingualText;
  sourceDoc: string;
  expectedOutcome: BilingualText;
  suitableFor: BilingualText[];
  requiredToolsAndAccounts: {
    name: string;
    note: BilingualText;
    costStatus: 'free-open-source' | 'paid-account-needed' | 'check-official';
  }[];
  prerequisites: BilingualText[];
  glossary: GlossaryItem[];
  steps: TutorialStepItem[];
  troubleshooting: TutorialTroubleshootItem[];
  checklist: BilingualText[];
  honestSampleNote: BilingualText;
  securityCallout?: BilingualText;
  relatedLinks: PustakaCrossLink[];
  keywords: string[];
}

export interface PustakaRepo {
  id: string;
  name: string;
  category: PustakaRepoCategory;
  summary: BilingualText;
  primaryUseCase: BilingualText;
  requirements: BilingualText;
  url: string;
  verificationNote: BilingualText;
  relatedLinks?: PustakaCrossLink[];
  keywords: string[];
}

export type RemotionComponentKind =
  | 'official-skill'
  | 'official-library'
  | 'community-pattern'
  | 'project-guardrail';

export interface RemotionComponentItem {
  order: number;
  id: string;
  name: string;
  kind: RemotionComponentKind;
  priorityFoundation: boolean;
  summary: BilingualText;
  usageOrCommand: string;
  officialUrl?: string;
  honestNote: BilingualText;
}

export type SkillArtifactKind = 'skill' | 'plugin' | 'library' | 'repository';

export interface ClaudeSkillRepoItem {
  id: string;
  name: string;
  artifactKind: SkillArtifactKind;
  group: 'promaster' | 'claude-ecosystem' | 'n8n-automation';
  summary: BilingualText;
  whenToUse: BilingualText;
  url: string;
  licenseNote: BilingualText;
  honestQualification: BilingualText;
  relatedLinks?: PustakaCrossLink[];
  keywords: string[];
}

export type WorkspaceTab = 'workflow' | 'prompt' | 'cautions';

export type AppRoute =
  | { view: 'home' }
  | { view: 'catalog' }
  | { view: 'category'; pillarId: PlaybookPillarId }
  | { view: 'subcategory'; subCategoryId: CategoryId }
  | {
      view: 'guide';
      subCategoryId: CategoryId;
      guideId: string;
      sampleId?: string;
      promptId?: string;
      tab?: WorkspaceTab;
    }
  | { view: 'tools-hub' }
  | { view: 'cheat-point'; tab?: 'visual' | 'text'; query?: string }
  | { view: 'smart-prompt'; presetCategory?: SmartPromptCategoryId }
  | {
      view: 'pustaka';
      section?: PustakaSectionId;
      tutorialId?: string;
      itemId?: string;
    }
  | { view: 'utility'; utilityId: UtilityId }
  | { view: 'digital-products' }
  | { view: 'donation' }
  | { view: 'faq' }
  | { view: 'feedback' };

export interface GlobalSearchResult {
  type:
    | 'guide'
    | 'sample'
    | 'prompt'
    | 'subcategory'
    | 'utility'
    | 'shortcut'
    | 'tutorial'
    | 'repository'
    | 'skill'
    | 'smart-prompt';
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
  shortcutCode?: string;
  shortcutTab?: 'visual' | 'text';
  shortcutQuery?: string;
  tutorialId?: string;
  pustakaSection?: PustakaSectionId;
  pustakaItemId?: string;
  externalUrl?: string;
  smartCategory?: SmartPromptCategoryId;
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
