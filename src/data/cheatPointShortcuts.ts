import type {
  CategoryId,
  CheatShortcutDefinition,
  PromptDefinition,
} from '../types/playbook';

/**
 * 8 dedicated v1.3 supplementary prompts for Cheat Point GPT shortcuts that
 * did not yet have a distinct 1-to-1 prompt in v1.2 (the other 6 shortcuts
 * alias exact existing canonical v1.2 prompt IDs without duplication).
 */
export interface V13ShortcutPromptAttachment {
  subcategoryId: CategoryId;
  targetGuideId: string;
  prompt: PromptDefinition;
}

export const V13_CHEAT_SHORTCUT_PROMPTS: V13ShortcutPromptAttachment[] = [
  {
    subcategoryId: 'edit-photo',
    targetGuideId: 'color-grading-potret-editorial',
    prompt: {
      id: 'mp13-cheat-throughobject',
      title: 'Pintasan /THROUGHOBJECT — Potret Menembus Objek Foreground',
      intent:
        'Mengolah foto unggahan seolah dipotret menembus bingkai objek depan (kaca, dedaunan, jendela) dengan efek kedalaman natural tanpa mengubah wajah asli.',
      kind: 'supplementary',
      keywords: ['/THROUGHOBJECT', 'throughobject', 'foreground', 'framing', 'cheat point'],
      variables: [
        { name: 'Foto Unggahan' },
        { name: 'Objek' },
        { name: 'Suasana Cahaya' },
        { name: 'Batas Edit' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai Creative Commercial Photographer dan AI Photo Retoucher.

Saya mengunggah [Foto Unggahan]. Saya ingin menerapkan efek framing kreatif bergaya pintasan PolaAI /THROUGHOBJECT:
- Objek Foreground yang Ditembus Kamera: [Objek]
- Suasana & Arah Cahaya: [Suasana Cahaya]
- Batas Preservasi Identitas: [Batas Edit]
- Rasio Output: [Rasio]

Aturan Wajib:
1. Pertahankan 100% identitas wajah, ekspresi, postur, dan detail utama subjek dari foto unggahan.
2. Tambahkan elemen foreground [Objek] di tepi frame dengan blur lensa (shallow depth-of-field bokeh) yang realistis sehingga kamera terasa memotret menembus objek tersebut.
3. Samakan arah bayangan, pantulan cahaya, dan warna antara objek foreground dan subjek asli agar menyatu natural.
4. Sajikan versi instruksi eksekusi siap tempel ke AI Photo Editor (Bahasa Inggris) serta checklist pengecekan artefak di tepi wajah/tangan.`,
    },
  },
  {
    subcategoryId: 'edit-photo',
    targetGuideId: 'color-grading-potret-editorial',
    prompt: {
      id: 'mp13-cheat-wormsview',
      title: 'Pintasan /WORMSVIEW — Sudut Kamera Ekstrem dari Bawah (Worm-Eye)',
      intent:
        'Mengubah perspektif foto unggahan menjadi sudut rendah dramatis (worm-eye view) agar subjek atau bangunan terlihat megah dan menonjol.',
      kind: 'supplementary',
      keywords: ['/WORMSVIEW', '/WORMVIEW', 'wormsview', 'wormview', 'worm eye', 'low angle', 'sudut bawah', 'cheat point'],
      variables: [
        { name: 'Foto Unggahan' },
        { name: 'Latar Tempat' },
        { name: 'Suasana Cahaya' },
        { name: 'Batas Edit' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai Editorial Photographer spesialis perspektif dramatis.

Saya mengunggah [Foto Unggahan] dan ingin mengubah sudut pengambilan menjadi Worm's-Eye View (pintasan PolaAI /WORMSVIEW):
- Latar & Elemen Vertikal Pendukung: [Latar Tempat]
- Pencahayaan & Langit: [Suasana Cahaya]
- Batas Preservasi Subjek: [Batas Edit]
- Rasio Output: [Rasio]

Aturan Wajib:
1. Posisikan kamera sangat rendah mendekati permukaan tanah menghadap ke atas (ultra low-angle worm-eye perspective) sehingga subjek terlihat dominan dan dinamis.
2. Jaga kemiripan wajah, pakaian, dan proporsi anatomi subjek asli tanpa distorsi wajah berlebihan.
3. Pertahankan perspektif garis lurus yang masuk akal secara optik (lensa 20mm–24mm).
4. Berikan prompt eksekusi Bahasa Inggris siap pakai untuk AI Photo Editor beserta poin cek proporsi anatomi.`,
    },
  },
  {
    subcategoryId: 'edit-photo',
    targetGuideId: 'color-grading-potret-editorial',
    prompt: {
      id: 'mp13-cheat-freezeaction',
      title: 'Pintasan /FREEZEACTION — Bekukan Gerakan Cepat & Percikan Dinamis',
      intent:
        'Mengolah foto subjek atau produk menjadi tangkapan high-speed shutter yang membekukan gerakan, cipratan, atau partikel di udara secara tajam.',
      kind: 'supplementary',
      keywords: ['/FREEZEACTION', 'freezeaction', 'high speed', 'shutter', 'aksi', 'cheat point'],
      variables: [
        { name: 'Foto Unggahan' },
        { name: 'Aksi Utama' },
        { name: 'Suasana Cahaya' },
        { name: 'Batas Edit' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai High-Speed Action & Commercial Photographer.

Saya mengunggah [Foto Unggahan] dan ingin menerapkan efek pintasan PolaAI /FREEZEACTION:
- Gerakan / Elemen Dinamis yang Dibekukan: [Aksi Utama]
- Pencahayaan Studio / Alam: [Suasana Cahaya]
- Batas Preservasi Subjek/Produk: [Batas Edit]
- Rasio Output: [Rasio]

Aturan Wajib:
1. Bekukan seluruh gerakan cepat dan partikel (tetesan air, bubuk kopi, kain berkibar, atau lompatan) setajam kamera shutter speed 1/4000 detik tanpa motion blur mengganggu pada fokus utama.
2. Jaga keaslian identitas subjek atau label/bentuk produk dari foto unggahan.
3. Buat fisika jatuhnya partikel dan pantulan cahaya tampak realistis, bukan tempelan stiker.
4. Sajikan prompt eksekusi siap tempel (Bahasa Inggris) + daftar hal yang perlu diperiksa setelah render.`,
    },
  },
  {
    subcategoryId: 'edit-photo',
    targetGuideId: 'color-grading-potret-editorial',
    prompt: {
      id: 'mp13-cheat-cloneeffect',
      title: 'Pintasan /CLONEEFFECT — Efek Duplikasi Subjek dalam Satu Frame',
      intent:
        'Menampilkan beberapa pose berurutan dari subjek yang sama dalam satu lokasi foto dengan pencahayaan dan bayangan yang menyatu alami.',
      kind: 'supplementary',
      keywords: ['/CLONEEFFECT', 'cloneeffect', 'duplikasi', 'multi pose', 'cheat point'],
      variables: [
        { name: 'Foto Unggahan' },
        { name: 'Jumlah Subjek' },
        { name: 'Aktivitas' },
        { name: 'Latar Tempat' },
        { name: 'Batas Edit' },
      ],
      template: `Bertindaklah sebagai Creative Compositing Retoucher.

Saya mengunggah [Foto Unggahan] untuk membuat efek multi-klon dalam satu adegan (pintasan PolaAI /CLONEEFFECT):
- Jumlah Kemunculan Subjek: [Jumlah Subjek]
- Variasi Pose / Aktivitas Tiap Klon: [Aktivitas]
- Latar Lokasi Konsisten: [Latar Tempat]
- Batas Preservasi Identitas: [Batas Edit]

Aturan Wajib:
1. Pertahankan wajah, rambut, warna kulit, dan pakaian subjek tetap identik pada setiap kemunculan klon agar terlihat seperti orang yang sama difoto dengan tripod statis.
2. Pastikan setiap posisi klon memiliki bayangan lantai, ukuran perspektif, dan arah cahaya yang konsisten dengan ruang [Latar Tempat].
3. Hindari klon yang saling menumpuk canggung atau jari/wajah berubah bentuk.
4. Tulis prompt eksekusi Bahasa Inggris yang siap dipakai di AI Photo Editor serta checklist QA konsistensi wajah.`,
    },
  },
  {
    subcategoryId: 'edit-photo',
    targetGuideId: 'color-grading-potret-editorial',
    prompt: {
      id: 'mp13-cheat-symmetricalshot',
      title: 'Pintasan /SYMMETRICALSHOT — Komposisi Simetris Presisi ala Film',
      intent:
        'Menata ulang framing foto unggahan menjadi komposisi simetris terpusat yang rapi, bersih, dan menenangkan mata.',
      kind: 'supplementary',
      keywords: ['/SYMMETRICALSHOT', 'symmetricalshot', 'simetris', 'wes anderson', 'cheat point'],
      variables: [
        { name: 'Foto Unggahan' },
        { name: 'Latar Tempat' },
        { name: 'Palet Warna' },
        { name: 'Batas Edit' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai Art Director spesialis komposisi simetris sinematik.

Saya mengunggah [Foto Unggahan] dan ingin menerapkan komposisi pintasan PolaAI /SYMMETRICALSHOT:
- Latar Arsitektur / Ruang Simetris: [Latar Tempat]
- Palet Warna Terkendali: [Palet Warna]
- Batas Preservasi Subjek: [Batas Edit]
- Rasio Output: [Rasio]

Aturan Wajib:
1. Posisikan subjek tepat di sumbu tengah horizontal frame (dead-center symmetry) dengan garis arsitektur kiri-kanan seimbang.
2. Jaga wajah, bentuk tubuh, atau objek utama dari foto unggahan tetap asli tanpa distorsi.
3. Rapikan elemen distraksi di tepi kiri dan kanan agar keseimbangan visual terasa presisi dan sinematik.
4. Berikan prompt eksekusi Bahasa Inggris siap tempel ke AI Photo Editor serta panduan cek keseimbangan garis vertikal/horizontal.`,
    },
  },
  {
    subcategoryId: 'edit-photo',
    targetGuideId: 'color-grading-potret-editorial',
    prompt: {
      id: 'mp13-cheat-24mmwide',
      title: 'Pintasan /24MMWIDE — Sudut Lebar Lensa 24mm dengan Konteks Ruang',
      intent:
        'Memperluas bidang pandang foto seolah diambil dengan lensa wide 24mm sehingga subjek dan lingkungan sekitarnya tampil menyatu dalam satu frame luas.',
      kind: 'supplementary',
      keywords: ['/24MMWIDE', '24mmwide', 'wide angle', 'lensa 24mm', 'cheat point'],
      variables: [
        { name: 'Foto Unggahan' },
        { name: 'Latar Tempat' },
        { name: 'Suasana Cahaya' },
        { name: 'Batas Edit' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai Documentary & Environmental Photographer.

Saya mengunggah [Foto Unggahan] dan ingin menerapkan perspektif lensa lebar 24mm (pintasan PolaAI /24MMWIDE):
- Lingkungan Sekitar yang Diperluas: [Latar Tempat]
- Suasana Pencahayaan: [Suasana Cahaya]
- Batas Preservasi Subjek: [Batas Edit]
- Rasio Output: [Rasio]

Aturan Wajib:
1. Perluas latar ruang secara natural seolah dipotret memakai lensa 24mm f/2.8 full-frame sehingga penonton melihat konteks tempat sekaligus subjek utama dengan jelas.
2. Tempatkan subjek di zona aman tengah/rule-of-thirds agar wajah tidak terkena distorsi pinggir lensa wide.
3. Pastikan tekstur lantai, langit, dan objek tambahan di sisi frame konsisten dengan pencahayaan foto asli.
4. Berikan prompt eksekusi Bahasa Inggris siap salin dan checklist pemeriksaan distorsi tepi.`,
    },
  },
  {
    subcategoryId: 'generasi-gambar-ai',
    targetGuideId: 'identitas-visual-dan-ilustrasi',
    prompt: {
      id: 'mp13-cheat-handwriter',
      title: 'Pintasan /HANDWRITER — Visual Catatan Tulisan Tangan & Sketsa Estetik',
      intent:
        'Mengubah pesan singkat atau catatan menjadi visual foto/ilustrasi tulisan tangan alami di atas kertas bertekstur atau buku catatan.',
      kind: 'supplementary',
      keywords: ['/HANDWRITER', 'handwriter', 'tulisan tangan', 'kaligrafi', 'catatan', 'cheat point'],
      variables: [
        { name: 'Teks Asli' },
        { name: 'Gaya Tinta' },
        { name: 'Tekstur Media' },
        { name: 'Suasana Cahaya' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai Visual Editorial Designer & Calligrapher.

Saya ingin membuat visual bergaya pintasan PolaAI /HANDWRITER berupa tulisan tangan natural di atas media fisik:
- Teks Persis yang Harus Ditulis: [Teks Asli]
- Gaya Tulisan & Tinta: [Gaya Tinta]
- Jenis Kertas / Media Alas: [Tekstur Media]
- Pencahayaan & Properti Meja: [Suasana Cahaya]
- Rasio Gambar: [Rasio]

Aturan Wajib:
1. Tampilkan teks "[Teks Asli]" dengan ejaan 100% tepat tanpa huruf hilang atau karakter aneh.
2. Jika teks panjang, pecah menjadi baris rapi dengan spasi lega agar mudah dibaca di layar HP.
3. Berikan tekstur serat kertas alami, goresan tinta autentik, dan bayangan lembut yang realistis.
4. Sajikan prompt siap tempel untuk AI Image Generator (Bahasa Inggris) serta pengingat cek ejaan sebelum dipakai.`,
    },
  },
  {
    subcategoryId: 'generasi-gambar-ai',
    targetGuideId: 'foto-produk-dan-komersial',
    prompt: {
      id: 'mp13-cheat-360view',
      title: 'Pintasan /360VIEW — Lembar Multi-Sudut 360° (Depan, Samping, Belakang)',
      intent:
        'Menghasilkan turnaround sheet multi-angle (tampak depan, serong 45°, samping, dan belakang) dari satu foto referensi produk atau karakter.',
      kind: 'supplementary',
      keywords: ['/360VIEW', '360view', 'turnaround', 'multi angle', 'sudut produk', 'cheat point'],
      variables: [
        { name: 'Foto Referensi' },
        { name: 'Detail Objek' },
        { name: 'Warna Latar' },
        { name: 'Batas Perubahan' },
        { name: 'Rasio' },
      ],
      template: `Bertindaklah sebagai 3D Product & Character Turnaround Director.

Saya melampirkan [Foto Referensi] untuk membuat lembar tampilan multi-sudut 360 derajat (pintasan PolaAI /360VIEW):
- Detail Bentuk & Material Objek: [Detail Objek]
- Latar Studio Netral: [Warna Latar]
- Batas Konsistensi: [Batas Perubahan]
- Rasio Output: [Rasio]

Aturan Wajib:
1. Tampilkan 4 sudut konsisten dalam satu lembar bersih atau 4 frame terpisah: tampak depan (0°), serong 3/4 (45°), tampak samping (90°), dan tampak belakang (180°).
2. Pertahankan warna, skala proporsi, tekstur material, dan posisi detail utama tetap konsisten di semua sudut.
3. Tandai secara jujur bagian yang tidak terlihat di foto referensi (misalnya sisi belakang) agar tidak mengarang teks/logo yang salah.
4. Sajikan prompt eksekusi Bahasa Inggris siap tempel ke AI Image Generator + checklist validasi proporsi.`,
    },
  },
];

/**
 * Exact 14 Cheat Point GPT shortcuts derived from Owner's Master Prompt collection.
 * Note: These are PolaAI shortcut labels (NOT native ChatGPT slash commands);
 * each links directly to a complete, ready-to-customize canonical Master Prompt.
 */
export const CHEAT_POINT_SHORTCUTS: CheatShortcutDefinition[] = [
  {
    code: '/THROUGHOBJECT',
    slug: 'throughobject',
    group: 'camera-angle',
    title: 'Foto Menembus Objek Depan (Foreground Framing)',
    titleEn: 'Shoot Through Foreground Object Framing',
    summary:
      'Membuat efek kamera memotret menembus kaca, dedaunan, atau bingkai objek di depan lensa dengan blur alami sehingga fokus mengarah tajam ke subjek.',
    summaryEn:
      'Frames your subject as if photographed through a foreground object (glass, foliage, window frame) with natural lens blur directing attention to the subject.',
    shortPrompt:
      'Edit foto yang saya unggah agar terlihat seperti difoto menembus objek foreground (seperti kaca jendela atau dedaunan lembut) dengan blur lensa alami di tepi frame. Pertahankan 100% wajah, ekspresi, dan bentuk subjek asli, samakan arah cahaya serta bayangan agar tampak realistis.',
    shortPromptEn:
      'Edit my uploaded photo so it looks photographed through a foreground object (such as a window frame or soft foliage) with natural shallow depth-of-field blur near the edges. Preserve 100% of the subject’s original face, expression, and shape, matching light direction and shadows naturally.',
    howToUse:
      'Unggah 1 foto subjek → tempel instruksi singkat ini → ganti contoh objek foreground sesuai keinginan Anda.',
    howToUseEn:
      'Upload 1 subject photo → paste this short instruction → swap the foreground object example to match your scene.',
    photoRequirements:
      '1 foto subjek/produk jelas dengan pencahayaan merata dan ruang kosong sedikit di pinggir frame.',
    photoRequirementsEn:
      '1 clear subject or product photo with even lighting and slight breathing room near frame edges.',
    exampleInput:
      'Objek: lengkungan dedaunan kafe & kaca jendela; Cahaya: sinar pagi lembut.',
    exampleInputEn:
      'Object: cafe window frame & foliage arch; Lighting: soft morning sun.',
    caution:
      'Pastikan objek foreground tidak menutupi mata, wajah, atau teks merek utama pada produk.',
    cautionEn:
      'Ensure foreground elements never cover the eyes, face, or primary product label text.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp13-cheat-throughobject',
    keywords: ['/THROUGHOBJECT', 'throughobject', 'foreground', 'framing', 'bokeh'],
  },
  {
    code: '/WORMSVIEW',
    slug: 'wormsview',
    group: 'camera-angle',
    title: 'Sudut Pandang Ekstrem dari Bawah (Worm-Eye View)',
    titleEn: "Dramatic Low-Angle Worm's-Eye View",
    summary:
      'Mengubah sudut pandang seolah kamera diletakkan sangat rendah di dekat lantai/tanah menghadap ke atas agar subjek atau gedung tampak gagah dan dramatis.',
    summaryEn:
      'Reframes your shot from near ground level looking upward to give subjects, fashion outfits, or buildings dramatic height and presence.',
    shortPrompt:
      'Ubah sudut pengambilan foto unggahan saya menjadi sudut sangat rendah dari dekat permukaan tanah menghadap ke atas (dramatic worm’s-eye view, lensa 24mm). Jaga kemiripan wajah, pakaian, dan proporsi tubuh subjek tetap natural tanpa distorsi aneh.',
    shortPromptEn:
      'Reframe my uploaded photo into a dramatic ultra low-angle worm’s-eye perspective taken near ground level looking upward (24mm lens look). Preserve facial likeness, outfit details, and realistic human/object proportions without weird distortion.',
    howToUse:
      'Unggah 1 foto seluruh badan atau produk tegak → tempel instruksi singkat ini → tambahkan latar tempat jika ingin diganti.',
    howToUseEn:
      'Upload 1 full-body or upright product photo → paste this short instruction → optionally specify your preferred background.',
    photoRequirements:
      '1 foto seluruh badan atau produk berdiri tegak agar proporsi tubuh/objek tidak terpotong aneh.',
    photoRequirementsEn:
      '1 full-body subject or upright product photo so proportions stay natural from below.',
    exampleInput:
      'Latar: jalan kota modern dengan gedung tinggi & langit senja cerah.',
    exampleInputEn:
      'Setting: modern city street with tall architecture and clear dusk sky.',
    caution:
      'Periksa proporsi dagu, kaki, dan garis bangunan; sudut terlalu ekstrem berisiko membuat wajah kurang mirip.',
    cautionEn:
      'Inspect jawline, feet, and architectural lines; overly extreme angles can distort facial likeness.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp13-cheat-wormsview',
    keywords: [
      '/WORMSVIEW',
      '/WORMVIEW',
      'wormsview',
      'wormview',
      'worm eye',
      "worm's-eye",
      'low angle',
      'sudut bawah',
      'dramatis',
    ],
  },
  {
    code: '/FREEZEACTION',
    slug: 'freezeaction',
    group: 'camera-angle',
    title: 'Bekukan Gerakan Cepat & Percikan (High-Speed Shutter)',
    titleEn: 'Freeze Fast Motion & Splash (High-Speed Shutter)',
    summary:
      'Menangkap momen gerak cepat seperti cipratan minuman, bubuk kopi, atau lompatan dengan ketajaman tinggi tanpa blur mengganggu.',
    summaryEn:
      'Captures fast-moving moments—beverage splashes, coffee dust, or dynamic leaps—with crisp high-speed shutter freeze.',
    shortPrompt:
      'Olah foto unggahan saya menjadi jepretan high-speed shutter (1/4000s) yang membekukan gerakan cepat atau percikan dinamis secara tajam dan realistis. Jaga bentuk asli subjek/produk dan teks label tetap utuh tanpa meleleh.',
    shortPromptEn:
      'Transform my uploaded photo into a crisp high-speed shutter shot (1/4000s) freezing fast motion or dynamic splashes with realistic physics and lighting. Keep the original subject, product shape, and label text 100% intact.',
    howToUse:
      'Unggah foto produk/subjek yang tajam → tempel instruksi singkat ini → sebutkan elemen gerak (mis. cipratan kopi, bubuk, atau kain berkibar).',
    howToUseEn:
      'Upload a sharp product or subject photo → paste this short instruction → mention the frozen motion element (e.g. coffee splash, powder, flowing fabric).',
    photoRequirements:
      '1 foto produk atau subjek tajam (tidak terlalu goyang) sebagai jangkar bentuk asli.',
    photoRequirementsEn:
      '1 sharp product or subject photo (minimal blur) as a faithful shape anchor.',
    exampleInput:
      'Aksi: cipratan es kopi & percikan susu segar melayang di sekitar botol.',
    exampleInputEn:
      'Action: crisp iced-coffee and milk splash suspended around the bottle.',
    caution:
      'Cek kembali bentuk label kemasan dan jari tangan agar tidak meleleh akibat efek percikan.',
    cautionEn:
      'Re-check product labels and hands to make sure splash particles do not warp text or anatomy.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp13-cheat-freezeaction',
    keywords: ['/FREEZEACTION', 'freezeaction', 'high speed', 'shutter', 'cipratan', 'splash'],
  },
  {
    code: '/CLONEEFFECT',
    slug: 'cloneeffect',
    group: 'camera-angle',
    title: 'Efek Duplikasi Subjek dalam Satu Frame (Clone Effect)',
    titleEn: 'Multi-Clone Subject in One Frame',
    summary:
      'Menampilkan satu orang yang sama dalam 2–4 pose berbeda di satu ruangan seolah difoto berurutan memakai tripod statis.',
    summaryEn:
      'Places the same person in 2–4 different poses within one consistent scene, as if shot on a locked tripod.',
    shortPrompt:
      'Buat efek multi-klon dari subjek di foto unggahan saya sehingga orang yang sama muncul dalam 3 pose berbeda dalam satu ruangan yang sama seperti difoto dengan tripod statis. Pastikan wajah, pakaian, skala ukuran, dan arah bayangan semua klon konsisten.',
    shortPromptEn:
      'Create a multi-clone composite of the person in my uploaded photo appearing in 3 different natural poses inside one locked-tripod scene. Keep the face, outfit, perspective scale, lighting, and floor shadows consistent across every clone.',
    howToUse:
      'Unggah 1 foto subjek jelas → tempel instruksi singkat ini → tuliskan 2–3 aktivitas berbeda yang Anda inginkan di ruangan tersebut.',
    howToUseEn:
      'Upload 1 clear subject photo → paste this short instruction → specify the 2–3 activities you want each clone doing in the scene.',
    photoRequirements:
      '1 foto subjek jelas dengan pencahayaan rata serta deskripsi lokasi ruang yang cukup luas.',
    photoRequirementsEn:
      '1 clear subject photo with even lighting plus a roomy scene setting description.',
    exampleInput:
      'Jumlah: 3 klon di kafe — satu menyeduh kopi, satu membaca buku, satu menatap kamera.',
    exampleInputEn:
      'Count: 3 clones in a cafe — one brewing coffee, one reading, one smiling at camera.',
    caution:
      'Wajah pada klon kedua/ketiga rentan bergeser kemiripannya; selalu bandingkan wajah tiap klon dengan foto asli.',
    cautionEn:
      'Secondary clone faces can drift in likeness; always compare every clone face against your original upload.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp13-cheat-cloneeffect',
    keywords: ['/CLONEEFFECT', 'cloneeffect', 'klon', 'duplikasi', 'multi pose'],
  },
  {
    code: '/GOLDENHOUR',
    slug: 'goldenhour',
    group: 'visual-style',
    title: 'Pencahayaan Sore Keemasan (Golden Hour)',
    titleEn: 'Warm Golden Hour Sunlight Edit',
    summary:
      'Mengubah pencahayaan foto biasa menjadi hangat keemasan ala matahari menjelang terbenam lengkap dengan rim light lembut.',
    summaryEn:
      'Transforms flat lighting into warm late-afternoon golden hour sunlight with soft rim highlights.',
    shortPrompt:
      'Ubah pencahayaan foto unggahan saya menjadi sinar sore golden hour yang hangat keemasan dengan rim light lembut di tepi subjek dan bayangan natural. Pertahankan warna kulit alami, identitas wajah, serta warna asli produk/pakaian agar tidak terlalu oranye.',
    shortPromptEn:
      'Relight my uploaded photo with warm late-afternoon golden hour sunlight, soft golden rim light, and natural elongated shadows. Keep original facial identity, natural skin tones, and true product/clothing colors without over-saturating orange.',
    howToUse:
      'Unggah 1 foto asli → tempel instruksi singkat ini → sebutkan arah datangnya cahaya (mis. dari kanan belakang) jika perlu.',
    howToUseEn:
      'Upload 1 original photo → paste this short instruction → optionally specify sunlight direction (e.g. from back-right).',
    photoRequirements:
      '1 foto asli (potret atau produk) tanpa overexposure parah agar highlight emas tetap natural.',
    photoRequirementsEn:
      '1 original photo (portrait or product) without severe blown highlights so golden tones blend naturally.',
    exampleInput:
      'Arah cahaya: sinar sore hangat dari kanan belakang, warna kulit tetap natural.',
    exampleInputEn:
      'Light direction: warm sunset rim light from back-right while preserving natural skin tone.',
    caution:
      'Hindari nada kuning/oranye berlebihan yang membuat warna kulit atau warna asli produk menjadi tidak akurat.',
    cautionEn:
      'Avoid excessive orange saturation that shifts natural skin tone or real product color.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp12-owner-golden',
    keywords: ['/GOLDENHOUR', 'goldenhour', 'golden hour', 'senja', 'cahaya hangat'],
  },
  {
    code: '/SYMMETRICALSHOT',
    slug: 'symmetricalshot',
    group: 'camera-angle',
    title: 'Komposisi Simetris Presisi (Symmetrical Shot)',
    titleEn: 'Centered Symmetrical Composition',
    summary:
      'Menempatkan subjek tepat di tengah dengan keseimbangan garis kiri-kanan yang rapi dan estetik untuk kesan profesional & sinematik.',
    summaryEn:
      'Centers your subject on an exact symmetrical axis with balanced left-and-right architecture for a crisp cinematic look.',
    shortPrompt:
      'Tata ulang framing foto unggahan saya menjadi komposisi simetris tepat di tengah (dead-center symmetry) dengan garis latar kiri-kanan seimbang, bersih, dan sinematik. Pertahankan subjek asli tanpa distorsi wajah atau bentuk.',
    shortPromptEn:
      'Recompose my uploaded photo into a crisp dead-center symmetrical shot with balanced left-and-right architectural lines and clean cinematic color harmony. Preserve the original subject without distorting face or geometry.',
    howToUse:
      'Unggah foto subjek menghadap depan → tempel instruksi singkat ini → sebutkan gaya latar simetris yang diinginkan.',
    howToUseEn:
      'Upload a straight-on subject photo → paste this short instruction → optionally describe your desired symmetrical backdrop.',
    photoRequirements:
      '1 foto subjek menghadap lurus ke depan atau produk tampak depan yang sejajar.',
    photoRequirementsEn:
      '1 straight-on portrait or level front-facing product photo.',
    exampleInput:
      'Latar: lorong galeri minimalis berdinding krem simetris, palet warna pastel hangat.',
    exampleInputEn:
      'Setting: symmetrical minimalist cream gallery corridor with warm pastel palette.',
    caution:
      'Pastikan garis vertikal dinding/pintu tidak miring atau bengkok setelah di-render AI.',
    cautionEn:
      'Verify that vertical wall and door lines stay perfectly straight after AI rendering.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp13-cheat-symmetricalshot',
    keywords: ['/SYMMETRICALSHOT', 'symmetricalshot', 'simetris', 'centering', 'arsitektur'],
  },
  {
    code: '/24MMWIDE',
    slug: '24mmwide',
    group: 'camera-angle',
    title: 'Sudut Lebar Lensa 24mm (Environmental Wide)',
    titleEn: '24mm Wide-Angle Environmental Perspective',
    summary:
      'Memperluas bingkai foto agar subjek dan cerita lingkungan sekitarnya tampil utuh layaknya jepretan lensa dokumenter 24mm.',
    summaryEn:
      'Expands the field of view to show both your subject and rich surrounding environment like a 24mm documentary lens.',
    shortPrompt:
      'Perluas bidang pandang foto unggahan saya seperti dipotret menggunakan lensa wide 24mm dokumenter sehingga subjek dan lingkungan sekitarnya terlihat utuh. Tempatkan wajah subjek di zona aman tengah agar tidak tertarik distorsi pinggir.',
    shortPromptEn:
      'Expand my uploaded photo into a 24mm full-frame documentary wide-angle environmental shot showing both the subject and surrounding space seamlessly. Keep the subject’s face in the center safe zone to prevent wide-angle edge distortion.',
    howToUse:
      'Unggah 1 foto subjek jelas → tempel instruksi singkat ini → jelaskan suasana ruang sekitar yang ingin diperluas.',
    howToUseEn:
      'Upload 1 clear subject photo → paste this short instruction → describe the surrounding environment you want extended.',
    photoRequirements:
      '1 foto subjek jelas dengan pencahayaan alami yang konsisten agar perluasan latar terlihat menyatu.',
    photoRequirementsEn:
      '1 clear subject photo in consistent lighting so the expanded background blends seamlessly.',
    exampleInput:
      'Latar: bengkel kerja kreatif dengan rak buku, jendela luas, dan meja kayu panjang.',
    exampleInputEn:
      'Setting: creative studio workshop with bookshelves, wide windows, and wooden workbench.',
    caution:
      'Jangan letakkan wajah tepat di sudut paling pinggir frame karena perspektif 24mm bisa meregangkan tepi.',
    cautionEn:
      'Keep faces away from extreme frame edges to avoid natural 24mm wide-angle edge stretching.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp13-cheat-24mmwide',
    keywords: ['/24MMWIDE', '24mmwide', '24mm', 'wide angle', 'lensa lebar'],
  },
  {
    code: '/XRAY',
    slug: 'xray',
    group: 'visual-style',
    title: 'Gaya Visual X-Ray Artistik & Transparan',
    titleEn: 'Artistic Translucent X-Ray Visual Style',
    summary:
      'Mengolah foto objek, gadget, bunga, atau konsep kreatif menjadi tampilan tembus pandang bergaya X-Ray artistik futuristis.',
    summaryEn:
      'Transforms an object, gadget, floral subject, or creative concept into a translucent artistic X-ray visualization.',
    shortPrompt:
      'Ubah foto objek yang saya unggah menjadi karya seni visual X-Ray transparan futuristis dengan garis struktur bercahaya cyan-biru tajam di atas latar gelap bersih. Pertahankan siluet asli objek; ini efek artistik konseptual (bukan medis).',
    shortPromptEn:
      'Transform my uploaded object photo into a futuristic translucent X-ray art piece with crisp glowing cyan-blue internal contours on a clean dark backdrop. Preserve the exact outer silhouette; keep it strictly artistic (not a medical scan).',
    howToUse:
      'Unggah 1 foto objek bersiluet jelas (gadget, sepatu, bunga) → tempel instruksi singkat ini → sesuaikan warna cahaya bila perlu.',
    howToUseEn:
      'Upload 1 object photo with a crisp silhouette (gadget, sneaker, flower) → paste this short instruction → optionally adjust glow color.',
    photoRequirements:
      '1 foto objek dengan siluet tegas dan kontras jelas terhadap latar belakang.',
    photoRequirementsEn:
      '1 object photo with a crisp silhouette clearly separated from its background.',
    exampleInput:
      'Objek: kamera klasik atau sepatu lari; gaya cyan-biru neon di latar gelap bersih.',
    exampleInputEn:
      'Object: vintage camera or running sneaker; luminous cyan-blue glow on dark backdrop.',
    caution:
      'Ini adalah efek seni visual konseptual—BUKAN pemindaian medis atau diagram teknis akurat.',
    cautionEn:
      'This is a conceptual art effect—NOT a medical scan or an accurate engineering diagram.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp12-owner-xray',
    keywords: ['/XRAY', 'xray', 'x-ray', 'tembus pandang', 'futuristis'],
  },
  {
    code: '/HANDWRITER',
    slug: 'handwriter',
    group: 'visual-style',
    title: 'Visual Tulisan Tangan & Catatan Kertas Estetik',
    titleEn: 'Authentic Handwritten Note & Paper Visual',
    summary:
      'Menghasilkan gambar catatan tulisan tangan alami di atas kertas bertekstur atau buku jurnal untuk konten kutipan, surat, dan edukasi.',
    summaryEn:
      'Generates realistic handwritten notes on textured paper or journals for quotes, personal letters, and educational visuals.',
    shortPrompt:
      'Buatkan foto close-up catatan tulisan tangan natural menggunakan tinta pulpen biru rapi di atas kertas krem bertekstur dengan cahaya pagi lembut. Tulis teks persis tanpa salah eja: "[Tulis teks singkat Anda di sini]".',
    shortPromptEn:
      'Create a realistic close-up photo of neat natural handwriting in blue ink on textured warm cream paper with soft morning light. Render this exact text with 100% accurate spelling: "[Write your short text here]".',
    howToUse:
      'Tidak wajib unggah foto → salin instruksi singkat ini → ganti bagian dalam tanda kutip dengan kalimat singkat (maks 15 kata).',
    howToUseEn:
      'No photo needed → copy this short instruction → replace the quoted text with your short sentence (under 15 words).',
    photoRequirements:
      'Tidak wajib unggah foto; cukup siapkan teks singkat yang ejaannya sudah final.',
    photoRequirementsEn:
      'No photo upload required; simply prepare your final short text with verified spelling.',
    exampleInput:
      'Teks: "Mulai dari langkah kecil yang konsisten." Tinta pulpen gel biru di kertas krem.',
    exampleInputEn:
      'Text: "Start with small consistent steps." Blue gel-ink pen on warm cream paper.',
    caution:
      'AI gambar kadang salah mengeja teks panjang—jaga teks di bawah 15 kata dan periksa setiap huruf.',
    cautionEn:
      'Image AIs may misspell long copy—keep text under 15 words and inspect every letter carefully.',
    subcategoryId: 'generasi-gambar-ai',
    guideId: 'identitas-visual-dan-ilustrasi',
    promptId: 'mp13-cheat-handwriter',
    keywords: ['/HANDWRITER', 'handwriter', 'tulisan tangan', 'catatan', 'kaligrafi'],
  },
  {
    code: '/BLUEPRINT',
    slug: 'blueprint',
    group: 'visual-style',
    title: 'Foto ke Gambar Teknis Blueprint Arsitektur/Produk',
    titleEn: 'Photo to Technical Blueprint Drawing',
    summary:
      'Mengubah foto produk, mesin, atau bangunan menjadi gambar garis teknis bergaya cetak biru (blueprint) lengkap dengan garis ukur konseptual.',
    summaryEn:
      'Converts a product, machine, or building photo into a crisp white-line architectural or industrial blueprint.',
    shortPrompt:
      'Ubah foto objek/bangunan yang saya unggah menjadi ilustrasi teknis cetak biru (blueprint) bergaya garis putih tajam di atas grid biru tua klasik, lengkap dengan garis proyeksi rapi dan proporsi setia pada foto asli.',
    shortPromptEn:
      'Convert my uploaded object or building photo into a crisp white-line technical blueprint illustration on a classic navy engineering grid, keeping proportions faithful to the original photo.',
    howToUse:
      'Unggah 1 foto objek/bangunan bertepi tegas → tempel instruksi singkat ini → cek proporsi garis hasil akhirnya.',
    howToUseEn:
      'Upload 1 sharp photo of an object or building → paste this short instruction → inspect the rendered technical lines.',
    photoRequirements:
      '1 foto objek atau bangunan dengan bentuk garis yang jelas (tidak buram atau terlalu gelap).',
    photoRequirementsEn:
      '1 clear photo of a product or building with sharp structural edges.',
    exampleInput:
      'Objek: mesin espresso / rumah minimalis; gaya garis putih tajam di grid biru tua klasik.',
    exampleInputEn:
      'Object: espresso machine / minimalist house; crisp white CAD lines on classic navy grid.',
    caution:
      'Angka ukuran pada blueprint AI bersifat ilustratif; jangan jadikan acuan konstruksi atau manufaktur nyata.',
    cautionEn:
      'AI-generated dimension callouts are illustrative only; never use as real engineering or build specs.',
    subcategoryId: 'edit-photo',
    guideId: 'color-grading-potret-editorial',
    promptId: 'mp12-owner-blueprint',
    keywords: ['/BLUEPRINT', 'blueprint', 'cetak biru', 'teknis', 'sketsa'],
  },
  {
    code: '/360VIEW',
    slug: '360view',
    group: 'visual-style',
    title: 'Lembar Multi-Sudut 360° (Turnaround Sheet)',
    titleEn: '360° Multi-Angle Turnaround Sheet',
    summary:
      'Menghasilkan tampilan depan, serong 45°, samping, dan belakang secara konsisten dari satu foto produk atau karakter untuk katalog dan desain.',
    summaryEn:
      'Generates consistent front, 3/4, side, and back views from a single product or character reference.',
    shortPrompt:
      'Dari foto referensi yang saya unggah, buatkan lembar turnaround 4 sudut sejajar (depan 0°, serong 45°, samping 90°, belakang 180°) di latar studio netral bersih. Jaga warna, bentuk, dan material tetap konsisten tanpa mengarang logo baru di sisi belakang.',
    shortPromptEn:
      'From my uploaded reference photo, generate a clean 4-angle turnaround sheet (front 0°, 3/4 view 45°, side 90°, back 180°) on a neutral studio backdrop. Keep shape, color, and material identical across angles without inventing fake back labels.',
    howToUse:
      'Unggah 1 foto produk/karakter utuh → tempel instruksi singkat ini → periksa konsistensi warna dan sisi belakang.',
    howToUseEn:
      'Upload 1 full uncropped product or character photo → paste this short instruction → verify color consistency and rear details.',
    photoRequirements:
      '1 foto objek/produk utuh tanpa terpotong di latar belakang polos atau kontras jelas.',
    photoRequirementsEn:
      '1 full uncropped photo of the object/product against a clean background.',
    exampleInput:
      'Objek: botol tumbler warna ungu matte; latar studio abu-abu netral; 4 sudut sejajar.',
    exampleInputEn:
      'Object: matte violet insulated tumbler; neutral gray studio backdrop; 4 aligned angles.',
    caution:
      'Sisi belakang yang tidak ada di foto asli akan ditebak AI—periksa jangan sampai muncul logo atau teks keliru.',
    cautionEn:
      'Unseen angles like the rear side are inferred by AI—check carefully for invented logos or wrong text.',
    subcategoryId: 'generasi-gambar-ai',
    guideId: 'foto-produk-dan-komersial',
    promptId: 'mp13-cheat-360view',
    keywords: ['/360VIEW', '360view', '360', 'turnaround', 'multi sudut', 'multi angle'],
  },
  {
    code: '/UPSCALE',
    slug: 'upscale',
    group: 'restoration',
    title: 'Tajamkan & Tingkatkan Resolusi Foto (Upscale HD/4K)',
    titleEn: 'Sharpen & Upscale Low-Res Photo to HD/4K',
    summary:
      'Mempertajam foto buram, pecah, atau resolusi rendah menjadi bersih dan siap cetak/katalog sambil menjaga tekstur dan bentuk asli.',
    summaryEn:
      'Enhances blurry or low-resolution photos into sharp HD/4K quality while preserving original geometry and textures.',
    shortPrompt:
      'Tingkatkan resolusi dan ketajaman foto unggahan saya ke kualitas HD/4K yang bersih, hilangkan noise dan artefak kompresi, namun pertahankan 100% bentuk wajah, teks kemasan, dan tekstur bahan asli tanpa kesan kulit plastik.',
    shortPromptEn:
      'Upscale and sharpen my uploaded photo to crisp HD/4K quality, removing blur and compression artifacts while preserving 100% of original facial features, label text, and natural material textures without plastic smoothing.',
    howToUse:
      'Unggah foto buram/kecil Anda → tempel instruksi singkat ini → bandingkan detail wajah & tulisan dengan foto asli.',
    howToUseEn:
      'Upload your low-res or slightly blurry photo → paste this short instruction → compare fine details against the original.',
    photoRequirements:
      '1 foto asli (walaupun buram atau resolusi kecil); simpan salinan asli sebelum diolah.',
    photoRequirementsEn:
      '1 original photo (even blurry or low-res); always keep an untouched backup copy.',
    exampleInput:
      'Resolusi target: 4K siap katalog; jaga bentuk wajah, huruf kemasan, dan serat bahan asli.',
    exampleInputEn:
      'Target resolution: 4K catalog-ready; preserve facial likeness, packaging text, and real material grain.',
    caution:
      'Upscaler AI dapat merekonstruksi detail kecil yang berbeda dari asli, terutama pada tulisan mini dan wajah jauh.',
    cautionEn:
      'AI upscalers may reconstruct fine details inaccurately, especially tiny text or distant faces.',
    subcategoryId: 'upgrade-photo',
    guideId: 'restorasi-dan-colorize-foto',
    promptId: 'mp12-owner-upscale',
    keywords: ['/UPSCALE', 'upscale', '4k', 'hd', 'tajamkan', 'resolusi', 'upgrade photo'],
  },
  {
    code: '/RESTORE',
    slug: 'restore',
    group: 'restoration',
    title: 'Restorasi Foto Lama & Perbaiki Kerusakan Fisik',
    titleEn: 'Preservative Old Photo Restoration',
    summary:
      'Menghilangkan lipatan, goresan, bercak pudar, dan sobekan pada foto lama secara hati-hati tanpa mengubah wajah atau sejarah foto.',
    summaryEn:
      'Carefully removes creases, scratches, stains, and tears from old photos without altering faces or historical details.',
    shortPrompt:
      'Restorasi foto lama yang saya unggah secara konservatif: hilangkan lipatan, goresan, noda kekuningan, dan pudar tanpa mengubah identitas wajah, ekspresi, pakaian, atau latar sejarah aslinya.',
    shortPromptEn:
      'Conservatively restore my uploaded vintage photo: remove creases, scratches, stains, and fading while strictly preserving original facial likeness, expressions, clothing, and historical background.',
    howToUse:
      'Unggah hasil scan/foto datar foto lama → tempel instruksi singkat ini → simpan file asli sebagai arsip terpisah.',
    howToUseEn:
      'Upload a flat scan or glare-free photo of the old print → paste this short instruction → keep your original file archived.',
    photoRequirements:
      '1 hasil scan atau foto datar dari foto lama (hindari pantulan lampu flash saat memotret ulang).',
    photoRequirementsEn:
      '1 flat scan or glare-free re-photo of the damaged print (avoid harsh flash reflections).',
    exampleInput:
      'Kerusakan: lipatan tengah, bercak kekuningan, dan noise pudar; preservasi wajah 100%.',
    exampleInputEn:
      'Damage: center fold crease, yellow stains, and faded grain; strict 100% face preservation.',
    caution:
      'Area yang hilang total akan ditafsirkan AI—tandai hasil sebagai versi restorasi digital dan simpan file asli.',
    cautionEn:
      'Completely missing regions are inferred by AI—label outputs as digitally restored and archive the original.',
    subcategoryId: 'upgrade-photo',
    guideId: 'restorasi-dan-colorize-foto',
    promptId: 'mp12-owner-restore',
    keywords: ['/RESTORE', 'restore', 'restorasi', 'foto lama', 'rusak', 'upgrade photo'],
  },
  {
    code: '/COLORIZE',
    slug: 'colorize',
    group: 'restoration',
    title: 'Pewarnaan Foto Hitam Putih Konservatif (Colorize)',
    titleEn: 'Conservative Black & White Photo Colorization',
    summary:
      'Memberi warna natural yang sopan dan sesuai era pada foto hitam-putih atau sepia tanpa kesan warna mencolok berlebihan.',
    summaryEn:
      'Adds natural, period-appropriate color to black-and-white or sepia photographs without oversaturated neon tones.',
    shortPrompt:
      'Warnai foto hitam-putih/sepia unggahan saya secara natural dan konservatif sesuai era fotonya, dengan warna kulit realistis dan tone pakaian lembut tidak mencolok. Jaga 100% detail wajah dan struktur asli foto.',
    shortPromptEn:
      'Colorize my uploaded black-and-white or sepia photograph with natural, conservative period-accurate tones, realistic skin shades, and muted fabric colors while preserving 100% of original facial detail.',
    howToUse:
      'Unggah foto hitam-putih Anda → tempel instruksi singkat ini → sebutkan warna asli benda/seragam jika Anda mengetahuinya.',
    howToUseEn:
      'Upload your monochrome photo → paste this short instruction → mention any known real colors (e.g. uniform or car) if available.',
    photoRequirements:
      '1 foto hitam-putih atau sepia yang jelas; catat warna asli bila Anda tahu (mis. seragam, kendaraan).',
    photoRequirementsEn:
      '1 clear monochrome or sepia photo; note known real colors (e.g., uniform, clothing) if available.',
    exampleInput:
      'Era: 1970-an Indonesia; warna kulit natural hangat, pakaian katun warna lembut sesuai zaman.',
    exampleInputEn:
      'Era: 1970s archival portrait; natural warm skin tones and muted period-accurate fabrics.',
    caution:
      'Pewarnaan foto sejarah tanpa catatan warna asli merupakan interpretasi visual, bukan bukti warna historis.',
    cautionEn:
      'Colorizing historical photos without color records is a visual interpretation, not historical proof.',
    subcategoryId: 'upgrade-photo',
    guideId: 'restorasi-dan-colorize-foto',
    promptId: 'mp12-owner-colorize',
    keywords: ['/COLORIZE', 'colorize', 'hitam putih', 'warnai foto', 'sepia', 'upgrade photo'],
  },
];

export function findShortcutByPromptId(
  promptId: string
): CheatShortcutDefinition | undefined {
  return CHEAT_POINT_SHORTCUTS.find((item) => item.promptId === promptId);
}
