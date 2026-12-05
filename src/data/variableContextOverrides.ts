import type { CategoryId } from '../types/playbook';

export interface BilingualPlaceholderEntry {
  id: string;
  en: string;
  labelEn?: string;
}

/**
 * Level 1 & Level 2: Prompt-specific (and promptId::pathwayId) placeholder overrides.
 * Guarantees exact contextual relevance for CR-01..CR-06, all 14 Visual Shortcuts,
 * Short Movie Cinematic, and prompts with specialized field semantics.
 */
export const PROMPT_PLACEHOLDER_OVERRIDES: Record<
  string,
  Record<string, BilingualPlaceholderEntry>
> = {
  // CR-01: /GOLDENHOUR
  'mp12-owner-golden': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto potret atau pemandangan luar ruang asli (JPG/PNG) yang diunggah bersama prompt',
      en: 'e.g., 1 original outdoor portrait or landscape photo (JPG/PNG) uploaded with this prompt',
    },
    Lokasi: {
      id: 'Contoh: Taman terbuka saat sore hari, dengan pepohonan dan cahaya hangat.',
      en: 'e.g., Open park in the late afternoon, with trees and warm sunlight.',
    },
    'Arah Cahaya': {
      id: 'Contoh: Cahaya sore hangat dari sisi kanan belakang membentuk rim light lembut',
      en: 'e.g., Warm late-afternoon backlight from the back-right creating a soft rim light',
    },
    Rasio: {
      id: 'Contoh: 4:5 (Instagram), 16:9 (lanskap), atau ikuti rasio foto asli',
      en: 'e.g., 4:5 (Instagram), 16:9 (landscape), or match original photo ratio',
    },
  },

  // CR-02: /BLUEPRINT
  'mp12-owner-blueprint': {
    'Foto Referensi': {
      id: 'Contoh: 1 foto jelas objek (kamera, sepeda, mesin kopi, atau jam tangan) yang diunggah bersama prompt',
      en: 'e.g., 1 clear photo of an object (camera, bicycle, espresso machine, or watch) uploaded with this prompt',
    },
    'Detail Objek': {
      id: 'Contoh: Bentuk bodi utama, tombol kontrol, lengkungan pegangan, dan detail mekanis sesuai foto referensi',
      en: 'e.g., Main body silhouette, control dials, handle curvature, and visible external components from the reference photo',
    },
    'Style Blueprint': {
      id: 'Contoh: Blueprint teknis klasik garis putih rapi di atas latar biru tua dengan grid halus',
      en: 'e.g., Classic technical blueprint with crisp white linework over deep blueprint blue with subtle grid',
    },
    'Label Teknis': {
      id: 'Contoh: Tampak depan, tampak samping, garis ukur ilustratif, dan nama bagian objek.',
      en: 'e.g., Front view, side view, illustrative dimension lines, and object part callouts.',
    },
  },

  // CR-05: Thumbnail YouTube (mp12-n01)
  'mp12-n01': {
    Topik: {
      id: 'Contoh: Tutorial membuat video cinematic menggunakan AI untuk pemula',
      en: 'e.g., Beginner tutorial on making cinematic videos using AI',
    },
    'Target Audiens': {
      id: 'Contoh: Penonton YouTube remaja akhir hingga dewasa yang ingin belajar membuat video cinematic dengan AI',
      en: 'e.g., Late-teen to adult YouTube viewers interested in learning AI cinematic video creation',
    },
    'Judul Video': {
      id: 'Contoh: Cara Membuat Video Cinematic dengan AI dari Nol dalam 15 Menit',
      en: 'e.g., How to Make a Cinematic Video with AI from Scratch in 15 Minutes',
    },
    'Identitas Visual': {
      id: 'Contoh: Kontras warna sinematik biru gelap & amber hangat, ekspresi fokus, teks tebal mudah dibaca di layar HP',
      en: 'e.g., High-contrast deep blue & warm amber cinematic palette, focused expression, bold mobile-legible title text',
    },
    'Batas Kata': {
      id: 'Contoh: 2–4 kata singkat yang kuat (mis. "FILM AI 15 MENIT")',
      en: 'e.g., 2–4 punchy words (e.g., "AI FILM IN 15M")',
    },
  },

  // CR-06: Remaining 12 Visual Shortcuts
  'mp13-cheat-throughobject': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto potret setengah badan asli (JPG/PNG) dengan wajah terlihat jelas',
      en: 'e.g., 1 original waist-up portrait photo (JPG/PNG) with a clear face',
    },
    Objek: {
      id: 'Contoh: Bingkai jendela kaca berkabut, celah dedaunan hijau, atau gelas kaca bening di tepi frame',
      en: 'e.g., Misty glass window frame, green foliage foreground, or clear glassware at the edge of the frame',
    },
    'Suasana Cahaya': {
      id: 'Contoh: Cahaya sore alami yang masuk miring dengan bokeh lembut di latar depan',
      en: 'e.g., Soft angled afternoon daylight with natural foreground lens bokeh',
    },
    'Batas Edit': {
      id: 'Contoh: Pertahankan 100% wajah, ekspresi, dan pakaian asli; hanya tambahkan framing foreground & penyatuan cahaya',
      en: 'e.g., Keep face, expression, and outfit 100% intact; add foreground framing and matching light only',
    },
  },
  'mp13-cheat-wormsview': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto subjek berdiri penuh atau bangunan yang diunggah bersama prompt',
      en: 'e.g., 1 full-body subject or architectural photo uploaded with this prompt',
    },
    'Latar Tempat': {
      id: 'Contoh: Jalanan kota modern dengan gedung tinggi menjulang dan langit berawan dramatis',
      en: 'e.g., Modern city street framed by towering buildings and a dramatic sky',
    },
    'Suasana Cahaya': {
      id: 'Contoh: Cahaya matahari miring cerah dengan kontras bayangan tegas dan langit biru keemasan',
      en: 'e.g., Crisp angled sunlight with defined shadows and a golden-blue sky',
    },
    'Batas Edit': {
      id: 'Contoh: Jaga kemiripan wajah, rambut, dan pakaian asli tanpa distorsi anatomi berlebihan',
      en: 'e.g., Preserve original face, hair, and outfit without unnatural facial distortion',
    },
  },
  'mp13-cheat-freezeaction': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto subjek bergerak atau produk minuman/kuliner (JPG/PNG)',
      en: 'e.g., 1 photo of an action subject or beverage/food item (JPG/PNG)',
    },
    'Aksi Utama': {
      id: 'Contoh: Percikan air dingin dan es batu melayang di sekitar botol, atau lompatan dinamis dengan kain berkibar',
      en: 'e.g., Crisp water splashes and ice cubes suspended around the bottle, or a mid-air jump with flowing fabric',
    },
    'Suasana Cahaya': {
      id: 'Contoh: Cahaya flash studio berkecepatan tinggi dengan rim light tajam pada setiap tetesan',
      en: 'e.g., High-speed studio strobe lighting with crisp rim highlights on every droplet',
    },
    'Batas Edit': {
      id: 'Contoh: Jaga bentuk produk/label atau identitas wajah tetap 100% akurat dan bebas artefak',
      en: 'e.g., Keep product silhouette/label or subject identity 100% accurate and artifact-free',
    },
  },
  'mp13-cheat-cloneeffect': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto subjek dalam ruangan atau lokasi terbuka dengan pencahayaan stabil',
      en: 'e.g., 1 photo of a subject in a well-lit indoor or outdoor setting',
    },
    'Jumlah Subjek': {
      id: 'Contoh: 4 kemunculan subjek yang sama dalam satu frame (komposisi berjarak rapi)',
      en: 'e.g., 4 appearances of the same subject in one frame (cleanly spaced)',
    },
    Aktivitas: {
      id: 'Contoh: Berjalan masuk, duduk membaca buku, menyeruput kopi, dan menatap keluar jendela',
      en: 'e.g., Walking in, sitting to read a book, sipping coffee, and looking out the window',
    },
    'Latar Tempat': {
      id: 'Contoh: Studio kerja modern berlantai kayu dengan jendela besar dan pencahayaan konsisten',
      en: 'e.g., Modern wooden-floor creative studio with large windows and consistent daylight',
    },
    'Batas Edit': {
      id: 'Contoh: Wajah, rambut, warna kulit, dan pakaian harus identik pada semua klon tanpa tumpang tindih canggung',
      en: 'e.g., Face, hair, skin tone, and outfit must stay identical across every clone without awkward overlap',
    },
  },
  'mp13-cheat-symmetricalshot': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto subjek atau objek yang ingin diposisikan di sumbu simetris tengah',
      en: 'e.g., 1 photo of a subject or object to center in a symmetrical composition',
    },
    'Latar Tempat': {
      id: 'Contoh: Koridor museum berlengkung klasik atau fasad bangunan modern dengan garis simetris kiri-kanan',
      en: 'e.g., Classic arched museum corridor or symmetrical modern facade with balanced left-right lines',
    },
    'Palet Warna': {
      id: 'Contoh: Pastel hangat krem, hijau sage, dan aksen terakota lembut ala sinematografi editorial',
      en: 'e.g., Warm cream pastel, sage green, and soft terracotta editorial cinema palette',
    },
    'Batas Edit': {
      id: 'Contoh: Posisikan subjek tepat di tengah tanpa mengubah bentuk wajah atau proporsi objek asli',
      en: 'e.g., Center the subject cleanly without altering facial features or original object proportions',
    },
  },
  'mp13-cheat-24mmwide': {
    'Foto Unggahan': {
      id: 'Contoh: 1 foto potret atau adegan jalanan yang ingin diperluas ruang sekitarnya',
      en: 'e.g., 1 portrait or street photo whose surrounding environment should be expanded',
    },
    'Latar Tempat': {
      id: 'Contoh: Alun-alun kota bersejarah dengan pepohonan, bangku taman, dan perspektif jalan luas',
      en: 'e.g., Historic city plaza with trees, park benches, and a wide street perspective',
    },
    'Suasana Cahaya': {
      id: 'Contoh: Cahaya siang mendung lembut (soft overcast) agar bayangan merata di seluruh sudut lebar',
      en: 'e.g., Soft overcast daylight for balanced exposure across the full wide frame',
    },
    'Batas Edit': {
      id: 'Contoh: Tempatkan wajah di zona aman tengah agar tidak terdistorsi tepi lensa wide 24mm',
      en: 'e.g., Keep faces in the safe center zone to avoid 24mm wide-angle edge distortion',
    },
  },
  'mp12-owner-xray': {
    Objek: {
      id: 'Contoh: Kamera mirrorless klasik, jam tangan mekanis, atau headphone over-ear',
      en: 'e.g., Classic mirrorless camera, mechanical wristwatch, or over-ear headphones',
    },
    'Gaya X-Ray': {
      id: 'Contoh: Ilustrasi X-ray transparan bernuansa biru cyan & putih bercahaya di atas latar gelap bersih',
      en: 'e.g., Translucent cyan-blue and luminous white X-ray artistic illustration on a clean dark backdrop',
    },
    'Bagian yang Ditonjolkan': {
      id: 'Contoh: Susunan lensa, roda gigi mekanis, dan kontur rangka luar secara artistik-ilustratif',
      en: 'e.g., Layered optics, mechanical gears, and outer shell silhouette presented artistically',
    },
    Rasio: {
      id: 'Contoh: 4:5 (poster vertikal) atau 16:9 (tampilan layar lebar)',
      en: 'e.g., 4:5 (vertical poster) or 16:9 (widescreen display)',
    },
  },
  'mp13-cheat-handwriter': {
    'Teks Asli': {
      id: 'Contoh: Mulai dari langkah kecil hari ini, konsistensi akan membawa hasil besar.',
      en: 'e.g., Start with one small step today; steady consistency builds lasting results.',
    },
    'Gaya Tinta': {
      id: 'Contoh: Tulisan tangan rapi pena gel hitam sedikit miring, natural seperti catatan jurnal pribadi',
      en: 'e.g., Neat slightly slanted black gel-pen handwriting, natural like a personal journal note',
    },
    'Tekstur Media': {
      id: 'Contoh: Kertas buku catatan krem bertekstur serat halus dengan tepi halaman alami',
      en: 'e.g., Warm cream textured notebook paper with subtle grain and natural page edges',
    },
    'Suasana Cahaya': {
      id: 'Contoh: Cahaya pagi lembut dari jendela samping dengan bayangan daun tipis di sudut kertas',
      en: 'e.g., Soft morning window light from the side casting delicate foliage shadows across the corner',
    },
  },
  'mp13-cheat-360view': {
    'Foto Referensi': {
      id: 'Contoh: 1 foto tampak depan produk (botol, tas, sepatu) atau karakter yang jelas dan tajam',
      en: 'e.g., 1 crisp front-view photo of a product (bottle, bag, sneaker) or original character',
    },
    'Detail Objek': {
      id: 'Contoh: Bentuk bodi utama, tekstur kulit/logam, jahitan, warna dominan, dan aksen khas pada foto referensi',
      en: 'e.g., Main silhouette, material texture, stitching, primary colors, and signature accents from the reference',
    },
    'Warna Latar': {
      id: 'Contoh: Abu-abu studio netral muda (#F3F4F6) atau putih bersih dengan bayangan lantai lembut',
      en: 'e.g., Light neutral studio gray (#F3F4F6) or clean white with soft floor contact shadows',
    },
    'Batas Perubahan': {
      id: 'Contoh: Jaga proporsi, warna, dan detail identik di 4 sudut; jangan mengarang logo/teks pada sisi yang tidak terlihat',
      en: 'e.g., Keep proportions, colors, and details consistent across all 4 angles; never invent unseen back logos/text',
    },
  },
  'mp12-owner-restore': {
    'Foto Arsip': {
      id: 'Contoh: 1 foto cetak lama hasil scan (potret keluarga/kenangan) yang ingin direstorasi',
      en: 'e.g., 1 scanned archival printed photo (family portrait or keepsake) to restore',
    },
    'Jenis Kerusakan': {
      id: 'Contoh: Goresan tipis, lipatan kertas, warna pudar kekuningan, dan tepi sedikit buram',
      en: 'e.g., Fine scratches, paper creases, faded yellowing tones, and mild edge blur',
    },
    'Batas Perubahan': {
      id: 'Contoh: Perbaiki kerusakan fisik saja; pertahankan 100% bentuk wajah, ekspresi, dan detail pakaian asli',
      en: 'e.g., Repair physical damage only; preserve 100% of original facial features, expression, and clothing',
    },
    'Format Output': {
      id: 'Contoh: PNG / JPG resolusi tinggi siap simpan arsip digital & cetak bingkai 4R/8R',
      en: 'e.g., High-resolution PNG/JPG ready for digital archival and 4R/8R framed prints',
    },
  },
  'mp12-owner-upscale': {
    'Foto Sumber': {
      id: 'Contoh: 1 foto resolusi rendah/terkompresi (JPG/PNG) yang ingin ditajamkan',
      en: 'e.g., 1 low-resolution or compressed photo (JPG/PNG) to sharpen and upscale',
    },
    'Detail Prioritas': {
      id: 'Contoh: Tekstur kain, serat bahan, ketajaman mata/objek utama, dan garis tepi bersih tanpa noise',
      en: 'e.g., Fabric weave, surface grain, sharp subject eyes/edges, and clean noise-free details',
    },
    'Target Penggunaan': {
      id: 'Contoh: Cetak katalog/poster A4, banner website resolusi tinggi, atau arsip dokumentasi',
      en: 'e.g., A4 print catalog/poster, high-resolution website banner, or clean documentation archive',
    },
    'Batas Perubahan': {
      id: 'Contoh: Pertahankan komposisi, wajah, warna, dan teks asli 100% tanpa menambahkan objek baru',
      en: 'e.g., Keep original composition, faces, colors, and text 100% faithful without inventing new objects',
    },
  },
  'mp12-owner-colorize': {
    'Foto Hitam Putih': {
      id: 'Contoh: 1 foto hitam putih atau sepia lama hasil scan (JPG/PNG)',
      en: 'e.g., 1 scanned black-and-white or sepia vintage photo (JPG/PNG)',
    },
    'Era/Referensi Warna': {
      id: 'Contoh: Suasana tahun 1970-an dengan warna kulit natural, pakaian katun lembut, dan pencahayaan hangat realistis',
      en: 'e.g., 1970s natural color palette with realistic skin tones, muted cotton clothing, and warm daylight',
    },
    'Catatan Objek': {
      id: 'Contoh: Kebaya krem lembut, kain batik cokelat sogan, latar dinding kayu jati dan tanaman hijau',
      en: 'e.g., Soft cream traditional blouse, warm brown patterned cloth, teak wood backdrop, and green foliage',
    },
    'Batas Perubahan': {
      id: 'Contoh: Hanya tambahkan pewarnaan natural; jangan mengubah struktur wajah, pose, atau latar asli',
      en: 'e.g., Add realistic colorization only; never alter faces, poses, or original background elements',
    },
  },

  // CR-08: Brand Story Short Film closing tagline variable
  'film-pendek-brand-story-kickoff': {
    'Tagline Brand': {
      id: 'Contoh: Setiap Tegukan Menyimpan Perjalanan Panjang',
      en: 'e.g., Every Sip Carries a Long Journey',
      labelEn: 'Closing Brand Tagline',
    },
  },

  // Other photo / creative / writing prompts that had collisions
  'mp12-owner-luxury': {
    Lokasi: {
      id: 'Contoh: Lobi hotel butik berlantai marmer dengan pencahayaan chandelier hangat',
      en: 'e.g., Boutique hotel marble lobby with warm chandelier lighting',
    },
  },
  'mp12-owner-cinematic': {
    'Lokasi/Suasana': {
      id: 'Contoh: Jalanan kota malam sehabis hujan dengan pantulan lampu hangat di aspal',
      en: 'e.g., Rain-slicked city street at dusk with warm streetlight reflections',
    },
  },
  'mp12-shot-cinematic': {
    Lokasi: {
      id: 'Contoh: Stasiun kereta tua berkabut pagi atau kafe kayu hangat di tepi jendela',
      en: 'e.g., Misty historic train platform at dawn or a warm wooden cafe by the window',
    },
  },
  'mp12-script-youtube': {
    'Referensi Materi': {
      id: 'Contoh: Artikel riset, dokumentasi fitur resmi, atau catatan poin pembahasan video Anda',
      en: 'e.g., Research notes, official feature docs, or your video outline bullet points',
    },
    Topik: {
      id: 'Contoh: Panduan lengkap membuat workflow otomasi konten tanpa coding untuk pemula',
      en: 'e.g., Complete beginner guide to building a no-code content workflow',
    },
  },
  'mp12-poster-ilustratif': {
    'Tema Pesan': {
      id: 'Contoh: Pentingnya istirahat teratur dan menjaga fokus kerja tanpa burnout',
      en: 'e.g., The value of steady breaks and sustainable focus without burnout',
    },
    Audiens: {
      id: 'Contoh: Pembaca umum, mahasiswa, dan pekerja kreatif usia 18–35 tahun',
      en: 'e.g., General readers, students, and creative professionals aged 18–35',
    },
  },
  'mp12-proofread': {
    'Teks Asli': {
      id: 'Contoh: Kami menginformasikan bahwa jadwal rapat evaluasi proyek diundur ke hari Kamis pukul 10.00 WIB.',
      en: 'e.g., We would like to inform you that the project review meeting has been moved to Thursday at 10:00 AM.',
    },
    'Konteks Publikasi': {
      id: 'Contoh: Email resmi ke klien, artikel blog perusahaan, atau pengumuman internal tim',
      en: 'e.g., Formal client email, company blog article, or internal team announcement',
    },
  },
  'mp12-notulen': {
    Tanggal: {
      id: 'Contoh: Kamis, 14 Mei 2026 (10.00–11.15 WIB)',
      en: 'e.g., Thursday, May 14, 2026 (10:00–11:15 AM)',
    },
    'Tujuan Rapat': {
      id: 'Contoh: Menyepakati jadwal rilis fitur baru dan pembagian tugas tim minggu ini',
      en: 'e.g., Align on the upcoming release timeline and assign weekly team action items',
    },
  },
  'mp12-email-tagihan': {
    'Nomor Invoice': {
      id: 'Contoh: INV-2026-0418',
      en: 'e.g., INV-2026-0418',
    },
    'Tanggal Jatuh Tempo': {
      id: 'Contoh: 25 Mei 2026 (7 hari kalender sejak pengiriman invoice)',
      en: 'e.g., May 25, 2026 (7 calendar days from invoice date)',
    },
  },
  'mp12-f03': {
    'Toleransi Hari': {
      id: 'Contoh: ±2 hari kerja antara tanggal pencatatan buku kas dan mutasi bank',
      en: 'e.g., ±2 business days between cashbook posting date and bank settlement date',
    },
  },
  'mp12-landscape': {
    Waktu: {
      id: 'Contoh: Matahari terbit berkabut tipis (blue hour menuju golden hour pagi)',
      en: 'e.g., Misty sunrise transitioning from blue hour into soft morning golden hour',
    },
  },
  'mp12-city-lifestyle': {
    Waktu: {
      id: 'Contoh: Sore hari menjelang senja dengan cahaya hangat di sela gedung',
      en: 'e.g., Late afternoon approaching dusk with warm sunlight between city buildings',
    },
  },
  'mp12-cyberpunk-city': {
    Waktu: {
      id: 'Contoh: Malam hari setelah hujan dengan pantulan cahaya neon di jalanan basah',
      en: 'e.g., Nighttime after rain with crisp neon reflections across wet streets',
    },
  },
  'mp12-neon-desert': {
    Waktu: {
      id: 'Contoh: Senja ungu keemasan menjelang malam berbintang',
      en: 'e.g., Deep twilight fading into a clear starry desert night',
    },
  },
};

/**
 * Level 3: Guide-specific placeholder overrides (CR-03, CR-04, and specialized guides).
 */
export const GUIDE_PLACEHOLDER_OVERRIDES: Record<
  string,
  Record<string, BilingualPlaceholderEntry>
> = {
  // CR-03: Upscale 4K Foto Properti & Interior
  'upscale-properti-interior': {
    'Jenis Ruangan': {
      id: 'Contoh: Ruang tamu minimalis menghadap taman atau kamar tidur apartemen modern',
      en: 'e.g., Minimalist living room overlooking a garden or modern apartment bedroom',
    },
    'Daftar Material': {
      id: 'Contoh: Lantai marmer, panel kayu, sofa kain linen, dinding beton ekspos.',
      en: 'e.g., Marble flooring, wood paneling, linen fabric sofa, exposed concrete wall.',
    },
    'Sumber Cahaya': {
      id: 'Contoh: Cahaya siang alami dari jendela kaca besar sebelah kanan ditambah lampu plafon hangat',
      en: 'e.g., Natural daylight from large right-side glass windows balanced with warm ceiling recessed lights',
    },
    'Kebutuhan Cetak / Digital': {
      id: 'Contoh: Listing portal properti 4K, katalog brosur cetak A4, dan presentasi desain interior',
      en: 'e.g., 4K property portal listings, A4 printed brochure catalog, and interior design portfolio',
    },
  },

  // CR-04: Sistem Repurposing: 1 Materi Jadi 10 Konten
  'repurposing-1-jadi-10': {
    'Topik Materi Utama': {
      id: 'Contoh: Video edukasi 10 menit tentang strategi konten pemasaran atau artikel panduan bisnis.',
      en: 'e.g., 10-minute educational video on marketing content strategy or an in-depth guide article.',
    },
    'Target Audiens': {
      id: 'Contoh: Kreator konten, tim marketing digital, dan pemilik usaha kecil yang ingin konsisten berkarya',
      en: 'e.g., Content creators, digital marketing teams, and small business owners building a consistent presence',
    },
    'Poin Inti Materi': {
      id: 'Contoh: Tentukan audiens, pilih pilar konten, buat hook kuat, sesuaikan format per platform, dan ukur performa.',
      en: 'e.g., Define audience, choose content pillars, craft strong hooks, adapt format per platform, and track metrics.',
    },
  },

  'retouch-katalog-kopi': {
    'Platform Publikasi': {
      id: 'Contoh: Katalog Shopee/Tokopedia, feed Instagram 4:5, dan banner halaman utama website',
      en: 'e.g., E-commerce catalog listings, 4:5 Instagram feed, and website hero banner',
    },
  },
  'color-grading-potret-editorial': {
    'Tujuan Penggunaan': {
      id: 'Contoh: Foto profil LinkedIn, halaman Tentang Kami website, atau publikasi majalah digital',
      en: 'e.g., LinkedIn profile portrait, website About page, or digital editorial feature',
    },
  },
  'slide-mengajar-interaktif-kurmer': {
    'Ringkasan Materi': {
      id: 'Contoh: Pengertian ekosistem, rantai makanan, interaksi antarorganisme, dan contoh studi kasus lokal',
      en: 'e.g., Ecosystem basics, food chains, species interactions, and local case study examples',
    },
  },
  'deck-pelatihan-workshop-sop': {
    'Ringkasan SOP': {
      id: 'Contoh: Alur penerimaan order, pemeriksaan kualitas, pengemasan, dan penanganan komplain pelanggan',
      en: 'e.g., Order intake, quality check, packing workflow, and customer issue escalation steps',
    },
    'Target Peserta': {
      id: 'Contoh: Staf operasional baru dan koordinator lapangan (15–20 peserta pelatihan)',
      en: 'e.g., New operations staff and field coordinators (15–20 workshop participants)',
    },
  },
  'website-portofolio-cv-interaktif': {
    'Ringkasan Pengalaman': {
      id: 'Contoh: 4 tahun menangani desain UI/UX aplikasi web & mobile untuk klien ritel dan edukasi',
      en: 'e.g., 4 years designing web & mobile UI/UX products for retail and education clients',
    },
  },
};

/**
 * Level 4: Category-level placeholder overrides for shared variables whose meaning
 * shifts by domain (Target Audiens, Audiens, Topik, Lokasi, Latar, Waktu, Durasi, etc.).
 * Prevents UMKM/Finance/School defaults from ever leaking across unrelated categories.
 */
export const CATEGORY_PLACEHOLDER_OVERRIDES: Partial<
  Record<CategoryId, Record<string, BilingualPlaceholderEntry>>
> = {
  'edit-photo': {
    Lokasi: {
      id: 'Contoh: Taman terbuka, studio polos, atau jalanan kota sesuai suasana foto yang diinginkan',
      en: 'e.g., Open park, clean studio backdrop, or city street matching your target photo mood',
    },
    Latar: {
      id: 'Contoh: Latar studio netral terang atau interior ruang kerja modern dengan bokeh lembut',
      en: 'e.g., Bright neutral studio backdrop or modern workspace interior with soft bokeh',
    },
    'Batas Perubahan': {
      id: 'Contoh: Pertahankan 100% identitas wajah dan bentuk objek asli; ubah hanya pencahayaan atau latar',
      en: 'e.g., Keep original face and object geometry 100% intact; adjust lighting or backdrop only',
    },
  },
  'upgrade-photo': {
    'Batas Perubahan': {
      id: 'Contoh: Tajamkan dan perbaiki cacat foto saja tanpa mengubah struktur wajah, teks, atau objek asli',
      en: 'e.g., Sharpen and repair defects only without altering faces, text, or original structures',
    },
  },
  'generasi-gambar-ai': {
    Audiens: {
      id: 'Contoh: Pembaca editorial, pengguna media sosial, atau penikmat karya visual sesuai tema gambar',
      en: 'e.g., Editorial readers, social media audiences, or visual enthusiasts matching the artwork theme',
    },
    'Target Audiens': {
      id: 'Contoh: Audiens visual atau target pembaca/pembeli yang sesuai dengan konsep gambar Anda',
      en: 'e.g., Visual audience or target readers/buyers matching your image concept',
    },
    Waktu: {
      id: 'Contoh: Pagi berkabut, siang cerah, senja golden hour, atau malam hari berlampu kota',
      en: 'e.g., Misty morning, bright midday, golden hour dusk, or illuminated nighttime',
    },
    Material: {
      id: 'Contoh: Kayu oak natural, beton ekspos halus, kaca bening, dan kain linen krem',
      en: 'e.g., Natural oak wood, smooth exposed concrete, clear glass, and cream linen fabric',
    },
  },
  'thumbnail-youtube': {
    'Target Audiens': {
      id: 'Contoh: Penonton YouTube sesuai niche channel Anda (mis. kreator pemula, pelajar, atau penghobi teknologi)',
      en: 'e.g., YouTube viewers in your channel niche (e.g., beginner creators, students, or tech hobbyists)',
    },
    Topik: {
      id: 'Contoh: Tutorial praktis, ulasan alat terbaru, atau studi kasus yang dibahas di video',
      en: 'e.g., Practical tutorial, product breakdown, or case study covered in the video',
    },
    'Batas Kata': {
      id: 'Contoh: 2–4 kata singkat yang langsung terbaca di layar HP',
      en: 'e.g., 2–4 punchy words easily readable on mobile screens',
    },
  },
  'video-cinematic': {
    Lokasi: {
      id: 'Contoh: Jalanan kota berkabut saat fajar, pantai berbatu saat senja, atau ruangan kayu hangat',
      en: 'e.g., Misty city avenue at dawn, rocky coast at sunset, or a warm timber interior',
    },
    Topik: {
      id: 'Contoh: Tema cerita utama, konflik emosional, atau topik pembahasan video sinematik',
      en: 'e.g., Core story theme, emotional arc, or central topic of your cinematic video',
    },
    'Target Audiens': {
      id: 'Contoh: Penonton YouTube, penikmat film pendek sinematik, atau audiens media sosial',
      en: 'e.g., YouTube viewers, short-film enthusiasts, or social media storytelling audiences',
    },
    'Nama Produk': {
      id: 'Contoh: Parfum Ekstrak Kayu Gaharu, jam tangan mekanis, atau kopi single-origin kemasan botol kaca',
      en: 'e.g., Oud wood extract perfume, mechanical wristwatch, or glass-bottled single-origin coffee',
    },
  },
  'video-motion-graphic': {
    'Target Audiens': {
      id: 'Contoh: Penonton media sosial, calon pengguna aplikasi, atau peserta presentasi produk',
      en: 'e.g., Social media viewers, prospective app users, or product presentation audiences',
    },
    Topik: {
      id: 'Contoh: Penjelasan alur fitur aplikasi, infografis data singkat, atau kisah brand visual',
      en: 'e.g., App feature walkthrough, animated data infographic, or visual brand story',
    },
  },
  'bank-content': {
    'Target Audiens': {
      id: 'Contoh: Audiens media sosial utama akun Anda (mis. kreator pemula, pekerja muda, atau pelanggan bisnis)',
      en: 'e.g., Your primary social audience (e.g., beginner creators, young professionals, or brand followers)',
    },
    Topik: {
      id: 'Contoh: Strategi pembuatan konten mingguan, tips praktis industri, atau studi kasus audiens',
      en: 'e.g., Weekly content workflow, practical industry tips, or audience case studies',
    },
  },
  'asisten-guru': {
    Topik: {
      id: 'Contoh: Perubahan Energi dan Penerapannya dalam Kehidupan Sehari-hari (SMP Kelas VIII)',
      en: 'e.g., Energy Transformations in Everyday Life (Grade 8 Science)',
    },
    Audiens: {
      id: 'Contoh: Siswa SMP Kelas VIII (usia 13–14 tahun) dengan tingkat pemahaman beragam',
      en: 'e.g., Grade 8 middle school students (ages 13–14) with mixed readiness levels',
    },
  },
  'presentasi-bahan-ajar': {
    Audiens: {
      id: 'Contoh: Siswa kelas XI SMA atau peserta workshop pemula',
      en: 'e.g., Grade 11 high school students or beginner workshop trainees',
    },
    Topik: {
      id: 'Contoh: Pengantar Literasi Data dan Analisis Grafik Sederhana',
      en: 'e.g., Introduction to Data Literacy and Reading Simple Charts',
    },
  },
  'vibe-coding-fullstack': {
    'Target Pengguna': {
      id: 'Contoh: Pengurus komunitas, tim operasional, atau pengguna umum yang mengakses dari browser HP & desktop',
      en: 'e.g., Community coordinators, operations staff, or everyday users on mobile & desktop browsers',
    },
    'Platform Target': {
      id: 'Contoh: Web Responsif (HP & Desktop) dengan React + TypeScript',
      en: 'e.g., Responsive Web (Mobile & Desktop) built with React + TypeScript',
    },
  },
  'produktivitas-operasional': {
    'Waktu Tersedia': {
      id: 'Contoh: 4 jam fokus efektif hari ini (09.00–12.00 dan 14.00–15.00)',
      en: 'e.g., 4 focused working hours today (9 AM–12 PM and 2–3 PM)',
    },
  },
};

/**
 * Clean, unambiguous exact placeholder definitions for variables that previously
 * fell through to hazardous global regex PATTERN_RULES.
 */
export const ADDITIONAL_EXACT_PLACEHOLDERS: Record<
  string,
  BilingualPlaceholderEntry
> = {
  // Finance, Costing & Accounting
  'Biaya Operasional': {
    id: 'Contoh: Sewa tempat, listrik, internet, dan gaji operasional bulanan (tulis angka aktual atau estimasi)',
    en: 'e.g., Monthly rent, utilities, internet, and operating payroll (actual or labeled estimates)',
    labelEn: 'Operating Expenses',
  },
  'Biaya Packaging': {
    id: 'Contoh: Botol PET 250ml, tutup segel, stiker label, dan kardus kirim per unit',
    en: 'e.g., 250ml bottle, tamper cap, printed label, and shipping carton per unit',
    labelEn: 'Packaging Cost',
  },
  'Biaya Tambahan': {
    id: 'Contoh: Biaya kirim ke gudang, komisi marketplace, atau biaya penanganan per pesanan',
    en: 'e.g., Inbound shipping, marketplace fees, or order handling costs',
    labelEn: 'Additional Costs',
  },
  'Biaya Tetap': {
    id: 'Contoh: Sewa tempat Rp 3.500.000/bulan, gaji tetap Rp 6.000.000/bulan, langganan software Rp 500.000/bulan',
    en: 'e.g., Fixed monthly rent, base staff salaries, and recurring software subscriptions',
    labelEn: 'Fixed Costs',
  },
  'Biaya Transaksi': {
    id: 'Contoh: Biaya admin payment gateway 0,7%–2% atau biaya transfer antarbank',
    en: 'e.g., Payment gateway processing fee (0.7%–2%) or bank transfer fee',
    labelEn: 'Transaction Fees',
  },
  Budget: {
    id: 'Contoh: Anggaran bulanan Rp 5.000.000 dengan batas uji coba awal 30%',
    en: 'e.g., Monthly budget of $1,500 with a 30% initial test allocation',
    labelEn: 'Budget',
  },
  'Total Anggaran': {
    id: 'Contoh: Rp 10.000.000 untuk kampanye 30 hari (iklan berbayar + produksi konten)',
    en: 'e.g., $2,000 total for a 30-day campaign (paid media + content production)',
    labelEn: 'Total Budget',
  },
  'Daftar Akun': {
    id: 'Contoh: Kas Tunai, Bank BCA Operasional, Pendapatan Penjualan, HPP Bahan Baku, Beban Gaji, Beban Sewa',
    en: 'e.g., Petty Cash, Operating Bank Account, Sales Revenue, COGS, Payroll Expense, Rent Expense',
    labelEn: 'Chart of Accounts',
  },
  'Daftar Biaya': {
    id: 'Contoh: Daftar pos pengeluaran bulanan beserta nominal dan sifatnya (tetap/variabel)',
    en: 'e.g., List of monthly expense lines with amounts and fixed/variable type',
    labelEn: 'Expense List',
  },
  'Daftar Invoice': {
    id: 'Contoh: Nomor invoice, nama klien, tanggal terbit, jatuh tempo, nominal, dan status pembayaran',
    en: 'e.g., Invoice ID, client name, issue date, due date, amount, and payment status',
    labelEn: 'Invoice List',
  },
  'Data Bank': {
    id: 'Contoh: Ringkasan mutasi rekening koran (tanggal, keterangan, debit/kredit, saldo) tanpa nomor rekening pribadi',
    en: 'e.g., Redacted bank statement transactions (date, description, debit/credit, balance)',
    labelEn: 'Bank Statement Data',
  },
  'Data Budget': {
    id: 'Contoh: Rencana anggaran per kategori biaya untuk bulan/kuartal berjalan',
    en: 'e.g., Planned budget figures per expense category for the current month or quarter',
    labelEn: 'Budget Data',
  },
  'Data Buku Kas': {
    id: 'Contoh: Catatan kas masuk & keluar internal (tanggal, kategori, nominal, bukti transaksi)',
    en: 'e.g., Internal cashbook inflows & outflows (date, category, amount, voucher ID)',
    labelEn: 'Cashbook Data',
  },
  'Data Historis': {
    id: 'Contoh: Ringkasan omzet dan biaya aktual 6 bulan terakhir (atau angka contoh berlabel estimasi)',
    en: 'e.g., Actual monthly revenue and expense summary from the last 6 months',
    labelEn: 'Historical Data',
  },
  'Data Penjualan': {
    id: 'Contoh: Rekap jumlah terjual dan nilai penjualan per produk/minggu selama 3 bulan terakhir',
    en: 'e.g., Units sold and revenue per product/week across the past 3 months',
    labelEn: 'Sales Data',
  },
  'Data Realisasi': {
    id: 'Contoh: Pengeluaran dan pemasukan aktual yang sudah tercatat hingga akhir periode',
    en: 'e.g., Actual recorded income and spending figures through period close',
    labelEn: 'Actuals Data',
  },
  'Data Transaksi': {
    id: 'Contoh: Contoh 5–10 baris transaksi (Tanggal, Kategori, Deskripsi, Masuk/Keluar, Nominal)',
    en: 'e.g., 5–10 sample ledger rows (Date, Category, Description, In/Out, Amount)',
    labelEn: 'Transaction Data',
  },
  'Dataset/Laporan Keuangan': {
    id: 'Contoh: Ringkasan Laba Rugi dan Arus Kas 3 bulan terakhir dalam format tabel atau poin angka',
    en: 'e.g., 3-month Profit & Loss and Cash Flow summary in table or bullet form',
    labelEn: 'Financial Report / Dataset',
  },
  Diskon: {
    id: 'Contoh: Potongan promo 10% atau voucher Rp 15.000 dengan minimal belanja Rp 100.000',
    en: 'e.g., 10% promotional discount or $5 voucher on orders above $50',
    labelEn: 'Discount',
  },
  'Fee Platform': {
    id: 'Contoh: Biaya administrasi marketplace 6,5% + biaya program gratis ongkir 4%',
    en: 'e.g., Marketplace commission 6.5% plus free-shipping program fee 4%',
    labelEn: 'Platform Fee',
  },
  'Harga & Biaya Variabel': {
    id: 'Contoh: Harga jual rata-rata Rp 45.000/unit, biaya bahan & kemasan variabel Rp 22.000/unit',
    en: 'e.g., Average selling price $25/unit, variable materials & packaging cost $11/unit',
    labelEn: 'Price & Variable Cost',
  },
  'Harga Saat Ini': {
    id: 'Contoh: Rp 18.500 per kg untuk pembelian rutin 200 kg/bulan dari pemasok utama',
    en: 'e.g., $4.20 per unit for recurring monthly orders of 200 units from current supplier',
    labelEn: 'Current Price',
  },
  'Horizon Bulan': {
    id: 'Contoh: 6 bulan ke depan (Januari–Juni) atau proyeksi 12 bulan',
    en: 'e.g., Next 6 months or 12-month rolling forecast',
    labelEn: 'Forecast Horizon (Months)',
  },
  'Jumlah Tagihan': {
    id: 'Contoh: Rp 4.500.000 (sesuai kesepakatan termin 50% pelunasan)',
    en: 'e.g., $1,250 (remaining 50% milestone balance)',
    labelEn: 'Invoice Amount',
  },
  'Kebijakan Penagihan': {
    id: 'Contoh: Pengingat ramah H-3 sebelum jatuh tempo, lalu follow-up sopan H+3 dan H+7',
    en: 'e.g., Friendly reminder 3 days before due date, followed by polite follow-ups at +3 and +7 days',
    labelEn: 'Billing Policy',
  },
  'Kebijakan Termin': {
    id: 'Contoh: Net 14 hari kalender sejak invoice diterima, pengelompokan umur piutang 0–30 / 31–60 / >60 hari',
    en: 'e.g., Net 14 calendar days from invoice date, aging buckets 0–30 / 31–60 / 60+ days',
    labelEn: 'Payment Terms Policy',
  },
  'Laporan P&L': {
    id: 'Contoh: Ringkasan Omzet, HPP, Laba Kotor, Biaya Operasional, dan Laba Bersih 1 bulan terakhir',
    en: 'e.g., Monthly Revenue, COGS, Gross Profit, Operating Expenses, and Net Profit summary',
    labelEn: 'P&L Summary',
  },
  'Metrik Penjualan': {
    id: 'Contoh: Total omzet, jumlah pesanan, nilai rata-rata keranjang (AOV), dan rasio repeat order',
    en: 'e.g., Total revenue, order count, average order value (AOV), and repeat purchase rate',
    labelEn: 'Sales Metrics',
  },
  'Model Pendapatan': {
    id: 'Contoh: Penjualan ritel langsung per paket + langganan bulanan klien korporat',
    en: 'e.g., Direct unit retail sales plus recurring monthly B2B service retainers',
    labelEn: 'Revenue Model',
  },
  'Neraca Saldo/Jurnal/Data Kas': {
    id: 'Contoh: Ringkasan jurnal umum atau daftar saldo akun akhir bulan (kas, piutang, utang, pendapatan, beban)',
    en: 'e.g., Month-end trial balance or journal summary (cash, receivables, payables, revenue, expenses)',
    labelEn: 'Trial Balance / Journal / Cash Data',
  },
  'Nomor Invoice': {
    id: 'Contoh: INV-2026-0418',
    en: 'e.g., INV-2026-0418',
    labelEn: 'Invoice Number',
  },
  'Opsi Harga': {
    id: 'Contoh: 3 paket berjenjang (Starter, Growth, Enterprise) dengan ruang lingkup jelas per paket',
    en: 'e.g., 3 tiered packages (Starter, Growth, Enterprise) with clear scope per tier',
    labelEn: 'Pricing Options',
  },
  'Pendapatan Saat Ini': {
    id: 'Contoh: Rata-rata Rp 45 juta/bulan dari 2 kanal penjualan (tulis angka aktual Anda)',
    en: 'e.g., Average $12k/month across 2 sales channels (enter your actual baseline)',
    labelEn: 'Current Revenue',
  },
  'Perlakuan Pajak': {
    id: 'Contoh: Harga belum termasuk PPN 11% atau skema PPh Final UMKM (sesuai aturan pajak usaha Anda)',
    en: 'e.g., Tax-exclusive pricing or applicable local VAT/sales tax handling',
    labelEn: 'Tax Treatment',
  },
  'Rasio Keuangan': {
    id: 'Contoh: Gross Margin, Net Profit Margin, Operating Expense Ratio, dan Cash Runway (bulan)',
    en: 'e.g., Gross Margin, Net Profit Margin, Operating Expense Ratio, and Cash Runway',
    labelEn: 'Financial Ratios',
  },
  'Saldo Awal': {
    id: 'Contoh: Rp 15.000.000 per tanggal 1 awal bulan',
    en: 'e.g., $10,000 opening balance on the 1st of the month',
    labelEn: 'Opening Balance',
  },
  'Saldo Awal Kas': {
    id: 'Contoh: Rp 12.500.000 (gabungan kas tunai dan rekening operasional)',
    en: 'e.g., $8,500 combined petty cash and operating bank balance',
    labelEn: 'Opening Cash Balance',
  },
  'Saldo Kas Awal': {
    id: 'Contoh: Rp 25.000.000 di rekening usaha pada awal periode proyeksi',
    en: 'e.g., $15,000 starting business cash reserve at projection start',
    labelEn: 'Starting Cash Balance',
  },
  'Skala Omzet': {
    id: 'Contoh: Rp 30–80 juta/bulan (usaha mikro-kecil dengan 1 outlet + penjualan online)',
    en: 'e.g., $10k–$25k/month (small business with 1 store + online orders)',
    labelEn: 'Revenue Scale',
  },
  'Skenario Biaya': {
    id: 'Contoh: Kenaikan harga bahan baku +15% dan biaya kirim +10% selama 3 bulan',
    en: 'e.g., Raw material costs rising +15% and shipping costs +10% for 3 months',
    labelEn: 'Cost Scenario',
  },
  'Skenario Penjualan': {
    id: 'Contoh: Penjualan turun -20% saat musim sepi, skenario normal, dan naik +25% saat musim promo',
    en: 'e.g., Downside -20% slow season, baseline normal volume, and +25% peak campaign',
    labelEn: 'Sales Scenario',
  },
  'Struktur Harga': {
    id: 'Contoh: Paket Dasar Rp 299.000, Paket Pro Rp 599.000, dan opsi cicilan/garansi transparan',
    en: 'e.g., Basic Tier $29, Pro Tier $59, with transparent deliverables and refund policy',
    labelEn: 'Pricing Structure',
  },
  'Sumber Transaksi': {
    id: 'Contoh: Ekspor CSV kasir POS, mutasi transfer bank, dan rekap pencairan marketplace',
    en: 'e.g., POS CSV export, bank transfer ledger, and marketplace settlement reports',
    labelEn: 'Transaction Sources',
  },
  'Tanggal Cutoff': {
    id: 'Contoh: 31 Maret 2026 (tanggal tutup buku akhir bulan)',
    en: 'e.g., March 31, 2026 (month-end cutoff date)',
    labelEn: 'Cutoff Date',
  },
  'Target Efisiensi': {
    id: 'Contoh: Menurunkan pemborosan biaya operasional 10–15% tanpa menurunkan kualitas layanan pelanggan',
    en: 'e.g., Trim 10–15% of non-essential operating spend without hurting customer quality',
    labelEn: 'Efficiency Target',
  },
  'Target Margin': {
    id: 'Contoh: Margin kotor minimal 45% dan margin bersih 20% setelah biaya promo',
    en: 'e.g., Minimum 45% gross margin and 20% net margin after promotions',
    labelEn: 'Target Margin',
  },
  'Target Pendapatan': {
    id: 'Contoh: Bertumbuh dari Rp 45 juta menjadi Rp 75 juta/bulan dalam 6 bulan dengan asumsi terukur',
    en: 'e.g., Grow from $12k to $20k/month over 6 months with transparent assumptions',
    labelEn: 'Revenue Target',
  },
  'Toleransi Hari': {
    id: 'Contoh: ±2 hari kerja antara tanggal pencatatan buku kas dan tanggal kliring bank',
    en: 'e.g., ±2 business days between cashbook date and bank clearing date',
    labelEn: 'Day Tolerance',
  },
  'Waste/Susut': {
    id: 'Contoh: Penyusutan bahan baku 5% saat proses pengolahan dan 2% kemasan rusak',
    en: 'e.g., 5% raw-material preparation loss and 2% damaged packaging allowance',
    labelEn: 'Waste / Shrinkage',
  },
  'Yield Produksi': {
    id: 'Contoh: 1 batch produksi menghasilkan 50 botol siap jual (dari 12,5 liter bahan olahan)',
    en: 'e.g., 1 production batch yields 50 sellable bottles from 12.5 liters of mix',
    labelEn: 'Production Yield',
  },

  // Time / Period / Schedule (clean, context-accurate — NEVER "Q2 2027")
  Deadline: {
    id: 'Contoh: Jumat, pukul 16.00 WIB minggu ini',
    en: 'e.g., Friday at 4:00 PM this week',
    labelEn: 'Deadline',
  },
  'Durasi dan Rasio': {
    id: 'Contoh: 30–45 detik, rasio vertikal 9:16 untuk TikTok/Reels/Shorts',
    en: 'e.g., 30–45 seconds, 9:16 vertical for TikTok/Reels/Shorts',
    labelEn: 'Duration & Aspect Ratio',
  },
  'Durasi Kelas': {
    id: 'Contoh: 2 × 45 menit (90 menit total termasuk diskusi dan kuis singkat)',
    en: 'e.g., 2 × 45 minutes (90 minutes total including discussion and quick quiz)',
    labelEn: 'Class Duration',
  },
  'Durasi Program': {
    id: 'Contoh: Program pendampingan 4 minggu (2 sesi/minggu, masing-masing 45 menit)',
    en: 'e.g., 4-week remediation plan (2 sessions/week, 45 minutes each)',
    labelEn: 'Program Duration',
  },
  'Durasi Proyek': {
    id: 'Contoh: 6 minggu kerja (2 minggu perencanaan, 3 minggu implementasi, 1 minggu uji coba)',
    en: 'e.g., 6 weeks total (2 weeks discovery, 3 weeks build, 1 week QA & handover)',
    labelEn: 'Project Duration',
  },
  'Format Tanggal': {
    id: 'Contoh: DD/MM/YYYY (mis. 15/05/2026) atau YYYY-MM-DD',
    en: 'e.g., YYYY-MM-DD (e.g., 2026-05-15) or DD/MM/YYYY',
    labelEn: 'Date Format',
  },
  'Frekuensi Posting': {
    id: 'Contoh: 4 konten/minggu (2 video pendek + 2 carousel edukasi)',
    en: 'e.g., 4 posts/week (2 short videos + 2 educational carousels)',
    labelEn: 'Posting Frequency',
  },
  Periode: {
    id: 'Contoh: Bulanan (Januari–Desember) atau triwulan berjalan (3 bulan)',
    en: 'e.g., Monthly (Jan–Dec) or current quarter (3 months)',
    labelEn: 'Period',
  },
  'Periode Analisis': {
    id: 'Contoh: 6 bulan terakhir hingga kuartal berjalan',
    en: 'e.g., Past 6 months through the current quarter',
    labelEn: 'Analysis Period',
  },
  'Periode Laporan': {
    id: 'Contoh: Bulanan (mis. Mei 2026) atau Triwulanan',
    en: 'e.g., Monthly (e.g., May 2026) or Quarterly',
    labelEn: 'Reporting Period',
  },
  'Periode Pelaporan': {
    id: 'Contoh: Mingguan untuk kas operasional dan bulanan untuk tinjauan manajemen',
    en: 'e.g., Weekly for operating cash and monthly for management review',
    labelEn: 'Reporting Cadence',
  },
  'Periode Peluncuran': {
    id: 'Contoh: 6 minggu (2 minggu pra-rilis, 1 minggu peluncuran, 3 minggu evaluasi)',
    en: 'e.g., 6-week launch window (2 weeks pre-launch, 1 week launch, 3 weeks follow-up)',
    labelEn: 'Launch Window',
  },
  'Periode Promo': {
    id: 'Contoh: 7 hari (1–7 bulan ini) atau khusus akhir pekan Jumat–Minggu',
    en: 'e.g., 7 days (1st–7th of the month) or weekend-only Friday–Sunday',
    labelEn: 'Promo Period',
  },
  'Periode Proyeksi': {
    id: 'Contoh: 6 bulan ke depan dengan pembaruan bulanan',
    en: 'e.g., Next 6 months updated monthly',
    labelEn: 'Projection Period',
  },
  'Periode Rekap': {
    id: 'Contoh: Harian dengan ringkasan otomatis per bulan',
    en: 'e.g., Daily log with automatic monthly rollups',
    labelEn: 'Summary Period',
  },
  'Periode Riset': {
    id: 'Contoh: Data dan perbandingan pasar 3–6 bulan terakhir',
    en: 'e.g., Market benchmarks from the last 3–6 months',
    labelEn: 'Research Period',
  },
  'Rentang Waktu': {
    id: 'Contoh: 3 bulan terakhir (Maret–Mei)',
    en: 'e.g., Past 3 months (March–May)',
    labelEn: 'Date Range',
  },
  Tanggal: {
    id: 'Contoh: 14 Mei 2026',
    en: 'e.g., May 14, 2026',
    labelEn: 'Date',
  },
  'Tanggal Jatuh Tempo': {
    id: 'Contoh: 25 Mei 2026 (Net 14 hari)',
    en: 'e.g., May 25, 2026 (Net 14 days)',
    labelEn: 'Due Date',
  },
  Waktu: {
    id: 'Contoh: Pagi hari berkabut lembut, sore golden hour, atau malam hari berlampu kota',
    en: 'e.g., Soft misty morning, golden hour afternoon, or illuminated nighttime',
    labelEn: 'Time of Day',
  },
  'Waktu Tersedia': {
    id: 'Contoh: 10 jam per minggu di luar jam kerja utama (atau 4 jam fokus hari ini)',
    en: 'e.g., 10 hours per week alongside primary work (or 4 focused hours today)',
    labelEn: 'Available Time',
  },
  'Waktu/Cuaca': {
    id: 'Contoh: Sore cerah berawan tipis dengan angin ringan dan cahaya matahari miring hangat',
    en: 'e.g., Partly cloudy late afternoon with light breeze and warm angled sunlight',
    labelEn: 'Time & Weather',
  },

  // Photo, Visual & Creative Generation
  Cahaya: {
    id: 'Contoh: Cahaya alami jendela samping lembut dengan bayangan halus dan highlight terkendali',
    en: 'e.g., Soft side window daylight with gentle shadows and controlled highlights',
    labelEn: 'Lighting',
  },
  'Colour Grade': {
    id: 'Contoh: Tone film hangat alami (teal-amber halus), kontras seimbang, warna kulit tetap natural',
    en: 'e.g., Natural cinematic grade (subtle warm amber & cool shadow balance), authentic skin tones',
    labelEn: 'Color Grade',
  },
  Cuaca: {
    id: 'Contoh: Cerah berawan tipis, kabut pagi lembut, atau sesaat setelah hujan reda',
    en: 'e.g., Partly cloudy clear sky, light morning mist, or crisp post-rain atmosphere',
    labelEn: 'Weather',
  },
  Dekade: {
    id: 'Contoh: Era 1980-an atau 1990-an (sesuai nuansa arsitektur, busana, dan warna film zamannya)',
    en: 'e.g., 1980s or 1990s (matching period wardrobe, props, and analog film color character)',
    labelEn: 'Decade',
  },
  'Demografi Subjek': {
    id: 'Contoh: Pekerja kreatif muda usia 25–32 tahun bergaya kasual rapi di kawasan perkotaan',
    en: 'e.g., Young creative professionals aged 25–32 in smart-casual city attire',
    labelEn: 'Subject Demographics',
  },
  'Deskripsi Logo': {
    id: 'Contoh: Ikon monogram huruf "N" geometris warna ungu tua & emas dengan teks wordmark di bawahnya',
    en: 'e.g., Geometric "N" monogram icon in royal purple & gold with clean wordmark below',
    labelEn: 'Logo Description',
  },
  'Deskripsi Subjek': {
    id: 'Contoh: Wanita usia 30 tahun berkemeja katun krem, senyum tenang, pencahayaan alami jendela',
    en: 'e.g., 30-year-old woman in a cream cotton shirt, calm expression, natural window light',
    labelEn: 'Subject Description',
  },
  Destinasi: {
    id: 'Contoh: Kawasan kota tua berbatu di Eropa, tepi danau pegunungan, atau jalanan Tokyo sore hari',
    en: 'e.g., Cobblestone historic European quarter, alpine lakeside, or Tokyo street at dusk',
    labelEn: 'Destination',
  },
  Dimensi: {
    id: 'Contoh: 4×6 cm (300 DPI) atau 3×4 cm sesuai syarat dokumen resmi',
    en: 'e.g., 4×6 cm (300 DPI) or standard passport photo dimensions',
    labelEn: 'Dimensions',
  },
  'Elemen Teknologi': {
    id: 'Contoh: Papan reklame holografik lembut, jalur kereta layang modern, dan lampu LED terintegrasi di fasad',
    en: 'e.g., Subtle holographic signage, elevated transit lines, and integrated architectural LEDs',
    labelEn: 'Tech Elements',
  },
  'Era Teknologi': {
    id: 'Contoh: Masa depan realistis 50 tahun mendatang bergaya desain industri bersih dan fungsional',
    en: 'e.g., Near-future realistic industrial design (50 years ahead), clean and functional',
    labelEn: 'Tech Era',
  },
  'Era/Referensi Warna': {
    id: 'Contoh: Foto keluarga era 1970-an dengan warna kulit natural dan tone pakaian kain lembut',
    en: 'e.g., 1970s natural color tones with realistic skin and soft vintage fabric hues',
    labelEn: 'Era / Color Reference',
  },
  'Foto Arsip': {
    id: 'Contoh: 1 foto cetak lawas hasil scan yang memiliki goresan atau warna pudar',
    en: 'e.g., 1 scanned archival printed photo showing scratches or fading',
    labelEn: 'Archival Photo',
  },
  'Foto Hitam Putih': {
    id: 'Contoh: 1 foto hitam putih atau sepia asli yang diunggah bersama prompt',
    en: 'e.g., 1 original black-and-white or sepia photo uploaded with this prompt',
    labelEn: 'Black & White Photo',
  },
  'Foto Referensi': {
    id: 'Contoh: 1 foto objek atau subjek asli yang jelas dan tajam diunggah bersama prompt',
    en: 'e.g., 1 crisp original photo of the subject or object uploaded alongside this prompt',
    labelEn: 'Reference Photo',
  },
  'Fungsi Stasiun': {
    id: 'Contoh: Stasiun riset orbit rendah dengan dek observasi kaca dan modul panel surya modular',
    en: 'e.g., Low-orbit research station with glass observation bay and modular solar arrays',
    labelEn: 'Station Function',
  },
  'Gaya Animasi': {
    id: 'Contoh: 2D vektor bersih dengan gerak easing halus (ease-out) dan kilau cahaya ringan',
    en: 'e.g., Clean 2D vector motion with smooth ease-out transitions and subtle light sweep',
    labelEn: 'Animation Style',
  },
  'Gaya Busana': {
    id: 'Contoh: Blazer wol rapi warna netral dengan aksesoris minimalis bergaya editorial modern',
    en: 'e.g., Tailored neutral wool blazer with minimalist accessories in modern editorial style',
    labelEn: 'Wardrobe Style',
  },
  'Gaya Dokumenter': {
    id: 'Contoh: Fotografi candid jalanan 35mm realistis dengan tekstur film halus dan momen alami',
    en: 'e.g., Authentic 35mm candid street photography with subtle film grain and natural moments',
    labelEn: 'Documentary Style',
  },
  'Gaya Figur': {
    id: 'Contoh: Figur koleksi miniatur skala 1/12 bergaya diorama realistis di atas meja kerja',
    en: 'e.g., 1/12 scale realistic collectible miniature diorama figure on a studio desk',
    labelEn: 'Figure Style',
  },
  'Gaya Ilustrasi': {
    id: 'Contoh: Konsep art digital semi-realistis dengan sapuan kuas tekstural dan pencahayaan dramatis',
    en: 'e.g., Semi-realistic digital concept art with painterly brushwork and dramatic rim light',
    labelEn: 'Illustration Style',
  },
  'Gaya Karakter': {
    id: 'Contoh: Ilustrasi 2D flat vektor ramah dengan garis tepi bersih dan ekspresi ceria',
    en: 'e.g., Friendly 2D flat vector character with clean outlines and expressive silhouette',
    labelEn: 'Character Style',
  },
  'Gaya Lighting': {
    id: 'Contoh: Cahaya jendela alami lembut (soft natural window light) yang merata dan hangat',
    en: 'e.g., Soft, even natural window light with warm gentle falloff',
    labelEn: 'Lighting Style',
  },
  'Gaya Material': {
    id: 'Contoh: Paduan matte keramik putih, aksen logam titanium tergores halus, dan sambungan mekanis presisi',
    en: 'e.g., Matte white ceramic plates paired with brushed titanium joints and fine mechanical seams',
    labelEn: 'Material Style',
  },
  'Gaya Studio': {
    id: 'Contoh: Studio komersial minimalis dengan latar polos lembut, bayangan kontak natural, dan highlight rapi',
    en: 'e.g., Minimalist commercial studio with soft backdrop, natural contact shadow, and crisp highlights',
    labelEn: 'Studio Style',
  },
  'Gaya Tinta': {
    id: 'Contoh: Tinta hitam kontras tinggi gaya manga klasik dengan arsir screentone halus (atau pena gel natural)',
    en: 'e.g., Crisp black ink linework with subtle screentone shading (or natural gel pen strokes)',
    labelEn: 'Ink Style',
  },
  'Gaya X-Ray': {
    id: 'Contoh: Visual X-ray artistik biru cyan bercahaya dengan lapisan internal transparan di atas latar gelap',
    en: 'e.g., Luminous cyan-blue artistic X-ray cutaway showing translucent internal layers on a dark background',
    labelEn: 'X-Ray Style',
  },
  'Genre Buku': {
    id: 'Contoh: Nonfiksi pengembangan diri / bisnis praktis, atau novel fiksi petualangan',
    en: 'e.g., Practical non-fiction / business guide, or adventure fiction novel',
    labelEn: 'Book Genre',
  },
  'Gerakan yang Diinginkan': {
    id: 'Contoh: Subjek melangkah maju dinamis atau melempar kain dengan tangkapan shutter cepat',
    en: 'e.g., Subject stepping forward dynamically or tossing fabric captured with crisp high-speed shutter',
    labelEn: 'Desired Motion',
  },
  Hidangan: {
    id: 'Contoh: Semangkuk ramen kaldu hangat dengan telur setengah matang, daun bawang segar, dan uap tipis',
    en: 'e.g., Steaming bowl of artisan ramen with soft-boiled egg, fresh scallions, and gentle rising steam',
    labelEn: 'Dish',
  },
  'Identitas Brand': {
    id: 'Contoh: Warna utama hijau sage & krem, nuansa organik ramah, tipografi sans-serif modern',
    en: 'e.g., Sage green & cream palette, approachable organic feel, clean modern sans-serif',
    labelEn: 'Brand Identity',
  },
  'Jenis Adegan': {
    id: 'Contoh: Dialog tegang di atap gedung saat hujan mulai turun (komposisi panel berurutan)',
    en: 'e.g., Tense rooftop dialogue as rain begins to fall across sequential panels',
    labelEn: 'Scene Type',
  },
  'Jenis Cahaya': {
    id: 'Contoh: Cahaya alami jendela samping lembut (natural side daylight) dengan bokeh optik halus',
    en: 'e.g., Soft natural side daylight with smooth optical lens bokeh',
    labelEn: 'Lighting Type',
  },
  'Jenis Gurun': {
    id: 'Contoh: Bukti pasir bergelombang luas (sand dunes) atau ngarai batu merah dramatis',
    en: 'e.g., Rolling wind-sculpted sand dunes or dramatic red-rock desert canyons',
    labelEn: 'Desert Type',
  },
  'Jenis Kerusakan': {
    id: 'Contoh: Goresan halus, bekas lipatan kertas, bercak kusam, dan ketajaman yang memudar',
    en: 'e.g., Fine scratches, paper fold creases, age spots, and faded sharpness',
    labelEn: 'Damage Type',
  },
  'Jenis Lanskap': {
    id: 'Contoh: Pegunungan berkabut dengan danau tenang di lembah dan hutan pinus di tepiannya',
    en: 'e.g., Misty mountain range with a calm alpine lake and pine forest along the shore',
    labelEn: 'Landscape Type',
  },
  'Jenis Ruang/Bangunan': {
    id: 'Contoh: Fasad rumah tropis modern 2 lantai atau ruang kerja terbuka berjendela tinggi',
    en: 'e.g., Modern two-story tropical facade or sunlit double-height creative workspace',
    labelEn: 'Space / Building Type',
  },
  'Jenis Ruangan': {
    id: 'Contoh: Ruang tamu minimalis, kamar tidur utama, atau dapur terbuka dengan meja island',
    en: 'e.g., Minimalist living room, master bedroom, or open kitchen with island counter',
    labelEn: 'Room Type',
  },
  'Judul Sementara': {
    id: 'Contoh: Langkah Tenang Membangun Sistem Kerja yang Rapi',
    en: 'e.g., Calm Systems for Everyday Creative Work',
    labelEn: 'Working Title',
  },
  'Judul Video': {
    id: 'Contoh: Cara Membuat Video Cinematic dengan AI dari Nol dalam 15 Menit',
    en: 'e.g., How to Make a Cinematic AI Video from Scratch in 15 Minutes',
    labelEn: 'Video Title',
  },
  'Jumlah Panel': {
    id: 'Contoh: 4 panel dalam 1 halaman vertikal dengan alur baca kiri-ke-kanan yang jelas',
    en: 'e.g., 4 panels on a single vertical page with clear visual reading flow',
    labelEn: 'Panel Count',
  },
  'Jumlah Subjek': {
    id: 'Contoh: 4 orang anggota keluarga (atau 3–4 kemunculan subjek dalam satu frame)',
    en: 'e.g., 4 family members (or 3–4 subject appearances in a single frame)',
    labelEn: 'Subject Count',
  },
  'Jumlah Tahap Usia': {
    id: 'Contoh: 4 tahap usia (anak-anak, remaja, dewasa muda, dan dewasa matang)',
    en: 'e.g., 4 age stages (childhood, teen, young adult, mature adult)',
    labelEn: 'Number of Age Stages',
  },
  'Karakter Orisinal': {
    id: 'Contoh: Tokoh detektif muda berjaket panjang cokelat, rambut acak rapi, membawa buku catatan kecil',
    en: 'e.g., Young detective in a brown trench coat, tousled hair, carrying a pocket notebook',
    labelEn: 'Original Character',
  },
  'Kepribadian Maskot': {
    id: 'Contoh: Ramah, antusias, sigap membantu, dan mudah dikenali anak-anak hingga dewasa',
    en: 'e.g., Friendly, upbeat, helpful, and instantly recognizable across ages',
    labelEn: 'Mascot Personality',
  },
  'Kondisi Subjek': {
    id: 'Contoh: Foto setengah badan berlatar kamar agak ramai dengan cahaya lampu ruangan kekuningan',
    en: 'e.g., Waist-up portrait against a cluttered room background under warm indoor lighting',
    labelEn: 'Current Subject Condition',
  },
  'Konsep Karakter': {
    id: 'Contoh: Penjaga perpustakaan kuno berjubah biru tua yang membawa lentera kaca bercahaya',
    en: 'e.g., Ancient library guardian in a deep indigo cloak carrying a glowing glass lantern',
    labelEn: 'Character Concept',
  },
  'Latar': {
    id: 'Contoh: Latar studio abu-abu netral lembut atau ruang kerja modern terang dengan bokeh halus',
    en: 'e.g., Soft neutral gray studio backdrop or bright modern office with gentle bokeh',
    labelEn: 'Background',
  },
  'Latar & Properti': {
    id: 'Contoh: Meja batu travertine terang dengan beberapa biji kopi dan bayangan daun lembut',
    en: 'e.g., Light travertine stone tabletop with scattered coffee beans and soft leaf shadows',
    labelEn: 'Backdrop & Props',
  },
  'Latar Baru': {
    id: 'Contoh: Lobi kantor modern bersih dengan cahaya jendela alami dan kedalaman ruang bokeh lembut',
    en: 'e.g., Clean modern office lobby with natural window daylight and soft depth-of-field blur',
    labelEn: 'New Background',
  },
  Lingkungan: {
    id: 'Contoh: Lembah air terjun berkabut di hutan kuno (atau Node.js v20 + Chrome terbaru untuk debugging)',
    en: 'e.g., Misty waterfall valley in an ancient forest (or Node.js v20 + latest Chrome for debugging)',
    labelEn: 'Environment',
  },
  Lokasi: {
    id: 'Contoh: Taman terbuka saat sore hari dengan pepohonan dan cahaya hangat',
    en: 'e.g., Open park in the late afternoon with trees and warm sunlight',
    labelEn: 'Location',
  },
  'Lokasi Pemotretan': {
    id: 'Contoh: Area jendela kafe kayu terang dengan pencahayaan alami pagi hari',
    en: 'e.g., Bright wooden cafe beside large windows with morning natural light',
    labelEn: 'Shooting Location',
  },
  'Lokasi Target': {
    id: 'Contoh: Taman kota hijau saat sore hari dengan latar pepohonan bokeh lembut',
    en: 'e.g., Leafy city park in late afternoon with softly blurred trees in the background',
    labelEn: 'Target Location',
  },
  'Lokasi Toko': {
    id: 'Contoh: Jl. Melati No. 12, Bandung (melayani ambil di tempat & pengiriman dalam kota)',
    en: 'e.g., 12 Melati St., Bandung (pickup & local city delivery available)',
    labelEn: 'Store Location',
  },
  'Lokasi/Background': {
    id: 'Contoh: Studio minimalis bertekstur dinding plester krem dengan pencahayaan lembut',
    en: 'e.g., Minimalist studio with warm cream plaster wall texture and soft diffused light',
    labelEn: 'Location / Background',
  },
  'Lokasi/Suasana': {
    id: 'Contoh: Jalanan kota malam sehabis hujan dengan pantulan lampu hangat di aspal',
    en: 'e.g., Rain-slicked city avenue at night with warm streetlight reflections',
    labelEn: 'Location / Atmosphere',
  },
  'Masalah Foto': {
    id: 'Contoh: Pencahayaan redup kekuningan, bayangan terlalu keras, dan latar meja terlihat berantakan',
    en: 'e.g., Dim yellowish lighting, harsh shadows, and a cluttered tabletop background',
    labelEn: 'Photo Issues',
  },
  Material: {
    id: 'Contoh: Lantai marmer krem, panel kayu oak, dinding beton ekspos, dan kaca bening berbingkai hitam',
    en: 'e.g., Cream marble floor, oak wood panels, exposed concrete wall, and black-framed glass',
    labelEn: 'Materials',
  },
  'Daftar Material': {
    id: 'Contoh: Lantai marmer, panel kayu, sofa kain linen, dinding beton ekspos.',
    en: 'e.g., Marble flooring, wood paneling, linen fabric sofa, exposed concrete wall.',
    labelEn: 'Material List',
  },
  Mood: {
    id: 'Contoh: Hangat, tenang, sinematik, dan natural tanpa warna berlebihan',
    en: 'e.g., Warm, calm, cinematic, and natural without oversaturation',
    labelEn: 'Mood',
  },
  'Mood Cahaya': {
    id: 'Contoh: Cahaya alami jendela samping yang menonjolkan tekstur segar dan uap makanan',
    en: 'e.g., Crisp side window daylight highlighting fresh textures and rising steam',
    labelEn: 'Lighting Mood',
  },
  'Nuansa Audio': {
    id: 'Contoh: Instrumental lo-fi piano hangat 85 BPM, lembut di belakang suara narator',
    en: 'e.g., Warm 85 BPM lo-fi piano instrumental sitting softly beneath spoken narration',
    labelEn: 'Audio Mood',
  },
  'Nuansa Pencahayaan': {
    id: 'Contoh: Softbox studio terang merata dengan pantulan lembut di sisi kemasan',
    en: 'e.g., Even bright studio softbox lighting with clean side highlights on packaging',
    labelEn: 'Lighting Tone',
  },
  'Outfit Target': {
    id: 'Contoh: Kemeja putih rapi dan blazer navy gelap bergaya profesional modern',
    en: 'e.g., Crisp white shirt under a dark navy blazer in modern professional style',
    labelEn: 'Target Outfit',
  },
  'Pakaian/Properti': {
    id: 'Contoh: Mantel kulit gelap berjahit rapi, tas selempang peta, dan kompas kuningan',
    en: 'e.g., Stitched dark leather coat, leather map satchel, and brass pocket compass',
    labelEn: 'Wardrobe & Props',
  },
  'Pakaian/Tema': {
    id: 'Contoh: Busana kasual senada warna krem, putih gading, dan biru denim lembut',
    en: 'e.g., Coordinated casual outfits in cream, ivory, and soft denim blue',
    labelEn: 'Wardrobe / Theme',
  },
  'Pembaca Target': {
    id: 'Contoh: Pembaca dewasa muda usia 20–38 tahun penyuka buku nonfiksi praktis dan desain bersih',
    en: 'e.g., Young adult readers aged 20–38 who enjoy practical non-fiction and clean cover design',
    labelEn: 'Target Readers',
  },
  'Persyaratan Foto': {
    id: 'Contoh: Wajah menghadap lurus ke depan, kedua telinga terlihat, pencahayaan merata tanpa bayangan belakang',
    en: 'e.g., Straight front-facing pose, even lighting, neutral expression, no harsh background shadows',
    labelEn: 'Photo Requirements',
  },
  'Piring & Latar': {
    id: 'Contoh: Piring keramik matte putih gading di atas meja kayu cokelat hangat dengan serbet linen',
    en: 'e.g., Matte ivory ceramic plate on a warm wooden table with a folded linen napkin',
    labelEn: 'Plating & Backdrop',
  },
  'Properti Pendukung': {
    id: 'Contoh: Alas kayu mini, dedaunan miniatur, dan properti skala kecil yang sesuai tema figur',
    en: 'e.g., Miniature wooden base, tiny foliage accents, and scale-matched scene props',
    labelEn: 'Supporting Props',
  },
  'Rasio Sampul': {
    id: 'Contoh: 2:3 vertikal (1600×2400px untuk e-book & cetak standar)',
    en: 'e.g., 2:3 vertical (1600×2400px standard e-book & print cover)',
    labelEn: 'Cover Aspect Ratio',
  },
  'Referensi Identitas': {
    id: 'Contoh: 1–2 foto potret jelas dari orang yang sama (dengan izin pemilik foto)',
    en: 'e.g., 1–2 clear portrait photos of the same person (with explicit permission)',
    labelEn: 'Identity Reference',
  },
  'Referensi Kemasan': {
    id: 'Contoh: 1 foto botol/kotak kemasan asli tampak depan agar bentuk dan label tetap akurat',
    en: 'e.g., 1 clear front-view packaging photo to preserve exact shape and label layout',
    labelEn: 'Packaging Reference',
  },
  'Referensi Visual': {
    id: 'Contoh: Tata letak bersih bergaya modern minimalis dengan tipografi tegas dan ruang lega',
    en: 'e.g., Clean modern minimalist layout with crisp typography and generous whitespace',
    labelEn: 'Visual Reference',
  },
  Setting: {
    id: 'Contoh: Meja kafe kayu terang di dekat jendela dengan properti sendok dan gelas air putih',
    en: 'e.g., Bright wooden cafe table beside a window with simple tableware props',
    labelEn: 'Setting',
  },
  'Skala Kota': {
    id: 'Contoh: Distrik pusat kota padat bertingkat tinggi dengan jalan layang bertumpuk di kejauhan',
    en: 'e.g., Dense high-rise downtown core with multi-level skyways fading into mist',
    labelEn: 'City Scale',
  },
  'Style Blueprint': {
    id: 'Contoh: Blueprint teknis klasik garis putih bersih di atas latar biru tua dengan grid halus',
    en: 'e.g., Classic crisp white linework over deep blueprint blue with subtle grid',
    labelEn: 'Blueprint Style',
  },
  'Suasana Cahaya': {
    id: 'Contoh: Cahaya alami sore hari hangat dengan arah bayangan lembut dan natural',
    en: 'e.g., Warm late-afternoon natural light with soft, realistic shadow direction',
    labelEn: 'Lighting Atmosphere',
  },
  'Subjek/Produk': {
    id: 'Contoh: Cangkir espresso keramik mengepul di atas meja bar kayu gelap',
    en: 'e.g., Steaming ceramic espresso cup resting on a dark timber coffee bar',
    labelEn: 'Subject / Product',
  },
  'Sumber Cahaya': {
    id: 'Contoh: Cahaya siang alami dari jendela kaca besar sebelah kanan',
    en: 'e.g., Natural daylight streaming from large right-side glass windows',
    labelEn: 'Light Source',
  },
  'Tema Pesan': {
    id: 'Contoh: Edukasi kebiasaan kerja sehat dan menjaga fokus tanpa burnout',
    en: 'e.g., Healthy work habits and sustaining focus without burnout',
    labelEn: 'Message Theme',
  },
  'Tujuan Penempatan': {
    id: 'Contoh: Mockup di meja kerja modern untuk halaman katalog website dan presentasi klien',
    en: 'e.g., Modern desk mockup for website product catalog and client pitch deck',
    labelEn: 'Placement Purpose',
  },
  'Tujuan Penggunaan': {
    id: 'Contoh: Foto profil profesional, publikasi editorial, atau katalog produk digital',
    en: 'e.g., Professional profile photo, editorial feature, or digital catalog',
    labelEn: 'Intended Use',
  },
  'Variasi Angle': {
    id: 'Contoh: Low-angle dramatis, over-the-shoulder, dan wide shot 24mm kontekstual',
    en: 'e.g., Dramatic low-angle, over-the-shoulder, and contextual 24mm wide shot',
    labelEn: 'Angle Variations',
  },
  'Warna Latar': {
    id: 'Contoh: Biru polos resmi (#1D4ED8), merah resmi, atau abu-abu studio netral',
    en: 'e.g., Neutral studio light gray (#F3F4F6), crisp white, or official ID backdrop color',
    labelEn: 'Background Color',
  },

  // Marketing, Content, Copywriting, Strategy & Pitching
  'Bidang Keahlian': {
    id: 'Contoh: Desain Produk Digital, Strategi Konten B2B, atau Manajemen Operasional',
    en: 'e.g., Digital Product Design, B2B Content Strategy, or Operations Management',
    labelEn: 'Area of Expertise',
  },
  'Bidang Klien': {
    id: 'Contoh: Klinik kesehatan keluarga, brand fesyen lokal, atau perusahaan logistik',
    en: 'e.g., Family health clinic, local apparel brand, or regional logistics firm',
    labelEn: 'Client Industry',
  },
  'Bukti Fitur/Spesifikasi': {
    id: 'Contoh: Kapasitas 500ml, bahan stainless food-grade 304, tahan dingin hingga 12 jam (sesuai spesifikasi asli)',
    en: 'e.g., 500ml capacity, food-grade 304 stainless steel, verified 12-hour cold insulation',
    labelEn: 'Verified Specs / Features',
  },
  'Bukti Kredibilitas': {
    id: 'Contoh: 25+ proyek selesai tepat waktu, 3 studi kasus klien nyata, dan tim inti berpengalaman',
    en: 'e.g., 25+ delivered projects, 3 verifiable client case studies, and experienced core team',
    labelEn: 'Credibility Proof',
  },
  'Bukti Manfaat': {
    id: 'Contoh: Contoh hasil pemakaian terukur atau kutipan umpan balik pelanggan nyata (tanpa klaim berlebihan)',
    en: 'e.g., Measurable real usage outcomes or genuine customer feedback (no exaggerated claims)',
    labelEn: 'Verified Benefit Proof',
  },
  'Caption Sumber': {
    id: 'Contoh: Tempel draf caption utama Anda yang ingin diadaptasi ke beberapa platform',
    en: 'e.g., Your primary draft caption to adapt cleanly across target platforms',
    labelEn: 'Source Caption',
  },
  'Channel Penjualan': {
    id: 'Contoh: Toko offline, WhatsApp Business, Shopee, dan website katalog sendiri',
    en: 'e.g., Retail store, WhatsApp Business, online marketplace, and direct web store',
    labelEn: 'Sales Channels',
  },
  'Daftar Kompetitor': {
    id: 'Contoh: 3 merek pembanding di segmen harga serupa beserta rentang harga publiknya',
    en: 'e.g., 3 comparable brands in the same segment along with their published price ranges',
    labelEn: 'Competitor List',
  },
  'Daftar Layanan': {
    id: 'Contoh: Audit UI/UX, Redesain Website Responsif, dan Pendampingan Peluncuran',
    en: 'e.g., UI/UX Audit, Responsive Website Redesign, and Launch Support',
    labelEn: 'Services List',
  },
  'Daftar Pertanyaan Pelanggan': {
    id: 'Contoh: Berapa lama pengiriman, apakah ada garansi tukar ukuran, dan bagaimana cara perawatan produk?',
    en: 'e.g., Shipping duration, size exchange policy, and product care instructions',
    labelEn: 'Customer FAQs',
  },
  'Daftar Pesaing': {
    id: 'Contoh: 2–3 kompetitor utama yang melayani segmen pelanggan serupa di wilayah Anda',
    en: 'e.g., 2–3 main competitors serving a similar customer segment in your market',
    labelEn: 'Competitor List',
  },
  'Data Kinerja': {
    id: 'Contoh: Jangkauan rata-rata 3.500/post, tingkat simpan (save) 4,2%, dan 25 klik link per minggu',
    en: 'e.g., 3.5k average reach per post, 4.2% save rate, and 25 weekly link clicks',
    labelEn: 'Performance Metrics',
  },
  'Data Produk': {
    id: 'Contoh: Fitur utama, ukuran, keunggulan nyata, serta hal yang tidak dimiliki produk agar review tetap jujur',
    en: 'e.g., Core specs, real strengths, and honest limitations for authentic product messaging',
    labelEn: 'Verified Product Data',
  },
  'Data Traksi': {
    id: 'Contoh: 180 pengguna aktif bulanan, 35 pelanggan berbayar, retensi bulan ke-2 sebesar 68% (data aktual)',
    en: 'e.g., 180 monthly active users, 35 paying customers, 68% month-2 retention (actual data)',
    labelEn: 'Traction Data',
  },
  'Detail Produk': {
    id: 'Contoh: Spesifikasi ukuran, varian warna/rasa, harga normal, dan estimasi waktu kirim',
    en: 'e.g., Size specs, available variants, standard price, and shipping lead time',
    labelEn: 'Product Details',
  },
  'Detail Promo': {
    id: 'Contoh: Paket hemat 2 produk Rp 99.000, berlaku 1–7 bulan ini, kuota 100 paket pertama',
    en: 'e.g., 2-pack bundle for $25, valid the 1st–7th of this month, first 100 sets',
    labelEn: 'Promo Details',
  },
  'Dokumen Sumber': {
    id: 'Contoh: Ringkasan laporan proyek, proposal kerja, atau poin hasil riset yang ingin diubah jadi slide',
    en: 'e.g., Project report summary, proposal outline, or research notes to convert into slides',
    labelEn: 'Source Document',
  },
  'Fakta Pesanan': {
    id: 'Contoh: Nomor pesanan #ORD-1024, tanggal pesan 10 Mei, item diterima kurang 1 pcs (terkonfirmasi foto unboxing)',
    en: 'e.g., Order #ORD-1024 placed May 10, 1 item missing confirmed via unboxing photo',
    labelEn: 'Order Facts',
  },
  'Fitur Unggulan': {
    id: 'Contoh: Sinkronisasi otomatis 1 klik, mode offline, dan ekspor laporan rapi dalam format PDF/CSV',
    en: 'e.g., One-click sync, offline mode, and clean PDF/CSV report export',
    labelEn: 'Key Features',
  },
  'Fungsi Produk': {
    id: 'Contoh: Membantu tim kecil mencatat pesanan, stok, dan pengingat pengiriman dalam satu tampilan',
    en: 'e.g., Helps small teams log orders, inventory, and dispatch reminders in one view',
    labelEn: 'Product Function',
  },
  'Hasil & Jangka Waktu': {
    id: 'Contoh: Waktu rekap turun dari 3 jam menjadi 35 menit per minggu dalam 30 hari penerapan',
    en: 'e.g., Weekly reporting time dropped from 3 hours to 35 minutes within 30 days',
    labelEn: 'Results & Timeframe',
  },
  'Isi Keluhan': {
    id: 'Contoh: Pelanggan menyampaikan paket datang terlambat 2 hari dan kemasan luar penyok di sudut',
    en: 'e.g., Customer reported a 2-day shipping delay with a dented outer carton corner',
    labelEn: 'Complaint Summary',
  },
  'Jumlah Output': {
    id: 'Contoh: 5 variasi caption siap pakai (pendek, storytelling, edukatif, soft-sell, dan ajakan diskusi)',
    en: 'e.g., 5 ready-to-use caption variations (short, story, educational, soft-sell, discussion)',
    labelEn: 'Number of Outputs',
  },
  Kampanye: {
    id: 'Contoh: Peluncuran menu musiman / kampanye edukasi 2 minggu di Instagram & TikTok',
    en: 'e.g., Seasonal product launch or 2-week educational campaign on Instagram & TikTok',
    labelEn: 'Campaign',
  },
  Kanal: {
    id: 'Contoh: Instagram Reels, TikTok, WhatsApp Broadcast, dan artikel blog',
    en: 'e.g., Instagram Reels, TikTok, email newsletter, and blog articles',
    labelEn: 'Channels',
  },
  'Kategori Produk': {
    id: 'Contoh: Minuman botol siap minum, paket snack sehat, dan hampers musiman',
    en: 'e.g., Ready-to-drink beverages, healthy snack packs, and seasonal gift boxes',
    labelEn: 'Product Categories',
  },
  'Keahlian Pemilik': {
    id: 'Contoh: Pengalaman 5 tahun di bidang kuliner, desain grafis, atau administrasi proyek',
    en: 'e.g., 5 years of hands-on experience in culinary craft, graphic design, or project ops',
    labelEn: 'Owner Skills',
  },
  'Keahlian Utama': {
    id: 'Contoh: UI/UX Design, React + TypeScript, Desain Sistem, dan Audit Aksesibilitas',
    en: 'e.g., UI/UX Design, React + TypeScript, Design Systems, and Accessibility Audits',
    labelEn: 'Core Skills',
  },
  'Kebijakan Toko': {
    id: 'Contoh: Jam operasional 09.00–17.00, pengiriman maksimal H+1, garansi retur 3 hari dengan video unboxing',
    en: 'e.g., Hours 9 AM–5 PM, next-business-day dispatch, 3-day return guarantee with unboxing proof',
    labelEn: 'Store Policy',
  },
  'Ketentuan Promosi': {
    id: 'Contoh: Berlaku untuk pembelian minimal Rp 150.000, tidak dapat digabung dengan voucher lain',
    en: 'e.g., Valid on orders over $40, cannot be combined with other promo codes',
    labelEn: 'Promo Terms',
  },
  'Keunggulan Terverifikasi': {
    id: 'Contoh: Garansi respons dukungan maksimal 4 jam kerja dan dokumentasi serah terima lengkap',
    en: 'e.g., Guaranteed 4-hour business-day support response and complete handover documentation',
    labelEn: 'Verified Advantages',
  },
  Keyword: {
    id: 'Contoh: cara membuat laporan kas sederhana di Excel',
    en: 'e.g., how to build a simple cash flow spreadsheet',
    labelEn: 'Keyword',
  },
  'Keyword Utama': {
    id: 'Contoh: panduan mengelola stok toko online untuk pemula',
    en: 'e.g., beginner inventory tracking guide for online shops',
    labelEn: 'Primary Keyword',
  },
  'Klaim Kunci': {
    id: 'Contoh: Model operasional kami mampu menutup biaya tetap pada bulan ke-4 berdasarkan data uji coba 20 klien',
    en: 'e.g., Our operating model reaches fixed-cost breakeven in month 4 based on 20 pilot clients',
    labelEn: 'Key Claims',
  },
  'Klaim Yang Terbukti': {
    id: 'Contoh: Baterai penuh bertahan untuk 10–12 kali pakai harian (berdasarkan uji pemakaian langsung)',
    en: 'e.g., Single full charge lasts 10–12 daily blends (based on hands-on testing)',
    labelEn: 'Verified Claims',
  },
  'Konteks Brand': {
    id: 'Contoh: Brand studio kreatif modern yang menyasar kreator digital dan bisnis menengah',
    en: 'e.g., Modern creative studio serving digital creators and growing businesses',
    labelEn: 'Brand Context',
  },
  'Konteks Percakapan': {
    id: 'Contoh: Klien sudah meminta penawaran 4 hari lalu saat rapat Zoom, namun belum memberi keputusan akhir',
    en: 'e.g., Prospect requested a proposal 4 days ago after a discovery call and has not replied yet',
    labelEn: 'Conversation Context',
  },
  'Konteks Promosi': {
    id: 'Contoh: Diskon bundling akhir bulan sebesar 10% yang berjalan selama 5 hari terakhir',
    en: 'e.g., 10% end-of-month bundle promotion running over the past 5 days',
    labelEn: 'Promotion Context',
  },
  'Kriteria Perbandingan': {
    id: 'Contoh: Rentang harga, kelengkapan fitur, kemudahan pakai, dukungan pelanggan, dan transparansi biaya',
    en: 'e.g., Pricing tier, feature scope, ease of use, customer support, and cost transparency',
    labelEn: 'Comparison Criteria',
  },
  'Kumpulan Ulasan': {
    id: 'Contoh: Tempel 10–20 ulasan pelanggan nyata (tanpa nama lengkap atau nomor HP pribadi)',
    en: 'e.g., Paste 10–20 real customer reviews (anonymized with zero personal identifiers)',
    labelEn: 'Customer Reviews Set',
  },
  'Manfaat Nyata': {
    id: 'Contoh: Membantu menghemat waktu persiapan harian dan menjaga kualitas hasil tetap konsisten',
    en: 'e.g., Saves daily preparation time while keeping output quality consistent',
    labelEn: 'Real Benefits',
  },
  'Manfaat Terverifikasi': {
    id: 'Contoh: Alur kerja 3 langkah yang sudah diuji oleh 15 pengguna awal dengan waktu belajar di bawah 30 menit',
    en: 'e.g., 3-step workflow tested by 15 pilot users with under 30 minutes onboarding',
    labelEn: 'Verified Benefits',
  },
  Marketplace: {
    id: 'Contoh: Shopee, Tokopedia, atau katalog website langsung',
    en: 'e.g., Shopee, Tokopedia, Shopify, or Amazon',
    labelEn: 'Marketplace',
  },
  'Masalah Audiens': {
    id: 'Contoh: Kesulitan menjaga jadwal publikasi konten karena kehabisan ide setiap minggu',
    en: 'e.g., Struggling to stay consistent with weekly content publishing due to ideation fatigue',
    labelEn: 'Audience Pain Point',
  },
  'Masalah Operasional': {
    id: 'Contoh: Input data pesanan masih berulang di 3 spreadsheet berbeda sehingga rawan salah salin',
    en: 'e.g., Order data is re-typed across 3 separate spreadsheets, causing frequent copy errors',
    labelEn: 'Operational Bottleneck',
  },
  'Masalah Pelanggan': {
    id: 'Contoh: Bingung memilih paket yang paling sesuai dengan ukuran tim dan anggaran saat ini',
    en: 'e.g., Unsure which plan best matches current team size and budget',
    labelEn: 'Customer Problem',
  },
  'Masalah Retensi': {
    id: 'Contoh: Pembeli pertama puas dengan produk, tetapi hanya 18% yang memesan ulang di bulan berikutnya',
    en: 'e.g., First-time buyers enjoy the product, yet only 18% reorder the following month',
    labelEn: 'Retention Challenge',
  },
  'Nama Brand & Industri': {
    id: 'Contoh: Sinar Craft — Industri kerajinan dekorasi rumah & hadiah custom',
    en: 'e.g., Sinar Craft — Home decor and custom giftware studio',
    labelEn: 'Brand Name & Industry',
  },
  'Nama Layanan': {
    id: 'Contoh: Jasa Desain & Pemeliharaan Website Perusahaan',
    en: 'e.g., Corporate Website Design & Maintenance Retainer',
    labelEn: 'Service Name',
  },
  'Nama Menu': {
    id: 'Contoh: Ayam Bakar Madu Sambal Matah (Porsi Personal dengan Nasi Hangat)',
    en: 'e.g., Honey-Glazed Grilled Chicken with Fresh Herb Relish & Steamed Rice',
    labelEn: 'Menu Item Name',
  },
  'Nama Penerima': {
    id: 'Contoh: Ibu Rina (Manajer Operasional PT Maju Bersama)',
    en: 'e.g., Rina Pratama (Operations Manager, Maju Bersama Co.)',
    labelEn: 'Recipient Name',
  },
  'Nama Toko': {
    id: 'Contoh: Toko Roti & Kopi Harian Senja',
    en: 'e.g., Senja Daily Bakery & Coffee',
    labelEn: 'Store Name',
  },
  'Nilai Brand': {
    id: 'Contoh: Ketekunan perajin lokal, bahan baku jujur, dan keberlanjutan komunitas',
    en: 'e.g., Local craftsmanship, honest ingredients, and community sustainability',
    labelEn: 'Brand Values',
  },
  'Opsi Pengiriman': {
    id: 'Contoh: Kurir instan dalam kota (GoSend/GrabExpress), reguler 2–3 hari, dan ambil di toko',
    en: 'e.g., Same-day local courier, 2–3 day standard parcel, and in-store pickup',
    labelEn: 'Delivery Options',
  },
  'Opsi Solusi': {
    id: 'Contoh: Pengiriman ulang item yang kurang gratis hari ini, atau pengembalian dana penuh sesuai pilihan pelanggan',
    en: 'e.g., Free same-day replacement of the missing item or full refund per customer preference',
    labelEn: 'Resolution Options',
  },
  Panjang: {
    id: 'Contoh: 900–1.200 kata dengan subjudul H2/H3 dan poin ringkas mudah dipindai',
    en: 'e.g., 900–1,200 words structured with clear H2/H3 headings and scannable bullets',
    labelEn: 'Target Length',
  },
  Pasar: {
    id: 'Contoh: Pasar layanan katering sehat & minuman artisan di kota besar Indonesia',
    en: 'e.g., Urban healthy meal-prep and specialty beverage market',
    labelEn: 'Market',
  },
  'Pasar atau Industri': {
    id: 'Contoh: Industri makanan sehat siap saji atau aplikasi produktivitas tim kecil',
    en: 'e.g., Ready-to-eat healthy food sector or small-team productivity software',
    labelEn: 'Market or Industry',
  },
  'Pasar Sasaran': {
    id: 'Contoh: Pekerja profesional muda dan keluarga perkotaan usia 24–40 tahun',
    en: 'e.g., Urban young professionals and families aged 24–40',
    labelEn: 'Target Market',
  },
  'Pasar Target': {
    id: 'Contoh: Pelanggan ritel online usia 22–38 tahun di wilayah Jabodetabek dan Bandung',
    en: 'e.g., Online retail buyers aged 22–38 in major metro areas',
    labelEn: 'Target Market',
  },
  Pelanggan: {
    id: 'Contoh: Pelanggan aktif 3 bulan terakhir (pembeli satuan & langganan bulanan)',
    en: 'e.g., Active customers over the past 3 months (one-time buyers & monthly subscribers)',
    labelEn: 'Customers',
  },
  'Pelanggan Sasaran': {
    id: 'Contoh: Pelanggan loyal yang sudah bertransaksi minimal 2 kali dalam 60 hari terakhir',
    en: 'e.g., Repeat customers who have purchased at least twice in the past 60 days',
    labelEn: 'Target Customers',
  },
  Penerima: {
    id: 'Contoh: Manajer Pengadaan / Pemilik Usaha (perkenalan pertama yang ringkas & sopan)',
    en: 'e.g., Procurement Manager or Business Owner (concise, polite first outreach)',
    labelEn: 'Recipient',
  },
  'Pertanyaan Pelanggan': {
    id: 'Contoh: Kapan paket dikirim, apakah tersedia COD, bagaimana cara klaim garansi, dan apakah bisa beli grosir?',
    en: 'e.g., Dispatch times, payment options, warranty claims, and bulk pricing',
    labelEn: 'Customer Questions',
  },
  'Platform Prioritas': {
    id: 'Contoh: Instagram, TikTok, dan YouTube Shorts (maksimal 2–3 kanal utama)',
    en: 'e.g., Instagram, TikTok, and YouTube Shorts (top 2–3 priority channels)',
    labelEn: 'Priority Platforms',
  },
  'Platform Publikasi': {
    id: 'Contoh: Katalog e-commerce (Shopee/Tokopedia), Instagram 4:5, dan banner website',
    en: 'e.g., E-commerce catalog, 4:5 Instagram feed, and website hero banner',
    labelEn: 'Publishing Platforms',
  },
  'Platform Utama': {
    id: 'Contoh: Instagram dan TikTok dengan distribusi ulang ke WhatsApp Channel',
    en: 'e.g., Instagram and TikTok with secondary distribution to YouTube Shorts',
    labelEn: 'Primary Platforms',
  },
  'Poin Inti Materi': {
    id: 'Contoh: Tentukan target audiens, pilih pilar konten, buat hook kuat, sesuaikan format per platform, dan ukur performa.',
    en: 'e.g., Define target audience, choose content pillars, craft strong hooks, adapt per platform, and track metrics.',
    labelEn: 'Core Material Points',
  },
  'Portofolio/Bukti': {
    id: 'Contoh: 3 proyek nyata yang pernah ditangani, artikel tulisan sendiri, atau testimoni rekan kerja',
    en: 'e.g., 3 completed real projects, published essays, or verified colleague testimonials',
    labelEn: 'Portfolio / Proof',
  },
  Produk: {
    id: 'Contoh: Tumbler Stainless Insulasi 500ml atau Paket Layanan Desain Brand',
    en: 'e.g., 500ml Insulated Stainless Tumbler or Brand Identity Service Package',
    labelEn: 'Product',
  },
  'Produk Unggulan': {
    id: 'Contoh: 2–3 produk atau layanan utama yang paling diminati pelanggan saat ini',
    en: 'e.g., Top 2–3 flagship products or services currently driving customer demand',
    labelEn: 'Flagship Products',
  },
  'Produk/Jasa': {
    id: 'Contoh: Jasa perawatan AC rumah tangga atau produk skincare harian berizin BPOM',
    en: 'e.g., Residential HVAC maintenance service or everyday skincare product line',
    labelEn: 'Product / Service',
  },
  'Produk/Kampanye': {
    id: 'Contoh: Rilis koleksi edisi terbatas bulan ini & ringkasan artikel panduan terbaru',
    en: 'e.g., Monthly limited-edition release and curated guide highlights',
    labelEn: 'Product / Campaign',
  },
  'Profil Klien': {
    id: 'Contoh: Perusahaan distribusi menengah (40 karyawan) yang ingin merapikan alur pemesanan B2B',
    en: 'e.g., Mid-size distributor (40 staff) modernizing its B2B ordering workflow',
    labelEn: 'Client Profile',
  },
  'Profil Tokoh': {
    id: 'Contoh: Perajin lokal generasi kedua berusia 30 tahun dengan pakaian kerja khas bengkelnya',
    en: 'e.g., Second-generation 30-year-old artisan in authentic workshop attire',
    labelEn: 'Character Profile',
  },
  'Referensi Materi': {
    id: 'Contoh: Ringkasan catatan riset, tautan dokumentasi resmi, atau poin pengalaman nyata yang akan dibahas',
    en: 'e.g., Research notes, official documentation links, or real experience bullet points',
    labelEn: 'Reference Material',
  },
  'Solusi Produk': {
    id: 'Contoh: Formula lembut bebas pewangi sintetis yang membantu menenangkan kulit sensitif sehari-hari',
    en: 'e.g., Fragrance-free gentle formula designed to soothe sensitive skin daily',
    labelEn: 'Product Solution',
  },
  'Solusi Utama': {
    id: 'Contoh: Sistem pencatatan terpadu satu layar yang memangkas input berulang hingga 60%',
    en: 'e.g., Unified single-screen tracking workflow cutting duplicate data entry by 60%',
    labelEn: 'Core Solution',
  },
  'Status Pemeriksaan': {
    id: 'Contoh: Tim gudang sudah memverifikasi stok kurang kirim; paket pengganti siap dikirim hari ini',
    en: 'e.g., Warehouse confirmed the short shipment; replacement parcel is ready to ship today',
    labelEn: 'Verification Status',
  },
  'Sudut Cerita': {
    id: 'Contoh: Di balik layar proses uji coba produk dari kegagalan awal hingga menemukan formula terbaik',
    en: 'e.g., Behind-the-scenes journey from early prototypes to the refined final product',
    labelEn: 'Story Angle',
  },
  'Sumber Data': {
    id: 'Contoh: Survei 35 pelanggan terakhir, riwayat chat CS, dan ulasan marketplace 60 hari terakhir',
    en: 'e.g., 35 recent customer surveys, support chat logs, and 60-day marketplace reviews',
    labelEn: 'Data Sources',
  },
  'Sumber Daya': {
    id: 'Contoh: Tim inti 4 orang, modal kerja terbatas, dan 1 ruang produksi aktif',
    en: 'e.g., Core team of 4, lean working capital, and 1 active production space',
    labelEn: 'Available Resources',
  },
  'Sumber Rujukan': {
    id: 'Contoh: Dokumentasi resmi, data laporan industri terpublikasi, atau pengalaman praktik internal',
    en: 'e.g., Official documentation, published industry reports, or documented internal case studies',
    labelEn: 'Reference Sources',
  },
  'Tantangan Klien': {
    id: 'Contoh: Waktu proses penawaran terlalu lambat dan laporan proyek belum tersentralisasi',
    en: 'e.g., Slow proposal turnaround and fragmented project progress reporting',
    labelEn: 'Client Challenges',
  },
  'Target Audiens Pitch': {
    id: 'Contoh: Angel investor tahap awal atau calon mitra strategis industri ritel',
    en: 'e.g., Early-stage angel investors or strategic retail distribution partners',
    labelEn: 'Pitch Audience',
  },
  'Target Hasil': {
    id: 'Contoh: Meningkatkan interaksi komentar & simpan (save) serta trafik klik ke halaman katalog',
    en: 'e.g., Increase saves, meaningful comments, and qualified clicks to the catalog page',
    labelEn: 'Target Outcome',
  },
  'Target Klien': {
    id: 'Contoh: Perusahaan menengah, agensi kreatif, atau pengelola properti komersial',
    en: 'e.g., Mid-size companies, creative agencies, or commercial property operators',
    labelEn: 'Target Clients',
  },
  'Target Konsumen': {
    id: 'Contoh: Pembeli harian usia 24–40 tahun yang mengutamakan kepraktisan dan kualitas bahan',
    en: 'e.g., Everyday buyers aged 24–40 prioritizing convenience and ingredient quality',
    labelEn: 'Target Consumers',
  },
  'Target Market': {
    id: 'Contoh: Pembeli gaya hidup modern usia 22–38 tahun di segmen menengah ke atas',
    en: 'e.g., Modern lifestyle shoppers aged 22–38 in the mid-to-premium segment',
    labelEn: 'Target Market',
  },
  'Target Pelanggan': {
    id: 'Contoh: Pelanggan ritel dan klien repeat order di segmen jasa/produk Anda',
    en: 'e.g., Retail buyers and repeat clients in your product or service niche',
    labelEn: 'Target Customers',
  },
  'Target Pembeli': {
    id: 'Contoh: Pembeli hadiah, pekerja kantor, dan keluarga muda yang berbelanja online',
    en: 'e.g., Gift shoppers, office workers, and young families buying online',
    labelEn: 'Target Buyers',
  },
  'Target Pengunjung': {
    id: 'Contoh: Calon klien yang datang dari pencarian Google atau tautan profil media sosial',
    en: 'e.g., Prospective clients arriving from search results or social profile links',
    labelEn: 'Target Visitors',
  },
  Tawaran: {
    id: 'Contoh: Sesi audit singkat gratis 15 menit + proposal perbaikan transparan tanpa komitmen awal',
    en: 'e.g., Complimentary 15-minute diagnostic call plus a transparent improvement proposal',
    labelEn: 'Offer',
  },
  Tim: {
    id: 'Contoh: 1 pendiri (produk & penjualan), 2 staf operasional, dan 1 admin keuangan paruh waktu',
    en: 'e.g., 1 founder (product & sales), 2 operations staff, and 1 part-time finance admin',
    labelEn: 'Team',
  },
  'Tone Brand': {
    id: 'Contoh: Hangat, ramah, lugas, dan profesional tanpa terkesan kaku atau memaksa',
    en: 'e.g., Warm, approachable, clear, and professional without sounding pushy',
    labelEn: 'Brand Tone',
  },
  'Tool Eksekutor': {
    id: 'Contoh: Google Flow / Veo atau tool video AI pilihan Anda',
    en: 'e.g., Google Flow / Veo or your preferred external AI video tool',
    labelEn: 'Executor Tool',
  },
  'Topik Carousel': {
    id: 'Contoh: 5 Kesalahan Umum Membuat Poster Promo yang Bikin Pembaca Langsung Scroll Lewat',
    en: 'e.g., 5 Common Promo Poster Mistakes That Make Viewers Scroll Past',
    labelEn: 'Carousel Topic',
  },
  'Topik Materi Utama': {
    id: 'Contoh: Video edukasi 10 menit tentang cara menyusun strategi konten pemasaran untuk bisnis kecil.',
    en: 'e.g., 10-minute educational video on building a marketing content strategy for small businesses.',
    labelEn: 'Core Material Topic',
  },
  'Topik Program': {
    id: 'Contoh: Podcast obrolan teknologi, kreativitas, dan pengembangan karier mingguan',
    en: 'e.g., Weekly podcast discussing technology, creativity, and career growth',
    labelEn: 'Show / Program Topic',
  },
  'Topik Sensitif': {
    id: 'Contoh: Pemberitahuan penyesuaian harga layanan atau klarifikasi keterlambatan pengiriman massal',
    en: 'e.g., Service pricing adjustment notice or transparent update on a shipping delay',
    labelEn: 'Sensitive Topic',
  },
  'Tujuan CTA': {
    id: 'Contoh: Mengajak pembaca menyimpan postingan, berkomentar, atau klik link katalog di bio',
    en: 'e.g., Encourage readers to save the post, leave a comment, or click the catalog link in bio',
    labelEn: 'CTA Goal',
  },
  'Tujuan Follow-Up': {
    id: 'Contoh: Menanyakan apakah proposal sudah sesuai dan menawarkan diskusi singkat bila ada revisi',
    en: 'e.g., Check whether the proposal aligns and offer a quick call to answer questions',
    labelEn: 'Follow-Up Goal',
  },
  'Tujuan Konten': {
    id: 'Contoh: Mengedukasi audiens baru sekaligus membangun kepercayaan sebelum menawarkan produk',
    en: 'e.g., Educate new followers and build trust ahead of any product offer',
    labelEn: 'Content Goal',
  },
  'Tujuan Pitch': {
    id: 'Contoh: Mendapatkan persetujuan rapat lanjutan atau pendanaan tahap awal',
    en: 'e.g., Secure a follow-up deep-dive meeting or seed investment commitment',
    labelEn: 'Pitch Goal',
  },
  'Tujuan Presentasi': {
    id: 'Contoh: Menyampaikan ringkasan progres dan mendapatkan persetujuan keputusan dari pimpinan',
    en: 'e.g., Present concise progress findings and secure leadership sign-off',
    labelEn: 'Presentation Goal',
  },
  'Tujuan Promosi': {
    id: 'Contoh: Meningkatkan kesadaran produk baru dan mendorong transaksi pertama dari audiens hangat',
    en: 'e.g., Build awareness for a new release and drive first-time orders from warm leads',
    labelEn: 'Promotion Goal',
  },
  Wilayah: {
    id: 'Contoh: Jabodetabek & Jawa Barat (atau pasar nasional Indonesia)',
    en: 'e.g., Greater Jakarta & West Java (or nationwide Indonesia)',
    labelEn: 'Region',
  },
  'Wilayah Pasar': {
    id: 'Contoh: Kota-kota besar di Indonesia (atau pasar regional Asia Tenggara)',
    en: 'e.g., Major Indonesian cities (or Southeast Asia regional market)',
    labelEn: 'Market Region',
  },

  // Dev, Coding, UI/UX, Spreadsheet, Legal & Operations
  'Cara Reproduksi': {
    id: 'Contoh: 1) Buka halaman Checkout di HP; 2) Pilih kurir; 3) Klik Bayar → tombol tidak merespons',
    en: 'e.g., 1) Open Checkout on mobile; 2) Select courier; 3) Tap Pay → button does not respond',
    labelEn: 'Steps to Reproduce',
  },
  'Contoh Data': {
    id: 'Contoh: Kolom A: Tanggal, Kolom B: Kategori, Kolom C: Nominal (5 baris contoh)',
    en: 'e.g., Col A: Date, Col B: Category, Col C: Amount (5 sample rows)',
    labelEn: 'Sample Data',
  },
  'Contoh Produk': {
    id: 'Contoh: Paket Kopi Susu 1 Liter (bahan kopi, susu, gula aren, botol, label)',
    en: 'e.g., 1-Liter Iced Latte Bottle (beans, milk, syrup, bottle, label)',
    labelEn: 'Sample Product',
  },
  'Contoh Skema CSV': {
    id: 'Contoh: order_id,tanggal,nama_produk,qty,harga_satuan,status (UTF-8, pemisah koma)',
    en: 'e.g., order_id,date,product_name,qty,unit_price,status (UTF-8, comma-delimited)',
    labelEn: 'Sample CSV Schema',
  },
  'Daftar Fitur': {
    id: 'Contoh: Pencarian cepat, filter kategori, dashboard ringkasan, dan ekspor laporan CSV',
    en: 'e.g., Fast search, category filters, summary dashboard, and CSV report export',
    labelEn: 'Feature List',
  },
  'Daftar Kategori': {
    id: 'Contoh: Penjualan Produk, Jasa, Bahan Baku, Operasional, Pemasaran, dan Pengiriman',
    en: 'e.g., Product Sales, Services, Raw Materials, Operations, Marketing, Shipping',
    labelEn: 'Category List',
  },
  'Daftar Kategori Kas': {
    id: 'Contoh: Masuk (Penjualan Tunai, Transfer, Piutang); Keluar (Bahan Baku, Gaji, Listrik, Kemasan)',
    en: 'e.g., Inflow (Cash Sales, Transfers, Receivables); Outflow (Materials, Payroll, Utilities, Packaging)',
    labelEn: 'Cash Categories',
  },
  'Daftar Klasifikasi': {
    id: 'Contoh: Surat Keputusan (SK), Undangan (UND), Penawaran (PNW), dan Memo Internal (MI)',
    en: 'e.g., Official Decree (DEC), Invitation (INV), Proposal (PRP), Internal Memo (MEM)',
    labelEn: 'Classification Codes',
  },
  'Daftar Peserta': {
    id: 'Contoh: Kepala Proyek, Tim Produk, Tim Operasional, dan Admin (tanpa data pribadi sensitif)',
    en: 'e.g., Project Lead, Product Team, Operations Team, and Admin (roles only, no sensitive PII)',
    labelEn: 'Attendees',
  },
  'Daftar Produk': {
    id: 'Contoh: SKU-01 Kopi 250g, SKU-02 Teh Herbal 100g, SKU-03 Gelas Keramik (beserta stok minimum)',
    en: 'e.g., SKU-01 Coffee 250g, SKU-02 Herbal Tea 100g, SKU-03 Ceramic Mug (with reorder thresholds)',
    labelEn: 'Product List',
  },
  'Daftar Proyek': {
    id: 'Contoh: 3 proyek pilihan lengkap dengan peran Anda, masalah awal, dan hasil yang dicapai',
    en: 'e.g., 3 selected projects showing your role, initial problem, and measurable outcome',
    labelEn: 'Project List',
  },
  'Daftar Status': {
    id: 'Contoh: Baru Masuk, Diproses, Menunggu Tanda Tangan, Selesai, Diarsipkan',
    en: 'e.g., Received, In Progress, Awaiting Signature, Completed, Archived',
    labelEn: 'Status List',
  },
  'Daftar Tugas': {
    id: 'Contoh: Finalisasi proposal klien, balas 5 email prioritas, cek laporan mingguan, siapkan materi rapat',
    en: 'e.g., Finalize client proposal, reply to 5 priority emails, review weekly report, prep meeting deck',
    labelEn: 'Task List',
  },
  'Data Field': {
    id: 'Contoh: id (string), nama (string), email (string), status (active|archived), created_at (ISO date)',
    en: 'e.g., id (string), name (string), email (string), status (active|archived), created_at (ISO date)',
    labelEn: 'Data Fields',
  },
  'Data Tersedia': {
    id: 'Contoh: Rekap penjualan bulanan, catatan kas masuk/keluar, dan daftar biaya tetap operasional',
    en: 'e.g., Monthly sales totals, cash inflow/outflow logs, and fixed operating cost sheet',
    labelEn: 'Available Data',
  },
  'Database Engine': {
    id: 'Contoh: PostgreSQL 16, MySQL 8, atau SQLite',
    en: 'e.g., PostgreSQL 16, MySQL 8, or SQLite',
    labelEn: 'Database Engine',
  },
  'Di Luar Ruang Lingkup': {
    id: 'Contoh: Tidak perlu login akun, tidak perlu pembayaran online, dan tidak perlu server backend berbayar',
    en: 'e.g., No user login, no online checkout, and no paid backend server required',
    labelEn: 'Out of Scope',
  },
  'Dokumen Kontrak': {
    id: 'Contoh: Tempel klausul utama atau ringkasan draf perjanjian (samarkan nama/identitas rahasia)',
    en: 'e.g., Paste key clauses or contract draft summary (redact confidential names/IDs)',
    labelEn: 'Contract Draft',
  },
  'Editor Video': {
    id: 'Contoh: Tanpa editor manual (langsung ekspor dari AI Video), atau opsional CapCut / DaVinci Resolve',
    en: 'e.g., Direct AI video export (no manual editor required), or optional CapCut / DaVinci Resolve',
    labelEn: 'Video Editor',
  },
  'Entitas/Tabel': {
    id: 'Contoh: customers (id, name), orders (id, customer_id, total, created_at), order_items (order_id, sku, qty)',
    en: 'e.g., customers (id, name), orders (id, customer_id, total, created_at), order_items (order_id, sku, qty)',
    labelEn: 'Entities / Tables',
  },
  'Error UX': {
    id: 'Contoh: Pesan error inline yang spesifik per syarat password tanpa menghapus isi input pengguna',
    en: 'e.g., Specific inline requirement feedback without clearing the user’s typed input',
    labelEn: 'Error UX',
  },
  'Fitur yang Selesai Dibangun': {
    id: 'Contoh: Halaman beranda, formulir tambah transaksi, filter bulan, dan ekspor CSV',
    en: 'e.g., Home dashboard, add-transaction form, month filter, and CSV export',
    labelEn: 'Completed Features',
  },
  'Fitur/CTA': {
    id: 'Contoh: Hero dengan tombol Konsultasi WhatsApp, daftar layanan 3 kolom, testimoni, dan FAQ ringkas',
    en: 'e.g., Hero with primary inquiry CTA, 3-column services grid, testimonials, and concise FAQ',
    labelEn: 'Features / CTA',
  },
  'Formula Yang Dipelajari': {
    id: 'Contoh: XLOOKUP, SUMIFS, IFERROR, dan Pivot Table untuk rekap penjualan bulanan',
    en: 'e.g., XLOOKUP, SUMIFS, IFERROR, and Pivot Tables for monthly sales rollups',
    labelEn: 'Formulas to Learn',
  },
  'Fungsi CRUD': {
    id: 'Contoh: Daftar data dengan pagination, lihat detail, tambah item baru, ubah sebagian (PATCH), dan hapus aman',
    en: 'e.g., Paginated list, get detail, create item, partial update (PATCH), and safe delete',
    labelEn: 'CRUD Operations',
  },
  'Fungsi yang Diinginkan': {
    id: 'Contoh: Catat pengeluaran via perintah /catat, lihat ringkasan harian /rekap, dan kirim pengingat jadwal',
    en: 'e.g., Log expenses via /log, view daily totals via /summary, and send scheduled reminders',
    labelEn: 'Desired Bot Functions',
  },
  'Gaya & Perangkat': {
    id: 'Contoh: Tampilan bersih modern dengan prioritas kenyamanan akses di layar HP & desktop',
    en: 'e.g., Clean modern interface optimized for both mobile and desktop screens',
    labelEn: 'Style & Target Devices',
  },
  'Google Flow/Tool Lain': {
    id: 'Contoh: Google Flow / Veo, Kling, Runway, atau Claude + Remotion (motion berbasis kode)',
    en: 'e.g., Google Flow / Veo, Kling, Runway, or Claude + Remotion (code-driven motion)',
    labelEn: 'AI Video / Motion Executor',
  },
  Integrasi: {
    id: 'Contoh: Google Sheets (penyimpanan rekap) dan notifikasi grup Telegram',
    en: 'e.g., Google Sheets (data log) and Telegram group notifications',
    labelEn: 'Integrations',
  },
  'Jenis Vendor': {
    id: 'Contoh: Pemasok kemasan cetak, penyedia logistik reguler, atau vendor bahan baku rutin',
    en: 'e.g., Packaging print supplier, logistics carrier, or recurring raw-material vendor',
    labelEn: 'Vendor Type',
  },
  'Kebijakan Penyimpanan': {
    id: 'Contoh: Data hanya disimpan lokal di browser (localStorage) atau disimpan di database maksimal 12 bulan',
    en: 'e.g., Stored locally in browser only (localStorage) or retained in database up to 12 months',
    labelEn: 'Data Retention Policy',
  },
  'Kebutuhan Autentikasi': {
    id: 'Contoh: Login email + password minimal 10 karakter dengan rate limiting & reset password aman',
    en: 'e.g., Email + password login (10+ chars) with rate limiting and secure password reset',
    labelEn: 'Authentication Requirements',
  },
  'Keluhan Checkout': {
    id: 'Contoh: Formulir alamat terlalu panjang, biaya ongkir baru muncul di langkah terakhir, tombol bayar sering terlewat di HP',
    en: 'e.g., Overlong address form, shipping cost hidden until final step, pay CTA below the fold on mobile',
    labelEn: 'Checkout Friction Points',
  },
  Kendala: {
    id: 'Contoh: Jawaban AI sebelumnya terlalu umum, terlalu panjang, atau belum mengikuti format tabel',
    en: 'e.g., Previous AI responses were too generic, overly verbose, or ignored the requested table format',
    labelEn: 'Constraints / Friction',
  },
  'Kendala Utama': {
    id: 'Contoh: Keterbatasan tim operasional, ketergantungan pada 1 pemasok, dan fluktuasi permintaan musiman',
    en: 'e.g., Lean team capacity, single-supplier dependency, and seasonal demand swings',
    labelEn: 'Key Constraints',
  },
  'Keterbatasan Lingkungan': {
    id: 'Contoh: Python 3.11 standar (pandas/csv), ukuran file hingga 50MB, dijalankan offline di laptop',
    en: 'e.g., Standard Python 3.11 (csv/pandas), files up to 50MB, running offline on a laptop',
    labelEn: 'Environment Constraints',
  },
  'Kode Divisi': {
    id: 'Contoh: ADM (Administrasi), KEU (Keuangan), OPS (Operasional), HRD (SDM)',
    en: 'e.g., ADM (Admin), FIN (Finance), OPS (Operations), HR (People)',
    labelEn: 'Department Codes',
  },
  'Kode/Log': {
    id: 'Contoh: Tempel potongan fungsi error dan pesan stack trace (hapus token/API key terlebih dahulu)',
    en: 'e.g., Paste the failing snippet and error stack trace (redact any tokens or API keys first)',
    labelEn: 'Code / Error Log',
  },
  'Kolom Wajib': {
    id: 'Contoh: Nomor Urut, Tanggal, Jenis Surat, Pengirim/Penerima, Perihal, PIC, dan Status',
    en: 'e.g., Sequence No., Date, Type, Sender/Recipient, Subject, Owner, and Status',
    labelEn: 'Required Columns',
  },
  'Konteks Publikasi': {
    id: 'Contoh: Email resmi ke klien, dokumen proposal bisnis, atau artikel edukasi blog',
    en: 'e.g., Formal client email, business proposal document, or educational blog post',
    labelEn: 'Publishing Context',
  },
  'KPI dan Grafik': {
    id: 'Contoh: Kartu total penjualan bulan ini, grafik tren mingguan, dan tabel 5 produk terlaris',
    en: 'e.g., Monthly sales KPI cards, weekly trend chart, and top-5 products table',
    labelEn: 'KPIs & Charts',
  },
  'Kriteria Hasil': {
    id: 'Contoh: Seluruh alur utama jalan di HP & desktop tanpa error console dan data tersimpan stabil',
    en: 'e.g., All core flows work smoothly on mobile & desktop with zero console errors',
    labelEn: 'Acceptance Criteria',
  },
  'Lingkungan Hosting': {
    id: 'Contoh: VPS ringan, Railway/Render free-tier, atau Cloudflare Workers (tanpa biaya besar)',
    en: 'e.g., Lightweight VPS, Railway/Render, or serverless worker with low monthly cost',
    labelEn: 'Hosting Environment',
  },
  'Masalah UI Lama': {
    id: 'Contoh: Tabel data terlalu padat, kontras teks abu-abu terlalu pudar, dan navigasi sulit dipakai di HP',
    en: 'e.g., Crowded tables, low-contrast muted labels, and cramped mobile navigation',
    labelEn: 'Legacy UI Issues',
  },
  'Metrik Utama': {
    id: 'Contoh: Waktu selesaikan tugas harian, tingkat penyelesaian formulir, dan kejelasan status pesanan',
    en: 'e.g., Task completion speed, form completion rate, and instant order status clarity',
    labelEn: 'Key Metrics',
  },
  'Mutasi Keluar': {
    id: 'Contoh: Pengurangan stok dari penjualan harian, sampel, atau barang rusak/retur',
    en: 'e.g., Stock deductions from daily sales, samples, or damaged/returned items',
    labelEn: 'Stock Outflows',
  },
  'Mutasi Masuk': {
    id: 'Contoh: Penambahan stok dari pembelian pemasok, hasil produksi, atau retur layak jual',
    en: 'e.g., Stock additions from supplier deliveries, production batches, or restocked returns',
    labelEn: 'Stock Inflows',
  },
  'Nama Dashboard': {
    id: 'Contoh: Dashboard Monitoring Pesanan & Stok Harian',
    en: 'e.g., Daily Order & Inventory Monitoring Dashboard',
    labelEn: 'Dashboard Name',
  },
  'Nama Instansi / Perusahaan': {
    id: 'Contoh: CV Karya Mandiri Nusantara / Yayasan Pendidikan Harapan',
    en: 'e.g., Karya Mandiri Co. / Harapan Education Foundation',
    labelEn: 'Organization / Company Name',
  },
  'Nama Posisi': {
    id: 'Contoh: Admin Operasional & Layanan Pelanggan (Full-Time / Hybrid)',
    en: 'e.g., Operations & Customer Support Coordinator (Full-Time / Hybrid)',
    labelEn: 'Role Title',
  },
  'Negara/Jurisdiksi': {
    id: 'Contoh: Indonesia (UU Pelindungan Data Pribadi / UU PDP) atau pengguna internasional',
    en: 'e.g., Indonesia (PDP Law) or international web users',
    labelEn: 'Country / Jurisdiction',
  },
  'Opsi Kurir': {
    id: 'Contoh: Reguler 2–3 hari, Instan 3 jam, dan Gratis Ongkir bersyarat dengan estimasi jelas',
    en: 'e.g., Standard 2–3 day, Express same-day, and conditional free shipping with clear ETAs',
    labelEn: 'Courier Options',
  },
  Pengecualian: {
    id: 'Contoh: Transaksi di atas Rp 5 juta atau permintaan refund khusus wajib eskalasi ke Supervisor',
    en: 'e.g., Orders above $500 or special refund requests require Supervisor approval',
    labelEn: 'Exceptions & Escalation',
  },
  Pengguna: {
    id: 'Contoh: Tim operasional lapangan (10 staf) dan 2 admin pemantau',
    en: 'e.g., 10 field operations staff and 2 monitoring admins',
    labelEn: 'Users',
  },
  'Pengguna Target': {
    id: 'Contoh: Pengurus komunitas, pekerja freelance, atau pengguna rumahan di HP & laptop',
    en: 'e.g., Community coordinators, freelancers, or everyday users on mobile & desktop',
    labelEn: 'Target Users',
  },
  'Pengguna Utama': {
    id: 'Contoh: Pemilik usaha dan manajer keuangan non-teknis yang butuh ringkasan cepat',
    en: 'e.g., Business owners and non-technical managers needing quick executive clarity',
    labelEn: 'Primary Users',
  },
  'Perangkat & Ukuran Layar Target': {
    id: 'Contoh: Desktop 1440px, Tablet 768px, dan Mobile 390px (Chrome & Safari)',
    en: 'e.g., Desktop 1440px, Tablet 768px, and Mobile 390px (Chrome & Safari)',
    labelEn: 'Target Devices & Viewports',
  },
  'Perilaku yang Diinginkan': {
    id: 'Contoh: Saat filter dipilih, daftar langsung terupdate tanpa reload dan tombol tetap rapi di layar HP',
    en: 'e.g., Selecting a filter updates the list immediately without reload and keeps mobile buttons aligned',
    labelEn: 'Desired Behavior',
  },
  'Pihak Terkait': {
    id: 'Contoh: Penyedia jasa (freelancer/agensi) dan klien perusahaan pemberi kerja',
    en: 'e.g., Service provider (freelancer/agency) and commissioning business client',
    labelEn: 'Involved Parties',
  },
  'Platform Repository': {
    id: 'Contoh: GitHub (repository publik atau privat)',
    en: 'e.g., GitHub (public or private repository)',
    labelEn: 'Repository Platform',
  },
  'Profil Pembeli': {
    id: 'Contoh: Pembeli mobile-first usia 22–40 tahun yang sering bertransaksi via QRIS dan e-wallet',
    en: 'e.g., Mobile-first shoppers aged 22–40 preferring instant wallet & card checkout',
    labelEn: 'Buyer Profile',
  },
  'Prompt Awal': {
    id: 'Contoh: Tempel draf prompt lama Anda yang ingin diperjelas struktur dan kriterianya',
    en: 'e.g., Paste your existing draft prompt that needs clearer structure and criteria',
    labelEn: 'Initial Prompt',
  },
  'Ringkasan Pengalaman': {
    id: 'Contoh: 4 tahun membangun produk web & desain antarmuka untuk klien ritel dan edukasi',
    en: 'e.g., 4 years building web apps and UI systems for retail and education clients',
    labelEn: 'Experience Summary',
  },
  'Ringkasan SOP': {
    id: 'Contoh: Alur penerimaan pesanan, pengecekan kualitas, pengemasan, dan serah terima shift',
    en: 'e.g., Order intake, quality check, packing workflow, and shift handover',
    labelEn: 'SOP Summary',
  },
  'Ringkasan Spesifikasi Saat Ini': {
    id: 'Contoh: Aplikasi catat kas warga dengan fitur tambah pemasukan/pengeluaran dan laporan bulanan',
    en: 'e.g., Community cash tracker with income/expense logging and monthly report export',
    labelEn: 'Current Spec Summary',
  },
  'Role Pengguna': {
    id: 'Contoh: Admin (baca & edit penuh), Staf Input (tambah data), Pimpinan (hanya baca dashboard)',
    en: 'e.g., Admin (full edit), Staff (data entry), Viewer (read-only dashboard)',
    labelEn: 'User Roles',
  },
  'Skema Google Sheets': {
    id: 'Contoh: Tab Transaksi (Tanggal, Jenis, Kategori, Nominal), Tab Produk (SKU, Nama, Stok), Tab Ringkasan',
    en: 'e.g., Transactions tab (Date, Type, Category, Amount), Products tab (SKU, Name, Stock), Summary tab',
    labelEn: 'Google Sheets Schema',
  },
  'Stack Backend': {
    id: 'Contoh: Node.js + Express + TypeScript (atau FastAPI / Next.js Route Handlers)',
    en: 'e.g., Node.js + Express + TypeScript (or FastAPI / Next.js Route Handlers)',
    labelEn: 'Backend Stack',
  },
  'Stack Teknologi': {
    id: 'Contoh: React + TypeScript di frontend, Node.js + PostgreSQL di backend',
    en: 'e.g., React + TypeScript frontend with Node.js + PostgreSQL backend',
    labelEn: 'Tech Stack',
  },
  'Stakeholder/PIC': {
    id: 'Contoh: Supervisor Operasional (penanggung jawab), Admin Gudang (pelaksana), CS (eskalasi)',
    en: 'e.g., Operations Supervisor (owner), Warehouse Admin (executor), Support (escalation)',
    labelEn: 'Stakeholders / PIC',
  },
  'Stok Awal': {
    id: 'Contoh: Jumlah stok fisik hasil opname di awal bulan per kode SKU',
    en: 'e.g., Verified opening physical stock count per SKU at month start',
    labelEn: 'Opening Stock',
  },
  'Struktur Kolom': {
    id: 'Contoh: Kolom A: Tanggal, B: Kode Produk, C: Qty, D: Harga Satuan, E: Total (baris header di baris 1)',
    en: 'e.g., Col A: Date, B: SKU, C: Qty, D: Unit Price, E: Total (headers on row 1)',
    labelEn: 'Column Structure',
  },
  'Sumber Aturan': {
    id: 'Contoh: Kebijakan internal perusahaan, aturan platform marketplace, atau regulasi industri terkait',
    en: 'e.g., Internal company policy, marketplace guidelines, or relevant industry regulations',
    labelEn: 'Policy / Rule Source',
  },
  'Tanggung Jawab': {
    id: 'Contoh: Memproses pesanan harian, membalas chat pelanggan, dan menyusun laporan stok sore hari',
    en: 'e.g., Process daily orders, answer customer inquiries, and compile end-of-day stock summaries',
    labelEn: 'Responsibilities',
  },
  'Tech Stack': {
    id: 'Contoh: React 19 + TypeScript + Vite + Tailwind CSS',
    en: 'e.g., React 19 + TypeScript + Vite + Tailwind CSS',
    labelEn: 'Tech Stack',
  },
  'Tool Implementasi': {
    id: 'Contoh: Google Apps Script Editor + Claude Code / Codex',
    en: 'e.g., Google Apps Script Editor + Claude Code / Codex',
    labelEn: 'Implementation Tool',
  },
  'Transkrip/Catatan Rapat': {
    id: 'Contoh: Tempel poin catatan mentah rapat atau transkrip diskusi (samarkan data rahasia)',
    en: 'e.g., Paste raw meeting notes or discussion transcript (redact confidential info)',
    labelEn: 'Meeting Notes / Transcript',
  },
  'Transformasi Data': {
    id: 'Contoh: Hapus baris duplikat, samakan format tanggal ke YYYY-MM-DD, lalu kelompokkan total per kategori',
    en: 'e.g., Deduplicate rows, normalize dates to YYYY-MM-DD, and aggregate totals by category',
    labelEn: 'Data Transformations',
  },
  'Tujuan Chatbot': {
    id: 'Contoh: Mempermudah tim mencatat pengeluaran lapangan dan menerima rekap harian lewat Telegram',
    en: 'e.g., Let field teams log expenses and receive automated daily recaps via Telegram',
    labelEn: 'Chatbot Goal',
  },
  'Tujuan Output': {
    id: 'Contoh: Hasil lebih terstruktur dalam tabel aksi, ringkas, dan tidak mengarang data',
    en: 'e.g., Structured action table output that stays concise and never fabricates data',
    labelEn: 'Output Goal',
  },
  'Tujuan Perjanjian': {
    id: 'Contoh: Kerja sama pengerjaan proyek desain website 6 minggu dengan termin pembayaran bertahap',
    en: 'e.g., 6-week website design engagement with milestone-based payment terms',
    labelEn: 'Agreement Purpose',
  },
  'Tujuan Query': {
    id: 'Contoh: Menghitung total penjualan per bulan dan 10 pelanggan dengan transaksi terbanyak tanpa duplikasi',
    en: 'e.g., Compute monthly sales totals and top 10 customers without duplicate joins',
    labelEn: 'Query Goal',
  },
  'Tujuan Rapat': {
    id: 'Contoh: Evaluasi progres proyek minggu ini dan menentukan prioritas tindakan minggu depan',
    en: 'e.g., Review weekly project progress and lock next week’s priority action items',
    labelEn: 'Meeting Objective',
  },
  'Tujuan Website': {
    id: 'Contoh: Menampilkan layanan secara jelas dan mengarahkan pengunjung menghubungi tim lewat WhatsApp/formulir',
    en: 'e.g., Present services clearly and guide visitors to inquire via form or direct contact',
    labelEn: 'Website Goal',
  },
  'Vendor/SDK': {
    id: 'Contoh: Tidak memakai pelacak pihak ketiga (atau sebutkan analitik/hosting aktual yang dipakai)',
    en: 'e.g., No third-party trackers (or list actual analytics/hosting providers used)',
    labelEn: 'Vendors / SDKs',
  },
  'Vercel/Netlify/Belum Tahu': {
    id: 'Contoh: Vercel (atau Netlify / Belum Tahu — bantu pilihkan yang paling mudah)',
    en: 'e.g., Vercel (or Netlify / Not Sure — help compare options)',
    labelEn: 'Hosting Platform Choice',
  },
  'Warna & Font': {
    id: 'Contoh: Aksen Ungu Royal #7C3AED, latar putih bersih, font Nunito & JetBrains Mono',
    en: 'e.g., Royal Violet #7C3AED accent, crisp white surface, Nunito & JetBrains Mono fonts',
    labelEn: 'Colors & Typography',
  },
  'Wilayah Hukum': {
    id: 'Contoh: Indonesia (peraturan ketenagakerjaan, perlindungan konsumen, atau UU PDP)',
    en: 'e.g., Indonesia (applicable consumer protection, labor, or data privacy rules)',
    labelEn: 'Legal Jurisdiction',
  },
  Yurisdiksi: {
    id: 'Contoh: Hukum Republik Indonesia (tandai sebagai draf tinjauan awal, bukan nasihat hukum resmi)',
    en: 'e.g., Republic of Indonesia (working checklist only, not formal legal counsel)',
    labelEn: 'Jurisdiction',
  },

  // Education & Teaching
  'Data Asesmen Tanpa PII': {
    id: 'Contoh: Ringkasan skor kelas per topik (mis. 65% siswa kesulitan di soal cerita pecahan — tanpa nama siswa)',
    en: 'e.g., Class mastery breakdown by topic (e.g., 65% missed fraction word problems — zero student names)',
    labelEn: 'Anonymized Assessment Data',
  },
  'Jenis Soal': {
    id: 'Contoh: 5 pilihan ganda analitis (HOTS) + 3 isian singkat + 2 studi kasus uraian',
    en: 'e.g., 5 analytical multiple-choice + 3 short answers + 2 applied case questions',
    labelEn: 'Question Types',
  },
  Jenjang: {
    id: 'Contoh: SMP Kelas VIII (atau SMA Kelas XI / SD Kelas V)',
    en: 'e.g., Grade 8 Middle School (or Grade 11 High School)',
    labelEn: 'Grade Level',
  },
  'Jenjang/Kelas': {
    id: 'Contoh: SMA Kelas X — Kurikulum Merdeka',
    en: 'e.g., Grade 10 High School',
    labelEn: 'Grade / Class',
  },
  'Jumlah Soal': {
    id: 'Contoh: 10 soal (6 pilihan ganda kontekstual + 4 uraian singkat)',
    en: 'e.g., 10 questions (6 contextual multiple-choice + 4 short essays)',
    labelEn: 'Question Count',
  },
  'Jumlah/Jenis Soal': {
    id: 'Contoh: 8 pilihan ganda dan 2 soal uraian berbasis studi kasus dari materi sumber',
    en: 'e.g., 8 multiple-choice and 2 case-based short essays derived from the source material',
    labelEn: 'Question Count & Format',
  },
  Kelas: {
    id: 'Contoh: Kelas VIII SMP (usia 13–14 tahun)',
    en: 'e.g., Grade 8 (ages 13–14)',
    labelEn: 'Class / Grade',
  },
  'Kriteria & Bobot': {
    id: 'Contoh: Pemahaman Konsep (35%), Ketepatan Langkah (30%), Kreativitas/Analisis (20%), Presentasi (15%)',
    en: 'e.g., Concept Mastery (35%), Method Accuracy (30%), Analysis (20%), Presentation (15%)',
    labelEn: 'Criteria & Weights',
  },
  Mapel: {
    id: 'Contoh: Ilmu Pengetahuan Alam (IPA) / Matematika / Bahasa Indonesia',
    en: 'e.g., Integrated Science / Mathematics / Language Arts',
    labelEn: 'Subject',
  },
  'Materi Sumber': {
    id: 'Contoh: Tempel ringkasan bab pelajaran atau poin materi yang sedang diajarkan di kelas',
    en: 'e.g., Paste the chapter summary or lesson bullet points currently taught in class',
    labelEn: 'Source Lesson Material',
  },
  'Materi/Link Sumber': {
    id: 'Contoh: Ringkasan bab buku ajar atau poin materi terverifikasi yang menjadi dasar penyusunan soal',
    en: 'e.g., Verified textbook chapter summary or lesson notes used as the question source',
    labelEn: 'Source Material / Reference',
  },
  'Nama Proyek Siswa': {
    id: 'Contoh: Proyek Pengamatan Pengaruh Cahaya pada Pertumbuhan Tanaman & Presentasi 5 Menit',
    en: 'e.g., Light Effect on Plant Growth Investigation & 5-Minute Group Presentation',
    labelEn: 'Student Project Title',
  },
  'Ringkasan Materi': {
    id: 'Contoh: Poin inti bab pelajaran (definisi konsep, contoh nyata sehari-hari, dan 1 studi kasus diskusi)',
    en: 'e.g., Core lesson points (key definitions, real-life examples, and 1 discussion case)',
    labelEn: 'Lesson Summary',
  },
  'Ringkasan Materi NotebookLM': {
    id: 'Contoh: Ringkasan poin materi dari PDF modul/buku ajar yang sudah diekstrak di NotebookLM',
    en: 'e.g., Key concept summary extracted from lesson PDFs/slides via NotebookLM',
    labelEn: 'NotebookLM Material Summary',
  },
  'Target Peserta': {
    id: 'Contoh: Peserta pelatihan pemula (15–25 orang) dengan latar belakang non-teknis',
    en: 'e.g., Beginner workshop participants (15–25 attendees) with non-technical backgrounds',
    labelEn: 'Target Participants',
  },
  'Topik Materi': {
    id: 'Contoh: Siklus Air, Perubahan Energi, atau Literasi Keuangan Dasar',
    en: 'e.g., Water Cycle, Energy Transformations, or Basic Financial Literacy',
    labelEn: 'Lesson Topic',
  },
  'Topik Pelajaran': {
    id: 'Contoh: Ekosistem dan Keseimbangan Lingkungan (IPA SMP Kelas VII)',
    en: 'e.g., Ecosystems and Environmental Balance (Grade 7 Science)',
    labelEn: 'Lesson Topic',
  },
  'Topik Pelatihan': {
    id: 'Contoh: Standar Layanan Pelanggan dan Alur Operasional Harian untuk Staf Baru',
    en: 'e.g., Customer Service Standards and Daily Operations Onboarding',
    labelEn: 'Training Topic',
  },
  'Tujuan Belajar': {
    id: 'Contoh: Peserta mampu memahami konsep inti dan menerapkannya pada 2 studi kasus nyata',
    en: 'e.g., Learners can explain core concepts and apply them to 2 practical case studies',
    labelEn: 'Learning Objective',
  },
  'Tujuan Pembelajaran': {
    id: 'Contoh: Siswa mampu menganalisis hubungan sebab-akibat dan mempresentasikan kesimpulan secara logis',
    en: 'e.g., Students can analyze cause-and-effect relationships and present reasoned conclusions',
    labelEn: 'Learning Objective',
  },

  // Short Movie Cinematic (WS-06)
  'Judul / Tema Cerita': {
    id: 'Contoh: Panji Fajar di Lembah Bara (atau tema cerita fiksi/drama pilihanmu)',
    en: 'e.g., Banner of Dawn in the Ember Valley (or your original fiction/drama theme)',
    labelEn: 'Story Title / Theme',
  },
  Genre: {
    id: 'Contoh: Petualangan / Epik, Drama Emosional, Fantasi, Sci-Fi, atau Thriller',
    en: 'e.g., Adventure / Epic, Emotional Drama, Fantasy, Sci-Fi, or Thriller',
    labelEn: 'Genre',
  },
  'Sinopsis / Ide Cerita': {
    id: 'Contoh: Ringkasan 2–4 kalimat tentang konflik utama, perjalanan tokoh, dan akhir cerita yang diinginkan',
    en: 'e.g., 2–4 sentences describing the central conflict, protagonist journey, and emotional payoff',
    labelEn: 'Synopsis / Story Idea',
  },
  'Karakter Utama': {
    id: 'Contoh: Usia, ciri fisik, kostum khas, properti utama, dan sifat karakter agar konsisten di tiap adegan',
    en: 'e.g., Age, physical traits, signature costume, props, and demeanor to keep consistent across scenes',
    labelEn: 'Main Character',
  },
  'Latar Tempat & Waktu': {
    id: 'Contoh: Dataran berkabut di kaki gunung saat senja badai dengan percikan bara api',
    en: 'e.g., Misty mountain plains at stormy dusk with glowing embers in the air',
    labelEn: 'Setting & Time',
  },
  'Suasana Visual': {
    id: 'Contoh: Epik & dramatis dengan cahaya senja keemasan, atau gelap atmosferik (moody noir)',
    en: 'e.g., Epic & dramatic golden dusk, or dark atmospheric moody noir',
    labelEn: 'Visual Mood',
  },
  'Durasi Target': {
    id: 'Contoh: 60–90 detik (dibagi bertahap menjadi 8–12 adegan pendek)',
    en: 'e.g., 60–90 seconds (staged across 8–12 short scenes)',
    labelEn: 'Target Duration',
  },
  'Rasio Video': {
    id: 'Contoh: 16:9 (Layar Lebar), 9:16 (Vertikal), atau 2.39:1 (Cinemascope)',
    en: 'e.g., 16:9 (Widescreen), 9:16 (Vertical), or 2.39:1 (Cinemascope)',
    labelEn: 'Video Aspect Ratio',
  },
  'Dialog / Narasi': {
    id: 'Contoh: Tanpa dialog padat — 2 baris narasi pembuka dan 1 kalimat penutup dengan jeda hening',
    en: 'e.g., Minimal dialogue — 2 opening narration lines and 1 closing line with dramatic pauses',
    labelEn: 'Dialogue / Narration',
  },
  'Gaya Audio': {
    id: 'Contoh: Skor orkestra epik dengan perkusi dalam dan suara angin serta langkah kaki realistis',
    en: 'e.g., Epic orchestral score with deep percussion plus realistic wind and footsteps foley',
    labelEn: 'Audio Style',
  },
  'Referensi Visual (Opsional)': {
    id: 'Contoh: Lensa anamorphic 35mm, gerak kamera slow dolly-in, gradasi warna amber-teal layar lebar',
    en: 'e.g., 35mm anamorphic lens look, slow dolly-in camera motion, cinema amber-teal grade',
    labelEn: 'Visual Reference (Optional)',
  },
  'Kapasitas Tim': {
    id: 'Contoh: 3 staf operasional (1 admin order, 1 produksi, 1 layanan pelanggan) dengan jam kerja 8 jam/hari',
    en: 'e.g., 3 operations staff (1 order admin, 1 production, 1 customer support) working 8 hours/day',
    labelEn: 'Team Capacity',
  },
  'Kanal Penjualan': {
    id: 'Contoh: Instagram, WhatsApp Business, marketplace (Shopee/Tokopedia), dan penjualan langsung di gerai',
    en: 'e.g., Instagram, WhatsApp Business, online marketplaces, and walk-in retail store',
    labelEn: 'Sales Channels',
  },
  'Kanal & Komisi': {
    id: 'Contoh: Shopee (biaya admin & layanan ~8%), GoFood (komisi 20%), dan WhatsApp langsung (komisi 0%)',
    en: 'e.g., Marketplace (~8% platform fee), delivery app (20% commission), and direct website (0% commission)',
    labelEn: 'Channels & Commissions',
  },
};
