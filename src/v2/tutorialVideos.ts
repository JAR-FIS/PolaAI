import type { AppLanguage, CategoryId } from '../types/playbook';

export type TutorialVideoId =
  | 'polaai-overview'
  | 'gemini-neon-workflow'
  | 'two-ai-collaboration';

export interface TutorialVideoGuideDestination {
  subCategoryId: CategoryId;
  guideId: string;
  pathwayId: string;
}

export type TutorialVideoCta =
  | {
      kind: 'open-global-search';
      label: Record<AppLanguage, string>;
    }
  | {
      kind: 'open-guide-pathway';
      label: Record<AppLanguage, string>;
      destination: TutorialVideoGuideDestination;
    };

export interface TutorialVideoEntry {
  id: TutorialVideoId;
  code: 'VIDEO 01' | 'VIDEO 02' | 'VIDEO 03';
  youtubeId: string;
  youtubeUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  originalTitle: string;
  label: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
  durationSeconds: number;
  durationLabel: Record<AppLanguage, string>;
  language: 'id';
  aspectRatio: '9:16';
  cta: TutorialVideoCta;
}

export interface ResolvedGuideTutorialVideo {
  video: TutorialVideoEntry;
  triggerLabel: Record<AppLanguage, string>;
  contextNote: Record<AppLanguage, string> | null;
}

export const VIDEO_ILLUSTRATION_NOTICE: Record<AppLanguage, string> = {
  id: 'Video ini merupakan ilustrasi edukasi; tampilan antarmuka terbaru di layar bisa sedikit berbeda.',
  en: 'This video is an educational illustration; the latest on-screen interface may look slightly different.',
};

export const VIDEO_EN_LANGUAGE_NOTICE =
  'This tutorial video is spoken in Indonesian.';

export const VIDEO_GEMINI_NEON_LIMITATION_NOTE: Record<AppLanguage, string> = {
  id: 'Hasil dan opsi ekspor video dapat berbeda-beda tergantung akun serta batasan alat AI yang digunakan.',
  en: 'Video results and export options may vary depending on your account and the AI tool limits.',
};

function buildYoutubeNoCookieEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1`;
}

function buildYoutubeThumbnailUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

/**
 * Centralized official PolaAI contextual tutorial video registry.
 * Videos are educational illustrations — NOT sample outputs (do not alter the 69 samples catalog).
 */
export const TUTORIAL_VIDEO_REGISTRY: Record<
  TutorialVideoId,
  TutorialVideoEntry
> = {
  'polaai-overview': {
    id: 'polaai-overview',
    code: 'VIDEO 01',
    youtubeId: 'p0S5p1YWr8M',
    youtubeUrl: 'https://youtube.com/shorts/p0S5p1YWr8M',
    embedUrl: buildYoutubeNoCookieEmbedUrl('p0S5p1YWr8M'),
    thumbnailUrl: buildYoutubeThumbnailUrl('p0S5p1YWr8M'),
    originalTitle: 'Tutorial 7 Langkah Pakai PolaAI dari Nol Sampai Jadi!',
    label: {
      id: 'Cara menggunakan PolaAI',
      en: 'How to use PolaAI',
    },
    description: {
      id: 'Tutorial singkat penggunaan PolaAI mulai dari mencari pekerjaan, mengisi kebutuhan, menyalin Master Prompt, menggunakan AI, hingga memeriksa hasil.',
      en: 'A quick walkthrough of using PolaAI — from searching a task, filling your needs, and copying the Master Prompt to running it in AI and reviewing the output.',
    },
    durationSeconds: 60,
    durationLabel: {
      id: '1 menit',
      en: '1 min',
    },
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-global-search',
      label: {
        id: 'Cari pekerjaanmu',
        en: 'Find your task',
      },
    },
  },
  'gemini-neon-workflow': {
    id: 'gemini-neon-workflow',
    code: 'VIDEO 02',
    youtubeId: '9fT0_-2muNg',
    youtubeUrl: 'https://youtube.com/shorts/9fT0_-2muNg',
    embedUrl: buildYoutubeNoCookieEmbedUrl('9fT0_-2muNg'),
    thumbnailUrl: buildYoutubeThumbnailUrl('9fT0_-2muNg'),
    originalTitle: 'Rahasia Bikin Video Motion Graphic Viral Pakai AI',
    label: {
      id: 'Tutorial Motion Graphic dengan Gemini Neon',
      en: 'Motion Graphic Tutorial with Gemini Neon',
    },
    description: {
      id: 'Panduan menyiapkan referensi, konsep, storyboard, prompt eksekusi Gemini Neon, serta proses review dan revisi video.',
      en: 'Guide to preparing references, concept, storyboard, Gemini Neon execution prompt, plus reviewing and revising the video.',
    },
    durationSeconds: 60,
    durationLabel: {
      id: '1 menit',
      en: '1 min',
    },
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide-pathway',
      label: {
        id: 'Mulai buat Motion Graphic',
        en: 'Start creating motion graphics',
      },
      destination: {
        subCategoryId: 'video-motion-graphic',
        guideId: 'reels-promosi-produk',
        pathwayId: 'google-gemini-neon',
      },
    },
  },
  'two-ai-collaboration': {
    id: 'two-ai-collaboration',
    code: 'VIDEO 03',
    youtubeId: '1O_Sf9r2lL4',
    youtubeUrl: 'https://youtube.com/shorts/1O_Sf9r2lL4',
    embedUrl: buildYoutubeNoCookieEmbedUrl('1O_Sf9r2lL4'),
    thumbnailUrl: buildYoutubeThumbnailUrl('1O_Sf9r2lL4'),
    originalTitle: 'Rahasia Bikin Aplikasi, Video & Musik Pakai 2 AI Sekaligus!',
    label: {
      id: 'Cara bekerja dengan dua AI',
      en: 'How to work with two AI tools',
    },
    description: {
      id: 'Ilustrasi pola kolaborasi AI Perencana dan AI Pelaksana, persetujuan pengguna, eksekusi, review, dan revisi bertahap.',
      en: 'Illustrates the Planner AI and Executor AI collaboration pattern with user approval, execution, review, and iterative revisions.',
    },
    durationSeconds: 60,
    durationLabel: {
      id: '1 menit',
      en: '1 min',
    },
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-global-search',
      label: {
        id: 'Cari pekerjaanmu',
        en: 'Find your task',
      },
    },
  },
};

export const TUTORIAL_VIDEO_LIST: readonly TutorialVideoEntry[] = [
  TUTORIAL_VIDEO_REGISTRY['polaai-overview'],
  TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'],
  TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
] as const;

export function getTutorialVideoById(id: TutorialVideoId): TutorialVideoEntry {
  return TUTORIAL_VIDEO_REGISTRY[id];
}

export function getTutorialVideoIndex(id: TutorialVideoId): number {
  return TUTORIAL_VIDEO_LIST.findIndex((entry) => entry.id === id);
}

/**
 * Returns the previous video in the fixed 01 -> 02 -> 03 sequence, or null on video 01 (non-looping).
 */
export function getPreviousTutorialVideo(
  id: TutorialVideoId
): TutorialVideoEntry | null {
  const index = getTutorialVideoIndex(id);
  if (index <= 0) return null;
  return TUTORIAL_VIDEO_LIST[index - 1] ?? null;
}

/**
 * Returns the next video in the fixed 01 -> 02 -> 03 sequence, or null on the last video (non-looping).
 */
export function getNextTutorialVideo(
  id: TutorialVideoId
): TutorialVideoEntry | null {
  const index = getTutorialVideoIndex(id);
  if (index < 0 || index >= TUTORIAL_VIDEO_LIST.length - 1) return null;
  return TUTORIAL_VIDEO_LIST[index + 1] ?? null;
}

export function formatTutorialVideoPosition(
  index: number,
  total: number,
  lang: AppLanguage
): string {
  const current = Math.max(1, Math.min(total, index + 1));
  return lang === 'en' ? `${current} of ${total}` : `${current} dari ${total}`;
}

/**
 * Explicit, conservative contextual mapping from (guideId, activePathwayId) -> at most ONE tutorial video.
 *
 * Guardrails:
 * - VIDEO 02 (Gemini Neon) MUST ONLY appear on reels-promosi-produk with pathway google-gemini-neon.
 * - VIDEO 03 (Two-AI collaboration) appears ONLY on explicitly verified Planner + Executor guides.
 * - All other guides return null (no bulk mapping across all Guided Workflows or 56 guides).
 */
export function resolveGuideTutorialVideo(
  guideId: string,
  activePathwayId?: string | null
): ResolvedGuideTutorialVideo | null {
  if (guideId === 'reels-promosi-produk') {
    if (activePathwayId === 'google-gemini-neon') {
      return {
        video: TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'],
        triggerLabel: {
          id: 'Tonton tutorial Gemini Neon',
          en: 'Watch Gemini Neon tutorial',
        },
        contextNote: VIDEO_GEMINI_NEON_LIMITATION_NOTE,
      };
    }

    if (activePathwayId === 'claude-code-remotion') {
      return {
        video: TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
        triggerLabel: {
          id: 'Tonton cara kerja dua AI',
          en: 'Watch how two AI tools work',
        },
        contextNote: {
          id: 'Video ini mengilustrasikan pola kerja umum dua AI (AI Perencana & AI Pelaksana), bukan tutorial teknis Remotion.',
          en: 'This video illustrates the general two-AI collaboration pattern (Planner AI & Executor AI), not a Remotion technical tutorial.',
        },
      };
    }

    if (activePathwayId === 'ai-video-generator') {
      return {
        video: TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
        triggerLabel: {
          id: 'Tonton cara kerja dua AI',
          en: 'Watch how two AI tools work',
        },
        contextNote: {
          id: 'Video ini mengilustrasikan pola kerja umum dua AI (AI Perencana & AI Pelaksana), bukan tutorial generator video spesifik.',
          en: 'This video illustrates the general two-AI collaboration pattern (Planner AI & Executor AI), not a specific video generator tutorial.',
        },
      };
    }

    return null;
  }

  if (guideId === 'arsitektur-multi-role-vibe-coding') {
    return {
      video: TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
      triggerLabel: {
        id: 'Tonton cara kerja dua AI',
        en: 'Watch how two AI tools work',
      },
      contextNote: {
        id: 'Ilustrasi pola kerja kolaborasi AI Perencana dan AI Pelaksana dengan persetujuan serta revisi bertahap.',
        en: 'Illustrates Planner AI and Executor AI collaboration with approval checkpoints and iterative review.',
      },
    };
  }

  if (guideId === 'jingle-brand-iklan') {
    return {
      video: TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
      triggerLabel: {
        id: 'Tonton cara kerja dua AI',
        en: 'Watch how two AI tools work',
      },
      contextNote: {
        id: 'Ilustrasi pembagian peran antara AI untuk merencanakan lirik/konsep dan AI untuk mengerjakan musik — bukan tutorial teknis Suno.',
        en: 'Illustrates splitting roles between an AI for planning lyrics/concepts and an AI for audio execution — not a Suno technical tutorial.',
      },
    };
  }

  if (guideId === 'uiux-universal-website-aplikasi') {
    return {
      video: TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
      triggerLabel: {
        id: 'Tonton cara kerja dua AI',
        en: 'Watch how two AI tools work',
      },
      contextNote: {
        id: 'Ilustrasi pembagian peran AI Perencana untuk menyusun rencana UX/spesifikasi dan AI Pelaksana saat membangun prototipe desain.',
        en: 'Illustrates splitting roles between a Planner AI for UX specs and an Executor AI when building interactive UI prototypes.',
      },
    };
  }

  return null;
}

/**
 * Contextual tutorial mapping for the 5 Beginner Learning Modules.
 * Only module 04 ("Bekerja Sama dengan AI") maps to Video 03.
 */
export function resolveBeginnerModuleTutorialVideo(
  moduleId: string
): ResolvedGuideTutorialVideo | null {
  if (moduleId === 'belajar-04-bekerja-sama-dengan-ai') {
    return {
      video: TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
      triggerLabel: {
        id: 'Tonton cara kerja dua AI',
        en: 'Watch how two AI tools work',
      },
      contextNote: {
        id: 'Ilustrasi singkat cara membagi peran AI Perencana dan AI Pelaksana sambil tetap memegang kendali persetujuan.',
        en: 'Short illustration of splitting roles between a Planner AI and an Executor AI while keeping user approval in control.',
      },
    };
  }
  return null;
}

export interface GuideHeaderTutorialResolution
  extends ResolvedGuideTutorialVideo {
  /** True when the guide has no task-specific tutorial and falls back to Video 01 */
  isGeneralFallback: boolean;
  /** Short honest label shown when displaying the general overview video */
  categoryBadge: { id: string; en: string } | null;
}

/**
 * Centralized guide header video resolver (58/58 Guides):
 * - Priority 1: Video 02 (`gemini-neon-workflow`) on `reels-promosi-produk` + `google-gemini-neon`
 * - Priority 2: Video 03 (`two-ai-collaboration`) on verified multi-AI guides & pathways
 * - Fallback: Video 01 (`polaai-overview`) explicitly labeled "Tutorial umum" / "General tutorial"
 *   so it never pretends to be a task-specific tutorial.
 */
export function resolveGuideHeaderTutorialVideo(
  guideId: string,
  activePathwayId?: string | null
): GuideHeaderTutorialResolution {
  const specific = resolveGuideTutorialVideo(guideId, activePathwayId);
  if (specific) {
    return {
      ...specific,
      isGeneralFallback: false,
      categoryBadge: null,
    };
  }

  const overview = TUTORIAL_VIDEO_REGISTRY['polaai-overview'];
  return {
    video: overview,
    triggerLabel: overview.label,
    contextNote: overview.description,
    isGeneralFallback: true,
    categoryBadge: {
      id: 'Tutorial umum',
      en: 'General tutorial',
    },
  };
}

