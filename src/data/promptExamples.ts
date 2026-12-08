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
  'presentasi-slide-powerpoint-kickoff': {
    'Topik atau Judul Presentasi': {
      id: 'Laporan Evaluasi Program Literasi Digital Komunitas 2026',
      en: '2026 Community Digital Literacy Program Evaluation Report',
    },
    'Materi atau Ide Utama': {
      id: '1. Latar belakang program dan jumlah peserta selama 6 bulan. 2. Tiga kegiatan utama: keamanan akun, produktivitas kerja, dan klinik pendampingan UMKM. 3. Dampak utama dan kendala kehadiran. 4. Rencana perbaikan periode berikutnya.',
      en: '1. Program background and 6-month attendance overview. 2. Three core activities: account security, work productivity, and SME coaching clinic. 3. Key outcomes and attendance challenges. 4. Next-cycle improvement plan.',
    },
    'Tujuan Presentasi': {
      id: 'Melaporkan hasil kegiatan kepada pengurus komunitas dan menyepakati rencana periode berikutnya',
      en: 'Report program outcomes to community organizers and align on next-period priorities',
    },
    'Target Audiens': {
      id: 'Pengurus komunitas, relawan pengajar, dan mitra lokal (usia 23–50 tahun)',
      en: 'Community organizers, volunteer instructors, and local partners (ages 23–50)',
    },
    'Jumlah Slide (Opsional)': {
      id: '8–12 slide (Standar)',
      en: '8–12 slide (Standar)',
    },
    'Durasi Presentasi (Opsional)': {
      id: '15–20 menit',
      en: '15–20 menit',
    },
    'Bahasa Presentasi (Opsional)': {
      id: 'Bahasa Indonesia (Formal & Jelas)',
      en: 'Bahasa Inggris (English)',
    },
    'Catatan Pembicara (Opsional)': {
      id: 'Ya — poin panduan singkat per slide',
      en: 'Ya — poin panduan singkat per slide',
    },
    'Preferensi Format Hasil (Opsional)': {
      id: 'Draf konten per slide + arahan desain siap salin ke PowerPoint / Google Slides / Canva',
      en: 'Draf konten per slide + arahan desain siap salin ke PowerPoint / Google Slides / Canva',
    },
  },
  'desain-poster-acara-undangan-kickoff': {
    'Nama Acara': {
      id: 'Workshop Desain Konten Visual untuk UMKM Lokal',
      en: 'Visual Content Design Workshop for Local SMEs',
    },
    'Jenis atau Konsep Acara': {
      id: 'Workshop / Pelatihan',
      en: 'Workshop / Pelatihan',
    },
    'Informasi Utama yang Perlu Ditampilkan': {
      id: 'Praktik langsung membuat katalog produk dan poster promosi rapi dari HP. Gratis e-sertifikat dan template latihan untuk 50 pendaftar pertama.',
      en: 'Hands-on session creating clean product catalogs and promo posters on mobile. Free e-certificate and practice templates for the first 50 registrants.',
    },
    'Tanggal dan Waktu (Jika Relevan)': {
      id: 'Sabtu, 25 Juli 2026 · Pukul 09.00–13.00 WIB',
      en: 'Saturday, July 25, 2026 · 09:00–13:00 WIB',
    },
    'Lokasi atau Media Penyelenggaraan (Jika Relevan)': {
      id: 'Aula Pusat Layanan UMKM Kota Yogyakarta (Offline)',
      en: 'Yogyakarta Local SME Service Center Hall (In-person)',
    },
    'Target Audiens (Opsional)': {
      id: 'Pemilik UMKM kuliner, fesyen, dan kerajinan lokal',
      en: 'Local food, fashion, and craft small business owners',
    },
    'Penyelenggara (Opsional)': {
      id: 'Komunitas Kreator UMKM Jogja',
      en: 'Jogja SME Creators Community',
    },
    'Pembicara atau Pengisi Acara (Opsional)': {
      id: 'Raka Pratama (Desainer Grafis & Mentor UMKM)',
      en: 'Raka Pratama (Graphic Designer & SME Mentor)',
    },
    'Harga Tiket atau Biaya Pendaftaran (Opsional)': {
      id: 'Gratis (wajib mendaftar terlebih dahulu)',
      en: 'Free (prior registration required)',
    },
    'Kontak Panitia (Opsional)': {
      id: 'WhatsApp Panitia (isi nomor resmi panitia)',
      en: 'Committee WhatsApp (insert official contact number)',
    },
    'Link Pendaftaran atau RSVP (Opsional)': {
      id: 'Tautan pendaftaran resmi acara (isi link resmi)',
      en: 'Official event registration link (insert official URL)',
    },
    'Logo dan Sponsor (Opsional)': {
      id: '1 slot logo penyelenggara di kiri atas, 2 slot logo mitra di footer',
      en: '1 host logo slot top-left, 2 partner logo slots in footer',
    },
  },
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
    'Tagline Brand': {
      id: 'Mulai Harimu Penuh Rasa bersama Kopi Pagi',
      en: 'Start Your Day Full of Flavor with Morning Coffee',
    },
  },
  'reels-promosi-produk-kickoff': {
    'Topik / Judul Cerita': {
      id: 'Mengapa penting memisahkan uang usaha dan uang pribadi?',
      en: 'Why is it important to separate business money from personal money?',
    },
    'Ide & Isi Cerita': {
      id: 'Karakter pemilik usaha kecil mengalami kesulitan mencatat pengeluaran karena uang usaha bercampur dengan uang pribadi.',
      en: 'A small business owner character struggles to track expenses because business money is mixed with personal spending.',
    },
    'Target Penonton': {
      id: 'Pemilik usaha pemula',
      en: 'First-time small business owners',
    },
    'Gaya Animasi': {
      id: 'Animasi karakter 2D dengan infografis sederhana',
      en: 'Animasi karakter 2D dengan infografis sederhana',
    },
    Durasi: {
      id: '30 detik',
      en: '30 detik',
    },
    Rasio: {
      id: '9:16',
      en: '9:16',
    },
    'Pesan Utama / Penutup': {
      id: 'Pisahkan pencatatan uang usaha dan uang pribadi.',
      en: 'Keep business money and personal expense records separate.',
    },
    'Referensi Visual (Opsional)': {
      id: 'Ritme animasi karakter 2D ilustratif dengan transisi teks kinetik bersih (opsional)',
      en: 'Illustrative 2D character animation rhythm with clean kinetic text transitions (optional)',
    },
    'Palet Warna (Opsional)': {
      id: 'Ungu lembut, putih bersih, dan aksen kuning hangat (opsional)',
      en: 'Soft violet, clean white, and warm amber accents (optional)',
    },
    'Detail Karakter / Narasi / Audio (Opsional)': {
      id: 'Karakter pemilik usaha kecil ekspresif, narasi bahasa Indonesia santai, subtitle singkat per kalimat, SFX bunyi koin dan transisi lembut',
      en: 'Expressive small-business owner character, conversational narration, concise subtitles, and soft coin/transition SFX',
    },
  },
  'explainer-fitur-saas-kickoff': {
    'Nama Aplikasi': {
      id: 'KasirRapi — Aplikasi Rekap Penjualan & Stok UMKM',
      en: 'RapiPOS — Daily Sales & Inventory Tracker for SMEs',
    },
    'Masalah Pengguna': {
      id: 'Rekap pesanan harian dari 3 kanal masih dicatat manual sehingga sering selisih stok di akhir hari',
      en: 'Daily orders from 3 sales channels are logged manually, causing end-of-day stock discrepancies',
    },
    'Daftar Fitur': {
      id: 'Catat transaksi 1 klik, potong stok otomatis, dan ringkasan omzet harian siap ekspor CSV',
      en: 'One-click order logging, automatic inventory deduction, and daily CSV revenue summary',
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
  'film-pendek-brand-story-kickoff': {
    'Nama Brand': {
      id: 'Kopi Lereng Nusantara',
      en: 'Nusantara Slope Coffee',
    },
    'Nilai Brand': {
      id: 'Kemitraan adil bersama petani kopi lokal generasi kedua',
      en: 'Fair partnership with second-generation local coffee farmers',
    },
    'Profil Tokoh': {
      id: 'Perajin sangrai kopi muda usia 29 tahun mengenakan celemek kanvas cokelat',
      en: 'A 29-year-old coffee roaster wearing a brown canvas apron',
    },
    'Latar Tempat': {
      id: 'Kebun kopi berkabut Kintamani hingga kedai kopi kayu hangat',
      en: 'Misty Kintamani coffee hills leading to a warm wooden coffee bar',
    },
    'Tagline Brand': {
      id: 'Setiap Tegukan Menyimpan Perjalanan Panjang',
      en: 'Every Sip Carries a Long Journey',
    },
  },
  'carousel-edukasi-7-slide-kickoff': {
    'Topik Carousel': {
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
    'Tujuan Konten': {
      id: 'Meningkatkan simpan (Save) dan bagikan (Share) untuk evaluasi kas akhir pekan',
      en: 'Increase saves and shares for weekend cash-flow review',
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

  // =========================================================================
  // CR-01: /GOLDENHOUR (mp12-owner-golden)
  // =========================================================================
  'mp12-owner-golden': {
    'Foto Unggahan': {
      id: 'Foto potret setengah badan diambil di luar ruangan saat sore berawan (JPG resolusi HD)',
      en: 'Outdoor half-body portrait photo taken on an overcast afternoon (HD JPG)',
    },
    Lokasi: {
      id: 'Taman terbuka dengan pepohonan dan cahaya matahari sore menjelang matahari terbenam.',
      en: 'Open park with trees and warm late-afternoon sunlight just before sunset.',
    },
    'Arah Cahaya': {
      id: 'Cahaya sore hangat dari kanan belakang membentuk rim light lembut pada rambut dan bahu',
      en: 'Warm late-afternoon sun from back-right forming a soft golden rim light on hair and shoulders',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },

  // =========================================================================
  // CR-02: /BLUEPRINT (mp12-owner-blueprint)
  // =========================================================================
  'mp12-owner-blueprint': {
    'Foto Referensi': {
      id: 'Foto kamera film klasik tampak samping-depan pada latar polos (JPG HD)',
      en: 'Front three-quarter photo of a vintage film camera on a plain surface (HD JPG)',
    },
    'Detail Objek': {
      id: 'Bodi kamera persegi, lensa putar di bagian depan, tombol shutter atas, dan tuas gulung film',
      en: 'Rectangular camera body, front lens barrel, top shutter dial, and film advance lever',
    },
    'Style Blueprint': {
      id: 'Blueprint teknis arsitektural klasik garis putih bersih di atas latar biru tua dengan grid halus',
      en: 'Classic technical blueprint with crisp white linework over deep blueprint blue with a fine grid',
    },
    'Label Teknis': {
      id: 'Tampak depan dan samping, garis proyeksi, penanda bagian utama objek, serta dimensi ilustratif jika diperlukan.',
      en: 'Front and side projections, projection lines, main part callouts, and illustrative dimensions where needed.',
    },
  },

  // =========================================================================
  // CR-03: Upscale 4K Foto Properti & Interior
  // =========================================================================
  'upscale-properti-interior-kickoff': {
    'Jenis Ruangan': {
      id: 'Ruang tamu properti residensial dengan bukaan jendela besar',
      en: 'Residential living room with floor-to-ceiling windows',
    },
    'Daftar Material': {
      id: 'Lantai marmer krem, panel kayu oak, sofa kain linen, dan jendela kaca berbingkai hitam.',
      en: 'Cream marble flooring, oak wood paneling, linen fabric sofa, and black-framed glass windows.',
    },
    'Sumber Cahaya': {
      id: 'Cahaya siang alami dari jendela besar di sebelah kanan ruangan',
      en: 'Natural daylight streaming through large windows on the right side',
    },
    'Kebutuhan Cetak / Digital': {
      id: 'Listing properti, brosur cetak A4, dan katalog web 4K',
      en: 'Property listing gallery, A4 print brochure, and 4K web catalog',
    },
  },

  // =========================================================================
  // CR-04: Sistem Repurposing: 1 Materi Jadi 10 Konten
  // =========================================================================
  'repurposing-1-jadi-10-kickoff': {
    'Topik Materi Utama': {
      id: 'Video edukasi berdurasi 10 menit tentang cara menyusun strategi konten pemasaran untuk bisnis kecil.',
      en: 'A 10-minute educational video on building a practical content marketing strategy for small businesses.',
    },
    'Target Audiens': {
      id: 'Kreator konten, social media specialist, dan tim pemasaran digital pemula',
      en: 'Content creators, social media specialists, and beginner digital marketing teams',
    },
    'Poin Inti Materi': {
      id: 'Menentukan target audiens, memilih pilar konten, membuat hook, menyesuaikan format dengan platform, dan mengukur performa.',
      en: 'Defining target audience, picking content pillars, crafting hooks, adapting formats per platform, and tracking performance.',
    },
  },

  // =========================================================================
  // CR-05: Thumbnail YouTube (mp12-n01)
  // =========================================================================
  'mp12-n01': {
    Topik: {
      id: 'Tutorial membuat video cinematic menggunakan AI dari nol untuk pemula',
      en: 'Beginner tutorial on creating cinematic videos using AI from scratch',
    },
    'Target Audiens': {
      id: 'Penonton usia remaja akhir hingga dewasa yang ingin belajar membuat video cinematic menggunakan AI.',
      en: 'Late-teen to adult YouTube viewers who want to learn how to make cinematic videos with AI.',
    },
    'Judul Video': {
      id: 'Cara Membuat Video Cinematic dengan AI dari Nol dalam 15 Menit',
      en: 'How to Make a Cinematic Video with AI from Scratch in 15 Minutes',
    },
    'Identitas Visual': {
      id: 'Palet sinematik biru gelap dan amber hangat, ekspresi fokus memegang kamera/laptop, teks tebal kontras tinggi mudah dibaca di layar HP',
      en: 'High-contrast deep teal and warm amber cinematic palette, focused expression, bold mobile-legible headline text',
    },
    'Batas Kata': {
      id: 'Maksimal 3 kata singkat (contoh teks thumbnail: "FILM AI SINEMATIK")',
      en: 'Maximum 3 punchy words (e.g., thumbnail text: "AI CINEMA GUIDE")',
    },
  },

  // =========================================================================
  // CR-06: Remaining 12 Visual Shortcuts (100% scenario-coherent in ID & EN)
  // =========================================================================
  'mp13-cheat-throughobject': {
    'Foto Unggahan': {
      id: 'Foto potret setengah badan seseorang duduk di dekat jendela kafe (JPG HD)',
      en: 'Waist-up portrait photo of a person seated beside a cafe window (HD JPG)',
    },
    Objek: {
      id: 'Bingkai jendela kaca berkabut ringan dan siluet dedaunan hijau di tepi frame',
      en: 'Lightly misted glass window frame with soft green foliage silhouettes at the frame edge',
    },
    'Suasana Cahaya': {
      id: 'Cahaya sore alami lembut yang masuk miring dengan bokeh foreground natural',
      en: 'Soft angled afternoon daylight with organic foreground lens bokeh',
    },
    'Batas Edit': {
      id: 'Pertahankan 100% wajah, ekspresi, dan pakaian asli; hanya tambahkan framing objek latar depan dan penyatuan cahaya',
      en: 'Keep face, expression, and outfit 100% intact; add foreground object framing and matching light only',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },
  'mp13-cheat-wormsview': {
    'Foto Unggahan': {
      id: 'Foto seluruh badan subjek berdiri di trotoar area gedung modern (JPG HD)',
      en: 'Full-body photo of a subject standing on a sidewalk near modern city buildings (HD JPG)',
    },
    'Latar Tempat': {
      id: 'Jalanan kota modern dengan deretan gedung kaca tinggi dan langit sore berawan dramatis',
      en: 'Modern city avenue lined with tall glass buildings under a dramatic late-afternoon sky',
    },
    'Suasana Cahaya': {
      id: 'Cahaya sore alami dengan kontras langit dramatis dan bayangan memanjang',
      en: 'Natural late-afternoon light with dramatic sky contrast and elongated shadows',
    },
    'Batas Edit': {
      id: 'Jaga identitas wajah, pakaian, dan proporsi tubuh tetap alami tanpa distorsi aneh pada tangan atau kaki',
      en: 'Preserve facial identity, outfit, and realistic anatomy without warped hands or feet',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },
  'mp13-cheat-freezeaction': {
    'Foto Unggahan': {
      id: 'Foto atlet muda mengenakan pakaian olahraga di lapangan terbuka (JPG HD)',
      en: 'Photo of a young athlete wearing athletic gear on an outdoor court (HD JPG)',
    },
    'Aksi Utama': {
      id: 'Melompat tinggi di udara saat melakukan smash bulu tangkis dengan percikan keringat halus',
      en: 'Leaping mid-air during a badminton smash with crisp motion frozen in place',
    },
    'Suasana Cahaya': {
      id: 'Cahaya stadion terang berkecepatan tinggi dengan rim light tajam memisahkan subjek dari latar',
      en: 'Crisp high-shutter stadium lighting with sharp rim light separating the subject from the background',
    },
    'Batas Edit': {
      id: 'Pertahankan wajah, seragam olahraga, dan proporsi tubuh tetap alami tanpa distorsi jari atau raket',
      en: 'Preserve facial identity, jersey, and natural anatomy without warped fingers or racket',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },
  'mp13-cheat-cloneeffect': {
    'Foto Unggahan': {
      id: 'Foto satu orang subjek yang sama di ruang kerja kreatif berpencahayaan merata (JPG HD)',
      en: 'Single clear photo of the same person inside a brightly lit creative studio (HD JPG)',
    },
    'Jumlah Subjek': {
      id: '3 versi subjek yang sama dalam satu frame komposisi seimbang',
      en: '3 versions of the same subject arranged evenly within one balanced frame',
    },
    Aktivitas: {
      id: 'Satu membaca catatan di kiri, satu menunjuk papan ide di tengah, dan satu memegang cangkir kopi sambil tersenyum di kanan',
      en: 'One reading notes on the left, one pointing at a whiteboard in the center, and one smiling with coffee on the right',
    },
    'Latar Tempat': {
      id: 'Ruang kerja studio minimalis bermeja kayu panjang dengan pencahayaan jendela yang seragam',
      en: 'Minimalist studio workspace with a long wooden table and uniform window lighting',
    },
    'Batas Edit': {
      id: 'Pastikan identitas wajah dan pakaian konsisten di semua klon dengan arah bayangan yang selaras',
      en: 'Keep face identity and outfit consistent across all clones with matching shadow direction',
    },
  },
  'mp13-cheat-symmetricalshot': {
    'Foto Unggahan': {
      id: 'Foto potret atau arsitektur yang ingin dirapikan menjadi simetri tengah sempurna (JPG HD)',
      en: 'Portrait or architectural photo to be reframed into exact center symmetry (HD JPG)',
    },
    'Latar Tempat': {
      id: 'Koridor museum bergaya klasik dengan lengkungan pilar, ubin lantai geometris, dan lampu dinding simetris kiri-kanan',
      en: 'Classic museum corridor with arched pillars, geometric floor tiles, and mirrored wall sconces left and right',
    },
    'Palet Warna': {
      id: 'Krem hangat, terakota lembut, dan aksen hijau zaitun bergaya sinematik rapi',
      en: 'Warm cream, muted terracotta, and soft olive green with clean cinematic balance',
    },
    'Batas Edit': {
      id: 'Pertahankan subjek utama di sumbu tengah tanpa mengubah wajah atau detail pakaian asli',
      en: 'Keep the main subject centered on the symmetry axis without altering original facial features or outfit',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },
  'mp13-cheat-24mmwide': {
    'Foto Unggahan': {
      id: 'Foto pelancong berdiri di sudut jalan kota tua atau tepi pantai saat sore hari (JPG HD)',
      en: 'Photo of a traveler standing along a historic street corner or coastline at dusk (HD JPG)',
    },
    'Latar Tempat': {
      id: 'Dermaga kayu tepi danau pegunungan dengan perbukitan berkabut tipis dan langit senja yang luas',
      en: 'Wooden lakeside pier surrounded by misty mountain hills under an expansive twilight sky',
    },
    'Suasana Cahaya': {
      id: 'Cahaya senja alami yang jernih dengan pantulan langit lembut di permukaan air',
      en: 'Crisp natural dusk light with soft sky reflections across the water surface',
    },
    'Batas Edit': {
      id: 'Pertahankan wajah dan proporsi subjek tetap alami tanpa distorsi sudut lebar berlebihan di tepi frame',
      en: 'Keep subject face and proportions natural without excessive wide-angle edge distortion',
    },
    Rasio: {
      id: '16:9',
      en: '16:9',
    },
  },
  'mp12-owner-xray': {
    'Foto Referensi': {
      id: 'Foto kamera analog klasik tampak samping-depan di atas meja polos (JPG HD)',
      en: 'Three-quarter photo of a vintage analog camera on a clean surface (HD JPG)',
    },
    Objek: {
      id: 'Kamera analog klasik dengan bodi logam, lensa kaca berlapis, dan mekanisme roda gigi internal ilustratif',
      en: 'Vintage analog camera showing its outer metal body, multi-element glass lens, and illustrative internal gears',
    },
    'Gaya X-Ray': {
      id: 'Estetika X-Ray futuristik bersih semi-transparan beraksen biru cyan lembut pada latar studio gelap',
      en: 'Clean semi-transparent futuristic X-Ray aesthetic with subtle cyan edge highlights on a dark studio backdrop',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },
  'mp13-cheat-handwriter': {
    'Teks Asli': {
      id: 'Catatan Pagi: Fokus selesaikan 3 prioritas utama hari ini sebelum membuka pesan lainnya.',
      en: 'Morning Note: Finish your top 3 priorities today before checking new messages.',
    },
    'Gaya Tinta': {
      id: 'Tinta pulpen gel biru tua yang rapi, natural, dan sedikit miring di buku jurnal',
      en: 'Neat, natural dark-blue gel-pen ink with a gentle slant in a personal journal',
    },
    'Tekstur Media': {
      id: 'Kertas buku catatan krem bergaris tipis bertekstur serat halus di atas meja kayu hangat',
      en: 'Cream lightly-ruled textured notebook paper resting on a warm wooden desk',
    },
    'Suasana Cahaya': {
      id: 'Cahaya jendela pagi alami lembut dari samping kiri dengan bayangan halus',
      en: 'Soft natural morning window light from the left with gentle paper shadows',
    },
    Rasio: {
      id: '4:5',
      en: '4:5',
    },
  },
  'mp13-cheat-360view': {
    'Foto Referensi': {
      id: 'Foto produk tampak depan sepatu lari / botol termos / tas kerja berlatar polos (JPG HD)',
      en: 'Front-view product photo of a sneaker, insulated tumbler, or backpack on a clean backdrop (HD JPG)',
    },
    'Detail Objek': {
      id: 'Bentuk bodi utama, tekstur bahan, jahitan, tutup/sol, dan posisi label produk tampak 4 sudut seragam',
      en: 'Main body silhouette, material texture, stitching, lid/sole, and label placement across 4 consistent angles',
    },
    'Warna Latar': {
      id: 'Putih abu-abu studio netral dengan bayangan kontak halus yang seragam di semua sudut',
      en: 'Neutral light-gray studio backdrop with matching soft contact shadows across all angles',
    },
    'Batas Perubahan': {
      id: 'Pertahankan 100% bentuk, proporsi, warna, jahitan, dan logo produk asli tanpa menambah elemen baru',
      en: 'Preserve 100% of original shape, proportions, colors, stitching, and branding without inventing new details',
    },
    Rasio: {
      id: '1:1',
      en: '1:1',
    },
  },
  'mp12-owner-restore': {
    'Foto Arsip': {
      id: 'Foto potret keluarga lawas cetak kertas tahun 1988 yang telah dipindai (JPG)',
      en: 'Scanned 1988 printed family portrait photo with visible aging (JPG)',
    },
    'Jenis Kerusakan': {
      id: 'Garis lipatan diagonal di sudut kanan, goresan tipis di latar, bintik debu, dan warna kertas menguning',
      en: 'Diagonal paper crease on the right corner, fine surface scratches, dust specks, and yellowed paper cast',
    },
    'Tingkat Restorasi': {
      id: 'Restorasi alami tingkat sedang — bersihkan kerusakan sambil menjaga grain film dan karakter foto asli',
      en: 'Natural moderate restoration — repair physical damage while preserving authentic film grain and photo character',
    },
    'Batas Perubahan': {
      id: 'Bentuk wajah asli, ekspresi mata, gaya rambut, motif pakaian, dan latar rumah lama tetap setia pada foto asli',
      en: 'Original facial geometry, eye expression, hairstyle, clothing patterns, and historic home background intact',
    },
  },
  'mp12-owner-upscale': {
    'Foto Unggahan': {
      id: 'Foto produk atau potret beresolusi rendah (720px) dengan sedikit blur kompresi (JPG)',
      en: 'Low-resolution (720px) product or portrait photo with mild compression softness (JPG)',
    },
    'Resolusi Target': {
      id: '4K tajam (3840x2160) siap cetak brosur A3 dan tampilan katalog layar retina',
      en: 'Crisp 4K (3840x2160) ready for A3 print brochures and high-DPI web catalogs',
    },
    'Artefak yang Ditemukan': {
      id: 'Blok kompresi JPEG di latar, tepi garis bergerigi, dan detail teks kecil agak kabur',
      en: 'JPEG compression blocks in the backdrop, jagged edges, and soft small lettering',
    },
    'Detail yang Harus Dijaga': {
      id: 'Detail mata dan tekstur kulit alami, tulisan kecil pada label, serta garis lurus bingkai bangunan',
      en: 'Eye sharpness and natural skin texture, small printed label lettering, and straight architectural lines',
    },
  },
  'mp12-owner-colorize': {
    'Foto Hitam Putih': {
      id: 'Foto potret hitam-putih kakek dan nenek di teras rumah tahun 1970-an (JPG hasil scan)',
      en: 'Scanned 1970s black-and-white portrait of grandparents standing on a home porch (JPG)',
    },
    'Era/Referensi Warna': {
      id: 'Dekade 1970-an di Indonesia dengan nuansa warna film analog klasik yang lembut dan alami',
      en: '1970s era with understated, authentic analog film color tones',
    },
    'Tingkat Realisme': {
      id: 'Warna kulit natural realistis, saturasi sedang tidak berlebihan, dan bayangan hangat sesuai era foto',
      en: 'Realistic natural skin tones, restrained saturation, and period-accurate warm shadows',
    },
    'Bagian Tidak Pasti': {
      id: 'Warna asli kemeja dan dinding teras tidak diketahui — gunakan palet netral klasik (krem, biru pudar, cokelat kayu)',
      en: 'Exact original shirt and porch wall colors are unknown — apply restrained period-plausible neutrals',
    },
  },

  // =========================================================================
  // WS-06: Short Movie Cinematic (fictional story — zero ad/product wording)
  // =========================================================================
  'short-movie-cinematic-kickoff': {
    'Judul / Tema Cerita': {
      id: 'Surat Terakhir di Stasiun Hujan — Tentang penantian dan keberanian melepas masa lalu',
      en: 'The Last Letter at Rain Station — A quiet story about waiting and finding the courage to let go',
    },
    Genre: {
      id: 'Drama Sinematik',
      en: 'Drama Sinematik',
    },
    'Sinopsis / Ide Cerita': {
      id: 'Seorang penjaga jam stasiun tua menemukan amplop tanpa alamat yang tertinggal di bangku peron saat hujan deras. Ia berpacu dengan kereta terakhir malam itu untuk mengembalikannya kepada pemiliknya sebelum pintu gerbong tertutup.',
      en: 'An aging station clockkeeper discovers an unaddressed envelope left on a rain-soaked platform bench. He races against the midnight train to return it before the doors close forever.',
    },
    'Karakter Utama': {
      id: 'Bima (52 tahun, penjaga jam stasiun berjaket wol gelap, tenang namun penyayang) dan Nadia (26 tahun, pelukis muda bermantel krem yang hendak pindah kota)',
      en: 'Bima (52, quiet station clockkeeper in a dark wool coat) and Nadia (26, young painter in a beige trench coat leaving town)',
    },
    'Latar Tempat & Waktu': {
      id: 'Stasiun kereta api tua bergaya kolonial, peron berkanopi besi, malam hari saat hujan gerimis tahun 1998',
      en: 'Historic colonial-era train station with iron-canopy platforms during a rainy late night in 1998',
    },
    'Suasana Visual': {
      id: 'Moody, hangat lampu tungsten peron berpadu pantulan biru dingin hujan di rel, gaya lensa anamorphic 35mm',
      en: 'Moody warm tungsten platform lamps against cool blue rain reflections on steel rails, 35mm anamorphic cinema look',
    },
    'Durasi Target': {
      id: '90 detik',
      en: '90 detik',
    },
    'Rasio Video': {
      id: '16:9',
      en: '16:9',
    },
    'Dialog / Narasi': {
      id: 'Tanpa dialog panjang — hanya 2 baris narasi puitis lembut di awal dan akhir, sisanya bercerita lewat ekspresi dan bahasa tubuh',
      en: 'Minimal dialogue — two gentle poetic voiceover lines opening and closing the film, relying on visual storytelling',
    },
    'Gaya Audio': {
      id: 'Alunan piano lembut dan cello melankolis, dipadukan suara rintik hujan, detak jam stasiun, dan deru jauh kereta api',
      en: 'Intimate solo piano and melancholic cello layered with rainfall, ticking station clocks, and distant train rumble',
    },
    'Referensi Visual (Opsional)': {
      id: 'Pencahayaan sinematik ala film drama Asia berlatar hujan malam dengan komposisi tenang dan depth-of-field dangkal',
      en: 'Atmospheric night-rain cinema lighting with composed wide shots and shallow depth of field',
    },
  },

  // =========================================================================
  // Additional visual/editorial prompts audited in WS-03
  // =========================================================================
  'mp12-proofread': {
    'Teks Asli': {
      id: 'Dengan ini kami informasikan bahwasanya rapat koordinasi bulanan akan dilaksanakan pada hari Senin mendatang jam 09.00 pagi secara online lewat link meeting.',
      en: 'We hereby would like to inform you that the monthly coordination meeting will be held next Monday at 9:00 AM online via the meeting link.',
    },
    Bahasa: {
      id: 'Bahasa Indonesia',
      en: 'Bahasa Indonesia',
    },
    Tone: {
      id: 'Profesional & Jelas',
      en: 'Profesional & Jelas',
    },
    'Konteks Publikasi': {
      id: 'Email pengumuman resmi untuk tim internal dan mitra kerja lintas divisi',
      en: 'Official announcement email for internal teams and cross-functional partners',
    },
  },
  'mp12-notulen': {
    'Transkrip/Catatan Rapat': {
      id: 'Rapat produk 15 Mei: Fitur pencarian sudah siap uji beta Jumat ini; Raka cek performa mobile; Dina siapkan panduan pengguna; peluncuran diputuskan setelah uji coba selesai.',
      en: 'May 15 product sync: Search update ready for Friday beta; Raka audits mobile performance; Dina prepares user guide; launch scheduled after beta sign-off.',
    },
    'Daftar Peserta': {
      id: 'Lead Produk (Budi), Frontend Engineer (Raka), Content & UX Writer (Dina)',
      en: 'Product Lead (Budi), Frontend Engineer (Raka), UX Writer (Dina)',
    },
    Tanggal: {
      id: '15 Mei 2026',
      en: 'May 15, 2026',
    },
    'Tujuan Rapat': {
      id: 'Menyelaraskan kesiapan uji beta fitur pencarian dan pembagian tugas tim sebelum rilis',
      en: 'Align on beta readiness for the search feature and finalize pre-release owners',
    },
  },
  'mp12-landscape': {
    'Jenis Lanskap': {
      id: 'Lembah pegunungan berkabut dengan sungai jernih dan hutan pinus bertingkat',
      en: 'Misty alpine valley with a winding river and layered pine forests',
    },
    Waktu: {
      id: 'Fajar pagi (sunrise) dengan kabut tipis keemasan dan cahaya matahari rendah',
      en: 'Early sunrise with golden morning mist and low grazing sunlight',
    },
    Cuaca: {
      id: 'Cerah berkabut tipis dengan awan lembut di puncak pegunungan',
      en: 'Clear with light morning mist and soft clouds above the mountain peaks',
    },
    Mood: {
      id: 'Hangat & Natural',
      en: 'Hangat & Natural',
    },
    Rasio: {
      id: '16:9',
      en: '16:9',
    },
  },
  'mp12-city-lifestyle': {
    Lokasi: {
      id: 'Kawasan pejalan kaki Jakarta / Tokyo modern dengan kafe sudut jalan dan pepohonan rindang',
      en: 'Walkable modern Tokyo / Jakarta street district with corner cafes and tree-lined sidewalks',
    },
    Waktu: {
      id: 'Sore hari menjelang senja dengan cahaya hangat menyinari fasad gedung',
      en: 'Late afternoon golden hour casting warm light across street facades',
    },
    Aktivitas: {
      id: 'Pejalan kaki santai membawa tas kain melintasi zebra cross di depan kafe',
      en: 'Casual pedestrians carrying tote bags crossing a sunlit street outside a corner cafe',
    },
    'Demografi Subjek': {
      id: 'Pekerja muda dan pengunjung kafe perkotaan usia 22–38 tahun',
      en: 'Urban young professionals and cafe visitors aged 22–38',
    },
    'Gaya Dokumenter': {
      id: 'Candid street photography natural dengan lensa 35mm dan warna film lembut',
      en: 'Natural candid 35mm street photography with understated film tones',
    },
  },
  'mp12-cyberpunk-city': {
    'Skala Kota': {
      id: 'Metropolis futuristik bertingkat padat dengan gedung pencakar langit dan jembatan pejalan kaki kaca',
      en: 'Dense multi-level futuristic metropolis with towering skyscrapers and glass skybridges',
    },
    'Elemen Teknologi': {
      id: 'Papan neon holografik vertikal, kereta layang magnetik, dan layar informasi jalanan yang memantul di aspal basah',
      en: 'Vertical holographic neon signs, elevated maglev transit, and street displays reflecting on wet asphalt',
    },
    Waktu: {
      id: 'Tengah malam selepas hujan gerimis dengan kabut tipis dan pantulan lampu neon',
      en: 'Midnight after light rain with thin mist and vivid neon reflections',
    },
    Mood: {
      id: 'Sinematik & Dramatis',
      en: 'Sinematik & Dramatis',
    },
    Rasio: {
      id: '16:9',
      en: '16:9',
    },
  },
  'mp12-neon-desert': {
    'Jenis Gurun': {
      id: 'Bukit pasir luas bergelombang di bawah langit malam berbintang jernih',
      en: 'Sweeping sand dunes beneath a crisp star-filled night sky',
    },
    'Objek Futuristis': {
      id: 'Gerbang cahaya geometris minimalis dan monolith kaca bercahaya lembut di puncak bukit pasir',
      en: 'Minimalist geometric light portals and softly glowing glass monoliths atop the dunes',
    },
    Waktu: {
      id: 'Senja biru (blue hour) menjelang malam dengan kontras cakrawala jernih',
      en: 'Blue hour twilight transitioning to night against a crisp desert horizon',
    },
    'Palet Warna': {
      id: 'Ungu violet, cyan lembut, biru malam pekat, dan pasir hangat berkilau tipis',
      en: 'Violet, soft cyan, deep twilight blue, and warmly lit sand ripples',
    },
    Rasio: {
      id: '16:9',
      en: '16:9',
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
  'poster-acara-undangan': {
    produk: { id: 'Workshop Praktik Digital Marketing UMKM 2026', en: '2026 Practical SME Digital Marketing Workshop' },
    audiens: { id: 'Pemilik usaha kecil, mahasiswa, dan komunitas lokal', en: 'Small business owners, students, and local community members' },
    topik: { id: 'Poster acara & undangan digital dengan jadwal, lokasi, dan RSVP jelas', en: 'Event poster & digital invitation with clear schedule, venue, and RSVP' },
    pesan: { id: 'Informasi tanggal, waktu, tempat, dan cara daftar terbaca rapi dalam sekali lihat', en: 'Date, time, venue, and registration steps legible at a glance' },
  },
  'poster-carousel': {
    produk: { id: 'Panduan Pengelolaan Arus Kas UMKM', en: 'SME Cash-Flow Management Guide' },
    audiens: { id: 'Pemilik usaha kecil dan kreator digital pemula', en: 'Small business owners and beginner digital creators' },
    topik: { id: '5 kesalahan pencatatan kas yang bikin omzet ramai tapi kas tipis', en: '5 cash-tracking mistakes that leave busy shops low on cash' },
    pesan: { id: 'Langkah praktis yang bisa langsung dicoba hari ini', en: 'Practical steps you can apply right away today' },
  },
  'thumbnail-youtube': {
    produk: {
      id: 'Video Tutorial Membuat Video Cinematic dengan AI dalam 15 Menit',
      en: '15-Minute AI Cinematic Video Tutorial',
    },
    audiens: {
      id: 'Penonton usia remaja akhir hingga dewasa yang ingin belajar membuat video cinematic menggunakan AI',
      en: 'Late-teen to adult YouTube viewers interested in making cinematic videos with AI',
    },
    topik: {
      id: 'Cara membuat video cinematic dengan AI dari nol tanpa peralatan mahal',
      en: 'How to create cinematic videos with AI from scratch without expensive gear',
    },
    pesan: {
      id: 'Teks maksimal 3 kata kontras tinggi + komposisi wajah dan visual utama yang langsung terbaca di layar HP',
      en: 'Max 3 high-contrast words + bold focal visual that stays legible on mobile screens',
    },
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
  'presentasi-umum': {
    produk: { id: 'Evaluasi Kinerja Program Kerja & Rencana Kuartal Berikutnya', en: 'Program Performance Review & Next-Quarter Action Plan' },
    audiens: { id: 'Tim lintas divisi, pimpinan, atau peserta seminar umum', en: 'Cross-functional teams, leadership, or general seminar attendees' },
    topik: { id: 'Presentasi 10 slide yang ringkas, runtut, dan mudah dipahami audiens', en: 'Concise, structured 10-slide presentation tailored for clarity' },
    pesan: { id: 'Satu pesan inti per slide dengan saran visual dan catatan pembicara praktis', en: 'One core message per slide with visual cues and practical speaker notes' },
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
    produk: { id: 'Aplikasi Web Statis Katalog Produk (React + Vite)', en: 'Static Product Catalog Web App (React + Vite)' },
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
 * Checks whether a string looks like an instructional prompt hint rather than a concrete example value.
 */
function isInstructionalHintText(value: string): boolean {
  return /^(tempel|masukkan|isikan|tuliskan|jelaskan|sebutkan|pilih|unggah|paste|enter|input|describe|write|select|upload|detail spesifik|specific detail for)\b/i.test(
    value.trim()
  );
}

/**
 * Generates a concrete, context-coherent example value for a free-text/textarea
 * variable using the resolved context placeholder dictionary (never hazardous global
 * regex leaks) and category domain scenarios — strictly rejecting instructional hints
 * or generic fallback wording.
 */
function buildDomainCoherentTextExample(
  def: PromptVariableDefinition,
  context: ExamplePromptContext,
  lang: AppLanguage
): string {
  const categoryId = context.categoryId;
  const scenario = categoryId ? CATEGORY_DOMAIN_SCENARIOS[categoryId] : undefined;
  const key = def.name.trim().toLowerCase();

  // Prefer explicit context-resolved placeholder when it carries concrete domain phrasing
  const rawHint = resolveVariablePlaceholder(
    def.name,
    lang,
    lang === 'en' ? def.placeholderEn : def.placeholder,
    context
  );
  const cleanedHint = rawHint
    .replace(/^(mis\.|misalnya|contoh|e\.g\.|example)\s*[:\-]?\s*/i, '')
    .trim();

  // Category-scenario anchor for broad shared core fields when not overridden by prompt/guide
  if (scenario) {
    if (
      /^(nama produk|produk|produk\/layanan|produk\/jasa|produk\/kampanye|brand\/produk|jenis produk)$/.test(
        key
      )
    ) {
      return scenario.produk[lang];
    }
    if (
      /^(audiens|target audiens|target pasar|target pengguna|target pembeli|target pelanggan|audiens presentasi|persona)$/.test(
        key
      )
    ) {
      return scenario.audiens[lang];
    }
    if (/^(topik|topik video|topik materi|topik materi utama|judul|tema)$/.test(key)) {
      return scenario.topik[lang];
    }
    if (
      /^(pesan utama|tujuan utama|tujuan proyek|tujuan konten|tujuan bisnis|manfaat utama)$/.test(
        key
      )
    ) {
      return scenario.pesan[lang];
    }
  }

  if (cleanedHint.length > 0 && !isInstructionalHintText(cleanedHint)) {
    return cleanedHint;
  }

  // Final domain-anchored fallback (never UMKM by default, never "Contoh [Var]")
  if (scenario) {
    return `${scenario.produk[lang]} — ${scenario.topik[lang]}`;
  }
  return lang === 'en'
    ? `Focused ${def.name} details matching the active scenario`
    : `Detail ${def.name} yang relevan dengan skenario proyek aktif`;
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

  // CR-13: Detect whether `promptOverrides` defines a full narrative/domain scenario
  // (at least 2 free-text fields matching this prompt's variables) vs a lightweight
  // control-value normalizer. When a full curated scenario is active, NEVER mix in
  // unrelated free-text `explicitDefaults` from another scenario!
  const curatedMatchedTextFieldCount = promptOverrides
    ? variableDefinitions.filter(
        (def) =>
          Boolean(promptOverrides[def.name]?.[lang]) &&
          !(def.options && def.options.length > 0)
      ).length
    : 0;
  const isAtomicCuratedScenario = curatedMatchedTextFieldCount >= 2;

  const result: Record<string, string> = {};

  for (const def of variableDefinitions) {
    // 1. Curated prompt-specific bilingual override (primary coherent scenario source)
    const curatedOverride = promptOverrides?.[def.name]?.[lang];
    if (curatedOverride) {
      const normalized = normalizeExampleForControl(curatedOverride, def);
      if (normalized) {
        result[def.name] = normalized;
        continue;
      }
    }

    // 2. Existing guide/prompt defaultVariables — ONLY used when no separate atomic
    //    curated scenario is overriding this prompt's domain narrative (prevents mixed
    //    context such as skincare fields combined with cashflow defaults!).
    const preset = explicitDefaults?.[def.name]?.trim();
    if (preset && (!isAtomicCuratedScenario || (def.options && def.options.length > 0))) {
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

    // 4. Context-coherent text/textarea example (bilingual ID & EN)
    result[def.name] = buildDomainCoherentTextExample(def, context, lang);
  }

  return result;
}
