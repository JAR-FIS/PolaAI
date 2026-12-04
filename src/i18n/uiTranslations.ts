import type { AppLanguage, MediaProvenance, WorkflowMode } from '../types/playbook';

export interface UiStrings {
  brandSubtitle: string;
  nav: {
    home: string;
    exploreGuides: string;
    cheatPoint: string;
    cheatPointTitle: string;
    cheatPointBadge: string;
    smartPrompt: string;
    smartPromptTitle: string;
    smartPromptBadge: string;
    pustakaPraktis: string;
    pustakaTitle: string;
    pustakaBadge: string;
    utilitiesGroup: string;
    playbookCategories: string;
    resourcesAndSupport: string;
    digitalProducts: string;
    freeBadge: string;
    faq: string;
    feedback: string;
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
    suggestedGoalsLabel: string;
    groupGuides: string;
    groupPrompts: string;
    groupTutorials: string;
    groupRepos: string;
    groupShortcuts: string;
    groupUtilities: string;
  };
  home: {
    kicker: (subs: number, guides: number, prompts: number) => string;
    heroTitle: string;
    heroSubtitle: string;
    heroClarifier: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    howItWorksTitle: string;
    howItWorksStep1Title: string;
    howItWorksStep1Desc: string;
    howItWorksStep2Title: string;
    howItWorksStep2Desc: string;
    howItWorksStep3Title: string;
    howItWorksStep3Desc: string;
    startWhereTitle: string;
    startPath1Title: string;
    startPath1Desc: string;
    startPath1Cta: string;
    startPath2Title: string;
    startPath2Desc: string;
    startPath2Cta: string;
    startPath3Title: string;
    startPath3Desc: string;
    startPath3Cta: string;
    quickGoalsLabel: string;
    pillarsHeading: string;
    secondaryToolsHeading: string;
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
    openInGoogleDrive: string;
    googleDriveNote: string;
    googleDriveInvalidFallback: string;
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
    shortPromptLabel: string;
    howToUseLabel: string;
    copyShortPromptBtn: string;
    shortPromptCopiedBtn: string;
    previewPromptBtn: string;
    hidePromptBtn: string;
    usePromptBtn: string;
    noResults: (q: string) => string;
    countLabel: (shown: number, total: number) => string;
    quickGuideTitle: string;
    quickGuideSteps: string[];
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
  ttsStudio: {
    modeFastTitle: string;
    modeFastDesc: string;
    modeStudioTitle: string;
    modeStudioDesc: string;
    fastLangFilterLabel: string;
    fastFilterAll: string;
    fastFilterId: string;
    fastFilterEn: string;
    fastFilterOther: string;
    fastHonestNotice: string;
    fastNoVoices: string;
    studioBadge: string;
    studioHonestNotice: string;
    studioTextLangLabel: string;
    studioVoiceLabel: string;
    studioSpeedLabel: string;
    studioToneLabel: string;
    studioToneDisclaimer: string;
    studioGenerateBtn: string;
    studioGeneratingBtn: string;
    studioCancelBtn: string;
    studioDownloadingLabel: (percent: number) => string;
    studioSynthesizingLabel: string;
    studioEncodingLabel: string;
    studioReadyHeading: string;
    studioDownloadWav: string;
    studioDownloadMp3: string;
    studioEncodingMp3: string;
    studioCachedBadge: string;
    studioClearCacheBtn: string;
    studioCacheClearedToast: string;
    studioExportWavToast: string;
    studioExportMp3Toast: string;
    studioRetryBtn: string;
    studioCharLimitHint: (max: number) => string;
    studioLicensePrefix: string;
    studioSizePrefix: string;
    studioIdVoiceNotice: string;
    engineSelectorLabel: string;
    enginePiperName: string;
    enginePiperDesc: string;
    engineSupertonicName: string;
    engineSupertonicDesc: string;
    supertonicBadge: string;
    supertonicHonestNotice: string;
    supertonicMobileWarning: string;
    supertonicSwitchToPiperBtn: string;
    supertonicVoiceGroupFemale: string;
    supertonicVoiceGroupMale: string;
    supertonicStepsLabel: string;
    supertonicStepsHint: string;
    supertonicDownloadAndGenerateBtn: string;
    supertonicDownloadingDetail: (loadedMb: string, totalMb: string, percent: number) => string;
    supertonicBaseCachedBadge: string;
    supertonicStyleSizeNote: string;
    supertonicExpressionLabel: string;
    supertonicExpressionHint: string;
    supertonicFallbackToPiperBtn: string;
    supertonicClearCacheBtn: string;
    supertonicCacheClearedToast: string;
    narrationStyleLabel: string;
    narrationStyleDisclaimer: string;
    spokenPreviewToggle: string;
    spokenPreviewSubtitle: string;
    spokenPreviewBadgeAuto: string;
    spokenPreviewBadgeManual: string;
    spokenPreviewResetBtn: string;
    spokenPreviewOriginalSafeNote: string;
    spokenPreviewChunksLabel: (count: number) => string;
    spokenBreakClause: string;
    spokenBreakSentence: string;
    spokenBreakParagraph: string;
    spokenBreakEnd: string;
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
    part1Badge: string;
    part1Heading: string;
    part2Badge: string;
    part2Heading: string;
    showTechDetails: string;
    hideTechDetails: string;
    practiceStepsLabel: (count: number) => string;
    finalChecklistLabel: (count: number) => string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    resultsCount: (shown: number, total: number) => string;
    expandAll: string;
    collapseAll: string;
    diagramBadge: string;
    diagramTitle: string;
    diagramSubtitle: string;
    diagramActorUser: string;
    diagramActorPlanner: string;
    diagramActorExecutor: string;
    diagramLoopLabel: string;
    tipLabel: string;
    emptyTitle: (q: string) => string;
    emptyDesc: string;
    resetSearchBtn: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
    homeStripText: string;
    homeStripFaqLink: string;
    homeStripFeedbackLink: string;
    guideFooterPrompt: string;
  };
  feedback: {
    badge: string;
    title: string;
    subtitle: string;
    typeLabel: string;
    requiredTag: string;
    optionalTag: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailHelper: string;
    messageLabel: string;
    messagePlaceholder: string;
    charCounter: (current: number, max: number) => string;
    consentText: string;
    privacyNotice: string;
    submitBtn: string;
    submittingBtn: string;
    loadingNotice: string;
    successTitle: string;
    successBody: string;
    sendAnotherBtn: string;
    pendingTitle: string;
    pendingBody: string;
    errorTitle: string;
    errorBody: string;
    timeoutBody: string;
    retryBtn: string;
    openEmailAppBtn: string;
    emailAppHint: string;
    faqHelperText: string;
    faqHelperLink: string;
  };
}

export const UI_STRINGS: Record<AppLanguage, UiStrings> = {
  id: {
    brandSubtitle: 'AI Workflow Playbook',
    nav: {
      home: 'Beranda',
      exploreGuides: 'Jelajahi Panduan',
      cheatPoint: 'Pintasan AI',
      cheatPointTitle: 'Pintasan AI',
      cheatPointBadge: 'Visual & Teks',
      smartPrompt: 'Penyusun Instruksi AI',
      smartPromptTitle: 'Penyusun Instruksi AI',
      smartPromptBadge: '6 Bagian',
      pustakaPraktis: 'Pustaka Praktis',
      pustakaTitle: 'Tutorial & Referensi',
      pustakaBadge: '6 Tutorial · 19 Repo',
      utilitiesGroup: 'Utilitas',
      playbookCategories: 'Jelajahi Panduan (5 Pilar)',
      resourcesAndSupport: 'Bantuan & Dukungan',
      digitalProducts: 'Produk Digital',
      freeBadge: 'Gratis',
      faq: 'FAQ',
      feedback: 'Kritik & Saran',
      supportPolaAi: 'Donasi',
      comingSoon: 'Segera Hadir',
      expandSidebar: 'Perluas sidebar',
      collapseSidebar: 'Ciutkan sidebar',
      closeNav: 'Tutup menu navigasi',
      openNav: 'Buka menu navigasi',
      languageLabel: 'Bahasa Tampilan',
      footerVersion: 'PolaAI v2.0 · 100% Gratis',
    },
    topBar: {
      searchPlaceholder: 'Cari tujuan (mis. membuat poster promosi, edit foto, /WORMSVIEW)...',
      noResults: (q) => `Tidak ada hasil untuk "${q}"`,
      searchHint:
        'Coba ketik tujuan kerja seperti "membuat poster promosi", "mengedit foto", "membuat aplikasi", "laporan keuangan", "video animasi", atau /GOLDENHOUR.',
      resultsFound: (count) => `Ditemukan ${count} hasil`,
      clearSearch: 'Hapus kata pencarian',
      closeSearch: 'Tutup',
      openSearch: 'Buka pencarian global',
      switchToLight: 'Ubah ke Mode Terang',
      switchToDark: 'Ubah ke Dark Mode',
      lightMode: 'Mode Terang',
      darkMode: 'Dark Mode',
      shortcutBadge: 'Pintasan AI',
      suggestedGoalsLabel: 'Cari cepat berdasarkan tujuan:',
      groupGuides: 'Panduan Pekerjaan',
      groupPrompts: 'Instruksi AI',
      groupTutorials: 'Materi Belajar',
      groupRepos: 'Referensi Alat',
      groupShortcuts: 'Pintasan AI',
      groupUtilities: 'Alat Bantu',
    },
    home: {
      kicker: (subs, guides, prompts) =>
        `${subs} Sub-Kategori · ${guides} Panduan · ${prompts} Master Prompt AI`,
      heroTitle: 'Belajar bekerja dengan AI, langkah demi langkah.',
      heroSubtitle:
        'Temukan panduan sesuai kebutuhanmu, ikuti alurnya, siapkan instruksi, lalu jalankan menggunakan AI pilihanmu.',
      heroClarifier:
        'PolaAI membantu menyiapkan dan memahami pekerjaan. Proses AI dijalankan di aplikasi eksternal.',
      heroPrimaryCta: 'Cari Panduan',
      heroSecondaryCta: 'Bagaimana Cara Kerjanya?',
      howItWorksTitle: 'Cara Kerja PolaAI dalam 3 Langkah Sederhana',
      howItWorksStep1Title: '1. Pilih tujuan pekerjaan',
      howItWorksStep1Desc: 'Cari panduan yang sesuai kebutuhanmu, mulai dari poster, edit foto, laporan Excel, video animasi, hingga membuat aplikasi.',
      howItWorksStep2Title: '2. Ikuti alur & isi instruksi',
      howItWorksStep2Desc: 'Lengkapi beberapa kolom singkat sesuai konteks proyekmu, lalu salin instruksi (prompt) siap pakai dari PolaAI.',
      howItWorksStep3Title: '3. Tempel di AI eksternal & periksa hasil',
      howItWorksStep3Desc: 'Buka ChatGPT, Gemini, Claude, atau tool AI sesuai panduan, tempel instruksinya, lalu periksa hasilnya sebelum dipakai.',
      startWhereTitle: 'Mulai dari mana?',
      startPath1Title: 'Saya baru belajar AI.',
      startPath1Desc: 'Mulai dari tutorial pemula bertahap yang menjelaskan istilah, persiapan, hingga praktik pertama dengan tenang.',
      startPath1Cta: 'Lihat Tutorial Pemula',
      startPath2Title: 'Saya ingin menyelesaikan pekerjaan.',
      startPath2Desc: 'Pilih langsung 1 dari 5 bidang kerja (Visual, Marketing, Presentasi, Aplikasi, atau Kantor & Keuangan).',
      startPath2Cta: 'Jelajahi 5 Bidang Panduan',
      startPath3Title: 'Saya ingin menyusun instruksi untuk AI.',
      startPath3Desc: 'Ubah kebutuhan bahasa sehari-hari menjadi instruksi terstruktur 6 bagian agar AI tidak asal menebak.',
      startPath3Cta: 'Buka Penyusun Instruksi',
      quickGoalsLabel: 'Atau pilih tujuan cepat:',
      pillarsHeading: 'Jelajahi 5 Bidang Panduan AI',
      secondaryToolsHeading: 'Alat & Koleksi Tambahan PolaAI',
      cheatBannerBadge: 'Pintasan Visual (14) & Teks Kerja (416)',
      cheatBannerTitle: 'Pintasan AI (Visual & Teks)',
      cheatBannerDesc:
        'Akses 14 pintasan foto/visual (/WORMSVIEW, /GOLDENHOUR, /UPSCALE) serta 416 pintasan teks & pekerjaan sehari-hari (TLDR, ELI5, RISKMAP, /debug) siap salin.',
      cheatBannerCta: 'Buka Pintasan AI',
      roleFilterLabel: 'Saring Sesuai Pekerjaan / Profesi',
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
      kickoffBadge: 'Instruksi Awal',
      supplementaryBadge: 'Instruksi Tambahan',
      backHome: 'Kembali ke Beranda',
      comingSoonHeading: 'Segera Hadir — Materi Sedang Dikurasi',
      comingSoonBody: (title) =>
        `Panduan alur kerja dan pilihan instruksi AI untuk ${title} sedang disiapkan langsung dari bahan teruji Owner PolaAI agar tetap akurat dan siap praktik.`,
      principlesHeading: 'Prinsip & Hal Penting untuk Topik Ini',
    },
    guide: {
      tabWorkflow: 'Alur Pekerjaan',
      tabPrompt: 'Isi Instruksi AI',
      tabCautions: 'Periksa Hasil',
      difficultyPrefix: 'Tingkat',
      estimatePrefix: 'Estimasi',
      copyLink: 'Salin Link',
      linkCopied: 'Link Disalin',
      linkCopiedToast: 'Link langsung panduan berhasil disalin',
      linkManualToast: 'Salin link langsung dari bilah alamat browser',
      samplePreviewLabel: 'Contoh Hasil:',
      toolFlowHeading: 'Alur Tool & Peran',
      samplesCount: (count) => `${count} contoh`,
      promptsCount: (count) => `${count} instruksi`,
    },
    workflow: {
      choosePathway: 'Pilih Opsi Jalur Panduan',
      diagramTitle: 'Peta Alur Kerja',
      diagramSubtitle: 'Ikuti urutan dari kiri ke kanan (atau atas ke bawah di ponsel)',
      roleLegendTitle: 'Pembagian Peran (Bahasa Sederhana)',
      roleYou: 'Anda (Pemilik Proyek)',
      roleYouDesc: 'Menentukan tujuan, memeriksa rencana, dan memberi persetujuan sebelum dibuat.',
      roleAgentA: 'AI Perencana (Agent A)',
      roleAgentADesc: 'Menyusun rencana kerja, struktur, dan instruksi eksekusi yang siap ditempel.',
      roleAgentB: 'AI Pelaksana (Agent B)',
      roleAgentBDesc: 'Mengerjakan hasil akhir sesuai rencana yang sudah Anda setujui.',
      stepsHeading: 'Langkah Praktik Bertahap',
      progressPrefix: 'Progres Praktik:',
      stepsDone: (done, total) => `${done}/${total} langkah selesai`,
      reset: 'Ulangi',
      stepDone: 'Selesai',
      markDone: 'Tandai Selesai',
      practicalTip: 'Tips Praktis:',
      openPromptCta: 'Lanjut: Isi Instruksi AI',
      openPromptHint: 'Siap praktik? Buka bagian Isi Instruksi AI untuk melengkapi informasi proyekmu lalu salin instruksinya.',
      stepPrefix: 'Langkah',
    },
    promptBuilder: {
      kickoffBadge: 'Instruksi Awal',
      supplementaryBadge: 'Instruksi Tambahan',
      promptsAvailable: (count) => `${count} instruksi tersedia`,
      catalogHeading: 'Pilihan Instruksi',
      filterPlaceholder: 'Cari instruksi berdasarkan judul atau /KODE...',
      noFilterMatch: (q) => `Tidak ada pilihan instruksi yang cocok dengan "${q}".`,
      sampleModeActive: 'Isian Contoh Aktif:',
      sampleModeLoading: 'menggunakan contoh dari',
      backToNeutralKickoff: 'Kembali ke Instruksi Awal',
      customizeHeading: 'Informasi yang Perlu Diisi',
      customizeHint:
        'Kolom sengaja kosong agar tidak tercampur data contoh — lihat petunjuk di tiap kolom, atau klik Gunakan Isian Contoh untuk mencoba simulasi.',
      fillExample: 'Gunakan Isian Contoh',
      resetVariables: 'Kosongkan Isian',
      filledBadge: 'Terisi',
      previewHeading: 'Pratinjau Instruksi',
      varsFilledSummary: (filled, total) =>
        `${filled} dari ${total} informasi terisi`,
      copied: 'Instruksi Tersalin!',
      copyPrompt: 'Salin Instruksi',
      unfilledWarning: (remaining) =>
        `Masih ada ${remaining} bagian [...] yang belum diisi. Bila langsung disalin, hasil AI bisa kurang spesifik kecuali kamu mengganti tanda [...] atau melengkapinya di aplikasi AI eksternal.`,
      clipboardError:
        'Gagal mengakses clipboard otomatis. Silakan salin teks secara manual.',
      shortcutTag: (code) => `Pintasan ${code}`,
    },
    cautions: {
      heading: 'Cara Memeriksa Hasil & Hal yang Perlu Diperhatikan',
      notesCount: (count) => `${count} catatan penting`,
      introPrefix:
        'Pahami batasan model AI, kebutuhan akun/tool pendukung, serta hal yang perlu dicek pada panduan',
      introSuffix: 'agar hasil akhir akurat dan siap pakai.',
      categoryLabels: {
        'batasan-ai': 'Batasan AI',
        'akun-tool': 'Kebutuhan Akun & Tool',
        'jebakan-umum': 'Jebakan Umum',
      },
    },
    inspector: {
      chooseSample: (count) => `Pilih Contoh (${count})`,
      expand: 'Perbesar',
      useExamplePrompt: 'Gunakan Isian Contoh',
      useExampleHint:
        'Opsional — memilih contoh tidak otomatis mengganti Instruksi Awal.',
      focusHeading: 'Fokus Pola Kerja & Instruksi AI',
      zeroSampleNote:
        'Panduan ini berfokus pada langkah kerja dan instruksi AI tanpa contoh visual. Buka bagian Isi Instruksi AI untuk mengisi konteks proyekmu.',
      toolSummaryHeading: 'Ringkasan Tool & Peran',
      promptCatalogLabel: 'Pilihan Instruksi',
      promptsReady: (count) => `${count} instruksi siap pakai`,
      outcomesHeading: 'Hasil Panduan',
      panelSamples: 'Contoh Hasil',
      panelContext: 'Konteks Panduan',
      collapsedSamples: 'CONTOH',
      collapsedContext: 'KONTEKS',
    },
    video: {
      ratioPrefix: 'Rasio',
      watchOnYoutube: 'Tonton di YouTube',
      openInGoogleDrive: 'Buka di Google Drive',
      googleDriveNote:
        'Video referensi eksternal yang disediakan Owner melalui Google Drive; bukan hasil generate website PolaAI. Jika pratinjau tidak termuat, buka tautan asli di Google Drive.',
      googleDriveInvalidFallback:
        'Tautan pratinjau Google Drive tidak valid atau tidak diizinkan.',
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
      'external-reference': 'Video Referensi Eksternal',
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
      shortPromptLabel: 'Instruksi Singkat Siap Pakai',
      howToUseLabel: 'Cara Cepat',
      copyShortPromptBtn: 'Salin Instruksi Singkat',
      shortPromptCopiedBtn: 'Instruksi Disalin!',
      previewPromptBtn: 'Pratinjau Prompt Lengkap',
      hidePromptBtn: 'Tutup Pratinjau',
      usePromptBtn: 'Lihat Instruksi Lengkap',
      noResults: (q) => `Tidak ada pintasan yang cocok dengan "${q}".`,
      countLabel: (shown, total) => `Menampilkan ${shown} dari ${total} pintasan`,
      quickGuideTitle: 'Cara Pakai Pintasan Visual (6 Langkah Mudah)',
      quickGuideSteps: [
        'Pilih efek foto yang diinginkan di bawah ini',
        'Klik "Salin Instruksi Singkat" (atau "Lihat Instruksi Lengkap" untuk kontrol detail)',
        'Buka ChatGPT, Gemini, atau tool edit foto AI eksternal pilihanmu',
        'Unggah foto asli yang ingin diolah (kecuali /HANDWRITER yang cukup memakai teks)',
        'Tempel instruksi yang baru disalin lalu sesuaikan sedikit detail bila perlu',
        'Kirim ke AI eksternal dan periksa wajah, tulisan, serta proporsi hasilnya',
      ],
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
    ttsStudio: {
      modeFastTitle: 'TTS Cepat',
      modeFastDesc: 'Instan via suara bawaan perangkat (Web Speech API). Tanpa unduhan model.',
      modeStudioTitle: 'TTS Studio',
      modeStudioDesc: 'Suara neural lokal (Piper & Supertonic 3 di browser) + unduh audio WAV & MP3.',
      fastLangFilterLabel: 'Filter Bahasa Suara Perangkat',
      fastFilterAll: 'Semua',
      fastFilterId: 'Indonesia',
      fastFilterEn: 'English',
      fastFilterOther: 'Lainnya',
      fastHonestNotice:
        'Suara yang tampil pada TTS Cepat bergantung pada paket suara yang terpasang di sistem operasi & browser Anda. Gunakan TTS Studio bila ingin suara neural yang lebih konsisten dan dapat diunduh sebagai WAV/MP3.',
      fastNoVoices:
        'Tidak ada suara perangkat yang cocok dengan filter ini. Pilih "Semua" atau gunakan mode TTS Studio.',
      studioBadge: 'Neural Lokal di Browser · Piper VITS + ONNX WASM',
      studioHonestNotice:
        'Semua sintesis suara dan konversi WAV/MP3 diproses 100% lokal di browser Anda tanpa API berbayar. Pada pemakaian pertama tiap suara, browser akan mengunduh model suara (~63 MB) sekali saja lalu menyimpannya di cache lokal.',
      studioTextLangLabel: 'Bahasa Teks Naskah',
      studioVoiceLabel: 'Pilih Suara Neural',
      studioSpeedLabel: 'Kecepatan Baca (Neural)',
      studioToneLabel: 'Preset Nada (perkiraan)',
      studioToneDisclaimer:
        'Catatan jujur: Preset Nada adalah penyesuaian karakter audio/pitch pasca-sintesis (DSP lokal), bukan perubahan emosi asli dari model suara.',
      studioGenerateBtn: 'Hasilkan Suara',
      studioGeneratingBtn: 'Memproses Suara...',
      studioCancelBtn: 'Batalkan',
      studioDownloadingLabel: (percent) =>
        `Mengunduh model suara ke cache browser (${percent}%)...`,
      studioSynthesizingLabel: 'Menghasilkan audio neural di browser...',
      studioEncodingLabel: 'Menyiapkan file audio...',
      studioReadyHeading: 'Hasil Audio Siap Diputar & Diunduh',
      studioDownloadWav: 'Unduh WAV',
      studioDownloadMp3: 'Unduh MP3',
      studioEncodingMp3: 'Mengonversi MP3...',
      studioCachedBadge: 'Tersimpan di Cache',
      studioClearCacheBtn: 'Bersihkan Cache Model',
      studioCacheClearedToast: 'Cache model suara TTS Studio berhasil dibersihkan',
      studioExportWavToast: 'File WAV berhasil dibuat dan diunduh',
      studioExportMp3Toast: 'File MP3 berhasil dikonversi dan diunduh',
      studioRetryBtn: 'Coba Lagi',
      studioCharLimitHint: (max) =>
        `Disarankan maksimal ${max.toLocaleString('id-ID')} karakter per sesi agar proses di browser tetap cepat dan stabil.`,
      studioLicensePrefix: 'Lisensi',
      studioSizePrefix: 'Ukuran model',
      studioIdVoiceNotice:
        'Saat ini Piper menyediakan 1 suara neural Bahasa Indonesia open-source terverifikasi (News TTS). Pilih engine Supertonic 3 (opt-in) bila membutuhkan 10 pilihan suara Wanita & Pria Bahasa Indonesia.',
      engineSelectorLabel: 'Mesin Neural TTS Studio',
      enginePiperName: 'Piper VITS (Ringan · Default)',
      enginePiperDesc: '~63 MB · 22.05 kHz · Cepat & hemat RAM untuk semua perangkat.',
      engineSupertonicName: 'Supertonic 3 (Multi-Suara HD · Opt-In)',
      engineSupertonicDesc: '~380 MB · 44.1 kHz · 5 Wanita & 5 Pria (ID & EN) · Open RAIL-M.',
      supertonicBadge: 'Neural Lokal HD · Supertonic 3 (ONNX WebGPU / WASM)',
      supertonicHonestNotice:
        'Gratis 100% tanpa API berbayar (lisensi Open RAIL-M). Unduhan awal model dasar sekitar ~380 MB sekali saja ke cache browser, lalu perpindahan antar 10 suara hanya mengunduh ~0,3 MB per gaya suara.',
      supertonicMobileWarning:
        'Perhatian perangkat mobile / RAM terbatas: Supertonic 3 membutuhkan unduhan awal ~380 MB dan ~900 MB memori aktif saat berjalan. Untuk kestabilan maksimal di ponsel, gunakan Piper VITS (~63 MB).',
      supertonicSwitchToPiperBtn: 'Gunakan Piper VITS (~63 MB)',
      supertonicVoiceGroupFemale: 'Suara Wanita (5 Terverifikasi)',
      supertonicVoiceGroupMale: 'Suara Pria (5 Terverifikasi)',
      supertonicStepsLabel: 'Kualitas Sintesis (Langkah Denoising)',
      supertonicStepsHint:
        'Lebih banyak langkah menghasilkan detail suara lebih halus tetapi memerlukan waktu proses sedikit lebih lama.',
      supertonicDownloadAndGenerateBtn: 'Unduh Model (~380 MB) & Hasilkan Suara',
      supertonicDownloadingDetail: (loadedMb, totalMb, percent) =>
        `Mengunduh Supertonic 3 (${loadedMb} / ${totalMb} MB · ${percent}%)...`,
      supertonicBaseCachedBadge: 'Model Dasar Tersimpan',
      supertonicStyleSizeNote: 'Gaya suara ~0,3 MB (setelah model dasar ~380 MB)',
      supertonicExpressionLabel: 'Sisipkan Tag Ekspresi (Eksperimental)',
      supertonicExpressionHint:
        'Opsional & best-effort: tag ini dapat membantu jeda napas atau tawa ringan, namun hasilnya bergantung konteks kalimat.',
      supertonicFallbackToPiperBtn: 'Kembali ke Piper VITS (~63 MB)',
      supertonicClearCacheBtn: 'Bersihkan Cache Supertonic 3',
      supertonicCacheClearedToast: 'Cache model Supertonic 3 berhasil dibersihkan',
      narrationStyleLabel: 'Gaya Pembacaan',
      narrationStyleDisclaimer:
        'Preset ini menyesuaikan tempo dan jeda pembacaan. Ekspresi suara tetap bergantung pada model.',
      spokenPreviewToggle: 'Lihat Teks yang Akan Dibacakan',
      spokenPreviewSubtitle:
        'Angka, nominal Rupiah, jam, tanggal, dan singkatan umum dinormalisasi otomatis agar lebih lancar dibacakan. Anda dapat mengedit teks di bawah ini untuk menyesuaikan pelafalan tanpa mengubah naskah asli di atas.',
      spokenPreviewBadgeAuto: 'Normalisasi otomatis aktif',
      spokenPreviewBadgeManual: 'Diedit manual',
      spokenPreviewResetBtn: 'Kembalikan ke Hasil Otomatis',
      spokenPreviewOriginalSafeNote:
        'Naskah asli di atas tetap utuh dan tidak diubah permanen.',
      spokenPreviewChunksLabel: (count) =>
        `Pembagian segmen pembacaan (${count} segmen)`,
      spokenBreakClause: 'Jeda klausa',
      spokenBreakSentence: 'Jeda kalimat',
      spokenBreakParagraph: 'Jeda paragraf',
      spokenBreakEnd: 'Akhir naskah',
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
      exampleFilled: 'Isian contoh berhasil dimuat',
      variablesReset: 'Semua isian dikosongkan kembali',
      sampleApplied: (title) => `Isian contoh "${title}" diterapkan`,
      backToNeutral: 'Kembali ke Instruksi Awal netral',
    },
    smartPrompt: {
      badge: 'Kompleks Smart Prompt · 100% Statis & Deterministik',
      title: 'Kompleks Smart Prompt',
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
      copiedToast: 'Kompleks Smart Prompt berhasil disalin!',
      modeStandardBuilder: 'Prompt Builder',
      modeSmartAnatomy: 'Kompleks Smart Prompt',
      recommendedForComplex: 'Disarankan untuk tugas kompleks multi-tahap',
      optionalForLight: 'Opsional — untuk tugas ringan, Prompt Builder variabel tetap paling cepat.',
      homeCardTitle: 'Kompleks Smart Prompt',
      homeCardDesc:
        'Susun kebutuhan bahasa sehari-hari menjadi prompt terstruktur 6 bagian (ROLE -> OUTPUT) dengan batas STOP agar AI tidak menebak.',
      homeCardCta: 'Buka Kompleks Smart Prompt',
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
      part1Badge: 'Bagian 1',
      part1Heading: 'Ringkasan Pemula (Pahami Dulu Sebelum Mulai)',
      part2Badge: 'Bagian 2',
      part2Heading: 'Panduan Praktik Bertahap',
      showTechDetails: 'Lihat Perintah / Detail Teknis',
      hideTechDetails: 'Sembunyikan Detail Teknis',
      practiceStepsLabel: (count) => `Tahap Praktik (${count} langkah)`,
      finalChecklistLabel: (count) => `Checklist Pemeriksaan Akhir (${count} item)`,
    },
    faq: {
      badge: 'Pusat Bantuan Pemula · 21 Pertanyaan Utama',
      title: 'Pertanyaan yang Sering Diajukan',
      subtitle:
        'Baru mengenal PolaAI atau masih bingung menggunakan AI? Temukan penjelasan sederhana dan panduan praktisnya di sini.',
      searchPlaceholder: 'Cari pertanyaan (mis. Isi Instruksi AI, Agent A, privasi, gratis)...',
      clearSearch: 'Hapus pencarian FAQ',
      resultsCount: (shown, total) => `Menampilkan ${shown} dari ${total} pertanyaan`,
      expandAll: 'Buka Semua',
      collapseAll: 'Tutup Semua',
      diagramBadge: 'Alur Visual Pekerjaan Kompleks',
      diagramTitle: 'Cara Kerja AI Perencana & AI Pelaksana dengan Persetujuan Anda',
      diagramSubtitle:
        'Untuk pekerjaan besar (seperti membuat aplikasi, otomasi, atau video panjang), pisahkan tahap perencanaan dan eksekusi agar Anda tetap memegang kendali penuh.',
      diagramActorUser: 'Anda (Pengguna)',
      diagramActorPlanner: 'AI Perencana (Agent A)',
      diagramActorExecutor: 'AI Pelaksana (Agent B)',
      diagramLoopLabel:
        'Jika rencana belum disetujui di Langkah 3, kembali ke Langkah 2 (AI Perencana) untuk revisi sebelum eksekusi dimulai.',
      tipLabel: 'Tips Praktis',
      emptyTitle: (q) => `Belum ada pertanyaan yang cocok dengan "${q}"`,
      emptyDesc:
        'Coba kata kunci lain yang lebih singkat, atau kirimkan pertanyaan Anda langsung lewat halaman Kritik & Saran.',
      resetSearchBtn: 'Tampilkan Semua FAQ',
      ctaTitle: 'Masih ada pertanyaan atau saran untuk PolaAI?',
      ctaDesc:
        'Kirim kritik, saran panduan baru, laporan masalah, atau pertanyaan lanjutan langsung kepada pengelola PolaAI tanpa perlu login.',
      ctaButton: 'Buka Halaman Kritik & Saran',
      homeStripText: 'Masih bingung cara kerja PolaAI atau punya masukan?',
      homeStripFaqLink: 'Baca FAQ',
      homeStripFeedbackLink: 'Kirim Kritik & Saran',
      guideFooterPrompt: 'Ada istilah yang belum jelas atau menemukan kendala di panduan ini?',
    },
    feedback: {
      badge: 'Masukan Pengguna · Tanpa Login',
      title: 'Bantu PolaAI Jadi Lebih Baik',
      subtitle:
        'Punya ide, menemukan kendala, atau ingin memberikan masukan? Ceritakan kepada kami agar PolaAI semakin mudah digunakan dan bermanfaat.',
      typeLabel: 'Jenis Masukan',
      requiredTag: 'Wajib',
      optionalTag: 'Opsional',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama panggilan atau nama Anda (boleh dikosongkan)',
      emailLabel: 'Email',
      emailPlaceholder: 'nama@email.com (hanya jika ingin mendapat balasan)',
      emailHelper: 'Opsional — diisi hanya jika Anda ingin pengelola PolaAI membalas masukan Anda.',
      messageLabel: 'Pesan',
      messagePlaceholder:
        'Tuliskan kritik, saran, laporan masalah, atau pertanyaan Anda dengan jelas (minimal 10 karakter)...',
      charCounter: (current, max) =>
        `${current.toLocaleString('id-ID')} / ${max.toLocaleString('id-ID')} karakter`,
      consentText:
        'Saya memahami bahwa masukan ini akan dikirim melalui layanan pihak ketiga kepada pengelola PolaAI.',
      privacyNotice:
        'Masukan Anda akan diproses melalui layanan pengiriman formulir pihak ketiga dan diteruskan kepada pengelola PolaAI. Jangan memasukkan password atau informasi rahasia.',
      submitBtn: 'Kirim Masukan',
      submittingBtn: 'Mengirim masukan...',
      loadingNotice:
        'Harap tunggu, masukan Anda sedang dikirim. Jangan menutup atau meninggalkan halaman ini hingga proses selesai.',
      successTitle: 'Masukan Diterima Layanan Pengiriman',
      successBody:
        'Terima kasih! Masukan Anda telah diterima oleh layanan pengiriman. Kami menghargai waktu dan perhatian Anda.',
      sendAnotherBtn: 'Kirim Masukan Lain',
      pendingTitle: 'Aktivasi Email Penerima Masih Menunggu Konfirmasi Pengelola',
      pendingBody:
        'Layanan pengiriman melaporkan alamat email penerima masih menunggu aktivasi dari pengelola PolaAI, sehingga masukan belum dapat dinyatakan terkirim ke kotak masuk. Anda tetap dapat mengirimkannya langsung lewat aplikasi email Anda di bawah ini.',
      errorTitle: 'Masukan Belum Berhasil Dikirim',
      errorBody:
        'Maaf, masukan belum berhasil dikirim. Silakan coba lagi atau gunakan aplikasi email Anda.',
      timeoutBody:
        'Pengiriman memakan waktu terlalu lama (timeout 20 detik). Periksa koneksi internet Anda lalu coba kirim lagi, atau gunakan tombol aplikasi email di bawah ini.',
      retryBtn: 'Coba Kirim Lagi',
      openEmailAppBtn: 'Buka Aplikasi Email',
      emailAppHint:
        'Tombol ini hanya membuka draf pesan di aplikasi email perangkat Anda — pastikan Anda menekan tombol Kirim (Send) di aplikasi email tersebut.',
      faqHelperText: 'Mencari jawaban cepat tentang cara kerja PolaAI?',
      faqHelperLink: 'Lihat Halaman FAQ',
    },
  },
  en: {
    brandSubtitle: 'AI Workflow Playbook',
    nav: {
      home: 'Home',
      exploreGuides: 'Browse Guides',
      cheatPoint: 'AI Shortcuts',
      cheatPointTitle: 'AI Shortcuts',
      cheatPointBadge: 'Visual & Text',
      smartPrompt: 'AI Instruction Builder',
      smartPromptTitle: 'AI Instruction Builder',
      smartPromptBadge: '6 Parts',
      pustakaPraktis: 'Learn AI',
      pustakaTitle: 'Tutorials & References',
      pustakaBadge: '6 Guides · 19 Repos',
      utilitiesGroup: 'Tools',
      playbookCategories: 'Browse Guides (5 Pillars)',
      resourcesAndSupport: 'Help & Support',
      digitalProducts: 'Digital Products',
      freeBadge: 'Free',
      faq: 'FAQ',
      feedback: 'Feedback',
      supportPolaAi: 'Donate',
      comingSoon: 'Coming Soon',
      expandSidebar: 'Expand sidebar',
      collapseSidebar: 'Collapse sidebar',
      closeNav: 'Close navigation menu',
      openNav: 'Open navigation menu',
      languageLabel: 'Display Language',
      footerVersion: 'PolaAI v2.0 · 100% Free',
    },
    topBar: {
      searchPlaceholder: 'Search goals (e.g. promo poster, edit photo, /WORMSVIEW)...',
      noResults: (q) => `No results found for "${q}"`,
      searchHint:
        'Try goal phrases like "promo poster", "edit photo", "build app", "financial report", "animated video", or /GOLDENHOUR.',
      resultsFound: (count) => `Found ${count} results`,
      clearSearch: 'Clear search query',
      closeSearch: 'Close',
      openSearch: 'Open global search',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      shortcutBadge: 'AI Shortcut',
      suggestedGoalsLabel: 'Quick goal searches:',
      groupGuides: 'Work Guides',
      groupPrompts: 'AI Instructions',
      groupTutorials: 'Learning Materials',
      groupRepos: 'Tool References',
      groupShortcuts: 'AI Shortcuts',
      groupUtilities: 'Tools',
    },
    home: {
      kicker: (subs, guides, prompts) =>
        `${subs} Sub-Categories · ${guides} Guides · ${prompts} AI Master Prompts`,
      heroTitle: 'Learn to work with AI, step by step.',
      heroSubtitle:
        'Find a guide for your goal, follow the workflow, prepare your instruction, then run it in your chosen AI tool.',
      heroClarifier:
        'PolaAI helps you prepare and understand the work. AI execution runs in external AI apps.',
      heroPrimaryCta: 'Find a Guide',
      heroSecondaryCta: 'How Does It Work?',
      howItWorksTitle: 'How PolaAI Works in 3 Simple Steps',
      howItWorksStep1Title: '1. Choose your goal',
      howItWorksStep1Desc: 'Pick a practical workflow for posters, photo edits, Excel sheets, animated videos, or building apps.',
      howItWorksStep2Title: '2. Follow the flow & fill details',
      howItWorksStep2Desc: 'Fill a few short fields with your own project context, then copy the structured prompt from PolaAI.',
      howItWorksStep3Title: '3. Paste in external AI & review',
      howItWorksStep3Desc: 'Open ChatGPT, Gemini, Claude, or the recommended AI tool, paste your prompt, and inspect the result.',
      startWhereTitle: 'Where would you like to start?',
      startPath1Title: 'I am new to AI.',
      startPath1Desc: 'Start with beginner-friendly tutorials that explain terms, setup, and your first practice step clearly.',
      startPath1Cta: 'Browse Beginner Tutorials',
      startPath2Title: 'I want to finish a real task.',
      startPath2Desc: 'Jump straight into 1 of 5 work pillars (Visuals, Marketing, Decks, Apps, or Office & Finance).',
      startPath2Cta: 'Explore 5 Playbook Pillars',
      startPath3Title: 'I want to write better AI instructions.',
      startPath3Desc: 'Turn plain-language goals into a structured 6-part prompt so AI asks instead of guessing.',
      startPath3Cta: 'Open Instruction Builder',
      quickGoalsLabel: 'Or jump straight to a goal:',
      pillarsHeading: 'Explore 5 AI Playbook Pillars',
      secondaryToolsHeading: 'Additional PolaAI Tools & Collections',
      cheatBannerBadge: 'Visual (14) & Everyday Text (416)',
      cheatBannerTitle: 'AI Shortcuts (Visual & Text)',
      cheatBannerDesc:
        'Browse 14 AI photo/visual shortcuts (/WORMSVIEW, /GOLDENHOUR, /UPSCALE) plus 416 everyday text & work shortcuts (TLDR, ELI5, RISKMAP, /debug) ready to copy.',
      cheatBannerCta: 'Open AI Shortcuts',
      roleFilterLabel: 'Filter by Role / Profession',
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
      kickoffBadge: 'Initial Instruction',
      supplementaryBadge: 'Additional Instruction',
      backHome: 'Back to Home',
      comingSoonHeading: 'Coming Soon — Content Under Curation',
      comingSoonBody: (title) =>
        `Workflow guides and AI instructions for ${title} are being curated directly from Owner-tested materials so everything is practical and accurate.`,
      principlesHeading: 'Key Principles & Notes for This Topic',
    },
    guide: {
      tabWorkflow: 'Workflow',
      tabPrompt: 'Fill AI Instruction',
      tabCautions: 'Review & Check',
      difficultyPrefix: 'Level',
      estimatePrefix: 'Est.',
      copyLink: 'Copy Link',
      linkCopied: 'Link Copied',
      linkCopiedToast: 'Direct guide link copied to clipboard',
      linkManualToast: 'Copy the direct link from your browser address bar',
      samplePreviewLabel: 'Output Example:',
      toolFlowHeading: 'Tool & Role Flow',
      samplesCount: (count) => `${count} examples`,
      promptsCount: (count) => `${count} instructions`,
    },
    workflow: {
      choosePathway: 'Choose Workflow Pathway',
      diagramTitle: 'Workflow Map',
      diagramSubtitle: 'Follow the flow from left to right (or top to bottom on mobile)',
      roleLegendTitle: 'Plain-Language Role Guide',
      roleYou: 'You (Project Owner)',
      roleYouDesc: 'Set the goal, review the plan, and approve before final execution.',
      roleAgentA: 'AI Planner (Agent A)',
      roleAgentADesc: 'Drafts the plan, structure, and ready-to-paste execution instructions.',
      roleAgentB: 'AI Executor (Agent B)',
      roleAgentBDesc: 'Produces the final output following the plan you approved.',
      stepsHeading: 'Step-by-Step Instructions',
      progressPrefix: 'Progress:',
      stepsDone: (done, total) => `${done}/${total} steps completed`,
      reset: 'Reset',
      stepDone: 'Done',
      markDone: 'Mark Done',
      practicalTip: 'Practical Tip:',
      openPromptCta: 'Next: Fill AI Instruction',
      openPromptHint: 'Ready to practice? Open Fill AI Instruction to enter your project details and copy the instruction.',
      stepPrefix: 'Step',
    },
    promptBuilder: {
      kickoffBadge: 'Initial Instruction',
      supplementaryBadge: 'Additional Instruction',
      promptsAvailable: (count) => `${count} instructions available`,
      catalogHeading: 'Instruction Choices',
      filterPlaceholder: 'Search instructions by title or /CODE...',
      noFilterMatch: (q) => `No instructions matched "${q}".`,
      sampleModeActive: 'Example Inputs Active:',
      sampleModeLoading: 'loaded from example',
      backToNeutralKickoff: 'Return to Initial Instruction',
      customizeHeading: 'Information to Fill',
      customizeHint:
        'Fields start intentionally empty so sample values never leak into your work — check the hint inside each field or click Use Example Inputs to preview.',
      fillExample: 'Use Example Inputs',
      resetVariables: 'Clear Inputs',
      filledBadge: 'Filled',
      previewHeading: 'Instruction Preview',
      varsFilledSummary: (filled, total) =>
        `${filled} of ${total} fields filled`,
      copied: 'Instruction Copied!',
      copyPrompt: 'Copy Instruction',
      unfilledWarning: (remaining) =>
        `${remaining} [...] field(s) are still empty. If copied as-is, AI output may be generic unless you replace [...] or complete those details inside your external AI app.`,
      clipboardError:
        'Could not access clipboard automatically. Please copy the text manually.',
      shortcutTag: (code) => `Shortcut ${code}`,
    },
    cautions: {
      heading: 'How to Review Output & Things to Watch',
      notesCount: (count) => `${count} key notes`,
      introPrefix:
        'Understand AI model limitations, required tools/accounts, and what to check in',
      introSuffix: 'so your final output stays accurate and reliable.',
      categoryLabels: {
        'batasan-ai': 'AI Limitations',
        'akun-tool': 'Tools & Accounts',
        'jebakan-umum': 'Common Pitfalls',
      },
    },
    inspector: {
      chooseSample: (count) => `Choose Example (${count})`,
      expand: 'Expand',
      useExamplePrompt: 'Use Example Inputs',
      useExampleHint:
        'Optional — selecting an example never overwrites the Initial Instruction automatically.',
      focusHeading: 'Workflow & AI Instruction Focus',
      zeroSampleNote:
        'This guide focuses on operational steps and AI instructions without fabricated visual examples. Open Fill AI Instruction to customize it for your project.',
      toolSummaryHeading: 'Tools & Roles Summary',
      promptCatalogLabel: 'Instruction Choices',
      promptsReady: (count) => `${count} ready-to-use instructions`,
      outcomesHeading: 'Guide Outputs',
      panelSamples: 'Output Examples',
      panelContext: 'Guide Context',
      collapsedSamples: 'EXAMPLES',
      collapsedContext: 'CONTEXT',
    },
    video: {
      ratioPrefix: 'Aspect',
      watchOnYoutube: 'Watch on YouTube',
      openInGoogleDrive: 'Open in Google Drive',
      googleDriveNote:
        'External reference video hosted on Google Drive by the Owner; not generated inside PolaAI. If the embedded preview does not load, open the original file in Google Drive.',
      googleDriveInvalidFallback:
        'Google Drive preview link is invalid or not allowlisted.',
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
      'external-reference': 'External Reference Video',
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
      shortPromptLabel: 'Ready-to-Use Short Instruction',
      howToUseLabel: 'Quick Steps',
      copyShortPromptBtn: 'Copy Short Instruction',
      shortPromptCopiedBtn: 'Copied!',
      previewPromptBtn: 'Preview Full Prompt',
      hidePromptBtn: 'Hide Preview',
      usePromptBtn: 'Open Full Instruction',
      noResults: (q) => `No shortcuts matched "${q}".`,
      countLabel: (shown, total) => `Showing ${shown} of ${total} shortcuts`,
      quickGuideTitle: 'How to Use Visual Shortcuts (6 Simple Steps)',
      quickGuideSteps: [
        'Pick the photo effect you want from the cards below',
        'Click "Copy Short Instruction" (or "Open Full Instruction" for custom variables)',
        'Open ChatGPT, Gemini, or your preferred external AI photo tool',
        'Upload your original photo (except /HANDWRITER which only needs text)',
        'Paste the copied instruction and tweak any small detail if needed',
        'Run in your external AI tool and check faces, text, and proportions',
      ],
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
    ttsStudio: {
      modeFastTitle: 'Quick TTS',
      modeFastDesc: 'Instant playback via built-in browser voices (Web Speech API). No downloads.',
      modeStudioTitle: 'TTS Studio',
      modeStudioDesc: 'Local neural voices (Piper & Supertonic 3 in-browser) + WAV & MP3 export.',
      fastLangFilterLabel: 'Filter Device Voices by Language',
      fastFilterAll: 'All',
      fastFilterId: 'Indonesian',
      fastFilterEn: 'English',
      fastFilterOther: 'Other',
      fastHonestNotice:
        'Voices shown in Quick TTS depend strictly on the speech packs installed in your OS and browser. Switch to TTS Studio for consistent local neural voices with real WAV and MP3 downloads.',
      fastNoVoices:
        'No browser voices matched this language filter. Choose "All" or switch to TTS Studio.',
      studioBadge: 'Local Browser Neural TTS · Piper VITS + ONNX WASM',
      studioHonestNotice:
        'All speech synthesis and WAV/MP3 encoding run 100% locally in your browser with zero paid APIs. The first time you pick a voice, your browser downloads its neural model (~63 MB) once and caches it locally.',
      studioTextLangLabel: 'Script Language',
      studioVoiceLabel: 'Choose Neural Voice',
      studioSpeedLabel: 'Speech Speed (Neural)',
      studioToneLabel: 'Tone Preset (estimated)',
      studioToneDisclaimer:
        'Honest note: Tone Presets apply lightweight local post-synthesis DSP shaping (pitch/EQ), not native emotional speech synthesis from the neural model.',
      studioGenerateBtn: 'Generate Voice',
      studioGeneratingBtn: 'Synthesizing Audio...',
      studioCancelBtn: 'Cancel',
      studioDownloadingLabel: (percent) =>
        `Downloading voice model to browser cache (${percent}%)...`,
      studioSynthesizingLabel: 'Synthesizing neural audio locally...',
      studioEncodingLabel: 'Preparing audio file...',
      studioReadyHeading: 'Generated Audio Ready to Play & Export',
      studioDownloadWav: 'Download WAV',
      studioDownloadMp3: 'Download MP3',
      studioEncodingMp3: 'Encoding MP3...',
      studioCachedBadge: 'Cached Locally',
      studioClearCacheBtn: 'Clear Model Cache',
      studioCacheClearedToast: 'TTS Studio voice model cache cleared',
      studioExportWavToast: 'WAV file generated and downloaded',
      studioExportMp3Toast: 'MP3 file encoded and downloaded',
      studioRetryBtn: 'Try Again',
      studioCharLimitHint: (max) =>
        `Recommended limit is ${max.toLocaleString('en-US')} characters per run to keep in-browser synthesis fast and responsive.`,
      studioLicensePrefix: 'License',
      studioSizePrefix: 'Model size',
      studioIdVoiceNotice:
        'Piper currently includes 1 verified open-source Indonesian neural voice (News TTS). Switch to the opt-in Supertonic 3 engine for 10 verified Female & Male Indonesian voices.',
      engineSelectorLabel: 'TTS Studio Neural Engine',
      enginePiperName: 'Piper VITS (Lightweight · Default)',
      enginePiperDesc: '~63 MB · 22.05 kHz · Fast & memory-friendly on all devices.',
      engineSupertonicName: 'Supertonic 3 (Multi-Voice HD · Opt-In)',
      engineSupertonicDesc: '~380 MB · 44.1 kHz · 5 Female & 5 Male (ID & EN) · Open RAIL-M.',
      supertonicBadge: 'Local HD Neural TTS · Supertonic 3 (ONNX WebGPU / WASM)',
      supertonicHonestNotice:
        '100% free with zero paid APIs (Open RAIL-M license). First-time base download is ~380 MB cached locally in your browser; switching among all 10 voices only downloads ~0.3 MB per style.',
      supertonicMobileWarning:
        'Mobile / limited-RAM notice: Supertonic 3 requires an initial ~380 MB download and ~900 MB active runtime memory. For maximum stability on phones, use Piper VITS (~63 MB).',
      supertonicSwitchToPiperBtn: 'Switch to Piper VITS (~63 MB)',
      supertonicVoiceGroupFemale: 'Female Voices (5 Verified)',
      supertonicVoiceGroupMale: 'Male Voices (5 Verified)',
      supertonicStepsLabel: 'Synthesis Quality (Denoising Steps)',
      supertonicStepsHint:
        'Higher step counts refine voice detail further at the cost of slightly longer browser synthesis time.',
      supertonicDownloadAndGenerateBtn: 'Download Model (~380 MB) & Generate',
      supertonicDownloadingDetail: (loadedMb, totalMb, percent) =>
        `Downloading Supertonic 3 (${loadedMb} / ${totalMb} MB · ${percent}%)...`,
      supertonicBaseCachedBadge: 'Base Model Cached',
      supertonicStyleSizeNote: 'Voice style ~0.3 MB (after ~380 MB base model)',
      supertonicExpressionLabel: 'Insert Expression Tag (Experimental)',
      supertonicExpressionHint:
        'Optional & best-effort: inline tags may add subtle laughter or breath cues depending on sentence phrasing.',
      supertonicFallbackToPiperBtn: 'Fallback to Piper VITS (~63 MB)',
      supertonicClearCacheBtn: 'Clear Supertonic 3 Cache',
      supertonicCacheClearedToast: 'Supertonic 3 local model cache cleared',
      narrationStyleLabel: 'Reading Style',
      narrationStyleDisclaimer:
        'This preset adjusts reading tempo and pause spacing. Vocal expression still depends on the model.',
      spokenPreviewToggle: 'Preview Text to Be Spoken',
      spokenPreviewSubtitle:
        'Indonesian numbers, Rupiah amounts, clock times, dates, and common abbreviations are normalized automatically for smoother reading. You can fine-tune pronunciation below without modifying your original script above.',
      spokenPreviewBadgeAuto: 'Auto-normalization active',
      spokenPreviewBadgeManual: 'Manually edited',
      spokenPreviewResetBtn: 'Reset to Auto-Normalized',
      spokenPreviewOriginalSafeNote:
        'Your original script above stays intact and is never altered permanently.',
      spokenPreviewChunksLabel: (count) =>
        `Spoken segment breakdown (${count} ${count === 1 ? 'segment' : 'segments'})`,
      spokenBreakClause: 'Clause pause',
      spokenBreakSentence: 'Sentence pause',
      spokenBreakParagraph: 'Paragraph pause',
      spokenBreakEnd: 'End of script',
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
      exampleFilled: 'Example inputs filled in',
      variablesReset: 'All inputs cleared',
      sampleApplied: (title) => `Example inputs from "${title}" applied`,
      backToNeutral: 'Returned to neutral Initial Instruction',
    },
    smartPrompt: {
      badge: 'Complex Smart Prompt · 100% Static & Deterministic',
      title: 'Complex Smart Prompt',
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
      copiedToast: 'Complex Smart Prompt copied to clipboard!',
      modeStandardBuilder: 'Prompt Builder',
      modeSmartAnatomy: 'Complex Smart Prompt',
      recommendedForComplex: 'Recommended for complex multi-stage tasks',
      optionalForLight: 'Optional — for quick tasks, the variable Prompt Builder remains fastest.',
      homeCardTitle: 'Complex Smart Prompt',
      homeCardDesc:
        'Transform plain goals into an inspectable 6-part prompt (ROLE -> OUTPUT) with a STOP gate so AI asks before guessing.',
      homeCardCta: 'Open Complex Smart Prompt',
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
      part1Badge: 'Part 1',
      part1Heading: 'Beginner Summary (Understand Before Starting)',
      part2Badge: 'Part 2',
      part2Heading: 'Step-by-Step Practical Guide',
      showTechDetails: 'Show Command / Technical Details',
      hideTechDetails: 'Hide Technical Details',
      practiceStepsLabel: (count) => `Practice Stages (${count} steps)`,
      finalChecklistLabel: (count) => `Final Verification Checklist (${count} items)`,
    },
    faq: {
      badge: 'Beginner Help Center · 21 Key Questions',
      title: 'Frequently Asked Questions',
      subtitle:
        'New to PolaAI or still unsure how to work with AI? Find plain-language answers and practical guidance here.',
      searchPlaceholder: 'Search questions (e.g. Fill AI Instruction, Agent A, privacy, free)...',
      clearSearch: 'Clear FAQ search',
      resultsCount: (shown, total) => `Showing ${shown} of ${total} questions`,
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      diagramBadge: 'Complex Workflow Visual',
      diagramTitle: 'How Planner AI & Executor AI Work With Your Approval',
      diagramSubtitle:
        'For complex work (such as building apps, automations, or multi-scene videos), separate planning from execution so you always stay in control.',
      diagramActorUser: 'You (User)',
      diagramActorPlanner: 'Planner AI (Agent A)',
      diagramActorExecutor: 'Executor AI (Agent B)',
      diagramLoopLabel:
        'If the plan is not approved at Step 3, loop back to Step 2 (Planner AI) to refine the plan before execution begins.',
      tipLabel: 'Practical Tip',
      emptyTitle: (q) => `No questions matched "${q}"`,
      emptyDesc:
        'Try a shorter keyword, or send your question directly through the Feedback & Suggestions page.',
      resetSearchBtn: 'Show All FAQs',
      ctaTitle: 'Still have a question or suggestion for PolaAI?',
      ctaDesc:
        'Share a critique, suggest a new guide, report a bug, or ask a follow-up question directly—no login required.',
      ctaButton: 'Open Feedback & Suggestions',
      homeStripText: 'Still unsure how PolaAI works or have feedback?',
      homeStripFaqLink: 'Read FAQ',
      homeStripFeedbackLink: 'Send Feedback',
      guideFooterPrompt: 'Unsure about an AI term or spotted an issue in this guide?',
    },
    feedback: {
      badge: 'User Feedback · No Login Required',
      title: 'Help Make PolaAI Better',
      subtitle:
        'Have an idea, spotted an issue, or want to share feedback? Tell us so we can make PolaAI clearer and more useful.',
      typeLabel: 'Feedback Type',
      requiredTag: 'Required',
      optionalTag: 'Optional',
      nameLabel: 'Name',
      namePlaceholder: 'Your name or nickname (optional)',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com (only if you want a reply)',
      emailHelper: 'Optional — provide only if you would like the PolaAI maintainer to reply.',
      messageLabel: 'Message',
      messagePlaceholder:
        'Describe your critique, suggestion, bug report, or question clearly (minimum 10 characters)...',
      charCounter: (current, max) =>
        `${current.toLocaleString('en-US')} / ${max.toLocaleString('en-US')} characters`,
      consentText:
        'I understand that this feedback will be sent through a third-party form delivery service to the PolaAI maintainer.',
      privacyNotice:
        'Your feedback will be processed by a third-party form delivery service and forwarded to the PolaAI maintainer. Do not enter passwords or confidential information.',
      submitBtn: 'Send Feedback',
      submittingBtn: 'Sending feedback...',
      loadingNotice:
        'Please wait while your feedback is being submitted. Do not close or leave this page until the process is complete.',
      successTitle: 'Feedback Accepted by Delivery Service',
      successBody:
        'Thank you! Your feedback has been accepted by the delivery service. We appreciate your time and input.',
      sendAnotherBtn: 'Send Another Message',
      pendingTitle: 'Recipient Email Activation Still Pending',
      pendingBody:
        'The form delivery service reported that the recipient email still awaits owner activation, so inbox delivery cannot be confirmed yet. You can still send your message directly using your email app below.',
      errorTitle: 'Could Not Send Feedback',
      errorBody:
        'Sorry, your feedback could not be sent right now. Please try again or use your email app.',
      timeoutBody:
        'Submission timed out after 20 seconds. Check your internet connection and try again, or use the email app button below.',
      retryBtn: 'Try Sending Again',
      openEmailAppBtn: 'Open Email App',
      emailAppHint:
        'This button only opens a pre-filled draft in your email app — be sure to click Send inside your email app to deliver it.',
      faqHelperText: 'Looking for a quick answer about how PolaAI works?',
      faqHelperLink: 'Browse the FAQ',
    },
  },
};
