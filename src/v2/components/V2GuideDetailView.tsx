import type {
  AppLanguage,
  GuideSample,
  PlaybookCategory,
  PlaybookGuide,
  PromptDefinition,
  PromptVariableDefinition,
  PustakaSectionId,
  ToastTone,
  WorkflowMode,
  WorkflowPathway,
  WorkflowStep,
  WorkspaceTab,
} from '../../types/playbook';
import type { BreadcrumbSegment } from '../../components/WorkspaceBreadcrumb';
import type { StageNavigationReason } from '../guideNavigationHelpers';
import { V2UnifiedGuideWorkspace } from './V2UnifiedGuideWorkspace';

export interface GuideStageFocusRequest {
  stage: WorkspaceTab;
  reason: StageNavigationReason;
  token: number;
}

interface V2GuideDetailViewProps {
  subCategory: PlaybookCategory;
  guide: PlaybookGuide;
  workflowKey: string;
  workflowMode?: WorkflowMode;
  workflowSteps: WorkflowStep[];
  toolStack: string[];
  prompts: PromptDefinition[];
  activePathway: WorkflowPathway | null;
  activeSample: GuideSample | null;
  explicitSampleDeepLinkId?: string;
  activeTab: WorkspaceTab;
  activePrompt: PromptDefinition;
  variableDefinitions: PromptVariableDefinition[];
  promptTemplate: string;
  defaultVariables?: Record<string, string>;
  activePathwayLabel?: string;
  sampleExampleBanner?: { sampleTitle: string; onClear: () => void } | null;
  variableValues: Record<string, string>;
  completedSteps: number[];
  linkCopied: boolean;
  copiedRecently: boolean;
  lang: AppLanguage;
  breadcrumbSegments: BreadcrumbSegment[];
  deepLinkStageRequest?: GuideStageFocusRequest | null;
  onCopyLink: () => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onSelectPathway: (pathwayId: string) => void;
  onToggleStep: (stepNumber: number) => void;
  onResetProgress: () => void;
  onSelectSample: (sampleId: string) => void;
  onOpenLightbox: (sample: GuideSample) => void;
  onUseSamplePrompt: (sample: GuideSample) => void;
  onSelectPrompt: (promptId: string) => void;
  onChangeVariable: (varName: string, value: string) => void;
  onFillExample: () => void;
  onResetVariables: () => void;
  onCopySuccess: (message: string, tone: ToastTone) => void;
  onOpenPustaka: (section?: PustakaSectionId, tutorialId?: string) => void;
  onOpenFaq: () => void;
  onOpenFeedback: () => void;
}

/**
 * PolaAI — Unified Guide Detail Entrypoint (58/58 Guides)
 *
 * All 58 guides unconditionally render V2UnifiedGuideWorkspace (0 legacy 3-stage tab
 * layout, 0 reading-mode switches, 0 duplicate pre-form CTAs).
 */
export function V2GuideDetailView({
  onSelectTab: _onSelectTab,
  ...workspaceProps
}: V2GuideDetailViewProps) {
  return <V2UnifiedGuideWorkspace {...workspaceProps} />;
}
