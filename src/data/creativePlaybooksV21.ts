import type {
  GuideCaution,
  PlaybookCategory,
  PromptDefinition,
  WorkflowStep,
} from '../types/playbook';

/**
 * PolaAI v2.1 — Two New Creative Playbooks:
 * 1. presentasi-umum -> presentasi-slide-powerpoint (Pillar: presentasi-deck)
 * 2. poster-acara-undangan -> desain-poster-acara-undangan (Pillar: marketing-konten)
 *
 * Strictly zero fake samples (`samples: []`), 100% static client-side, honest AI tool boundaries.
 */

const PRESENTASI_UMUM_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    title: 'Isi Topik, Materi Inti, Tujuan & Audiens di PolaAI',
    tool: 'PolaAI (Formulir Instruksi)',
    description:
      'Tulis topik presentasi, poin materi atau ide utama yang ingin disampaikan, tujuan presentasi, serta profil audiens. Tambahkan preferensi jumlah slide, catatan pembicara, atau gaya visual jika sudah punya pilihan.',
    proTip:
      'Jika bahan materimu masih berupa poin mentah atau belum rapi, tempel saja poin intinya — AI akan membantu menyusun alur ceritanya tanpa mengarang data.',
  },
  {
    stepNumber: 2,
    title: 'Salin & Tempel Instruksi ke Aplikasi AI Pilihanmu',
    tool: 'ChatGPT / Gemini / Claude',
    description:
      'Klik "Salin Instruksi AI", lalu tempel ke aplikasi AI eksternal pilihanmu. AI akan menyusun outline presentasi, teks tiap slide yang ringkas, saran elemen visual, arahan desain, dan catatan pembicara (jika diminta).',
    proTip:
      'Jika kamu memiliki dokumen sumber atau data asli, lampirkan langsung di aplikasi AI eksternal agar angka dan fakta merujuk bahanmu sendiri.',
  },
  {
    stepNumber: 3,
    title: 'Tinjau Alur Slide & Lengkapi Bagian Data Aktual',
    tool: 'Kamu (Review Konten)',
    description:
      'Periksa judul slide, keterbacaan poin, dan setiap bagian yang ditandai perlu data aktual. Pastikan tidak ada angka, kutipan, atau klaim yang belum kamu verifikasi sebelum dipindahkan ke slide final.',
    proTip:
      'Bila durasi presentasi terbatas, minta AI memadatkan jumlah slide atau menyingkat teks layar agar audiens fokus mendengar penjelasanmu.',
  },
  {
    stepNumber: 4,
    title: 'Pindahkan ke PowerPoint, Google Slides, Canva, atau Ekspor PPTX',
    tool: 'PowerPoint / Google Slides / Canva / AI PPTX',
    description:
      'Susun slide final di PowerPoint, Google Slides, atau Canva mengikuti arahan tata letak dan visual dari AI. Jika aplikasi AI yang kamu pakai mendukung ekspor PPTX langsung, unduh file PPTX lalu rapikan tata letak dan font di PowerPoint.',
    proTip:
      'Cek tampilan slide di mode layar penuh (Slide Show) agar ukuran huruf, kontras warna, dan posisi grafik tetap nyaman dibaca dari jarak jauh.',
  },
];

const PRESENTASI_UMUM_CAUTIONS: GuideCaution[] = [
  {
    category: 'batasan-ai',
    title: 'PolaAI tidak menghasilkan file PPTX secara langsung',
    detail:
      'PolaAI menyiapkan Master Prompt terstruktur untuk kamu jalankan di aplikasi AI eksternal. Pembuatan file .pptx secara langsung hanya tersedia apabila aplikasi AI eksternal yang kamu gunakan mendukung fitur ekspor PPTX; bila tidak, gunakan draf slide untuk disalin ke PowerPoint, Google Slides, atau Canva.',
  },
  {
    category: 'jebakan-umum',
    title: 'Verifikasi seluruh angka, fakta, dan sumber referensi',
    detail:
      'Jangan pernah langsung menayangkan statistik, tanggal, atau sumber kutipan hasil AI tanpa mengecek dokumen aslinya. Ganti setiap penanda bagian yang membutuhkan data aktual dengan data milikmu sendiri.',
  },
  {
    category: 'jebakan-umum',
    title: 'Hindari slide yang terlalu padat teks (wall of text)',
    detail:
      'Presentasi yang baik menaruh poin kunci ringkas di layar dan menyimpan penjelasan panjang pada catatan pembicara (speaker notes). Cek keterbacaan ukuran font di layar proyektor maupun layar laptop.',
  },
  {
    category: 'akun-tool',
    title: 'Lampiran dokumen dilakukan di aplikasi AI eksternal',
    detail:
      'PolaAI adalah aplikasi web statis tanpa fitur unggah file. Jika ingin menyusun presentasi dari dokumen PDF, Word, atau catatan panjang, lampirkan file tersebut langsung di aplikasi AI eksternal yang kamu gunakan.',
  },
];

const PRESENTASI_UMUM_PROMPT: PromptDefinition = {
  id: 'presentasi-slide-powerpoint-kickoff',
  title: 'Master Prompt Buat Presentasi, Slide & PowerPoint (Materi Bebas)',
  intent:
    'Menyusun outline alur cerita, teks ringkas tiap slide, rekomendasi elemen visual, arahan desain, catatan pembicara, serta opsi ekspor/format kerja untuk berbagai topik presentasi bebas.',
  kind: 'kickoff',
  status: 'published',
  keywords: [
    'ppt',
    'pptx',
    'powerpoint',
    'slide',
    'presentasi',
    'bikin ppt',
    'buat slide',
    'materi presentasi',
    'presentation',
    'deck',
    'seminar',
    'rapat',
    'laporan kegiatan',
    'tugas kuliah',
    'kajian',
    'sosialisasi',
    'proposal',
  ],
  variables: [
    {
      name: 'Topik atau Judul Presentasi',
      label: 'Topik atau judul presentasi',
      labelEn: 'Presentation topic or title',
      required: true,
      section: 'core',
      controlType: 'text',
      placeholder:
        'Contoh: Strategi Efisiensi Operasional Tim Semester 2 / Pengenalan Literasi Digital untuk Orang Tua',
      placeholderEn:
        'e.g., Q2 Team Operations Efficiency Strategy / Digital Literacy Introduction for Parents',
    },
    {
      name: 'Materi atau Ide Utama',
      label: 'Materi atau ide utama',
      labelEn: 'Main material or key ideas',
      required: true,
      section: 'core',
      multiline: true,
      controlType: 'textarea',
      placeholder:
        'Tulis poin materi, temuan utama, agenda, atau ide yang ingin dibahas di presentasi (boleh masih berupa poin mentah).',
      placeholderEn:
        'List your main points, findings, agenda, or ideas to cover in the presentation (rough bullet points are fine).',
    },
    {
      name: 'Tujuan Presentasi',
      label: 'Tujuan presentasi',
      labelEn: 'Presentation goal',
      required: true,
      section: 'core',
      controlType: 'text',
      placeholder:
        'Contoh: Meyakinkan manajemen menyetujui anggaran, menjelaskan materi seminar, melaporkan hasil kegiatan, atau tugas kuliah',
      placeholderEn:
        'e.g., Align stakeholders on a plan, teach seminar participants, present an activity report, or deliver a class assignment',
    },
    {
      name: 'Target Audiens',
      label: 'Target audiens',
      labelEn: 'Target audience',
      required: true,
      section: 'core',
      controlType: 'text',
      placeholder:
        'Contoh: Peserta seminar umum, pimpinan divisi, mahasiswa semester 4, guru, atau jamaah kajian',
      placeholderEn:
        'e.g., General seminar attendees, department managers, university students, teachers, or community members',
    },
    {
      name: 'Jumlah Slide (Opsional)',
      label: 'Jumlah slide (opsional)',
      labelEn: 'Number of slides (optional)',
      required: false,
      section: 'optional',
      controlType: 'select',
      placeholder: 'Contoh: 8–12 slide (Standar)',
      placeholderEn: 'e.g., 8–12 slides (Standard)',
      allowCustomOption: true,
      customOptionPlaceholder: {
        id: 'Tulis jumlah slide, mis. 8 slide atau 15 slide',
        en: 'Type slide count, e.g., 8 slides or 15 slides',
      },
      options: [
        {
          value: '5–7 slide (Ringkas)',
          label: { id: '5–7 slide (Ringkas)', en: '5–7 slides (Concise)' },
        },
        {
          value: '8–12 slide (Standar)',
          label: { id: '8–12 slide (Standar)', en: '8–12 slides (Standard)' },
        },
        {
          value: '13–18 slide (Mendalam)',
          label: { id: '13–18 slide (Mendalam)', en: '13–18 slides (In-depth)' },
        },
      ],
    },
    {
      name: 'Durasi Presentasi (Opsional)',
      label: 'Durasi presentasi (opsional)',
      labelEn: 'Presentation duration (optional)',
      required: false,
      section: 'optional',
      controlType: 'select',
      placeholder: 'Contoh: 15–20 menit',
      placeholderEn: 'e.g., 15–20 minutes',
      allowCustomOption: true,
      customOptionPlaceholder: {
        id: 'Tulis durasi khusus, mis. 12 menit atau 25 menit',
        en: 'Type custom duration, e.g., 12 minutes or 25 minutes',
      },
      options: [
        {
          value: '5–10 menit',
          label: { id: '5–10 menit', en: '5–10 minutes' },
        },
        {
          value: '15–20 menit',
          label: { id: '15–20 menit', en: '15–20 minutes' },
        },
        {
          value: '30–45 menit',
          label: { id: '30–45 menit', en: '30–45 minutes' },
        },
        {
          value: '60 menit atau lebih',
          label: { id: '60 menit atau lebih', en: '60 minutes or more' },
        },
      ],
    },
    {
      name: 'Bahasa Presentasi (Opsional)',
      label: 'Bahasa presentasi (opsional)',
      labelEn: 'Presentation language (optional)',
      required: false,
      section: 'optional',
      controlType: 'select',
      placeholder: 'Contoh: Bahasa Indonesia (Formal & Jelas)',
      placeholderEn: 'e.g., Indonesian (Formal & Clear)',
      allowCustomOption: true,
      customOptionPlaceholder: {
        id: 'Tulis bahasa lain jika diperlukan',
        en: 'Specify another language if needed',
      },
      options: [
        {
          value: 'Bahasa Indonesia (Formal & Jelas)',
          label: {
            id: 'Bahasa Indonesia (Formal & Jelas)',
            en: 'Indonesian (Formal & Clear)',
          },
        },
        {
          value: 'Bahasa Indonesia (Santai & Komunikatif)',
          label: {
            id: 'Bahasa Indonesia (Santai & Komunikatif)',
            en: 'Indonesian (Conversational & Engaging)',
          },
        },
        {
          value: 'Bahasa Inggris (English)',
          label: { id: 'Bahasa Inggris (English)', en: 'English' },
        },
        {
          value: 'Bilingual (Indonesia & English)',
          label: {
            id: 'Bilingual (Indonesia & English)',
            en: 'Bilingual (Indonesian & English)',
          },
        },
      ],
    },
    {
      name: 'Catatan Pembicara (Opsional)',
      label: 'Catatan pembicara / speaker notes (opsional)',
      labelEn: 'Speaker notes preference (optional)',
      required: false,
      section: 'optional',
      controlType: 'select',
      placeholder: 'Contoh: Ya — poin panduan singkat per slide',
      placeholderEn: 'e.g., Yes — concise talking points per slide',
      options: [
        {
          value: 'Ya — poin panduan singkat per slide',
          label: {
            id: 'Ya — poin panduan singkat per slide',
            en: 'Yes — concise talking points per slide',
          },
        },
        {
          value: 'Ya — naskah bicara lengkap per slide',
          label: {
            id: 'Ya — naskah bicara lengkap per slide',
            en: 'Yes — full spoken script per slide',
          },
        },
        {
          value: 'Tidak perlu catatan pembicara',
          label: {
            id: 'Tidak perlu catatan pembicara',
            en: 'No speaker notes needed',
          },
        },
      ],
    },
    {
      name: 'Preferensi Format Hasil (Opsional)',
      label: 'Preferensi format hasil (opsional)',
      labelEn: 'Preferred output format (optional)',
      required: false,
      section: 'optional',
      controlType: 'select',
      placeholder: 'Contoh: Draf siap salin ke PowerPoint / Google Slides / Canva',
      placeholderEn: 'e.g., Draft ready for PowerPoint / Google Slides / Canva',
      allowCustomOption: true,
      customOptionPlaceholder: {
        id: 'Contoh: Format siap tempel Gamma / Canva / Marp Markdown',
        en: 'e.g., Ready for Gamma / Canva / Marp Markdown',
      },
      options: [
        {
          value: 'Draf konten per slide + arahan desain siap salin ke PowerPoint / Google Slides / Canva',
          label: {
            id: 'Draf siap salin ke PowerPoint / Google Slides / Canva',
            en: 'Draft ready for PowerPoint / Google Slides / Canva',
          },
        },
        {
          value: 'File PPTX siap unduh (jika aplikasi AI mendukung ekspor PPTX, jika tidak berikan draf siap salin)',
          label: {
            id: 'File PPTX siap unduh (jika aplikasi AI mendukung)',
            en: 'Downloadable PPTX file (if supported by the AI app)',
          },
        },
        {
          value: 'Outline ringkas + panduan visual & catatan pembicara',
          label: {
            id: 'Outline ringkas + panduan visual & catatan pembicara',
            en: 'Concise outline + visual guide & speaker notes',
          },
        },
      ],
    },
  ],
  template: `Bertindaklah sebagai Professional Presentation Designer, Content Strategist, Storytelling Specialist, dan Presentation Writer.

Saya membutuhkan bantuan untuk menyusun presentasi / slide yang rapi, komunikatif, dan mudah dipahami sesuai topik berikut (bebas format — JANGAN memaksakan pola pitch deck investor 10 slide kecuali topik saya memang pitch deck).

INFORMASI PRESENTASI:
- Topik atau Judul Presentasi: [Topik atau Judul Presentasi]
- Materi atau Ide Utama: [Materi atau Ide Utama]
- Tujuan Presentasi: [Tujuan Presentasi]
- Target Audiens: [Target Audiens]
- Jumlah Slide (Opsional): [Jumlah Slide (Opsional)]
- Durasi Presentasi (Opsional): [Durasi Presentasi (Opsional)]
- Bahasa Presentasi (Opsional): [Bahasa Presentasi (Opsional)]
- Catatan Pembicara (Opsional): [Catatan Pembicara (Opsional)]
- Preferensi Format Hasil (Opsional): [Preferensi Format Hasil (Opsional)]

TUGAS DAN OUTPUT YANG HARUS DIHASILKAN:
1. Outline & Alur Cerita Presentasi: susun urutan slide yang logis (pembuka, isi utama yang mengalir, hingga penutup/kesimpulan) sesuai tujuan, durasi, dan profil audiens. Jika jumlah slide tidak diisi, rekomendasikan jumlah slide yang paling ideal.
2. Konten Tiap Slide (Ringkas & Mudah Dibaca): untuk setiap slide, tuliskan:
   - Judul slide yang jelas dan langsung ke inti pesan.
   - Poin utama yang singkat, terstruktur, dan tidak terlalu padat teks (hindari paragraf panjang di layar).
3. Rekomendasi Elemen Visual per Slide: sarankan tata letak serta visual pendukung yang tepat (ikon, diagram alur, tabel perbandingan, grafik, ilustrasi, atau foto pendukung) agar slide tidak monoton.
4. Arahan Desain Visual Keseluruhan: terapkan preferensi desain visual yang saya pilih (gaya desain, nuansa, palet warna, tipografi, rasio slide, referensi visual, brand guidelines). Jika belum saya tentukan, rekomendasikan gaya visual, kombinasi warna, dan pasangan font yang paling cocok untuk audiens.
5. Catatan Pembicara (Speaker Notes): susun catatan pembicara singkat dan natural untuk tiap slide apabila diminta atau relevan membantu penyampaian.
6. Dukungan Format & File PPTX Secara Jujur: jika saya meminta file PPTX, jelaskan secara jujur apakah kamu/aplikasi AI saat ini mendukung pembuatan dan pengunduhan file .pptx secara langsung. Jika mendukung, siapkan file PPTX sesuai struktur yang disetujui; jika tidak mendukung, sajikan teks dan panduan tata letak yang rapi agar mudah langsung saya pindahkan ke Microsoft PowerPoint, Google Slides, atau Canva.

ATURAN KEJUJURAN & KUALITAS:
- Jangan mengarang data, angka, statistik, nama narasumber, atau sumber rujukan fiktif.
- Tandai secara eksplisit bagian yang memerlukan data atau fakta aktual dari saya dengan label [DATA AKTUAL DIBUTUHKAN].
- Jika kolom opsional dikosongkan, berikan rekomendasi yang paling relevan tanpa mengubah konteks materi saya.
- Jika materi utama saya masih terlalu umum atau ada detail penting yang belum lengkap, ajukan maksimal 3–5 pertanyaan klarifikasi singkat sebelum atau bersama draf awal.`,
  defaultVariables: {
    'Topik atau Judul Presentasi':
      'Laporan Evaluasi Program Literasi Digital Komunitas 2026',
    'Materi atau Ide Utama':
      '1. Latar belakang program dan jumlah peserta yang ikut selama 6 bulan. 2. Tiga kegiatan utama: kelas keamanan akun, pelatihan produktivitas kerja, dan klinik pendampingan UMKM. 3. Dampak utama yang dirasakan peserta dan kendala kehadiran. 4. Rencana perbaikan untuk periode berikutnya.',
    'Tujuan Presentasi':
      'Melaporkan hasil kegiatan kepada pengurus komunitas dan menyepakati rencana program periode berikutnya',
    'Target Audiens':
      'Pengurus komunitas, relawan pengajar, dan mitra lokal (usia 23–50 tahun)',
    'Jumlah Slide (Opsional)': '8–12 slide (Standar)',
    'Durasi Presentasi (Opsional)': '15–20 menit',
    'Bahasa Presentasi (Opsional)': 'Bahasa Indonesia (Formal & Jelas)',
    'Catatan Pembicara (Opsional)': 'Ya — poin panduan singkat per slide',
    'Preferensi Format Hasil (Opsional)':
      'Draf konten per slide + arahan desain siap salin ke PowerPoint / Google Slides / Canva',
  },
};

const POSTER_EVENT_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    title: 'Isi Detail Acara yang Benar-Benar Tersedia di PolaAI',
    tool: 'PolaAI (Formulir Instruksi)',
    description:
      'Masukkan nama acara, jenis/konsep acara, informasi utama, serta tanggal dan lokasi jika relevan. Tambahkan detail opsional seperti pembicara, biaya, kontak, atau preferensi desain visual bila sudah ada.',
    proTip:
      'Kosongkan kolom yang tidak relevan atau belum pasti — Master Prompt ini melarang AI mengarang tanggal, lokasi, nama pembicara, kontak, atau link pendaftaran.',
  },
  {
    stepNumber: 2,
    title: 'Jalankan Instruksi di AI Perencana / Desain',
    tool: 'ChatGPT / Gemini / Claude',
    description:
      'Salin dan tempel instruksi ke aplikasi AI pilihanmu. Kamu akan mendapatkan konsep visual, hierarki teks poster/undangan, panduan layout zona atas-tengah-bawah, spesifikasi elemen desain, serta prompt visual latar bila perlu.',
    proTip:
      'Jika kamu memiliki logo acara, foto pembicara, atau contoh referensi poster, lampirkan langsung di aplikasi AI eksternal (bukan di PolaAI).',
  },
  {
    stepNumber: 3,
    title: 'Susun Visual Akhir di Canva / Figma atau AI Image Generator',
    tool: 'Canva / Figma / AI Image Generator',
    description:
      'Terapkan panduan tata letak dan teks pada Canva atau Figma untuk hasil teks yang 100% akurat. Bila memakai AI Image Generator untuk ilustrasi latar atau draf poster, sisakan ruang kosong (whitespace) untuk teks penting dan QR/logo.',
    proTip:
      'AI Image Generator sering salah mengeja nama pembicara, tanggal, atau nomor WhatsApp — selalu tata teks informasi detail di Canva/Figma.',
  },
  {
    stepNumber: 4,
    title: 'Periksa Fakta Acara, Ejaan & Keterbacaan Sebelum Disebar',
    tool: 'Kamu (Final QA)',
    description:
      'Cek ulang ejaan nama acara, gelar pembicara, kecocokan hari & tanggal, alamat/link pendaftaran, nomor kontak panitia, kontras warna di layar HP, dan margin aman bila akan dicetak.',
    proTip:
      'Uji kirim gambar poster ke diri sendiri di WhatsApp untuk memastikan seluruh teks masih mudah dibaca tanpa harus diperbesar.',
  },
];

const POSTER_EVENT_CAUTIONS: GuideCaution[] = [
  {
    category: 'batasan-ai',
    title: 'AI gambar sering salah merender teks detail, nomor, dan QR code',
    detail:
      'Gunakan AI Image Generator terutama untuk latar belakang, ilustrasi utama, atau eksplorasi konsep visual. Untuk nama pembicara, tanggal, alamat, nomor HP, logo sponsor, dan QR code, susun atau rapikan di Canva atau Figma agar 100% akurat.',
  },
  {
    category: 'jebakan-umum',
    title: 'Jangan biarkan AI mengarang detail acara yang belum pasti',
    detail:
      'Selalu periksa apakah ada jam, alamat, harga tiket, nama narasumber, atau tautan pendaftaran yang ditambahkan sendiri oleh AI. Gunakan hanya data resmi dari panitia atau penyelenggara.',
  },
  {
    category: 'jebakan-umum',
    title: 'Cek kecocokan hari, tanggal, dan keterbacaan di layar HP',
    detail:
      'Pastikan hari dan tanggal pada kalender cocok, nomor kontak aktif, serta ukuran huruf tetap terbaca nyaman saat dilihat di layar ponsel atau dicetak pada ukuran A4/A3.',
  },
  {
    category: 'akun-tool',
    title: 'PolaAI tidak menghasilkan file poster PNG/PDF secara langsung',
    detail:
      'PolaAI menyiapkan konsep, struktur teks, spesifikasi tata letak, dan prompt visual yang kamu jalankan di aplikasi AI eksternal, lalu diselesaikan di Canva, Figma, atau aplikasi desain pilihanmu.',
  },
];

const POSTER_EVENT_PROMPT: PromptDefinition = {
  id: 'desain-poster-acara-undangan-kickoff',
  title: 'Master Prompt Desain Poster Acara, Flyer & Undangan',
  intent:
    'Merumuskan konsep visual, hierarki informasi, teks poster/undangan, panduan layout zona atas-tengah-bawah, spesifikasi Canva/Figma, serta prompt visual pendukung untuk berbagai acara dan undangan.',
  kind: 'kickoff',
  status: 'published',
  keywords: [
    'poster acara',
    'poster event',
    'flyer acara',
    'undangan',
    'seminar',
    'webinar',
    'kajian',
    'pengajian',
    'poster kegiatan',
    'event poster',
    'invitation',
    'pernikahan',
    'ulang tahun',
    'workshop',
    'festival',
    'perlombaan',
    'gathering',
  ],
  variables: [
    {
      name: 'Nama Acara',
      label: 'Nama acara',
      labelEn: 'Event name',
      required: true,
      section: 'core',
      controlType: 'text',
      placeholder:
        'Contoh: Seminar Nasional Ekonomi Kreatif 2026 / Kajian Ahad Pagi / Undangan Walimatul Ursy',
      placeholderEn:
        'e.g., Creative Economy Seminar 2026 / Community Workshop / Wedding Invitation',
    },
    {
      name: 'Jenis atau Konsep Acara',
      label: 'Jenis atau konsep acara',
      labelEn: 'Event type or concept',
      required: true,
      section: 'core',
      controlType: 'select',
      placeholder: 'Contoh: Seminar / Webinar atau Undangan Pernikahan',
      placeholderEn: 'e.g., Seminar / Webinar or Wedding Invitation',
      allowCustomOption: true,
      customOptionPlaceholder: {
        id: 'Tulis jenis acara lain, mis. Konser Amal, Pameran Seni, Reuni',
        en: 'Type another event type, e.g., Charity Concert, Art Exhibition, Reunion',
      },
      options: [
        {
          value: 'Seminar / Webinar',
          label: { id: 'Seminar / Webinar', en: 'Seminar / Webinar' },
        },
        {
          value: 'Workshop / Pelatihan',
          label: { id: 'Workshop / Pelatihan', en: 'Workshop / Training' },
        },
        {
          value: 'Kajian / Pengajian / Acara Keagamaan',
          label: {
            id: 'Kajian / Pengajian / Acara Keagamaan',
            en: 'Religious Talk / Community Gathering',
          },
        },
        {
          value: 'Undangan Pernikahan / Syukuran',
          label: {
            id: 'Undangan Pernikahan / Syukuran',
            en: 'Wedding / Celebration Invitation',
          },
        },
        {
          value: 'Ulang Tahun / Gathering / Reuni',
          label: {
            id: 'Ulang Tahun / Gathering / Reuni',
            en: 'Birthday / Gathering / Reunion',
          },
        },
        {
          value: 'Festival / Perlombaan / Pameran',
          label: {
            id: 'Festival / Perlombaan / Pameran',
            en: 'Festival / Competition / Exhibition',
          },
        },
        {
          value: 'Acara Sekolah / Kampus / Komunitas / Perusahaan',
          label: {
            id: 'Acara Sekolah / Kampus / Komunitas / Perusahaan',
            en: 'School / Campus / Community / Corporate Event',
          },
        },
      ],
    },
    {
      name: 'Informasi Utama yang Perlu Ditampilkan',
      label: 'Informasi utama yang perlu ditampilkan',
      labelEn: 'Key information to display',
      required: true,
      section: 'core',
      multiline: true,
      controlType: 'textarea',
      placeholder:
        'Tulis tema, pesan utama, benefit peserta, dress code, atau rangkaian singkat acara yang wajib muncul di poster/undangan.',
      placeholderEn:
        'Write the theme, main message, attendee benefits, dress code, or highlights that must appear on the poster/invitation.',
    },
    {
      name: 'Tanggal dan Waktu (Jika Relevan)',
      label: 'Tanggal dan waktu (jika relevan)',
      labelEn: 'Date and time (if applicable)',
      required: false,
      section: 'core',
      controlType: 'text',
      placeholder:
        'Contoh: Sabtu, 18 Juli 2026 · Pukul 09.00–12.00 WIB (kosongkan jika belum ditentukan)',
      placeholderEn:
        'e.g., Saturday, July 18, 2026 · 09:00–12:00 (leave blank if not applicable yet)',
    },
    {
      name: 'Lokasi atau Media Penyelenggaraan (Jika Relevan)',
      label: 'Lokasi atau media penyelenggaraan (jika relevan)',
      labelEn: 'Venue or online platform (if applicable)',
      required: false,
      section: 'core',
      controlType: 'text',
      placeholder:
        'Contoh: Aula Gedung Serbaguna Kota Bandung / Online via Zoom Meeting (kosongkan jika tidak relevan)',
      placeholderEn:
        'e.g., City Convention Hall / Live via Zoom Meeting (leave blank if not applicable)',
    },
    {
      name: 'Target Audiens (Opsional)',
      label: 'Target audiens (opsional)',
      labelEn: 'Target audience (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder:
        'Contoh: Mahasiswa & profesional muda, orang tua murid, tamu keluarga, atau masyarakat umum',
      placeholderEn:
        'e.g., Students & young professionals, parents, family guests, or the general public',
    },
    {
      name: 'Penyelenggara (Opsional)',
      label: 'Penyelenggara (opsional)',
      labelEn: 'Organizer / host (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder: 'Contoh: Himpunan Mahasiswa Desain / Komunitas UMKM Nusantara',
      placeholderEn: 'e.g., Design Student Association / Local SME Community',
    },
    {
      name: 'Pembicara atau Pengisi Acara (Opsional)',
      label: 'Pembicara atau pengisi acara (opsional)',
      labelEn: 'Speakers or performers (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder:
        'Tulis nama lengkap & peran hanya jika sudah terkonfirmasi',
      placeholderEn: 'Include confirmed speaker/performer names & titles only',
    },
    {
      name: 'Harga Tiket atau Biaya Pendaftaran (Opsional)',
      label: 'Harga tiket atau biaya pendaftaran (opsional)',
      labelEn: 'Ticket price or registration fee (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder: 'Contoh: Gratis / Rp50.000 (termasuk e-sertifikat)',
      placeholderEn: 'e.g., Free entry / $15 early bird',
    },
    {
      name: 'Kontak Panitia (Opsional)',
      label: 'Kontak panitia (opsional)',
      labelEn: 'Committee contact (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder:
        'Contoh: WhatsApp Panitia 08xx-xxxx-xxxx (tulis kontak resmi saja)',
      placeholderEn: 'e.g., Official event contact email or phone number',
    },
    {
      name: 'Link Pendaftaran atau RSVP (Opsional)',
      label: 'Link pendaftaran atau RSVP (opsional)',
      labelEn: 'Registration or RSVP link (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder: 'Contoh: bit.ly/daftar-acara atau konfirmasi RSVP via WA',
      placeholderEn: 'e.g., event-site.com/register or RSVP link',
    },
    {
      name: 'Logo dan Sponsor (Opsional)',
      label: 'Logo dan sponsor (opsional)',
      labelEn: 'Logos and sponsors (optional)',
      required: false,
      section: 'optional',
      controlType: 'text',
      placeholder:
        'Contoh: 1 logo penyelenggara di kiri atas + 3 logo mitra di footer (tanpa mengarang nama sponsor)',
      placeholderEn:
        'e.g., 1 host logo top-left + 3 partner logo slots in the footer',
    },
  ],
  template: `Bertindaklah sebagai Senior Graphic Designer, Event Communication Designer, Creative Director, dan Visual Copywriter.

Saya ingin merancang konsep, susunan teks, panduan tata letak, dan arahan visual untuk poster acara, flyer, atau undangan berikut:

DETAIL ACARA PENGGUNA:
- Nama Acara: [Nama Acara]
- Jenis atau Konsep Acara: [Jenis atau Konsep Acara]
- Informasi Utama yang Perlu Ditampilkan: [Informasi Utama yang Perlu Ditampilkan]
- Tanggal dan Waktu (Jika Relevan): [Tanggal dan Waktu (Jika Relevan)]
- Lokasi atau Media Penyelenggaraan (Jika Relevan): [Lokasi atau Media Penyelenggaraan (Jika Relevan)]
- Target Audiens (Opsional): [Target Audiens (Opsional)]
- Penyelenggara (Opsional): [Penyelenggara (Opsional)]
- Pembicara atau Pengisi Acara (Opsional): [Pembicara atau Pengisi Acara (Opsional)]
- Harga Tiket atau Biaya Pendaftaran (Opsional): [Harga Tiket atau Biaya Pendaftaran (Opsional)]
- Kontak Panitia (Opsional): [Kontak Panitia (Opsional)]
- Link Pendaftaran atau RSVP (Opsional): [Link Pendaftaran atau RSVP (Opsional)]
- Logo dan Sponsor (Opsional): [Logo dan Sponsor (Opsional)]

HASILKAN PAKET DESAIN POSTER ACARA / UNDANGAN LENGKAP:
1. Konsep Visual & Karakter Desain: rumuskan arah visual yang paling sesuai dengan karakter acara dan audiens, mengikuti preferensi desain visual saya (atau berikan rekomendasi yang jelas jika saya belum mengunci gaya/warna/font).
2. Hierarki Informasi & Copy Poster/Undangan: susun teks siap pakai yang rapi, menarik, ringkas, dan tidak terlalu padat berdasarkan urutan prioritas mata pembaca (judul acara, subjudul/tema, pengisi acara, tanggal/waktu, lokasi/media, biaya, kontak/RSVP, dan ajakan bertindak sesuai data yang benar-benar saya berikan).
3. Panduan Tata Letak (Zona Atas, Tengah & Bawah): jelaskan penempatan elemen secara seimbang agar tetap mudah dibaca baik di layar HP maupun versi cetak, lengkap dengan rekomendasi ruang kosong (whitespace), komposisi ilustrasi/foto utama, serta zona aman untuk logo penyelenggara, sponsor, atau QR code.
4. Panduan Eksekusi Canva / Figma / Aplikasi Desain: berikan spesifikasi grid, skala ukuran huruf (judul, subjudul, detail), palet warna hex, dan kontras teks agar mudah langsung ditata di Canva atau Figma.
5. Prompt Visual Pendukung untuk AI Image Generator (Opsional): tuliskan 1 prompt visual yang bersih (dengan area kosong / negative space untuk teks) apabila saya ingin membuat ilustrasi atau latar di AI Image Generator, disertai catatan jujur bahwa AI gambar dapat keliru merender teks panjang, angka, atau QR code sehingga teks detail sebaiknya dirapikan di Canva/Figma.
6. Daftar Periksa Sebelum Publikasi / Cetak: checklist singkat mencakup ejaan nama/gelar, kecocokan hari & tanggal, keaktifan kontak/tautan, kontras keterbacaan di layar HP, serta margin aman cetak.

ATURAN KEJUJURAN & KLARIFIKASI:
- DILARANG mengarang nama pembicara, tanggal, jam, alamat lokasi, harga tiket, nomor kontak, tautan pendaftaran, QR code, atau logo sponsor yang tidak saya cantumkan.
- Jika ada detail acara penting yang kosong atau belum pasti, tandai dengan [DETAIL PERLU DILENGKAPI PANITIA] dan ajukan maksimal 3–5 pertanyaan klarifikasi singkat.`,
  defaultVariables: {
    'Nama Acara': 'Workshop Desain Konten Visual untuk UMKM Lokal',
    'Jenis atau Konsep Acara': 'Workshop / Pelatihan',
    'Informasi Utama yang Perlu Ditampilkan':
      'Praktik langsung membuat katalog produk dan poster promosi rapi dari HP. Gratis e-sertifikat dan template latihan untuk 50 pendaftar pertama.',
    'Tanggal dan Waktu (Jika Relevan)':
      'Sabtu, 25 Juli 2026 · Pukul 09.00–13.00 WIB',
    'Lokasi atau Media Penyelenggaraan (Jika Relevan)':
      'Aula Pusat Layanan UMKM Kota Yogyakarta (Offline)',
    'Target Audiens (Opsional)':
      'Pemilik UMKM kuliner, fesyen, dan kerajinan lokal',
    'Penyelenggara (Opsional)': 'Komunitas Kreator UMKM Jogja',
    'Pembicara atau Pengisi Acara (Opsional)':
      'Raka Pratama (Desainer Grafis & Mentor UMKM)',
    'Harga Tiket atau Biaya Pendaftaran (Opsional)':
      'Gratis (wajib mendaftar terlebih dahulu)',
    'Kontak Panitia (Opsional)': 'WhatsApp Panitia: [ISI NOMOR RESMI PANITIA]',
    'Link Pendaftaran atau RSVP (Opsional)':
      '[ISI LINK PENDAFTARAN RESMI ACARA]',
    'Logo dan Sponsor (Opsional)':
      '1 slot logo penyelenggara di kiri atas, 2 slot logo mitra di bagian bawah',
  },
};

export const CREATIVE_PLAYBOOK_CATEGORIES_V21: PlaybookCategory[] = [
  {
    id: 'presentasi-umum',
    pillarId: 'presentasi-deck',
    title: 'Presentasi Umum & PowerPoint',
    shortTitle: 'Presentasi & PPT',
    description:
      'Susun presentasi, slide, dan PowerPoint untuk materi bebas: rapat bisnis, seminar, laporan kegiatan, tugas kuliah, kajian, hingga sosialisasi.',
    iconName: 'Presentation',
    accentTone: 'iris',
    roles: [
      'Owner UMKM & Bisnis',
      'Digital Marketing',
      'Content Creator',
      'Copywriter & Strategist',
      'Admin & Operasional',
      'Sales & Business Dev',
      'Guru',
      'Dosen & Trainer',
      'Mahasiswa',
    ],
    guides: [
      {
        id: 'presentasi-slide-powerpoint',
        title: 'Buat Presentasi, Slide & PowerPoint',
        subtitle:
          'Susun outline, teks ringkas tiap slide, saran visual, arahan desain, dan catatan pembicara untuk topik presentasi bebas',
        description:
          'Buat materi presentasi, slide, dan PowerPoint dengan topik bebas—mulai dari rapat kerja, seminar, laporan kegiatan, tugas sekolah/kuliah, kajian, hingga proposal—tanpa dipaksa mengikuti format pitch deck investor.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        workflowMode: 'single-agent',
        status: 'published',
        outcomes: [
          'Outline alur cerita presentasi, teks ringkas siap pindah per slide, saran visual pendukung, arahan desain, dan catatan pembicara (opsional).',
          'Panduan jujur untuk memindahkan ke PowerPoint, Google Slides, Canva, atau ekspor PPTX apabila aplikasi AI yang digunakan mendukung.',
        ],
        toolStack: [
          'PolaAI (Master Prompt)',
          'ChatGPT / Gemini / Claude',
          'PowerPoint / Google Slides / Canva',
        ],
        workflowSteps: PRESENTASI_UMUM_WORKFLOW_STEPS,
        prompts: [PRESENTASI_UMUM_PROMPT],
        promptTemplate: PRESENTASI_UMUM_PROMPT.template,
        defaultVariables: PRESENTASI_UMUM_PROMPT.defaultVariables,
        cautions: PRESENTASI_UMUM_CAUTIONS,
        samples: [],
      },
    ],
  },
  {
    id: 'poster-acara-undangan',
    pillarId: 'marketing-konten',
    title: 'Poster Acara & Undangan',
    shortTitle: 'Poster & Undangan',
    description:
      'Rancang poster acara, flyer kegiatan, dan undangan digital maupun cetak untuk seminar, webinar, kajian, pernikahan, lomba, dan gathering.',
    iconName: 'CalendarDays',
    accentTone: 'amethyst',
    roles: [
      'Desain Grafis',
      'Digital Marketing',
      'Content Creator',
      'Owner UMKM & Bisnis',
      'Admin & Operasional',
      'Guru',
      'Dosen & Trainer',
      'Mahasiswa',
    ],
    guides: [
      {
        id: 'desain-poster-acara-undangan',
        title: 'Desain Poster Acara & Undangan',
        subtitle:
          'Konsep visual, hierarki informasi acara, teks poster/undangan, panduan layout Canva/Figma, dan prompt latar visual',
        description:
          'Rancang poster acara, flyer kegiatan, atau undangan digital maupun cetak untuk seminar, webinar, workshop, kajian, pernikahan, ulang tahun, festival, dan acara komunitas dengan hierarki informasi yang rapi.',
        difficulty: 'Pemula',
        estimatedTime: '15 menit',
        workflowMode: 'single-agent',
        status: 'published',
        outcomes: [
          'Konsep visual acara, susunan teks poster/undangan sesuai hierarki informasi, dan panduan layout zona atas-tengah-bawah.',
          'Spesifikasi desain siap terapkan di Canva/Figma, prompt ilustrasi latar (opsional), dan checklist pengecekan sebelum publikasi atau cetak.',
        ],
        toolStack: [
          'PolaAI (Master Prompt)',
          'ChatGPT / Gemini / Claude',
          'Canva / Figma (atau AI Image Generator)',
        ],
        workflowSteps: POSTER_EVENT_WORKFLOW_STEPS,
        prompts: [POSTER_EVENT_PROMPT],
        promptTemplate: POSTER_EVENT_PROMPT.template,
        defaultVariables: POSTER_EVENT_PROMPT.defaultVariables,
        cautions: POSTER_EVENT_CAUTIONS,
        samples: [],
      },
    ],
  },
];
