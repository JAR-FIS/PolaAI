import type {
  BilingualText,
  ClaudeSkillRepoItem,
  PustakaRepo,
  PustakaRepoCategory,
  PustakaTutorial,
  RemotionComponentItem,
  SkillArtifactKind,
} from '../types/playbook';

/**
 * Single source of truth for PolaAI v1.4 — Pustaka Praktis.
 * Derived strictly from the 3 approved Owner source documents:
 * 1. panduan-motion-graphics-ai-claude-dan-antigravity.pdf
 * 2. Repo_Github_yang_powerfull.pdf
 * 3. panduan-claude-code-skill-dan-otomasi-n8n.pdf
 *
 * Honesty & Verification Rules:
 * - Zero fabricated tutorials, URLs, sample outputs, or unverified metrics/star counts.
 * - All 27 external GitHub URLs were live-verified (HTTP 200 OK).
 * - Verified Remotion official CLI commands (`npx create-video@latest --skills`,
 *   `npx remotion skills add`, `npx skills add remotion-dev/skills`) replace
 *   the non-existent npm package `@remotion/skills`.
 * - Cheat Sheet does NOT duplicate the 14 Cheat Point GPT shortcuts; it links
 *   directly to the existing `#/cheat-point` route.
 */

export const PUSTAKA_REPO_CATEGORIES: {
  id: PustakaRepoCategory;
  label: BilingualText;
}[] = [
  { id: 'ai-coding', label: { id: 'AI & Coding', en: 'AI & Coding' } },
  { id: 'video-audio', label: { id: 'Video & Audio', en: 'Video & Audio' } },
  { id: 'produktivitas', label: { id: 'Produktivitas', en: 'Productivity' } },
  { id: 'transfer-file', label: { id: 'Transfer File', en: 'File Transfer' } },
  { id: 'deployment', label: { id: 'Deployment', en: 'Deployment' } },
  { id: 'security', label: { id: 'Security', en: 'Security' } },
];

export const SKILL_CONCEPT_EXPLAINER: {
  kind: SkillArtifactKind;
  title: BilingualText;
  meaning: BilingualText;
  example: BilingualText;
}[] = [
  {
    kind: 'skill',
    title: { id: 'Agent Skill (Instruksi / Pola Kerja)', en: 'Agent Skill (Instruction / Workflow Rule)' },
    meaning: {
      id: 'Sekumpulan file panduan/aturan (biasanya Markdown) yang dibaca AI Coding Agent agar mengikuti standar kerja tertentu secara konsisten.',
      en: 'A set of guidance/rule files (usually Markdown) read by an AI coding agent so it follows specific conventions consistently.',
    },
    example: {
      id: 'Contoh: Remotion Official Agent Skill, Humanizer, UI/UX Pro Max.',
      en: 'Example: Remotion Official Agent Skill, Humanizer, UI/UX Pro Max.',
    },
  },
  {
    kind: 'plugin',
    title: { id: 'Plugin / MCP Server (Konektor Tool)', en: 'Plugin / MCP Server (Tool Connector)' },
    meaning: {
      id: 'Ekstensi atau jembatan (seperti Model Context Protocol / MCP) yang memberi AI akses terkontrol ke dokumentasi, sistem, atau API tertentu.',
      en: 'An extension or bridge (such as Model Context Protocol / MCP) that gives an AI controlled access to documentation, tools, or APIs.',
    },
    example: {
      id: 'Contoh: n8n-MCP, Claude-Mem (perlu konfigurasi lokal sesuai dokumentasi repo).',
      en: 'Example: n8n-MCP, Claude-Mem (requires local setup per repository docs).',
    },
  },
  {
    kind: 'library',
    title: { id: 'Library / Paket Kode (npm)', en: 'Library / Code Package (npm)' },
    meaning: {
      id: 'Paket kode siap pakai yang dipasang ke proyek (misalnya lewat npm) untuk menambah fitur teknis langsung di aplikasi atau video.',
      en: 'Installable code package (e.g. via npm) that adds concrete technical features directly inside your project.',
    },
    example: {
      id: 'Contoh: @remotion/captions, @remotion/media-utils, @remotion/paths, @remotion/google-fonts.',
      en: 'Example: @remotion/captions, @remotion/media-utils, @remotion/paths, @remotion/google-fonts.',
    },
  },
  {
    kind: 'repository',
    title: { id: 'Repository GitHub (Sumber Kode / Aplikasi)', en: 'GitHub Repository (Source Code / App)' },
    meaning: {
      id: 'Gudang kode di GitHub yang bisa berisi aplikasi utuh, template proyek, skrip CLI, atau koleksi skill. Selalu cek README dan lisensinya sebelum memasang.',
      en: 'A GitHub code repository that may host a full app, project template, CLI script, or skill collection. Always check its README and license before installing.',
    },
    example: {
      id: 'Contoh: Prompt Master (Promaster), Ponytail, REA, OpenCut, LocalSend.',
      en: 'Example: Prompt Master (Promaster), Ponytail, REA, OpenCut, LocalSend.',
    },
  },
];

/**
 * 19 GitHub Repositories from Owner Document: "Repo Github yang powerfull"
 * Exact verified Owner URLs (all 19 verified HTTP 200 OK).
 * Single source of truth — zero duplicates.
 */
export const PUSTAKA_REPOSITORIES: PustakaRepo[] = [
  {
    id: 'opencut',
    name: 'OpenCut',
    category: 'video-audio',
    summary: {
      id: 'Editor video berbasis web dan open-source yang dikembangkan sebagai alternatif modern untuk penyuntingan video ringan.',
      en: 'Open-source web-based video editor developed as a modern lightweight video editing alternative.',
    },
    primaryUseCase: {
      id: 'Memotong klip, menyusun timeline video sederhana, dan eksperimen editing berbasis browser.',
      en: 'Trimming clips, assembling simple video timelines, and browser-based video editing.',
    },
    requirements: {
      id: 'Browser modern atau instalasi lokal sesuai petunjuk README GitHub.',
      en: 'Modern browser or local setup following the GitHub README instructions.',
    },
    url: 'https://github.com/opencut-app/opencut',
    verificationNote: {
      id: 'Cek status rilis, lisensi, dan ketersediaan fitur ekspor terbaru di halaman repo resmi.',
      en: 'Check current release status, license, and export capabilities on the official repo.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'video-motion-graphic',
        label: { id: 'Buka Playbook Motion Graphic', en: 'Open Motion Graphic Playbook' },
      },
    ],
    keywords: ['video', 'editor', 'capcut', 'timeline', 'open source', 'opencut'],
  },
  {
    id: 'localsend',
    name: 'LocalSend',
    category: 'transfer-file',
    summary: {
      id: 'Aplikasi kirim file dan teks antar perangkat (HP, laptop, PC) lewat jaringan Wi-Fi lokal tanpa perlu mengunggah ke cloud.',
      en: 'Cross-platform app for sharing files and text across phones and computers over local Wi-Fi without cloud uploads.',
    },
    primaryUseCase: {
      id: 'Memindahkan aset foto, video mentah, atau dokumen proyek cepat antara Android, iPhone, Windows, dan macOS.',
      en: 'Moving raw photos, video clips, or project files quickly across Android, iOS, Windows, and macOS.',
    },
    requirements: {
      id: 'Aplikasi terpasang di perangkat pengirim & penerima dalam jaringan Wi-Fi yang sama.',
      en: 'App installed on both sender and receiver devices connected to the same local Wi-Fi.',
    },
    url: 'https://github.com/localsend/localsend',
    verificationNote: {
      id: 'Cek installer resmi, lisensi, dan versi OS yang didukung pada halaman Releases GitHub.',
      en: 'Verify official installers, license, and supported OS versions on GitHub Releases.',
    },
    keywords: ['transfer', 'file', 'airdrop', 'wifi', 'lokal', 'localsend'],
  },
  {
    id: 'stirling-pdf',
    name: 'Stirling-PDF',
    category: 'produktivitas',
    summary: {
      id: 'Aplikasi web utilitas PDF self-hosted untuk menggabungkan, memisah, mengompres, memutar, dan mengonversi dokumen PDF.',
      en: 'Self-hosted web utility suite for merging, splitting, compressing, rotating, and converting PDF files.',
    },
    primaryUseCase: {
      id: 'Mengolah dokumen PDF tim atau dokumen sensitif secara mandiri di komputer/server sendiri.',
      en: 'Processing team or sensitive PDF documents privately on your own machine or server.',
    },
    requirements: {
      id: 'Docker atau Java/instalasi desktop sesuai dokumentasi resmi repo.',
      en: 'Docker or Java/desktop setup following the official repository documentation.',
    },
    url: 'https://github.com/Stirling-Tools/stirling-pdf',
    verificationNote: {
      id: 'Cek lisensi dan perbedaan versi gratis/enterprise pada README resmi sebelum dipakai di kantor.',
      en: 'Check license and community vs enterprise tiers on the official README before workplace use.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'tugas-harian-excel',
        label: { id: 'Buka Playbook Tugas Harian & Excel', en: 'Open Daily Tasks & Excel Playbook' },
      },
    ],
    keywords: ['pdf', 'dokumen', 'gabung', 'kompres', 'stirling', 'stirling-pdf'],
  },
  {
    id: 'cap',
    name: 'Cap',
    category: 'video-audio',
    summary: {
      id: 'Alat rekam layar dan kamera yang dibuat sebagai alternatif open-source untuk membuat video demo atau penjelasan cepat.',
      en: 'Screen and camera recording tool built as an open-source alternative for quick demos and walkthroughs.',
    },
    primaryUseCase: {
      id: 'Merekam tutorial layar, demo aplikasi, atau laporan progres tim dalam bentuk video.',
      en: 'Recording screen tutorials, app demos, or team progress walkthrough videos.',
    },
    requirements: {
      id: 'Aplikasi desktop (macOS/Windows sesuai dukungan rilis) dan izin rekam layar/mikrofon.',
      en: 'Desktop app (macOS/Windows per release support) with screen and microphone permissions.',
    },
    url: 'https://github.com/capsoftware/cap',
    verificationNote: {
      id: 'Cek fitur lokal vs layanan cloud opsional serta syarat paket pada halaman repo resmi.',
      en: 'Check local mode vs optional cloud hosting features and pricing terms on the official repo.',
    },
    keywords: ['screen recorder', 'rekam layar', 'loom', 'demo', 'video', 'cap'],
  },
  {
    id: 'jan',
    name: 'Jan',
    category: 'ai-coding',
    summary: {
      id: 'Aplikasi desktop untuk menjalankan dan mengelola model AI secara lokal di komputer sendiri maupun terhubung ke API eksternal.',
      en: 'Desktop application for running and managing local AI models on your computer or connecting external APIs.',
    },
    primaryUseCase: {
      id: 'Bereksperimen dengan model AI lokal (dengan memperhatikan kapasitas RAM/GPU perangkat) untuk privasi catatan.',
      en: 'Experimenting with local AI models (depending on your RAM/GPU hardware) for private drafting.',
    },
    requirements: {
      id: 'Komputer Windows/macOS/Linux; model AI lokal membutuhkan ruang penyimpanan dan RAM/GPU memadai.',
      en: 'Windows/macOS/Linux computer; local AI models require sufficient disk space and RAM/GPU.',
    },
    url: 'https://github.com/janhq/jan',
    verificationNote: {
      id: 'Performa offline sangat bergantung pada spesifikasi perangkat dan model yang diunduh. Cek README repo.',
      en: 'Offline speed depends heavily on device hardware and downloaded model size. Check repo README.',
    },
    keywords: ['ai lokal', 'llm', 'offline', 'chat ai', 'desktop', 'jan'],
  },
  {
    id: 'upscayl',
    name: 'Upscayl',
    category: 'video-audio',
    summary: {
      id: 'Aplikasi desktop peningkatan resolusi (upscaling) gambar berbasis AI untuk memperjelas foto beresolusi rendah.',
      en: 'Desktop AI image upscaler designed to sharpen and enlarge low-resolution images locally.',
    },
    primaryUseCase: {
      id: 'Meningkatkan ketajaman foto produk, gambar dokumentasi, atau aset desain sebelum dipakai di presentasi/poster.',
      en: 'Enhancing product photos, reference images, or visual assets before placing them in decks or posters.',
    },
    requirements: {
      id: 'Komputer desktop dengan GPU yang mendukung Vulkan (cek syarat hardware di dokumentasi resmi).',
      en: 'Desktop computer with a Vulkan-compatible GPU (check hardware requirements in official docs).',
    },
    url: 'https://github.com/upscayl/upscayl',
    verificationNote: {
      id: 'Cek syarat GPU/Vulkan, lisensi, dan perbedaan aplikasi desktop vs versi cloud di halaman repo.',
      en: 'Verify GPU/Vulkan requirements, license, and desktop vs cloud version differences on the repo.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'upgrade-photo',
        label: { id: 'Buka Playbook Upgrade Photo', en: 'Open Upgrade Photo Playbook' },
      },
      {
        type: 'cheat-point',
        label: { id: 'Lihat /UPSCALE di Cheat Point GPT', en: 'View /UPSCALE in Cheat Point GPT' },
      },
    ],
    keywords: ['upscale', 'foto', 'resolusi', 'tajam', 'hd', 'gambar', 'upscayl'],
  },
  {
    id: 'buzz',
    name: 'Buzz',
    category: 'video-audio',
    summary: {
      id: 'Aplikasi desktop untuk mentranskrip dan menerjemahkan rekaman audio/video menjadi teks menggunakan model Whisper di perangkat Anda.',
      en: 'Desktop tool to transcribe and translate audio/video files into text using Whisper models on your device.',
    },
    primaryUseCase: {
      id: 'Mengubah rekaman rapat, wawancara, atau podcast menjadi teks draf dan file subtitle.',
      en: 'Converting meeting recordings, interviews, or podcasts into draft transcripts and subtitles.',
    },
    requirements: {
      id: 'Komputer desktop; unduhan file model Whisper dibutuhkan pada pemakaian pertama.',
      en: 'Desktop computer; Whisper model weight download is required on first use.',
    },
    url: 'https://github.com/chidiwilliams/buzz',
    verificationNote: {
      id: 'Akurasi transkripsi dipengaruhi kualitas audio & ukuran model Whisper. Cek lisensi di repo.',
      en: 'Transcription accuracy depends on audio clarity and Whisper model size. Check license on repo.',
    },
    keywords: ['transkrip', 'audio', 'whisper', 'subtitle', 'speech to text', 'buzz'],
  },
  {
    id: 'ultimate-vocal-remover',
    name: 'Ultimate Vocal Remover (UVR)',
    category: 'video-audio',
    summary: {
      id: 'Aplikasi desktop berbasis AI untuk memisahkan vokal dari instrumen musik pada file audio.',
      en: 'Desktop AI audio utility for separating vocals from instrumental tracks in audio files.',
    },
    primaryUseCase: {
      id: 'Membersihkan vokal narasi atau memisahkan trek instrumen untuk kebutuhan editing konten audio/video.',
      en: 'Isolating voiceover vocals or instrumental stems for audio/video post-production.',
    },
    requirements: {
      id: 'PC/Laptop dengan ruang penyimpanan cukup untuk model audio; GPU direkomendasikan agar proses cepat.',
      en: 'PC/Laptop with sufficient storage for audio models; a GPU is recommended for faster processing.',
    },
    url: 'https://github.com/anjok07/ultimatevocalremovergui',
    verificationNote: {
      id: 'Hormati hak cipta musik asli. Cek spesifikasi perangkat & lisensi di halaman repo resmi.',
      en: 'Respect original music copyrights. Check hardware requirements & license on the official repo.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'jingle-musik',
        label: { id: 'Buka Playbook Jingle & Musik', en: 'Open Jingle & Music Playbook' },
      },
    ],
    keywords: ['vokal', 'musik', 'audio', 'karaoke', 'stem', 'uvr', 'ultimate vocal remover'],
  },
  {
    id: 'meetily',
    name: 'Meetily',
    category: 'produktivitas',
    summary: {
      id: 'Asisten rapat open-source untuk membantu pencatatan, transkripsi, dan rangkuman hasil rapat secara lokal/terkendali.',
      en: 'Open-source meeting assistant designed for local/controlled meeting transcription and summary notes.',
    },
    primaryUseCase: {
      id: 'Menyusun notulensi rapat tim dan daftar tindak lanjut (action items) tanpa mengirim rekaman sembarangan.',
      en: 'Drafting team meeting notes and action items with tighter control over meeting recordings.',
    },
    requirements: {
      id: 'Instalasi desktop sesuai panduan repo serta konfigurasi audio sistem/mikrofon.',
      en: 'Desktop setup per repository instructions plus microphone/system audio configuration.',
    },
    url: 'https://github.com/Zackriya-Solutions/meetily',
    verificationNote: {
      id: 'Selalu minta izin peserta rapat sebelum merekam. Cek lisensi & dukungan OS terbaru di repo.',
      en: 'Always obtain participant consent before recording meetings. Verify license & OS support on repo.',
    },
    keywords: ['rapat', 'meeting', 'notulen', 'transkrip', 'meetily'],
  },
  {
    id: 'chatterbox',
    name: 'Chatterbox',
    category: 'video-audio',
    summary: {
      id: 'Proyek model Text-to-Speech (TTS) open-source dari Resemble AI untuk sintesis suara ekspresif.',
      en: 'Open-source Text-to-Speech (TTS) model project by Resemble AI for expressive speech synthesis.',
    },
    primaryUseCase: {
      id: 'Riset dan produksi voiceover eksperimental bagi pengguna yang sudah terbiasa menjalankan Python/GPU.',
      en: 'Experimental voiceover research and generation for users comfortable running Python/GPU setups.',
    },
    requirements: {
      id: 'Lingkungan Python, dependensi ML, dan umumnya GPU yang memadai sesuai dokumentasi repo.',
      en: 'Python environment, ML dependencies, and typically a capable GPU per repository docs.',
    },
    url: 'https://github.com/resemble-ai/chatterbox',
    verificationNote: {
      id: 'Cek lisensi model, dukungan bahasa, dan etika penggunaan kloning suara pada repo resmi.',
      en: 'Check model license, language support, and responsible voice-usage terms on the official repo.',
    },
    keywords: ['tts', 'voice', 'suara', 'audio', 'voiceover', 'chatterbox'],
  },
  {
    id: 'open-notebook',
    name: 'Open Notebook',
    category: 'produktivitas',
    summary: {
      id: 'Alternatif notebook riset berbantuan AI yang dapat di-host sendiri untuk mengelola catatan, sumber bacaan, dan riset.',
      en: 'Self-hostable AI-assisted research notebook alternative for organizing sources, notes, and study materials.',
    },
    primaryUseCase: {
      id: 'Mengumpulkan dokumen referensi proyek atau bahan belajar lalu menanyakan ringkasan dengan kendali sumber sendiri.',
      en: 'Collecting project reference documents or study notes and summarizing them under your own setup.',
    },
    requirements: {
      id: 'Docker/Python serta penyedia model AI (lokal atau API key milik Anda sendiri).',
      en: 'Docker/Python plus your own AI model provider (local model or personal API key).',
    },
    url: 'https://github.com/lfnovo/open-notebook',
    verificationNote: {
      id: 'Biaya model AI bergantung pada provider yang Anda hubungkan. Cek lisensi & instalasi di repo.',
      en: 'Model usage cost depends on the provider you connect. Check license & installation in the repo.',
    },
    keywords: ['notebooklm', 'riset', 'catatan', 'dokumen', 'open notebook'],
  },
  {
    id: 'dify',
    name: 'Dify',
    category: 'ai-coding',
    summary: {
      id: 'Platform pengembangan aplikasi AI dan workflow agen berbasis antarmuka visual yang dapat dijalankan secara self-hosted.',
      en: 'Visual AI workflow and agent application development platform supporting self-hosted deployment.',
    },
    primaryUseCase: {
      id: 'Membangun prototipe alur kerja AI, RAG dokumen internal, atau asisten operasional tanpa menulis semua kode dari nol.',
      en: 'Building AI workflow prototypes, internal document RAG, or operational assistants visually.',
    },
    requirements: {
      id: 'Docker/server (untuk self-host) atau akun layanan cloud, plus konfigurasi model AI.',
      en: 'Docker/server (for self-hosting) or cloud account, plus your chosen AI model configuration.',
    },
    url: 'https://github.com/langgenius/dify',
    verificationNote: {
      id: 'Periksa ketentuan lisensi open-source Dify (terutama untuk penggunaan komersial/multi-tenant) di repo.',
      en: 'Review Dify’s open-source license terms (especially commercial/multi-tenant clauses) on the repo.',
    },
    keywords: ['workflow', 'ai agent', 'rag', 'chatbot', 'dify'],
  },
  {
    id: 'open-webui',
    name: 'Open WebUI',
    category: 'ai-coding',
    summary: {
      id: 'Antarmuka web self-hosted yang rapi untuk berinteraksi dengan model AI lokal (seperti Ollama) maupun endpoint kompatibel OpenAI.',
      en: 'Polished self-hosted web interface for chatting with local AI models (like Ollama) and OpenAI-compatible endpoints.',
    },
    primaryUseCase: {
      id: 'Menyediakan ruang chat AI terpusat untuk tim atau penggunaan pribadi di komputer/server sendiri.',
      en: 'Running a unified AI chat workspace for personal or team use on your own machine/server.',
    },
    requirements: {
      id: 'Docker atau Python, ditambah backend model (Ollama lokal atau API eksternal).',
      en: 'Docker or Python, plus a model backend (local Ollama or external API).',
    },
    url: 'https://github.com/open-webui/open-webui',
    verificationNote: {
      id: 'Cek perubahan lisensi & konfigurasi keamanan akun sebelum membuka akses ke jaringan publik.',
      en: 'Verify license terms and user authentication settings before exposing to a public network.',
    },
    keywords: ['webui', 'ollama', 'chat', 'self host', 'open webui'],
  },
  {
    id: 'langflow',
    name: 'Langflow',
    category: 'ai-coding',
    summary: {
      id: 'Alat visual berbasis node untuk merancang dan menguji alur kerja agen AI serta pipeline data berbasis Python.',
      en: 'Visual node-based builder for designing and testing AI agent workflows and Python data pipelines.',
    },
    primaryUseCase: {
      id: 'Membuat prototipe alur prompt berantai, pencarian dokumen, dan integrasi API AI secara visual.',
      en: 'Prototyping multi-step prompt chains, document retrieval, and AI API integrations visually.',
    },
    requirements: {
      id: 'Python / Docker dan kredensial model AI yang Anda kelola sendiri.',
      en: 'Python / Docker and AI provider credentials managed locally by you.',
    },
    url: 'https://github.com/langflow-ai/langflow',
    verificationNote: {
      id: 'Cek versi Python, kebutuhan memori, dan lisensi terbaru di README resmi Langflow.',
      en: 'Check supported Python versions, memory needs, and license in the official Langflow README.',
    },
    keywords: ['langflow', 'visual', 'pipeline', 'agent', 'python', 'workflow'],
  },
  {
    id: 'strix',
    name: 'Strix',
    category: 'security',
    summary: {
      id: 'Proyek agen pengujian keamanan (security testing) berbantuan AI untuk membantu menemukan celah keamanan pada aplikasi.',
      en: 'AI-assisted security testing agent project designed to help uncover vulnerabilities in applications.',
    },
    primaryUseCase: {
      id: 'Audit keamanan dan uji penetrasi terkendali HANYA pada sistem/aplikasi milik sendiri atau yang sudah diberi izin tertulis.',
      en: 'Controlled security audits and testing ONLY on your own systems or targets with explicit written authorization.',
    },
    requirements: {
      id: 'Lingkungan pengembangan/pengujian yang terisolasi serta pemahaman dasar keamanan aplikasi.',
      en: 'Isolated testing environment and foundational web/application security knowledge.',
    },
    url: 'https://github.com/usestrix/strix',
    verificationNote: {
      id: 'Peringatan Etika: Jangan pernah menguji sistem pihak lain tanpa izin resmi. Cek README & lisensi repo.',
      en: 'Ethics Notice: Never test third-party systems without written permission. Check repo README & license.',
    },
    keywords: ['security', 'pentest', 'keamanan', 'audit', 'cybersecurity', 'strix'],
  },
  {
    id: 'coolify',
    name: 'Coolify',
    category: 'deployment',
    summary: {
      id: 'Platform self-hosting open-source untuk men-deploy aplikasi web, API, dan database di server VPS Anda sendiri.',
      en: 'Open-source self-hosting platform for deploying web apps, APIs, and databases onto your own VPS.',
    },
    primaryUseCase: {
      id: 'Menjalankan aplikasi hasil Vibe Coding, n8n self-hosted, atau layanan internal di VPS pribadi dengan kontrol penuh.',
      en: 'Hosting Vibe Coding apps, self-hosted n8n, or internal services on your own VPS with full control.',
    },
    requirements: {
      id: 'Server VPS Linux (misalnya Ubuntu) dengan akses SSH dan pengetahuan dasar pengelolaan server/domain.',
      en: 'Linux VPS server (e.g., Ubuntu) with SSH access and basic server/domain management knowledge.',
    },
    url: 'https://github.com/coollabsio/coolify',
    verificationNote: {
      id: 'Perangkat lunaknya open-source, namun Anda tetap memerlukan biaya sewa VPS/domain. Cek docs resmi.',
      en: 'The software is open-source, though VPS/domain costs still apply. Check official documentation.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'deployment-hosting',
        label: { id: 'Buka Playbook Deployment & Hosting', en: 'Open Deployment & Hosting Playbook' },
      },
    ],
    keywords: ['deploy', 'hosting', 'vps', 'server', 'docker', 'coolify'],
  },
  {
    id: 'jitsi-meet',
    name: 'Jitsi Meet',
    category: 'produktivitas',
    summary: {
      id: 'Solusi konferensi video open-source yang bisa digunakan langsung lewat browser atau di-host di server sendiri.',
      en: 'Open-source video conferencing solution usable directly in the browser or self-hosted on your own server.',
    },
    primaryUseCase: {
      id: 'Rapat daring cepat, kelas online, atau diskusi tim yang membutuhkan opsi self-hosting.',
      en: 'Quick online meetings, classes, or team calls with self-hosting flexibility.',
    },
    requirements: {
      id: 'Browser modern (atau server sendiri bila memilih instalasi self-hosted).',
      en: 'Modern web browser (or your own server if deploying self-hosted).',
    },
    url: 'https://github.com/jitsi/jitsi-meet',
    verificationNote: {
      id: 'Cek ketentuan layanan publik vs syarat server self-hosted dan lisensi di halaman repo.',
      en: 'Review public instance policies vs self-hosting server requirements and license on the repo.',
    },
    keywords: ['video call', 'meeting', 'zoom', 'konferensi', 'jitsi', 'jitsi-meet'],
  },
  {
    id: 'affine',
    name: 'AFFiNE',
    category: 'produktivitas',
    summary: {
      id: 'Ruang kerja terpadu open-source yang menggabungkan dokumen catatan, papan tulis visual (whiteboard), dan manajemen pengetahuan.',
      en: 'Open-source unified workspace combining documents, visual whiteboards, and knowledge management.',
    },
    primaryUseCase: {
      id: 'Menyusun dokumentasi tim, diagram alur ide, dan wiki proyek dalam satu aplikasi lokal atau self-hosted.',
      en: 'Writing team docs, sketching idea boards, and maintaining project wikis locally or self-hosted.',
    },
    requirements: {
      id: 'Aplikasi desktop/web; sinkronisasi cloud atau fitur AI tambahan dapat memiliki batas paket tersendiri.',
      en: 'Desktop/web app; optional cloud sync or AI add-ons may have separate tier limits.',
    },
    url: 'https://github.com/toeverything/affine',
    verificationNote: {
      id: 'Cek fitur lokal gratis vs paket cloud sinkronisasi dan lisensi terbaru di README resmi.',
      en: 'Check local features vs cloud sync plans and current license terms in the official README.',
    },
    keywords: ['notion', 'whiteboard', 'dokumen', 'catatan', 'wiki', 'affine'],
  },
  {
    id: 'claude-mem',
    name: 'Claude-Mem',
    category: 'ai-coding',
    summary: {
      id: 'Repositori komunitas untuk membantu menyimpan dan merangkum konteks sesi kerja pada alur penggunaan Claude Code.',
      en: 'Community repository designed to help persist and summarize working session context in Claude Code workflows.',
    },
    primaryUseCase: {
      id: 'Membantu menjaga ringkasan konteks proyek saat berpindah sesi coding (setelah dipasang dan dikonfigurasi secara lokal).',
      en: 'Helping retain project context summaries across coding sessions (once installed and configured locally).',
    },
    requirements: {
      id: 'Lingkungan Claude Code lokal dan konfigurasi plugin/hook sesuai dokumentasi resmi repo.',
      en: 'Local Claude Code environment plus plugin/hook setup per the repository documentation.',
    },
    url: 'https://github.com/thedotmack/claude-mem',
    verificationNote: {
      id: 'Bukan fitur memori otomatis bawaan tanpa instalasi. Cek README, izin akses file, & lisensi sebelum memasang.',
      en: 'Not automatic built-in memory without setup. Review README, file permissions, & license before installing.',
    },
    relatedLinks: [
      {
        type: 'pillar',
        pillarId: 'dev-uiux',
        label: { id: 'Buka Kategori Dev & UI/UX Lab', en: 'Open Dev & UI/UX Lab Pillar' },
      },
      {
        type: 'subcategory',
        subCategoryId: 'vibe-coding-fullstack',
        label: { id: 'Buka Playbook Vibe Coding', en: 'Open Vibe Coding Playbook' },
      },
    ],
    keywords: ['claude', 'claude code', 'memory', 'memori', 'konteks', 'claude-mem'],
  },
];

/**
 * 11 Motion Graphics / Remotion Components from Owner Document:
 * "panduan-motion-graphics-ai-claude-dan-antigravity.pdf"
 *
 * Honestly classified into 4 distinct types so beginners never confuse
 * official npm packages with community patterns or custom project guardrails.
 * Verified commands replace the non-existent `@remotion/skills` npm package.
 */
export const REMOTION_COMPONENTS: RemotionComponentItem[] = [
  {
    order: 1,
    id: 'remotion-official-agent-skill',
    name: 'Remotion Official Agent Skill',
    kind: 'official-skill',
    priorityFoundation: true,
    summary: {
      id: 'Skill resmi dari tim Remotion agar AI coding agent memahami API Remotion terbaru (useCurrentFrame, interpolate, spring, struktur komposisi) dan tidak mengarang kode usang.',
      en: 'Official skill from the Remotion team so AI coding agents use current Remotion APIs (useCurrentFrame, interpolate, spring, composition setup) without hallucinating outdated code.',
    },
    usageOrCommand:
      'npx create-video@latest --skills  (atau di proyek eksisting: npx remotion skills add / npx skills add remotion-dev/skills)',
    officialUrl: 'https://github.com/remotion-dev/skills',
    honestNote: {
      id: 'Fondasi Wajib #1. Gunakan perintah resmi di atas (paket npm `@remotion/skills` tidak tersedia di registry npm).',
      en: 'Priority Foundation #1. Use the verified commands above (npm package `@remotion/skills` does not exist on npm).',
    },
  },
  {
    order: 2,
    id: 'motion-graphics-camera-rig',
    name: 'Motion Graphics & Camera Rig/Arc Skill',
    kind: 'community-pattern',
    priorityFoundation: false,
    summary: {
      id: 'Pola instruksi gerakan kamera (zoom halus, pan, perspektif ringan) agar perpindahan adegan terasa hidup dan tidak kaku seperti slide statis.',
      en: 'Motion instruction pattern for smooth camera moves (gentle zoom, pan, subtle perspective) so scenes feel dynamic instead of static slides.',
    },
    usageOrCommand:
      'Simpan sebagai file aturan/skill Markdown di folder `.agent/skills/` proyek setelah meninjau contoh gerakannya.',
    honestNote: {
      id: 'Pola komunitas / referensi folder skill — bukan satu paket npm resmi tunggal. Periksa isi aturan sebelum dipakai.',
      en: 'Community/reference skill pattern — not a single official npm package. Review rules before applying.',
    },
  },
  {
    order: 3,
    id: 'kinetic-typography-skill',
    name: 'Kinetic Typography Skill',
    kind: 'community-pattern',
    priorityFoundation: false,
    summary: {
      id: 'Panduan animasi teks bergerak (muncul per kata, penekanan ukuran/warna, jeda baca) untuk video Reels/Shorts yang tetap terbaca jelas.',
      en: 'Guideline for animated typography (word-by-word reveals, emphasis, readable pauses) in vertical Reels/Shorts videos.',
    },
    usageOrCommand:
      'Letakkan aturan tipografi (batas kata per layar, kontras, durasi tahan baca) di `.agent/skills/kinetic-typography.md`.',
    honestNote: {
      id: 'Pola panduan/skill komunitas; pastikan ukuran huruf tetap nyaman dibaca di layar ponsel 9:16.',
      en: 'Community skill guideline pattern; always verify legibility on a 9:16 mobile screen.',
    },
  },
  {
    order: 4,
    id: 'scene-particle-library',
    name: 'Scene & Particle Reference Templates',
    kind: 'community-pattern',
    priorityFoundation: false,
    summary: {
      id: 'Kumpulan pola latar belakang adegan (gradien lembut, grid halus, partikel ringan) agar kanvas video tidak terlihat kosong.',
      en: 'Reusable scene background patterns (soft gradients, subtle grids, lightweight particles) so frames never feel empty.',
    },
    usageOrCommand:
      'Buat komponen React sederhana di `src/components/scenes/` dengan animasi berbasis `useCurrentFrame()` (bukan `Math.random()` tanpa seed).',
    honestNote: {
      id: 'Template/referensi komunitas. Hindari partikel berlebihan agar render di laptop spesifikasi rendah tetap lancar.',
      en: 'Community reference pattern. Keep particle counts light so rendering stays smooth on modest laptops.',
    },
  },
  {
    order: 5,
    id: 'ui-micro-component-skill',
    name: 'UI Micro Component Snippets',
    kind: 'community-pattern',
    priorityFoundation: false,
    summary: {
      id: 'Pola komponen antarmuka kecil (kartu notifikasi, tombol terklik, lencana metrik, jendela aplikasi) untuk video demo produk/SaaS.',
      en: 'Reusable micro-UI patterns (notification cards, button presses, stat badges, app frames) for SaaS/product explainer videos.',
    },
    usageOrCommand:
      'Simpan komponen UI modular di `src/components/ui/` agar AI cukup merakit ulang alih-alih menulis ulang dari nol.',
    honestNote: {
      id: 'Pola potongan komponen/referensi. Verifikasi proporsi dan jarak antar elemen di Remotion Studio.',
      en: 'Component snippet pattern. Always inspect spacing and proportions inside Remotion Studio.',
    },
  },
  {
    order: 6,
    id: 'remotion-captions',
    name: 'Auto Caption (@remotion/captions)',
    kind: 'official-library',
    priorityFoundation: false,
    summary: {
      id: 'Library resmi Remotion untuk mengelola format teks subtitle/caption terstruktur dan sinkronisasi waktu per kata/kalimat.',
      en: 'Official Remotion npm library for structured caption/subtitle timing and word/line synchronization.',
    },
    usageOrCommand: 'npm install @remotion/captions',
    officialUrl: 'https://www.npmjs.com/package/@remotion/captions',
    honestNote: {
      id: 'Paket npm resmi Remotion (terverifikasi tersedia di registry npm).',
      en: 'Official Remotion npm package (verified live on the npm registry).',
    },
  },
  {
    order: 7,
    id: 'remotion-media-utils',
    name: 'SFX & Audio Reactive (@remotion/media-utils)',
    kind: 'official-library',
    priorityFoundation: false,
    summary: {
      id: 'Library resmi Remotion untuk membaca data audio (gelombang suara / frekuensi) agar visual dapat bereaksi terhadap narasi atau efek suara.',
      en: 'Official Remotion npm library to inspect audio waveform/frequency data so visuals react to narration or SFX.',
    },
    usageOrCommand: 'npm install @remotion/media-utils',
    officialUrl: 'https://www.npmjs.com/package/@remotion/media-utils',
    honestNote: {
      id: 'Paket npm resmi Remotion (terverifikasi tersedia di registry npm).',
      en: 'Official Remotion npm package (verified live on the npm registry).',
    },
  },
  {
    order: 8,
    id: 'remotion-paths',
    name: 'SVG Path & Vector Icon (@remotion/paths + lucide-react)',
    kind: 'official-library',
    priorityFoundation: false,
    summary: {
      id: 'Library resmi Remotion untuk menganimasikan garis SVG/vektor secara presisi, dipadukan dengan ikon bersih `lucide-react`.',
      en: 'Official Remotion npm library for precise SVG path drawing/morphing animations paired with clean `lucide-react` icons.',
    },
    usageOrCommand: 'npm install @remotion/paths lucide-react',
    officialUrl: 'https://www.npmjs.com/package/@remotion/paths',
    honestNote: {
      id: 'Paket npm resmi Remotion (terverifikasi tersedia di registry npm).',
      en: 'Official Remotion npm package (verified live on the npm registry).',
    },
  },
  {
    order: 9,
    id: 'remotion-google-fonts',
    name: 'Font Loading Guardrails (@remotion/google-fonts)',
    kind: 'official-library',
    priorityFoundation: true,
    summary: {
      id: 'Library resmi Remotion agar huruf (font) benar-benar selesai dimuat sebelum frame dirender — mencegah teks berubah jadi font bawaan saat ekspor MP4.',
      en: 'Official Remotion npm library ensuring fonts finish loading before frames render — preventing fallback-font glitches during MP4 export.',
    },
    usageOrCommand: 'npm install @remotion/google-fonts',
    officialUrl: 'https://www.npmjs.com/package/@remotion/google-fonts',
    honestNote: {
      id: 'Fondasi Wajib #9. Paket npm resmi Remotion (terverifikasi di registry npm).',
      en: 'Priority Foundation #9. Official Remotion npm package (verified live on npm).',
    },
  },
  {
    order: 10,
    id: 'animated-data-counter-rule',
    name: 'Animated Data Counter Guardrail',
    kind: 'project-guardrail',
    priorityFoundation: false,
    summary: {
      id: 'Aturan proyek agar animasi angka/grafik statistik wajib dihitung dari `useCurrentFrame()` dan `interpolate()`, bukan `setInterval` atau animasi CSS.',
      en: 'Project rule enforcing that counters and charts derive strictly from `useCurrentFrame()` and `interpolate()` instead of `setInterval` or CSS transitions.',
    },
    usageOrCommand:
      'Tambahkan aturan di `.agent/rules/remotion-counter.md`: "Semua animasi angka wajib deterministik memakai useCurrentFrame() + interpolate()."',
    honestNote: {
      id: 'Guardrail/aturan proyek kustom (bukan paket npm). Mencegah angka berkedip atau tidak sinkron saat render video.',
      en: 'Custom project guardrail (not an npm package). Prevents flickering or desynced numbers during video rendering.',
    },
  },
  {
    order: 11,
    id: 'project-rules-visual-qa',
    name: 'Project Rules & Visual QA Self-Check',
    kind: 'project-guardrail',
    priorityFoundation: true,
    summary: {
      id: 'Aturan wajib di folder `.agent/rules` yang mengunci rasio 9:16 (1080x1920), zona aman teks, catatan progres per adegan, dan pemeriksaan visual di browser sebelum render final.',
      en: 'Mandatory rules in `.agent/rules` locking 9:16 (1080x1920), text safe zones, per-scene progress logs, and browser visual QA before final rendering.',
    },
    usageOrCommand:
      'Buat file `.agent/rules/video-qa.md` berisi rasio kanvas, batas safe-area atas/bawah Reels, dan kewajiban cek preview di Remotion Studio sebelum render.',
    honestNote: {
      id: 'Fondasi Wajib #11. Guardrail proyek yang mencegah teks terpotong tombol TikTok/Reels.',
      en: 'Priority Foundation #11. Project guardrail that prevents captions from being covered by TikTok/Reels overlays.',
    },
  },
];

/**
 * AI Skills & Supporting Repos from Owner Document:
 * "panduan-claude-code-skill-dan-otomasi-n8n.pdf"
 * All 7 GitHub URLs live-verified HTTP 200 OK.
 * Zero unverified star counts or guaranteed automatic-memory claims.
 */
export const CLAUDE_AND_N8N_SKILL_REPOS: ClaudeSkillRepoItem[] = [
  {
    id: 'prompt-master',
    name: 'Prompt Master (Promaster)',
    artifactKind: 'repository',
    group: 'promaster',
    summary: {
      id: 'Repositori skill/alat bantu untuk merapikan instruksi mentah menjadi prompt terstruktur agar AI tidak berulang kali salah paham dan pemakaian kredit lebih hemat.',
      en: 'Skill/helper repository for structuring rough instructions into clearer prompts so AI tools make fewer missteps and waste fewer credits.',
    },
    whenToUse: {
      id: 'Saat instruksi proyek masih berantakan dan Anda ingin menyusun brief lebih rapi sebelum mengirim ke Claude Code atau AI lain.',
      en: 'When your project brief is still messy and you want to tighten it before sending it to Claude Code or another AI.',
    },
    url: 'https://github.com/nidhinjs/prompt-master',
    licenseNote: {
      id: 'Tercatat berlisensi MIT pada dokumen sumber — tetap cek file LICENSE di repo resmi.',
      en: 'Noted as MIT-licensed in the source guide — always verify the LICENSE file on the official repo.',
    },
    honestQualification: {
      id: 'Gunakan sebagai alat bantu struktur instruksi; efektivitas penghematan kredit bergantung pada kejernihan kebutuhan proyek Anda.',
      en: 'Use as an instruction-structuring helper; actual credit savings depend on how clearly you specify project needs.',
    },
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'promaster-hemat-kredit',
        label: { id: 'Baca Tutorial Promaster', en: 'Read Promaster Tutorial' },
      },
      {
        type: 'smart-prompt',
        smartCategory: 'vibe-coding',
        label: { id: 'Coba Kompleks Smart Prompt', en: 'Try Complex Smart Prompt' },
      },
    ],
    keywords: ['promaster', 'prompt master', 'hemat kredit', 'claude code', 'prompt'],
  },
  {
    id: 'humanizer',
    name: 'Humanizer',
    artifactKind: 'skill',
    group: 'claude-ecosystem',
    summary: {
      id: 'Skill panduan penyuntingan tulisan untuk mengurangi pola kalimat kaku atau klise yang sering muncul pada teks hasil AI.',
      en: 'Editorial skill ruleset to reduce stiff phrasing and repetitive AI-writing clichés.',
    },
    whenToUse: {
      id: 'Saat menyunting artikel, dokumentasi, atau naskah agar terdengar lebih natural dan mudah dibaca manusia.',
      en: 'When polishing articles, documentation, or scripts so they read naturally.',
    },
    url: 'https://github.com/blader/humanizer',
    licenseNote: {
      id: 'Cek file LICENSE dan instruksi pemasangan di halaman repo GitHub.',
      en: 'Check the LICENSE file and install instructions on the GitHub repo.',
    },
    honestQualification: {
      id: 'Berupa aturan penyuntingan teks (skill), bukan jaminan lolos alat deteksi otomatis tertentu. Tetap tinjau hasil tulisan secara manual.',
      en: 'An editorial writing skill, not a guarantee against automated detectors. Always review the final copy manually.',
    },
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'lima-repo-pendukung-claude-code',
        label: { id: 'Baca Tutorial 5 Repo Claude Code', en: 'Read 5 Claude Code Repos Tutorial' },
      },
    ],
    keywords: ['humanizer', 'tulisan', 'copywriting', 'skill', 'claude code'],
  },
  {
    id: 'ui-ux-pro-max-skill',
    name: 'UI/UX Pro Max Skill',
    artifactKind: 'skill',
    group: 'claude-ecosystem',
    summary: {
      id: 'Koleksi panduan desain antarmuka (hierarki visual, palet warna, tipografi, tata letak) untuk membantu AI menghasilkan tampilan web yang lebih rapi.',
      en: 'Interface design guidance collection (visual hierarchy, palettes, typography, layout rules) to help AI produce cleaner web interfaces.',
    },
    whenToUse: {
      id: 'Saat mengerjakan proyek antarmuka di Dev & UI/UX Lab agar hasil layout tidak generik.',
      en: 'When building UI projects in Dev & UI/UX Lab so layouts stay cohesive instead of generic.',
    },
    url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    licenseNote: {
      id: 'Cek lisensi dan cara integrasi folder skill di README resmi repo.',
      en: 'Check license and skill folder setup instructions in the official README.',
    },
    honestQualification: {
      id: 'Skill membantu standar visual awal, tetapi pemeriksaan responsivitas desktop & ponsel tetap wajib dilakukan langsung di browser.',
      en: 'Helps establish stronger UI defaults, though manual desktop & mobile browser review remains essential.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'uiux-design-upgrade',
        label: { id: 'Buka Playbook UI/UX Design Upgrade', en: 'Open UI/UX Design Upgrade Playbook' },
      },
      {
        type: 'pillar',
        pillarId: 'dev-uiux',
        label: { id: 'Buka Kategori Dev & UI/UX Lab', en: 'Open Dev & UI/UX Lab Pillar' },
      },
    ],
    keywords: ['uiux', 'ui/ux', 'desain', 'design system', 'pro max', 'skill'],
  },
  {
    id: 'last30days-skill',
    name: 'Last 30 Days Skill',
    artifactKind: 'skill',
    group: 'claude-ecosystem',
    summary: {
      id: 'Skill riset tren topik terbaru untuk membantu merangkum pembahasan terkini dari sumber publik sesuai konfigurasi alat yang terhubung.',
      en: 'Topic research skill designed to summarize recent public discussions using whichever search/data tools are configured.',
    },
    whenToUse: {
      id: 'Saat butuh gambaran cepat topik hangat atau riset ide konten dalam beberapa minggu terakhir.',
      en: 'When you need a quick pulse check on recent topic discussions or content ideas.',
    },
    url: 'https://github.com/mvanhorn/last30days-skill',
    licenseNote: {
      id: 'Cek prasyarat akses pencarian/API serta lisensi pada README resmi repo.',
      en: 'Check search/API prerequisites and license in the official repository README.',
    },
    honestQualification: {
      id: 'Tidak otomatis mengambil data live tanpa tool/akses internet yang dikonfigurasi. Selalu verifikasi ulang sumber asli.',
      en: 'Does not automatically pull live data without configured search/network tools. Always verify original sources.',
    },
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'lima-repo-pendukung-claude-code',
        label: { id: 'Baca Tutorial 5 Repo Claude Code', en: 'Read 5 Claude Code Repos Tutorial' },
      },
    ],
    keywords: ['last30days', 'riset', 'tren', 'skill', 'claude code'],
  },
  {
    id: 'ponytail',
    name: 'Ponytail',
    artifactKind: 'repository',
    group: 'claude-ecosystem',
    summary: {
      id: 'Repositori alat pendukung alur kerja pengembangan berbantuan AI yang direferensikan pada materi Claude Code Owner.',
      en: 'Supporting repository for AI-assisted developer workflows referenced in the Owner Claude Code guide.',
    },
    whenToUse: {
      id: 'Sebagai referensi tambahan setelah Anda memahami alur dasar proyek dan meninjau README langsung di GitHub.',
      en: 'As an optional companion after reviewing its README and verifying fit with your local workflow.',
    },
    url: 'https://github.com/dietrichgebert/ponytail',
    licenseNote: {
      id: 'Cek dokumentasi instalasi, kompatibilitas versi, dan file LICENSE langsung di GitHub.',
      en: 'Check installation docs, compatibility, and LICENSE file directly on GitHub.',
    },
    honestQualification: {
      id: 'Periksa isi kode dan izin yang diminta sebelum menjalankan skrip komunitas di mesin kerja Anda.',
      en: 'Inspect repository code and required permissions before running community scripts on your workstation.',
    },
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'lima-repo-pendukung-claude-code',
        label: { id: 'Baca Tutorial 5 Repo Claude Code', en: 'Read 5 Claude Code Repos Tutorial' },
      },
    ],
    keywords: ['ponytail', 'claude code', 'repository', 'plugin'],
  },
  {
    id: 'rea',
    name: 'REA',
    artifactKind: 'repository',
    group: 'claude-ecosystem',
    summary: {
      id: 'Repositori referensi pendukung pengembangan di ekosistem Claude Code yang tercantum dalam panduan Owner.',
      en: 'Supporting development reference repository in the Claude Code ecosystem listed in the Owner guide.',
    },
    whenToUse: {
      id: 'Saat mengeksplorasi pola kerja tambahan dan ingin mempelajari struktur repositori secara langsung dari sumbernya.',
      en: 'When exploring additional workflow patterns directly from the source repository.',
    },
    url: 'https://github.com/morluto/rea',
    licenseNote: {
      id: 'Cek status pemeliharaan, fitur aktual, dan lisensi langsung pada halaman GitHub.',
      en: 'Check maintenance status, actual features, and license directly on GitHub.',
    },
    honestQualification: {
      id: 'PolaAI tidak menampilkan klaim angka bintang atau integrasi otomatis yang belum terverifikasi. Evaluasi langsung README repo sebelum memasang.',
      en: 'PolaAI does not publish unverified star counts or guaranteed automatic integrations. Evaluate the repo README directly before installing.',
    },
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'lima-repo-pendukung-claude-code',
        label: { id: 'Baca Tutorial 5 Repo Claude Code', en: 'Read 5 Claude Code Repos Tutorial' },
      },
    ],
    keywords: ['rea', 'claude code', 'repository', 'skill'],
  },
  {
    id: 'n8n-mcp',
    name: 'n8n-MCP',
    artifactKind: 'plugin',
    group: 'n8n-automation',
    summary: {
      id: 'Server Model Context Protocol (MCP) yang menghubungkan AI coding agent dengan dokumentasi node, skema konfigurasi, dan validasi workflow n8n.',
      en: 'Model Context Protocol (MCP) server connecting AI coding agents with n8n node documentation, schemas, and workflow validation.',
    },
    whenToUse: {
      id: 'Saat membangun atau memperbaiki workflow otomasi n8n agar AI mengetahui properti node yang akurat dan tidak menebak struktur JSON.',
      en: 'When building or debugging n8n automation workflows so the AI uses accurate node schemas instead of guessing JSON.',
    },
    url: 'https://github.com/czlonkowski/n8n-mcp',
    licenseNote: {
      id: 'Cek dokumentasi instalasi (npx / Docker), izin API, dan lisensi di repo resmi.',
      en: 'Check installation docs (npx / Docker), API permissions, and license on the official repo.',
    },
    honestQualification: {
      id: 'Wajib konfigurasikan N8N_API_KEY melalui variabel lingkungan lokal (.env / file konfigurasi MCP) — jangan pernah menempelkan API key ke chat AI publik.',
      en: 'Always configure N8N_API_KEY via local environment variables (.env / local MCP config) — never paste API keys into public AI chats.',
    },
    relatedLinks: [
      {
        type: 'tutorial',
        tutorialId: 'otomasi-workflow-n8n-mcp',
        label: { id: 'Baca Tutorial Otomasi n8n + MCP', en: 'Read n8n + MCP Automation Tutorial' },
      },
      {
        type: 'smart-prompt',
        smartCategory: 'automation-n8n',
        label: { id: 'Buka Smart Prompt Otomasi n8n', en: 'Open n8n Automation Smart Prompt' },
      },
    ],
    keywords: ['n8n', 'mcp', 'n8n-mcp', 'otomasi', 'workflow', 'api', 'blackbox'],
  },
];

/**
 * 6 Step-by-Step Practical Tutorials derived strictly from the 2 Owner Tutorial PDFs:
 * - 3 Motion Graphics AI Tutorials (Claude Code, Claude Desktop, Google Antigravity + Remotion)
 * - 3 Claude Code, Skills & n8n Tutorials (Promaster, 5 Supporting Repos, n8n-MCP)
 */
export const PUSTAKA_TUTORIALS: PustakaTutorial[] = [
  {
    id: 'motion-graphics-claude-code-remotion',
    track: 'motion-graphics',
    order: 1,
    title: {
      id: 'Membuat Motion Graphics dari Nol di Laptop Spesifikasi Rendah (Claude Code & Remotion)',
      en: 'Build Motion Graphics from Scratch on a Modest Laptop (Claude Code & Remotion)',
    },
    subtitle: {
      id: 'Alur produksi video grafis berbasis kode dengan AI tanpa perlu software editing berat, Canva, Figma, atau CapCut.',
      en: 'Code-based AI motion graphics workflow without heavy video editors, Canva, Figma, or CapCut.',
    },
    difficulty: 'Pemula',
    estimatedTime: { id: '35–45 menit', en: '35–45 mins' },
    sourceDoc: 'panduan-motion-graphics-ai-claude-dan-antigravity.pdf',
    expectedOutcome: {
      id: 'Satu proyek Remotion berjalan di browser lokal (Remotion Studio) dan 1 video MP4 motion graphics pendek hasil render dari instruksi AI.',
      en: 'One running Remotion project previewed in Remotion Studio and 1 rendered short MP4 motion graphics video driven by AI.',
    },
    suitableFor: [
      {
        id: 'Pemula yang ingin membuat video motion graphics rapi tanpa kartu grafis (GPU) mahal.',
        en: 'Beginners who want clean motion graphics videos without an expensive GPU.',
      },
      {
        id: 'Kreator konten, marketer, dan founder yang ingin mengubah naskah menjadi animasi terstruktur.',
        en: 'Content creators, marketers, and founders turning scripts into structured animations.',
      },
    ],
    requiredToolsAndAccounts: [
      {
        name: 'Node.js LTS',
        note: { id: 'Gratis (unduh dari nodejs.org) untuk menjalankan Remotion.', en: 'Free (from nodejs.org) to run Remotion.' },
        costStatus: 'free-open-source',
      },
      {
        name: 'Git',
        note: { id: 'Gratis, dibutuhkan oleh CLI proyek & Claude Code.', en: 'Free, required by project CLI tools & Claude Code.' },
        costStatus: 'free-open-source',
      },
      {
        name: 'Remotion (Open-Source Framework)',
        note: { id: 'Gratis untuk individu/tim kecil — cek lisensi komersial perusahaan di remotion.dev.', en: 'Free for individuals/small teams — check company license terms at remotion.dev.' },
        costStatus: 'check-official',
      },
      {
        name: 'Akun Claude Pro (untuk Claude Code)',
        note: { id: 'Memerlukan paket berbayar Claude Pro/API sesuai kebijakan Anthropic.', en: 'Requires a paid Claude Pro subscription or API credits per Anthropic pricing.' },
        costStatus: 'paid-account-needed',
      },
    ],
    prerequisites: [
      {
        id: 'Koneksi internet stabil untuk memasang paket awal dan menjalankan sesi Claude Code.',
        en: 'Stable internet connection to install packages and run Claude Code.',
      },
      {
        id: 'Satu folder kerja khusus yang masih kosong (misalnya `video-pertama`).',
        en: 'One dedicated empty project folder (e.g. `video-pertama`).',
      },
      {
        id: 'Siapkan konsep singkat 3 adegan (Hook, Isi Utama, Penutup/CTA) agar AI tidak menebak.',
        en: 'Prepare a short 3-scene concept (Hook, Key Point, Closing/CTA) so AI does not guess.',
      },
    ],
    glossary: [
      {
        term: 'Node.js',
        meaning: {
          id: 'Mesin di komputer yang menjalankan kode JavaScript/TypeScript untuk membuat dan merender proyek Remotion.',
          en: 'Runtime on your computer that executes JavaScript/TypeScript to preview and render Remotion projects.',
        },
      },
      {
        term: 'Remotion',
        meaning: {
          id: 'Framework yang mengubah kode React menjadi video MP4 frame demi frame secara konsisten.',
          en: 'Framework that turns React code into deterministic frame-by-frame MP4 videos.',
        },
      },
      {
        term: 'CLI',
        meaning: {
          id: 'Command Line Interface — jendela terminal/teks tempat Anda mengetik perintah singkat seperti `npm run dev`.',
          en: 'Command Line Interface — terminal window where you type short commands like `npm run dev`.',
        },
      },
      {
        term: 'Render',
        meaning: {
          id: 'Proses mengubah pratinjau animasi menjadi file video final (MP4) yang siap diunggah.',
          en: 'Exporting your animated preview into a final MP4 video file ready to publish.',
        },
      },
      {
        term: 'Skill',
        meaning: {
          id: 'File aturan/panduan yang dibaca AI agar menulis kode Remotion sesuai standar terbaru.',
          en: 'Guidance file read by the AI so it writes up-to-date Remotion code.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: { id: 'Pasang Node.js LTS & Git, lalu cek di terminal', en: 'Install Node.js LTS & Git, then verify in terminal' },
        explanation: {
          id: 'Unduh Node.js versi LTS dan Git di komputer Anda. Setelah terpasang, buka terminal (CLI) lalu cek apakah keduanya sudah dikenali.',
          en: 'Install Node.js LTS and Git. Open your terminal (CLI) and verify both tools respond.',
        },
        commandOrPrompt: 'node -v && npm -v && git --version',
        commandLabel: { id: 'Perintah Terminal (CLI)', en: 'Terminal Command (CLI)' },
        expectedResult: {
          id: 'Muncul nomor versi Node.js, npm, dan Git tanpa pesan error "command not found".',
          en: 'Version numbers appear for Node.js, npm, and Git without "command not found" errors.',
        },
      },
      {
        stepNumber: 2,
        title: { id: 'Buat proyek Remotion lengkap dengan Official Agent Skill', en: 'Scaffold a Remotion project with the Official Agent Skill' },
        explanation: {
          id: 'Gunakan perintah resmi Remotion agar struktur proyek sekaligus Agent Skill resmi langsung terpasang — ini mencegah AI menulis sintaks lama.',
          en: 'Use the official Remotion scaffold command with `--skills` so the project and official Agent Skill are installed together.',
        },
        commandOrPrompt: 'npx create-video@latest --skills',
        commandLabel: { id: 'Perintah Resmi Remotion', en: 'Official Remotion Command' },
        expectedResult: {
          id: 'Folder proyek Remotion terbuat beserta file skill resmi di direktori proyek.',
          en: 'A new Remotion project folder is created along with official skill files.',
        },
      },
      {
        stepNumber: 3,
        title: { id: 'Jalankan Remotion Studio untuk cek pratinjau awal', en: 'Start Remotion Studio to verify the initial preview' },
        explanation: {
          id: 'Masuk ke folder proyek yang baru dibuat lalu jalankan pratinjau lokal di browser untuk memastikan kanvas berjalan normal.',
          en: 'Open the new project folder and launch the local browser preview to verify the studio loads.',
        },
        commandOrPrompt: 'npm run dev',
        commandLabel: { id: 'Jalankan Pratinjau Lokal', en: 'Start Local Preview' },
        expectedResult: {
          id: 'Browser menampilkan Remotion Studio (biasanya di localhost:3000) dengan timeline yang bisa diputar.',
          en: 'Browser opens Remotion Studio (typically at localhost:3000) with a playable timeline.',
        },
      },
      {
        stepNumber: 4,
        title: { id: 'Buka Claude Code di folder proyek & kirim brief terstruktur', en: 'Launch Claude Code in the folder & send a structured brief' },
        explanation: {
          id: 'Mulai sesi Claude Code (perlu akun Claude Pro/API). Kirim brief 3 adegan (Hook, Isi, CTA) dalam rasio 9:16 (1080x1920) dan minta AI menyusun rencana adegan dulu sebelum menulis kode.',
          en: 'Start Claude Code (requires Claude Pro/API). Send a 3-scene brief (Hook, Body, CTA) at 9:16 (1080x1920) and ask the AI to confirm the scene plan before editing code.',
        },
        commandOrPrompt:
          'Buat video motion graphics vertikal 9:16 (1080x1920, 30fps, durasi 15 detik) di Remotion dengan 3 adegan: 1) Hook 3 detik, 2) Poin utama 9 detik, 3) Penutup CTA 3 detik. Gunakan useCurrentFrame() dan interpolate() tanpa animasi CSS. Tunjukkan rencana adegan dulu dan tunggu persetujuan saya.',
        commandLabel: { id: 'Contoh Prompt ke Claude Code', en: 'Sample Prompt for Claude Code' },
        expectedResult: {
          id: 'Claude Code menampilkan rencana adegan, lalu setelah Anda setujui, memperbarui komponen Remotion yang langsung terlihat di Remotion Studio.',
          en: 'Claude Code presents the scene plan and, once approved, updates your Remotion components visible live in Remotion Studio.',
        },
      },
      {
        stepNumber: 5,
        title: { id: 'Periksa visual per detik lalu render ke MP4', en: 'Inspect visual frames and render to MP4' },
        explanation: {
          id: 'Geser timeline di Remotion Studio dari detik awal sampai akhir untuk memastikan tidak ada teks bertumpuk atau terpotong. Jika sudah rapi, lakukan render MP4 lewat tombol Render di Studio atau perintah CLI.',
          en: 'Scrub the Remotion Studio timeline from start to finish to confirm no text overlaps or clips. Once verified, render to MP4 via the Studio Render button or CLI.',
        },
        commandOrPrompt: 'npx remotion render',
        commandLabel: { id: 'Perintah Render Video', en: 'Video Render Command' },
        expectedResult: {
          id: 'File video `.mp4` tersimpan di folder `out/` dan bisa diputar lancar di pemutar video standar.',
          en: 'An `.mp4` video file is generated inside `out/` and plays smoothly in any standard media player.',
        },
      },
    ],
    troubleshooting: [
      {
        symptom: { id: 'Error "npm/node not recognized" saat mengetik di terminal', en: '"npm/node not recognized" error in terminal' },
        solution: {
          id: 'Tutup lalu buka ulang terminal setelah memasang Node.js LTS. Jika masih gagal di Windows, pastikan opsi "Add to PATH" aktif saat instalasi.',
          en: 'Restart your terminal after installing Node.js LTS. On Windows, ensure "Add to PATH" was checked during setup.',
        },
      },
      {
        symptom: { id: 'Font di video MP4 berubah jadi font standar sistem', en: 'Fonts revert to system defaults in the rendered MP4' },
        solution: {
          id: 'Pasang `@remotion/google-fonts` dan muat font lewat helper Remotion agar proses render menunggu font selesai dimuat.',
          en: 'Install `@remotion/google-fonts` and load fonts via Remotion helpers so rendering waits for fonts.',
        },
      },
      {
        symptom: { id: 'Laptop terasa lambat saat render', en: 'Laptop slows down during rendering' },
        solution: {
          id: 'Tutup tab browser berat lain, kurangi jumlah partikel/blur berlebih, dan uji render durasi pendek (5–10 detik) lebih dulu.',
          en: 'Close heavy browser tabs, avoid excessive blur/particles, and test rendering a short 5–10 second clip first.',
        },
      },
    ],
    checklist: [
      { id: 'Node.js LTS dan Git terpasang dan terbaca di terminal.', en: 'Node.js LTS and Git are installed and recognized in terminal.' },
      { id: 'Proyek Remotion dibuat memakai `npx create-video@latest --skills`.', en: 'Remotion project initialized with `npx create-video@latest --skills`.' },
      { id: 'Pratinjau animasi dicek penuh di Remotion Studio tanpa teks terpotong.', en: 'Animation preview verified end-to-end in Remotion Studio with no clipped text.' },
      { id: 'File MP4 berhasil dirender dan diputar normal.', en: 'MP4 file rendered cleanly and plays back normally.' },
    ],
    honestSampleNote: {
      id: 'Catatan Jujur: Tutorial ini menyajikan langkah kerja berbasis teks dan perintah terverifikasi tanpa video contoh bawaan. Anda dapat menguji hasil langsung di Remotion Studio lokal Anda.',
      en: 'Honest Note: This tutorial provides verified text steps and commands without a fabricated embedded output video. Preview your real render directly in local Remotion Studio.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'video-motion-graphic',
        label: { id: 'Buka Master Prompt Motion Graphic', en: 'Open Motion Graphic Master Prompts' },
      },
      {
        type: 'tutorial',
        tutorialId: 'sebelas-komponen-skill-remotion-antigravity',
        label: { id: 'Lanjut ke 11 Komponen Remotion', en: 'Next: 11 Remotion Components' },
      },
    ],
    keywords: ['motion graphics', 'remotion', 'claude code', 'laptop spek rendah', 'render', 'mp4', 'video'],
  },
  {
    id: 'enam-langkah-video-reels-claude-desktop',
    track: 'motion-graphics',
    order: 2,
    title: {
      id: 'Enam Langkah Cepat Membuat Video Reels AI di Claude Desktop',
      en: 'Six Quick Steps to Build AI Reels Videos in Claude Desktop',
    },
    subtitle: {
      id: 'Memanfaatkan Mode Lokal Claude Desktop dan folder proyek lokal untuk menyusun video vertikal 9:16 tanpa aplikasi desain tambahan.',
      en: 'Using Claude Desktop Local Mode and a dedicated local folder to build vertical 9:16 videos without extra design tools.',
    },
    difficulty: 'Pemula',
    estimatedTime: { id: '25–35 menit', en: '25–35 mins' },
    sourceDoc: 'panduan-motion-graphics-ai-claude-dan-antigravity.pdf',
    expectedOutcome: {
      id: 'Satu video vertikal Reels/Shorts (9:16) hasil kolaborasi Claude Desktop Mode Lokal pada folder proyek Remotion lokal.',
      en: 'One vertical Reels/Shorts (9:16) video built via Claude Desktop Local Mode inside your local Remotion project folder.',
    },
    suitableFor: [
      {
        id: 'Pengguna pemula yang lebih nyaman memakai antarmuka aplikasi desktop daripada terminal murni.',
        en: 'Beginners who prefer a desktop app interface over working purely in a command-line terminal.',
      },
      {
        id: 'Kreator Reels/TikTok/Shorts yang ingin cepat mengubah ide teks menjadi animasi vertikal.',
        en: 'Reels/TikTok/Shorts creators turning text scripts into vertical motion graphics quickly.',
      },
    ],
    requiredToolsAndAccounts: [
      {
        name: 'Claude Desktop (Mode Lokal / Code)',
        note: { id: 'Aplikasi resmi desktop; fitur lokal/coding memerlukan paket akun yang mendukung.', en: 'Official desktop app; local coding capabilities require a supported Claude plan.' },
        costStatus: 'paid-account-needed',
      },
      {
        name: 'Node.js LTS & Remotion',
        note: { id: 'Gratis untuk menjalankan pratinjau lokal dan render video.', en: 'Free for local preview and video rendering.' },
        costStatus: 'free-open-source',
      },
    ],
    prerequisites: [
      {
        id: 'Aplikasi Claude Desktop sudah terpasang dan masuk dengan akun Anda.',
        en: 'Claude Desktop is installed and signed in with your account.',
      },
      {
        id: 'Folder proyek lokal sudah disiapkan khusus untuk 1 proyek video (jangan pilih folder dokumen pribadi seluruh komputer).',
        en: 'A dedicated local folder created for 1 video project (never grant access to your entire home folder).',
      },
    ],
    glossary: [
      {
        term: 'Mode Lokal',
        meaning: {
          id: 'Mode kerja di Claude Desktop yang mengizinkan AI membaca dan mengedit file hanya di dalam folder proyek yang Anda pilih.',
          en: 'Working mode in Claude Desktop that lets AI read and edit files strictly inside the project folder you select.',
        },
      },
      {
        term: 'Safe Area (9:16)',
        meaning: {
          id: 'Zona aman di layar video vertikal agar teks tidak tertutup tombol Like, Komentar, atau keterangan di Reels/TikTok.',
          en: 'Safe margin zone on vertical video screens so text is never hidden behind Reels/TikTok UI buttons.',
        },
      },
      {
        term: 'Render',
        meaning: {
          id: 'Menyimpan hasil komposisi animasi menjadi file MP4 final.',
          en: 'Exporting the animated composition into a final MP4 file.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: { id: 'Siapkan folder proyek lokal khusus Reels', en: 'Create a dedicated local folder for your Reel' },
        explanation: {
          id: 'Buat 1 folder baru khusus proyek video (misalnya `reels-edukasi-01`) dan siapkan proyek Remotion di dalamnya agar AI bekerja rapi di ruang terisolasi.',
          en: 'Create one clean folder (e.g. `reels-edukasi-01`) and initialize a Remotion project inside it so AI works safely in isolation.',
        },
        expectedResult: {
          id: 'Folder proyek berdiri sendiri tanpa tercampur file pribadi lain.',
          en: 'Isolated project folder cleanly separated from personal files.',
        },
      },
      {
        stepNumber: 2,
        title: { id: 'Buka Claude Desktop & pilih Mode Lokal pada folder tersebut', en: 'Open Claude Desktop & select Local Mode for that folder' },
        explanation: {
          id: 'Aktifkan sesi kerja lokal di Claude Desktop lalu arahkan izin folder hanya ke folder `reels-edukasi-01`.',
          en: 'Start a local session in Claude Desktop and scope folder permissions strictly to `reels-edukasi-01`.',
        },
        expectedResult: {
          id: 'Claude Desktop menampilkan nama folder proyek aktif yang siap dikerjakan.',
          en: 'Claude Desktop confirms the active local project folder.',
        },
      },
      {
        stepNumber: 3,
        title: { id: 'Kirim naskah singkat & kunci rasio 9:16 + Safe Area', en: 'Send a short script & lock 9:16 + Safe Area' },
        explanation: {
          id: 'Tuliskan topik, target penonton, durasi (misalnya 15–30 detik), serta aturan zona aman atas dan bawah agar teks tidak tertutup ikon media sosial.',
          en: 'Provide your topic, audience, target length (15–30s), and top/bottom safe margins so captions stay visible.',
        },
        commandOrPrompt:
          'Susun video Reels 9:16 (1080x1920) berdurasi 20 detik dari poin berikut: [tulis 3 poin singkat Anda]. Beri margin aman minimal 180px di atas dan 260px di bawah. Tampilkan storyboard per detik dulu sebelum mengedit file.',
        commandLabel: { id: 'Template Brief ke Claude Desktop', en: 'Brief Template for Claude Desktop' },
        expectedResult: {
          id: 'Claude mengusulkan pembagian adegan per detik yang jelas untuk Anda tinjau.',
          en: 'Claude proposes a second-by-second storyboard for your review.',
        },
      },
      {
        stepNumber: 4,
        title: { id: 'Setujui storyboard lalu minta AI membangun animasi', en: 'Approve the storyboard and let AI build the animation' },
        explanation: {
          id: 'Setelah urutan teks dan tempo terasa pas, beri persetujuan agar Claude membuat/memperbarui komponen adegan di folder proyek.',
          en: 'Once wording and pacing look right, approve the plan so Claude builds the scene components in your project folder.',
        },
        expectedResult: {
          id: 'File komposisi animasi tersusun otomatis tanpa error sintaks.',
          en: 'Animation composition files are generated cleanly without syntax errors.',
        },
      },
      {
        stepNumber: 5,
        title: { id: 'Pratinjau di browser & lakukan revisi terarah', en: 'Preview in browser & request focused revisions' },
        explanation: {
          id: 'Putar hasilnya di Remotion Studio. Jika teks terlalu cepat atau kontras kurang jelas, sebutkan detik spesifiknya (misalnya "pada detik 04–07 perbesar judul 20%").',
          en: 'Play the preview in Remotion Studio. If text moves too fast or lacks contrast, cite exact timestamps (e.g. "at 04–07s increase title size by 20%").',
        },
        expectedResult: {
          id: 'Revisi diterapkan tepat pada adegan yang dimaksud tanpa merusak adegan lain.',
          en: 'Targeted revisions update only the requested scene cleanly.',
        },
      },
      {
        stepNumber: 6,
        title: { id: 'Render video final & cek ulang di layar ponsel', en: 'Render final MP4 & review on a phone screen' },
        explanation: {
          id: 'Ekspor ke format MP4, lalu kirim ke ponsel (bisa lewat LocalSend di tab Tools & Repository) untuk mengecek keterbacaan teks sebelum dipublikasikan.',
          en: 'Export to MP4, then send to your phone (e.g. via LocalSend in Tools & Repositories) to verify text legibility before posting.',
        },
        expectedResult: {
          id: 'Video 9:16 tajam, teks terbaca nyaman di layar HP, dan siap diunggah ke Reels/TikTok/Shorts.',
          en: 'Crisp 9:16 video with comfortable mobile readability ready for Reels/TikTok/Shorts.',
        },
      },
    ],
    troubleshooting: [
      {
        symptom: { id: 'Claude Desktop tidak bisa mengedit file di folder', en: 'Claude Desktop cannot edit files in the folder' },
        solution: {
          id: 'Pastikan Anda membuka sesi di Mode Lokal/Code dan sudah menyetujui izin akses untuk folder proyek yang benar.',
          en: 'Confirm you are in Local/Code mode and granted directory permission for the right project folder.',
        },
      },
      {
        symptom: { id: 'Teks di bagian bawah video tertutup caption Reels/TikTok', en: 'Bottom text gets covered by Reels/TikTok captions' },
        solution: {
          id: 'Minta AI menaikkan posisi konten utama ke area tengah dan sisakan ruang kosong minimal 240–280px di bagian bawah.',
          en: 'Ask the AI to shift content upward and leave at least 240–280px clear space at the bottom.',
        },
      },
    ],
    checklist: [
      { id: 'Folder proyek lokal terpisah dari dokumen pribadi.', en: 'Local project folder is isolated from personal documents.' },
      { id: 'Storyboard disetujui sebelum AI mengubah kode animasi.', en: 'Storyboard approved before AI edited animation code.' },
      { id: 'Zona aman 9:16 dicek untuk bagian atas dan bawah layar.', en: '9:16 safe margins verified for top and bottom overlays.' },
      { id: 'Video MP4 sudah ditinjau langsung di layar ponsel.', en: 'Final MP4 reviewed on a real phone screen.' },
    ],
    honestSampleNote: {
      id: 'Catatan Jujur: Tidak ada sampel video hasil render fiktif yang disematkan. Gunakan pratinjau Remotion Studio lokal Anda untuk verifikasi visual nyata.',
      en: 'Honest Note: No fabricated rendered video preview is embedded here. Use your local Remotion Studio preview for real visual verification.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'video-motion-graphic',
        label: { id: 'Buka Master Prompt Motion Graphic', en: 'Open Motion Graphic Master Prompts' },
      },
      {
        type: 'repo',
        repoId: 'localsend',
        label: { id: 'Lihat LocalSend untuk Kirim ke HP', en: 'View LocalSend to Send to Phone' },
      },
    ],
    keywords: ['reels', 'claude desktop', 'mode lokal', '9:16', 'shorts', 'tiktok', 'motion graphics'],
  },
  {
    id: 'sebelas-komponen-skill-remotion-antigravity',
    track: 'motion-graphics',
    order: 3,
    title: {
      id: 'Mengenal & Memasang 11 Komponen/Skill Remotion pada Google Antigravity',
      en: 'Understand & Install 11 Remotion Components/Skills on Google Antigravity',
    },
    subtitle: {
      id: 'Membedakan Skill resmi, Library npm resmi, Pola Komunitas, dan Project Guardrail dengan urutan pasang prioritas #1, #9, dan #11.',
      en: 'Distinguishing Official Skills, Official npm Libraries, Community Patterns, and Project Guardrails — starting with priority #1, #9, and #11.',
    },
    difficulty: 'Menengah',
    estimatedTime: { id: '30–40 menit', en: '30–40 mins' },
    sourceDoc: 'panduan-motion-graphics-ai-claude-dan-antigravity.pdf',
    expectedOutcome: {
      id: 'Workspace Google Antigravity + Remotion yang terstruktur dengan fondasi stabilitas (#1 Official Skill, #9 Font Loading Guardrails, #11 Project Rules & Visual QA) sebelum menambah komponen lain.',
      en: 'A structured Google Antigravity + Remotion workspace anchored by stability foundations (#1 Official Skill, #9 Font Guardrails, #11 Project Rules & Visual QA).',
    },
    suitableFor: [
      {
        id: 'Kreator yang sudah mencoba 1 video Remotion dan ingin hasil motion graphics jauh lebih konsisten.',
        en: 'Creators who tried 1 Remotion video and want far more consistent visual quality.',
      },
      {
        id: 'Pengguna Google Antigravity atau AI coding agent lain yang ingin menata folder `.agent/skills` dan `.agent/rules`.',
        en: 'Users of Google Antigravity or similar AI coding agents organizing `.agent/skills` and `.agent/rules`.',
      },
    ],
    requiredToolsAndAccounts: [
      {
        name: 'Google Antigravity / AI Coding Workspace',
        note: { id: 'Cek ketersediaan akun & kuota pada platform resmi yang Anda pakai.', en: 'Check account availability & usage limits on your chosen coding platform.' },
        costStatus: 'check-official',
      },
      {
        name: 'Node.js LTS & Remotion',
        note: { id: 'Gratis untuk instalasi paket resmi npm (`@remotion/*`).', en: 'Free for installing official `@remotion/*` npm packages.' },
        costStatus: 'free-open-source',
      },
    ],
    prerequisites: [
      {
        id: 'Sudah memiliki proyek Remotion aktif di komputer lokal.',
        en: 'An existing Remotion project on your local machine.',
      },
      {
        id: 'Memahami bahwa tidak semua dari 11 item adalah paket npm — lihat klasifikasi jujur di tab AI Skills & Komponen.',
        en: 'Understand that not all 11 items are npm packages — see the honest classification in the AI Skills & Components tab.',
      },
    ],
    glossary: [
      {
        term: 'Official Agent Skill',
        meaning: {
          id: 'Panduan resmi dari pembuat framework (`remotion-dev/skills`) agar AI selalu memakai API yang benar.',
          en: 'Official guidance from the framework authors (`remotion-dev/skills`) so AI uses valid APIs.',
        },
      },
      {
        term: 'Guardrail (.agent/rules)',
        meaning: {
          id: 'File aturan ketat di proyek yang melarang kesalahan berulang (seperti teks keluar batas layar atau animasi non-deterministik).',
          en: 'Strict project rule files preventing recurring bugs (such as clipped text or non-deterministic animations).',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: { id: 'Pasang Fondasi #1: Remotion Official Agent Skill (Perintah Terverifikasi)', en: 'Install Foundation #1: Remotion Official Agent Skill (Verified Command)' },
        explanation: {
          id: 'Pasang skill resmi Remotion menggunakan perintah CLI resmi. Jangan memakai `npx skills @remotion/skills` karena paket npm `@remotion/skills` tidak tersedia di registry npm.',
          en: 'Install the official Remotion skill using the verified CLI command. Do NOT run `npx skills @remotion/skills` as `@remotion/skills` does not exist on npm.',
        },
        commandOrPrompt: 'npx remotion skills add\n# atau untuk proyek baru:\nnpx create-video@latest --skills\n# atau langsung dari repo resmi:\nnpx skills add remotion-dev/skills',
        commandLabel: { id: 'Perintah Resmi Terverifikasi', en: 'Verified Official Commands' },
        expectedResult: {
          id: 'Folder skill resmi Remotion terpasang di workspace sehingga agen AI otomatis membacanya.',
          en: 'Official Remotion skill files are added to your workspace for the AI agent to read.',
        },
      },
      {
        stepNumber: 2,
        title: { id: 'Pasang Fondasi #9: Font Loading Guardrails (@remotion/google-fonts)', en: 'Install Foundation #9: Font Loading Guardrails (@remotion/google-fonts)' },
        explanation: {
          id: 'Pasang paket npm resmi `@remotion/google-fonts` agar huruf yang dipilih selalu termuat penuh sebelum frame video dirender.',
          en: 'Install the official `@remotion/google-fonts` package so fonts finish loading before every rendered frame.',
        },
        commandOrPrompt: 'npm install @remotion/google-fonts',
        commandLabel: { id: 'Instalasi Library Resmi #9', en: 'Install Official Library #9' },
        expectedResult: {
          id: '`@remotion/google-fonts` tercantum di `package.json` tanpa error instalasi.',
          en: '`@remotion/google-fonts` appears in `package.json` cleanly.',
        },
      },
      {
        stepNumber: 3,
        title: { id: 'Buat Fondasi #11: Project Rules & Visual QA Self-Check', en: 'Create Foundation #11: Project Rules & Visual QA Self-Check' },
        explanation: {
          id: 'Buat file `.agent/rules/video-qa.md` yang mengunci rasio 9:16 (1080x1920), zona aman teks, pencatatan progres, dan pemeriksaan visual di browser sebelum render akhir.',
          en: 'Create `.agent/rules/video-qa.md` locking 9:16 (1080x1920), text safe zones, progress notes, and mandatory browser visual QA before final render.',
        },
        commandOrPrompt:
          '# Aturan Proyek Video\n- Rasio default: 1080x1920 (9:16), 30fps.\n- Safe area: kosongkan minimal 180px atas & 260px bawah.\n- Semua animasi angka/gerak wajib memakai useCurrentFrame() + interpolate()/spring().\n- Wajib verifikasi visual di Remotion Studio sebelum render MP4.',
        commandLabel: { id: 'Isi File .agent/rules/video-qa.md', en: 'Contents of .agent/rules/video-qa.md' },
        expectedResult: {
          id: 'Agen AI mengikuti standar kualitas yang konsisten di setiap revisi video.',
          en: 'AI agent follows consistent visual quality guardrails on every revision.',
        },
      },
      {
        stepNumber: 4,
        title: { id: 'Tambahkan Library Resmi (#6, #7, #8) hanya sesuai kebutuhan video', en: 'Add Official Libraries (#6, #7, #8) only when needed' },
        explanation: {
          id: 'Jangan memasang semua paket sekaligus bila belum dipakai. Pasang `@remotion/captions` untuk subtitle, `@remotion/media-utils` untuk visual reaktif audio, atau `@remotion/paths` + `lucide-react` untuk ikon/garis vektor.',
          en: 'Install extra official packages only as needed: `@remotion/captions` for captions, `@remotion/media-utils` for audio reactivity, or `@remotion/paths` + `lucide-react` for vectors.',
        },
        commandOrPrompt: 'npm install @remotion/captions @remotion/media-utils @remotion/paths lucide-react',
        commandLabel: { id: 'Library Resmi Opsional', en: 'Optional Official Libraries' },
        expectedResult: {
          id: 'Paket tambahan terpasang rapi tanpa mengganggu proyek utama.',
          en: 'Optional libraries install cleanly without bloating unused scenes.',
        },
      },
      {
        stepNumber: 5,
        title: { id: 'Tambahkan Pola Komunitas (#2–#5) & Guardrail Counter (#10) bertahap', en: 'Layer Community Patterns (#2–#5) & Counter Guardrail (#10) gradually' },
        explanation: {
          id: 'Tambahkan aturan kamera (#2), tipografi kinetik (#3), latar adegan (#4), komponen UI (#5), dan aturan counter deterministik (#10) satu per satu sambil menguji hasilnya di Remotion Studio.',
          en: 'Add camera motion (#2), kinetic typography (#3), scene backgrounds (#4), micro-UI (#5), and deterministic counters (#10) one at a time while checking Remotion Studio.',
        },
        expectedResult: {
          id: 'Setiap komponen baru teruji dampaknya dan mudah dibatalkan bila memperlambat render.',
          en: 'Each added component is verified in isolation and easy to roll back if needed.',
        },
      },
    ],
    troubleshooting: [
      {
        symptom: { id: 'Error 404 saat menjalankan `npx skills @remotion/skills` dari catatan lama', en: '404 error when running legacy `npx skills @remotion/skills`' },
        solution: {
          id: 'Gunakan perintah terverifikasi: `npx remotion skills add` atau `npx skills add remotion-dev/skills` (sumber GitHub resmi `remotion-dev/skills`).',
          en: 'Use the verified commands: `npx remotion skills add` or `npx skills add remotion-dev/skills` (official GitHub repo `remotion-dev/skills`).',
        },
      },
      {
        symptom: { id: 'Animasi angka/grafik loncat-loncat saat dirender', en: 'Animated counters/charts jitter during render' },
        solution: {
          id: 'Terapkan Guardrail #10: ganti semua `setInterval` atau animasi CSS dengan perhitungan berbasis `useCurrentFrame()` dan `interpolate()`.',
          en: 'Apply Guardrail #10: replace `setInterval` or CSS animations with `useCurrentFrame()` and `interpolate()`.',
        },
      },
    ],
    checklist: [
      { id: 'Fondasi #1 (Remotion Official Agent Skill) terpasang dengan perintah terverifikasi.', en: 'Foundation #1 (Remotion Official Agent Skill) installed via verified command.' },
      { id: 'Fondasi #9 (`@remotion/google-fonts`) terpasang untuk mencegah bug font.', en: 'Foundation #9 (`@remotion/google-fonts`) installed to prevent font fallback bugs.' },
      { id: 'Fondasi #11 (`.agent/rules/video-qa.md`) dibuat untuk kunci rasio & safe area.', en: 'Foundation #11 (`.agent/rules/video-qa.md`) created to enforce ratio & safe areas.' },
      { id: 'Komponen tambahan (#2–#8, #10) hanya dipasang sesuai kebutuhan video.', en: 'Additional components (#2–#8, #10) added selectively as needed.' },
    ],
    honestSampleNote: {
      id: 'Catatan Jujur: Klasifikasi lengkap ke-11 komponen (Official Skill vs Official Library vs Community Pattern vs Project Guardrail) dapat dilihat langsung pada tab "AI Skills & Komponen".',
      en: 'Honest Note: The complete honest classification of all 11 components (Official Skill vs Official Library vs Community Pattern vs Project Guardrail) is listed in the "AI Skills & Components" tab.',
    },
    relatedLinks: [
      {
        type: 'subcategory',
        subCategoryId: 'video-motion-graphic',
        label: { id: 'Buka Master Prompt Motion Graphic', en: 'Open Motion Graphic Master Prompts' },
      },
      {
        type: 'tutorial',
        tutorialId: 'motion-graphics-claude-code-remotion',
        label: { id: 'Lihat Tutorial Dasar Remotion', en: 'View Remotion Basics Tutorial' },
      },
    ],
    keywords: ['antigravity', 'remotion', '11 skill', 'google fonts', 'captions', 'visual qa', 'guardrail'],
  },
  {
    id: 'promaster-hemat-kredit',
    track: 'claude-n8n',
    order: 4,
    title: {
      id: 'Merapikan Instruksi AI & Hemat Limit Kredit dengan Prompt Master (Promaster)',
      en: 'Refine AI Instructions & Save Credit Limits with Prompt Master (Promaster)',
    },
    subtitle: {
      id: 'Mengubah brief singkat yang kabur menjadi instruksi terstruktur sehingga AI tidak berulang kali revisi yang memboroskan kuota.',
      en: 'Turning vague prompts into structured instructions so AI needs fewer costly revision loops.',
    },
    difficulty: 'Pemula',
    estimatedTime: { id: '15–20 menit', en: '15–20 mins' },
    sourceDoc: 'panduan-claude-code-skill-dan-otomasi-n8n.pdf',
    expectedOutcome: {
      id: 'Alur penyusunan instruksi yang lebih rapi menggunakan repositori `nidhinjs/prompt-master` (MIT) atau pola Kompleks Smart Prompt sebelum menjalankan tugas besar di Claude Code.',
      en: 'A cleaner instruction-refinement workflow using `nidhinjs/prompt-master` (MIT) or Complex Smart Prompt before running large tasks in Claude Code.',
    },
    suitableFor: [
      {
        id: 'Pengguna Claude Code atau AI coding agent yang sering kehabisan limit karena harus bolak-balik merevisi hasil.',
        en: 'Claude Code or AI agent users who hit credit limits quickly due to repeated revision loops.',
      },
      {
        id: 'Pemula yang kesulitan mengubah ide di kepala menjadi instruksi teknis yang jelas.',
        en: 'Beginners who struggle turning rough ideas into crisp, unambiguous instructions.',
      },
    ],
    requiredToolsAndAccounts: [
      {
        name: 'Git & Repositori Prompt Master (Promaster)',
        note: { id: 'Open-source (MIT) di github.com/nidhinjs/prompt-master.', en: 'Open-source (MIT) at github.com/nidhinjs/prompt-master.' },
        costStatus: 'free-open-source',
      },
      {
        name: 'Claude Code / AI Coding Agent pilihan Anda',
        note: { id: 'Mengikuti paket/kuota masing-masing platform AI.', en: 'Subject to your chosen AI platform plan/quota.' },
        costStatus: 'check-official',
      },
    ],
    prerequisites: [
      {
        id: 'Pahami dulu bahwa 1 prompt yang jelas + titik berhenti (STOP) jauh lebih hemat daripada 5 revisi darurat.',
        en: 'Understand that 1 clear prompt with a STOP gate saves far more quota than 5 reactive fixes.',
      },
      {
        id: 'Tinjau file README & LICENSE di `https://github.com/nidhinjs/prompt-master` sebelum memasang di lingkungan kerja Anda.',
        en: 'Review the README & LICENSE at `https://github.com/nidhinjs/prompt-master` before installing locally.',
      },
    ],
    glossary: [
      {
        term: 'AI Perencana',
        meaning: {
          id: 'AI yang membantu menyusun rencana kerja, struktur, dan klarifikasi sebelum eksekusi.',
          en: 'AI acting as planner to structure scope, steps, and clarifications before execution.',
        },
      },
      {
        term: 'AI Pelaksana',
        meaning: {
          id: 'AI yang menjalankan instruksi untuk menghasilkan kode atau konten akhir setelah rencana disetujui.',
          en: 'AI acting as executor to build code or final deliverables after the plan is approved.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: { id: 'Buka repositori resmi Prompt Master & baca README', en: 'Open the official Prompt Master repo & read the README' },
        explanation: {
          id: 'Kunjungi `https://github.com/nidhinjs/prompt-master` untuk memeriksa struktur folder skill, kompatibilitas terbaru, dan lisensi MIT.',
          en: 'Visit `https://github.com/nidhinjs/prompt-master` to check its skill folder structure, compatibility, and MIT license.',
        },
        expectedResult: {
          id: 'Anda mengetahui persis file apa yang akan dipasang ke proyek atau folder skill lokal.',
          en: 'You know exactly which files will be installed into your local skill folder.',
        },
      },
      {
        stepNumber: 2,
        title: { id: 'Pasang sesuai panduan README atau pakai Kompleks Smart Prompt di PolaAI', en: 'Install per README or compose with PolaAI Complex Smart Prompt' },
        explanation: {
          id: 'Ikuti instruksi pemasangan dari README Promaster untuk sesi Claude Code Anda. Untuk pekerjaan cepat tanpa instalasi, Anda juga bisa langsung menyusun struktur 6 komponen (ROLE, TASK, CONTEXT, REASONING, STOP, OUTPUT) lewat menu Kompleks Smart Prompt di PolaAI.',
          en: 'Follow Promaster’s README install steps for Claude Code. For zero-install drafting, you can also structure the 6 components directly in PolaAI’s Complex Smart Prompt tool.',
        },
        expectedResult: {
          id: 'Instruksi mentah Anda berubah menjadi brief terstruktur yang siap diperiksa.',
          en: 'Your rough brief becomes a structured, inspectable instruction.',
        },
      },
      {
        stepNumber: 3,
        title: { id: 'Pisahkan tahap AI Perencana dan AI Pelaksana', en: 'Separate AI Planner and AI Executor phases' },
        explanation: {
          id: 'Minta AI Perencana merangkum ruang lingkup & mengajukan pertanyaan klarifikasi dulu. Baru setelah rencana disetujui, kirim ke AI Pelaksana untuk mengerjakan kode/hasil akhir.',
          en: 'Have the AI Planner confirm scope and clarify gaps first. Only after approval, pass the finalized plan to the AI Executor.',
        },
        expectedResult: {
          id: 'Kesalahpahaman terdeteksi di awal sebelum AI menulis puluhan file yang salah.',
          en: 'Misunderstandings are caught early before the AI generates dozens of wrong files.',
        },
      },
      {
        stepNumber: 4,
        title: { id: 'Evaluasi hasil & simpan pola prompt yang berhasil', en: 'Verify output & save reusable prompt patterns' },
        explanation: {
          id: 'Catat bagian mana yang paling efektif mengurangi revisi (misalnya daftar batasan atau format output yang tegas) untuk dipakai kembali pada tugas berikutnya.',
          en: 'Note which sections prevented rework (such as explicit constraints or output formats) and reuse them on future tasks.',
        },
        expectedResult: {
          id: 'Jumlah iterasi revisi berkurang dan pemakaian limit kredit lebih terkendali.',
          en: 'Fewer wasted revision cycles and tighter control over AI credit limits.',
        },
      },
    ],
    troubleshooting: [
      {
        symptom: { id: 'Prompt hasil perbaikan terasa terlalu panjang dan rumit', en: 'Refined prompt feels overly long and complex' },
        solution: {
          id: 'Untuk tugas ringan/sederhana, tetap gunakan Master Prompt Builder standar PolaAI. Pakai struktur 6 komponen atau Promaster terutama untuk tugas kompleks multi-tahap.',
          en: 'For light tasks, stick to PolaAI’s standard Master Prompt Builder. Reserve Promaster or 6-component prompts for complex multi-stage work.',
        },
      },
    ],
    checklist: [
      { id: 'README dan lisensi `nidhinjs/prompt-master` sudah diperiksa.', en: 'Checked README and license of `nidhinjs/prompt-master`.' },
      { id: 'Instruksi menyertakan batas berhenti (STOP) sebelum eksekusi besar.', en: 'Instruction includes a STOP gate before large execution.' },
      { id: 'Peran AI Perencana dan AI Pelaksana dipisahkan secara sadar.', en: 'AI Planner and AI Executor steps are cleanly separated.' },
    ],
    honestSampleNote: {
      id: 'Catatan Jujur: Tutorial ini tidak menampilkan klaim angka bintang GitHub atau jaminan persentase hemat kredit tertentu. Penghematan bergantung pada kompleksitas proyek dan disiplin spesifikasi Anda.',
      en: 'Honest Note: This tutorial avoids unverified GitHub star counts or guaranteed credit-saving percentages. Real savings depend on project scope and specification clarity.',
    },
    relatedLinks: [
      {
        type: 'smart-prompt',
        smartCategory: 'vibe-coding',
        label: { id: 'Buka Kompleks Smart Prompt', en: 'Open Complex Smart Prompt' },
      },
      {
        type: 'subcategory',
        subCategoryId: 'vibe-coding-fullstack',
        label: { id: 'Buka Playbook Vibe Coding', en: 'Open Vibe Coding Playbook' },
      },
    ],
    keywords: ['promaster', 'prompt master', 'hemat kredit', 'limit', 'claude code', 'smart prompt'],
  },
  {
    id: 'lima-repo-pendukung-claude-code',
    track: 'claude-n8n',
    order: 5,
    title: {
      id: 'Memahami 5 Repositori Pendukung Claude Code (Humanizer, UI/UX Pro Max, Last 30 Days, Ponytail, REA)',
      en: 'Understanding 5 Supporting Claude Code Repositories (Humanizer, UI/UX Pro Max, Last 30 Days, Ponytail, REA)',
    },
    subtitle: {
      id: 'Cara membedakan skill, plugin, library, dan repository sebelum memilih komponen yang benar-benar relevan untuk proyek Anda.',
      en: 'How to distinguish skills, plugins, libraries, and repositories before adopting what genuinely fits your project.',
    },
    difficulty: 'Menengah',
    estimatedTime: { id: '20–30 menit', en: '20–30 mins' },
    sourceDoc: 'panduan-claude-code-skill-dan-otomasi-n8n.pdf',
    expectedOutcome: {
      id: 'Pemahaman jernih tentang fungsi masing-masing dari 5 repositori pendukung Claude Code serta checklist evaluasi aman sebelum memasang skrip/skill pihak ketiga.',
      en: 'Clear understanding of all 5 supporting Claude Code repositories plus a safe evaluation checklist before installing third-party skills/scripts.',
    },
    suitableFor: [
      {
        id: 'Developer dan Vibe Coder yang ingin meningkatkan kualitas UI, tulisan, dan alur riset di Claude Code.',
        en: 'Developers and Vibe Coders improving UI craft, writing clarity, and research workflows in Claude Code.',
      },
    ],
    requiredToolsAndAccounts: [
      {
        name: 'GitHub Browser & Claude Code (opsional)',
        note: { id: 'Semua 5 repositori publik dapat ditinjau gratis di GitHub; cek lisensi masing-masing.', en: 'All 5 public repos can be inspected free on GitHub; check each license.' },
        costStatus: 'check-official',
      },
    ],
    prerequisites: [
      {
        id: 'Jangan memasang semua repositori sekaligus — pilih 1 yang langsung menjawab masalah proyek saat ini.',
        en: 'Do not install all 5 repos at once — pick 1 that directly addresses your current bottleneck.',
      },
    ],
    glossary: [
      {
        term: 'Skill vs Plugin vs Library vs Repository',
        meaning: {
          id: 'Skill = file panduan/aturan untuk AI; Plugin/MCP = konektor tool aktif; Library = paket kode npm/Python; Repository = wadah kode di GitHub yang bisa berisi salah satunya.',
          en: 'Skill = instruction/rule files for AI; Plugin/MCP = active tool connector; Library = installable code package; Repository = GitHub code host containing any of these.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: { id: 'Kenali 4 jenis artefak: Skill, Plugin, Library, dan Repository', en: 'Distinguish the 4 artifact types: Skill, Plugin, Library, Repository' },
        explanation: {
          id: 'Sebelum menyalin perintah dari internet, cek apakah repositori tersebut hanya berisi file Markdown instruksi (Skill) atau menjalankan kode/skrip di mesin Anda (Plugin/CLI). Risiko keamanannya berbeda.',
          en: 'Before running any command, check whether a repo only contains Markdown instruction files (Skill) or executes scripts on your machine (Plugin/CLI). Their risk profiles differ.',
        },
        expectedResult: {
          id: 'Anda tahu mana yang aman dibaca sebagai aturan teks dan mana yang butuh audit skrip dulu.',
          en: 'You know which items are plain text rules vs executable scripts needing review.',
        },
      },
      {
        stepNumber: 2,
        title: { id: 'Petakan kebutuhan Anda ke 5 repositori yang tepat', en: 'Map your need to the right repository among the 5' },
        explanation: {
          id: '1) `Humanizer` untuk merapikan gaya tulisan agar lebih natural. 2) `UI/UX Pro Max` untuk standar desain antarmuka web. 3) `Last 30 Days` untuk pola riset topik terkini (membutuhkan akses pencarian yang terkonfigurasi). 4) `Ponytail` & 5) `REA` sebagai referensi pendukung ekosistem — tinjau README masing-masing untuk melihat kecocokan fitur aktual.',
          en: '1) `Humanizer` for natural writing polish. 2) `UI/UX Pro Max` for sharper web UI standards. 3) `Last 30 Days` for recent topic research patterns (requires configured search access). 4) `Ponytail` & 5) `REA` as supporting ecosystem repos — inspect each README for exact current capabilities.',
        },
        expectedResult: {
          id: 'Anda memilih maksimal 1–2 repositori yang benar-benar relevan, bukan menumpuk konflik aturan.',
          en: 'You pick only 1–2 relevant repos instead of stacking conflicting rules.',
        },
      },
      {
        stepNumber: 3,
        title: { id: 'Lakukan pemeriksaan jujur di halaman GitHub (README, LICENSE, aktivitas)', en: 'Run a quick due-diligence check on GitHub (README, LICENSE, activity)' },
        explanation: {
          id: 'Buka tautan resmi di tab AI Skills & Komponen. Pastikan Anda tidak mengandalkan klaim jumlah bintang atau klaim "memori/integrasi otomatis" dari ringkasan pihak ketiga tanpa melihat kode dan dokumentasinya sendiri.',
          en: 'Open the verified links in the AI Skills & Components tab. Never rely on unverified star counts or "automatic memory/integration" claims without checking the actual README and code.',
        },
        expectedResult: {
          id: 'Keputusan memasang atau melewati suatu repositori didasarkan pada fakta di repo resmi.',
          en: 'Your install/skip decision is based on firsthand facts from the official repository.',
        },
      },
      {
        stepNumber: 4,
        title: { id: 'Uji di satu cabang/folder eksperimen terlebih dahulu', en: 'Test in an isolated branch or scratch folder first' },
        explanation: {
          id: 'Pasang 1 skill di folder proyek uji coba, lalu jalankan 1 tugas kecil untuk melihat apakah hasilnya benar-benar meningkat sebelum dibawa ke proyek utama.',
          en: 'Install 1 skill in a scratch folder and run 1 small task to verify real improvement before adopting it in your main project.',
        },
        expectedResult: {
          id: 'Proyek utama tetap bersih dan bebas konflik instruksi.',
          en: 'Your main project stays clean and free from conflicting AI rules.',
        },
      },
    ],
    troubleshooting: [
      {
        symptom: { id: 'AI menjadi lambat atau bingung setelah memasang banyak skill sekaligus', en: 'AI slows down or gets confused after installing too many skills' },
        solution: {
          id: 'Nonaktifkan atau hapus skill yang tidak relevan dengan tugas aktif; terlalu banyak file aturan membuat konteks prompt membengkak.',
          en: 'Disable or remove skills unrelated to the active task; too many rule files bloat prompt context.',
        },
      },
    ],
    checklist: [
      { id: 'Memahami perbedaan Skill, Plugin, Library, dan Repository.', en: 'Understands Skill vs Plugin vs Library vs Repository.' },
      { id: 'Memeriksa README & LICENSE langsung di GitHub sebelum memasang.', en: 'Checked README & LICENSE directly on GitHub before installing.' },
      { id: 'Menguji maksimal 1 skill baru pada folder/cabang eksperimen.', en: 'Tested at most 1 new skill in a scratch folder/branch.' },
    ],
    honestSampleNote: {
      id: 'Catatan Jujur: PolaAI tidak mengklaim angka bintang GitHub yang tidak terverifikasi maupun fitur memori/integrasi otomatis tanpa konfigurasi. Tautan langsung ke 5 repositori tersedia di tab AI Skills & Komponen.',
      en: 'Honest Note: PolaAI does not publish unverified GitHub star counts or claim automatic out-of-the-box memory/integrations. Direct links to all 5 repos live in the AI Skills & Components tab.',
    },
    relatedLinks: [
      {
        type: 'pillar',
        pillarId: 'dev-uiux',
        label: { id: 'Buka Kategori Dev & UI/UX Lab', en: 'Open Dev & UI/UX Lab Pillar' },
      },
      {
        type: 'subcategory',
        subCategoryId: 'uiux-design-upgrade',
        label: { id: 'Buka Playbook UI/UX Design Upgrade', en: 'Open UI/UX Design Upgrade Playbook' },
      },
    ],
    keywords: ['humanizer', 'ui/ux pro max', 'last 30 days', 'ponytail', 'rea', 'claude code', 'skill', 'plugin'],
  },
  {
    id: 'otomasi-workflow-n8n-mcp',
    track: 'claude-n8n',
    order: 6,
    title: {
      id: 'Menyiapkan Otomasi Workflow n8n Menggunakan AI Coding Agent, Blackbox CLI & n8n-MCP',
      en: 'Set Up n8n Workflow Automation Using AI Coding Agent, Blackbox CLI & n8n-MCP',
    },
    subtitle: {
      id: 'Menghubungkan AI coding agent ke skema node n8n secara aman menggunakan server `n8n-mcp` tanpa membocorkan API key.',
      en: 'Connecting an AI coding agent to n8n node schemas safely via `n8n-mcp` without leaking API keys.',
    },
    difficulty: 'Menengah',
    estimatedTime: { id: '35–50 menit', en: '35–50 mins' },
    sourceDoc: 'panduan-claude-code-skill-dan-otomasi-n8n.pdf',
    expectedOutcome: {
      id: 'Server `n8n-mcp` terhubung secara lokal ke AI coding agent (Claude Code / Blackbox CLI) dan berhasil memvalidasi serta menguji 1 workflow n8n non-produksi.',
      en: 'A local `n8n-mcp` server connected to your AI coding agent (Claude Code / Blackbox CLI), validating and testing 1 non-production n8n workflow.',
    },
    suitableFor: [
      {
        id: 'Tim operasional, admin, dan developer yang ingin mempercepat pembuatan workflow n8n tanpa sering salah struktur JSON node.',
        en: 'Operations teams, admins, and developers speeding up n8n workflow creation without broken node JSON.',
      },
    ],
    requiredToolsAndAccounts: [
      {
        name: 'Instance n8n (Self-Hosted / Cloud)',
        note: { id: 'Siapkan lingkungan uji coba non-produksi dan buat API Key berizin minimal.', en: 'Prepare a non-production test workspace and a least-privilege API key.' },
        costStatus: 'check-official',
      },
      {
        name: 'Node.js LTS & n8n-MCP (`czlonkowski/n8n-mcp`)',
        note: { id: 'Open-source di github.com/czlonkowski/n8n-mcp; cek README untuk opsi npx/Docker.', en: 'Open-source at github.com/czlonkowski/n8n-mcp; check README for npx/Docker setup.' },
        costStatus: 'free-open-source',
      },
      {
        name: 'AI Coding Agent (Claude Code / Blackbox CLI)',
        note: { id: 'Ikuti prasyarat akun & kuota dari masing-masing CLI yang Anda pilih.', en: 'Follow account & quota requirements of your chosen CLI tool.' },
        costStatus: 'check-official',
      },
    ],
    prerequisites: [
      {
        id: 'Node.js LTS sudah terpasang dan `npx` berjalan normal di terminal.',
        en: 'Node.js LTS installed and `npx` working cleanly in your terminal.',
      },
      {
        id: 'Anda memiliki akses ke instance n8n non-produksi (uji coba) yang terpisah dari alur pelanggan nyata.',
        en: 'Access to a non-production (sandbox) n8n instance separate from live customer workflows.',
      },
    ],
    glossary: [
      {
        term: 'Workflow',
        meaning: {
          id: 'Rangkaian langkah otomatis di n8n (mulai dari pemicu/trigger, pengolahan data, hingga aksi pengiriman) yang berjalan berurutan.',
          en: 'An automated sequence of steps in n8n (trigger -> data processing -> output action) executed in order.',
        },
      },
      {
        term: 'API',
        meaning: {
          id: 'Application Programming Interface — jalur komunikasi resmi agar satu aplikasi (misalnya n8n-MCP) bisa bertukar data secara terkontrol dengan aplikasi lain (n8n).',
          en: 'Application Programming Interface — a structured channel letting one tool (like n8n-MCP) exchange data securely with another (n8n).',
        },
      },
      {
        term: 'MCP (Model Context Protocol)',
        meaning: {
          id: 'Standar koneksi lokal yang memberi AI akses terstruktur ke dokumentasi node dan alat validasi n8n.',
          en: 'Standard local bridge giving AI structured access to n8n node documentation and validation tools.',
        },
      },
    ],
    securityCallout: {
      id: 'Aturan Keamanan Wajib: JANGAN PERNAH menempelkan API Key, token, atau password n8n langsung ke kolom chat AI publik. Simpan selalu di file `.env` atau konfigurasi MCP lokal yang masuk `.gitignore`, jangan pernah commit ke GitHub, gunakan izin minimal (least-privilege), dan uji selalu di workflow non-produksi terlebih dahulu.',
      en: 'Mandatory Security Rule: NEVER paste n8n API keys, tokens, or passwords into public AI chat boxes. Always store secrets in local `.env` or local MCP config files excluded via `.gitignore`, never commit credentials to GitHub, use least-privilege tokens, and always test on non-production workflows first.',
    },
    steps: [
      {
        stepNumber: 1,
        title: { id: 'Verifikasi Node.js & baca dokumentasi resmi `czlonkowski/n8n-mcp`', en: 'Verify Node.js & read official `czlonkowski/n8n-mcp` docs' },
        explanation: {
          id: 'Cek versi Node.js di terminal lalu baca bagian Quick Start di `https://github.com/czlonkowski/n8n-mcp` untuk melihat nama variabel lingkungan terbaru.',
          en: 'Verify Node.js in terminal and review Quick Start at `https://github.com/czlonkowski/n8n-mcp` for the latest environment variable names.',
        },
        commandOrPrompt: 'node -v && npx -v',
        commandLabel: { id: 'Cek Lingkungan Lokal', en: 'Check Local Environment' },
        expectedResult: {
          id: 'Node.js dan npx menampilkan nomor versi tanpa error.',
          en: 'Node.js and npx print version numbers cleanly.',
        },
      },
      {
        stepNumber: 2,
        title: { id: 'Buat API Key n8n di lingkungan non-produksi dengan izin minimal', en: 'Create a least-privilege n8n API key in a non-production instance' },
        explanation: {
          id: 'Masuk ke dashboard n8n uji coba Anda -> Settings -> n8n API -> buat API Key khusus untuk pengembangan lokal. Beri nama yang jelas agar mudah dicabut (revoke) kapan saja.',
          en: 'Open your sandbox n8n dashboard -> Settings -> n8n API -> generate a dedicated local dev API key with a clear label so it can be revoked anytime.',
        },
        securityNote: {
          id: 'Salin API key langsung ke file rahasia lokal (`.env` / secret config) — JANGAN tempel di jendela chat AI.',
          en: 'Copy the API key straight into your local secret file (`.env` / local config) — NEVER paste it in AI chat.',
        },
        expectedResult: {
          id: 'API key tersedia di lingkungan lokal Anda dan dapat dicabut sewaktu-waktu.',
          en: 'API key is ready in your local environment and can be revoked anytime.',
        },
      },
      {
        stepNumber: 3,
        title: { id: 'Simpan kredensial di `.env` lokal & pastikan masuk `.gitignore`', en: 'Store credentials in local `.env` & add `.env` to `.gitignore`' },
        explanation: {
          id: 'Buat file `.env` lokal untuk menyimpan URL instance n8n dan token Anda (dengan nilai placeholder di `.env.example`), lalu pastikan `.env` tercantum di `.gitignore` agar tidak pernah terkirim ke GitHub.',
          en: 'Create a local `.env` file for your n8n URL and token (keep only placeholders in `.env.example`), and verify `.env` is listed in `.gitignore`.',
        },
        commandOrPrompt:
          '# Contoh .env lokal (JANGAN commit ke GitHub)\nN8N_API_URL=https://n8n-sandbox-anda.contoh.com\nN8N_API_KEY=ganti_dengan_token_lokal_anda',
        commandLabel: { id: 'Struktur Variabel Lingkungan (.env)', en: 'Environment Variable Structure (.env)' },
        expectedResult: {
          id: 'Kredensial tersimpan terpisah dari kode sumber dan aman dari `git push`.',
          en: 'Credentials stay isolated from source code and safe from `git push`.',
        },
      },
      {
        stepNumber: 4,
        title: { id: 'Daftarkan `n8n-mcp` ke konfigurasi MCP lokal AI Coding Agent / Blackbox CLI', en: 'Register `n8n-mcp` in your local AI Coding Agent / Blackbox CLI MCP config' },
        explanation: {
          id: 'Tambahkan entri server `n8n-mcp` pada file konfigurasi MCP lokal alat Anda (Claude Code atau Blackbox CLI) dengan merujuk variabel lingkungan lokal sesuai petunjuk resmi repo `czlonkowski/n8n-mcp`.',
          en: 'Add the `n8n-mcp` server entry to your local MCP configuration file (Claude Code or Blackbox CLI), referencing your local environment variables per the official `czlonkowski/n8n-mcp` docs.',
        },
        commandOrPrompt:
          '{\n  "mcpServers": {\n    "n8n-mcp": {\n      "command": "npx",\n      "args": ["-y", "n8n-mcp"],\n      "env": {\n        "MCP_MODE": "stdio",\n        "N8N_API_URL": "${N8N_API_URL}",\n        "N8N_API_KEY": "${N8N_API_KEY}"\n      }\n    }\n  }\n}',
        commandLabel: { id: 'Contoh Konfigurasi MCP Lokal (Sesuaikan dengan Docs Resmi)', en: 'Local MCP Config Example (Verify Against Official Docs)' },
        expectedResult: {
          id: 'Sesi AI coding agent mengenali server `n8n-mcp` dan mampu mencari dokumentasi node n8n.',
          en: 'Your AI coding agent detects `n8n-mcp` and can query n8n node documentation.',
        },
      },
      {
        stepNumber: 5,
        title: { id: 'Rancang & validasi 1 workflow uji coba (non-produksi) dulu', en: 'Design & validate 1 test (non-production) workflow first' },
        explanation: {
          id: 'Minta AI menyusun alur sederhana (misalnya Manual Trigger -> Set Data -> Log/Webhook uji coba), validasi skema node-nya lewat `n8n-mcp`, lalu periksa langsung di UI n8n sebelum mengaktifkan otomatisasi nyata.',
          en: 'Ask the AI to build a simple test workflow (e.g. Manual Trigger -> Set Data -> test log/webhook), validate node schemas via `n8n-mcp`, and inspect it inside the n8n UI before activating anything live.',
        },
        expectedResult: {
          id: 'Workflow uji coba tampil rapi di editor n8n tanpa node merah/error dan lulus 1 kali eksekusi manual.',
          en: 'Test workflow renders cleanly in the n8n editor with zero broken nodes and passes 1 manual run.',
        },
      },
    ],
    troubleshooting: [
      {
        symptom: { id: 'Server `n8n-mcp` gagal terhubung ke instance n8n (401/403)', en: '`n8n-mcp` fails to connect to n8n (401/403)' },
        solution: {
          id: 'Periksa kembali apakah `N8N_API_URL` tidak memiliki slash ganda/salah alamat dan pastikan API Key lokal masih aktif serta memiliki izin yang diperlukan.',
          en: 'Check that `N8N_API_URL` has the right base URL and confirm your local API key is active with required permissions.',
        },
      },
      {
        symptom: { id: 'Tidak sengaja menempelkan API Key di chat atau commit ke GitHub', en: 'Accidentally pasted an API key in chat or committed it to GitHub' },
        solution: {
          id: 'Segera hapus/cabut (revoke) API Key lama di dashboard n8n, buat kunci baru, dan simpan hanya di `.env` lokal yang masuk `.gitignore`.',
          en: 'Immediately revoke the exposed key in n8n settings, generate a new key, and keep it strictly in a git-ignored local `.env`.',
        },
      },
    ],
    checklist: [
      { id: 'Tidak ada API key/secret yang ditempelkan di chat AI atau di-commit ke GitHub.', en: 'Zero API keys/secrets pasted in AI chat or committed to GitHub.' },
      { id: 'File `.env` masuk `.gitignore` dan memakai token non-produksi berizin minimal.', en: '`.env` is git-ignored and uses a least-privilege non-production token.' },
      { id: 'Server `n8n-mcp` terdeteksi oleh AI coding agent lokal.', en: '`n8n-mcp` server is recognized by the local AI coding agent.' },
      { id: 'Minimal 1 workflow uji coba lulus validasi dan eksekusi manual di n8n.', en: 'At least 1 sandbox workflow passed validation and a manual run in n8n.' },
    ],
    honestSampleNote: {
      id: 'Catatan Jujur: PolaAI adalah web statis dan tidak mengeksekusi perintah CLI atau terhubung ke instance n8n Anda secara otomatis. Jalankan langkah di atas langsung di lingkungan lokal Anda.',
      en: 'Honest Note: PolaAI is a 100% static app and never executes CLI commands or connects to your n8n instance. Run these steps directly in your own local environment.',
    },
    relatedLinks: [
      {
        type: 'smart-prompt',
        smartCategory: 'automation-n8n',
        label: { id: 'Buat Prompt Otomasi di Smart Prompt', en: 'Build n8n Prompt in Smart Prompt' },
      },
      {
        type: 'repo',
        repoId: 'coolify',
        label: { id: 'Lihat Coolify untuk Self-Host n8n', en: 'View Coolify for Self-Hosting n8n' },
      },
    ],
    keywords: ['n8n', 'n8n-mcp', 'blackbox cli', 'otomasi', 'workflow', 'api', 'mcp', 'keamanan'],
  },
];

export function getPustakaTutorialById(id?: string): PustakaTutorial | undefined {
  if (!id) return undefined;
  return PUSTAKA_TUTORIALS.find((t) => t.id === id);
}

export function getPustakaRepoById(id?: string): PustakaRepo | undefined {
  if (!id) return undefined;
  return PUSTAKA_REPOSITORIES.find((r) => r.id === id);
}
