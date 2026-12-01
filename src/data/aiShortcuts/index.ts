import { AppLanguage } from '../../types/playbook';
import {
  AiShortcutCategoryId,
  AiShortcutCategoryMeta,
  AiShortcutCurationReport,
  AiShortcutEntry,
  AiShortcutQuickStarter,
} from './types';

export * from './types';

export const AI_SHORTCUT_CATEGORIES: AiShortcutCategoryMeta[] = [
  {
    id: 'menulis-konten',
    label: { id: 'Menulis & Konten', en: 'Writing & Content' },
    description: {
      id: 'Merapikan tulisan, mengubah nada bahasa, meringkas kalimat, dan menyusun naskah siap pakai.',
      en: 'Polish drafts, shift tone, tighten wording, and structure ready-to-publish copy.',
    },
    icon: 'PenLine',
  },
  {
    id: 'belajar-ringkasan',
    label: { id: 'Belajar & Ringkasan', en: 'Learning & Summaries' },
    description: {
      id: 'Meringkas dokumen panjang, menjelaskan konsep sulit secara sederhana, dan belajar bertahap.',
      en: 'Summarize long documents, simplify hard concepts, and learn step by step.',
    },
    icon: 'BookOpen',
  },
  {
    id: 'riset-analisis',
    label: { id: 'Riset & Analisis', en: 'Research & Analysis' },
    description: {
      id: 'Membandingkan opsi, mencari risiko tersembunyi, menguji asumsi, dan mengevaluasi keputusan.',
      en: 'Compare options, spot hidden risks, challenge assumptions, and evaluate decisions.',
    },
    icon: 'Search',
  },
  {
    id: 'bisnis-produktivitas',
    label: { id: 'Bisnis & Produktivitas', en: 'Business & Productivity' },
    description: {
      id: 'Menyusun rencana kerja, ringkasan eksekutif, komunikasi profesional, dan eksekusi tugas.',
      en: 'Build action plans, executive summaries, professional communication, and workflow checklists.',
    },
    icon: 'Briefcase',
  },
  {
    id: 'coding-produk',
    label: { id: 'Coding & Membuat Produk', en: 'Coding & Product Building' },
    description: {
      id: 'Debugging kode, menyederhanakan implementasi, mengecek kasus tepi, dan menyusun arsitektur.',
      en: 'Debug code, simplify implementations, inspect edge cases, and review architecture.',
    },
    icon: 'Code2',
  },
  {
    id: 'khusus-platform',
    label: { id: 'Khusus Platform', en: 'Platform-Specific' },
    description: {
      id: 'Pola yang merujuk ke fitur antarmuka atau integrasi khusus di Claude atau Google Gemini.',
      en: 'Patterns referencing interface features or workspace integrations specific to Claude or Google Gemini.',
    },
    icon: 'Layers',
  },
];

export const AI_SHORTCUT_QUICK_STARTERS: AiShortcutQuickStarter[] = [
  {
    id: 'ringkas-dokumen',
    label: { id: 'Ringkas dokumen', en: 'Summarize document' },
    query: { id: 'Ringkas dokumen panjang', en: 'Summarize long document' },
    preferredCategory: 'belajar-ringkasan',
    highlightIds: ['tldr', 'exec-summary', 'keytakeaways', 'bullets', 'cliffnotes'],
  },
  {
    id: 'jelaskan-topik-sulit',
    label: { id: 'Jelaskan topik sulit', en: 'Explain hard topic' },
    query: { id: 'Jelaskan konsep sulit', en: 'Explain complex concept' },
    preferredCategory: 'belajar-ringkasan',
    highlightIds: ['eli5', 'feynman', 'step-by-step', 'analogy', 'teachme'],
  },
  {
    id: 'perbaiki-tulisan',
    label: { id: 'Perbaiki tulisan', en: 'Improve writing' },
    query: { id: 'Memperbaiki tulisan', en: 'Improve writing' },
    preferredCategory: 'menulis-konten',
    highlightIds: ['polish', 'tighten', 'rewrite-as-style', 'humanize', 'tone-mood'],
  },
  {
    id: 'bandingkan-pilihan',
    label: { id: 'Bandingkan pilihan', en: 'Compare options' },
    query: { id: 'Bandingkan pilihan', en: 'Compare options' },
    preferredCategory: 'riset-analisis',
    highlightIds: ['compare-x-vs-y', 'compare', 'tradeoffs', 'decisionmatrix', 'pros-cons'],
  },
  {
    id: 'cari-risiko-rencana',
    label: { id: 'Cari risiko dalam rencana', en: 'Spot plan risks' },
    query: { id: 'Analisis risiko bisnis', en: 'Analyze business risk' },
    preferredCategory: 'riset-analisis',
    highlightIds: ['riskmap', 'premortem', 'redteam', 'blindspots', 'devilsadvocate'],
  },
  {
    id: 'buat-rencana-kerja',
    label: { id: 'Buat rencana kerja', en: 'Create action plan' },
    query: { id: 'Rencana kerja', en: 'Action plan' },
    preferredCategory: 'bisnis-produktivitas',
    highlightIds: ['actionplan', 'roadmap', 'checklist', 'exec-summary', 'nextstep'],
  },
  {
    id: 'bantu-debugging-kode',
    label: { id: 'Bantu debugging kode', en: 'Help debug code' },
    query: { id: 'Debug kode', en: 'Debug code' },
    preferredCategory: 'coding-produk',
    highlightIds: ['debug', 'refactor', 'edgecases', 'explaincode', 'tests'],
  },
];

export interface LightweightShortcutSearchItem {
  id: string;
  code: string;
  aliases: string[];
  category: AiShortcutCategoryId;
  title: { id: string; en: string };
  description: { id: string; en: string };
  keywords: string[];
}

/**
 * Lightweight curated index for global top-bar search so users can discover
 * everyday text shortcuts immediately without eagerly loading the full JSON catalog.
 */
export const FEATURED_TEXT_SHORTCUTS_INDEX: LightweightShortcutSearchItem[] = [
  {
    id: 'tldr',
    code: 'TLDR',
    aliases: ['/TLDL'],
    category: 'belajar-ringkasan',
    title: { id: 'Ringkasan Super Singkat (TLDR)', en: 'Ultra-Short Summary (TLDR)' },
    description: {
      id: 'Merangkum dokumen, artikel, atau transkrip panjang menjadi beberapa baris inti paling berguna.',
      en: 'Summarize long documents, articles, or transcripts into a few essential takeaways.',
    },
    keywords: ['tldr', '/tldl', 'ringkas dokumen panjang', 'rangkum cepat', 'summarize'],
  },
  {
    id: 'eli5',
    code: 'ELI5',
    aliases: ['/ELI5'],
    category: 'belajar-ringkasan',
    title: { id: 'Jelaskan Sesederhana Mungkin (ELI5)', en: 'Explain Simply (ELI5)' },
    description: {
      id: 'Menjelaskan konsep rumit dengan bahasa sangat sederhana dan contoh yang mudah dipahami pemula.',
      en: 'Explain complex concepts in simple everyday language for beginners.',
    },
    keywords: ['eli5', 'belajar matematika', 'jelaskan topik sulit', 'pemula'],
  },
  {
    id: 'step-by-step',
    code: '/STEP-BY-STEP',
    aliases: ['/stepbystep'],
    category: 'belajar-ringkasan',
    title: { id: 'Panduan Langkah demi Langkah', en: 'Step-by-Step Reasoning' },
    description: {
      id: 'Memecah soal atau proses rumit menjadi urutan langkah logis yang mudah diikuti.',
      en: 'Break complex problems into clear sequential reasoning steps.',
    },
    keywords: ['step by step', 'belajar matematika', 'langkah demi langkah', 'tutorial'],
  },
  {
    id: 'polish',
    code: '/polish',
    aliases: [],
    category: 'menulis-konten',
    title: { id: 'Poles & Rapikan Tulisan', en: 'Polish & Refine Writing' },
    description: {
      id: 'Memperbaiki alur, tata bahasa, dan kejelasan tulisan tanpa mengubah maksud aslinya.',
      en: 'Improve flow, grammar, and clarity while keeping your original meaning.',
    },
    keywords: ['polish', 'memperbaiki tulisan', 'perbaiki tulisan', 'edit teks'],
  },
  {
    id: 'rewrite-as-style',
    code: '/REWRITE AS [Style]',
    aliases: ['/rewrite'],
    category: 'menulis-konten',
    title: { id: 'Tulis Ulang dengan Gaya Tertentu', en: 'Rewrite in a Specific Style' },
    description: {
      id: 'Mengubah tulisan yang sama menjadi gaya profesional, santai, atau lebih persuasif.',
      en: 'Rewrite the same text into a sharper, friendlier, or more formal style.',
    },
    keywords: ['rewrite', 'tulis ulang', 'memperbaiki tulisan', 'gaya bahasa'],
  },
  {
    id: 'riskmap',
    code: 'RISKMAP',
    aliases: [],
    category: 'riset-analisis',
    title: { id: 'Peta Risiko Rencana & Bisnis', en: 'Risk Map for Plans & Business' },
    description: {
      id: 'Memetakan risiko terbesar berdasarkan peluang terjadi, dampak, dan langkah mitigasinya.',
      en: 'Map key risks by likelihood, impact, and practical mitigation.',
    },
    keywords: ['riskmap', 'analisis risiko bisnis', 'cari risiko', 'mitigasi'],
  },
  {
    id: 'premortem',
    code: 'PREMORTEM',
    aliases: [],
    category: 'riset-analisis',
    title: { id: 'Simulasi Penyebab Kegagalan (Premortem)', en: 'Premortem Failure Analysis' },
    description: {
      id: 'Membayangkan rencana gagal lebih dulu untuk menemukan celah dan pencegahannya sebelum eksekusi.',
      en: 'Imagine a plan failed first to uncover blind spots and preventive actions.',
    },
    keywords: ['premortem', 'analisis risiko bisnis', 'cari risiko dalam rencana', 'evaluasi'],
  },
  {
    id: 'compare-x-vs-y',
    code: '/COMPARE [X] vs [Y]',
    aliases: ['COMPARE'],
    category: 'riset-analisis',
    title: { id: 'Bandingkan Dua Pilihan Secara Objektif', en: 'Compare Two Options Side by Side' },
    description: {
      id: 'Membandingkan dua opsi berdasarkan kelebihan, kekurangan, biaya, dan kecocokan.',
      en: 'Compare two options across strengths, trade-offs, cost, and fit.',
    },
    keywords: ['compare', 'bandingkan pilihan', 'perbandingan', 'vs'],
  },
  {
    id: 'exec-summary',
    code: '/EXEC SUMMARY',
    aliases: ['BRIEFING'],
    category: 'bisnis-produktivitas',
    title: { id: 'Ringkasan Eksekutif Siap Presentasi', en: 'Executive Summary' },
    description: {
      id: 'Menyusun ringkasan padat untuk pengambil keputusan berisi inti masalah, rekomendasi, dan langkah berikut.',
      en: 'Write a crisp executive brief with key takeaways, recommendation, and next steps.',
    },
    keywords: ['exec summary', 'briefing', 'ringkasan eksekutif', 'rencana kerja'],
  },
  {
    id: 'actionplan',
    code: 'ACTIONPLAN',
    aliases: [],
    category: 'bisnis-produktivitas',
    title: { id: 'Ubah Ide Menjadi Rencana Kerja', en: 'Turn Ideas into an Action Plan' },
    description: {
      id: 'Menyusun langkah eksekusi terurut dengan prioritas, target hasil, dan urutan pengerjaan.',
      en: 'Turn goals into a sequenced action plan with priorities and deliverables.',
    },
    keywords: ['actionplan', 'buat rencana kerja', 'rencana kerja', 'eksekusi'],
  },
  {
    id: 'debug',
    code: '/debug',
    aliases: [],
    category: 'coding-produk',
    title: { id: 'Lacak & Perbaiki Bug Kode', en: 'Debug & Fix Code Issues' },
    description: {
      id: 'Membantu menemukan akar penyebab error, langkah reproduksi, dan saran perbaikan kode.',
      en: 'Identify root causes of errors, reproduction steps, and clean code fixes.',
    },
    keywords: ['debug', 'debug kode', 'bantu debugging kode', 'error', 'bug'],
  },
  {
    id: 'feynman',
    code: 'FEYNMAN',
    aliases: ['/feynman'],
    category: 'belajar-ringkasan',
    title: { id: 'Pahami Konsep Ala Teknik Feynman', en: 'Feynman Technique Breakdown' },
    description: {
      id: 'Menjelaskan konsep rumit seolah mengajarkannya ke pemula lalu menandai celah pemahaman.',
      en: 'Explain a complex topic as if teaching a beginner and spot knowledge gaps.',
    },
    keywords: ['feynman', 'belajar', 'jelaskan topik sulit', 'analogi', 'konsep'],
  },
  {
    id: 'redteam',
    code: 'REDTEAM',
    aliases: ['/redteam'],
    category: 'riset-analisis',
    title: { id: 'Uji Kelemahan Ide (Red Team)', en: 'Stress-Test Idea (Red Team)' },
    description: {
      id: 'Mengkritisi rencana atau proposal dari sudut pandang penguji kritis untuk menemukan celah sebelum jalan.',
      en: 'Challenge a plan from a skeptical angle to expose weaknesses before launch.',
    },
    keywords: ['redteam', 'uji rencana', 'kritik ide', 'risiko', 'celah'],
  },
  {
    id: 'blindspots',
    code: 'BLINDSPOTS',
    aliases: [],
    category: 'riset-analisis',
    title: { id: 'Temukan Titik Buta Keputusan', en: 'Uncover Decision Blind Spots' },
    description: {
      id: 'Mengidentifikasi asumsi tersembunyi dan faktor penting yang mungkin terlewat dari rencanamu.',
      en: 'Surface hidden assumptions and overlooked factors in your current plan.',
    },
    keywords: ['blindspots', 'titik buta', 'asumsi', 'cari risiko dalam rencana'],
  },
  {
    id: 'checklist',
    code: '/CHECKLIST',
    aliases: ['CHECKLIST'],
    category: 'bisnis-produktivitas',
    title: { id: 'Buat Daftar Periksa Siap Eksekusi', en: 'Actionable Execution Checklist' },
    description: {
      id: 'Mengubah rencana atau SOP panjang menjadi daftar centang praktis yang mudah dicek.',
      en: 'Turn a plan or SOP into a practical step-by-step verification checklist.',
    },
    keywords: ['checklist', 'daftar periksa', 'sop', 'buat rencana kerja'],
  },
  {
    id: 'roadmap',
    code: 'ROADMAP',
    aliases: ['/roadmap'],
    category: 'bisnis-produktivitas',
    title: { id: 'Peta Jalan Bertahap (Roadmap)', en: 'Phased Execution Roadmap' },
    description: {
      id: 'Menyusun tahapan proyek dari minggu ke minggu beserta target hasil utamanya.',
      en: 'Structure project milestones phase by phase with clear deliverables.',
    },
    keywords: ['roadmap', 'peta jalan', 'rencana kerja', 'milestone', 'jadwal'],
  },
  {
    id: 'humanize',
    code: 'HUMANIZE',
    aliases: ['/humanize'],
    category: 'menulis-konten',
    title: { id: 'Buat Tulisan Lebih Natural & Mengalir', en: 'Make Writing Sound Natural' },
    description: {
      id: 'Menghilangkan kesan kaku agar tulisan terasa seperti ditulis manusia secara alami.',
      en: 'Remove robotic phrasing so copy reads naturally and conversationally.',
    },
    keywords: ['humanize', 'natural', 'perbaiki tulisan', 'bahasa santai'],
  },
  {
    id: 'tighten',
    code: '/tighten',
    aliases: ['TIGHTEN'],
    category: 'menulis-konten',
    title: { id: 'Padatkan Kalimat Tanpa Hilangkan Inti', en: 'Tighten Wordy Copy' },
    description: {
      id: 'Memangkas kata bertele-tele agar pesan lebih tajam, singkat, dan cepat dibaca.',
      en: 'Trim filler words so your message lands faster and clearer.',
    },
    keywords: ['tighten', 'padatkan', 'ringkas tulisan', 'perbaiki tulisan'],
  },
  {
    id: 'refactor',
    code: '/refactor',
    aliases: ['REFACTOR'],
    category: 'coding-produk',
    title: { id: 'Rapikan Struktur Kode Tanpa Ubah Fungsi', en: 'Refactor Code Cleanly' },
    description: {
      id: 'Menyederhanakan kode agar lebih mudah dibaca dan dirawat sambil menjaga perilaku aslinya.',
      en: 'Simplify code structure for readability and maintainability without altering behavior.',
    },
    keywords: ['refactor', 'rapikan kode', 'coding', 'clean code'],
  },
];

let cachedCatalogPromise: Promise<AiShortcutEntry[]> | null = null;
let cachedReportPromise: Promise<AiShortcutCurationReport> | null = null;

export function loadAiShortcutCatalog(): Promise<AiShortcutEntry[]> {
  if (!cachedCatalogPromise) {
    cachedCatalogPromise = import('./catalog.json').then(
      (mod) => (mod.default ?? mod) as AiShortcutEntry[]
    );
  }
  return cachedCatalogPromise;
}

export function loadAiShortcutCurationReport(): Promise<AiShortcutCurationReport> {
  if (!cachedReportPromise) {
    cachedReportPromise = import('./curationReport.json').then(
      (mod) => (mod.default ?? mod) as AiShortcutCurationReport
    );
  }
  return cachedReportPromise;
}

const EVERYDAY_QUERY_EXPANSIONS: Array<{
  patterns: RegExp[];
  boostIds: string[];
  extraTokens: string[];
}> = [
  {
    patterns: [/ringkas/i, /rangkum/i, /dokumen panjang/i, /summarize/i, /summary/i, /tldl/i, /tldr/i],
    boostIds: ['tldr', 'exec-summary', 'keytakeaways', 'bullets', 'cliffnotes', 'onepage'],
    extraTokens: ['tldr', 'summary', 'ringkas', 'rangkum', 'singkat'],
  },
  {
    patterns: [/matematika/i, /math/i, /hitung/i, /rumus/i, /belajar/i, /topik sulit/i, /konsep sulit/i],
    boostIds: ['step-by-step', 'eli5', 'feynman', 'teachme', 'analogy', 'first-principles'],
    extraTokens: ['step-by-step', 'eli5', 'feynman', 'teach', 'belajar', 'jelaskan'],
  },
  {
    patterns: [/perbaiki tulisan/i, /memperbaiki tulisan/i, /rapikan teks/i, /improve writing/i, /edit tulisan/i, /rewrite/i],
    boostIds: ['polish', 'tighten', 'rewrite-as-style', 'humanize', 'tone-mood', 'clarity'],
    extraTokens: ['polish', 'rewrite', 'tighten', 'tulisan', 'edit', 'clarity'],
  },
  {
    patterns: [/risiko/i, /risk/i, /gagal/i, /bisnis/i, /celah/i, /blindspot/i],
    boostIds: ['riskmap', 'premortem', 'redteam', 'blindspots', 'devilsadvocate', 'stress-test'],
    extraTokens: ['riskmap', 'premortem', 'risiko', 'redteam', 'mitigasi'],
  },
  {
    patterns: [/debug/i, /bug/i, /error/i, /kode/i, /coding/i, /program/i, /refactor/i],
    boostIds: ['debug', 'refactor', 'edgecases', 'explaincode', 'tests', 'codereview'],
    extraTokens: ['debug', 'kode', 'code', 'refactor', 'edgecases', 'tests'],
  },
  {
    patterns: [/bandingkan/i, /perbandingan/i, /compare/i, /pilihan/i, /opsi/i, /tradeoff/i],
    boostIds: ['compare-x-vs-y', 'compare', 'tradeoffs', 'decisionmatrix', 'pros-cons'],
    extraTokens: ['compare', 'bandingkan', 'tradeoffs', 'pilihan'],
  },
  {
    patterns: [/rencana kerja/i, /action plan/i, /roadmap/i, /jadwal/i, /checklist/i],
    boostIds: ['actionplan', 'roadmap', 'checklist', 'exec-summary', 'nextstep', 'milestones'],
    extraTokens: ['actionplan', 'roadmap', 'checklist', 'rencana'],
  },
];

function normalizeQuery(text: string): string {
  return text.toLowerCase().trim().replace(/\s+/g, ' ');
}

export function searchAiShortcuts(
  entries: AiShortcutEntry[],
  options: {
    query?: string;
    category?: AiShortcutCategoryId | 'all';
    highlightIds?: string[];
  } = {}
): AiShortcutEntry[] {
  const { query = '', category = 'all', highlightIds = [] } = options;
  const q = normalizeQuery(query);

  const filteredByCategory =
    category === 'all' ? entries : entries.filter((item) => item.category === category);

  if (!q) {
    if (highlightIds.length === 0) {
      return [...filteredByCategory].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.code.localeCompare(b.code);
      });
    }
    const highlightRank = new Map(highlightIds.map((id, idx) => [id, idx]));
    return [...filteredByCategory].sort((a, b) => {
      const ra = highlightRank.has(a.id) ? highlightRank.get(a.id)! : 9999;
      const rb = highlightRank.has(b.id) ? highlightRank.get(b.id)! : 9999;
      if (ra !== rb) return ra - rb;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.code.localeCompare(b.code);
    });
  }

  const tokens = q.split(' ').filter((t) => t.length >= 2);
  const matchedExpansions = EVERYDAY_QUERY_EXPANSIONS.filter((exp) =>
    exp.patterns.some((rx) => rx.test(q))
  );
  const boostedIds = new Set<string>(highlightIds);
  const extraTokens = new Set<string>();
  for (const exp of matchedExpansions) {
    for (const id of exp.boostIds) boostedIds.add(id);
    for (const tok of exp.extraTokens) extraTokens.add(tok.toLowerCase());
  }

  const scored: Array<{ entry: AiShortcutEntry; score: number }> = [];

  for (const entry of filteredByCategory) {
    let score = 0;
    const codeLower = entry.code.toLowerCase();
    const aliasesLower = entry.aliases.map((a) => a.toLowerCase());
    const titleId = entry.title.id.toLowerCase();
    const titleEn = entry.title.en.toLowerCase();
    const descId = entry.description.id.toLowerCase();
    const descEn = entry.description.en.toLowerCase();
    const kwJoined = entry.keywords.join(' ').toLowerCase();
    const whenJoined = `${entry.whenToUse.id} ${entry.whenToUse.en}`.toLowerCase();
    const searchable = `${codeLower} ${aliasesLower.join(' ')} ${titleId} ${titleEn} ${descId} ${descEn} ${kwJoined} ${whenJoined}`;

    if (codeLower === q || aliasesLower.includes(q)) score += 120;
    else if (codeLower.includes(q) || aliasesLower.some((a) => a.includes(q))) score += 85;

    if (titleId.includes(q) || titleEn.includes(q)) score += 65;
    if (descId.includes(q) || descEn.includes(q)) score += 45;
    if (kwJoined.includes(q)) score += 50;

    if (boostedIds.has(entry.id)) {
      score += 90;
    }

    if (tokens.length > 0) {
      let tokenHits = 0;
      for (const tok of tokens) {
        if (searchable.includes(tok)) {
          tokenHits += 1;
        }
      }
      if (tokenHits > 0) {
        score += tokenHits * 18;
        if (tokenHits === tokens.length) score += 25;
      }
    }

    for (const ext of extraTokens) {
      if (codeLower.includes(ext) || kwJoined.includes(ext) || titleId.includes(ext) || titleEn.includes(ext)) {
        score += 14;
      }
    }

    if (score > 0) {
      if (entry.featured) score += 8;
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.entry.featured !== b.entry.featured) return a.entry.featured ? -1 : 1;
    return a.entry.code.localeCompare(b.entry.code);
  });

  return scored.map((item) => item.entry);
}

/**
 * Always returns a full, ready-to-use contextual instruction — never just a bare shortcut code.
 */
export function buildCopyableShortcutInstruction(
  entry: AiShortcutEntry,
  lang: AppLanguage
): string {
  const prompt = entry.examplePrompt[lang]?.trim();
  if (prompt && prompt.length > entry.code.length + 15) {
    return prompt;
  }
  if (lang === 'en') {
    return `Use ${entry.code} (${entry.title.en}): ${entry.description.en}.\nApply this carefully to the material below:\n[Paste your text, question, or context here]`;
  }
  return `Gunakan ${entry.code} (${entry.title.id}): ${entry.description.id}.\nTerapkan secara jelas dan terstruktur pada materi berikut:\n[Tempel teks, pertanyaan, atau konteks kamu di sini]`;
}
