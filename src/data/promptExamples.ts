import type {
  AppLanguage,
  CategoryId,
  PromptVariableDefinition,
} from '../types/playbook';
import { resolveVariablePlaceholder } from './variablePlaceholders';
import { parseCheckboxSelections } from './smartVariableControls';

export interface ExamplePromptContext {
  categoryId?: CategoryId;
  guideId?: string;
  promptId?: string;
  pathwayId?: string;
}

type BilingualValue = { id: string; en: string };

/**
 * Curated prompt-specific bilingual example overrides for flagship, multi-pathway,
 * conditional, and structured-control prompts so every option matches canonically.
 */
const CURATED_PROMPT_EXAMPLES: Record<string, Record<string, BilingualValue>> = {
  'uiux-universal-website-aplikasi-kickoff': {
    'Jenis Pekerjaan': {
      id: 'Upgrade Desain Existing',
      en: 'Upgrade Desain Existing',
    },
    'Jenis Produk': {
      id: 'Dashboard',
      en: 'Dashboard',
    },
    'Tujuan Utama': {
      id: 'Merapikan dashboard operasional pesanan dan stok agar pemilik UMKM bisa memantau penjualan harian dalam 10 detik dari HP maupun laptop.',
      en: 'Streamline the daily order and inventory operations dashboard so small business owners can review sales within 10 seconds on mobile and desktop.',
    },
    'Target Pengguna': {
      id: 'Pemilik UMKM kuliner dan 3 admin operasional (usia 25–45 tahun, mayoritas membuka aplikasi dari HP).',
      en: 'Food SME owners and 3 operations admins (aged 25–45, mostly accessing the workspace on mobile).',
    },
    'Gaya Desain': {
      id: 'Minimalis modern, lega, kontras jelas, dengan kartu bernuansa lembut dan hierarki angka yang cepat dipindai.',
      en: 'Clean modern minimalism, airy spacing, clear contrast, soft elevated cards, and scannable metric hierarchy.',
    },
    'Target Perangkat': {
      id: 'Responsif (HP & Desktop)',
      en: 'Responsif (HP & Desktop)',
    },
    'Permasalahan Existing': {
      id: 'Menu navigasi terlalu padat, tombol aksi utama tidak menonjol, dan tabel pesanan melebar ke samping saat dibuka di layar HP.',
      en: 'Navigation menus feel crowded, primary CTA lacks visual emphasis, and order tables overflow horizontally on mobile screens.',
    },
    'Branding & Warna': {
      id: 'Aksen utama Ungu Royal #7C3AED, latar putih bersih #FFFFFF, panel sekunder lavender lembut #F6F4FF, tipografi Nunito yang ramah.',
      en: 'Primary Royal Violet #7C3AED, pure white canvas #FFFFFF, soft lavender side panel #F6F4FF, friendly Nunito typography.',
    },
    'Referensi UI': {
      id: 'Kejelasan hierarki ala Linear/Notion dengan kartu ringkasan atas dan alur kerja satu kolom yang lega di layar HP.',
      en: 'Clear visual hierarchy inspired by Linear/Notion with top summary cards and spacious single-column mobile flow.',
    },
    'Hasil yang Diinginkan': {
      id: 'Arsitektur informasi, rencana layout layar utama (desktop & HP), rekomendasi perbaikan UX, dan prompt eksekusi siap tempel untuk Google Stitch / v0 / Lovable.',
      en: 'Information architecture, primary screen layout plan (desktop & mobile), prioritized UX fixes, and copy-ready execution prompt for Google Stitch / v0 / Lovable.',
    },
  },
  'jingle-brand-iklan-kickoff': {
    'Nama Brand': {
      id: 'Kopi Pagi Nusantara',
      en: 'Nusantara Morning Coffee',
    },
    'Produk / Layanan': {
      id: 'Kopi susu gula aren siap minum kemasan botol 250ml',
      en: 'Ready-to-drink 250ml palm sugar milk coffee bottles',
    },
    'Target Audiens': {
      id: 'Pekerja muda dan mahasiswa usia 20–35 tahun yang butuh semangat pagi praktis',
      en: 'Young professionals and students aged 20–35 looking for a quick morning boost',
    },
    'Genre Musik': {
      id: 'Pop',
      en: 'Pop',
    },
    Instrumen: {
      id: 'Piano, Gitar, Drum / Percussion',
      en: 'Piano, Gitar, Drum / Percussion',
    },
    'Mood Musik': {
      id: 'Ceria',
      en: 'Ceria',
    },
    'Durasi Jingle': {
      id: '30 detik (Jingle standar)',
      en: '30 detik (Jingle standar)',
    },
    'Pesan Utama': {
      id: 'Segarnya kopi lokal asli yang bikin pagi langsung siap beraksi',
      en: 'Fresh local coffee flavor that kicks off your morning with energy',
    },
    'Tagline Brand': {
      id: 'Mulai Harimu Penuh Rasa bersama Kopi Pagi',
      en: 'Start Your Day Full of Flavor with Morning Coffee',
    },
  },
  'reels-promosi-produk-kickoff': {
    'Nama Produk': {
      id: 'Serum Niacinamide 5% Luminara (kemasan botol pipet 30ml)',
      en: 'Luminara 5% Niacinamide Serum (30ml dropper bottle)',
    },
    'Target Audiens': {
      id: 'Wanita pekerja usia 22–35 tahun yang mencari perawatan kulit praktis tanpa langkah rumit',
      en: 'Working women aged 22–35 looking for simple, effective daily skincare',
    },
    'Manfaat Utama': {
      id: 'Membantu menjaga kelembapan kulit dan membuat tampilan wajah lebih cerah merata (sesuai uji pakai ringan)',
      en: 'Helps maintain hydration and promotes a more even, refreshed look',
    },
    'Gaya Visual': {
      id: 'Minimalis Modern',
      en: 'Minimalis Modern',
    },
    'Durasi Video': {
      id: '30 detik',
      en: '30 detik',
    },
    Rasio: {
      id: '9:16',
      en: '9:16',
    },
    CTA: {
      id: 'Simpan video ini dan cek link katalog resmi di bio',
      en: 'Save this video and check the official catalog link in bio',
    },
  },
  'explainer-fitur-saas-kickoff': {
    'Nama Produk': {
      id: 'KasirRapi — Aplikasi Rekap Penjualan & Stok UMKM',
      en: 'RapiPOS — Daily Sales & Inventory Tracker for SMEs',
    },
    'Masalah Utama': {
      id: 'Rekap pesanan harian dari 3 kanal masih dicatat manual sehingga sering selisih stok di akhir hari',
      en: 'Daily orders from 3 sales channels are logged manually, causing end-of-day stock discrepancies',
    },
    'Fitur Utama': {
      id: 'Input transaksi 1 klik, potong stok otomatis, dan ringkasan omzet harian siap ekspor CSV',
      en: 'One-click order entry, automatic inventory deduction, and daily CSV revenue summary',
    },
    'Gaya Bahasa': {
      id: 'Profesional & Jelas',
      en: 'Profesional & Jelas',
    },
    Rasio: {
      id: '16:9',
      en: '16:9',
    },
    Durasi: {
      id: '60 detik',
      en: '60 detik',
    },
  },
  'carousel-edukasi-7-slide-kickoff': {
    Topik: {
      id: '5 Langkah Sederhana Merapikan Arus Kas Usaha Rumahan Setiap Minggu',
      en: '5 Simple Weekly Steps to Organize Home-Business Cash Flow',
    },
    'Target Audiens': {
      id: 'Pemilik usaha kuliner dan toko online pemula usia 24–42 tahun',
      en: 'First-time culinary and online shop owners aged 24–42',
    },
    'Jumlah Slide': {
      id: '7 slide',
      en: '7 slide',
    },
    'Gaya Bahasa': {
      id: 'Edukatif & Terstruktur',
      en: 'Edukatif & Terstruktur',
    },
    CTA: {
      id: 'Simpan postingan ini untuk evaluasi kas akhir pekan dan bagikan ke rekan usaha',
      en: 'Save this post for your weekend cash review and share it with a fellow founder',
    },
  },
  'carousel-studi-kasus-klien-kickoff': {
    'Platform Target': {
      id: 'Instagram, LinkedIn',
      en: 'Instagram, LinkedIn',
    },
  },
  'vibe-kickoff-agent-a': {
    'Platform Target': {
      id: 'Web Responsif (HP & Desktop)',
      en: 'Web Responsif (HP & Desktop)',
    },
  },
  'vibe-single-kickoff': {
    'Tujuan Utama': {
      id: 'Membuat kalkulator pembagian anggaran bulanan sederhana yang bisa langsung dicetak atau disalin ringkasannya',
      en: 'Build a simple monthly budget allocation calculator whose summary can be copied or printed cleanly',
    },
  },
  'master-excel-surat-masuk-keluar-kickoff': {
    'Format Nomor Surat': {
      id: '001/ADM/SKM/XI/2026 (Nomor Urut/Divisi/Inisial/Bulan Romawi/Tahun)',
      en: '001/ADM/SKM/XI/2026 (Seq/Division/Org/Roman Month/Year)',
    },
    'Excel atau Google Sheets': {
      id: 'Excel & Google Sheets',
      en: 'Excel & Google Sheets',
    },
  },
  'laporan-laba-rugi-analisis-kas-kickoff': {
    'Periode Laporan': {
      id: 'Bulanan',
      en: 'Bulanan',
    },
  },
};

/**
 * Cohesive domain-specific example scenarios per Playbook category.
 * Used whenever a prompt variable does not have a prompt-specific override,
 * guaranteeing realistic, non-fabricated, domain-relevant examples in ID & EN.
 */
const CATEGORY_DOMAIN_SCENARIOS: Record<
  CategoryId,
  Record<string, BilingualValue>
> = {
  'video-motion-graphic': {
    produk: { id: 'Aplikasi CatatKas UMKM', en: 'CatatKas SME Bookkeeping App' },
    audiens: { id: 'Pemilik usaha kecil usia 25–42 tahun', en: 'Small business owners aged 25–42' },
    topik: { id: 'Cara memantau stok dan laba harian dalam 2 menit', en: 'How to track daily stock and profit in 2 minutes' },
    pesan: { id: 'Rekap keuangan usaha rapi tanpa rumus rumit', en: 'Tidy business bookkeeping without complex formulas' },
  },
  'video-cinematic': {
    produk: { id: 'Kopi Single-Origin Gayo Kemasan 250g', en: '250g Gayo Single-Origin Coffee Beans' },
    audiens: { id: 'Pecinta kopi rumahan dan penikmat cerita merek autentik', en: 'Home coffee enthusiasts who value craft storytelling' },
    topik: { id: 'Perjalanan biji kopi dari kebun pagi berkabut hingga cangkir hangat', en: 'From misty highland morning harvest to a warm pour-over cup' },
    pesan: { id: 'Setiap seduhan menyimpan ketekunan petani lokal', en: 'Every pour carries the dedication of local growers' },
  },
  'jingle-musik': {
    produk: { id: 'Kopi Pagi Nusantara Botol 250ml', en: 'Nusantara Morning Coffee 250ml Bottle' },
    audiens: { id: 'Pekerja muda dan keluarga aktif usia 20–38 tahun', en: 'Young professionals and active families aged 20–38' },
    topik: { id: 'Jingle pembuka ceria untuk iklan media sosial dan radio lokal', en: 'Upbeat opening jingle for social ads and local radio' },
    pesan: { id: 'Rasanya pas, semangat pagi langsung terasa', en: 'Balanced flavor that sparks your morning energy' },
  },
  'edit-photo': {
    produk: { id: 'Botol kaca kopi dingin 250ml di atas meja kayu polos', en: '250ml glass cold-brew bottle on a plain wooden table' },
    audiens: { id: 'Pembeli katalog toko online dan media sosial', en: 'Online catalog shoppers and social media followers' },
    topik: { id: 'Menyempurnakan pencahayaan studio sambil menjaga keaslian produk', en: 'Refining studio lighting while keeping the product 100% authentic' },
    pesan: { id: 'Pertahankan bentuk, label asli, dan warna natural tanpa distorsi', en: 'Preserve original geometry, label text, and natural colors faithfully' },
  },
  'upgrade-photo': {
    produk: { id: 'Foto potret keluarga lawas cetak kertas tahun 1990-an', en: '1990s printed archival family portrait photo' },
    audiens: { id: 'Keluarga yang ingin menyimpan arsip digital beresolusi tajam', en: 'Families preserving sharp digital heirloom archives' },
    topik: { id: 'Restorasi goresan halus dan peningkatan ketajaman tanpa mengubah wajah asli', en: 'Gentle scratch restoration and sharpening without altering facial features' },
    pesan: { id: 'Jaga ekspresi mata, kontur wajah, dan tekstur alami foto asli', en: 'Preserve eye expression, facial contours, and natural photo texture' },
  },
  'generasi-gambar-ai': {
    produk: { id: 'Kemasan teh herbal artisan bernuansa hijau sage dan kertas kraft', en: 'Artisan herbal tea box in sage green and kraft paper' },
    audiens: { id: 'Pelanggan produk gaya hidup sehat di media sosial', en: 'Wellness lifestyle shoppers on social platforms' },
    topik: { id: 'Visual kampanye editorial bersih dengan ruang teks yang lega', en: 'Clean editorial campaign visual with generous copy safe-space' },
    pesan: { id: 'Estetika modern, cahaya alami lembut, dan detail tekstur realistis', en: 'Modern aesthetics, soft daylight, and realistic material detail' },
  },
  'poster-selling': {
    produk: { id: 'Paket Hampers Kue Kering Lebaran & Kopi Lokal', en: 'Artisan Cookie & Local Coffee Gift Hamper' },
    audiens: { id: 'Pekerja kantor dan keluarga usia 25–45 tahun yang mencari bingkisan rapi', en: 'Office workers and families aged 25–45 shopping for thoughtful gifts' },
    topik: { id: 'Promo pre-order terbatas dengan pengiriman tepat waktu', en: 'Limited pre-order bundle with scheduled delivery' },
    pesan: { id: 'Kemasan elegan, rasa rumahan, pesan mudah lewat WhatsApp', en: 'Elegant packaging, homemade taste, easy WhatsApp ordering' },
  },
  'poster-carousel': {
    produk: { id: 'Panduan Pengelolaan Arus Kas UMKM', en: 'SME Cash-Flow Management Guide' },
    audiens: { id: 'Pemilik usaha kecil dan kreator digital pemula', en: 'Small business owners and beginner digital creators' },
    topik: { id: '5 kesalahan pencatatan kas yang bikin omzet ramai tapi kas tipis', en: '5 cash-tracking mistakes that leave busy shops low on cash' },
    pesan: { id: 'Langkah praktis yang bisa langsung dicoba hari ini', en: 'Practical steps you can apply right away today' },
  },
  'thumbnail-youtube': {
    produk: { id: 'Video Tutorial Excel Rekap Keuangan 10 Menit', en: '10-Minute Spreadsheet Finance Recap Tutorial' },
    audiens: { id: 'Penonton YouTube pekerja kantor dan pemilik UMKM', en: 'YouTube viewers who are office workers and SME owners' },
    topik: { id: 'Cara buat laporan otomatis tanpa rumus rumit', en: 'How to automate monthly reports without complex formulas' },
    pesan: { id: 'Teks maksimal 3 kata kontras tinggi + ekspresi jelas', en: 'Max 3 high-contrast words + clear facial expression' },
  },
  'bank-content': {
    produk: { id: 'Jasa Katering Sehat & Menu Diet Harian', en: 'Daily Healthy Meal-Prep & Catering Service' },
    audiens: { id: 'Pekerja kantoran usia 25–40 tahun yang ingin makan teratur', en: 'Office professionals aged 25–40 seeking convenient balanced meals' },
    topik: { id: 'Kalender konten edukasi nutrisi, testimoni nyata, dan promo mingguan', en: 'Content calendar mixing nutrition tips, real reviews, and weekly promos' },
    pesan: { id: 'Konsisten hadir membantu audiens tanpa terasa memaksa jualan', en: 'Stay consistently helpful without sounding overly salesy' },
  },
  'video-affiliate': {
    produk: { id: 'Blender Portabel USB-C 350ml untuk Minuman Harian', en: '350ml USB-C Portable Blender for Daily Smoothies' },
    audiens: { id: 'Anak kos, pekerja muda, dan ibu rumah tangga yang suka minuman praktis', en: 'Students, commuters, and busy parents making quick daily drinks' },
    topik: { id: 'Demo pemakaian nyata 30 detik: masukkan buah, tekan tombol, langsung minum', en: '30-second real demo: add fruit, tap once, blend and drink' },
    pesan: { id: 'Tunjukkan fitur aktual apa adanya tanpa klaim berlebihan', en: 'Show actual product performance honestly without exaggerated claims' },
  },
  'strategi-bisnis-riset': {
    produk: { id: 'Kedai Kopi Lokal & Katering Rapat Kantor', en: 'Local Specialty Coffee & Office Meeting Catering' },
    audiens: { id: 'Pemilik bisnis dan tim operasional kecil (5 orang)', en: 'Business owner and 5-person operations team' },
    topik: { id: 'Evaluasi penurunan repeat order 3 bulan terakhir dan rencana pemulihan 90 hari', en: 'Diagnosing a 3-month repeat-order dip and building a 90-day recovery plan' },
    pesan: { id: 'Pisahkan fakta operasional dari asumsi yang masih perlu diuji di lapangan', en: 'Separate verified operational facts from assumptions needing field validation' },
  },
  'copywriting-komunikasi': {
    produk: { id: 'Kelas Praktik Keuangan & Stok untuk UMKM', en: 'Practical Finance & Inventory Workshop for SMEs' },
    audiens: { id: 'Pemilik toko online dan admin usaha usia 25–45 tahun', en: 'Online shop owners and operations admins aged 25–45' },
    topik: { id: 'Pesan tindak lanjut ramah untuk calon peserta yang sudah bertanya', en: 'Friendly follow-up message for prospects who requested syllabus details' },
    pesan: { id: 'Bahasa sopan, jelas, fokus pada manfaat nyata tanpa tekanan', en: 'Polite, clear tone focused on real benefits without pressure' },
  },
  'presentasi-pitching': {
    produk: { id: 'RapiStok — Aplikasi Manajemen Stok & Order UMKM', en: 'RapiStok — SME Inventory & Order Management App' },
    audiens: { id: 'Calon mitra distribusi dan investor tahap awal', en: 'Prospective distribution partners and early-stage investors' },
    topik: { id: 'Pitch deck 10 slide berbasis masalah nyata dan rencana pertumbuhan terukur', en: '10-slide pitch deck grounded in real user pain points and realistic milestones' },
    pesan: { id: 'Tandai angka yang masih berupa estimasi awal sebagai [Perlu Verifikasi]', en: 'Mark early estimates clearly as [To Be Verified] rather than confirmed facts' },
  },
  'presentasi-produk': {
    produk: { id: 'Paket Layanan Maintenance Website UMKM Bulanan', en: 'Monthly SME Website Care & Maintenance Plan' },
    audiens: { id: 'Pemilik usaha jasa dan ritel yang butuh website stabil', en: 'Retail and service business owners needing reliable websites' },
    topik: { id: 'Presentasi proposal produk 7 slide yang ringkas dan mudah diputuskan klien', en: 'Concise 7-slide product proposal designed for clear client decisions' },
    pesan: { id: 'Soroti ruang lingkup layanan, jadwal kerja, dan dukungan pasca-rilis secara transparan', en: 'Highlight clear deliverables, timelines, and post-launch support transparently' },
  },
  'presentasi-bahan-ajar': {
    produk: { id: 'Slide Materi Ajar Literasi Digital & Keamanan Data Dasar', en: 'Digital Literacy & Basic Data Safety Teaching Deck' },
    audiens: { id: 'Siswa SMA / peserta pelatihan pemula usia 16–22 tahun', en: 'High school students and beginner trainees aged 16–22' },
    topik: { id: 'Menyusun 10 slide pengajaran visual dengan studi kasus singkat dan kuis refleksi', en: 'Structuring a 10-slide visual teaching deck with mini case studies and reflection quiz' },
    pesan: { id: 'Satu ide inti per slide dengan bahasa ringan dan pertanyaan diskusi kelas', en: 'One core idea per slide with clear wording and class discussion prompts' },
  },
  'vibe-coding-fullstack': {
    produk: { id: 'CatatIuran — Aplikasi Web Pencatatan Iuran & Kas Warga', en: 'DuesTrack — Web App for Community Dues & Cash Tracking' },
    audiens: { id: 'Pengurus RT/komunitas dan warga (mayoritas akses lewat HP)', en: 'Community treasurers and members (mostly on mobile browsers)' },
    topik: { id: 'Merancang alur catat iuran, bukti bayar, dan laporan kas transparan', en: 'Designing dues logging, digital receipts, and transparent monthly cash reports' },
    pesan: { id: 'Mulai dari rencana arsitektur & persetujuan sebelum menulis kode produksi', en: 'Approve the architecture and data plan first before generating production code' },
  },
  'static-web-mobile': {
    produk: { id: 'Portofolio & Katalog Layanan Studio Desain Mandiri', en: 'Independent Design Studio Portfolio & Service Catalog' },
    audiens: { id: 'Calon klien UMKM dan perusahaan menengah yang mencari desainer produk', en: 'Prospective SME and mid-size clients hiring a product designer' },
    topik: { id: 'Website statis cepat 100% client-side dengan tombol konsultasi WhatsApp', en: 'Fast 100% client-side static site with direct WhatsApp inquiry CTA' },
    pesan: { id: 'Ringan di jaringan seluler, tanpa backend berbayar, mudah diperbarui', en: 'Fast on mobile data, zero paid backend, and easy to maintain' },
  },
  'uiux-design-upgrade': {
    produk: { id: 'Dashboard Operasional Pesanan & Stok UMKM', en: 'SME Order & Inventory Operations Dashboard' },
    audiens: { id: 'Pemilik toko dan admin operasional di HP dan laptop', en: 'Store owners and operations admins on mobile and desktop' },
    topik: { id: 'Audit dan peningkatan keterbacaan tampilan agar alur kerja lebih cepat', en: 'UI/UX audit and clarity upgrade to speed up daily workflows' },
    pesan: { id: 'Prioritaskan hierarki informasi, ruang lega, dan tombol utama yang jelas', en: 'Prioritize visual hierarchy, breathing room, and unmistakable primary actions' },
  },
  'chatbot-telegram': {
    produk: { id: 'Bot Telegram Rekap Pengeluaran & Pengingat Jadwal Tim', en: 'Telegram Bot for Team Expense Logging & Schedule Reminders' },
    audiens: { id: 'Tim operasional lapangan yang aktif memakai Telegram harian', en: 'Field operations staff already using Telegram daily' },
    topik: { id: 'Alur perintah bot sederhana (/catat, /rekap) yang tersimpan rapi ke Google Sheets', en: 'Simple bot commands (/log, /summary) syncing cleanly into Google Sheets' },
    pesan: { id: 'Simpan token bot di environment variable (.env), jangan pernah tempel di prompt', en: 'Store bot tokens strictly in environment variables (.env), never inside prompts' },
  },
  'google-apps-script-dashboard': {
    produk: { id: 'Dashboard Rekap Penjualan & Pengingat Stok di Google Sheets', en: 'Sales Recap & Low-Stock Alert Dashboard in Google Sheets' },
    audiens: { id: 'Admin operasional dan pemilik toko dengan Google Workspace standar', en: 'Operations admins and shop owners using standard Google Workspace' },
    topik: { id: 'Otomasi rekap harian dari Google Form ke tab laporan dan notifikasi email', en: 'Automate daily rollups from Google Form entries into report tabs and email alerts' },
    pesan: { id: 'Uji skrip di salinan spreadsheet uji coba dulu sebelum dijalankan pada data utama', en: 'Test the script on a duplicate sandbox sheet before touching live records' },
  },
  'deployment-hosting': {
    produk: { id: 'Aplikasi Web Statis PolaAI / Katalog UMKM (React + Vite)', en: 'Static Web App (React + Vite)' },
    audiens: { id: 'Pemilik proyek yang ingin mempublikasikan situs secara gratis dan aman', en: 'Project owners publishing a fast static site reliably at zero hosting cost' },
    topik: { id: 'Checklist build produksi, konfigurasi domain, dan verifikasi pasca-deploy', en: 'Production build checklist, domain setup, and post-deploy smoke verification' },
    pesan: { id: 'Pastikan tidak ada file .env atau kunci rahasia yang ikut masuk ke repository publik', en: 'Ensure no .env files or secret keys are ever committed to a public repository' },
  },
  'dokumen-legal-kebijakan': {
    produk: { id: 'Website Katalog & Edukasi Statis Berbasis Browser', en: 'Browser-Based Static Catalog & Educational Website' },
    audiens: { id: 'Pengunjung website dan pelanggan toko online Indonesia', en: 'Website visitors and online store customers' },
    topik: { id: 'Draf awal Kebijakan Privasi & Syarat Layanan sesuai alur data aktual', en: 'Initial Privacy Policy & Terms draft matching actual data collection flows' },
    pesan: { id: 'Draf bantu ini bukan nasihat hukum resmi; tinjau ulang sesuai regulasi berlaku', en: 'Working draft only (not formal legal advice); review against applicable regulations' },
  },
  'tugas-harian-excel': {
    produk: { id: 'Workbook Rekap Surat, Stok, dan Transaksi Harian UMKM', en: 'Daily Correspondence, Stock & Transaction Spreadsheet Workbook' },
    audiens: { id: 'Staf administrasi dan pemilik usaha pengguna Excel / Google Sheets', en: 'Admin staff and business owners using Excel or Google Sheets' },
    topik: { id: 'Rumus otomatis yang mudah diaudit tanpa error #N/A atau duplikasi nomor', en: 'Auditable spreadsheet formulas avoiding #N/A errors and duplicate IDs' },
    pesan: { id: 'Gunakan contoh baris uji kecil terlebih dahulu untuk memeriksa akurasi rumus', en: 'Verify every formula on a small test table before applying it to full data' },
  },
  'keuangan-akuntansi': {
    produk: { id: 'Usaha Minuman Kopi Botol Rumahan (Satuan Botol 250ml)', en: 'Home Bottled Coffee Business (Per 250ml Bottle)' },
    audiens: { id: 'Pemilik usaha kecil dan admin keuangan non-akuntan', en: 'Small business owners and non-accountant finance admins' },
    topik: { id: 'Struktur HPP, margin, dan kontrol arus kas bulanan berbasis rumus transparan', en: 'Transparent COGS, margin, and monthly cash-flow control templates' },
    pesan: { id: 'Gunakan angka ilustrasi sementara yang mudah diganti dengan data aktual usaha Anda', en: 'Use clearly labeled illustrative figures ready to replace with your real ledger data' },
  },
  'asisten-guru': {
    produk: { id: 'Modul Ajar & Latihan IPA Terpadu SMP Kelas VIII', en: 'Grade 8 Integrated Science Lesson & Practice Pack' },
    audiens: { id: 'Siswa SMP Kelas VIII (usia 13–14 tahun, Kurikulum Merdeka)', en: 'Grade 8 Middle School students (ages 13–14)' },
    topik: { id: 'Konsep Energi dan Perubahannya dalam Kehidupan Sehari-hari', en: 'Energy Forms and Everyday Energy Transformations' },
    pesan: { id: 'Sertakan aktivitas diskusi aktif dan rubrik penilaian yang adil tanpa data pribadi siswa', en: 'Include hands-on discussion activities and clear grading rubrics with zero student PII' },
  },
  'produktivitas-operasional': {
    produk: { id: 'SOP Layanan Pelanggan & Alur Kerja Tim Operasional Harian', en: 'Daily Customer Support SOP & Operations Team Workflow' },
    audiens: { id: 'Supervisor operasional dan 4 staf admin harian', en: 'Operations supervisor and 4 daily admin staff' },
    topik: { id: 'Menyusun SOP ringkas 1 halaman dan checklist serah terima shift yang konsisten', en: 'Drafting a concise 1-page SOP and consistent shift handover checklist' },
    pesan: { id: 'Langkah praktis, penanggung jawab jelas, dan batasan eskalasi terukur', en: 'Clear steps, explicit owners, and practical escalation boundaries' },
  },
};

/**
 * Normalizes a candidate example value so it is ALWAYS valid for the variable's
 * configured controlType (`radio`, `select`, `checkbox`) and selection limits.
 */
function normalizeExampleForControl(
  candidate: string | undefined,
  def: PromptVariableDefinition
): string | undefined {
  const options = def.options;
  const trimmed = candidate?.trim();

  if (!options || options.length === 0) {
    return trimmed;
  }

  if (def.controlType === 'radio') {
    if (trimmed) {
      const exact = options.find((o) => o.value === trimmed);
      if (exact) return exact.value;

      const lower = trimmed.toLowerCase();
      // Match option whose value appears inside candidate (e.g. "16:9 (atau 9:16)" -> "16:9")
      const byContainedValue = options.find((o) =>
        lower.includes(o.value.toLowerCase())
      );
      if (byContainedValue) return byContainedValue.value;

      // Special case: "Excel" + "Google Sheets" -> "Excel & Google Sheets"
      if (lower.includes('excel') && lower.includes('sheet')) {
        const both = options.find(
          (o) =>
            o.value.toLowerCase().includes('excel') &&
            o.value.toLowerCase().includes('sheet')
        );
        if (both) return both.value;
      }
    }
    return options[0].value;
  }

  if (def.controlType === 'checkbox') {
    const maxSel = def.maxSelections ?? 2;
    const minSel = def.minSelections ?? 1;

    if (trimmed) {
      const exactParsed = parseCheckboxSelections(trimmed, options);
      if (exactParsed.length >= minSel) {
        return exactParsed.slice(0, maxSel).join(', ');
      }

      // Fuzzy match known options mentioned anywhere in candidate (e.g. "LinkedIn & Instagram Profesional")
      const lower = trimmed.toLowerCase();
      const matched = options
        .filter((o) => {
          const valLower = o.value.toLowerCase();
          const firstWord = valLower.split(/[\s/(]+/)[0];
          return (
            lower.includes(valLower) ||
            (firstWord.length >= 3 && lower.includes(firstWord))
          );
        })
        .map((o) => o.value);

      if (matched.length >= minSel) {
        return matched.slice(0, maxSel).join(', ');
      }

      if (def.allowCustomOption && trimmed.length > 0) {
        return trimmed;
      }
    }

    const pickCount = Math.min(Math.max(minSel, Math.min(2, options.length)), maxSel);
    return options
      .slice(0, pickCount)
      .map((o) => o.value)
      .join(', ');
  }

  if (def.controlType === 'select') {
    if (trimmed) {
      const exact = options.find((o) => o.value === trimmed);
      if (exact) return exact.value;

      const lower = trimmed.toLowerCase();
      const fuzzy = options.find(
        (o) =>
          lower.includes(o.value.toLowerCase()) ||
          o.value.toLowerCase().includes(lower)
      );
      if (fuzzy) return fuzzy.value;

      if (def.allowCustomOption) {
        return trimmed;
      }
    }
    return options[0].value;
  }

  return trimmed;
}

/**
 * Generates a concrete, domain-coherent example value for a free-text/textarea
 * variable using the category scenario first, then curated variable hints —
 * NEVER outputting generic "Contoh [Nama Variabel]" or "Detail spesifik ..." strings.
 */
function buildDomainCoherentTextExample(
  def: PromptVariableDefinition,
  categoryId: CategoryId | undefined,
  lang: AppLanguage
): string {
  const scenario = categoryId ? CATEGORY_DOMAIN_SCENARIOS[categoryId] : undefined;
  const key = def.name.trim().toLowerCase();

  if (scenario) {
    if (/^(nama produk|produk|produk\/layanan|produk\/jasa|produk\/kampanye|brand\/produk|jenis produk)$/.test(key)) {
      return scenario.produk[lang];
    }
    if (/^(audiens|target audiens|target pasar|target pengguna|target pembeli|target pelanggan|audiens presentasi|persona)$/.test(key)) {
      return scenario.audiens[lang];
    }
    if (/^(topik|topik video|topik materi|topik materi utama|judul|tema)$/.test(key)) {
      return scenario.topik[lang];
    }
    if (/^(pesan utama|tujuan utama|tujuan proyek|tujuan konten|tujuan bisnis|manfaat utama)$/.test(key)) {
      return scenario.pesan[lang];
    }
  }

  const rawHint = resolveVariablePlaceholder(
    def.name,
    lang,
    lang === 'en' ? def.placeholderEn ?? def.placeholder : def.placeholder
  );
  const cleaned = rawHint
    .replace(/^(mis\.|misalnya|contoh|e\.g\.|example)\s*[:\-]?\s*/i, '')
    .trim();

  if (
    cleaned.length > 0 &&
    !/^(detail spesifik|specific detail for)/i.test(cleaned)
  ) {
    return cleaned;
  }

  // Final domain-anchored fallback (never "Contoh [Var]")
  if (scenario) {
    return `${scenario.produk[lang]} — ${scenario.topik[lang]}`;
  }
  return lang === 'en'
    ? 'Small business daily operations workflow tailored to your actual team'
    : 'Alur kerja operasional harian UMKM sesuai kebutuhan aktual tim Anda';
}

/**
 * Resolves a complete, 100% option-valid, domain-coherent bilingual example map
 * for ANY Prompt Builder context (guide + prompt + pathway).
 */
export function resolveCuratedExampleVariables(
  variableDefinitions: readonly PromptVariableDefinition[],
  explicitDefaults: Record<string, string> | undefined,
  lang: AppLanguage = 'id',
  context: ExamplePromptContext = {}
): Record<string, string> {
  if (variableDefinitions.length === 0) {
    return {};
  }

  const promptOverrides =
    (context.promptId && context.pathwayId
      ? CURATED_PROMPT_EXAMPLES[`${context.promptId}::${context.pathwayId}`]
      : undefined) ??
    (context.promptId ? CURATED_PROMPT_EXAMPLES[context.promptId] : undefined);

  const result: Record<string, string> = {};

  for (const def of variableDefinitions) {
    // 1. Curated prompt-specific bilingual override
    const curatedOverride = promptOverrides?.[def.name]?.[lang];
    if (curatedOverride) {
      const normalized = normalizeExampleForControl(curatedOverride, def);
      if (normalized) {
        result[def.name] = normalized;
        continue;
      }
    }

    // 2. Existing guide/prompt defaultVariables (for ID directly; for EN on structured options,
    //    keep canonical option value so radio/select/checkbox always stays valid!)
    const preset = explicitDefaults?.[def.name]?.trim();
    if (preset) {
      if (def.options && def.options.length > 0) {
        const normalized = normalizeExampleForControl(preset, def);
        if (normalized) {
          result[def.name] = normalized;
          continue;
        }
      } else if (lang === 'id') {
        result[def.name] = preset;
        continue;
      }
    }

    // 3. Structured options fallback (always valid for radio/select/checkbox)
    if (def.options && def.options.length > 0) {
      const normalized = normalizeExampleForControl(undefined, def);
      if (normalized) {
        result[def.name] = normalized;
        continue;
      }
    }

    // 4. Domain-coherent text/textarea example (bilingual ID & EN)
    result[def.name] = buildDomainCoherentTextExample(
      def,
      context.categoryId,
      lang
    );
  }

  return result;
}
