import type { AppLanguage, MediaProvenance, WorkflowMode } from '../types/playbook';

export interface UiStrings {
  brandSubtitle: string;
  nav: {
    home: string;
    cheatPoint: string;
    cheatPointBadge: string;
    smartPrompt: string;
    smartPromptBadge: string;
    pustakaPraktis: string;
    pustakaBadge: string;
    playbookCategories: string;
    resourcesAndSupport: string;
    digitalProducts: string;
    freeBadge: string;
    supportPolaAi: string;
    comingSoon: string;
    expandSidebar: string;
    collapseSidebar: string;
    closeNav: string;
    openNav: string;
    languageLabel: string;
    footerVersion: string;
  };
  topBar: {
    searchPlaceholder: string;
    noResults: (q: string) => string;
    searchHint: string;
    resultsFound: (count: number) => string;
    clearSearch: string;
    closeSearch: string;
    openSearch: string;
    switchToLight: string;
    switchToDark: string;
    lightMode: string;
    darkMode: string;
    shortcutBadge: string;
  };
  home: {
    kicker: (subs: number, guides: number, prompts: number) => string;
    heroTitle: string;
    heroSubtitle: string;
    cheatBannerBadge: string;
    cheatBannerTitle: string;
    cheatBannerDesc: string;
    cheatBannerCta: string;
    roleFilterLabel: string;
    roleShowing: (shown: number, total: number) => string;
    showLess: string;
    moreRoles: (count: number) => string;
    materialInProgress: string;
    guidesAndPrompts: (guides: number, prompts: number) => string;
    popularTitle: string;
    popularCount: (count: number) => string;
    utilitiesTitle: string;
    quickHighlights: string;
    collapsedHighlights: string;
  };
  category: {
    kicker: (count: number) => string;
    subCategoriesCount: (count: number) => string;
    guidesCount: (count: number) => string;
    promptsCount: (count: number) => string;
    chooseSubCategory: string;
    availableCount: (count: number) => string;
  };
  subCategory: {
    guideListLabel: string;
    upcomingLabel: string;
    guidesAvailable: (count: number) => string;
    promptsAvailable: (count: number) => string;
    samplesAvailable: (count: number) => string;
    tabGuides: (count: number) => string;
    tabPrompts: (count: number) => string;
    chooseGuideHeading: string;
    guideCountShort: (count: number) => string;
    guideLabel: (index: number) => string;
    pathwayOptions: (count: number) => string;
    openGuide: string;
    promptCatalogHeading: string;
    promptSearchPlaceholder: string;
    allGoals: string;
    usePrompt: string;
    noPromptMatch: (q: string) => string;
    fromGuide: string;
    kickoffBadge: string;
    supplementaryBadge: string;
    backHome: string;
    comingSoonHeading: string;
    comingSoonBody: (title: string) => string;
    principlesHeading: string;
  };
  guide: {
    tabWorkflow: string;
    tabPrompt: string;
    tabCautions: string;
    difficultyPrefix: string;
    estimatePrefix: string;
    copyLink: string;
    linkCopied: string;
    linkCopiedToast: string;
    linkManualToast: string;
    samplePreviewLabel: string;
    toolFlowHeading: string;
    samplesCount: (count: number) => string;
    promptsCount: (count: number) => string;
  };
  workflow: {
    choosePathway: string;
    diagramTitle: string;
    diagramSubtitle: string;
    roleLegendTitle: string;
    roleYou: string;
    roleYouDesc: string;
    roleAgentA: string;
    roleAgentADesc: string;
    roleAgentB: string;
    roleAgentBDesc: string;
    stepsHeading: string;
    progressPrefix: string;
    stepsDone: (done: number, total: number) => string;
    reset: string;
    stepDone: string;
    markDone: string;
    practicalTip: string;
    openPromptCta: string;
    openPromptHint: string;
    stepPrefix: string;
  };
  promptBuilder: {
    kickoffBadge: string;
    supplementaryBadge: string;
    promptsAvailable: (count: number) => string;
    catalogHeading: string;
    filterPlaceholder: string;
    noFilterMatch: (q: string) => string;
    sampleModeActive: string;
    sampleModeLoading: string;
    backToNeutralKickoff: string;
    customizeHeading: string;
    customizeHint: string;
    fillExample: string;
    resetVariables: string;
    filledBadge: string;
    previewHeading: string;
    varsFilledSummary: (filled: number, total: number) => string;
    copied: string;
    copyPrompt: string;
    unfilledWarning: (remaining: number) => string;
    clipboardError: string;
    shortcutTag: (code: string) => string;
  };
  cautions: {
    heading: string;
    notesCount: (count: number) => string;
    introPrefix: string;
    introSuffix: string;
    categoryLabels: {
      'batasan-ai': string;
      'akun-tool': string;
      'jebakan-umum': string;
    };
  };
  inspector: {
    chooseSample: (count: number) => string;
    expand: string;
    useExamplePrompt: string;
    useExampleHint: string;
    focusHeading: string;
    zeroSampleNote: string;
    toolSummaryHeading: string;
    promptCatalogLabel: string;
    promptsReady: (count: number) => string;
    outcomesHeading: string;
    panelSamples: string;
    panelContext: string;
    collapsedSamples: string;
    collapsedContext: string;
  };
  video: {
    ratioPrefix: string;
    watchOnYoutube: string;
    playReference: string;
    storyboardFrames: string;
    storyboardNotice: string;
    unavailableHeading: string;
    externalAttribution: (author: string) => string;
    expand: string;
  };
  provenance: Record<MediaProvenance, string>;
  workflowModes: Record<WorkflowMode, { short: string; label: string; description: string }>;
  cheatPoint: {
    badge: string;
    title: string;
    subtitle: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    searchPlaceholder: string;
    groupAll: string;
    groupCamera: string;
    groupStyle: string;
    groupRestore: string;
    photoReqLabel: string;
    exampleInputLabel: string;
    cautionLabel: string;
    previewPromptBtn: string;
    hidePromptBtn: string;
    usePromptBtn: string;
    noResults: (q: string) => string;
    countLabel: (shown: number, total: number) => string;
  };
  digitalProducts: {
    badge: string;
    heading: string;
    description: string;
    folderTitle: string;
    folderSubtitle: string;
    ctaLabel: string;
    notice: string;
  };
  donation: {
    badge: string;
    title: string;
    subtitle: string;
    officialAccountLabel: string;
    accountNumberLabel: string;
    accountHolderLabel: string;
    purpose: string;
    copyBtn: string;
    copiedBtn: string;
    transparencyNote: string;
    copiedToast: (bank: string) => string;
    manualToast: (acc: string) => string;
  };
  tts: {
    title: string;
    subtitle: string;
    scriptLabel: string;
    sampleId: string;
    sampleEn: string;
    placeholder: string;
    chars: string;
    words: string;
    seconds: string;
    play: string;
    resume: string;
    pause: string;
    stop: string;
    clear: string;
    controlsTitle: string;
    panelTitle: string;
    collapsedLabel: string;
    statusTitle: string;
    statusSpeaking: string;
    statusPaused: string;
    statusUnsupported: string;
    statusReady: string;
    statusDescSpeaking: string;
    statusDescPaused: string;
    statusDescReady: string;
    voiceLabel: string;
    defaultVoice: string;
    voiceHint: string;
    rateLabel: string;
    rateSlow: string;
    rateNormal: string;
    rateFast: string;
    pitchLabel: string;
    pitchLow: string;
    pitchStd: string;
    pitchHigh: string;
    resetDefaults: string;
    emptyWarning: string;
  };
  caseConverter: {
    title: string;
    subtitle: string;
    textAreaLabel: string;
    loadSample: string;
    placeholder: string;
    lastApplied: (label: string) => string;
    choosePrompt: string;
    clear: string;
    copy: string;
    copied: string;
    statsTitle: string;
    transformTitle: string;
    panelTitle: string;
    collapsedLabel: string;
    statChars: string;
    statWords: string;
    statSentences: string;
    statLines: string;
    emptyWarning: string;
    convertedToast: (label: string) => string;
    copiedToast: string;
    manualToast: string;
  };
  toasts: {
    progressReset: string;
    exampleFilled: string;
    variablesReset: string;
    sampleApplied: (title: string) => string;
    backToNeutral: string;
  };
  smartPrompt: {
    badge: string;
    title: string;
    subtitle: string;
    transparencyNotice: string;
    categoryLabel: string;
    briefLabel: string;
    briefPlaceholder: string;
    targetUsersLabel: string;
    targetUsersPlaceholder: string;
    constraintsLabel: string;
    constraintsPlaceholder: string;
    desiredOutputLabel: string;
    desiredOutputPlaceholder: string;
    loadExampleBtn: string;
    clearBtn: string;
    completenessHeading: string;
    completenessDisclaimer: string;
    completenessCount: (passed: number, total: number) => string;
    neutralFallbackNotice: string;
    anatomyHeading: string;
    anatomySubtitle: string;
    compiledHeading: string;
    copyCompiledBtn: string;
    copiedBtn: string;
    copiedToast: string;
    modeStandardBuilder: string;
    modeSmartAnatomy: string;
    recommendedForComplex: string;
    optionalForLight: string;
    homeCardTitle: string;
    homeCardDesc: string;
    homeCardCta: string;
  };
  pustaka: {
    badge: string;
    title: string;
    subtitle: string;
    tabTutorial: string;
    tabRepo: string;
    tabSkills: string;
    tabCheatSheet: string;
    searchPlaceholder: string;
    filterAll: string;
    trackMotion: string;
    trackClaudeN8n: string;
    readTutorialCta: string;
    openRepoCta: string;
    openMasterPromptCta: string;
    backToTutorials: string;
    expectedOutcomeHeading: string;
    suitableForHeading: string;
    toolsNeededHeading: string;
    prerequisitesHeading: string;
    glossaryHeading: string;
    stepsHeading: string;
    expectedResultLabel: string;
    troubleshootingHeading: string;
    checklistHeading: string;
    checklistProgress: (done: number, total: number) => string;
    relatedHeading: string;
    copySnippet: string;
    snippetCopied: string;
    costFree: string;
    costPaid: string;
    costCheck: string;
    remotionHeading: string;
    remotionSubtitle: string;
    priorityFoundationBadge: string;
    claudeReposHeading: string;
    claudeReposSubtitle: string;
    conceptGuideHeading: string;
    cheatBridgeTitle: string;
    cheatBridgeDesc: string;
    cheatBridgeCta: string;
    noResults: (q: string) => string;
    repoCountLabel: (shown: number, total: number) => string;
    homeCardTitle: string;
    homeCardDesc: string;
    homeCardCta: string;
  };
}

export const UI_STRINGS: Record<AppLanguage, UiStrings> = {
  id: {
    brandSubtitle: 'AI Workflow Playbook',
    nav: {
      home: 'Beranda',
      cheatPoint: 'Cheat Point GPT',
      cheatPointBadge: '14 Pintasan',
      smartPrompt: 'Smart Prompt',
      smartPromptBadge: '6 Bagian',
      pustakaPraktis: 'Pustaka Praktis',
      pustakaBadge: '6 Tutorial · 19 Repo',
      playbookCategories: 'Kategori Playbook AI',
      resourcesAndSupport: 'Sumber & Dukungan',
      digitalProducts: 'Produk Digital',
      freeBadge: 'Gratis',
      supportPolaAi: 'Dukung PolaAI',
      comingSoon: 'Segera Hadir',
      expandSidebar: 'Perluas sidebar',
      collapseSidebar: 'Ciutkan sidebar',
      closeNav: 'Tutup menu navigasi',
      openNav: 'Buka menu navigasi',
      languageLabel: 'Bahasa Tampilan',
      footerVersion: 'PolaAI v1.4 · 100% Statis',
    },
    topBar: {
      searchPlaceholder: 'Cari panduan, tutorial, repo GitHub, atau /BLUEPRINT...',
      noResults: (q) => `Tidak ada hasil untuk "${q}"`,
      searchHint:
        'Coba kata kunci seperti Remotion, n8n, Upscayl, LocalSend, Promaster, /GOLDENHOUR, atau Excel.',
      resultsFound: (count) => `Ditemukan ${count} hasil`,
      clearSearch: 'Hapus kata pencarian',
      closeSearch: 'Tutup',
      openSearch: 'Buka pencarian global',
      switchToLight: 'Ubah ke Mode Terang',
      switchToDark: 'Ubah ke Dark Mode',
      lightMode: 'Mode Terang',
      darkMode: 'Dark Mode',
      shortcutBadge: 'Cheat Point',
    },
    home: {
      kicker: (subs, guides, prompts) =>
        `${subs} Sub-Kategori · ${guides} Panduan · ${prompts} Master Prompt AI`,
      heroTitle: 'Pilih Alur Kerja AI Sesuai Kebutuhanmu',
      heroSubtitle:
        'Ikuti langkah kerja pemula yang jelas, pakai Master Prompt siap salin dengan contoh isian nyata, dan jelajahi koleksi prompt tanpa perlu menebak dari nol.',
      cheatBannerBadge: 'Baru · 14 Label Pintasan Foto AI',
      cheatBannerTitle: 'Cheat Point GPT — 14 Pintasan Gaya & Restorasi Foto',
      cheatBannerDesc:
        'Akses cepat /GOLDENHOUR, /BLUEPRINT, /XRAY, /360VIEW, /UPSCALE, /RESTORE, /COLORIZE, dan 7 sudut kamera lain lengkap dengan prompt penuh siap salin.',
      cheatBannerCta: 'Buka Cheat Point',
      roleFilterLabel: 'Filter Profesi',
      roleShowing: (shown, total) =>
        `Menampilkan ${shown} dari ${total} sub-kategori`,
      showLess: 'Tampilkan Sedikit',
      moreRoles: (count) => `Lainnya (+${count})`,
      materialInProgress: 'Materi sedang disiapkan',
      guidesAndPrompts: (guides, prompts) =>
        `${guides} panduan · ${prompts} prompt`,
      popularTitle: 'Rekomendasi Populer',
      popularCount: (count) => `${count} pilihan`,
      utilitiesTitle: 'Utilitas Harian Cepat',
      quickHighlights: 'Sorotan Cepat',
      collapsedHighlights: 'SOROTAN',
    },
    category: {
      kicker: (count) => `Kategori Playbook · ${count} Sub-Kategori`,
      subCategoriesCount: (count) => `${count} sub-kategori`,
      guidesCount: (count) => `${count} panduan`,
      promptsCount: (count) => `${count} Master Prompt`,
      chooseSubCategory: 'Pilih Sub-Kategori',
      availableCount: (count) => `${count} tersedia`,
    },
    subCategory: {
      guideListLabel: 'Daftar Panduan & Prompt',
      upcomingLabel: 'Topik Mendatang',
      guidesAvailable: (count) => `${count} panduan tersedia`,
      promptsAvailable: (count) => `${count} Master Prompt`,
      samplesAvailable: (count) => `${count} sampel kasus`,
      tabGuides: (count) => `Panduan Langkah demi Langkah (${count})`,
      tabPrompts: (count) => `Koleksi Master Prompt (${count})`,
      chooseGuideHeading: 'Pilih Panduan Praktik',
      guideCountShort: (count) => `${count} panduan`,
      guideLabel: (index) => `Panduan 0${index + 1}`,
      pathwayOptions: (count) => `${count} opsi jalur`,
      openGuide: 'Buka Panduan',
      promptCatalogHeading: 'Semua Master Prompt di Sub-Kategori Ini',
      promptSearchPlaceholder: 'Cari judul prompt, tujuan, atau /KODE...',
      allGoals: 'Semua Panduan',
      usePrompt: 'Gunakan Prompt',
      noPromptMatch: (q) => `Tidak ada Master Prompt yang cocok dengan "${q}".`,
      fromGuide: 'Panduan',
      kickoffBadge: 'Kickoff Utama',
      supplementaryBadge: 'Pelengkap',
      backHome: 'Kembali ke Beranda',
      comingSoonHeading: 'Segera Hadir — Materi Sedang Dikurasi',
      comingSoonBody: (title) =>
        `Panduan alur kerja dan koleksi Master Prompt untuk ${title} sedang disiapkan langsung dari bahan teruji Owner PolaAI agar tetap akurat dan siap praktik.`,
      principlesHeading: 'Prinsip & Hal Penting untuk Topik Ini',
    },
    guide: {
      tabWorkflow: 'Panduan & Alur Kerja',
      tabPrompt: 'Master Prompt Builder',
      tabCautions: 'Perlu Diperhatikan',
      difficultyPrefix: 'Tingkat',
      estimatePrefix: 'Estimasi',
      copyLink: 'Salin Link',
      linkCopied: 'Link Disalin',
      linkCopiedToast: 'Link langsung panduan berhasil disalin',
      linkManualToast: 'Salin link langsung dari bilah alamat browser',
      samplePreviewLabel: 'Pratinjau Sampel:',
      toolFlowHeading: 'Alur Tool & Peran',
      samplesCount: (count) => `${count} sampel`,
      promptsCount: (count) => `${count} prompt`,
    },
    workflow: {
      choosePathway: 'Pilih Opsi Jalur Panduan',
      diagramTitle: 'Peta Alur Kerja',
      diagramSubtitle: 'Ikuti urutan dari kiri ke kanan (atau atas ke bawah di ponsel)',
      roleLegendTitle: 'Pembagian Peran (Bahasa Sederhana)',
      roleYou: 'Anda (Pemilik Proyek)',
      roleYouDesc: 'Menentukan tujuan, memeriksa rencana, dan memberi persetujuan sebelum dibuat.',
      roleAgentA: 'AI Perencana (Agent A)',
      roleAgentADesc: 'Menyusun rencana kerja, struktur, dan prompt eksekusi yang siap ditempel.',
      roleAgentB: 'AI Pelaksana (Agent B)',
      roleAgentBDesc: 'Mengerjakan hasil akhir sesuai rencana yang sudah Anda setujui.',
      stepsHeading: 'Langkah Praktik Bertahap',
      progressPrefix: 'Progres Praktik:',
      stepsDone: (done, total) => `${done}/${total} langkah selesai`,
      reset: 'Ulangi',
      stepDone: 'Selesai',
      markDone: 'Tandai Selesai',
      practicalTip: 'Tips Praktis:',
      openPromptCta: 'Buat & Salin Prompt',
      openPromptHint: 'Siap praktik? Buka tab Master Prompt Builder untuk mengisi variabel dan salin prompt.',
      stepPrefix: 'Langkah',
    },
    promptBuilder: {
      kickoffBadge: 'Kickoff Utama',
      supplementaryBadge: 'Prompt Pelengkap',
      promptsAvailable: (count) => `${count} prompt tersedia`,
      catalogHeading: 'Katalog Prompt Panduan',
      filterPlaceholder: 'Filter varian prompt...',
      noFilterMatch: (q) => `Tidak ada varian prompt yang cocok dengan "${q}".`,
      sampleModeActive: 'Mode Prompt Contoh Aktif:',
      sampleModeLoading: 'memuat contoh dari sampel',
      backToNeutralKickoff: 'Kembali ke Kickoff Netral',
      customizeHeading: 'Isi Variabel Sesuai Kebutuhanmu',
      customizeHint:
        'Kolom sengaja kosong agar tidak tercampur data contoh — lihat petunjuk contoh di dalam tiap kolom, lalu isi atau klik Isi Contoh bila ingin melihat simulasi.',
      fillExample: 'Isi Contoh',
      resetVariables: 'Reset Variabel',
      filledBadge: 'Terisi',
      previewHeading: 'Pratinjau Master Prompt',
      varsFilledSummary: (filled, total) =>
        `${filled} dari ${total} variabel terisi`,
      copied: 'Tersalin!',
      copyPrompt: 'Salin Prompt',
      unfilledWarning: (remaining) =>
        `Masih ada ${remaining} variabel [...] yang belum diisi. Anda tetap dapat menyalin template mentah jika ingin mengisinya langsung di tool AI eksternal.`,
      clipboardError:
        'Gagal mengakses clipboard otomatis. Silakan salin teks secara manual.',
      shortcutTag: (code) => `Pintasan ${code}`,
    },
    cautions: {
      heading: 'Perlu Diperhatikan Sebelum Eksekusi',
      notesCount: (count) => `${count} catatan penting`,
      introPrefix:
        'Pahami batasan model AI, kebutuhan akun/tool pendukung, serta jebakan umum pada panduan',
      introSuffix: 'agar hasil akhir akurat dan siap pakai.',
      categoryLabels: {
        'batasan-ai': 'Batasan AI',
        'akun-tool': 'Kebutuhan Akun & Tool',
        'jebakan-umum': 'Jebakan Umum',
      },
    },
    inspector: {
      chooseSample: (count) => `Pilih Sampel (${count})`,
      expand: 'Perbesar',
      useExamplePrompt: 'Gunakan Prompt Contoh',
      useExampleHint:
        'Opsional — memilih sampel tidak otomatis mengubah Kickoff Utama.',
      focusHeading: 'Fokus Pola Kerja & Master Prompt',
      zeroSampleNote:
        'Panduan ini berfokus pada langkah kerja dan Master Prompt tanpa media sampel visual. Buka tab Master Prompt Builder untuk mengisi konteks proyek Anda.',
      toolSummaryHeading: 'Ringkasan Tool & Peran',
      promptCatalogLabel: 'Katalog Prompt',
      promptsReady: (count) => `${count} prompt siap pakai`,
      outcomesHeading: 'Output Panduan',
      panelSamples: 'Sampel & Pratinjau',
      panelContext: 'Konteks Panduan',
      collapsedSamples: 'SAMPEL',
      collapsedContext: 'KONTEKS',
    },
    video: {
      ratioPrefix: 'Rasio',
      watchOnYoutube: 'Tonton di YouTube',
      playReference: 'Putar Video Referensi',
      storyboardFrames: 'Catatan Adegan Storyboard',
      storyboardNotice:
        'Pratinjau di atas adalah gambar diam / konsep storyboard, bukan pemutar video.',
      unavailableHeading: 'Sample video belum tersedia',
      externalAttribution: (author) =>
        `Video Referensi Gaya Eksternal · ${author} (YouTube)`,
      expand: 'Perbesar',
    },
    provenance: {
      'verified-output': 'Contoh Hasil Terverifikasi',
      'storyboard-concept': 'Storyboard / Ilustrasi Konsep',
      'external-reference': 'Video Referensi Gaya Eksternal',
      unavailable: 'Sample Belum Tersedia',
    },
    workflowModes: {
      'multi-role': {
        short: 'Multi-Role',
        label: 'Pola Multi-Role (Perencana + Pelaksana)',
        description:
          'Memisahkan peran Anda, AI Perencana (Agent A), dan AI Pelaksana (Agent B) dengan titik persetujuan sebelum eksekusi.',
      },
      'multi-tool': {
        short: 'Multi-Tool',
        label: 'Pola Multi-Tool',
        description:
          'Menghubungkan 2 atau lebih tool AI sesuai keunggulan tiap tahap kerja.',
      },
      'single-agent': {
        short: 'Single-Agent',
        label: 'Pola Single-Agent (1 Tool AI)',
        description:
          'Cukup gunakan satu tool AI untuk iterasi cepat dari awal sampai hasil akhir.',
      },
    },
    cheatPoint: {
      badge: '14 Label Pintasan PolaAI · Foto & Visual AI',
      title: 'Cheat Point GPT',
      subtitle:
        'Kumpulan 14 pintasan gaya sudut kamera, visual artistik, dan restorasi foto yang langsung membuka Master Prompt penuh siap salin ke ChatGPT / Gemini / tool gambar AI.',
      disclaimerTitle: 'Penting: Ini adalah label pintasan PolaAI, bukan perintah bawaan ChatGPT',
      disclaimerBody:
        'Mengetik kode seperti /GOLDENHOUR atau /BLUEPRINT saja di ChatGPT tidak otomatis berjalan. Klik tombol "Gunakan Prompt" pada kartu di bawah untuk membuka dan menyalin Master Prompt lengkapnya.',
      searchPlaceholder: 'Cari /KODE, sudut kamera, atau fungsi (mis. /XRAY, restorasi)...',
      groupAll: 'Semua (14)',
      groupCamera: 'Sudut Kamera (6)',
      groupStyle: 'Gaya Visual (5)',
      groupRestore: 'Restorasi & Upgrade (3)',
      photoReqLabel: 'Syarat Foto',
      exampleInputLabel: 'Contoh Input',
      cautionLabel: 'Perlu Diperhatikan',
      previewPromptBtn: 'Lihat Prompt Penuh',
      hidePromptBtn: 'Sembunyikan Prompt',
      usePromptBtn: 'Gunakan Prompt',
      noResults: (q) => `Tidak ada pintasan yang cocok dengan "${q}".`,
      countLabel: (shown, total) => `Menampilkan ${shown} dari ${total} pintasan`,
    },
    digitalProducts: {
      badge: '100% Gratis · Koleksi Resmi PolaAI',
      heading: 'Ribuan tutorial & template produk digital siap pakai (999++)',
      description:
        'Akses langsung kumpulan panduan, template kerja, dan referensi produk digital gratis yang dikurasi Owner PolaAI untuk membantu mempercepat produktivitas harian Anda.',
      folderTitle: 'Folder Koleksi Gratis di Google Drive',
      folderSubtitle: 'Akses gratis tanpa perlu registrasi akun di PolaAI.',
      ctaLabel: 'Buka Folder Google Drive',
      notice:
        'Tautan ini membuka folder Google Drive eksternal di tab baru. PolaAI tidak menarik biaya atau meminta login untuk mengakses koleksi gratis ini.',
    },
    donation: {
      badge: 'Dukungan Sukarela',
      title: 'Dukung Pengembangan PolaAI',
      subtitle:
        'PolaAI 100% gratis dan statis tanpa langganan. Jika panduan dan kumpulan Master Prompt ini membantu pekerjaan Anda, dukungan sukarela Anda sangat berarti.',
      officialAccountLabel: 'Informasi Rekening Resmi Owner',
      accountNumberLabel: 'Nomor Rekening',
      accountHolderLabel: 'Atas Nama',
      purpose:
        'Dukungan biaya ngopi developer serta pemeliharaan dan pengembangan konten PolaAI agar tetap gratis dan terawat.',
      copyBtn: 'Salin Nomor Rekening',
      copiedBtn: 'Nomor Disalin',
      transparencyNote:
        'Dukungan bersifat sepenuhnya sukarela melalui transfer bank langsung. Tidak ada fitur berbayar yang terkunci di PolaAI.',
      copiedToast: (bank) => `Nomor rekening ${bank} berhasil disalin!`,
      manualToast: (acc) => `Salin nomor rekening secara manual: ${acc}`,
    },
    tts: {
      title: 'Text-to-Speech (TTS)',
      subtitle:
        'Uji baca naskah voiceover, skrip video, atau materi ajar langsung menggunakan mesin suara native browser Anda (100% lokal).',
      scriptLabel: 'Naskah Teks',
      sampleId: 'Contoh Teks (ID)',
      sampleEn: 'Contoh Teks (EN)',
      placeholder: 'Ketik atau tempel naskah yang ingin dibacakan di sini...',
      chars: 'karakter',
      words: 'kata',
      seconds: 'detik',
      play: 'Putar Suara',
      resume: 'Lanjutkan',
      pause: 'Jeda',
      stop: 'Berhenti',
      clear: 'Bersihkan',
      controlsTitle: 'Pengaturan Suara',
      panelTitle: 'Kontrol Suara',
      collapsedLabel: 'KONTROL',
      statusTitle: 'Status Pemutaran',
      statusSpeaking: 'Sedang Membacakan',
      statusPaused: 'Dijeda',
      statusUnsupported: 'Tidak Didukung',
      statusReady: 'Siap Diputar',
      statusDescSpeaking:
        'Browser sedang melafalkan naskah secara lokal tanpa koneksi API.',
      statusDescPaused:
        'Pemutaran dijeda. Klik Lanjutkan untuk meneruskan suara.',
      statusDescReady:
        'Menggunakan mesin Web Speech API bawaan browser Anda.',
      voiceLabel: 'Bahasa & Pilihan Suara',
      defaultVoice: 'Suara Bawaan Browser (id-ID)',
      voiceHint:
        'Memprioritaskan suara Bahasa Indonesia (id-ID) dan Inggris (en-US) yang tersedia di perangkat Anda.',
      rateLabel: 'Kecepatan Bicara (Rate)',
      rateSlow: '0.5x Lambat',
      rateNormal: '1.0x Normal',
      rateFast: '2.0x Cepat',
      pitchLabel: 'Nada Suara (Pitch)',
      pitchLow: '0.5 Rendah',
      pitchStd: '1.0 Standar',
      pitchHigh: '2.0 Tinggi',
      resetDefaults: 'Kembalikan Pengaturan Default',
      emptyWarning: 'Masukkan teks terlebih dahulu sebelum memutar suara',
    },
    caseConverter: {
      title: 'Case Converter',
      subtitle:
        'Ubah gaya penulisan huruf, rapikan spasi ganda, dan pantau jumlah karakter serta kata secara langsung untuk kebutuhan dokumen maupun kode.',
      textAreaLabel: 'Area Teks',
      loadSample: 'Muat Contoh Teks',
      placeholder:
        'Tempel atau ketik teks yang ingin diubah format hurufnya di sini...',
      lastApplied: (label) => `Format terakhir diterapkan: ${label}`,
      choosePrompt: 'Pilih salah satu tombol transformasi untuk mengubah teks.',
      clear: 'Bersihkan',
      copy: 'Salin Hasil',
      copied: 'Tersalin',
      statsTitle: 'Statistik Teks Langsung',
      transformTitle: 'Transformasi Instan',
      panelTitle: 'Statistik & Aksi',
      collapsedLabel: 'STATISTIK',
      statChars: 'Karakter',
      statWords: 'Kata',
      statSentences: 'Kalimat',
      statLines: 'Baris',
      emptyWarning: 'Masukkan teks terlebih dahulu untuk dikonversi',
      convertedToast: (label) => `Teks diubah ke format ${label}`,
      copiedToast: 'Hasil teks berhasil disalin ke clipboard',
      manualToast: 'Salin hasil secara manual dari kotak teks',
    },
    toasts: {
      progressReset: 'Progres praktik direset ke awal',
      exampleFilled: 'Contoh variabel berhasil diisi',
      variablesReset: 'Semua variabel dikosongkan kembali',
      sampleApplied: (title) => `Prompt contoh "${title}" diterapkan`,
      backToNeutral: 'Kembali ke Kickoff Utama netral',
    },
    smartPrompt: {
      badge: 'Smart Prompt Anatomy · 100% Statis & Deterministik',
      title: 'Smart Prompt Anatomy (6 Komponen)',
      subtitle:
        'Ubah kebutuhan kerja dalam bahasa sederhana menjadi prompt terstruktur 6 bagian (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) — cocok untuk Vibe Coding, otomasi n8n, analisis bisnis, keuangan, dan produksi video multi-tahap.',
      transparencyNotice:
        'Penyusun ini bekerja 100% deterministik di browser Anda (tanpa memanggil AI/API). Tidak pernah mengarang kebutuhan atau data yang belum Anda tulis.',
      categoryLabel: '1. Pilih Kategori Pekerjaan',
      briefLabel: '2. Tulis Kebutuhan Anda dalam Bahasa Sederhana',
      briefPlaceholder:
        'Contoh: Saya ingin membuat aplikasi pencatatan transaksi untuk usaha kecil yang digunakan beberapa karyawan.',
      targetUsersLabel: 'Pengguna / Audiens Utama (Opsional)',
      targetUsersPlaceholder: 'Contoh: Pemilik usaha dan 3–5 karyawan kasir',
      constraintsLabel: 'Batasan & Aturan Penting (Opsional)',
      constraintsPlaceholder: 'Contoh: Mudah dipakai di HP, ada pemisahan hak akses, tanpa mengarang data',
      desiredOutputLabel: 'Format Hasil yang Diinginkan (Opsional)',
      desiredOutputPlaceholder: 'Contoh: Daftar peran, struktur data, rencana bertahap, dan checklist uji',
      loadExampleBtn: 'Muat Contoh Kasus',
      clearBtn: 'Kosongkan',
      completenessHeading: 'Checklist Kelengkapan Isian (Berbasis Aturan — Bukan Skor AI)',
      completenessDisclaimer:
        'Indikator ini hanya memeriksa apakah kolom penting sudah terisi, bukan menilai kualitas hasil AI.',
      completenessCount: (passed, total) => `${passed}/${total} aturan isian terpenuhi`,
      neutralFallbackNotice:
        'Mode Netral / Klarifikasi Aktif: Prompt otomatis menginstruksikan AI eksternal agar bertanya terlebih dahulu sebelum mengeksekusi, tanpa mengarang detail yang belum Anda isi.',
      anatomyHeading: 'Anatomi 6 Komponen Prompt (Dapat Diperiksa)',
      anatomySubtitle:
        'Setiap bagian tampil terbuka agar Anda paham fungsi ROLE, TASK, CONTEXT, REASONING (alasan keputusan yang dapat diaudit), STOP, dan OUTPUT.',
      compiledHeading: 'Hasil Smart Prompt Siap Salin',
      copyCompiledBtn: 'Salin Smart Prompt',
      copiedBtn: 'Tersalin!',
      copiedToast: 'Smart Prompt 6 komponen berhasil disalin!',
      modeStandardBuilder: 'Prompt Builder (Variabel)',
      modeSmartAnatomy: 'Smart Prompt Anatomy (6 Bagian)',
      recommendedForComplex: 'Disarankan untuk tugas kompleks multi-tahap',
      optionalForLight: 'Opsional — untuk tugas ringan, Prompt Builder variabel tetap paling cepat',
      homeCardTitle: 'Smart Prompt Anatomy',
      homeCardDesc:
        'Susun kebutuhan bahasa sehari-hari menjadi prompt terstruktur 6 komponen (ROLE -> OUTPUT) dengan batas STOP agar AI tidak menebak.',
      homeCardCta: 'Buka Smart Prompt',
    },
    pustaka: {
      badge: 'Pustaka Praktis · Referensi Terverifikasi Owner',
      title: 'Pustaka Praktis PolaAI',
      subtitle:
        'Kumpulan tutorial langkah demi langkah, direktori 19 repository GitHub pilihan, klasifikasi AI Skills & komponen Remotion/Claude/n8n, serta jembatan langsung ke Cheat Sheet.',
      tabTutorial: 'Tutorial Langkah demi Langkah (6)',
      tabRepo: 'Tools & Repository GitHub (19)',
      tabSkills: 'AI Skills & Komponen',
      tabCheatSheet: 'Cheat Sheet',
      searchPlaceholder: 'Cari tutorial, nama repo (mis. Upscayl, LocalSend), atau skill...',
      filterAll: 'Semua',
      trackMotion: 'Motion Graphics AI (3)',
      trackClaudeN8n: 'Claude Code & Otomasi n8n (3)',
      readTutorialCta: 'Baca Tutorial',
      openRepoCta: 'Buka Repository',
      openMasterPromptCta: 'Buka Master Prompt',
      backToTutorials: 'Kembali ke Daftar Tutorial',
      expectedOutcomeHeading: 'Hasil yang Akan Dibuat',
      suitableForHeading: 'Siapa yang Cocok',
      toolsNeededHeading: 'Perangkat & Akun yang Dibutuhkan',
      prerequisitesHeading: 'Persiapan Sebelum Memulai',
      glossaryHeading: 'Istilah Pemula yang Dipakai',
      stepsHeading: 'Langkah Berurutan',
      expectedResultLabel: 'Hasil yang Harus Muncul:',
      troubleshootingHeading: 'Solusi Jika Langkah Gagal',
      checklistHeading: 'Checklist Penyelesaian',
      checklistProgress: (done, total) => `${done}/${total} selesai`,
      relatedHeading: 'Tautan Terkait di PolaAI',
      copySnippet: 'Salin',
      snippetCopied: 'Disalin',
      costFree: 'Gratis / Open-Source',
      costPaid: 'Perlu Akun Berbayar',
      costCheck: 'Cek Ketentuan Resmi',
      remotionHeading: '11 Komponen Motion Graphics & Remotion (Klasifikasi Jujur)',
      remotionSubtitle:
        'Memisahkan dengan tegas mana Official Agent Skill, Official npm Library, Pola Komunitas, dan Project Guardrail. Mulailah selalu dari fondasi #1, #9, dan #11.',
      priorityFoundationBadge: 'Fondasi Prioritas',
      claudeReposHeading: 'AI Skills, Plugin & Repositori Pendukung Claude Code & n8n',
      claudeReposSubtitle:
        'Semua tautan telah diverifikasi aktif (HTTP 200). PolaAI tidak menampilkan klaim angka bintang atau memori otomatis yang belum terverifikasi.',
      conceptGuideHeading: 'Pahami Bedanya: Skill vs Plugin vs Library vs Repository',
      cheatBridgeTitle: 'Cheat Sheet Visual & 14 Pintasan Foto AI',
      cheatBridgeDesc:
        'Seluruh 14 pintasan Cheat Point GPT (/GOLDENHOUR, /BLUEPRINT, /XRAY, /UPSCALE, /RESTORE, dll.) dikelola terpusat di halaman Cheat Point GPT agar tidak ada duplikasi.',
      cheatBridgeCta: 'Buka Cheat Point GPT (14 Pintasan)',
      noResults: (q) => `Tidak ada item di Pustaka Praktis yang cocok dengan "${q}".`,
      repoCountLabel: (shown, total) => `Menampilkan ${shown} dari ${total} repository`,
      homeCardTitle: 'Pustaka Praktis',
      homeCardDesc:
        '6 tutorial praktis (Motion Graphics AI, Promaster, Claude Skills, n8n-MCP), 19 repo GitHub terverifikasi, dan klasifikasi 11 komponen Remotion.',
      homeCardCta: 'Buka Pustaka Praktis',
    },
  },
  en: {
    brandSubtitle: 'AI Workflow Playbook',
    nav: {
      home: 'Home',
      cheatPoint: 'Cheat Point GPT',
      cheatPointBadge: '14 Shortcuts',
      smartPrompt: 'Smart Prompt',
      smartPromptBadge: '6 Parts',
      pustakaPraktis: 'Practical Library',
      pustakaBadge: '6 Guides · 19 Repos',
      playbookCategories: 'AI Playbook Categories',
      resourcesAndSupport: 'Resources & Support',
      digitalProducts: 'Digital Products',
      freeBadge: 'Free',
      supportPolaAi: 'Support PolaAI',
      comingSoon: 'Coming Soon',
      expandSidebar: 'Expand sidebar',
      collapseSidebar: 'Collapse sidebar',
      closeNav: 'Close navigation menu',
      openNav: 'Open navigation menu',
      languageLabel: 'Display Language',
      footerVersion: 'PolaAI v1.4 · 100% Static',
    },
    topBar: {
      searchPlaceholder: 'Search playbooks, tutorials, GitHub repos, or /BLUEPRINT...',
      noResults: (q) => `No results found for "${q}"`,
      searchHint:
        'Try keywords like Remotion, n8n, Upscayl, LocalSend, Promaster, /GOLDENHOUR, or Excel.',
      resultsFound: (count) => `Found ${count} results`,
      clearSearch: 'Clear search query',
      closeSearch: 'Close',
      openSearch: 'Open global search',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      shortcutBadge: 'Cheat Point',
    },
    home: {
      kicker: (subs, guides, prompts) =>
        `${subs} Sub-Categories · ${guides} Guides · ${prompts} AI Master Prompts`,
      heroTitle: 'Choose an AI Workflow That Fits Your Goal',
      heroSubtitle:
        'Follow clear step-by-step beginner workflows, customize ready-to-copy Master Prompts with concrete hints, and browse every prompt directly.',
      cheatBannerBadge: 'New · 14 AI Photo Shortcut Labels',
      cheatBannerTitle: 'Cheat Point GPT — 14 Photo Style & Restoration Shortcuts',
      cheatBannerDesc:
        'Jump straight into /GOLDENHOUR, /BLUEPRINT, /XRAY, /360VIEW, /UPSCALE, /RESTORE, /COLORIZE, and 7 camera angles with full copy-ready prompts.',
      cheatBannerCta: 'Open Cheat Point',
      roleFilterLabel: 'Filter by Role',
      roleShowing: (shown, total) =>
        `Showing ${shown} of ${total} sub-categories`,
      showLess: 'Show Fewer',
      moreRoles: (count) => `More (+${count})`,
      materialInProgress: 'Content in curation',
      guidesAndPrompts: (guides, prompts) =>
        `${guides} guides · ${prompts} prompts`,
      popularTitle: 'Popular Picks',
      popularCount: (count) => `${count} picks`,
      utilitiesTitle: 'Quick Daily Utilities',
      quickHighlights: 'Quick Highlights',
      collapsedHighlights: 'PICKS',
    },
    category: {
      kicker: (count) => `Playbook Category · ${count} Sub-Categories`,
      subCategoriesCount: (count) => `${count} sub-categories`,
      guidesCount: (count) => `${count} guides`,
      promptsCount: (count) => `${count} Master Prompts`,
      chooseSubCategory: 'Choose a Sub-Category',
      availableCount: (count) => `${count} available`,
    },
    subCategory: {
      guideListLabel: 'Guides & Prompt Collection',
      upcomingLabel: 'Upcoming Topic',
      guidesAvailable: (count) => `${count} guides available`,
      promptsAvailable: (count) => `${count} Master Prompts`,
      samplesAvailable: (count) => `${count} sample cases`,
      tabGuides: (count) => `Step-by-Step Guides (${count})`,
      tabPrompts: (count) => `Master Prompt Collection (${count})`,
      chooseGuideHeading: 'Select a Practical Guide',
      guideCountShort: (count) => `${count} guides`,
      guideLabel: (index) => `Guide 0${index + 1}`,
      pathwayOptions: (count) => `${count} pathway options`,
      openGuide: 'Open Guide',
      promptCatalogHeading: 'All Master Prompts in This Sub-Category',
      promptSearchPlaceholder: 'Filter by prompt title, goal, or /CODE...',
      allGoals: 'All Guides',
      usePrompt: 'Use Prompt',
      noPromptMatch: (q) => `No Master Prompts matched "${q}".`,
      fromGuide: 'Guide',
      kickoffBadge: 'Primary Kickoff',
      supplementaryBadge: 'Supplementary',
      backHome: 'Back to Home',
      comingSoonHeading: 'Coming Soon — Content Under Curation',
      comingSoonBody: (title) =>
        `Workflow guides and Master Prompts for ${title} are being curated directly from Owner-tested materials so everything is practical and accurate.`,
      principlesHeading: 'Key Principles & Notes for This Topic',
    },
    guide: {
      tabWorkflow: 'Guide & Workflow',
      tabPrompt: 'Master Prompt Builder',
      tabCautions: 'Things to Watch',
      difficultyPrefix: 'Level',
      estimatePrefix: 'Est.',
      copyLink: 'Copy Link',
      linkCopied: 'Link Copied',
      linkCopiedToast: 'Direct guide link copied to clipboard',
      linkManualToast: 'Copy the direct link from your browser address bar',
      samplePreviewLabel: 'Sample Preview:',
      toolFlowHeading: 'Tool & Role Flow',
      samplesCount: (count) => `${count} samples`,
      promptsCount: (count) => `${count} prompts`,
    },
    workflow: {
      choosePathway: 'Choose Workflow Pathway',
      diagramTitle: 'Workflow Map',
      diagramSubtitle: 'Follow the flow from left to right (or top to bottom on mobile)',
      roleLegendTitle: 'Plain-Language Role Guide',
      roleYou: 'You (Project Owner)',
      roleYouDesc: 'Set the goal, review the plan, and approve before final execution.',
      roleAgentA: 'AI Planner (Agent A)',
      roleAgentADesc: 'Drafts the plan, structure, and ready-to-paste execution prompts.',
      roleAgentB: 'AI Executor (Agent B)',
      roleAgentBDesc: 'Produces the final output following the plan you approved.',
      stepsHeading: 'Step-by-Step Instructions',
      progressPrefix: 'Progress:',
      stepsDone: (done, total) => `${done}/${total} steps completed`,
      reset: 'Reset',
      stepDone: 'Done',
      markDone: 'Mark Done',
      practicalTip: 'Practical Tip:',
      openPromptCta: 'Build & Copy Prompt',
      openPromptHint: 'Ready to practice? Open Master Prompt Builder to fill variables and copy the prompt.',
      stepPrefix: 'Step',
    },
    promptBuilder: {
      kickoffBadge: 'Primary Kickoff',
      supplementaryBadge: 'Supplementary Prompt',
      promptsAvailable: (count) => `${count} prompts available`,
      catalogHeading: 'Guide Prompt Catalog',
      filterPlaceholder: 'Filter prompt variants...',
      noFilterMatch: (q) => `No prompt variants matched "${q}".`,
      sampleModeActive: 'Sample Prompt Mode Active:',
      sampleModeLoading: 'loading example from sample',
      backToNeutralKickoff: 'Return to Neutral Kickoff',
      customizeHeading: 'Fill Variables for Your Project',
      customizeHint:
        'Fields start intentionally empty so sample values never leak into your work — check the concrete hint inside each field or click Fill Example to preview.',
      fillExample: 'Fill Example',
      resetVariables: 'Reset Variables',
      filledBadge: 'Filled',
      previewHeading: 'Master Prompt Preview',
      varsFilledSummary: (filled, total) =>
        `${filled} of ${total} variables filled`,
      copied: 'Copied!',
      copyPrompt: 'Copy Prompt',
      unfilledWarning: (remaining) =>
        `${remaining} [...] variable(s) are still empty. You can still copy the raw template and fill them directly in your AI tool.`,
      clipboardError:
        'Could not access clipboard automatically. Please copy the text manually.',
      shortcutTag: (code) => `Shortcut ${code}`,
    },
    cautions: {
      heading: 'Important Things to Watch Before Running',
      notesCount: (count) => `${count} key notes`,
      introPrefix:
        'Understand AI model limitations, required tools/accounts, and common pitfalls in',
      introSuffix: 'so your final output stays accurate and reliable.',
      categoryLabels: {
        'batasan-ai': 'AI Limitations',
        'akun-tool': 'Tools & Accounts',
        'jebakan-umum': 'Common Pitfalls',
      },
    },
    inspector: {
      chooseSample: (count) => `Choose Sample (${count})`,
      expand: 'Expand',
      useExamplePrompt: 'Use Example Prompt',
      useExampleHint:
        'Optional — selecting a sample never overwrites the Primary Kickoff automatically.',
      focusHeading: 'Workflow & Master Prompt Focus',
      zeroSampleNote:
        'This guide focuses on operational steps and Master Prompts without fabricated visual samples. Open Master Prompt Builder to customize it for your project.',
      toolSummaryHeading: 'Tools & Roles Summary',
      promptCatalogLabel: 'Prompt Catalog',
      promptsReady: (count) => `${count} ready-to-use prompts`,
      outcomesHeading: 'Guide Outputs',
      panelSamples: 'Samples & Preview',
      panelContext: 'Guide Context',
      collapsedSamples: 'SAMPLES',
      collapsedContext: 'CONTEXT',
    },
    video: {
      ratioPrefix: 'Aspect',
      watchOnYoutube: 'Watch on YouTube',
      playReference: 'Play Reference Video',
      storyboardFrames: 'Storyboard Scene Notes',
      storyboardNotice:
        'The visual above is a static storyboard concept image, not a playable video.',
      unavailableHeading: 'Sample video not yet available',
      externalAttribution: (author) =>
        `External Style Reference Video · ${author} (YouTube)`,
      expand: 'Expand',
    },
    provenance: {
      'verified-output': 'Verified Output Example',
      'storyboard-concept': 'Storyboard / Concept Illustration',
      'external-reference': 'External Style Reference Video',
      unavailable: 'Sample Unavailable',
    },
    workflowModes: {
      'multi-role': {
        short: 'Multi-Role',
        label: 'Multi-Role Pattern (Planner + Executor)',
        description:
          'Separates You, AI Planner (Agent A), and AI Executor (Agent B) with an explicit approval gate before execution.',
      },
      'multi-tool': {
        short: 'Multi-Tool',
        label: 'Multi-Tool Pattern',
        description:
          'Connects 2 or more AI tools according to each stage’s strength.',
      },
      'single-agent': {
        short: 'Single-Agent',
        label: 'Single-Agent Pattern (1 AI Tool)',
        description:
          'Uses a single AI tool for fast end-to-end iteration without extra handoff overhead.',
      },
    },
    cheatPoint: {
      badge: '14 PolaAI Shortcut Labels · AI Photo & Visuals',
      title: 'Cheat Point GPT',
      subtitle:
        'Browse 14 curated camera-angle, visual-style, and photo-restoration shortcuts that open directly into full copy-ready Master Prompts for ChatGPT / Gemini / AI image tools.',
      disclaimerTitle: 'Important: These are PolaAI shortcut labels, not native ChatGPT slash commands',
      disclaimerBody:
        'Typing codes like /GOLDENHOUR or /BLUEPRINT alone in ChatGPT will not trigger a built-in command. Click "Use Prompt" on any card below to open and copy the full Master Prompt.',
      searchPlaceholder: 'Search /CODE, camera angle, or function (e.g. /XRAY, restore)...',
      groupAll: 'All (14)',
      groupCamera: 'Camera Angles (6)',
      groupStyle: 'Visual Styles (5)',
      groupRestore: 'Restore & Upgrade (3)',
      photoReqLabel: 'Photo Requirement',
      exampleInputLabel: 'Example Input',
      cautionLabel: 'Things to Watch',
      previewPromptBtn: 'Preview Full Prompt',
      hidePromptBtn: 'Hide Prompt',
      usePromptBtn: 'Use Prompt',
      noResults: (q) => `No shortcuts matched "${q}".`,
      countLabel: (shown, total) => `Showing ${shown} of ${total} shortcuts`,
    },
    digitalProducts: {
      badge: '100% Free · Official PolaAI Collection',
      heading: 'Thousands of ready-to-use digital product tutorials & templates (999++)',
      description:
        'Direct access to free guides, practical templates, and curated digital product references compiled by the PolaAI Owner to speed up your daily workflow.',
      folderTitle: 'Free Collection Folder on Google Drive',
      folderSubtitle: 'Free access with no PolaAI account registration required.',
      ctaLabel: 'Open Google Drive Folder',
      notice:
        'This link opens an external Google Drive folder in a new tab. PolaAI charges no fees and requires no login to access this free collection.',
    },
    donation: {
      badge: 'Voluntary Support',
      title: 'Support PolaAI Development',
      subtitle:
        'PolaAI is 100% free and static with no subscriptions. If these workflows and Master Prompts help your work, voluntary support keeps the content maintained.',
      officialAccountLabel: 'Official Owner Bank Details',
      accountNumberLabel: 'Account Number',
      accountHolderLabel: 'Account Holder',
      purpose:
        'Voluntary developer coffee support & ongoing PolaAI content maintenance so everything remains free and up to date.',
      copyBtn: 'Copy Account Number',
      copiedBtn: 'Account Copied',
      transparencyNote:
        'Support is 100% voluntary via direct bank transfer. No features in PolaAI are locked behind a paywall.',
      copiedToast: (bank) => `${bank} account number copied!`,
      manualToast: (acc) => `Copy the account number manually: ${acc}`,
    },
    tts: {
      title: 'Text-to-Speech (TTS)',
      subtitle:
        'Preview voiceover scripts, video narrations, or teaching notes directly using your browser’s built-in speech engine (100% local).',
      scriptLabel: 'Script Text',
      sampleId: 'Sample Text (ID)',
      sampleEn: 'Sample Text (EN)',
      placeholder: 'Type or paste the script you want spoken aloud here...',
      chars: 'chars',
      words: 'words',
      seconds: 'sec',
      play: 'Play Voice',
      resume: 'Resume',
      pause: 'Pause',
      stop: 'Stop',
      clear: 'Clear',
      controlsTitle: 'Voice Controls',
      panelTitle: 'Voice Controls',
      collapsedLabel: 'CONTROLS',
      statusTitle: 'Playback Status',
      statusSpeaking: 'Speaking',
      statusPaused: 'Paused',
      statusUnsupported: 'Unsupported',
      statusReady: 'Ready to Play',
      statusDescSpeaking:
        'Your browser is reading the script locally without external API calls.',
      statusDescPaused: 'Playback paused. Click Resume to continue.',
      statusDescReady: 'Powered by your browser’s built-in Web Speech API.',
      voiceLabel: 'Language & Voice',
      defaultVoice: 'Browser Default Voice (en-US)',
      voiceHint:
        'Prioritizes Indonesian (id-ID) and English (en-US) voices available on your device.',
      rateLabel: 'Speech Rate',
      rateSlow: '0.5x Slow',
      rateNormal: '1.0x Normal',
      rateFast: '2.0x Fast',
      pitchLabel: 'Voice Pitch',
      pitchLow: '0.5 Low',
      pitchStd: '1.0 Standard',
      pitchHigh: '2.0 High',
      resetDefaults: 'Reset to Defaults',
      emptyWarning: 'Please enter text first before playing audio',
    },
    caseConverter: {
      title: 'Case Converter',
      subtitle:
        'Convert letter casing, clean double spaces, and inspect live character and word counts for documents or code.',
      textAreaLabel: 'Text Area',
      loadSample: 'Load Sample Text',
      placeholder: 'Paste or type the text you want to convert here...',
      lastApplied: (label) => `Last format applied: ${label}`,
      choosePrompt: 'Select any transformation button to convert your text.',
      clear: 'Clear',
      copy: 'Copy Result',
      copied: 'Copied',
      statsTitle: 'Live Text Statistics',
      transformTitle: 'Instant Transformations',
      panelTitle: 'Stats & Actions',
      collapsedLabel: 'STATS',
      statChars: 'Characters',
      statWords: 'Words',
      statSentences: 'Sentences',
      statLines: 'Lines',
      emptyWarning: 'Please enter text first to convert',
      convertedToast: (label) => `Text converted to ${label}`,
      copiedToast: 'Converted text copied to clipboard',
      manualToast: 'Copy the text manually from the text box',
    },
    toasts: {
      progressReset: 'Workflow progress reset to start',
      exampleFilled: 'Example variables filled in',
      variablesReset: 'All variables cleared',
      sampleApplied: (title) => `Sample prompt "${title}" applied`,
      backToNeutral: 'Returned to neutral Primary Kickoff',
    },
    smartPrompt: {
      badge: 'Smart Prompt Anatomy · 100% Static & Deterministic',
      title: 'Smart Prompt Anatomy (6 Components)',
      subtitle:
        'Turn a plain-language goal into a structured 6-part prompt (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) — ideal for Vibe Coding, n8n automation, business analysis, finance, and multi-stage video production.',
      transparencyNotice:
        'This composer runs 100% deterministically in your browser (zero AI/API calls). It never fabricates requirements or data you have not provided.',
      categoryLabel: '1. Choose Work Category',
      briefLabel: '2. Describe Your Need in Plain Language',
      briefPlaceholder:
        'Example: I want to build a transaction recording app for a small business used by several staff members.',
      targetUsersLabel: 'Target Users / Audience (Optional)',
      targetUsersPlaceholder: 'Example: Business owner and 3–5 cashier staff',
      constraintsLabel: 'Key Constraints & Rules (Optional)',
      constraintsPlaceholder: 'Example: Mobile-friendly, separate staff vs owner roles, do not invent tax rules',
      desiredOutputLabel: 'Desired Output Format (Optional)',
      desiredOutputPlaceholder: 'Example: Role matrix, core data model, phased plan, and test checklist',
      loadExampleBtn: 'Load Example Case',
      clearBtn: 'Clear',
      completenessHeading: 'Field Completeness Checklist (Rule-Based — Not an AI Score)',
      completenessDisclaimer:
        'This indicator only checks whether key input fields are filled — it does not score AI output quality.',
      completenessCount: (passed, total) => `${passed}/${total} field rules met`,
      neutralFallbackNotice:
        'Neutral / Clarification Mode Active: The compiled prompt instructs external AI tools to ask clarifying questions first without fabricating missing requirements.',
      anatomyHeading: 'Inspectable 6-Component Prompt Anatomy',
      anatomySubtitle:
        'Each section is displayed openly so you can inspect ROLE, TASK, CONTEXT, REASONING (auditable decision rationale), STOP, and OUTPUT.',
      compiledHeading: 'Copy-Ready Smart Prompt',
      copyCompiledBtn: 'Copy Smart Prompt',
      copiedBtn: 'Copied!',
      copiedToast: '6-component Smart Prompt copied to clipboard!',
      modeStandardBuilder: 'Prompt Builder (Variables)',
      modeSmartAnatomy: 'Smart Prompt Anatomy (6 Parts)',
      recommendedForComplex: 'Recommended for complex multi-stage tasks',
      optionalForLight: 'Optional — for quick tasks, the standard Variable Prompt Builder remains fastest',
      homeCardTitle: 'Smart Prompt Anatomy',
      homeCardDesc:
        'Transform plain goals into an inspectable 6-component prompt (ROLE -> OUTPUT) with a STOP gate so AI asks before guessing.',
      homeCardCta: 'Open Smart Prompt',
    },
    pustaka: {
      badge: 'Practical Library · Verified Owner References',
      title: 'PolaAI Practical Library',
      subtitle:
        'Step-by-step beginner tutorials, a curated directory of 19 verified GitHub repositories, honestly classified Remotion & Claude/n8n AI skills, and a direct bridge to Cheat Sheet.',
      tabTutorial: 'Step-by-Step Tutorials (6)',
      tabRepo: 'Tools & GitHub Repos (19)',
      tabSkills: 'AI Skills & Components',
      tabCheatSheet: 'Cheat Sheet',
      searchPlaceholder: 'Search tutorials, repo names (e.g. Upscayl, LocalSend), or skills...',
      filterAll: 'All',
      trackMotion: 'AI Motion Graphics (3)',
      trackClaudeN8n: 'Claude Code & n8n Automation (3)',
      readTutorialCta: 'Read Tutorial',
      openRepoCta: 'Open Repository',
      openMasterPromptCta: 'Open Master Prompt',
      backToTutorials: 'Back to Tutorial List',
      expectedOutcomeHeading: 'What You Will Build',
      suitableForHeading: 'Who This Is For',
      toolsNeededHeading: 'Required Tools & Accounts',
      prerequisitesHeading: 'Before You Start',
      glossaryHeading: 'Beginner Glossary',
      stepsHeading: 'Ordered Steps',
      expectedResultLabel: 'Expected Result:',
      troubleshootingHeading: 'If Something Fails',
      checklistHeading: 'Completion Checklist',
      checklistProgress: (done, total) => `${done}/${total} done`,
      relatedHeading: 'Related Links in PolaAI',
      copySnippet: 'Copy',
      snippetCopied: 'Copied',
      costFree: 'Free / Open-Source',
      costPaid: 'Paid Account Needed',
      costCheck: 'Check Official Terms',
      remotionHeading: '11 Motion Graphics & Remotion Components (Honest Classification)',
      remotionSubtitle:
        'Clearly distinguishes Official Agent Skills, Official npm Libraries, Community Patterns, and Project Guardrails. Always start with priority foundations #1, #9, and #11.',
      priorityFoundationBadge: 'Priority Foundation',
      claudeReposHeading: 'Claude Code & n8n AI Skills, Plugins & Supporting Repos',
      claudeReposSubtitle:
        'All links are live-verified (HTTP 200). PolaAI omits unverified GitHub star counts and unverified automatic-memory claims.',
      conceptGuideHeading: 'Know the Difference: Skill vs Plugin vs Library vs Repository',
      cheatBridgeTitle: 'Visual Cheat Sheet & 14 AI Photo Shortcuts',
      cheatBridgeDesc:
        'All 14 Cheat Point GPT shortcuts (/GOLDENHOUR, /BLUEPRINT, /XRAY, /UPSCALE, /RESTORE, etc.) live in one single source of truth on the Cheat Point GPT page.',
      cheatBridgeCta: 'Open Cheat Point GPT (14 Shortcuts)',
      noResults: (q) => `No Practical Library items matched "${q}".`,
      repoCountLabel: (shown, total) => `Showing ${shown} of ${total} repositories`,
      homeCardTitle: 'Practical Library',
      homeCardDesc:
        '6 step-by-step tutorials (AI Motion Graphics, Promaster, Claude Skills, n8n-MCP), 19 verified GitHub repos, and 11 classified Remotion components.',
      homeCardCta: 'Open Practical Library',
    },
  },
};
