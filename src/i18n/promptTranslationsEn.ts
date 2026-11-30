import type { AppLanguage, PromptDefinition } from '../types/playbook';

/**
 * Static, deterministic Indonesian -> English translation engine for PolaAI
 * Master Prompts, workflow steps, cautions, and metadata.
 *
 * CRITICAL INVARIANTS:
 * 1. 100% static client-side (zero external APIs, zero LLM calls).
 * 2. Every canonical `[Variable Name]` token is protected before translation
 *    and restored verbatim so user-entered values persist across ID <-> EN.
 * 3. Tool names, URLs, CLI commands, and code snippets remain untouched.
 */

const EXACT_PHRASE_MAP: Array<[RegExp, string]> = [
  // Common prompt role openings
  [/Bertindaklah sebagai\b/gi, 'Act as'],
  [/Bertindak sebagai\b/gi, 'Act as'],
  [/Kamu adalah\b/gi, 'You are'],
  [/Anda adalah\b/gi, 'You are'],
  [/Peran Anda adalah\b/gi, 'Your role is'],

  // Standard v1.2 canonical prompt section headers & boilerplate
  [
    /Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin\./gi,
    'Use this as a focused variation of the main guide; do not alter user context without explicit permission.',
  ],
  [/^TUJUAN$/gm, 'OBJECTIVE'],
  [/^INPUT PENGGUNA$/gm, 'USER INPUT'],
  [/^OUTPUT YANG HARUS DIBERIKAN$/gm, 'REQUIRED OUTPUT'],
  [/^OUTPUT$/gm, 'OUTPUT'],
  [/^ATURAN KUALITAS$/gm, 'QUALITY RULES'],
  [/^ATURAN WAJIB:$/gm, 'MANDATORY RULES:'],
  [/^Aturan Wajib:$/gm, 'Mandatory Rules:'],
  [/^ATURAN KERJA:$/gm, 'WORKING RULES:'],
  [/^Aturan Kerja:$/gm, 'Working Rules:'],
  [/^SPESIFIKASI PROYEK PENGGUNA:$/gm, 'USER PROJECT SPECIFICATION:'],
  [/^HASILKAN PAKET PERENCANAAN LENGKAP:$/gm, 'DELIVER A COMPLETE PLANNING PACK:'],
  [/^Spesifikasi Visual & Brand:$/gm, 'Visual & Brand Specifications:'],
  [/^Spesifikasi Brand:$/gm, 'Brand Specifications:'],
  [/^Detail Produk & Format:$/gm, 'Product & Format Details:'],
  [/^Detail Produk:$/gm, 'Product Details:'],
  [/^Ketentuan Pemecahan & Gaya:$/gm, 'Breakdown & Style Guidelines:'],
  [/^Ringkasan Materi dari NotebookLM:$/gm, 'Source Summary from NotebookLM:'],
  [/^Buatkan paket produksi lengkap:$/gm, 'Produce a complete production pack:'],
  [/^Susun keluaran lengkap dalam Bahasa Indonesia:$/gm, 'Structure the full output clearly in English:'],
  [/^Susun output terstruktur agar siap dieksekusi langsung oleh/gm, 'Structure the output so it is ready to execute directly in'],

  // Recurring v1.2 quality rules
  [
    /Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan\./gi,
    'Do not fabricate facts, numbers, prices, quotes, or evidence that were not provided.',
  ],
  [
    /Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN\. Bedakan fakta, asumsi, dan rekomendasi\./gi,
    'Mark any missing information as DATA REQUIRED. Clearly separate facts, assumptions, and recommendations.',
  ],
  [
    /Utamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil\./gi,
    'Prioritize accuracy, keep reasoning concise, and only ask questions that materially impact the output.',
  ],
  [
    /Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber\./gi,
    'For current market claims, only use live web search if available in your AI tool; cite exact sources and dates.',
  ],
  [
    /Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga\./gi,
    'If live browsing is unavailable, never claim to have verified current market data or pricing.',
  ],
  [
    /Jangan memilih otomatis lima kompetitor tertentu atau menjadikan angka dari iklan lama sebagai tarif aktif\./gi,
    'Do not auto-pick arbitrary competitors or treat outdated ad prices as active rates.',
  ],
  [
    /Jangan membuat video di PolaAI\./gi,
    'Do not attempt to render video inside PolaAI.',
  ],
  [
    /Tidak ada proses generate di PolaAI\./gi,
    'No AI generation happens inside PolaAI.',
  ],
  [
    /Sebelum AI Pelaksana \(Agent B\) mengeksekusi, minta Anda \(Pemilik Proyek\) menyetujui konsep dan batasan visual terlebih dahulu\./gi,
    'Before the AI Executor (Agent B) runs, ask You (Project Owner) to review and approve the concept and visual guardrails first.',
  ],
  [
    /Sebelum Agent B mengeksekusi, minta Owner menyetujui konsep dan batasan visual\./gi,
    'Before Agent B executes, ask the Owner to approve the concept and visual constraints first.',
  ],
  [
    /Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda\./gi,
    'Review the output of this step and continue once it matches your requirements.',
  ],
  [
    /Jaga data contoh sebagai opsi; jangan mengunci nama bisnis\/produk proyek pengguna\./gi,
    'Keep example values optional; never hardcode sample business or product names into the user project.',
  ],
  [
    /Jangan menyalin credential atau data sensitif ke prompt publik\./gi,
    'Never paste credentials, API keys, or sensitive private data into public prompts.',
  ],
  [
    /Hasil AI bersifat sintetis, bukan bukti foto atau peristiwa nyata\./gi,
    'AI-generated imagery is synthetic and must never be presented as real photographic proof.',
  ],
  [
    /Jika memakai wajah, identitas, merek, atau referensi orang lain, pastikan izin dan jangan membuat klaim palsu\./gi,
    'When using someone else’s face, identity, brand, or reference, verify permission and avoid misleading claims.',
  ],
  [
    /Hak penggunaan logo, musik dan aset harus jelas\./gi,
    'Ensure clear usage rights for logos, music, and all media assets.',
  ],
  [
    /Jangan mengubah teks logo, proporsi, atau identitas visual tanpa izin Owner\./gi,
    'Never distort logo lettering, proportions, or brand identity without explicit Owner approval.',
  ],

  // Multi-role & domain terminology
  [/AI Perencana \(Agent A\)/gi, 'AI Planner (Agent A)'],
  [/AI Pelaksana \(Agent B\)/gi, 'AI Executor (Agent B)'],
  [/AI Eksekutor/gi, 'AI Executor'],
  [/AI Perencana/gi, 'AI Planner'],
  [/AI Pelaksana/gi, 'AI Executor'],
  [/Pemilik Proyek/gi, 'Project Owner'],
  [/Anda \(Pemilik Proyek\)/gi, 'You (Project Owner)'],
  [/Batasan hasil AI/gi, 'AI Output Limitations'],
  [/Hal yang harus diperiksa/gi, 'What to Double-Check'],
  [/Kebutuhan Akun & Tool/gi, 'Required Tools & Accounts'],
  [/Jebakan Umum/gi, 'Common Pitfalls'],

  // Common Indonesian prompt directives & structural labels
  [/\bSaya \(Owner\/User\) ingin merancang spesifikasi dan rencana teknis untuk proyek berikut:/gi, 'I (Owner/User) want to design specifications and a technical plan for the following project:'],
  [/\bSaya \(Owner\/User\) ingin merancang\b/gi, 'I (Owner/User) want to design'],
  [/\bSaya \(Owner\/User\) ingin membuat\b/gi, 'I (Owner/User) want to build'],
  [/\bSaya \(Owner\/User\) ingin\b/gi, 'I (Owner/User) want to'],
  [/\bSaya mengunggah\b/gi, 'I am uploading'],
  [/\bSaya melampirkan\b/gi, 'I am attaching'],
  [/\bSaya menempelkan\b/gi, 'I am pasting'],
  [/\bSaya ingin membuat\b/gi, 'I want to create'],
  [/\bSaya ingin merancang\b/gi, 'I want to design'],
  [/\bSaya ingin menganimasikan\b/gi, 'I want to animate'],
  [/\bSaya ingin menerapkan efek\b/gi, 'I want to apply'],
  [/\bSaya ingin menerapkan komposisi\b/gi, 'I want to apply the composition'],
  [/\bSaya ingin menerapkan perspektif\b/gi, 'I want to apply the perspective'],
  [/\bSaya ingin mengubah sudut pengambilan menjadi\b/gi, 'I want to change the camera angle into'],
  [/\bSaya membutuhkan konsep & spesifikasi\b/gi, 'I need a concept & specification for'],
  [/\bSaya membutuhkan konsep\b/gi, 'I need a concept for'],
  [/\bSaya membutuhkan\b/gi, 'I need'],
  [/\bSaya ingin\b/gi, 'I want to'],
  [/\bmerancang spesifikasi dan rencana teknis\b/gi, 'design specifications and a technical plan'],
  [/\bspesifikasi dan rencana teknis\b/gi, 'specifications and a technical plan'],
  [/\brencana teknis\b/gi, 'technical plan'],
  [/\bproyek berikut\b/gi, 'the following project'],
  [/\bmerancang\b/gi, 'design'],
  [/\bmembuat\b/gi, 'create'],
  [/\bmenyusun\b/gi, 'structure'],
  [/\bmengubah\b/gi, 'transform'],
  [/\bmenyiapkan\b/gi, 'prepare'],
  [/\bmemeriksa\b/gi, 'inspect'],
  [/\bmenambahkan\b/gi, 'add'],
  [/\bmenggunakan\b/gi, 'use'],
  [/\bBuatkan\b/gi, 'Create'],
  [/\bBuatlah\b/gi, 'Create'],
  [/\bBuat\b/gi, 'Create'],
  [/\bSusunlah\b/gi, 'Structure'],
  [/\bSusun\b/gi, 'Structure'],
  [/\bRancanglah\b/gi, 'Design'],
  [/\bRancang\b/gi, 'Design'],
  [/\bTuliskan\b/gi, 'Write'],
  [/\bTulis\b/gi, 'Write'],
  [/\bBerikan\b/gi, 'Provide'],
  [/\bSajikan\b/gi, 'Provide'],
  [/\bSertakan\b/gi, 'Include'],
  [/\bPastikan\b/gi, 'Ensure'],
  [/\bPertahankan\b/gi, 'Preserve'],
  [/\bJaga\b/gi, 'Preserve'],
  [/\bHindari\b/gi, 'Avoid'],
  [/\bPeriksa\b/gi, 'Inspect'],
  [/\bBandingkan\b/gi, 'Compare'],
  [/\bAnalisis\b/gi, 'Analyze'],
  [/\bAudit\b/gi, 'Audit'],
  [/\bUbah\b/gi, 'Transform'],
  [/\bTerjemahkan\b/gi, 'Translate'],
  [/\bPetakan\b/gi, 'Map out'],
  [/\bSpesifikasikan\b/gi, 'Specify'],
  [/\bTentukan\b/gi, 'Define'],
  [/\bSiapkan\b/gi, 'Prepare'],
  [/\bUnggah\b/gi, 'Upload'],
  [/\bSalin\b/gi, 'Copy'],
  [/\bTempel\b/gi, 'Paste'],
  [/\bJalankan\b/gi, 'Run'],
  [/\bSimpan\b/gi, 'Save'],
  [/\bUnduh\b/gi, 'Download'],
  [/\bTambahkan\b/gi, 'Add'],
  [/\bGunakan\b/gi, 'Use'],
  [/\bPilih\b/gi, 'Choose'],
  [/\bTampilkan\b/gi, 'Display'],
  [/\bTandai\b/gi, 'Flag'],
  [/\bPosisikan\b/gi, 'Position'],
  [/\bBekukan\b/gi, 'Freeze'],
  [/\bPerluas\b/gi, 'Expand'],
  [/\bRapikan\b/gi, 'Clean up'],
  [/\bSamakan\b/gi, 'Match'],
  [/\bPutar ulang\b/gi, 'Play back'],
  [/\bBaca ulang\b/gi, 'Re-read'],
  [/\bBuka tab Master Prompt Builder\b/gi, 'Open the Master Prompt Builder tab'],
  [/\bBuka Master Prompt Builder\b/gi, 'Open Master Prompt Builder'],
  [/\bMaster Prompt dari PolaAI\b/gi, 'Master Prompt from PolaAI'],
  [/\bpintasan PolaAI\b/gi, 'PolaAI shortcut'],
  [/\bPintasan\b/gi, 'Shortcut'],

  // Frequently used Indonesian domain phrases in prompts & steps
  [/Objek Foreground yang Ditembus Kamera:/gi, 'Foreground Object Shot Through:'],
  [/Suasana & Arah Cahaya:/gi, 'Lighting Mood & Direction:'],
  [/Batas Preservasi Identitas:/gi, 'Identity Preservation Boundary:'],
  [/Batas Preservasi Subjek\/Produk:/gi, 'Subject/Product Preservation Boundary:'],
  [/Batas Preservasi Subjek:/gi, 'Subject Preservation Boundary:'],
  [/Rasio Output:/gi, 'Output Aspect Ratio:'],
  [/Rasio Gambar:/gi, 'Image Aspect Ratio:'],
  [/Rasio Layar & Durasi Target:/gi, 'Target Aspect Ratio & Duration:'],
  [/Latar & Elemen Vertikal Pendukung:/gi, 'Background & Vertical Context Elements:'],
  [/Pencahayaan & Langit:/gi, 'Lighting & Sky:'],
  [/Gerakan \/ Elemen Dinamis yang Dibekukan:/gi, 'Motion / Dynamic Element to Freeze:'],
  [/Pencahayaan Studio \/ Alam:/gi, 'Studio / Natural Lighting:'],
  [/Jumlah Kemunculan Subjek:/gi, 'Number of Subject Clones:'],
  [/Variasi Pose \/ Aktivitas Tiap Klon:/gi, 'Pose / Activity Variation per Clone:'],
  [/Latar Lokasi Konsisten:/gi, 'Consistent Scene Location:'],
  [/Latar Arsitektur \/ Ruang Simetris:/gi, 'Symmetrical Architecture / Backdrop:'],
  [/Palet Warna Terkendali:/gi, 'Controlled Color Palette:'],
  [/Lingkungan Sekitar yang Diperluas:/gi, 'Expanded Surrounding Environment:'],
  [/Suasana Pencahayaan:/gi, 'Lighting Atmosphere:'],
  [/Teks Persis yang Harus Ditulis:/gi, 'Exact Text to Render:'],
  [/Gaya Tulisan & Tinta:/gi, 'Handwriting & Ink Style:'],
  [/Jenis Kertas \/ Media Alas:/gi, 'Paper Type / Surface Medium:'],
  [/Pencahayaan & Properti Meja:/gi, 'Lighting & Desk Props:'],
  [/Detail Bentuk & Material Objek:/gi, 'Object Geometry & Material Details:'],
  [/Latar Studio Netral:/gi, 'Neutral Studio Backdrop:'],
  [/Batas Konsistensi:/gi, 'Consistency Guardrails:'],
  [/Topik \/ Produk \/ Pesan Utama:/gi, 'Topic / Product / Core Message:'],
  [/Tujuan Video & Target Audiens:/gi, 'Video Goal & Target Audience:'],
  [/Gaya Motion Graphic Pilihan:/gi, 'Selected Motion Graphic Style:'],
  [/Palet Warna & Identitas Visual:/gi, 'Color Palette & Visual Identity:'],
  [/Pesan Penutup \/ Ajakan \(CTA\):/gi, 'Closing Message / Call to Action (CTA):'],
  [/Gaya Visual Referensi:/gi, 'Reference Visual Style:'],
  [/Warna Dominan Brand:/gi, 'Primary Brand Colors:'],
  [/Pesan Utama \/ Ajakan:/gi, 'Core Message / Call to Action:'],
  [/Masalah Utama Pengguna:/gi, 'Primary User Problem:'],
  [/3 Fitur Unggulan:/gi, 'Top 3 Features:'],
  [/Gaya Narasi & Visual:/gi, 'Narration & Visual Style:'],
  [/Jumlah Part & Rasio Target:/gi, 'Part Count & Target Ratio:'],
  [/Gaya Visual Motion Graphic:/gi, 'Motion Graphic Visual Style:'],
  [/Warna & Font Brand:/gi, 'Brand Colors & Typography:'],
  [/Produk\/Jasa:/gi, 'Product/Service:'],
  [/Wilayah Pasar:/gi, 'Market Region:'],
  [/Daftar Kompetitor:/gi, 'Competitor List:'],
  [/Periode Riset:/gi, 'Research Period:'],
  [/Topik:/gi, 'Topic:'],
  [/Audiens:/gi, 'Audience:'],
  [/Durasi & Rasio:/gi, 'Duration & Aspect Ratio:'],
  [/Durasi:/gi, 'Duration:'],
  [/Gaya Visual:/gi, 'Visual Style:'],
  [/Palet Warna:/gi, 'Color Palette:'],
  [/Rasio:/gi, 'Aspect Ratio:'],
  [/Tema Pesan:/gi, 'Message Theme:'],
  [/Konteks:/gi, 'Context:'],
  [/Tujuan:/gi, 'Goal:'],
  [/Batasan:/gi, 'Constraints:'],
  [/Target Audiens:/gi, 'Target Audience:'],
  [/Produk:/gi, 'Product:'],
  [/Latar Tempat:/gi, 'Setting:'],
  [/Subjek:/gi, 'Subject:'],
  [/Format Output:/gi, 'Output Format:'],
  [/Data Sumber:/gi, 'Source Data:'],
  [/Bahasa Indonesia/gi, 'English'],
  [/dalam Bahasa Inggris/gi, 'in English'],
  [/\(Bahasa Inggris\)/gi, '(in English)'],

  // High-frequency Indonesian connectors & nouns for natural readability
  [/\bdengan opsi highlight per kata\b/gi, 'with optional word-by-word highlight'],
  [/\bopsi highlight per kata\b/gi, 'word-by-word highlight option'],
  [/\btanpa mewajibkan aplikasi edit manual\b/gi, 'without requiring manual video editing apps'],
  [/\btanpa perlu editor manual\b/gi, 'without manual editors'],
  [/\btanpa editor manual wajib\b/gi, 'without mandatory manual editors'],
  [/\btanpa mengubah wajah asli\b/gi, 'without altering the original face'],
  [/\btanpa distorsi wajah berlebihan\b/gi, 'without excessive facial distortion'],
  [/\bidentitas wajah\b/gi, 'facial identity'],
  [/\bwarna kulit\b/gi, 'skin tone'],
  [/\bfoto unggahan\b/gi, 'uploaded photo'],
  [/\bfoto referensi\b/gi, 'reference photo'],
  [/\bfoto produk\b/gi, 'product photo'],
  [/\bfoto lama\b/gi, 'vintage photo'],
  [/\bfoto hitam-putih\b/gi, 'black-and-white photo'],
  [/\bsudut kamera\b/gi, 'camera angle'],
  [/\bpencahayaan\b/gi, 'lighting'],
  [/\bbayangan\b/gi, 'shadows'],
  [/\btransisi antar adegan\b/gi, 'scene transitions'],
  [/\bteks layar\b/gi, 'on-screen text'],
  [/\bgrafik animatif\b/gi, 'animated charts/graphics'],
  [/\bkarakter 2D ekspresif\b/gi, 'expressive 2D character animation'],
  [/\binfografis & grafik data bergerak\b/gi, 'animated infographics & data visuals'],
  [/\bteks kinetik\b/gi, 'kinetic typography'],
  [/\bexplainer berbasis cerita\b/gi, 'story-based motion explainer'],
  [/\banimasi 3D \(jika tool mendukung\)/gi, '3D animation (if supported by your tool)'],
  [/\banimasi 3D jika tool mendukung\b/gi, '3D animation if supported by your tool'],
  [/\banimasi intro logo\b/gi, 'logo intro animation'],
  [/\bnarasi voiceover\b/gi, 'voiceover narration'],
  [/\barahan SFX\b/gi, 'SFX direction'],
  [/\btabel storyboard\b/gi, 'storyboard table'],
  [/\bstoryboard terstruktur\b/gi, 'structured storyboard'],
  [/\bstoryboard detik-per-detik\b/gi, 'second-by-second storyboard'],
  [/\bzona aman teks\b/gi, 'text safe area'],
  [/\bsiap tempel\b/gi, 'ready-to-paste'],
  [/\bsiap salin\b/gi, 'copy-ready'],
  [/\bsiap pakai\b/gi, 'ready-to-use'],
  [/\buntuk\b/gi, 'for'],
  [/\bdengan\b/gi, 'with'],
  [/\btanpa\b/gi, 'without'],
  [/\byang\b/gi, 'that'],
  [/\bdan\b/gi, 'and'],
  [/\batau\b/gi, 'or'],
  [/\bserta\b/gi, 'and'],
  [/\bsebelum\b/gi, 'before'],
  [/\bsetelah\b/gi, 'after'],
  [/\bagar\b/gi, 'so that'],
  [/\bsupaya\b/gi, 'so that'],
  [/\bsehingga\b/gi, 'so'],
  [/\bjika\b/gi, 'if'],
  [/\bbila\b/gi, 'if'],
  [/\bapabila\b/gi, 'if'],
  [/\bnama\b/gi, 'name'],
  [/\bwajib\b/gi, 'required'],
  [/\bopsional\b/gi, 'optional'],
  [/\blengkap\b/gi, 'complete'],
  [/\bringkas\b/gi, 'concise'],
  [/\bsingkat\b/gi, 'short'],
  [/\bjelas\b/gi, 'clear'],
  [/\brapi\b/gi, 'clean'],
  [/\bakurat\b/gi, 'accurate'],
  [/\bkonsisten\b/gi, 'consistent'],
  [/\bpengguna\b/gi, 'user'],
  [/\baudiens\b/gi, 'audience'],
  [/\bpelanggan\b/gi, 'customer'],
  [/\bklien\b/gi, 'client'],
  [/\bbisnis\b/gi, 'business'],
  [/\bproduk\b/gi, 'product'],
  [/\blayanan\b/gi, 'service'],
  [/\baplikasi\b/gi, 'application'],
  [/\bperusahaan\b/gi, 'company'],
  [/\btujuan\b/gi, 'goal'],
  [/\bhasil akhir\b/gi, 'final result'],
  [/\bhasil\b/gi, 'result'],
  [/\blangkah\b/gi, 'step'],
  [/\btahap\b/gi, 'stage'],
  [/\bpanduan\b/gi, 'guide'],
  [/\bcontoh\b/gi, 'example'],
  [/\bdaftar\b/gi, 'list'],
  [/\btabel\b/gi, 'table'],
  [/\bcatatan\b/gi, 'notes'],
  [/\bpertanyaan\b/gi, 'questions'],
  [/\bjawaban\b/gi, 'answers'],
  [/\bringkasan\b/gi, 'summary'],
  [/\brekomendasi\b/gi, 'recommendations'],
  [/\bvalidasi\b/gi, 'validation'],
  [/\bperiksa kembali\b/gi, 're-check'],
  [/\bperiksa ulang\b/gi, 'review'],
  [/\bcek kembali\b/gi, 're-check'],
  [/\bcek\b/gi, 'check'],
  [/\bterlebih dahulu\b/gi, 'first'],
  [/\bsesuai kebutuhan Anda\b/gi, 'to match your needs'],
  [/\bsesuai kebutuhan\b/gi, 'as needed'],
  [/\bsesuai platform\b/gi, 'for your target platform'],
  [/\bsesuai brand\b/gi, 'aligned with the brand'],
  [/\bdi atas\b/gi, 'above'],
  [/\bdi bawah\b/gi, 'below'],
  [/\bdi layar\b/gi, 'on screen'],
  [/\bdi dalam\b/gi, 'inside'],
  [/\bdi luar\b/gi, 'outside'],
  [/\bdi sini\b/gi, 'here'],
  [/\bdari\b/gi, 'from'],
  [/\bke\b/gi, 'to'],
  [/\bpada\b/gi, 'on'],
  [/\bdalam\b/gi, 'in'],
  [/\bsebagai\b/gi, 'as'],
  [/\buntuk setiap\b/gi, 'for each'],
  [/\bsetiap\b/gi, 'each'],
  [/\bseluruh\b/gi, 'all'],
  [/\bsemua\b/gi, 'all'],
  [/\bminimal\b/gi, 'at least'],
  [/\bmaksimal\b/gi, 'at most'],
  [/\bmaks\b/gi, 'max'],
  [/\bbukan\b/gi, 'not'],
  [/\btidak boleh\b/gi, 'must not'],
  [/\btidak\b/gi, 'not'],
  [/\bjangan\b/gi, 'do not'],
  [/\bharus\b/gi, 'must'],
  [/\bdapat\b/gi, 'can'],
  [/\bbisa\b/gi, 'can'],
  [/\bperlu\b/gi, 'need to'],
  [/\bingin\b/gi, 'want to'],
  [/\bbaru\b/gi, 'new'],
  [/\butama\b/gi, 'primary'],
  [/\btambahan\b/gi, 'additional'],
  [/\beksternal\b/gi, 'external'],
  [/\botomatis\b/gi, 'automatically'],
  [/\bsecara jujur\b/gi, 'honestly'],
  [/\bsecara jelas\b/gi, 'clearly'],
  [/\bsecara natural\b/gi, 'naturally'],
  [/\bsecara spesifik\b/gi, 'specifically'],
  [/\bsecara berurutan\b/gi, 'in order'],
  [/\bsecara\b/gi, ''],
  [/\bmis\./gi, 'e.g.'],
  [/\bmisalnya\b/gi, 'for example'],
  [/\bseperti\b/gi, 'such as'],
  [/\badalah\b/gi, 'is'],
  [/\bmenjadi\b/gi, 'into'],
  [/\bmembuat\b/gi, 'creating'],
  [/\bmengubah\b/gi, 'converting'],
  [/\bmenyusun\b/gi, 'structuring'],
  [/\bmenghasilkan\b/gi, 'generating'],
  [/\bmenjelaskan\b/gi, 'explaining'],
  [/\bmenampilkan\b/gi, 'showing'],
  [/\bmemastikan\b/gi, 'ensuring'],
  [/\bmenentukan\b/gi, 'defining'],
  [/\bmenyiapkan\b/gi, 'preparing'],
  [/\bmemeriksa\b/gi, 'checking'],
  [/\bmelakukan\b/gi, 'performing'],
  [/\bmenggunakan\b/gi, 'using'],
  [/\bmemakai\b/gi, 'using'],
  [/\bmengikuti\b/gi, 'following'],
  [/\bberisi\b/gi, 'containing'],
  [/\bberbasis\b/gi, 'based on'],
  [/\bberdurasi\b/gi, 'lasting'],
  [/\bberikut\b/gi, 'following'],
  [/\bini\b/gi, 'this'],
  [/\bitu\b/gi, 'that'],
  [/\bAnda\b/g, 'you'],
  [/\bKamu\b/g, 'You'],
  [/\bkamu\b/g, 'you'],
  [/\bSaya\b/g, 'I'],
  [/\bsaya\b/g, 'I'],
];

/**
 * Protects all `[Variable Name]` tokens, URLs, and inline backtick code spans
 * so static translation never corrupts variable keys or commands.
 */
function protectTokens(input: string): {
  masked: string;
  restore: (text: string) => string;
} {
  const tokens: string[] = [];
  const maskToken = (match: string) => {
    const idx = tokens.length;
    tokens.push(match);
    return `__POLAAI_TOK_${idx}__`;
  };

  let masked = input
    // Protect URLs first
    .replace(/https?:\/\/[^\s)]+/g, maskToken)
    // Protect inline code spans
    .replace(/`[^`]+`/g, maskToken)
    // Protect canonical `[Variable Name]` tokens verbatim
    .replace(/\[[^\[\]]+\]/g, maskToken);

  const restore = (text: string) =>
    text.replace(/__POLAAI_TOK_(\d+)__/g, (_m, idxStr) => {
      const idx = Number(idxStr);
      return tokens[idx] ?? _m;
    });

  return { masked, restore };
}

/**
 * Deterministic static Indonesian -> English translator for prompt bodies,
 * workflow step prose, cautions, and metadata.
 */
export function translateIndonesianProseToEn(text: string): string {
  if (!text || !text.trim()) return text;
  const { masked, restore } = protectTokens(text);

  let out = masked;
  for (const [pattern, replacement] of EXACT_PHRASE_MAP) {
    out = out.replace(pattern, replacement);
  }

  // Clean up any accidental double spaces (preserving newlines)
  out = out.replace(/[ \t]{2,}/g, ' ').replace(/ +\n/g, '\n');

  return restore(out);
}

/**
 * Translates a Master Prompt template into natural English while strictly
 * keeping 100% of canonical `[Variable Name]` keys intact.
 * NEVER prepends an Indonesian-body wrapper like "Language preference: Respond in clear English...".
 */
export function translateMasterPromptToEn(template: string): string {
  return translateIndonesianProseToEn(template);
}

/**
 * Localizes prompt title & intent for display in Prompt Catalog & Builder.
 */
export function translatePromptMeta(
  prompt: PromptDefinition,
  lang: AppLanguage
): { title: string; intent: string } {
  if (lang === 'id') {
    return { title: prompt.title, intent: prompt.intent };
  }
  return {
    title: translateIndonesianProseToEn(prompt.title),
    intent: translateIndonesianProseToEn(prompt.intent),
  };
}
