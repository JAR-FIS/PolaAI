export type PillarId =
  | 'visual-video-audio'
  | 'marketing-konten'
  | 'presentasi-deck'
  | 'dev-uiux'
  | 'work-finance-edu'
  | 'quick-utilities';

export type PlaybookPillarId = Exclude<PillarId, 'quick-utilities'>;

export type CategoryId =
  | 'video-motion-graphic'
  | 'video-cinematic'
  | 'jingle-musik'
  | 'edit-photo'
  | 'upgrade-photo'
  | 'poster-selling'
  | 'poster-carousel'
  | 'bank-content'
  | 'presentasi-pitching'
  | 'presentasi-produk'
  | 'presentasi-bahan-ajar'
  | 'vibe-coding-fullstack'
  | 'static-web-mobile'
  | 'uiux-design-upgrade'
  | 'tugas-harian-excel'
  | 'keuangan-akuntansi'
  | 'asisten-guru';

export type UtilityId = 'tts' | 'case-converter';

export type NavItemId = 'home' | CategoryId | UtilityId;

export type ToastTone = 'default' | 'amber';

export type ProfessionRole =
  | 'Semua Profesi'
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

export type SpecificProfessionRole = Exclude<ProfessionRole, 'Semua Profesi'>;

export type DifficultyLevel = 'Pemula' | 'Menengah' | 'Lanjutan';

export type PreviewType = 'before-after' | 'video' | 'mockup';

export type CardAccentTone = 'lavender' | 'lilac' | 'rose';

export type CategoryIconName =
  | 'Clapperboard'
  | 'Film'
  | 'Music2'
  | 'SlidersHorizontal'
  | 'Sparkles'
  | 'Megaphone'
  | 'GalleryHorizontalEnd'
  | 'CalendarRange'
  | 'Presentation'
  | 'PackageCheck'
  | 'BookOpen'
  | 'Code2'
  | 'Smartphone'
  | 'LayoutDashboard'
  | 'Table2'
  | 'Calculator'
  | 'GraduationCap';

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
  | 'finance-pnl'
  | 'finance-cashflow'
  | 'edu-modul'
  | 'edu-rubrik';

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
  summary: string;
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  promptTemplate?: string;
  defaultVariables?: Record<string, string>;
}

export interface StoryboardFrame {
  timecode: string;
  label: string;
  cameraNote: string;
  filterStyle?: string;
  objectPosition?: string;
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

export interface VideoPreviewConfig {
  thumbnailUrl: string;
  thumbnailAlt: string;
  aspectRatio: '9:16' | '16:9' | '4:5';
  duration: string;
  fps: string;
  resolution: string;
  storyboard: StoryboardFrame[];
}

export interface MockupPreviewConfig {
  kind: MockupKind;
  caption: string;
  resolutionLabel: string;
  highlights: string[];
}

export type CautionCategory = 'batasan-ai' | 'akun-tool' | 'jebakan-umum';

export interface GuideCaution {
  category: CautionCategory;
  title: string;
  detail: string;
}

/**
 * Individual selectable sample inside a Guide (shown in the Right Inspector).
 * Switching samples updates the visual preview and prompt variable context.
 */
export interface GuideSample {
  id: string;
  title: string;
  subtitle: string;
  contextNote?: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  promptTemplate?: string;
  defaultVariables: Record<string, string>;
  previewType: PreviewType;
  beforeAfter?: BeforeAfterConfig;
  videoPreview?: VideoPreviewConfig;
  mockupPreview?: MockupPreviewConfig;
}

/**
 * A Guide (Panduan) inside a Sub-Category.
 * Contains the full workflow, optional multi-pathway options, Master Prompt template,
 * cautions ("Perlu Diperhatikan"), and 2+ selectable Samples.
 */
export interface PlaybookGuide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  pathways?: WorkflowPathway[];
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  cautions: GuideCaution[];
  samples: GuideSample[];
}

/**
 * Alias retained for preview/lightbox helpers.
 */
export type PlaybookSample = GuideSample;

/**
 * Sub-Category (Sub-Kategori) belonging to a Pillar (Kategori).
 * Contains 2+ Guides (Daftar Panduan).
 */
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
  guides: PlaybookGuide[];
}

export interface UtilityNavItem {
  id: UtilityId;
  pillarId: 'quick-utilities';
  title: string;
  description: string;
  iconName: 'Volume2' | 'CaseSensitive';
}

export interface PillarDefinition {
  id: PillarId;
  title: string;
  description?: string;
}

export interface FeaturedRecommendation {
  subCategoryId: CategoryId;
  guideId: string;
  sampleId?: string;
  tag: string;
}

export interface GlobalSearchResult {
  type: 'guide' | 'sample' | 'utility';
  id: string;
  title: string;
  subtitle: string;
  categoryTitle: string;
  pillarTitle: string;
  subCategoryId?: CategoryId;
  guideId?: string;
  sampleId?: string;
  utilityId?: UtilityId;
  matchedTools?: string[];
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'category'; pillarId: PlaybookPillarId }
  | { view: 'subcategory'; subCategoryId: CategoryId }
  | {
      view: 'guide';
      subCategoryId: CategoryId;
      guideId: string;
      sampleId: string;
    }
  | { view: 'utility'; utilityId: UtilityId };
