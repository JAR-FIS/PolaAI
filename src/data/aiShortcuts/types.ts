import { BilingualText } from '../../types/playbook';

export type AiShortcutCategoryId =
  | 'menulis-konten'
  | 'belajar-ringkasan'
  | 'riset-analisis'
  | 'bisnis-produktivitas'
  | 'coding-produk'
  | 'khusus-platform';

export type AiShortcutKind =
  | 'text-modifier'
  | 'prompt-framework'
  | 'platform-capability';

export interface AiShortcutSourceRef {
  document: string;
  sourceShort: 'Maverick AI' | 'T-Minus AI' | string;
  page: number;
  originalCode: string;
  originalCategory: string;
}

export interface AiShortcutEntry {
  id: string;
  code: string;
  aliases: string[];
  category: AiShortcutCategoryId;
  kind: AiShortcutKind;
  platforms: string[];
  reviewStatus: 'approved';
  featured: boolean;
  title: BilingualText;
  description: BilingualText;
  whenToUse: BilingualText;
  whatToPrepare: BilingualText;
  examplePrompt: BilingualText;
  howToRun: BilingualText;
  limitations: BilingualText;
  sources: AiShortcutSourceRef[];
  keywords: string[];
}

export interface AiShortcutCategoryMeta {
  id: AiShortcutCategoryId;
  label: BilingualText;
  description: BilingualText;
  icon: 'PenLine' | 'BookOpen' | 'Search' | 'Briefcase' | 'Code2' | 'Layers';
}

export interface AiShortcutQuickStarter {
  id: string;
  label: BilingualText;
  query: BilingualText;
  preferredCategory?: AiShortcutCategoryId;
  highlightIds: string[];
}

export interface AiShortcutCurationReport {
  version: string;
  generatedAt: string;
  sources: {
    maverickAi: {
      document: string;
      fileName: string;
      extractedRowCount: number;
      breakdown: {
        anyAiPages4to15: number;
        claudePage17: number;
        geminiPage18: number;
      };
      honestCountNote: string;
    };
    tMinusAi: {
      document: string;
      fileName: string;
      extractedRowCount: number;
      promptExamplesOnPage5: number;
    };
  };
  totals: {
    rawExtractedTotal: number;
    mergedDuplicatesCount: number;
    excludedCount: number;
    needsReviewCount: number;
    approvedPublicCount: number;
  };
  countsByCategory: Record<AiShortcutCategoryId, number>;
  countsByKind: Record<AiShortcutKind, number>;
  mergedDuplicates: Array<{
    canonicalCode: string;
    mergedCode: string;
    sourceShort: string;
    page: number;
    note: string;
  }>;
  excludedEntries: Array<{
    code: string;
    source: string;
    document: string;
    page: number;
    originalDescription: string;
    status: 'excluded';
    reason: BilingualText;
  }>;
}
