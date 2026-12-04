import type {
  AppLanguage,
  CategoryId,
  PlaybookGuide,
  PromptDefinition,
  WorkflowPathway,
} from '../types/playbook';

export type PromptFunctionalRole =
  | 'kickoff'
  | 'supplementary'
  | 'shortcut'
  | 'revision'
  | 'alternative';

export interface PromptOutputContract {
  promptId: string;
  guideId: string;
  promptFunction: PromptFunctionalRole;
  promptFunctionLabel: string;
  /** Exact, realistic deliverable produced by running THIS prompt (never overclaimed). */
  expectedOutput: string;
  /** Specific external AI role/app to paste this prompt into. */
  targetAiApp: string;
  /** Whether additional tools/stages are needed after getting this prompt's output. */
  requiresFollowUpStage: boolean;
  /** Plain explanation of whether/what follow-up step or external tool is required. */
  followUpStageNote: string;
}

interface BilingualContract {
  expectedOutput: { id: string; en: string };
  targetAiApp: { id: string; en: string };
  requiresFollowUpStage: boolean;
  followUpStageNote: { id: string; en: string };
}

/**
 * Exact overrides for high-signal guides/prompts where specific output boundaries
 * (e.g., slide text outline vs final PPTX, code vs hosted site, English meta-prompt vs rendered media)
 * must be stated with extra precision.
 */
const EXACT_PROMPT_CONTRACTS: Record<string, BilingualContract> = {
  'proposal-tender-klien-b2b-kickoff': {
    expectedOutput: {
      id: 'Kerangka & narasi 8 slide proposal, saran tabel/diagram linimasa, dan draf email pengantar (teks — bukan file PPTX final).',
      en: '8-slide proposal outline & narrative, timeline table/diagram suggestions, and cover email draft (text — not a final PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Penulis (Claude, ChatGPT, atau Gemini)',
      en: 'AI Planner / Writer (Claude, ChatGPT, or Gemini)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan narasi dan desain slide ke Google Slides, PowerPoint, atau Pitch, lalu verifikasi angka harga sebelum dikirim.',
      en: 'Yes — build the visual slides in Google Slides, PowerPoint, or Pitch and verify pricing figures before sending.',
    },
  },
  'pitch-deck-investor-10-slide-kickoff': {
    expectedOutput: {
      id: 'Struktur & naskah 10 slide pitch deck investor, metrik utama, dan arahan visual tiap slide (teks — bukan file presentasi jadi).',
      en: '10-slide investor pitch deck structure, copy, key metrics, and visual cues (text — not a finished slide file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT)',
      en: 'AI Planner (Gemini, Claude, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — susun visual slide di Gamma, Google Slides, atau Canva, lalu cek kembali seluruh angka traksi dan proyeksi.',
      en: 'Yes — design the slides in Gamma, Google Slides, or Canva and verify all traction and financial figures.',
    },
  },
  'deck-peluncuran-produk-baru-kickoff': {
    expectedOutput: {
      id: 'Kerangka deck peluncuran produk, pesan nilai utama, dan panduan visual tiap slide (teks — bukan file presentasi final).',
      en: 'Product launch deck outline, key value messaging, and per-slide visual guidance (text — not a final slide deck file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, Claude, atau ChatGPT)',
      en: 'AI Planner (Gemini, Claude, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — rancang visual slide di Figma, Canva, atau Gamma dan masukkan gambar produk asli.',
      en: 'Yes — build the visual deck in Figma, Canva, or Gamma using your real product visuals.',
    },
  },
  'company-profile-sales-deck-kickoff': {
    expectedOutput: {
      id: 'Struktur & naskah company profile / sales deck siap tata letak (teks — bukan file PDF/PPTX jadi).',
      en: 'Layout-ready company profile / sales deck structure and copy (text — not a final PDF/PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Penulis (Gemini, ChatGPT, atau Claude)',
      en: 'AI Planner / Writer (Gemini, ChatGPT, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tata visual di Canva atau Google Slides lalu lengkapi dengan logo, portofolio, dan kontak resmi.',
      en: 'Yes — design the layout in Canva or Google Slides and insert official logos, portfolio proof, and contact details.',
    },
  },
  'slide-mengajar-interaktif-kurmer-kickoff': {
    expectedOutput: {
      id: 'Kerangka materi slide mengajar interaktif, pertanyaan pemantik, dan aktivitas kelas (teks — bukan file PPTX final).',
      en: 'Interactive teaching slide outline, discussion prompts, and class activities (text — not a final PPTX file).',
    },
    targetAiApp: {
      id: 'AI Perencana / Asisten Ajar (Gemini, NotebookLM, atau ChatGPT)',
      en: 'AI Planner / Teaching Assistant (Gemini, NotebookLM, or ChatGPT)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — susun visual slide di Gamma, Canva Education, atau Google Slides dan sesuaikan dengan tingkat kelas.',
      en: 'Yes — build the visual slides in Gamma, Canva Education, or Google Slides and adapt to your class level.',
    },
  },
  'deck-pelatihan-workshop-sop-kickoff': {
    expectedOutput: {
      id: 'Kerangka slide pelatihan/SOP, studi kasus singkat, dan panduan fasilitasi (teks — bukan file presentasi final).',
      en: 'Training/SOP slide outline, mini case studies, and facilitation notes (text — not a final slide deck file).',
    },
    targetAiApp: {
      id: 'AI Perencana (Gemini, NotebookLM, atau Claude)',
      en: 'AI Planner (Gemini, NotebookLM, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — pindahkan ke Google Slides atau PowerPoint dan validasi isi SOP dengan kebijakan internal.',
      en: 'Yes — move into Google Slides or PowerPoint and validate SOP rules against internal policy.',
    },
  },
  'draft-privacy-policy-kickoff': {
    expectedOutput: {
      id: 'Draf awal kebijakan privasi terstruktur beserta catatan poin yang perlu verifikasi (bukan nasihat hukum final).',
      en: 'Structured initial privacy policy draft with verification notes (not final legal advice).',
    },
    targetAiApp: {
      id: 'AI Penulis Draf (ChatGPT, Gemini, atau Claude)',
      en: 'AI Draft Writer (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — tinjau bersama tim hukum/compliance sesuai yurisdiksi dan praktik data aktual sebelum dipublikasikan.',
      en: 'Yes — review with legal/compliance counsel against your jurisdiction and real data practices before publishing.',
    },
  },
};

export function classifyPromptFunction(
  prompt: PromptDefinition
): PromptFunctionalRole {
  if (prompt.kind === 'kickoff') return 'kickoff';
  const idLower = prompt.id.toLowerCase();
  const titleLower = prompt.title.toLowerCase();

  if (idLower.includes('cheat-') || titleLower.includes('pintasan /')) {
    return 'shortcut';
  }
  if (
    /revisi|audit|qa|review|evaluasi|perbaikan|debug|uji|test|kritik/i.test(
      `${prompt.title} ${prompt.intent}`
    )
  ) {
    return 'revision';
  }
  if (/variasi|alternatif|opsi|gaya|style/i.test(`${prompt.title} ${prompt.intent}`)) {
    return 'alternative';
  }
  return 'supplementary';
}

function getPromptFunctionLabel(
  role: PromptFunctionalRole,
  lang: AppLanguage
): string {
  const labels: Record<PromptFunctionalRole, { id: string; en: string }> = {
    kickoff: {
      id: 'Instruksi Awal (Utama)',
      en: 'Initial Instruction (Primary)',
    },
    supplementary: {
      id: 'Instruksi Tambahan / Lanjutan',
      en: 'Supplementary / Follow-up Instruction',
    },
    shortcut: {
      id: 'Master Prompt Pintasan Visual',
      en: 'Visual Shortcut Master Prompt',
    },
    revision: {
      id: 'Instruksi Evaluasi / Revisi',
      en: 'Review / Revision Instruction',
    },
    alternative: {
      id: 'Instruksi Variasi / Alternatif',
      en: 'Alternative / Variation Instruction',
    },
  };
  return labels[role][lang];
}

function deriveContractFromEvidence(
  guide: PlaybookGuide,
  subCategoryId: CategoryId,
  prompt: PromptDefinition,
  activePathway?: WorkflowPathway | null
): BilingualContract {
  const exact = EXACT_PROMPT_CONTRACTS[prompt.id];
  if (exact) return exact;

  const tmpl = prompt.template;
  const tmplLower = tmpl.toLowerCase();
  const mode = guide.workflowMode ?? 'single-agent';

  // 1. Visual / Photo / Image meta-prompts (produce English execution prompt + checklist for AI Photo/Image Editor)
  if (
    /ai photo editor|ai image generator|prompt eksekusi.*bahasa inggris|prompt edit,|prompt visual,|prompt efek visual|prompt restorasi|prompt enhancement|prompt colorization/i.test(
      tmpl
    ) ||
    subCategoryId === 'edit-photo' ||
    subCategoryId === 'upgrade-photo' ||
    subCategoryId === 'generasi-gambar-ai' ||
    subCategoryId === 'thumbnail-youtube'
  ) {
    const isMetaPrompt =
      /prompt eksekusi|prompt visual|prompt edit|prompt efek|prompt restorasi|prompt enhancement|prompt colorization|ai photo editor|ai image generator|bahasa inggris|checklist/i.test(
        tmpl
      );
    return {
      expectedOutput: isMetaPrompt
        ? {
            id: 'Prompt eksekusi visual/edit siap tempel (umumnya Bahasa Inggris) beserta catatan kontrol & checklist pemeriksaan — bukan langsung file gambar final.',
            en: 'Ready-to-paste visual/edit execution prompt (typically in English) plus control notes and QA checklist — not the rendered image file directly.',
          }
        : {
            id: 'Konsep visual, arahan komposisi, dan prompt gambar siap tempel untuk dijalankan di AI Gambar/Foto.',
            en: 'Visual concept, composition guidance, and ready-to-paste prompt to run in an AI Image/Photo tool.',
          },
      targetAiApp: {
        id: 'AI Perencana (ChatGPT, Gemini, atau Claude) terlebih dahulu',
        en: 'AI Planner (ChatGPT, Gemini, or Claude) first',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — tempelkan prompt eksekusi yang dihasilkan ke AI Photo Editor / AI Image Generator (bersama foto asli bila mengedit foto), lalu cek hasil wajah, teks, dan proporsi.',
        en: 'Yes — paste the resulting execution prompt into an AI Photo Editor / Image Generator (with your original photo if editing), then verify faces, text, and proportions.',
      },
    };
  }

  // 2. Video / Motion Graphic / Cinematic / Affiliate Video
  if (
    subCategoryId === 'video-motion-graphic' ||
    subCategoryId === 'video-cinematic' ||
    subCategoryId === 'video-affiliate'
  ) {
    const isRemotion =
      activePathway?.id === 'claude-code-remotion' ||
      /remotion|tsx|react/i.test(tmplLower);
    const isNeon =
      activePathway?.id === 'google-gemini-neon' || /neon/i.test(tmplLower);
    return {
      expectedOutput: isRemotion
        ? {
            id: 'Storyboard adegan, narasi, dan spesifikasi/prompt teknis untuk tahap implementasi kode Remotion (bukan video MP4 langsung).',
            en: 'Scene storyboard, narration, and technical prompt/specs for Remotion code implementation (not an MP4 video directly).',
          }
        : {
            id: 'Konsep cerita, storyboard adegan, narasi, dan prompt eksekusi video siap tempel — bukan langsung file video MP4 final.',
            en: 'Story concept, scene storyboard, narration, and ready-to-paste video execution prompt — not a rendered MP4 video directly.',
          },
      targetAiApp: {
        id: 'AI Perencana / Agent A (Gemini, Claude, atau ChatGPT)',
        en: 'AI Planner / Agent A (Gemini, Claude, or ChatGPT)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: isRemotion
        ? {
            id: 'Ya — jalankan prompt plain text hasil Agent A di AI Coding (Claude Code / Antigravity) untuk merender video Remotion, lalu review hasil video.',
            en: 'Yes — run Agent A’s plain-text prompt in your AI Coding tool (Claude Code / Antigravity) to render the Remotion video, then review.',
          }
        : isNeon
          ? {
              id: 'Ya — setelah menyetujui storyboard, tempel prompt plain text hasil Agent A ke Gemini Task Model Neon / generator video, lalu audit hasilnya.',
              en: 'Yes — after approving the storyboard, paste Agent A’s plain-text prompt into Gemini Task Model Neon / video generator and review.',
            }
          : {
              id: 'Ya — jalankan prompt adegan hasil Agent A di AI Video Generator (Google Flow / Veo / tool video pilihanmu), lalu susun & cek konsistensi di editor video.',
              en: 'Yes — run Agent A’s scene prompts in an AI Video Generator (Google Flow / Veo / your chosen tool), then assemble and review.',
            },
    };
  }

  // 3. Audio / Jingle / BGM Music
  if (subCategoryId === 'jingle-musik') {
    const isJingle = /jingle|lirik/i.test(tmplLower);
    return {
      expectedOutput: isJingle
        ? {
            id: 'Opsi lirik jingle, prompt gaya musik teknis (Bahasa Inggris) untuk Google Flow Music, dan saran stinger — bukan langsung file audio MP3/WAV.',
            en: 'Jingle lyric options, technical music style prompt (English) for Google Flow Music, and stinger ideas — not an MP3/WAV audio file directly.',
          }
        : {
            id: '3 prompt musik instrumental terpisah (Bahasa Inggris) untuk Google Flow Music (Intro, Background Loop, Outro) + panduan level dB & EQ untuk OBS/CapCut — bukan langsung file audio.',
            en: '3 separate instrumental music prompts (English) for Google Flow Music (Intro, Background Loop, Outro) plus dB/EQ mixing notes for OBS/CapCut — not an audio file directly.',
          },
      targetAiApp: {
        id: 'AI Perencana / Audio Director (ChatGPT, Gemini, atau Claude)',
        en: 'AI Planner / Audio Director (ChatGPT, Gemini, or Claude)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: isJingle
        ? {
            id: 'Ya — tempel lirik dan prompt musik ke AI Generator Musik (mis. Google Flow Music / Suno) untuk menghasilkan audio.',
            en: 'Yes — paste the lyrics and music prompt into an AI Music Generator (e.g. Google Flow Music / Suno) to produce the audio.',
          }
        : {
            id: 'Ya — tempel 3 prompt musik ke Google Flow Music / AI Generator Musik untuk merender audio, lalu atur level dB/EQ di OBS atau CapCut.',
            en: 'Yes — paste the 3 prompts into Google Flow Music / an AI Music Generator to render audio, then apply the dB/EQ settings in OBS or CapCut.',
          },
    };
  }

  // 4. Poster & Carousel Marketing
  if (subCategoryId === 'poster-selling' || subCategoryId === 'poster-carousel') {
    return {
      expectedOutput: {
        id: 'Copywriting per bagian/slide, hierarki pesan, arahan tata letak, dan prompt visual pendukung (teks — bukan file desain PNG/PDF final).',
        en: 'Per-section/slide copywriting, message hierarchy, layout direction, and supporting visual prompt (text — not a final PNG/PDF design).',
      },
      targetAiApp: {
        id: 'AI Perencana / Copywriter (Gemini, Claude, atau ChatGPT)',
        en: 'AI Planner / Copywriter (Gemini, Claude, or ChatGPT)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — tata desain akhir di Canva atau Figma (dan buat aset gambar pendukung di AI Image Generator bila perlu), lalu cek keterbacaan teks.',
        en: 'Yes — assemble the final design in Canva or Figma (generating supporting artwork in an AI Image Generator if needed) and verify text legibility.',
      },
    };
  }

  // 5. Presentation & Teaching Slides
  if (
    subCategoryId === 'presentasi-pitching' ||
    subCategoryId === 'presentasi-produk' ||
    subCategoryId === 'presentasi-bahan-ajar'
  ) {
    return {
      expectedOutput: {
        id: 'Kerangka struktur slide, narasi singkat per slide, dan rekomendasi visual/tabel (teks — bukan file PPTX final).',
        en: 'Slide-by-slide outline, concise speaker/slide copy, and visual/table cues (text — not a final PPTX file).',
      },
      targetAiApp: {
        id: 'AI Perencana (Gemini, Claude, atau ChatGPT)',
        en: 'AI Planner (Gemini, Claude, or ChatGPT)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — susun slide visual di Google Slides, PowerPoint, Gamma, atau Canva berdasarkan kerangka ini.',
        en: 'Yes — build the visual deck in Google Slides, PowerPoint, Gamma, or Canva from this outline.',
      },
    };
  }

  // 6. UI/UX Design & Upgrade
  if (subCategoryId === 'uiux-design-upgrade') {
    const isMultiRole = mode === 'multi-role';
    return {
      expectedOutput: isMultiRole
        ? {
            id: 'Audit/rencana desain UI/UX terstruktur + spesifikasi perubahan, dan (setelah kamu setujui) prompt plain text untuk tool UI generator.',
            en: 'Structured UI/UX design plan/audit + change specs, followed (after your approval) by a plain-text prompt for a UI generator.',
          }
        : {
            id: 'Spesifikasi tampilan, komponen antarmuka, atau draf kode UI awal yang siap diuji dan disesuaikan.',
            en: 'UI layout specification, interface components, or initial UI code draft ready for review and refinement.',
          },
      targetAiApp: isMultiRole
        ? {
            id: 'AI Perencana / Agent A (ChatGPT, Gemini, atau Claude) terlebih dahulu',
            en: 'AI Planner / Agent A (ChatGPT, Gemini, or Claude) first',
          }
        : {
            id: 'AI Perencana atau AI Desain UI (Google Stitch, v0, Lovable, Claude, atau Gemini)',
            en: 'AI Planner or UI Builder (Google Stitch, v0, Lovable, Claude, or Gemini)',
          },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — review desain di desktop & mobile, lalu jalankan implementasi/revisi di Google Stitch, v0, Lovable, atau editor kode.',
        en: 'Yes — review desktop & mobile layouts, then implement or iterate in Google Stitch, v0, Lovable, or your code editor.',
      },
    };
  }

  // 7. Coding, Vibe Coding, Telegram Bot, Apps Script, Static Web, Deployment
  if (
    subCategoryId === 'vibe-coding-fullstack' ||
    subCategoryId === 'static-web-mobile' ||
    subCategoryId === 'chatbot-telegram' ||
    subCategoryId === 'google-apps-script-dashboard' ||
    subCategoryId === 'deployment-hosting'
  ) {
    const isDeploy = subCategoryId === 'deployment-hosting';
    const isMultiRole = mode === 'multi-role';
    if (isDeploy) {
      return {
        expectedOutput: {
          id: 'Panduan langkah deploy bertahap, cek konfigurasi build, dan daftar pemeriksaan error sebelum tayang (teks — tidak otomatis men-deploy proyekmu).',
          en: 'Step-by-step deployment checklist, build configuration review, and troubleshooting notes (text — does not automatically deploy your project).',
        },
        targetAiApp: {
          id: 'AI Asisten Deploy (ChatGPT, Gemini, atau Claude)',
          en: 'AI Deployment Assistant (ChatGPT, Gemini, or Claude)',
        },
        requiresFollowUpStage: true,
        followUpStageNote: {
          id: 'Ya — jalankan perintah build dan hubungkan repository secara manual di Vercel, Netlify, atau Cloudflare Pages.',
          en: 'Yes — run build checks and connect your repository manually on Vercel, Netlify, or Cloudflare Pages.',
        },
      };
    }

    return {
      expectedOutput: isMultiRole
        ? {
            id: 'Dokumen perencanaan, arsitektur, rincian tahap kerja, atau prompt eksekusi plain text (bukan aplikasi jadi otomatis dalam 1 klik).',
            en: 'Planning doc, architecture, phased task plan, or plain-text execution prompt (not a one-click finished app).',
          }
        : {
            id: 'Kode prototipe / skrip awal (HTML/React/Apps Script) beserta panduan uji dasar yang masih perlu dijalankan dan diperiksa.',
            en: 'Initial prototype code / script (HTML/React/Apps Script) plus basic test notes that still require running and verification.',
          },
      targetAiApp: isMultiRole
        ? {
            id: 'AI Perencana / Agent A (ChatGPT, Gemini, atau Claude) sebelum diserahkan ke AI Coding',
            en: 'AI Planner / Agent A (ChatGPT, Gemini, or Claude) before handing off to an AI Coding tool',
          }
        : {
            id: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, ChatGPT, Codex, atau Antigravity)',
            en: 'AI Coding / Canvas (Gemini Canvas, Claude Artifacts, ChatGPT, Codex, or Antigravity)',
          },
      requiresFollowUpStage: true,
      followUpStageNote: isMultiRole
        ? {
            id: 'Ya — review & setujui rencana dari Agent A, lalu jalankan prompt eksekusi di AI Coding (Antigravity / Codex / Claude Code) dan uji fungsi aplikasi.',
            en: 'Yes — review and approve Agent A’s plan, then execute the prompt in an AI Coding tool (Antigravity / Codex / Claude Code) and test thoroughly.',
          }
        : {
            id: 'Ya — jalankan kode di pratinjau/browser (atau editor Apps Script), uji di tampilan HP, dan lakukan revisi bila ada bug.',
            en: 'Yes — run the code in preview/browser (or Apps Script editor), test mobile responsiveness, and iterate on any bugs.',
          },
    };
  }

  // 8. Excel, Finance, Accounting
  if (
    subCategoryId === 'tugas-harian-excel' ||
    subCategoryId === 'keuangan-akuntansi'
  ) {
    return {
      expectedOutput: {
        id: 'Struktur tabel, rumus Excel/Google Sheets siap salin, format analisis, atau kerangka perhitungan (teks — bukan file .xlsx final).',
        en: 'Table layout, ready-to-paste Excel/Google Sheets formulas, or analysis structure (text — not a final .xlsx file).',
      },
      targetAiApp: {
        id: 'AI Perencana & Analis (ChatGPT, Gemini, atau Claude)',
        en: 'AI Planner & Analyst (ChatGPT, Gemini, or Claude)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — salin struktur & rumus ke Microsoft Excel atau Google Sheets, masukkan data aktualmu, dan verifikasi ulang seluruh hasil perhitungan.',
        en: 'Yes — paste the structure and formulas into Microsoft Excel or Google Sheets, enter your real figures, and double-check every calculation.',
      },
    };
  }

  // 9. Research, Business Strategy, Content Planning
  if (
    subCategoryId === 'strategi-bisnis-riset' ||
    subCategoryId === 'bank-content'
  ) {
    const isWebResearch =
      guide.id === 'riset-kompetitor-dan-audiens' ||
      guide.id === 'tren-pasar-dan-peluang';
    return {
      expectedOutput: isWebResearch
        ? {
            id: 'Ringkasan analisis terstruktur, pemetaan gap/peluang, dan daftar poin yang wajib diverifikasi dengan data terbaru.',
            en: 'Structured analysis summary, gap/opportunity mapping, and checklist of claims to verify against up-to-date data.',
          }
        : {
            id: 'Dokumen rencana kerja, kalender/matriks strategi, atau daftar langkah prioritas dalam format teks/tabel.',
            en: 'Structured action plan, strategy matrix/calendar, or prioritized checklist in text/table format.',
          },
      targetAiApp: isWebResearch
        ? {
            id: 'AI Riset Web (Perplexity, Gemini, atau ChatGPT dengan pencarian web)',
            en: 'Web-enabled AI Research tool (Perplexity, Gemini, or ChatGPT with web search)',
          }
        : {
            id: 'AI Perencana (ChatGPT, Gemini, atau Claude)',
            en: 'AI Planner (ChatGPT, Gemini, or Claude)',
          },
      requiresFollowUpStage: true,
      followUpStageNote: isWebResearch
        ? {
            id: 'Ya — verifikasi angka pasar, harga kompetitor, dan sumber data asli sebelum dipakai untuk keputusan bisnis.',
            en: 'Yes — verify market numbers, competitor pricing, and primary sources before making business decisions.',
          }
        : {
            id: 'Ya — salin rencana ke Notion, Google Sheets, atau dokumen kerja tim dan sesuaikan dengan kapasitas aktual.',
            en: 'Yes — transfer the plan into Notion, Google Sheets, or your team workspace and adapt to real capacity.',
          },
    };
  }

  // 10. Copywriting, Customer Service, Legal, Education, Productivity
  if (subCategoryId === 'copywriting-komunikasi') {
    return {
      expectedOutput: {
        id: 'Draf naskah/copywriting/pesan komunikasi siap sunting sesuai gaya bahasa dan fakta produk yang kamu berikan.',
        en: 'Editable copywriting or communication draft aligned to the tone and product facts you provide.',
      },
      targetAiApp: {
        id: 'AI Penulis (ChatGPT, Claude, atau Gemini)',
        en: 'AI Writer (ChatGPT, Claude, or Gemini)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — baca ulang keakuratan fakta, kebijakan promo/harga, dan gaya bahasa brand sebelum dipublikasikan atau dikirim manual.',
        en: 'Yes — double-check factual accuracy, pricing/policy details, and brand voice before publishing or sending manually.',
      },
    };
  }

  if (subCategoryId === 'asisten-guru') {
    return {
      expectedOutput: {
        id: 'Draf modul ajar, bank soal, rubrik penilaian, atau umpan balik terstruktur dalam format teks/tabel.',
        en: 'Draft lesson module, question bank, grading rubric, or structured feedback in text/table format.',
      },
      targetAiApp: {
        id: 'AI Asisten Ajar (Gemini, NotebookLM, ChatGPT, atau Claude)',
        en: 'AI Teaching Assistant (Gemini, NotebookLM, ChatGPT, or Claude)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — cek kesesuaian kunci jawaban dan kurikulum, lalu salin ke Google Docs, Quizizz, atau Google Classroom.',
        en: 'Yes — verify answer keys and curriculum alignment, then transfer to Google Docs, Quizizz, or Google Classroom.',
      },
    };
  }

  if (subCategoryId === 'dokumen-legal-kebijakan') {
    return {
      expectedOutput: {
        id: 'Draf dokumen kebijakan/aturan awal berbasis fakta alur data yang kamu isi (bukan nasihat hukum final).',
        en: 'Initial policy/governance draft based on the data-flow facts you supply (not final legal advice).',
      },
      targetAiApp: {
        id: 'AI Penulis Draf (ChatGPT, Claude, atau Gemini)',
        en: 'AI Draft Writer (ChatGPT, Claude, or Gemini)',
      },
      requiresFollowUpStage: true,
      followUpStageNote: {
        id: 'Ya — wajib ditinjau ulang bersama peninjau hukum / compliance sebelum dipublikasikan.',
        en: 'Yes — requires review by qualified legal/compliance counsel before publication.',
      },
    };
  }

  // Fallback for operasional-sop-dan-hr, produktivitas-dan-kegiatan, or any remaining guide
  return {
    expectedOutput: {
      id: 'Draf dokumen terstruktur, daftar prioritas, atau rencana kerja dalam format teks/tabel siap tinjau.',
      en: 'Structured document draft, priority checklist, or work plan in review-ready text/table format.',
    },
    targetAiApp: {
      id: 'AI Asisten / Perencana (ChatGPT, Gemini, atau Claude)',
      en: 'AI Assistant / Planner (ChatGPT, Gemini, or Claude)',
    },
    requiresFollowUpStage: true,
    followUpStageNote: {
      id: 'Ya — periksa kembali detail operasional dan pindahkan ke Google Docs, Notion, atau dokumen kerja tim.',
      en: 'Yes — verify operational details and move into Google Docs, Notion, or your team workspace.',
    },
  };
}

/**
 * Deterministic, verified Expected Output Contract resolver covering all 176 Master Prompts.
 * Reusable in Phase 6B.1 compact context strip and Phase 6B.2 layout redesign.
 */
export function resolvePromptOutputContract(
  guide: PlaybookGuide,
  subCategoryId: CategoryId,
  prompt: PromptDefinition,
  lang: AppLanguage,
  activePathway?: WorkflowPathway | null
): PromptOutputContract {
  const promptFunction = classifyPromptFunction(prompt);
  const derived = deriveContractFromEvidence(
    guide,
    subCategoryId,
    prompt,
    activePathway
  );

  return {
    promptId: prompt.id,
    guideId: guide.id,
    promptFunction,
    promptFunctionLabel: getPromptFunctionLabel(promptFunction, lang),
    expectedOutput: derived.expectedOutput[lang],
    targetAiApp: derived.targetAiApp[lang],
    requiresFollowUpStage: derived.requiresFollowUpStage,
    followUpStageNote: derived.followUpStageNote[lang],
  };
}
