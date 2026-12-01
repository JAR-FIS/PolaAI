import type { AppLanguage } from '../types/playbook';

export interface VariablePlaceholderPair {
  id: string;
  en: string;
  labelEn?: string;
}

/**
 * Curated exact domain-specific placeholder hints (NEVER pre-filled as input value)
 * covering core PolaAI baseline + v1.2 + v1.3 variables.
 */
const EXACT_VARIABLE_PLACEHOLDERS: Record<string, VariablePlaceholderPair> = {
  'AI Target': {
    id: 'Contoh: Google Gemini, ChatGPT, atau Claude',
    en: 'e.g., Google Gemini, ChatGPT, or Claude',
    labelEn: 'Target AI Tool',
  },
  'Actual Behavior': {
    id: 'Contoh: Tombol simpan berputar terus dan muncul error 500 di console',
    en: 'e.g., Save button spins indefinitely and logs a 500 error in console',
    labelEn: 'Actual Behavior',
  },
  'Expected Behavior': {
    id: 'Contoh: Data tersimpan ke database dan menampilkan notifikasi berhasil',
    en: 'e.g., Record saves cleanly and displays a confirmation toast',
    labelEn: 'Expected Behavior',
  },
  Aksi: {
    id: 'Contoh: Melompat menangkap bola basket di udara',
    en: 'e.g., Jumping mid-air to catch a basketball',
    labelEn: 'Action',
  },
  'Aksi Utama': {
    id: 'Contoh: Menuang espresso panas ke gelas berisi es batu',
    en: 'e.g., Pouring hot espresso over crystal ice cubes',
    labelEn: 'Primary Action',
  },
  Aktivitas: {
    id: 'Contoh: Rapat evaluasi mingguan tim operasional dan rekap penjualan',
    en: 'e.g., Weekly operations review and sales recap meeting',
    labelEn: 'Activity',
  },
  'Aktivitas Bisnis': {
    id: 'Contoh: Produksi dan penjualan kopi botol serta katering kantor',
    en: 'e.g., Bottled coffee production and office catering services',
    labelEn: 'Business Activity',
  },
  'Alat Kerja': {
    id: 'Contoh: Google Sheets, WhatsApp Business, dan Google Drive',
    en: 'e.g., Google Sheets, WhatsApp Business, and Google Drive',
    labelEn: 'Work Tools',
  },
  'Alokasi Waktu': {
    id: 'Contoh: 2 x 45 menit (1 pertemuan tatap muka)',
    en: 'e.g., 2 x 45 minutes (1 classroom session)',
    labelEn: 'Time Allocation',
  },
  'Alur Data Aktual': {
    id: 'Contoh: Formulir daftar → simpan email & nama → kirim ringkasan via email',
    en: 'e.g., Signup form -> store name & email -> send confirmation email',
    labelEn: 'Actual Data Flow',
  },
  'Alur Utama': {
    id: 'Contoh: Input transaksi → validasi stok → cetak struk otomatis',
    en: 'e.g., Enter transaction -> validate stock -> print receipt automatically',
    labelEn: 'Core Workflow',
  },
  'Aplikasi / Media': {
    id: 'Contoh: Katalog GoFood, GrabFood, dan Instagram Feed',
    en: 'e.g., Food delivery catalog and Instagram Feed',
    labelEn: 'App / Channel',
  },
  'Aplikasi Editing': {
    id: 'Contoh: AI Photo Editor berbasis unggahan foto (ChatGPT / Gemini)',
    en: 'e.g., Upload-based AI Photo Editor (ChatGPT / Gemini)',
    labelEn: 'Editing Tool',
  },
  'Arah Cahaya': {
    id: 'Contoh: Cahaya jendela alami lembut dari sisi kiri 45 derajat',
    en: 'e.g., Soft natural window light from 45 degrees left',
    labelEn: 'Light Direction',
  },
  'Area Interior': {
    id: 'Contoh: Ruang tamu minimalis seluas 24 m2 dengan jendela taman',
    en: 'e.g., 24 sqm minimalist living room facing a garden window',
    labelEn: 'Interior Area',
  },
  'Area Paling Rawan': {
    id: 'Contoh: Wajah subjek, jari tangan, dan tulisan kecil di label produk',
    en: 'e.g., Subject face, fingers, and small text on product labels',
    labelEn: 'Most Sensitive Areas',
  },
  'Artefak yang Ditemukan': {
    id: 'Contoh: Garis lipatan kertas, bercak jamur pudar, dan noise kasar',
    en: 'e.g., Paper crease lines, faded stains, and heavy film grain noise',
    labelEn: 'Detected Artifacts',
  },
  Aset: {
    id: 'Contoh: Foto produk resolusi tinggi, file logo PNG transparan, palet warna',
    en: 'e.g., High-res product photo, transparent PNG logo, brand palette',
    labelEn: 'Assets',
  },
  'Aset Produk': {
    id: 'Contoh: Foto kemasan depan-belakang tanpa latar & spesifikasi bahan',
    en: 'e.g., Front-and-back packaging photos and ingredient list',
    labelEn: 'Product Assets',
  },
  'Asumsi Bisnis': {
    id: 'Contoh: Harga jual Rp 35.000/unit, pertumbuhan 10% per bulan',
    en: 'e.g., Unit price $12, projected 10% monthly growth',
    labelEn: 'Business Assumptions',
  },
  'Asumsi Pertumbuhan': {
    id: 'Contoh: Penambahan 25 pelanggan baru per bulan dengan retensi 75%',
    en: 'e.g., 25 new customers per month with 75% retention rate',
    labelEn: 'Growth Assumptions',
  },
  'Asumsi Utama': {
    id: 'Contoh: Jam operasional 10 jam/hari, 26 hari kerja per bulan',
    en: 'e.g., 10 operating hours/day, 26 working days/month',
    labelEn: 'Key Assumptions',
  },
  'Atribut Terverifikasi': {
    id: 'Contoh: Bahan katun 100%, jahitan ganda, garansi tukar ukuran 7 hari',
    en: 'e.g., 100% cotton fabric, double stitching, 7-day size exchange',
    labelEn: 'Verified Attributes',
  },
  'Aturan Akses': {
    id: 'Contoh: Admin penuh, Staff hanya input data, Viewer hanya baca laporan',
    en: 'e.g., Admin full access, Staff data entry only, Viewer read-only',
    labelEn: 'Access Rules',
  },
  'Aturan Data': {
    id: 'Contoh: Jangan tampilkan nomor HP/NIK mentah; simpan log 90 hari',
    en: 'e.g., Mask personal phone/ID numbers; retain audit logs for 90 days',
    labelEn: 'Data Rules',
  },
  'Aturan Password': {
    id: 'Contoh: Minimal 10 karakter, huruf besar, angka, dan simbol',
    en: 'e.g., Minimum 10 characters with uppercase, number, and symbol',
    labelEn: 'Password Rules',
  },
  'Aturan Reset': {
    id: 'Contoh: Reset nomor urut otomatis ke 001 setiap awal tahun kalender',
    en: 'e.g., Reset sequence number automatically to 001 each new year',
    labelEn: 'Reset Rule',
  },
  Audiens: {
    id: 'Contoh: Pemilik UMKM kuliner dan pekerja muda usia 25–45 tahun',
    en: 'e.g., Small business owners and young professionals aged 25–45',
    labelEn: 'Audience',
  },
  'Audiens Presentasi': {
    id: 'Contoh: Tim manajemen, calon mitra distribusi, atau investor tahap awal',
    en: 'e.g., Executive management, distribution partners, or seed investors',
    labelEn: 'Presentation Audience',
  },
  'Auth/Role': {
    id: 'Contoh: Login email + role Owner, Admin Operasional, dan Kasir',
    en: 'e.g., Email login with Owner, Operations Admin, and Cashier roles',
    labelEn: 'Auth & Roles',
  },
  'Bagian Tidak Pasti': {
    id: 'Contoh: Warna asli baju di foto hitam-putih tahun 1980-an',
    en: 'e.g., Original clothing color in an archival 1980s black-and-white photo',
    labelEn: 'Uncertain Areas',
  },
  'Bagian yang Bermasalah': {
    id: 'Contoh: Halaman checkout lambat saat pilih kurir dan total ongkir tidak muncul',
    en: 'e.g., Checkout page stalls when selecting courier and shipping total stays blank',
    labelEn: 'Problem Area',
  },
  'Bahan Referensi': {
    id: 'Contoh: 1 foto produk tampak depan + panduan warna brand',
    en: 'e.g., 1 front-facing product photo + brand color guide',
    labelEn: 'Reference Materials',
  },
  'Bahan dan Harga': {
    id: 'Contoh: Biji kopi Rp 180.000/kg, susu segar Rp 22.000/L, botol Rp 1.500/pcs',
    en: 'e.g., Coffee beans $14/kg, fresh milk $2/L, glass bottle $0.25/pc',
    labelEn: 'Ingredients & Prices',
  },
  Bahasa: {
    id: 'Contoh: Bahasa Indonesia santai namun tetap sopan dan jelas',
    en: 'e.g., Clear, friendly conversational English',
    labelEn: 'Language',
  },
  'Bank/Rekening Disamarkan': {
    id: 'Contoh: Bank Syariah Indonesia (BSI) a.n. PT Nusantara (disamarkan)',
    en: 'e.g., Local Business Bank — Account masked (****80506)',
    labelEn: 'Masked Bank Details',
  },
  'Basis Akuntansi': {
    id: 'Contoh: Cash basis sederhana untuk UMKM (atau Accrual basis)',
    en: 'e.g., Simple cash basis for small business (or Accrual basis)',
    labelEn: 'Accounting Basis',
  },
  'Batas Anggaran': {
    id: 'Contoh: Maksimal Rp 5.000.000 per bulan untuk iklan dan produksi konten',
    en: 'e.g., Maximum $500 per month for ads and content production',
    labelEn: 'Budget Limit',
  },
  'Batas Edit': {
    id: 'Contoh: Jangan ubah bentuk wajah, warna kulit asli, dan posisi tangan',
    en: 'e.g., Do not alter facial geometry, natural skin tone, or hand pose',
    labelEn: 'Editing Boundaries',
  },
  'Batas Insentif': {
    id: 'Contoh: Maksimal diskon 15% atau voucher Rp 25.000 per pelanggan baru',
    en: 'e.g., Max 15% discount or $5 voucher per referred customer',
    labelEn: 'Incentive Limit',
  },
  'Batas Karakter': {
    id: 'Contoh: Maksimal 120 karakter agar tidak terpotong di layar ponsel',
    en: 'e.g., Maximum 120 characters to avoid truncation on mobile',
    labelEn: 'Character Limit',
  },
  'Batas Kata': {
    id: 'Contoh: Maksimal 80 kata, 2 paragraf pendek siap baca',
    en: 'e.g., Maximum 80 words across 2 short readable paragraphs',
    labelEn: 'Word Limit',
  },
  'Batas Modal': {
    id: 'Contoh: Modal awal Rp 25.000.000 termasuk stok perdana dan peralatan',
    en: 'e.g., Initial capital $3,000 including first inventory and equipment',
    labelEn: 'Capital Limit',
  },
  'Batas Panjang': {
    id: 'Contoh: 1 halaman ringkas atau maksimal 5 poin utama',
    en: 'e.g., 1 concise page or maximum 5 core bullet points',
    labelEn: 'Length Limit',
  },
  'Batas Perubahan': {
    id: 'Contoh: Pertahankan wajah asli 100%, ubah hanya latar dan pencahayaan',
    en: 'e.g., Preserve original face 100%, change only background and lighting',
    labelEn: 'Change Boundaries',
  },
  'Batas yang Tak Bisa Ditawar': {
    id: 'Contoh: Margin bersih minimal 20% dan termin pembayaran maksimal 14 hari',
    en: 'e.g., Minimum 20% net margin and maximum 14-day payment term',
    labelEn: 'Non-Negotiable Limits',
  },
  'Batasan & Constraint': {
    id: 'Contoh: Tanpa backend berbayar, ringan dibuka di HP Android kelas menengah',
    en: 'e.g., Zero paid backend, fast loading on mid-range mobile browsers',
    labelEn: 'Constraints',
  },
  'Batasan Komunikasi': {
    id: 'Contoh: Hindari janji garansi waktu pasti sebelum cek stok gudang',
    en: 'e.g., Avoid promising fixed delivery dates before verifying inventory',
    labelEn: 'Communication Guardrails',
  },
  'Batasan Mutu': {
    id: 'Contoh: Resolusi minimal 1080p, teks kontras tinggi, tanpa watermark',
    en: 'e.g., Minimum 1080p resolution, high-contrast text, no watermarks',
    labelEn: 'Quality Standards',
  },
  'Batasan Simbol': {
    id: 'Contoh: Tanpa ikon pasaran, tetap terbaca jelas pada ukuran 24x24px',
    en: 'e.g., No generic clipart, stays legible at 24x24px favicon size',
    labelEn: 'Symbol Constraints',
  },
  'Bidang Usaha': {
    id: 'Contoh: Kuliner kopi lokal & camilan sehat rumahan',
    en: 'e.g., Local specialty coffee & healthy homemade snacks',
    labelEn: 'Business Field',
  },
  Brand: {
    id: 'Contoh: Kedai Kopi Nusantara',
    en: 'e.g., Nusantara Coffee Roasters',
    labelEn: 'Brand',
  },
  'Brand Voice': {
    id: 'Contoh: Ramah, jujur, informatif, tidak menggurui',
    en: 'e.g., Warm, honest, practical, never pushy',
    labelEn: 'Brand Voice',
  },
  'Brand/Produk': {
    id: 'Contoh: Serum Wajah Luminara / Aplikasi Kasir Rapi',
    en: 'e.g., Luminara Face Serum / Rapi POS App',
    labelEn: 'Brand / Product',
  },
  CTA: {
    id: 'Contoh: Simpan postingan ini & klik link di bio untuk coba gratis',
    en: 'e.g., Save this post & tap the link in bio to start your free trial',
    labelEn: 'Call to Action (CTA)',
  },
  Channel: {
    id: 'Contoh: Instagram Reels, TikTok, dan WhatsApp Broadcast',
    en: 'e.g., Instagram Reels, TikTok, and WhatsApp Broadcast',
    labelEn: 'Channel',
  },
  'Coding Agent': {
    id: 'Contoh: Cursor, Claude Code, atau Google AI Studio Build',
    en: 'e.g., Cursor, Claude Code, or Google AI Studio Build',
    labelEn: 'Coding Agent',
  },
  Durasi: {
    id: 'Contoh: 30 detik (atau 45 detik untuk video penjelasan fitur)',
    en: 'e.g., 30 seconds (or 45 seconds for feature explainer)',
    labelEn: 'Duration',
  },
  'Durasi Video': {
    id: 'Contoh: 20 detik vertikal 9:16',
    en: 'e.g., 20 seconds vertical 9:16',
    labelEn: 'Video Duration',
  },
  'Durasi Jingle': {
    id: 'Contoh: 20 detik (termasuk 5 detik penutup tagline)',
    en: 'e.g., 20 seconds (including 5-second tagline stinger)',
    labelEn: 'Jingle Duration',
  },
  'Excel atau Google Sheets': {
    id: 'Contoh: Google Sheets (akses tim cloud) atau Microsoft Excel 365',
    en: 'e.g., Google Sheets (team cloud) or Microsoft Excel 365',
    labelEn: 'Excel or Google Sheets',
  },
  'Fitur & Ruang Lingkup': {
    id: 'Contoh: Pencatatan iuran warga, bukti bayar otomatis, dan rekap bulanan',
    en: 'e.g., Member dues tracking, automatic receipts, and monthly summary',
    labelEn: 'Features & Scope',
  },
  'Foto Asli': {
    id: 'Contoh: Foto potret pribadi diambil di luar ruangan sore hari',
    en: 'e.g., Personal portrait photo taken outdoors in late afternoon',
    labelEn: 'Original Photo',
  },
  'Foto Produk': {
    id: 'Contoh: Foto botol kopi dingin di meja kayu berlatar polos',
    en: 'e.g., Cold brew bottle photo on a wooden table against plain wall',
    labelEn: 'Product Photo',
  },
  'Foto Subjek': {
    id: 'Contoh: Foto setengah badan menghadap kamera dengan cahaya cukup',
    en: 'e.g., Half-body portrait facing camera in even lighting',
    labelEn: 'Subject Photo',
  },
  'Foto Unggahan': {
    id: 'Contoh: 1 foto jelas resolusi HD yang diunggah bersama prompt ini',
    en: 'e.g., 1 clear HD photo uploaded alongside this prompt',
    labelEn: 'Uploaded Photo',
  },
  'Gaya Bahasa': {
    id: 'Contoh: Santai, hangat, mudah dipahami pemula tanpa istilah rumit',
    en: 'e.g., Friendly, warm, beginner-friendly without jargon',
    labelEn: 'Tone of Voice',
  },
  'Gaya Visual': {
    id: 'Contoh: Bersih modern dengan tipografi tegas dan aksen warna brand',
    en: 'e.g., Clean modern style with bold typography and brand accent colors',
    labelEn: 'Visual Style',
  },
  'Gaya Warna': {
    id: 'Contoh: Hangat natural dengan warna kulit realistis dan kontras lembut',
    en: 'e.g., Natural warm tones with realistic skin tone and soft contrast',
    labelEn: 'Color Style',
  },
  'HPP Per Unit': {
    id: 'Contoh: Rp 14.500 per kemasan (bahan baku + botol + stiker)',
    en: 'e.g., $4.20 per unit (ingredients + bottle + label)',
    labelEn: 'COGS per Unit',
  },
  'Harga Produk': {
    id: 'Contoh: Rp 89.000 (harga promo peluncuran Rp 69.000)',
    en: 'e.g., $29 (launch promo price $22)',
    labelEn: 'Product Price',
  },
  Hook: {
    id: 'Contoh: Kenapa 80% konten promo UMKM dilewati dalam 2 detik pertama?',
    en: 'e.g., Why do 80% of small-business promo clips get skipped in 2 seconds?',
    labelEn: 'Opening Hook',
  },
  'Identitas Visual': {
    id: 'Contoh: Latar putih bersih, aksen ungu #7C3AED, font sans-serif tebal',
    en: 'e.g., Clean white backdrop, violet accent #7C3AED, bold sans-serif',
    labelEn: 'Visual Identity',
  },
  Industri: {
    id: 'Contoh: Kuliner F&B, fashion lokal, edukasi online, atau jasa desain',
    en: 'e.g., Food & Beverage, local apparel, online education, or design studio',
    labelEn: 'Industry',
  },
  'Jenis Aplikasi': {
    id: 'Contoh: Aplikasi pencatatan iuran warga berbasis web',
    en: 'e.g., Web-based neighborhood dues & finance tracker',
    labelEn: 'Application Type',
  },
  'Jenis Bisnis': {
    id: 'Contoh: Kedai kopi specialty & katering acara kantor',
    en: 'e.g., Specialty coffee shop & office event catering',
    labelEn: 'Business Type',
  },
  'Jenis Produk': {
    id: 'Contoh: Minuman kopi cold brew kemasan botol kaca 250ml',
    en: 'e.g., 250ml glass-bottled cold brew coffee',
    labelEn: 'Product Type',
  },
  'Jenis Usaha': {
    id: 'Contoh: Toko roti rumahan & pesan antar kue harian',
    en: 'e.g., Home bakery & daily pastry delivery',
    labelEn: 'Business Category',
  },
  'Jenjang & Kelas': {
    id: 'Contoh: SMP Fase D — Kelas VIII (Kurikulum Merdeka)',
    en: 'e.g., Middle School Grade 8',
    labelEn: 'Education Level & Grade',
  },
  'Jenjang & Mapel': {
    id: 'Contoh: SMA Kelas X — Ilmu Pengetahuan Alam (IPA)',
    en: 'e.g., High School Grade 10 — Natural Science',
    labelEn: 'Grade & Subject',
  },
  'Jumlah Part': {
    id: 'Contoh: 3 Part berseri (masing-masing 25 detik)',
    en: 'e.g., 3-part series (25 seconds each)',
    labelEn: 'Number of Parts',
  },
  'Jumlah Slide': {
    id: 'Contoh: 7 slide (1 cover, 5 isi ringkas, 1 penutup CTA)',
    en: 'e.g., 7 slides (1 cover, 5 key points, 1 CTA closing)',
    labelEn: 'Slide Count',
  },
  'KPI Utama': {
    id: 'Contoh: Tingkat klik (CTR) > 3%, jumlah simpan, dan pesan masuk WA',
    en: 'e.g., Click-through rate > 3%, post saves, and inbound inquiries',
    labelEn: 'Primary KPI',
  },
  'Latar Tempat': {
    id: 'Contoh: Meja kafe kayu hangat di dekat jendela pagi hari',
    en: 'e.g., Warm wooden cafe table beside a morning window',
    labelEn: 'Scene Location',
  },
  Lighting: {
    id: 'Contoh: Cahaya sore golden hour lembut dari samping',
    en: 'e.g., Soft golden hour side lighting',
    labelEn: 'Lighting',
  },
  'Lokasi Adegan': {
    id: 'Contoh: Permukaan batu alam gelap dengan cahaya matahari sore',
    en: 'e.g., Dark natural stone surface lit by warm late-afternoon sun',
    labelEn: 'Scene Setting',
  },
  'Masalah Pengguna': {
    id: 'Contoh: Rekap penjualan antar cabang masih manual dan sering selisih',
    en: 'e.g., Daily sales tracking across branches is manual and error-prone',
    labelEn: 'User Pain Point',
  },
  'Masalah Utama': {
    id: 'Contoh: Waktu kerja habis untuk menyusun laporan berulang tiap minggu',
    en: 'e.g., Hours wasted every week assembling repetitive manual reports',
    labelEn: 'Core Problem',
  },
  'Mata Pelajaran': {
    id: 'Contoh: Matematika / IPA / Bahasa Indonesia',
    en: 'e.g., Mathematics / Science / Literature',
    labelEn: 'Subject',
  },
  'Mood & Pencahayaan': {
    id: 'Contoh: Hangat sinematik, cahaya tepi keemasan, bayangan lembut',
    en: 'e.g., Warm cinematic mood, golden rim light, soft shadows',
    labelEn: 'Mood & Lighting',
  },
  'Nama Aplikasi': {
    id: 'Contoh: KasirRapi / CatatIuran Warga',
    en: 'e.g., RapiPOS / DuesTracker Web',
    labelEn: 'App Name',
  },
  'Nama Bisnis / Proyek': {
    id: 'Contoh: Kedai Kopi Nusantara — Aplikasi Kasir & Stok',
    en: 'e.g., Nusantara Coffee — POS & Inventory System',
    labelEn: 'Business / Project Name',
  },
  'Nama Brand': {
    id: 'Contoh: Kedai Kopi Nusantara',
    en: 'e.g., Nusantara Coffee',
    labelEn: 'Brand Name',
  },
  'Nama Perusahaan': {
    id: 'Contoh: PT Karya Mandiri Nusantara',
    en: 'e.g., Nusantara Craft Studio Ltd.',
    labelEn: 'Company Name',
  },
  'Nama Produk': {
    id: 'Contoh: Kopi Susu Gula Aren 500ml / Kelas Excel UMKM',
    en: 'e.g., Artisanal Cold Brew 500ml / Practical Spreadsheet Kit',
    labelEn: 'Product Name',
  },
  'Objek': {
    id: 'Contoh: Gelas kaca bening, bingkai jendela kafe, atau lengkungan dedaunan',
    en: 'e.g., Clear glass cup, cafe window frame, or foreground foliage arch',
    labelEn: 'Foreground Object',
  },
  'Palet Warna': {
    id: 'Contoh: Putih bersih, ungu royal #7C3AED, dan abu-abu lembut',
    en: 'e.g., Clean white, royal violet #7C3AED, and soft slate gray',
    labelEn: 'Color Palette',
  },
  'Pesan Utama': {
    id: 'Contoh: Hemat 3 jam kerja setiap hari tanpa perlu rumus rumit',
    en: 'e.g., Save 3 hours every day without complicated manual formulas',
    labelEn: 'Core Message',
  },
  Platform: {
    id: 'Contoh: Instagram, TikTok, YouTube Shorts, atau LinkedIn',
    en: 'e.g., Instagram, TikTok, YouTube Shorts, or LinkedIn',
    labelEn: 'Platform',
  },
  'Platform Target': {
    id: 'Contoh: Instagram Reels 9:16 dan TikTok',
    en: 'e.g., Instagram Reels 9:16 and TikTok',
    labelEn: 'Target Platform',
  },
  Rasio: {
    id: 'Contoh: 9:16 (vertikal), 4:5 (feed), atau 16:9 (YouTube/slide)',
    en: 'e.g., 9:16 (vertical), 4:5 (feed), or 16:9 (widescreen)',
    labelEn: 'Aspect Ratio',
  },
  'Resolusi Target': {
    id: 'Contoh: 4K tajam (3840x2160) siap cetak brosur & katalog web',
    en: 'e.g., Crisp 4K (3840x2160) ready for print brochures & web catalog',
    labelEn: 'Target Resolution',
  },
  Subjek: {
    id: 'Contoh: Pemilik kedai kopi sedang menyeduh kopi pour-over',
    en: 'e.g., Coffee shop owner brewing pour-over coffee',
    labelEn: 'Subject',
  },
  'Subjek Foto': {
    id: 'Contoh: Profesional muda mengenakan kemeja rapi di kantor modern',
    en: 'e.g., Young professional in smart-casual attire in a bright office',
    labelEn: 'Photo Subject',
  },
  'Sudut Kamera': {
    id: 'Contoh: Low-angle worm-eye view dari permukaan jalan melihat ke atas',
    en: 'e.g., Dramatic low-angle worm-eye view looking upward from ground level',
    labelEn: 'Camera Angle',
  },
  Tagline: {
    id: 'Contoh: Kerja Lebih Rapi, Hasil Lebih Cepat',
    en: 'e.g., Cleaner Workflows, Faster Results',
    labelEn: 'Tagline',
  },
  'Target Audiens': {
    id: 'Contoh: Pemilik UMKM usia 25–45 tahun yang aktif berjualan online',
    en: 'e.g., Small business owners aged 25–45 selling online',
    labelEn: 'Target Audience',
  },
  'Target Pasar': {
    id: 'Contoh: Pekerja kantoran & keluarga muda di kota besar Indonesia',
    en: 'e.g., Urban professionals & young families',
    labelEn: 'Target Market',
  },
  'Tempel Ringkasan NotebookLM': {
    id: 'Contoh: 1) Pisahkan kas pribadi & bisnis; 2) Sisihkan dana darurat 3 bulan',
    en: 'e.g., 1) Separate personal & business cash; 2) Keep a 3-month reserve',
    labelEn: 'Paste NotebookLM Summary',
  },
  'Teks Asli': {
    id: 'Contoh: Tempel paragraf, catatan rapat, atau naskah mentah Anda di sini',
    en: 'e.g., Paste your raw paragraph, meeting notes, or draft text here',
    labelEn: 'Source Text',
  },
  Tone: {
    id: 'Contoh: Profesional hangat, jelas, dan langsung ke inti solusi',
    en: 'e.g., Warm professional, clear, and solution-focused',
    labelEn: 'Tone',
  },
  Topik: {
    id: 'Contoh: Cara mengatur arus kas mingguan untuk usaha rumahan',
    en: 'e.g., How to manage weekly cash flow for a home-based business',
    labelEn: 'Topic',
  },
  'Topik Video': {
    id: 'Contoh: 3 kesalahan umum saat membuat konten promosi produk',
    en: 'e.g., 3 common mistakes when creating product promo videos',
    labelEn: 'Video Topic',
  },
  'Tujuan Bisnis': {
    id: 'Contoh: Meningkatkan konversi pesan WhatsApp sebesar 30% dalam 60 hari',
    en: 'e.g., Increase inbound customer inquiries by 30% within 60 days',
    labelEn: 'Business Goal',
  },
  'Tujuan Proyek': {
    id: 'Contoh: Membuat sistem pencatatan iuran warga otomatis dan transparan',
    en: 'e.g., Build an automated, transparent community dues tracker',
    labelEn: 'Project Goal',
  },
  'Tujuan Utama': {
    id: 'Contoh: Membuat grafik pemasukan dan pengeluaran bulanan otomatis',
    en: 'e.g., Automatically generate monthly income and expense charts',
    labelEn: 'Primary Goal',
  },
  'Warna Brand': {
    id: 'Contoh: Ungu Royal #7C3AED dan Putih Bersih #FFFFFF',
    en: 'e.g., Royal Violet #7C3AED and Crisp White #FFFFFF',
    labelEn: 'Brand Colors',
  },
  'Genre Musik': {
    id: 'Contoh: Pop, Akustik, Jazz, Electronic, atau genre pilihanmu',
    en: 'e.g., Pop, Acoustic, Jazz, Electronic, or your preferred genre',
    labelEn: 'Music Genre',
  },
  Instrumen: {
    id: 'Contoh: Gitar, Piano, Drum / Percussion',
    en: 'e.g., Guitar, Piano, Drums / Percussion',
    labelEn: 'Instruments',
  },
  'Mood Musik': {
    id: 'Contoh: Ceria, Hangat, Santai, atau Semangat',
    en: 'e.g., Cheerful, Warm, Relaxed, or Energetic',
    labelEn: 'Music Mood',
  },
  'Tagline Brand': {
    id: 'Contoh: Mulai harimu penuh rasa bersama Kopi Pagi',
    en: 'e.g., Start your morning right with Kopi Pagi',
    labelEn: 'Brand Tagline',
  },
  'Jenis Pekerjaan': {
    id: 'Contoh: Buat Desain Baru, Upgrade Desain Existing, atau Audit UI/UX',
    en: 'e.g., New Design, Upgrade Existing Design, or UI/UX Audit',
    labelEn: 'Work Type',
  },
  'Target Pengguna': {
    id: 'Contoh: Pemilik UMKM & admin operasional usia 25–45 tahun yang sering bekerja lewat HP',
    en: 'e.g., Small business owners & ops admins aged 25–45 working primarily on mobile',
    labelEn: 'Target Users',
  },
  'Gaya Desain': {
    id: 'Contoh: Bersih modern, lega, kontras jelas, dengan kartu bernuansa lembut',
    en: 'e.g., Clean modern, spacious, clear contrast, soft elevated cards',
    labelEn: 'Design Style',
  },
  'Target Perangkat': {
    id: 'Contoh: Responsif (HP & Desktop) atau Mobile-First',
    en: 'e.g., Responsive (Mobile & Desktop) or Mobile-First',
    labelEn: 'Target Device',
  },
  'Permasalahan Existing': {
    id: 'Contoh: Menu terlalu padat, tombol aksi utama tidak menonjol, dan sulit dibaca di layar HP',
    en: 'e.g., Crowded menus, unclear primary CTA, and cramped mobile tables',
    labelEn: 'Existing UI/UX Issues',
  },
  'Branding & Warna': {
    id: 'Contoh: Ungu Royal #7C3AED, putih bersih #FFFFFF, font Nunito, nuansa ramah & terpercaya',
    en: 'e.g., Royal Violet #7C3AED, crisp white #FFFFFF, Nunito font, friendly trustworthy tone',
    labelEn: 'Branding & Colors',
  },
  'Referensi UI': {
    id: 'Contoh: Gaya bersih ala Linear/Notion atau tangkapan layar tampilan saat ini (opsional)',
    en: 'e.g., Clean layout like Linear/Notion or screenshot of your current interface (optional)',
    labelEn: 'UI References',
  },
  'Hasil yang Diinginkan': {
    id: 'Contoh: Rencana layout lengkap, hierarki komponen, dan prompt siap tempel untuk Google Stitch / v0 / Lovable',
    en: 'e.g., Complete layout plan, component hierarchy, and copy-ready prompt for Google Stitch / v0 / Lovable',
    labelEn: 'Desired Output',
  },
  'jeda 0.5d': {
    id: 'Contoh: 0.5 detik jeda napas antar kalimat narasi',
    en: 'e.g., 0.5s breathing pause between voiceover sentences',
    labelEn: '0.5s Pause Marker',
  },
  'Nama Program': {
    id: 'Contoh: Kelas Praktik Keuangan UMKM atau Program Loyalitas Pelanggan',
    en: 'e.g., Small Business Finance Bootcamp or Customer Loyalty Program',
    labelEn: 'Program Name',
  },
  'Tempo BPM': {
    id: 'Contoh: 112 BPM (ritme ceria & mudah diingat untuk iklan 20 detik)',
    en: 'e.g., 112 BPM (upbeat, memorable tempo for a 20-second ad)',
    labelEn: 'Tempo (BPM)',
  },
  'Detail Objek': {
    id: 'Contoh: Tekstur kaca buram, tutup kayu natural, dan label emboss tipis',
    en: 'e.g., Frosted glass texture, natural wood cap, and subtle embossed label',
    labelEn: 'Object Details',
  },
  'Label Teknis': {
    id: 'Contoh: Diameter 85mm, daya 1200W, bahan baja tahan karat, garansi 2 tahun',
    en: 'e.g., 85mm diameter, 1200W power, stainless steel body, 2-year warranty',
    labelEn: 'Technical Callouts',
  },
  'Kebutuhan Cetak / Digital': {
    id: 'Contoh: Banner cetak A3 (300 DPI) dan versi katalog web 1080x1350px',
    en: 'e.g., A3 print poster (300 DPI) and 1080x1350px web catalog version',
    labelEn: 'Print / Digital Usage',
  },
  'Komponen Makanan': {
    id: 'Contoh: Roti brioche panggang, daging patty juicy, keju cheddar leleh, selada segar',
    en: 'e.g., Toasted brioche bun, juicy beef patty, melted cheddar, crisp lettuce',
    labelEn: 'Food Components',
  },
  'Tingkat Restorasi': {
    id: 'Contoh: Restorasi sedang — hapus goresan & jamur sambil menjaga tekstur film alami',
    en: 'e.g., Moderate restoration — remove scratches & stains while keeping natural grain',
    labelEn: 'Restoration Level',
  },
  'Detail yang Harus Dijaga': {
    id: 'Contoh: Struktur wajah asli, ekspresi mata, tanda lahir, dan motif batik pada baju',
    en: 'e.g., Original facial geometry, eye expression, birthmark, and shirt pattern',
    labelEn: 'Details to Preserve',
  },
  'Tingkat Realisme': {
    id: 'Contoh: Fotorealistis tinggi dengan tekstur kulit alami tanpa kesan plastik',
    en: 'e.g., High photorealism with natural skin pores and zero plastic smoothing',
    labelEn: 'Realism Level',
  },
  'Dunia Cerita': {
    id: 'Contoh: Kota pelabuhan Nusantara tahun 1960-an saat senja berkabut tipis',
    en: 'e.g., 1960s coastal harbor town at dusk with light ocean mist',
    labelEn: 'Story World',
  },
  'Level Augmentasi': {
    id: 'Contoh: Halus — tambahkan pencahayaan holografik ringan tanpa mengubah wajah asli',
    en: 'e.g., Subtle — add soft holographic accents without altering original facial features',
    labelEn: 'Augmentation Level',
  },
  'Usia Per Tahap': {
    id: 'Contoh: Usia 6 tahun (SD), 22 tahun (wisuda), dan 45 tahun (profesional matang)',
    en: 'e.g., Age 6 (childhood), age 22 (graduation), and age 45 (mid-career)',
    labelEn: 'Age per Stage',
  },
  Positioning: {
    id: 'Contoh: Kopi rumahan rasa kafe dengan harga terjangkau untuk pekerja harian',
    en: 'e.g., Cafe-grade home coffee at an everyday affordable price for busy professionals',
    labelEn: 'Brand Positioning',
  },
  'Kebutuhan Media': {
    id: 'Contoh: Avatar profil 1:1, header website, dan stiker kemasan cetak',
    en: 'e.g., 1:1 profile avatar, website header, and printed packaging sticker',
    labelEn: 'Media Usage',
  },
  'Tekstur Media': {
    id: 'Contoh: Kertas cat air cold-press bertekstur halus dengan goresan kuas tipis',
    en: 'e.g., Fine cold-press watercolor paper grain with subtle brush texture',
    labelEn: 'Surface Texture',
  },
  'World Premise': {
    id: 'Contoh: Perpustakaan terapung di atas awan tempat buku menyimpan kenangan suara',
    en: 'e.g., Floating cloud-top library where books store spoken memories',
    labelEn: 'World Premise',
  },
  'Elemen Fantasi': {
    id: 'Contoh: Lentera kristal melayang, jembatan akar bercahaya, dan kabut keemasan',
    en: 'e.g., Floating crystal lanterns, glowing root bridges, and golden mist',
    labelEn: 'Fantasy Elements',
  },
  'Objek Futuristis': {
    id: 'Contoh: Panel antarmuka kaca transparan dan transportasi rel magnetik bersih',
    en: 'e.g., Transparent glass HUD panels and sleek clean maglev transit',
    labelEn: 'Futuristic Elements',
  },
  'Tipe Pendekatan': {
    id: 'Contoh: Storytelling masalah-solusi ringan tanpa nada hard-selling',
    en: 'e.g., Relatable problem-solution storytelling without aggressive hard-selling',
    labelEn: 'Approach Type',
  },
  'Kondisi Sebelum': {
    id: 'Contoh: Admin mencatat pesanan dari 3 aplikasi secara manual di buku tulis dan sering salah kirim',
    en: 'e.g., Staff logged orders from 3 channels manually in notebooks, causing frequent shipping mix-ups',
    labelEn: 'Before Condition',
  },
  'Langkah Utama': {
    id: 'Contoh: 1) Catat semua transaksi di satu form, 2) Pisahkan stok masuk/keluar, 3) Cek rekap tiap malam',
    en: 'e.g., 1) Log orders in one sheet, 2) Separate stock in/out, 3) Run nightly reconciliation',
    labelEn: 'Key Steps',
  },
  'Proses Saat Ini': {
    id: 'Contoh: Pelanggan kirim pesan WhatsApp → admin balas manual → cek stok di catatan terpisah',
    en: 'e.g., Customer sends WhatsApp message -> admin replies manually -> checks stock in separate notes',
    labelEn: 'Current Process',
  },
  'Tahap Usaha': {
    id: 'Contoh: Tahap awal (operasi 1 tahun, 3 karyawan, penjualan stabil di 1 kota)',
    en: 'e.g., Early stage (1 year operating, 3 staff, steady local sales)',
    labelEn: 'Business Stage',
  },
  'Informasi Yang Belum Pasti': {
    id: 'Contoh: Biaya iklan kompetitor dan persentase pelanggan yang kembali beli di bulan ke-3',
    en: 'e.g., Competitor ad spend and exact 90-day customer repeat rate',
    labelEn: 'Uncertain Information',
  },
  'Ide Bisnis': {
    id: 'Contoh: Langganan katering makan siang sehat mingguan untuk pekerja kantor',
    en: 'e.g., Weekly healthy office lunch box subscription for busy professionals',
    labelEn: 'Business Idea',
  },
  'Bisnis Saat Ini': {
    id: 'Contoh: Toko kue rumahan dengan 40 pesanan per minggu lewat WhatsApp dan Instagram',
    en: 'e.g., Home bakery handling 40 weekly orders via WhatsApp and Instagram',
    labelEn: 'Current Business',
  },
  'Caption Referensi': {
    id: 'Contoh: Tempel 1–2 contoh caption lama brand Anda agar gaya bahasanya tetap konsisten',
    en: 'e.g., Paste 1–2 of your brand’s past captions to preserve consistent voice',
    labelEn: 'Reference Captions',
  },
  Persona: {
    id: 'Contoh: Ibu bekerja usia 30–40 tahun yang mencari camilan praktis dan bergizi untuk keluarga',
    en: 'e.g., Working parent aged 30–40 looking for quick, wholesome family snacks',
    labelEn: 'Audience Persona',
  },
  'Target Copy': {
    id: 'Contoh: Halaman penawaran produk (landing page) dan 3 variasi iklan media sosial',
    en: 'e.g., Product landing page hero section and 3 social ad variations',
    labelEn: 'Target Copy',
  },
  'Janji Isi Video': {
    id: 'Contoh: Menunjukkan 3 langkah nyata mengatur arus kas bulanan dalam waktu kurang dari 5 menit',
    en: 'e.g., Demonstrate 3 practical steps to organize monthly cash flow in under 5 minutes',
    labelEn: 'Video Content Promise',
  },
  'Brief Perusahaan': {
    id: 'Contoh: Penyedia aplikasi kasir ringan untuk UMKM kuliner di 5 kota dengan 350 pengguna aktif',
    en: 'e.g., Lightweight POS provider for local food SMEs across 5 cities with 350 active users',
    labelEn: 'Company Brief',
  },
  'Business Brief': {
    id: 'Contoh: Jasa katering sehat rumahan yang sedang memperluas paket langganan korporat',
    en: 'e.g., Home-based healthy catering expanding into weekly corporate meal plans',
    labelEn: 'Business Brief',
  },
  'Target Pendanaan': {
    id: 'Contoh: Tahap awal (seed) sesuai kebutuhan operasional 12 bulan — tanpa mengarang angka',
    en: 'e.g., Seed stage sized for 12-month runway — keep unverified numbers marked TBD',
    labelEn: 'Funding Target',
  },
  'Tahap Perusahaan': {
    id: 'Contoh: Sudah punya produk berjalan dan pelanggan berbayar pertama (early traction)',
    en: 'e.g., Live product with initial paying customers (early traction)',
    labelEn: 'Company Stage',
  },
  'Deliverable Utama': {
    id: 'Contoh: Audit alur kerja, desain ulang 5 halaman utama, dan panduan implementasi tim',
    en: 'e.g., Workflow audit, redesign of 5 core screens, and team handoff guide',
    labelEn: 'Primary Deliverables',
  },
  'Output Diinginkan': {
    id: 'Contoh: Struktur halaman lengkap, alur tombol aksi, dan rencana komponen siap koding',
    en: 'e.g., Complete page structure, action flows, and coding-ready component plan',
    labelEn: 'Desired Output',
  },
  Resource: {
    id: 'Contoh: 1 pengembang frontend, waktu 2 minggu, menggunakan hosting statis gratis',
    en: 'e.g., 1 frontend builder, 2-week timeline, deployed on free static hosting',
    labelEn: 'Available Resources',
  },
  Relasi: {
    id: 'Contoh: 1 Pelanggan bisa punya banyak Pesanan; 1 Pesanan berisi beberapa Item Produk',
    en: 'e.g., 1 Customer has many Orders; 1 Order contains multiple Product Line Items',
    labelEn: 'Data Relationships',
  },
  'Nama & Profesi': {
    id: 'Contoh: Rina Pratama — Desainer Produk & Konsultan UI/UX Independen',
    en: 'e.g., Rina Pratama — Independent Product Designer & UI/UX Consultant',
    labelEn: 'Name & Profession',
  },
  'Konten Utama': {
    id: 'Contoh: Profil singkat, 3 studi kasus proyek terbaik, daftar layanan, dan tombol kontak',
    en: 'e.g., Short bio, 3 featured case studies, services list, and direct contact CTA',
    labelEn: 'Core Content',
  },
  'Nomor WA': {
    id: 'Contoh: 6281200000000 (gunakan nomor WhatsApp bisnis publik, bukan nomor pribadi)',
    en: 'e.g., 6281200000000 (use your public business WhatsApp number)',
    labelEn: 'WhatsApp Number',
  },
  'Jenis Toko': {
    id: 'Contoh: Toko hampers kue kering & kopi kemasan lokal',
    en: 'e.g., Artisan cookie hamper & local specialty coffee shop',
    labelEn: 'Store Type',
  },
  'Metode Pembayaran': {
    id: 'Contoh: Transfer bank (BSI/BCA) dan QRIS dengan konfirmasi bukti bayar via WhatsApp',
    en: 'e.g., Bank transfer and QRIS with manual receipt confirmation via WhatsApp',
    labelEn: 'Payment Methods',
  },
  'Proses Bisnis': {
    id: 'Contoh: Input order harian → update stok otomatis → kirim ringkasan ke supervisor tiap jam 18.00',
    en: 'e.g., Daily order entry -> auto stock update -> send summary to supervisor at 6 PM',
    labelEn: 'Business Process',
  },
  'Build Output': {
    id: 'Contoh: Folder dist/ hasil perintah npm run build (aplikasi React Vite statis)',
    en: 'e.g., dist/ folder generated by npm run build (static React Vite app)',
    labelEn: 'Build Output Directory',
  },
  'Environment Variables Tanpa Rahasia': {
    id: 'Contoh: VITE_APP_URL, VITE_CONTACT_EMAIL (tulis nama variabel saja, jangan tulis nilai rahasia)',
    en: 'e.g., VITE_APP_URL, VITE_CONTACT_EMAIL (variable names only — never paste secrets)',
    labelEn: 'Non-Secret Environment Variables',
  },
  'Deskripsi Layanan': {
    id: 'Contoh: Website edukasi dan katalog panduan kerja AI statis yang diakses langsung dari browser',
    en: 'e.g., Static browser-based educational guide and workflow catalog',
    labelEn: 'Service Description',
  },
  'Format Nomor Surat': {
    id: 'Contoh: 001/ADM/X/2026 (Nomor Urut/Kode Divisi/Bulan Romawi/Tahun)',
    en: 'e.g., 001/OPS/X/2026 (Sequence/Department/Roman Month/Year)',
    labelEn: 'Letter Number Format',
  },
  'Jenis Organisasi': {
    id: 'Contoh: UMKM jasa pelatihan / Yayasan pendidikan / Komunitas warga',
    en: 'e.g., Training SME / Educational foundation / Community association',
    labelEn: 'Organization Type',
  },
  'Versi Excel/Sheets': {
    id: 'Contoh: Google Sheets (versi web) atau Microsoft Excel 365 / 2021',
    en: 'e.g., Google Sheets (web) or Microsoft Excel 365 / 2021',
    labelEn: 'Excel / Sheets Version',
  },
  'Tenaga Kerja Langsung': {
    id: 'Contoh: 2 staf produksi, tarif Rp 120.000/hari untuk kapasitas 60 paket per hari',
    en: 'e.g., 2 production staff, daily labor cost covering 60 units per shift',
    labelEn: 'Direct Labor',
  },
  Overhead: {
    id: 'Contoh: Listrik dapur, gas, sewa tempat, dan kemasan luar dibagi rata per bulan',
    en: 'e.g., Utilities, kitchen rent, and outer shipping packaging allocated monthly',
    labelEn: 'Overhead Costs',
  },
  'Jenis Usaha / Unit': {
    id: 'Contoh: Usaha minuman kemasan (satuan botol 250ml) atau jasa desain (satuan proyek)',
    en: 'e.g., Bottled beverage business (per 250ml bottle) or design service (per project)',
    labelEn: 'Business Type / Unit',
  },
  'Mata Uang': {
    id: 'Contoh: IDR (Rp) atau USD ($)',
    en: 'e.g., IDR (Rp) or USD ($)',
    labelEn: 'Currency',
  },
  'Safety Stock': {
    id: 'Contoh: Cadangan minimal untuk 7 hari penjualan rata-rata agar stok tidak kosong mendadak',
    en: 'e.g., Minimum buffer covering 7 days of average sales to prevent stockouts',
    labelEn: 'Safety Stock Buffer',
  },
  'Istilah Keuangan': {
    id: 'Contoh: Margin Kotor, Arus Kas Operasional, dan Titik Impas (Break-Even Point)',
    en: 'e.g., Gross Margin, Operating Cash Flow, and Break-Even Point',
    labelEn: 'Financial Terms',
  },
  'Contoh Nilai': {
    id: 'Contoh: Harga jual Rp 50.000, biaya bahan Rp 20.000 (gunakan angka ilustrasi sederhana)',
    en: 'e.g., Selling price $50, material cost $20 (simple illustrative figures)',
    labelEn: 'Sample Values',
  },
  'Tingkat Pengetahuan': {
    id: 'Contoh: Pemula non-akuntan — jelaskan dengan bahasa sehari-hari dan analogi sederhana',
    en: 'e.g., Non-accountant beginner — explain in plain everyday language with simple analogies',
    labelEn: 'Knowledge Level',
  },
  'Model Bisnis': {
    id: 'Contoh: Penjualan langsung ke konsumen (D2C) + paket grosir untuk reseller kafe',
    en: 'e.g., Direct-to-consumer retail plus wholesale bundles for local cafes',
    labelEn: 'Business Model',
  },
  'Keputusan Bisnis': {
    id: 'Contoh: Menentukan apakah lebih menguntungkan membuka cabang kedua atau memperkuat kanal online',
    en: 'e.g., Deciding whether to open a second branch or invest in online delivery channels',
    labelEn: 'Business Decision',
  },
  'Nama Rencana Ekspansi': {
    id: 'Contoh: Penambahan 1 gerai kecil di area perkantoran pada kuartal mendatang',
    en: 'e.g., Launching 1 compact kiosk in the office district next quarter',
    labelEn: 'Expansion Plan Name',
  },
  'Variabel Bisnis': {
    id: 'Contoh: Volume penjualan bulanan, biaya sewa, harga bahan baku, dan tarif diskon promo',
    en: 'e.g., Monthly unit volume, rent, raw material prices, and promo discount rate',
    labelEn: 'Business Variables',
  },
  Indikator: {
    id: 'Contoh: Siswa mampu menjelaskan hubungan sebab-akibat dan menyelesaikan 3 soal studi kasus',
    en: 'e.g., Students can explain cause-and-effect and solve 3 applied case problems',
    labelEn: 'Learning Indicators',
  },
  'Distribusi Kesulitan': {
    id: 'Contoh: 30% Mudah (pemahaman dasar), 50% Sedang (aplikasi), 20% Sulit (analisis)',
    en: 'e.g., 30% Easy (recall), 50% Medium (application), 20% Challenging (analysis)',
    labelEn: 'Difficulty Distribution',
  },
  'Bentuk Karya': {
    id: 'Contoh: Poster infografis 1 halaman, presentasi kelompok 5 menit, atau laporan pengamatan',
    en: 'e.g., 1-page infographic poster, 5-minute group presentation, or observation report',
    labelEn: 'Deliverable Format',
  },
  'Kompetensi Wajib': {
    id: 'Contoh: Teliti mengolah data spreadsheet, komunikasi sopan ke pelanggan, dan manajemen waktu',
    en: 'e.g., Accurate spreadsheet reporting, polite customer communication, and time management',
    labelEn: 'Core Competencies',
  },
  'Level Senioritas': {
    id: 'Contoh: Junior / Fresh Graduate (0–2 tahun) atau Mid-Level (2–5 tahun)',
    en: 'e.g., Junior (0–2 years) or Mid-Level (2–5 years)',
    labelEn: 'Seniority Level',
  },
  'Target Negosiasi': {
    id: 'Contoh: Mendapatkan termin pembayaran 14 hari atau potongan harga 10% untuk pembelian rutin',
    en: 'e.g., Securing net-14 payment terms or a 10% recurring bulk order discount',
    labelEn: 'Negotiation Goal',
  },
  'Energi/Prioritas': {
    id: 'Contoh: Fokus paling tajam di pagi hari (08.00–11.00); prioritas utama selesaikan proposal klien',
    en: 'e.g., Peak focus in the morning (8–11 AM); top priority is finishing the client proposal',
    labelEn: 'Energy & Priorities',
  },
};

interface PatternPlaceholderRule {
  test: RegExp;
  id: string;
  en: string;
}

const PATTERN_RULES: PatternPlaceholderRule[] = [
  {
    test: /nama bisnis|nama brand|brand|nama toko|nama perusahaan|nama instansi|nama layanan/i,
    id: 'Contoh: Kedai Kopi Nusantara / Studio Karya Mandiri',
    en: 'e.g., Nusantara Coffee / Craft Mandiri Studio',
  },
  {
    test: /nama produk|produk unggulan|produk\/jasa|produk\/kampanye|produk|hidangan|menu/i,
    id: 'Contoh: Kopi Cold Brew 250ml / Paket Kelas Praktik Excel',
    en: 'e.g., 250ml Cold Brew Coffee / Practical Spreadsheet Course',
  },
  {
    test: /nama aplikasi|nama dashboard|jenis aplikasi/i,
    id: 'Contoh: Aplikasi pencatatan iuran warga berbasis web',
    en: 'e.g., Web-based neighborhood dues tracking application',
  },
  {
    test: /audiens|pelanggan|pembeli|konsumen|peserta|pembaca|pengunjung|pengguna|klien|pasar|market/i,
    id: 'Contoh: Pemilik UMKM & pekerja profesional usia 25–45 tahun',
    en: 'e.g., Small business owners & professionals aged 25–45',
  },
  {
    test: /tujuan|objective|goal|kpi|metrik|hasil|target hasil|target efisiensi/i,
    id: 'Contoh: Membuat rekap pemasukan bulanan otomatis & menghemat 3 jam kerja',
    en: 'e.g., Automate monthly income summaries and save 3 hours per week',
  },
  {
    test: /harga|biaya|anggaran|budget|hpp|omzet|pendapatan|modal|saldo|tagihan|invoice|fee|komisi|margin|diskon|kas|neraca|p&l|transaksi|mutasi|rasio keuangan|pajak/i,
    id: 'Contoh: Harga jual Rp 45.000, HPP Rp 18.000, target margin bersih 40%',
    en: 'e.g., Retail price $25, COGS $10, target net margin 40%',
  },
  {
    test: /foto|gambar|referensi visual|referensi kemasan|identitas visual|aset/i,
    id: 'Contoh: 1 foto asli jelas (JPG/PNG) yang diunggah bersama prompt',
    en: 'e.g., 1 clear source photo (JPG/PNG) uploaded alongside this prompt',
  },
  {
    test: /cahaya|lighting|mood|suasana|cuaca|warna|palet|colour|grade/i,
    id: 'Contoh: Cahaya matahari sore golden hour hangat, warna natural seimbang',
    en: 'e.g., Warm late-afternoon golden hour lighting with balanced natural color',
  },
  {
    test: /gaya|style|estetika|tema|nuansa|tone|bahasa|voice/i,
    id: 'Contoh: Minimalis modern, hangat, bersih, dan mudah dipahami pemula',
    en: 'e.g., Clean modern minimalism, warm, clear, and beginner-friendly',
  },
  {
    test: /lokasi|latar|ruang|bangunan|lingkungan|lanskap|gurun|destinasi|setting|wilayah|negara|yurisdiksi|jurisdiksi|kota/i,
    id: 'Contoh: Kafe kayu minimalis di Jakarta saat pagi hari berjendela besar',
    en: 'e.g., Minimalist wooden cafe in Jakarta beside sunlit morning windows',
  },
  {
    test: /kamera|angle|sudut|gerakan|adegan|karakter|tokoh|subjek|figur|maskot|outfit|busana|pakaian|properti/i,
    id: 'Contoh: Pengusaha muda berkemeja linen, sudut kamera eye-level 50mm',
    en: 'e.g., Young founder in a linen shirt, 50mm eye-level camera framing',
  },
  {
    test: /durasi|waktu|periode|tanggal|deadline|horizon|tahun|dekade|rentang|frekuensi|toleransi|cutoff|jatuh tempo/i,
    id: 'Contoh: Periode Q2 2027 (30 hari kerja / 3 bulan proyeksi)',
    en: 'e.g., Q2 2027 period (30 working days / 3-month projection)',
  },
  {
    test: /platform|channel|kanal|marketplace|hosting|vercel|netlify|repository|stack|backend|database|vendor|sdk|tool|editor/i,
    id: 'Contoh: Instagram, TikTok, Google Sheets, atau Vercel (web statis)',
    en: 'e.g., Instagram, TikTok, Google Sheets, or Vercel (static web)',
  },
  {
    test: /fitur|fungsi|skema|kolom|tabel|entitas|formula|query|kode|log|reproduksi|error|crud|integrasi|chatbot|prompt/i,
    id: 'Contoh: Filter tanggal, tambah/ubah data, validasi input, dan ekspor CSV',
    en: 'e.g., Date filter, create/edit records, input validation, and CSV export',
  },
  {
    test: /jenjang|kelas|mapel|pelajaran|soal|kurikulum|siswa|belajar|pelatihan|materi|notebooklm|buku/i,
    id: 'Contoh: SMP Kelas VIII — IPA Terpadu (5 soal pilihan ganda + 2 uraian)',
    en: 'e.g., Grade 8 Science — 5 analytical multiple-choice + 2 short essays',
  },
  {
    test: /masalah|keluhan|kendala|tantangan|risiko|kerusakan|pengecualian|sensitif/i,
    id: 'Contoh: Proses manual memakan waktu lama dan sering terjadi salah catat',
    en: 'e.g., Manual workflow takes too long and frequently causes entry errors',
  },
  {
    test: /kebijakan|aturan|kontrak|perjanjian|sop|status|klasifikasi|divisi|posisi|tanggung jawab|tim|stakeholder|pihak|penerima|role|profil|keahlian|pengalaman|portofolio/i,
    id: 'Contoh: SOP layanan pelanggan, PIC Admin Operasional, respon maks 2 jam',
    en: 'e.g., Customer service SOP, Operations Admin owner, 2-hour max response',
  },
  {
    test: /jumlah|skala|dimensi|rasio|resolusi|panjang|kapasitas|stok|yield|waste|bobot|kriteria/i,
    id: 'Contoh: 5 variasi hasil, rasio 4:5 (1080x1350px), bobot penilaian 100%',
    en: 'e.g., 5 output variations, 4:5 ratio (1080x1350px), 100% total weight',
  },
  {
    test: /judul|topik|headline|pesan|tagline|promo|tawaran|kampanye|keyword|klaim|manfaat|solusi|keunggulan|bukti|ulasan|pertanyaan|percakapan|ringkasan|transkrip|catatan|dokumen|sumber|data|daftar|opsi|skenario/i,
    id: 'Contoh: Hemat waktu 50% dengan alur kerja otomatis yang mudah dicek',
    en: 'e.g., Cut manual work by 50% with an auditable step-by-step workflow',
  },
];

/**
 * Resolves a concrete, domain-specific placeholder hint for ANY runtime variable.
 * Guaranteed NEVER to return a generic "Masukkan ..." or "Enter ..." string.
 */
export function resolveVariablePlaceholder(
  variableName: string,
  lang: AppLanguage = 'id',
  explicitPlaceholder?: string
): string {
  const trimmedExplicit = explicitPlaceholder?.trim();
  if (
    trimmedExplicit &&
    !/^(masukkan|isikan|enter|input)\s+/i.test(trimmedExplicit)
  ) {
    return trimmedExplicit;
  }

  const normalized = variableName.trim();
  const exact = EXACT_VARIABLE_PLACEHOLDERS[normalized];
  if (exact) {
    return lang === 'en' ? exact.en : exact.id;
  }

  for (const rule of PATTERN_RULES) {
    if (rule.test.test(normalized)) {
      return lang === 'en' ? rule.en : rule.id;
    }
  }

  // Contextual fallback still concrete & specific (never "Masukkan ...")
  return lang === 'en'
    ? `e.g., Specific detail for ${normalized} tailored to your actual project`
    : `Contoh: Detail spesifik ${normalized} sesuai proyek nyata Anda`;
}

/**
 * Translates common Indonesian variable display labels to English for UI display
 * while preserving canonical bracket variable keys ([Nama Brand]) inside templates.
 */
export function resolveVariableDisplayLabel(
  variableName: string,
  lang: AppLanguage,
  explicitLabel?: string
): string {
  const baseLabel = explicitLabel?.trim() || variableName.trim();
  if (lang === 'id') return baseLabel;

  const exact = EXACT_VARIABLE_PLACEHOLDERS[variableName.trim()];
  if (exact?.labelEn) {
    return exact.labelEn;
  }

  // Deterministic phrase translation for clean English labels
  const wordMap: Array<[RegExp, string]> = [
    [/\bNama Bisnis \/ Proyek\b/gi, 'Business / Project Name'],
    [/\bNama Brand\b/gi, 'Brand Name'],
    [/\bNama Produk\b/gi, 'Product Name'],
    [/\bNama Perusahaan\b/gi, 'Company Name'],
    [/\bNama Aplikasi\b/gi, 'App Name'],
    [/\bNama Toko\b/gi, 'Store Name'],
    [/\bNama Layanan\b/gi, 'Service Name'],
    [/\bNama Program\b/gi, 'Program Name'],
    [/\bTarget Audiens\b/gi, 'Target Audience'],
    [/\bTarget Pasar\b/gi, 'Target Market'],
    [/\bTarget Pelanggan\b/gi, 'Target Customers'],
    [/\bTarget Pembeli\b/gi, 'Target Buyers'],
    [/\bTarget Pengguna\b/gi, 'Target Users'],
    [/\bTarget Pendapatan\b/gi, 'Revenue Target'],
    [/\bTarget Margin\b/gi, 'Target Margin'],
    [/\bGaya Visual\b/gi, 'Visual Style'],
    [/\bGaya Bahasa\b/gi, 'Tone of Voice'],
    [/\bGaya Warna\b/gi, 'Color Style'],
    [/\bGaya Animasi\b/gi, 'Animation Style'],
    [/\bGaya Desain\b/gi, 'Design Style'],
    [/\bJenis Produk\b/gi, 'Product Type'],
    [/\bJenis Bisnis\b/gi, 'Business Type'],
    [/\bJenis Usaha\b/gi, 'Business Type'],
    [/\bJenis Aplikasi\b/gi, 'App Type'],
    [/\bJenis Soal\b/gi, 'Question Types'],
    [/\bJenis Kerusakan\b/gi, 'Damage Type'],
    [/\bTujuan Utama\b/gi, 'Primary Goal'],
    [/\bTujuan Bisnis\b/gi, 'Business Goal'],
    [/\bTujuan Proyek\b/gi, 'Project Goal'],
    [/\bTujuan Konten\b/gi, 'Content Goal'],
    [/\bTujuan Presentasi\b/gi, 'Presentation Goal'],
    [/\bTujuan Pembelajaran\b/gi, 'Learning Objective'],
    [/\bMasalah Utama\b/gi, 'Core Problem'],
    [/\bMasalah Pengguna\b/gi, 'User Pain Point'],
    [/\bMasalah Pelanggan\b/gi, 'Customer Pain Point'],
    [/\bMasalah Foto\b/gi, 'Photo Issue'],
    [/\bDaftar Fitur\b/gi, 'Feature List'],
    [/\bDaftar Produk\b/gi, 'Product List'],
    [/\bDaftar Biaya\b/gi, 'Cost List'],
    [/\bDaftar Kompetitor\b/gi, 'Competitor List'],
    [/\bDaftar Material\b/gi, 'Material List'],
    [/\bFoto Asli\b/gi, 'Original Photo'],
    [/\bFoto Produk\b/gi, 'Product Photo'],
    [/\bFoto Unggahan\b/gi, 'Uploaded Photo'],
    [/\bFoto Arsip\b/gi, 'Archival Photo'],
    [/\bFoto Hitam Putih\b/gi, 'Black & White Photo'],
    [/\bPeriode Laporan\b/gi, 'Reporting Period'],
    [/\bPeriode Proyeksi\b/gi, 'Projection Period'],
    [/\bPeriode Promo\b/gi, 'Promo Period'],
    [/\bSumber Data\b/gi, 'Data Source'],
    [/\bSumber Cahaya\b/gi, 'Light Source'],
    [/\bWarna Brand\b/gi, 'Brand Colors'],
    [/\bPalet Warna\b/gi, 'Color Palette'],
    [/\bPesan Utama\b/gi, 'Core Message'],
    [/\bDurasi Video\b/gi, 'Video Duration'],
    [/\bDurasi\b/gi, 'Duration'],
    [/\bTopik\b/gi, 'Topic'],
    [/\bPeriode\b/gi, 'Period'],
    [/\bLokasi\b/gi, 'Location'],
    [/\bWilayah\b/gi, 'Region'],
    [/\bBahasa\b/gi, 'Language'],
    [/\bRasio\b/gi, 'Aspect Ratio'],
    [/\bSubjek\b/gi, 'Subject'],
    [/\bObjek\b/gi, 'Object'],
    [/\bLatar\b/gi, 'Background'],
    [/\bDaftar\b/gi, 'List of'],
    [/\bJumlah\b/gi, 'Number of'],
    [/\bBatas\b/gi, 'Limit of'],
    [/\bTingkat\b/gi, 'Level of'],
    [/\bFormat\b/gi, 'Format'],
    [/\bKebijakan\b/gi, 'Policy'],
    [/\bRingkasan\b/gi, 'Summary'],
    [/\bDokumen\b/gi, 'Document'],
    [/\bData\b/gi, 'Data'],
    [/\bHarga\b/gi, 'Price'],
    [/\bBiaya\b/gi, 'Cost'],
    [/\bTanggal\b/gi, 'Date'],
    [/\bWaktu\b/gi, 'Time'],
  ];

  let translated = baseLabel;
  for (const [pattern, replacement] of wordMap) {
    translated = translated.replace(pattern, replacement);
  }
  return translated;
}
