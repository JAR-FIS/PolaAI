import type { AppLanguage, CategoryId } from '../types/playbook';

export type TutorialVideoId =
  | 'polaai-overview'
  | 'gemini-neon-workflow'
  | 'two-ai-collaboration'
  | 'jingle-brand-tutorial'
  | 'content-calendar-tutorial'
  | 'teaching-module-tutorial'
  | 'business-margin-tutorial'
  | 'multi-role-vibe-coding-tutorial'
  | 'uiux-redesign-tutorial'
  | 'cinematic-product-video-tutorial'
  | 'product-photo-retouch-tutorial'
  | 'educational-carousel-tutorial'
  | 'youtube-thumbnail-tutorial'
  | 'general-presentation-tutorial'
  | 'event-poster-tutorial'
  | 'selling-poster-tutorial'
  | 'portrait-retouch-tutorial'
  | 'copywriting-caption-tutorial'
  | 'smart-prompt-tutorial';

export type TutorialVideoCode =
  | 'VIDEO 01'
  | 'VIDEO 02'
  | 'VIDEO 03'
  | 'VIDEO 04'
  | 'VIDEO 05'
  | 'VIDEO 06'
  | 'VIDEO 07'
  | 'VIDEO 08'
  | 'VIDEO 09'
  | 'VIDEO 10'
  | 'VIDEO 11'
  | 'VIDEO 12'
  | 'VIDEO 13'
  | 'VIDEO 14'
  | 'VIDEO 15'
  | 'VIDEO 16'
  | 'VIDEO 17'
  | 'VIDEO 18'
  | 'VIDEO 19';

export interface TutorialVideoGuideDestination {
  subCategoryId: CategoryId;
  guideId: string;
  /** Optional — set ONLY when the CTA explicitly targets a specific pathway (e.g. VIDEO 02 -> google-gemini-neon) */
  pathwayId?: string;
}

export interface TutorialVideoOriginContext {
  page?: 'home' | 'guide' | 'smart-prompt' | 'learning';
  subCategoryId?: CategoryId;
  guideId?: string;
}

export interface TutorialVideoChoiceOption {
  label: Record<AppLanguage, string>;
  destination: TutorialVideoGuideDestination;
}

export type TutorialVideoCta =
  | {
      kind: 'open-global-search';
      label: Record<AppLanguage, string>;
    }
  | {
      kind: 'open-guide';
      label: Record<AppLanguage, string>;
      destination: TutorialVideoGuideDestination;
    }
  | {
      kind: 'open-guide-pathway';
      label: Record<AppLanguage, string>;
      destination: TutorialVideoGuideDestination;
    }
  | {
      kind: 'open-guide-choice';
      /** Shown when the modal origin context already matches one of the target playbooks */
      label: Record<AppLanguage, string>;
      /** Compact choice actions shown when opened from any other context via Previous/Next */
      choices: readonly [TutorialVideoChoiceOption, TutorialVideoChoiceOption];
    }
  | {
      kind: 'open-smart-prompt';
      label: Record<AppLanguage, string>;
    };

export type ResolvedTutorialVideoCta =
  | {
      mode: 'single';
      kind: 'open-global-search';
      label: Record<AppLanguage, string>;
    }
  | {
      mode: 'single';
      kind: 'open-guide';
      label: Record<AppLanguage, string>;
      destination: TutorialVideoGuideDestination;
    }
  | {
      mode: 'single';
      kind: 'open-guide-pathway';
      label: Record<AppLanguage, string>;
      destination: TutorialVideoGuideDestination;
    }
  | {
      mode: 'single';
      kind: 'open-smart-prompt';
      label: Record<AppLanguage, string>;
    }
  | {
      mode: 'choice';
      kind: 'open-guide-choice';
      choices: readonly [TutorialVideoChoiceOption, TutorialVideoChoiceOption];
    };

export interface TutorialVideoEntry {
  id: TutorialVideoId;
  code: TutorialVideoCode;
  youtubeId: string;
  youtubeUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  originalTitle: string;
  label: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
  /** Nullable when actual duration cannot be verified from metadata without an API key */
  durationSeconds: number | null;
  /** Nullable when actual duration is unverified — UI hides numeric duration badge safely */
  durationLabel: Record<AppLanguage, string> | null;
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
 * Centralized official PolaAI contextual tutorial video registry (19 Official Videos).
 * Videos are educational illustrations — NOT sample outputs (do not alter the 69 samples catalog).
 *
 * Metadata honesty policy:
 * - VIDEO 01–03 retain verified 60-second duration metadata.
 * - VIDEO 04–19 titles and Shorts links are verified via YouTube oEmbed; numeric durations remain
 *   `null` when not directly verified, and UI safely hides numeric duration badges.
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
  'jingle-brand-tutorial': {
    id: 'jingle-brand-tutorial',
    code: 'VIDEO 04',
    youtubeId: 'UlqYqDf4PHc',
    youtubeUrl: 'https://youtube.com/shorts/UlqYqDf4PHc?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('UlqYqDf4PHc'),
    thumbnailUrl: buildYoutubeThumbnailUrl('UlqYqDf4PHc'),
    originalTitle: 'Bikin Lagu Jingle Iklan untuk Brand Sendiri Pakai AI (2 Tahap)',
    label: {
      id: 'Cara membuat jingle brand',
      en: 'How to create a brand jingle',
    },
    description: {
      id: 'Pelajari dua tahap pembuatan jingle, mulai dari perencanaan lirik dan konsep musik hingga produksi audio menggunakan AI.',
      en: 'Learn the two-stage jingle workflow, from planning lyrics and musical direction to generating audio with AI.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Mulai buat jingle',
        en: 'Start creating a jingle',
      },
      destination: {
        subCategoryId: 'jingle-musik',
        guideId: 'jingle-brand-iklan',
      },
    },
  },
  'content-calendar-tutorial': {
    id: 'content-calendar-tutorial',
    code: 'VIDEO 05',
    youtubeId: 'ZrjcWHXEysM',
    youtubeUrl: 'https://youtube.com/shorts/ZrjcWHXEysM?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('ZrjcWHXEysM'),
    thumbnailUrl: buildYoutubeThumbnailUrl('ZrjcWHXEysM'),
    originalTitle: 'Bingung Mau Posting Apa? Susun Kalender Konten 30 Hari Pakai AI!',
    label: {
      id: 'Membuat kalender konten 30 hari',
      en: 'Create a 30-day content calendar',
    },
    description: {
      id: 'Susun ide dan kalender konten selama 30 hari berdasarkan kebutuhan pemasaran.',
      en: 'Plan ideas and organize a structured 30-day content calendar tailored to your marketing goals.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Susun kalender konten',
        en: 'Create a content calendar',
      },
      destination: {
        subCategoryId: 'bank-content',
        guideId: 'kalender-konten-30-hari',
      },
    },
  },
  'teaching-module-tutorial': {
    id: 'teaching-module-tutorial',
    code: 'VIDEO 06',
    youtubeId: 'ZE_HB4m-W_o',
    youtubeUrl: 'https://youtube.com/shorts/ZE_HB4m-W_o?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('ZE_HB4m-W_o'),
    thumbnailUrl: buildYoutubeThumbnailUrl('ZE_HB4m-W_o'),
    originalTitle: 'Cara Guru Menyiapkan Draf Modul Ajar & Bank Soal HOTS dengan Bantuan AI!',
    label: {
      id: 'Membuat modul ajar dan bank soal',
      en: 'Create teaching modules and question banks',
    },
    description: {
      id: 'Pelajari cara menyiapkan draf materi ajar dan bank soal HOTS dengan bantuan AI, serta pentingnya memeriksa hasil.',
      en: 'Learn how to draft teaching modules and HOTS question banks with AI, including why reviewing results matters.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Buat materi ajar',
        en: 'Create teaching materials',
      },
      destination: {
        subCategoryId: 'asisten-guru',
        guideId: 'modul-ajar-bank-soal-hots',
      },
    },
  },
  'business-margin-tutorial': {
    id: 'business-margin-tutorial',
    code: 'VIDEO 07',
    youtubeId: '0PLedWROKik',
    youtubeUrl: 'https://youtube.com/shorts/0PLedWROKik?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('0PLedWROKik'),
    thumbnailUrl: buildYoutubeThumbnailUrl('0PLedWROKik'),
    originalTitle: 'Bingung Menentukan Harga Jual? Hitung HPP & Margin Untung Pakai AI!',
    label: {
      id: 'Menghitung HPP dan margin bisnis',
      en: 'Calculate product costs and profit margins',
    },
    description: {
      id: 'Gunakan AI untuk membantu menghitung biaya produksi, margin keuntungan, dan pertimbangan harga jual.',
      en: 'Use AI to calculate production costs, profit margins, and pricing considerations clearly.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Hitung HPP & margin',
        en: 'Calculate costs and margins',
      },
      destination: {
        subCategoryId: 'tugas-harian-excel',
        guideId: 'kalkulator-hpp-margin-bisnis',
      },
    },
  },
  'multi-role-vibe-coding-tutorial': {
    id: 'multi-role-vibe-coding-tutorial',
    code: 'VIDEO 08',
    youtubeId: 'QtFXQZ7St2A',
    youtubeUrl: 'https://youtube.com/shorts/QtFXQZ7St2A?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('QtFXQZ7St2A'),
    thumbnailUrl: buildYoutubeThumbnailUrl('QtFXQZ7St2A'),
    originalTitle: 'Dari Ide Sampai Jadi Prototipe Aplikasi dengan AI (Workflow Multi-Role Vibe Coding)',
    label: {
      id: 'Membuat prototipe aplikasi dengan AI',
      en: 'Build an app prototype with AI',
    },
    description: {
      id: 'Pelajari pola kerja multi-role untuk mengembangkan ide, menyusun requirement, merencanakan implementasi, dan mengevaluasi prototipe aplikasi.',
      en: 'Learn the multi-role workflow to refine ideas, write requirements, plan implementation, and evaluate an app prototype.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Mulai rancang aplikasi',
        en: 'Start planning an app',
      },
      destination: {
        subCategoryId: 'vibe-coding-fullstack',
        guideId: 'arsitektur-multi-role-vibe-coding',
      },
    },
  },
  'uiux-redesign-tutorial': {
    id: 'uiux-redesign-tutorial',
    code: 'VIDEO 09',
    youtubeId: 'fWNVfXG5psw',
    youtubeUrl: 'https://youtube.com/shorts/fWNVfXG5psw?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('fWNVfXG5psw'),
    thumbnailUrl: buildYoutubeThumbnailUrl('fWNVfXG5psw'),
    originalTitle: 'Website Kurang Menarik? Audit & Redesign Tampilannya Pakai AI!',
    label: {
      id: 'Audit dan redesign UI/UX dengan AI',
      en: 'Audit and redesign UI/UX with AI',
    },
    description: {
      id: 'Pelajari cara menggunakan AI untuk mengevaluasi tampilan website dan merencanakan perbaikan desain.',
      en: 'Learn how to use AI to audit your website interface and plan structured UI/UX improvements.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Mulai redesign',
        en: 'Start redesigning',
      },
      destination: {
        subCategoryId: 'uiux-design-upgrade',
        guideId: 'uiux-universal-website-aplikasi',
      },
    },
  },
  'cinematic-product-video-tutorial': {
    id: 'cinematic-product-video-tutorial',
    code: 'VIDEO 10',
    youtubeId: 'iKyykb6059A',
    youtubeUrl: 'https://youtube.com/shorts/iKyykb6059A?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('iKyykb6059A'),
    thumbnailUrl: buildYoutubeThumbnailUrl('iKyykb6059A'),
    originalTitle: 'Bikin Video Iklan Produk Sinematik dengan Google Flow & AI (Alur Planning-First)!',
    label: {
      id: 'Membuat video iklan sinematik',
      en: 'Create cinematic product ads',
    },
    description: {
      id: 'Pelajari alur planning-first untuk merencanakan konsep dan memproduksi video iklan produk menggunakan Google Flow.',
      en: 'Learn the planning-first workflow to outline concepts and produce cinematic product ads with Google Flow.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Rancang video iklan',
        en: 'Plan a video advertisement',
      },
      destination: {
        subCategoryId: 'video-cinematic',
        guideId: 'iklan-sinematik-produk',
      },
    },
  },
  'product-photo-retouch-tutorial': {
    id: 'product-photo-retouch-tutorial',
    code: 'VIDEO 11',
    youtubeId: '347W2fQWJXA',
    youtubeUrl: 'https://youtube.com/shorts/347W2fQWJXA?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('347W2fQWJXA'),
    thumbnailUrl: buildYoutubeThumbnailUrl('347W2fQWJXA'),
    originalTitle: 'Modal Foto HP, Bikin Foto Produk ala Studio Tanpa Ubah Kemasan!',
    label: {
      id: 'Edit foto produk ala studio',
      en: 'Studio-style product photo editing',
    },
    description: {
      id: 'Pelajari cara meningkatkan tampilan foto produk dengan AI sambil menjaga keaslian bentuk, label, dan kemasan.',
      en: 'Learn how to elevate product photos with AI while preserving authentic shape, labels, and packaging.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Mulai edit foto produk',
        en: 'Start editing product photos',
      },
      destination: {
        subCategoryId: 'edit-photo',
        guideId: 'retouch-katalog-kopi',
      },
    },
  },
  'educational-carousel-tutorial': {
    id: 'educational-carousel-tutorial',
    code: 'VIDEO 12',
    youtubeId: 'NwrBQR6Hvek',
    youtubeUrl: 'https://youtube.com/shorts/NwrBQR6Hvek?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('NwrBQR6Hvek'),
    thumbnailUrl: buildYoutubeThumbnailUrl('NwrBQR6Hvek'),
    originalTitle: 'Ubah Satu Ide Jadi 7 Slide Konten Carousel Instagram dengan AI!',
    label: {
      id: 'Membuat carousel Instagram 7 slide',
      en: 'Create a seven-slide Instagram carousel',
    },
    description: {
      id: 'Pelajari cara mengembangkan satu ide menjadi rangkaian tujuh slide konten carousel yang terstruktur.',
      en: 'Learn how to expand one core idea into a structured seven-slide Instagram carousel.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Buat konten carousel',
        en: 'Create carousel content',
      },
      destination: {
        subCategoryId: 'poster-carousel',
        guideId: 'carousel-edukasi-7-slide',
      },
    },
  },
  'youtube-thumbnail-tutorial': {
    id: 'youtube-thumbnail-tutorial',
    code: 'VIDEO 13',
    youtubeId: 'HVrUKjA0DfM',
    youtubeUrl: 'https://youtube.com/shorts/HVrUKjA0DfM?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('HVrUKjA0DfM'),
    thumbnailUrl: buildYoutubeThumbnailUrl('HVrUKjA0DfM'),
    originalTitle: 'Bikin Konsep Thumbnail YouTube yang Jelas & Kebaca di HP Pakai AI!',
    label: {
      id: 'Membuat konsep thumbnail YouTube',
      en: 'Create YouTube thumbnail concepts',
    },
    description: {
      id: 'Pelajari cara merancang konsep thumbnail yang jelas, sesuai isi video, dan mudah dibaca pada layar ponsel.',
      en: 'Learn how to design clear YouTube thumbnail concepts aligned with your video and legible on mobile screens.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Rancang thumbnail',
        en: 'Design a thumbnail',
      },
      destination: {
        subCategoryId: 'thumbnail-youtube',
        guideId: 'thumbnail-youtube-berbasis-tujuan',
      },
    },
  },
  'general-presentation-tutorial': {
    id: 'general-presentation-tutorial',
    code: 'VIDEO 14',
    youtubeId: '0vwqx3oRyos',
    youtubeUrl: 'https://youtube.com/shorts/0vwqx3oRyos?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('0vwqx3oRyos'),
    thumbnailUrl: buildYoutubeThumbnailUrl('0vwqx3oRyos'),
    originalTitle: 'Punya Materi Berantakan? Ubah Jadi Presentasi Rapi Pakai AI!',
    label: {
      id: 'Membuat presentasi dengan AI',
      en: 'Create presentations with AI',
    },
    description: {
      id: 'Pelajari cara menyusun materi, struktur slide, dan arahan desain presentasi menggunakan Master Prompt PolaAI.',
      en: 'Learn how to organize content, structure slides, and plan presentation design using the PolaAI Master Prompt.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Buat presentasi',
        en: 'Create a presentation',
      },
      destination: {
        subCategoryId: 'presentasi-umum',
        guideId: 'presentasi-slide-powerpoint',
      },
    },
  },
  'event-poster-tutorial': {
    id: 'event-poster-tutorial',
    code: 'VIDEO 15',
    youtubeId: 'SxccJLfA0zo',
    youtubeUrl: 'https://youtube.com/shorts/SxccJLfA0zo?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('SxccJLfA0zo'),
    thumbnailUrl: buildYoutubeThumbnailUrl('SxccJLfA0zo'),
    originalTitle: 'Bikin Poster Acara Pakai AI, Tanpa Harus Jago Desain!',
    label: {
      id: 'Membuat poster acara dan undangan',
      en: 'Create event posters and invitations',
    },
    description: {
      id: 'Pelajari cara merancang poster acara dengan informasi kegiatan, preferensi desain, dan pemeriksaan ketepatan teks.',
      en: 'Learn how to design event posters with clear event details, design preferences, and text accuracy checks.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Buat poster acara',
        en: 'Create an event poster',
      },
      destination: {
        subCategoryId: 'poster-acara-undangan',
        guideId: 'desain-poster-acara-undangan',
      },
    },
  },
  'selling-poster-tutorial': {
    id: 'selling-poster-tutorial',
    code: 'VIDEO 16',
    youtubeId: '_RQMLbgJ25c',
    youtubeUrl: 'https://youtube.com/shorts/_RQMLbgJ25c?feature=share',
    embedUrl: buildYoutubeNoCookieEmbedUrl('_RQMLbgJ25c'),
    thumbnailUrl: buildYoutubeThumbnailUrl('_RQMLbgJ25c'),
    originalTitle:
      'Satu Produk, Dua Gaya Poster Jualan Pakai AI (Hard vs Soft Selling)!',
    label: {
      id: 'Membuat poster jualan dengan AI',
      en: 'Create sales posters with AI',
    },
    description: {
      id: 'Pelajari perbedaan pendekatan Hard Selling dan Soft Selling dalam membuat poster pemasaran menggunakan AI.',
      en: 'Learn the difference between Hard Selling and Soft Selling approaches when creating marketing posters with AI.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide-choice',
      label: {
        id: 'Buat poster jualan',
        en: 'Create a sales poster',
      },
      choices: [
        {
          label: {
            id: 'Buat poster Hard Selling',
            en: 'Create a hard-selling poster',
          },
          destination: {
            subCategoryId: 'poster-selling',
            guideId: 'poster-hard-selling-promo',
          },
        },
        {
          label: {
            id: 'Buat poster Soft Selling',
            en: 'Create a soft-selling poster',
          },
          destination: {
            subCategoryId: 'poster-selling',
            guideId: 'poster-soft-selling-edukasi',
          },
        },
      ],
    },
  },
  'portrait-retouch-tutorial': {
    id: 'portrait-retouch-tutorial',
    code: 'VIDEO 17',
    youtubeId: 'k0AlGgkuKy0',
    youtubeUrl: 'https://youtube.com/shorts/k0AlGgkuKy0',
    embedUrl: buildYoutubeNoCookieEmbedUrl('k0AlGgkuKy0'),
    thumbnailUrl: buildYoutubeThumbnailUrl('k0AlGgkuKy0'),
    originalTitle:
      'Ubah Foto Biasa Jadi Foto Profesional dengan AI Tanpa Ubah Wajah!',
    label: {
      id: 'Edit foto potret dengan AI',
      en: 'Edit portrait photos with AI',
    },
    description: {
      id: 'Pelajari cara meningkatkan pencahayaan, warna, latar belakang, dan kualitas visual foto dengan tetap menjaga identitas wajah.',
      en: 'Learn how to improve lighting, color, background, and overall visual quality while aiming to preserve facial identity.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Mulai edit foto',
        en: 'Start editing photos',
      },
      destination: {
        subCategoryId: 'edit-photo',
        guideId: 'color-grading-potret-editorial',
      },
    },
  },
  'copywriting-caption-tutorial': {
    id: 'copywriting-caption-tutorial',
    code: 'VIDEO 18',
    youtubeId: 'u21xGJF6_hU',
    youtubeUrl: 'https://youtube.com/shorts/u21xGJF6_hU',
    embedUrl: buildYoutubeNoCookieEmbedUrl('u21xGJF6_hU'),
    thumbnailUrl: buildYoutubeThumbnailUrl('u21xGJF6_hU'),
    originalTitle:
      "Jangan Cuma Bilang 'Buatkan Caption' ke ChatGPT! Ini Bedanya",
    label: {
      id: 'Membuat caption dengan AI',
      en: 'Write captions with AI',
    },
    description: {
      id: 'Pelajari cara memberikan konteks produk, audiens, dan tujuan pemasaran agar AI dapat membantu menyusun caption yang lebih terarah.',
      en: 'Learn how to provide product context, target audience, and marketing goals so AI can help draft more focused captions.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-guide',
      label: {
        id: 'Buat caption',
        en: 'Write a caption',
      },
      destination: {
        subCategoryId: 'copywriting-komunikasi',
        guideId: 'copywriting-marketing',
      },
    },
  },
  'smart-prompt-tutorial': {
    id: 'smart-prompt-tutorial',
    code: 'VIDEO 19',
    youtubeId: 'Es9WmMLyi6M',
    youtubeUrl: 'https://youtube.com/shorts/Es9WmMLyi6M',
    embedUrl: buildYoutubeNoCookieEmbedUrl('Es9WmMLyi6M'),
    thumbnailUrl: buildYoutubeThumbnailUrl('Es9WmMLyi6M'),
    originalTitle:
      'Jangan Asal Kasih Perintah ke AI! Coba Susun Prompt dengan 6 Komponen Ini',
    label: {
      id: 'Cara membuat instruksi AI sendiri',
      en: 'How to create your own AI instructions',
    },
    description: {
      id: 'Pelajari enam komponen untuk menyusun instruksi AI yang terstruktur sesuai kebutuhan pekerjaanmu.',
      en: 'Learn the six components for structuring clear AI instructions tailored to your work.',
    },
    durationSeconds: null,
    durationLabel: null,
    language: 'id',
    aspectRatio: '9:16',
    cta: {
      kind: 'open-smart-prompt',
      label: {
        id: 'Buat instruksi AI sendiri',
        en: 'Create your own AI instructions',
      },
    },
  },
};

export const TUTORIAL_VIDEO_LIST: readonly TutorialVideoEntry[] = [
  TUTORIAL_VIDEO_REGISTRY['polaai-overview'],
  TUTORIAL_VIDEO_REGISTRY['gemini-neon-workflow'],
  TUTORIAL_VIDEO_REGISTRY['two-ai-collaboration'],
  TUTORIAL_VIDEO_REGISTRY['jingle-brand-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['content-calendar-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['teaching-module-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['business-margin-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['multi-role-vibe-coding-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['uiux-redesign-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['cinematic-product-video-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['product-photo-retouch-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['educational-carousel-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['youtube-thumbnail-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['general-presentation-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['event-poster-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['selling-poster-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['portrait-retouch-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['copywriting-caption-tutorial'],
  TUTORIAL_VIDEO_REGISTRY['smart-prompt-tutorial'],
] as const;

export function getTutorialVideoById(id: TutorialVideoId): TutorialVideoEntry {
  return TUTORIAL_VIDEO_REGISTRY[id];
}

export function getTutorialVideoIndex(id: TutorialVideoId): number {
  return TUTORIAL_VIDEO_LIST.findIndex((entry) => entry.id === id);
}

/**
 * Returns the previous video in the fixed VIDEO 01 -> VIDEO 19 sequence, or null on video 01 (non-looping).
 */
export function getPreviousTutorialVideo(
  id: TutorialVideoId
): TutorialVideoEntry | null {
  const index = getTutorialVideoIndex(id);
  if (index <= 0) return null;
  return TUTORIAL_VIDEO_LIST[index - 1] ?? null;
}

/**
 * Returns the next video in the fixed VIDEO 01 -> VIDEO 19 sequence, or null on the last video (non-looping).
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
 * Resolves the effective CTA action(s) for an active tutorial video given the modal's origin context.
 * - For dual-destination videos (e.g. VIDEO 16 Hard/Soft Selling):
 *   - If origin context matches one of the target playbooks, returns a single contextual CTA targeting it.
 *   - If opened from any other context (e.g. via Previous/Next), returns both compact choices without picking arbitrarily.
 */
export function resolveTutorialVideoCta(
  video: TutorialVideoEntry,
  originContext?: TutorialVideoOriginContext | null
): ResolvedTutorialVideoCta {
  const cta = video.cta;
  if (cta.kind === 'open-guide-choice') {
    const matchedChoice = originContext?.guideId
      ? cta.choices.find(
          (choice) => choice.destination.guideId === originContext.guideId
        )
      : undefined;

    if (matchedChoice) {
      return {
        mode: 'single',
        kind: 'open-guide',
        label: cta.label,
        destination: matchedChoice.destination,
      };
    }

    return {
      mode: 'choice',
      kind: 'open-guide-choice',
      choices: cta.choices,
    };
  }

  if (cta.kind === 'open-guide') {
    return {
      mode: 'single',
      kind: 'open-guide',
      label: cta.label,
      destination: cta.destination,
    };
  }

  if (cta.kind === 'open-guide-pathway') {
    return {
      mode: 'single',
      kind: 'open-guide-pathway',
      label: cta.label,
      destination: cta.destination,
    };
  }

  if (cta.kind === 'open-smart-prompt') {
    return {
      mode: 'single',
      kind: 'open-smart-prompt',
      label: cta.label,
    };
  }

  return {
    mode: 'single',
    kind: 'open-global-search',
    label: cta.label,
  };
}

/**
 * Explicit guideId -> specific tutorial video mapping (Priority B).
 * Strictly mapped per guide — NEVER bulk-mapped by category.
 * Note: VIDEO 16 serves both poster-hard-selling-promo and poster-soft-selling-edukasi without duplicating registry.
 * Note: VIDEO 17 maps only to color-grading-potret-editorial and NEVER overrides VIDEO 11 on retouch-katalog-kopi.
 */
const GUIDE_SPECIFIC_TUTORIAL_VIDEO_MAP: Record<string, TutorialVideoId> = {
  'jingle-brand-iklan': 'jingle-brand-tutorial',
  'kalender-konten-30-hari': 'content-calendar-tutorial',
  'modul-ajar-bank-soal-hots': 'teaching-module-tutorial',
  'kalkulator-hpp-margin-bisnis': 'business-margin-tutorial',
  'arsitektur-multi-role-vibe-coding': 'multi-role-vibe-coding-tutorial',
  'uiux-universal-website-aplikasi': 'uiux-redesign-tutorial',
  'iklan-sinematik-produk': 'cinematic-product-video-tutorial',
  'retouch-katalog-kopi': 'product-photo-retouch-tutorial',
  'carousel-edukasi-7-slide': 'educational-carousel-tutorial',
  'thumbnail-youtube-berbasis-tujuan': 'youtube-thumbnail-tutorial',
  'presentasi-slide-powerpoint': 'general-presentation-tutorial',
  'desain-poster-acara-undangan': 'event-poster-tutorial',
  'poster-hard-selling-promo': 'selling-poster-tutorial',
  'poster-soft-selling-edukasi': 'selling-poster-tutorial',
  'color-grading-potret-editorial': 'portrait-retouch-tutorial',
  'copywriting-marketing': 'copywriting-caption-tutorial',
};

/**
 * Explicit, conservative contextual mapping from (guideId, activePathwayId) -> at most ONE tutorial video.
 *
 * Resolution priority:
 * A. Active pathway tutorial:
 *    - reels-promosi-produk + google-gemini-neon -> VIDEO 02 (Gemini Neon)
 *    - reels-promosi-produk + claude-code-remotion / ai-video-generator -> VIDEO 03 (Two-AI)
 * B. Playbook-specific tutorial (10 explicit guides -> VIDEO 04..13; replaces generic Video 03
 *    on jingle-brand-iklan, arsitektur-multi-role-vibe-coding, and uiux-universal-website-aplikasi).
 * C. Relevant general multi-AI tutorial (handled above on non-Gemini-Neon Motion Graphic pathways).
 * D. Returns null for the remaining 47 guides (header resolver falls back to VIDEO 01 "Tutorial umum").
 */
export function resolveGuideTutorialVideo(
  guideId: string,
  activePathwayId?: string | null
): ResolvedGuideTutorialVideo | null {
  // Priority A & C: Multi-pathway Motion Graphic mapping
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

  // Priority B: Playbook-specific official tutorials (VIDEO 04..13)
  const specificVideoId = GUIDE_SPECIFIC_TUTORIAL_VIDEO_MAP[guideId];
  if (specificVideoId) {
    const entry = TUTORIAL_VIDEO_REGISTRY[specificVideoId];
    return {
      video: entry,
      triggerLabel: entry.label,
      contextNote: null,
    };
  }

  return null;
}

/**
 * Contextual tutorial mapping for the 5 Beginner Learning Modules.
 * - Module 03 ("Membuat Instruksi yang Jelas") -> VIDEO 19 (Smart Prompt 6 components).
 * - Module 04 ("Bekerja Sama dengan AI") -> VIDEO 03 (Two-AI collaboration).
 */
export function resolveBeginnerModuleTutorialVideo(
  moduleId: string
): ResolvedGuideTutorialVideo | null {
  if (moduleId === 'belajar-03-membuat-instruksi-jelas') {
    const entry = TUTORIAL_VIDEO_REGISTRY['smart-prompt-tutorial'];
    return {
      video: entry,
      triggerLabel: {
        id: 'Tonton cara membuat instruksi AI sendiri',
        en: 'Watch how to create your own AI instructions',
      },
      contextNote: {
        id: 'Ilustrasi singkat enam komponen untuk menyusun instruksi AI yang lebih jelas dan terarah.',
        en: 'Short illustration of six components for writing clearer, more structured AI instructions.',
      },
    };
  }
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
 * - Priority A: Pathway-specific tutorial (`reels-promosi-produk` -> Video 02 / Video 03)
 * - Priority B: Playbook-specific tutorial (10 explicit guides -> Video 04..13)
 * - Priority C: Relevant general multi-AI tutorial (non-Gemini-Neon Motion Graphic pathways)
 * - Priority D (Fallback): Video 01 (`polaai-overview`) explicitly labeled "Tutorial umum" /
 *   "General tutorial" on the remaining 47 guides so it never pretends to be task-specific.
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
