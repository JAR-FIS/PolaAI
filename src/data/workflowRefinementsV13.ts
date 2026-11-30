import type { WorkflowStep } from '../types/playbook';

export interface V13GuideWorkflowRefinement {
  toolStack: string[];
  workflowSteps: WorkflowStep[];
  extraCautions?: Array<{
    category: 'batasan-ai' | 'akun-tool' | 'jebakan-umum';
    title: string;
    detail: string;
  }>;
}

/**
 * Operational, beginner-friendly workflow steps & AI-only tool stacks
 * replacing all 52 boilerplate steps across the 19 v1.2 guides (F06 & F09).
 *
 * Every step explicitly explains:
 * - What to prepare
 * - Which button/tab to use in PolaAI
 * - Which external AI site to open & what to paste
 * - What output to expect, how to review, and when to proceed
 */
export const V13_GUIDE_WORKFLOW_REFINEMENTS: Record<
  string,
  V13GuideWorkflowRefinement
> = {
  // 1. upgrade-photo / restorasi-dan-colorize-foto
  'restorasi-dan-colorize-foto': {
    toolStack: [
      'Anda (Foto Asli & Batas Edit)',
      'AI Perencana (Gemini / ChatGPT)',
      'AI Photo Editor (Eksekusi Foto)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Foto Asli & Simpan Salinan Cadangan',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Siapkan foto lama/buram yang ingin diperbaiki dalam format JPG atau PNG, lalu simpan satu salinan mentah di folder terpisah. Catat kerusakan yang terlihat (lipatan, noda, buram, atau hitam-putih) serta bagian yang tidak boleh berubah seperti wajah atau tulisan.',
        proTip:
          'Jika memotret ulang foto cetak lama dengan HP, matikan lampu flash dan foto di tempat terang merata agar tidak ada pantulan cahaya.',
      },
      {
        stepNumber: 2,
        title: 'Buka Master Prompt Builder & Pilih Tujuan Perbaikan',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Klik tombol "Buat & Salin Prompt" di bawah atau tab Master Prompt Builder. Pilih prompt sesuai kebutuhan Anda: Restorasi (/RESTORE), Upscale HD/4K (/UPSCALE), atau Pewarnaan (/COLORIZE), lalu isi kolom variabel dan klik "Salin Prompt".',
        proTip:
          'Isi kolom Batas Perubahan dengan tegas (mis. "jangan ubah bentuk wajah, mata, dan ekspresi asli") agar AI tidak mengarang detail baru.',
      },
      {
        stepNumber: 3,
        title: 'Unggah Foto & Tempel Prompt di AI Photo Editor',
        tool: 'AI Photo Editor (ChatGPT / Gemini / Magnific)',
        description:
          'Buka situs AI Photo Editor pilihan Anda (mis. ChatGPT Image, Gemini, atau AI Upscaler), unggah foto asli terlebih dahulu, lalu tempel prompt yang sudah disalin dari PolaAI dan kirim. Tunggu hingga AI selesai memproses gambar hasil.',
        proTip:
          'Jika hasil pertama terlalu mulus seperti lukisan, balas chat AI dengan: "Pertahankan tekstur kertas dan pori kulit lebih alami, kurangi efek halus."',
      },
      {
        stepNumber: 4,
        title: 'Bandingkan dengan Foto Asli Sebelum Disimpan',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Perbesar hasil di area wajah, mata, jari tangan, dan tulisan kecil lalu bandingkan berdampingan dengan foto asli. Pastikan tidak ada detail sejarah yang dikarang AI; jika sudah natural dan tajam, unduh dan tandai file sebagai versi restorasi digital.',
        proTip:
          'Untuk foto hitam-putih bersejarah, pewarnaan AI adalah perkiraan visual—bukan bukti warna asli—kecuali Anda memberi catatan warna sebenarnya.',
      },
    ],
    extraCautions: [
      {
        category: 'batasan-ai',
        title: 'Risiko Rekonstruksi Detail Tidak Autentik',
        detail:
          'Pada area wajah buram, teks kecil, atau bagian yang sobek total, AI menebak piksel baru. Selalu simpan foto asli dan periksa ulang hasil zoom 100% sebelum dicetak atau dibagikan.',
      },
    ],
  },

  // 2. generasi-gambar-ai / potret-dan-karakter
  'potret-dan-karakter': {
    toolStack: [
      'Anda (Tujuan & Referensi)',
      'AI Perencana (Gemini / ChatGPT)',
      'AI Image Generator (Eksekusi Gambar)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Tentukan Tujuan Visual & Siapkan Referensi',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Tentukan apakah Anda ingin membuat karakter/potret baru dari nol atau mengolah konsep berbasis foto referensi. Catat detail penting: subjek, pakaian, suasana cahaya, rasio gambar (4:5, 9:16, atau 16:9), dan izin pemakaian jika memakai foto seseorang.',
        proTip:
          'Satu prompt yang fokus pada 1 subjek utama selalu menghasilkan anatomi dan ekspresi lebih rapi dibanding menggabungkan terlalu banyak karakter sekaligus.',
      },
      {
        stepNumber: 2,
        title: 'Isi Variabel & Salin Prompt dari PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka tab Master Prompt Builder, pilih varian prompt yang cocok (Potret Editorial, Keluarga Studio, Karakter Fantasi, atau lainnya), isi setiap kolom variabel sesuai proyek Anda, lalu klik tombol "Salin Prompt".',
        proTip:
          'Kolom input sengaja kosong agar tidak mengunci proyek Anda; gunakan contoh teks abu-abu di dalam kolom hanya sebagai panduan mengisi.',
      },
      {
        stepNumber: 3,
        title: 'Buka AI Image Generator & Jalankan Prompt',
        tool: 'AI Image Generator (ChatGPT / Gemini Imagen / Midjourney)',
        description:
          'Buka situs AI Image Generator eksternal pilihan Anda, unggah foto referensi bila diminta, lalu tempel prompt dari PolaAI dan klik kirim. Tunggu 10–30 detik hingga AI menampilkan 1–4 variasi gambar.',
        proTip:
          'Jika butuh revisi kecil (mis. warna latar atau ekspresi), lakukan revisi bertahap di percakapan yang sama agar komposisi awal tidak berubah total.',
      },
      {
        stepNumber: 4,
        title: 'Periksa Anatomi, Identitas & Teks Sebelum Dipakai',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Periksa jumlah jari, simetri mata, pencahayaan wajah, dan pastikan tidak ada tulisan acak yang muncul di latar. Jika semua sudah wajar dan sesuai izin penggunaan, unduh gambar resolusi tertinggi untuk digunakan.',
        proTip:
          'Tandai secara jujur apabila gambar digunakan untuk ilustrasi konseptual—jangan gunakan gambar sintetis AI sebagai bukti testimoni nyata.',
      },
    ],
  },

  // 3. generasi-gambar-ai / foto-produk-dan-komersial
  'foto-produk-dan-komersial': {
    toolStack: [
      'Anda (Foto Produk Asli)',
      'AI Perencana (Gemini / ChatGPT)',
      'AI Image Generator (Visual Komersial)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Foto Produk Jelas & Fakta Kemasan',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Siapkan 1 foto produk asli dengan cahaya cukup dan latar sederhana agar bentuk, warna, serta label kemasan terlihat jelas. Catat ukuran produk dan klaim nyata yang boleh tampil supaya visual tidak menyesatkan pembeli.',
        proTip:
          'Memotret produk sejajar mata (eye-level) di dekat jendela siang hari memberi bahan referensi paling akurat untuk AI Image Generator.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Varian Konsep & Salin Master Prompt',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka Master Prompt Builder di PolaAI, pilih varian yang dibutuhkan (Fotografi Produk Komersial, 5 Alternatif Mockup, Fotografi Makanan, atau /360VIEW), isi detail produk Anda, lalu klik "Salin Prompt".',
        proTip:
          'Sebutkan secara spesifik ruang kosong (negative space) di sisi atas atau samping jika nantinya Anda ingin menempatkan harga atau judul promo.',
      },
      {
        stepNumber: 3,
        title: 'Unggah Foto Produk & Tempel Prompt di AI Visual',
        tool: 'AI Image Generator (ChatGPT / Gemini / Ideogram)',
        description:
          'Buka AI Image Generator eksternal yang mendukung unggahan foto, lampirkan foto produk Anda, lalu tempel prompt dari PolaAI dan kirim. Tunggu hingga AI menghasilkan foto produk berlatar studio atau lifestyle.',
        proTip:
          'Generate minimal 2–3 variasi lalu pilih hasil yang bentuk kemasan dan proporsi ukurannya paling setia dengan produk nyata.',
      },
      {
        stepNumber: 4,
        title: 'Validasi Ejaan Label, Proporsi & Kejujuran Visual',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Cek ulang ejaan nama merek pada label, warna kemasan, dan ukuran produk dibanding properti meja di sekitarnya. Jika sudah akurat dan tidak memalsukan kualitas bahan asli, simpan untuk katalog atau marketplace.',
        proTip:
          'Jika huruf kecil di label sedikit meleset, minta AI merender ulang dengan instruksi "pertahankan label asli 100% persis dari foto unggahan".',
      },
    ],
  },

  // 4. generasi-gambar-ai / identitas-visual-dan-ilustrasi
  'identitas-visual-dan-ilustrasi': {
    toolStack: [
      'Anda (Brief Brand & Gaya)',
      'AI Perencana (Gemini / ChatGPT)',
      'AI Image Generator (Konsep Visual)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Tentukan Identitas Brand, Pesan & Rasio Media',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Catat nama brand/karya, 2–3 warna utama, karakter gaya yang diinginkan (minimalis, playful, retro, atau formal), serta tempat pemakaian (profil media sosial, sampul buku, poster, atau maskot).',
        proTip:
          'Untuk konsep logo, hindari menyertakan terlalu banyak simbol sekaligus—1 bentuk ikonik sederhana jauh lebih mudah diingat dan terbaca di ukuran kecil.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Varian Prompt & Isi Variabel di PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Klik Master Prompt Builder, pilih varian yang tepat (Logo Konsep, Maskot Brand, Sampul Buku, Panel Manga, Poster Ilustratif, atau /HANDWRITER), isi semua kolom sesuai brief Anda, lalu klik "Salin Prompt".',
        proTip:
          'Jika memakai teks di dalam gambar (seperti judul sampul atau catatan tulisan tangan), tuliskan kata-katanya persis di kolom variabel dan jaga tetap singkat.',
      },
      {
        stepNumber: 3,
        title: 'Tempel Prompt ke AI Image Generator & Eksplorasi 3 Arah',
        tool: 'AI Image Generator (ChatGPT / Gemini / Ideogram)',
        description:
          'Buka AI Image Generator pilihan Anda, tempel prompt yang sudah disalin, lalu kirim. Amati 2–4 hasil konsep visual yang muncul dan pilih arah bentuk serta warna yang paling mewakili brand Anda.',
        proTip:
          'Mintalah variasi latar putih polos (flat isolated background) agar konsep logo atau maskot mudah dievaluasi bentuk siluetnya.',
      },
      {
        stepNumber: 4,
        title: 'Cek Orisinalitas, Keterbacaan & Hak Pakai',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Uji apakah visual tetap terbaca saat diperkecil ke ukuran ikon ponsel, periksa ejaan teks bila ada, dan pastikan tidak meniru merek terdaftar lain. Simpan konsep terpilih sebagai referensi final atau bahan merek Anda.',
        proTip:
          'Gunakan hasil AI sebagai eksplorasi konsep cepat; untuk pendaftaran merek dagang resmi (HAKI), konsultasikan orisinalitas dan finalisasi hak cipta.',
      },
    ],
  },

  // 5. generasi-gambar-ai / lingkungan-dan-concept-art
  'lingkungan-dan-concept-art': {
    toolStack: [
      'Anda (Brief Ruang & Suasana)',
      'AI Perencana (Gemini / ChatGPT)',
      'AI Image Generator (Eksekusi Scene)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Tentukan Lokasi, Waktu Hari & Suasana Utama',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Tentukan jenis ruang atau dunia yang ingin dibuat (lanskap alam, interior ruangan, dunia fantasi, kota cyberpunk, atau suasana retro), lengkapi dengan waktu (pagi, senja, malam) dan rasio kanvas.',
        proTip:
          'Menyebutkan sumber cahaya (mis. sinar matahari pagi menembus jendela timur) langsung membuat suasana ruang terasa hidup dan berdimensi.',
      },
      {
        stepNumber: 2,
        title: 'Buka Master Prompt Builder & Pilih Tema Lingkungan',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Masuk ke tab Master Prompt Builder, pilih varian prompt yang sesuai dari katalog (Lanskap, Interior Arsitektur, Dunia Fantasi, Kota, atau Retro), lengkapi variabel material & cahaya, lalu klik "Salin Prompt".',
        proTip:
          'Jika untuk visualisasi interior nyata, cantumkan jenis material dinding dan lantai spesifik (kayu jati, batu alam, plester matte).',
      },
      {
        stepNumber: 3,
        title: 'Jalankan Prompt di AI Image Generator Eksternal',
        tool: 'AI Image Generator (Gemini Imagen / ChatGPT / Midjourney)',
        description:
          'Buka AI Image Generator favorit Anda, tempel prompt yang telah disalin, lalu kirim. Tunggu gambar selesai dibuat dan bandingkan komposisi depan (foreground), tengah, dan latar belakang.',
        proTip:
          'Jika perspektif terlalu sempit atau terlalu jauh, tambahkan instruksi revisi sederhana seperti "mundurkan kamera agar ruangan terlihat lebih lega (lensa 24mm)".',
      },
      {
        stepNumber: 4,
        title: 'Review Perspektif, Skala Objek & Konsistensi Cahaya',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Periksa garis lurus dinding, skala pintu/kursi, dan arah bayangan agar masuk akal secara visual. Jika tidak ada artefak aneh dan atmosfer sudah sesuai kebutuhan presentasi atau cerita, unduh hasilnya.',
        proTip:
          'Untuk kebutuhan serial beberapa adegan, simpan 1 gambar terbaik sebagai referensi gaya (style reference) di percakapan berikutnya.',
      },
    ],
  },

  // 6. thumbnail-youtube / thumbnail-youtube-berbasis-tujuan
  'thumbnail-youtube-berbasis-tujuan': {
    toolStack: [
      'Anda (Judul & Janji Video)',
      'AI Perencana (Gemini / ChatGPT)',
      'AI Image Generator (Visual Thumbnail 16:9)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Judul Video & 1 Janji Utama Penonton',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Tulis judul sementara video YouTube Anda, target penonton, dan 1 hal utama yang benar-benar dibahas di dalam video. Hindari janji clickbait yang tidak ada di isi video agar retensi penonton tetap sehat.',
        proTip:
          'Thumbnail dan judul harus saling melengkapi, bukan mengulang kalimat yang sama persis—gunakan maksimal 2–4 kata kunci besar di gambar.',
      },
      {
        stepNumber: 2,
        title: 'Susun Konsep & Prompt di Master Prompt Builder',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Klik tombol "Buat & Salin Prompt" atau buka tab Master Prompt Builder. Isi topik video, ekspresi/objek fokus, dan teks singkat thumbnail, lalu klik "Salin Prompt".',
        proTip:
          'Pastikan rasio disetel 16:9 (1280x720 atau 1920x1080) dan beri ruang kosong di pojok kanan bawah agar tidak tertutup label durasi YouTube.',
      },
      {
        stepNumber: 3,
        title: 'Hasilkan 3 Konsep di AI Perencana lalu Render di AI Visual',
        tool: 'AI Perencana → AI Image Generator',
        description:
          'Tempel prompt ke ChatGPT/Gemini untuk mendapatkan 3 opsi konsep visual dan prompt siap render. Pilih 1 konsep paling kontras dan jujur, lalu langsung generate gambar thumbnail 16:9 (termasuk teks besar kontras) di AI Image Generator.',
        proTip:
          'Jika memakai foto wajah kreator asli, unggah foto ekspresi asli Anda ke AI Image Generator agar hasil tetap autentik dan tidak berubah identitas.',
      },
      {
        stepNumber: 4,
        title: 'Uji Keterbacaan Ukuran Kecil (Layar HP)',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Perkecil tampilan gambar thumbnail hingga kira-kira selebar 3–4 cm (seukuran feed YouTube di HP). Pastikan subjek utama langsung jelas dalam 1 detik, teks terbaca tegas tanpa salah eja, lalu simpan untuk diunggah.',
        proTip:
          'Jika teks terasa terlalu ramai saat diperkecil, kurangi jumlah kata atau naikkan kontras antara warna teks dan latar belakangnya.',
      },
    ],
    extraCautions: [
      {
        category: 'batasan-ai',
        title: 'Akurasi Teks & Identitas Wajah pada Thumbnail AI',
        detail:
          'AI Image Generator kadang salah mengeja huruf atau mengubah kemiripan wajah kreator. Selalu cek ejaan teks dan kemiripan wajah sebelum dipublikasikan ke YouTube.',
      },
    ],
  },

  // 7. video-affiliate / video-affiliate-berbasis-produk
  'video-affiliate-berbasis-produk': {
    toolStack: [
      'Anda (Pemegang Keputusan & Brief)',
      'AI Perencana / Agent A (Gemini / ChatGPT / Claude)',
      'AI Pelaksana / Agent B (Google Flow / Video Generator)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Brief Produk, Bukti Nyata & Aturan Disclosure',
        tool: 'Anda (Penentu Tujuan)',
        description:
          'Siapkan foto/spesifikasi produk yang terverifikasi, manfaat nyata yang benar-benar bisa dibuktikan, target platform (TikTok/Reels/Shorts), serta label keterbukaan promosi (disclosure affiliate). Lalu klik "Buat & Salin Prompt" di PolaAI.',
        proTip:
          'Di panduan Multi-Role ini: Anda = penentu tujuan & persetujuan, AI Perencana (Agent A) = penyusun naskah & prompt shot, AI Pelaksana (Agent B) = pembuat klip video.',
      },
      {
        stepNumber: 2,
        title: 'Tempel Kickoff ke AI Perencana (Agent A) untuk Naskah & Storyboard',
        tool: 'AI Perencana (Agent A — Gemini / ChatGPT / Claude)',
        description:
          'Buka ChatGPT, Gemini, atau Claude lalu tempel Master Prompt dari PolaAI. Tunggu AI Perencana menghasilkan struktur hook 3 detik pertama, naskah voiceover aman klaim, dan daftar prompt tiap shot siap eksekusi.',
        proTip:
          'Minta AI Perencana memisahkan kolom "Teks di Layar (maks 5 kata)" dan "Gerakan Kamera" agar Anda mudah memeriksa alur sebelum membuat video.',
      },
      {
        stepNumber: 3,
        title: 'Approval Checkpoint Anda: Periksa Klaim & Kesesuaian Produk',
        tool: 'Anda (Persetujuan Wajib)',
        description:
          'Baca seluruh naskah dan storyboard dari AI Perencana. Pastikan tidak ada klaim medis/hasil instan berlebihan, tidak ada testimoni palsu, dan disclosure affiliate sudah jelas. Jangan lanjut ke tahap video sebelum Anda menyetujui naskah ini.',
        proTip:
          'Jika ada kalimat yang terasa berlebihan atau kaku, minta AI Perencana merevisinya dulu—revisi teks gratis dan cepat, sedangkan ulang render video memakan kuota.',
      },
      {
        stepNumber: 4,
        title: 'Jalankan Prompt Shot di AI Pelaksana (Agent B — Video Generator)',
        tool: 'AI Pelaksana (Agent B — Google Flow / AI Video Generator)',
        description:
          'Buka Google Flow atau AI Video Generator pilihan Anda, unggah foto produk asli sebagai bahan (Ingredients/Reference) bila tersedia, lalu tempel prompt tiap shot dari AI Perencana satu per satu. Periksa konsistensi bentuk produk di tiap klip.',
        proTip:
          'Coba render 1 shot pembuka terlebih dahulu untuk mengecek apakah bentuk dan warna produk tetap setia dengan aslinya.',
      },
      {
        stepNumber: 5,
        title: 'Periksa Kualitas Visual, Teks, Audio & Hak Promosi',
        tool: 'Anda (Review Akhir & Publikasi)',
        description:
          'Tonton ulang klip hasil AI Video Generator: periksa apakah ada teks terdistorsi, jari/objek aneh, atau resolusi buram. Pastikan suara/narasi cocok dengan ritme video dan sertakan keterangan affiliate saat mengunggah ke platform target.',
        proTip:
          'Jika video AI memunculkan teks kemasan yang meleset, ganti ke sudut shot produk asli yang bersih atau ulangi shot tersebut dengan instruksi lebih sederhana.',
      },
    ],
    extraCautions: [
      {
        category: 'batasan-ai',
        title: 'Batas Fidelity Produk, Subtitle & Resolusi AI Video',
        detail:
          'AI Video Generator rentan mengubah detail teks label produk, menghasilkan subtitle yang salah eja, atau menurunkan ketajaman saat gerak cepat. Cek setiap shot dan jangan memublikasikan visual yang menyimpang dari produk nyata.',
      },
    ],
  },

  // 8. video-motion-graphic / intro-logo-dari-gambar-statis
  'intro-logo-dari-gambar-statis': {
    toolStack: [
      'Anda (Logo Resmi & Persetujuan)',
      'AI Perencana / Agent A (Gemini / ChatGPT / Claude)',
      'AI Pelaksana / Agent B (Google Flow / AI Video Generator)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan File Logo Resmi & Spesifikasi Durasi',
        tool: 'Anda (Penentu Tujuan)',
        description:
          'Siapkan file logo resolusi tinggi (disarankan PNG latar transparan atau polos kontras), warna resmi brand, rasio video (16:9 untuk YouTube atau 9:16 untuk Reels/Shorts), dan durasi target (3–6 detik).',
        proTip:
          'Di alur Multi-Role ini: Anda = pemilik keputusan & izin logo, AI Perencana (Agent A) = penyusun storyboard animasi, AI Pelaksana (Agent B) = generator video animasi.',
      },
      {
        stepNumber: 2,
        title: 'Salin Prompt dari PolaAI & Tempel ke AI Perencana (Agent A)',
        tool: 'AI Perencana (Agent A — Gemini / ChatGPT / Claude)',
        description:
          'Buka Master Prompt Builder di PolaAI, isi detail logo dan gaya gerak yang diinginkan, lalu klik "Salin Prompt". Tempel di ChatGPT/Gemini/Claude untuk mendapatkan storyboard detik-per-detik dan prompt animasi khusus.',
        proTip:
          'Pastikan prompt menyertakan aturan "preserve exact logo shape, typography, and colors without distortion".',
      },
      {
        stepNumber: 3,
        title: 'Approval Checkpoint Anda: Cek Rencana Gerak & Identitas Logo',
        tool: 'Anda (Persetujuan Wajib)',
        description:
          'Tinjau rencana gerakan, latar, dan efek cahaya dari AI Perencana. Pastikan animasinya tidak memotong huruf logo, tidak mengubah warna brand, dan cocok dengan karakter bisnis Anda sebelum dieksekusi.',
        proTip:
          'Gerakan sederhana (fade-in halus, kilau cahaya tipis, atau reveal presisi 4 detik) jauh lebih stabil di AI Video Generator daripada efek ledakan rumit.',
      },
      {
        stepNumber: 4,
        title: 'Unggah Logo & Jalankan Prompt di AI Pelaksana (Agent B)',
        tool: 'AI Pelaksana (Agent B — Google Flow / AI Video Generator)',
        description:
          'Buka Google Flow atau AI Video Generator yang mendukung Image-to-Video, unggah file logo asli Anda sebagai frame kunci (start/end frame), lalu tempel prompt animasi dari Agent A dan jalankan generasi.',
        proTip:
          'Menggunakan logo statis asli sebagai end-frame membantu memastikan bentuk akhir logo kembali 100% presisi saat intro berhenti.',
      },
      {
        stepNumber: 5,
        title: 'Review Ketajaman Logo, Teks & Audio Sebelum Disimpan',
        tool: 'Anda (Review Akhir & Simpan)',
        description:
          'Putar ulang video intro dalam layar penuh dan ukuran ponsel. Periksa apakah huruf logo tetap utuh tanpa meleleh, resolusi bersih, serta durasi pas (3–6 detik). Jika sudah sesuai, unduh dan simpan untuk dipakai di pembuka/penutup video Anda.',
        proTip:
          'Jangan gunakan hasil animasi jika huruf nama brand berubah atau melengkung—ulangi generasi dengan intensitas gerak (motion strength) lebih rendah.',
      },
    ],
    extraCautions: [
      {
        category: 'batasan-ai',
        title: 'Risiko Distorsi Teks Logo & Resolusi Video AI',
        detail:
          'Model Image-to-Video sering melengkungkan huruf tipis atau menggeser warna logo jika efek gerak terlalu agresif. Kunci gambar logo asli sebagai frame referensi dan periksa ejaan huruf di akhir klip.',
      },
    ],
  },

  // 9. strategi-bisnis-riset / riset-kompetitor-dan-audiens
  'riset-kompetitor-dan-audiens': {
    toolStack: [
      'Anda (Konteks Bisnis)',
      'AI Riset Web (Gemini / ChatGPT / Perplexity)',
      'Dokumen / Spreadsheet (Simpan Hasil)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Konteks Bisnis, Wilayah & Daftar Kompetitor Awal',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Catat jenis bisnis Anda, kota/wilayah target, kisaran harga saat ini, dan 2–3 nama kompetitor yang sudah Anda kenal (bila ada). Informasi konkret ini membantu AI memetakan pasar yang relevan, bukan jawaban umum.',
        proTip:
          'Tuliskan juga pertanyaan keputusan apa yang ingin dijawab (mis. menentukan harga paket atau mencari pembeda utama).',
      },
      {
        stepNumber: 2,
        title: 'Isi Variabel di Master Prompt Builder & Salin Prompt',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Klik tombol "Buat & Salin Prompt", pilih varian riset (Kompetitor, Harga, Persona Audiens, atau lainnya), lengkapi kolom variabel dengan data bisnis Anda, lalu klik "Salin Prompt".',
        proTip:
          'Jangan masukkan data rahasia perusahaan atau nomor pribadi pelanggan ke dalam prompt publik.',
      },
      {
        stepNumber: 3,
        title: 'Buka AI dengan Fitur Pencarian Web & Tempel Prompt',
        tool: 'Gemini / ChatGPT (Web Search) / Perplexity',
        description:
          'Buka situs AI yang mendukung pencarian web aktif (aktifkan tombol Search/Web jika ada), tempel prompt dari PolaAI, lalu kirim. Tunggu AI menyusun tabel perbandingan lengkap beserta tautan sumber dan tanggal data.',
        proTip:
          'Jika AI menjawab tanpa tautan sumber, balas langsung: "Tunjukkan sumber tautan dan tanggal data untuk setiap klaim harga atau tren di atas."',
      },
      {
        stepNumber: 4,
        title: 'Verifikasi Sumber & Pisahkan Fakta dari Perkiraan',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Klik 2–3 tautan sumber terpenting untuk memastikan harga dan info kompetitor benar-benar masih berlaku. Simpan ringkasan yang sudah terverifikasi ke dokumen/spreadsheet kerja sebagai dasar strategi bisnis Anda.',
        proTip:
          'Angka pasar dari AI tanpa tautan resmi harus diperlakukan sebagai estimasi awal, bukan angka pasti untuk keputusan modal besar.',
      },
    ],
  },

  // 10. strategi-bisnis-riset / tren-pasar-dan-peluang
  'tren-pasar-dan-peluang': {
    toolStack: [
      'Anda (Industri & Rentang Waktu)',
      'AI Riset Web (Gemini / ChatGPT / Perplexity)',
      'Catatan Strategi (Simpan Hasil)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Tentukan Industri, Wilayah & Rentang Tahun Analisis',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Tentukan sektor usaha yang ingin dipetakan, wilayah pasar (lokal/nasional/global), serta rentang waktu yang Anda cari (mis. 12 bulan terakhir hingga 2027) agar analisis tidak ketinggalan zaman.',
        proTip:
          'Semakin spesifik segmen industrinya (mis. "minuman sehat siap minum di kota tier-1"), semakin tajam peluang yang ditemukan.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Prompt Analisis Tren & Salin dari PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka Master Prompt Builder, pilih varian prompt tren pasar atau peluang produk yang sesuai tujuan Anda, isi kolom variabel yang tersedia, lalu klik "Salin Prompt".',
        proTip:
          'Manfaatkan kolom Batasan/Kendala untuk menyebut kapasitas tim atau batas modal agar rekomendasi peluang tetap realistis.',
      },
      {
        stepNumber: 3,
        title: 'Jalankan di AI Pencarian Web & Minta Pemisahan Sinyal vs Perkiraan',
        tool: 'Gemini / ChatGPT (Web Search) / Perplexity',
        description:
          'Tempel prompt ke AI yang terhubung ke internet lalu kirim. Tunggu daftar tren yang dilengkapi penanggalan, alasan munculnya tren, serta pemisahan jelas antara sinyal nyata di lapangan dan perkiraan AI.',
        proTip:
          'Minta AI menambahkan kolom "Cara Uji Cepat 7 Hari" untuk setiap peluang agar Anda bisa mengetes minat pasar dengan biaya minim.',
      },
      {
        stepNumber: 4,
        title: 'Validasi dengan Data Penjualan atau Cek Lapangan',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Bandingkan peluang teratas dengan catatan penjualan Anda sendiri, pencarian di marketplace, atau obrolan langsung bersama 5 calon pembeli. Simpan 1–2 peluang terkuat ke rencana aksi Anda.',
        proTip:
          'Jangan langsung memproduksi stok besar dari 1 laporan tren AI—lakukan uji pra-pesan (pre-order) atau survei singkat terlebih dahulu.',
      },
    ],
  },

  // 11. strategi-bisnis-riset / strategi-peluncuran-dan-pertumbuhan
  'strategi-peluncuran-dan-pertumbuhan': {
    toolStack: [
      'Anda (Tujuan & Kapasitas Tim)',
      'AI Perencana (Gemini / ChatGPT / Claude)',
      'Dokumen Rencana Aksi (Simpan Hasil)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Catat Target Peluncuran, Anggaran & Kapasitas Tim',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Siapkan data nyata bisnis Anda: produk/layanan yang akan diluncurkan, target waktu (mis. 30 atau 90 hari), batas anggaran promosi, serta berapa orang yang benar-benar akan mengeksekusi rencana.',
        proTip:
          'Rencana pertumbuhan yang disesuaikan dengan jumlah jam kerja tim jauh lebih mungkin terlaksana daripada strategi rumit berskala korporasi.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Varian Strategi & Salin Prompt di PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka Master Prompt Builder di PolaAI, pilih prompt yang sesuai (Go-To-Market, Kampanye, Referral, atau Pertumbuhan), isi variabel sesuai kondisi bisnis Anda, lalu klik "Salin Prompt".',
        proTip:
          'Cantumkan juga kanal yang sudah aktif saat ini (mis. WhatsApp & Instagram) agar AI memaksimalkan aset yang sudah ada.',
      },
      {
        stepNumber: 3,
        title: 'Tempel di AI Perencana untuk Menyusun Milestone & KPI',
        tool: 'Gemini / ChatGPT / Claude',
        description:
          'Buka ChatGPT, Gemini, atau Claude lalu tempel prompt Anda. Tunggu keluaran berupa jadwal bertahap (pra-luncur, hari peluncuran, pasca-luncur), target KPI realistis, dan pembagian tugas.',
        proTip:
          'Jika rencana terlalu padat, balas dengan: "Sederhanakan menjadi 3 prioritas utama per minggu untuk tim beranggotakan 2 orang."',
      },
      {
        stepNumber: 4,
        title: 'Evaluasi Risiko Biaya & Tetapkan Rencana Final',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Periksa ulang perhitungan diskon, biaya iklan, dan batas insentif agar tidak menggerus margin usaha. Sesuaikan jadwal dengan kalender operasional Anda lalu simpan sebagai panduan eksekusi tim.',
        proTip:
          'Tetapkan 1 indikator berhenti/evaluasi (mis. review setiap akhir minggu) agar strategi bisa cepat diperbaiki bila respons pasar berbeda.',
      },
    ],
  },

  // 12. copywriting-komunikasi / copywriting-marketing
  'copywriting-marketing': {
    toolStack: [
      'Anda (Fakta Produk & Gaya Brand)',
      'AI Penulis (Gemini / ChatGPT / Claude)',
      'Aplikasi Publikasi Anda (IG / Web / Email)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Kumpulkan Fakta Produk, Bukti Manfaat & Gaya Bicara',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Catat nama produk, manfaat nyata yang bisa dibuktikan, harga/promo resmi (jika ada), target pembaca, serta gaya bahasa brand Anda (santai, hangat, atau profesional).',
        proTip:
          'Sertakan 1–2 pertanyaan yang paling sering ditanyakan pembeli di chat agar naskah langsung menjawab keraguan mereka.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Varian Copy & Salin Prompt dari PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka tab Master Prompt Builder, pilih format tulisan yang dibutuhkan (Caption, Deskripsi Produk, Headline, Email Promo, Artikel, atau Hook), isi kolom variabel, lalu klik "Salin Prompt".',
        proTip:
          'Isi batas kata atau batas karakter bila copy akan dipasang di iklan berbayar atau bio agar langsung pas tanpa banyak memotong.',
      },
      {
        stepNumber: 3,
        title: 'Tempel Prompt ke AI Eksternal & Pilih Variasi Terbaik',
        tool: 'Gemini / ChatGPT / Claude',
        description:
          'Buka ChatGPT, Gemini, atau Claude, tempel prompt yang sudah disalin, lalu kirim. Baca 2–3 variasi copy yang dihasilkan dan pilih sudut pesan yang paling natural saat dibaca dengan suara keras.',
        proTip:
          'Jika kalimat terasa kaku atau terlalu jualan, balas dengan: "Ubah gaya bahasanya agar lebih membumi seperti percakapan sehari-hari di Indonesia."',
      },
      {
        stepNumber: 4,
        title: 'Cek Fakta Harga, Klaim & Aturan Platform Sebelum Posting',
        tool: 'Anda (Periksa & Publikasi)',
        description:
          'Pastikan angka harga, periode promo, tautan CTA, dan syarat platform benar-benar akurat—tanpa testimoni fiktif atau klaim berlebihan. Setelah sesuai, salin naskah final ke kanal publikasi Anda.',
        proTip:
          'Anda juga bisa menguji ritme baca copy iklan atau voiceover menggunakan fitur Text-to-Speech (TTS) bawaan PolaAI.',
      },
    ],
  },

  // 13. copywriting-komunikasi / layanan-pelanggan-dan-email
  'layanan-pelanggan-dan-email': {
    toolStack: [
      'Anda (Konteks Pesan & Kebijakan)',
      'AI Penulis (Gemini / ChatGPT / Claude)',
      'Email / WhatsApp Anda (Kirim Manual)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Konteks Pesan & Kebijakan Resmi (Hapus Data Sensitif)',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Catat inti pertanyaan atau keluhan pelanggan, fakta pesanan, serta kebijakan resmi toko/perusahaan Anda (retur, jadwal kirim, atau termin pembayaran). Samarkan nomor KTP, alamat lengkap, atau data sensitif sebelum ditempel ke AI.',
        proTip:
          'Mengganti nama lengkap atau nomor HP pelanggan dengan "[Nama Pelanggan]" menjaga privasi tetap aman saat memakai AI publik.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Skenario Pesan & Salin Prompt di PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka Master Prompt Builder, pilih varian komunikasi yang sesuai (Balasan Keluhan, Follow-Up, Pengingat Invoice, atau Penawaran B2B), isi kolom variabel, lalu klik "Salin Prompt".',
        proTip:
          'Tentukan nada balasan (empatik, tegas tapi sopan, atau formal) agar sesuai tingkat sensitivitas situasi pelanggan.',
      },
      {
        stepNumber: 3,
        title: 'Tempel di AI Eksternal untuk Menyusun Draft Balasan',
        tool: 'Gemini / ChatGPT / Claude',
        description:
          'Buka ChatGPT, Gemini, atau Claude, tempel prompt dari PolaAI, lalu kirim. Tunggu draft pesan profesional lengkap dengan opsi pembuka, inti solusi, dan penutup yang sopan.',
        proTip:
          'Jika butuh versi singkat untuk WhatsApp dan versi lengkap untuk Email, cukup minta AI membuat keduanya dalam satu balasan.',
      },
      {
        stepNumber: 4,
        title: 'Cek Ulang Nominal, Tanggal & Janji Sebelum Mengirim',
        tool: 'Anda (Periksa & Kirim Manual)',
        description:
          'Periksa kembali nomor invoice, nominal rupiah, batas waktu, dan pastikan pesan tidak menjanjikan kompensasi di luar kebijakan Anda. Tempelkan nama penerima asli di Email/WhatsApp Anda, lalu kirim secara manual.',
        proTip:
          'Simpan draft balasan terbaik ke catatan Quick Reply WhatsApp Business agar tim bisa merespons kasus serupa lebih cepat.',
      },
    ],
  },

  // 14. produktivitas-operasional / operasional-sop-dan-hr
  'operasional-sop-dan-hr': {
    toolStack: [
      'Anda (Alur Kerja & Aturan Internal)',
      'AI Perencana (Gemini / ChatGPT / Claude)',
      'Dokumen Kantor (Google Docs / Word)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Catat Proses Nyata, Peran Tim & Pengecualian di Lapangan',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Tuliskan urutan kerja yang biasa dilakukan tim saat ini, siapa penanggung jawab (PIC) tiap tahap, kondisi darurat/pengecualian, serta aturan internal. Hindari memasukkan data gaji pribadi, NIK, atau password.',
        proTip:
          'SOP yang baik berasal dari kebiasaan nyata di lapangan yang dirapikan—bukan dokumen teori panjang yang sulit diikuti staf baru.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Jenis Dokumen & Salin Master Prompt di PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka tab Master Prompt Builder, pilih varian yang dibutuhkan (SOP Operasional, Rekrutmen/HR, Evaluasi Vendor, atau Draft Kepatuhan), isi kolom variabel, lalu klik "Salin Prompt".',
        proTip:
          'Sebutkan siapa pembaca utamanya (mis. staf kasir baru atau manajer operasional) agar bahasanya pas dan mudah dipraktikkan.',
      },
      {
        stepNumber: 3,
        title: 'Jalankan Prompt di AI Eksternal untuk Menyusun Draft Terstruktur',
        tool: 'Gemini / ChatGPT / Claude',
        description:
          'Buka ChatGPT, Gemini, atau Claude, tempel prompt yang disalin, lalu kirim. Tunggu AI menghasilkan draft SOP lengkap berisi tujuan, tanggung jawab, langkah bernomor, checklist pemeriksaan, dan daftar hal yang perlu dikonfirmasi.',
        proTip:
          'Minta AI menambahkan tabel "Jika Terjadi Kendala → Tindakan Cepat & Eskalasi ke Siapa" agar tim tidak bingung saat ada kasus khusus.',
      },
      {
        stepNumber: 4,
        title: 'Uji Bersama Tim & Minta Persetujuan Pihak Berwenang',
        tool: 'Anda (Review & Finalisasi)',
        description:
          'Minta 1 orang pelaksana membaca draft untuk memastikan setiap langkah masuk akal dan bisa dikerjakan. Untuk kebijakan HR, kontrak, atau kepatuhan hukum, wajib tinjau bersama pimpinan/konsultan hukum sebelum disahkan.',
        proTip:
          'Cantumkan nomor versi dan tanggal berlaku (mis. v1.0 — Berlaku 2027) di bagian atas dokumen agar tim selalu memakai aturan terbaru.',
      },
    ],
  },

  // 15. produktivitas-operasional / produktivitas-dan-kegiatan
  'produktivitas-dan-kegiatan': {
    toolStack: [
      'Anda (Catatan / Tugas Mentah)',
      'AI Asisten (Gemini / ChatGPT / Claude)',
      'Catatan Kerja Anda (Notion / Docs / Sheets)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Kumpulkan Catatan Rapat, Daftar Tugas, atau Prompt Mentah',
        tool: 'Anda (Persiapan Bahan)',
        description:
          'Siapkan bahan mentah yang ingin dirapikan: transkrip/poin rapat, daftar pekerjaan menumpuk, rencana kegiatan, atau prompt lama yang ingin diperbaiki. Hapus info rahasia/password sebelum ditempel ke AI.',
        proTip:
          'Catatan tidak perlu rapi dulu—justru tugas AI adalah mengubah catatan acak menjadi daftar aksi yang jelas pemilik dan tenggatnya.',
      },
      {
        stepNumber: 2,
        title: 'Pilih Varian Produktivitas & Salin Prompt dari PolaAI',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Buka Master Prompt Builder, pilih varian prompt yang cocok (Notulen Rapat, Prioritas Tugas, Rencana Kegiatan, atau Optimasi Prompt), isi kolom variabel, lalu klik "Salin Prompt".',
        proTip:
          'Cantumkan batas waktu kerja yang benar-benar tersedia agar jadwal atau daftar prioritas yang dibuat AI realistis.',
      },
      {
        stepNumber: 3,
        title: 'Tempel ke AI Eksternal & Tunggu Keluaran Terstruktur',
        tool: 'Gemini / ChatGPT / Claude',
        description:
          'Buka ChatGPT, Gemini, atau Claude, tempel prompt yang telah disalin, lalu kirim. Dalam beberapa detik Anda akan menerima ringkasan keputusan, tabel action items (Tugas | PIC | Tenggat), atau versi prompt yang lebih tajam.',
        proTip:
          'Jika output terlalu panjang, balas: "Ringkas menjadi maksimal 5 poin aksi paling berdampak untuk minggu ini."',
      },
      {
        stepNumber: 4,
        title: 'Verifikasi Keputusan & Simpan ke Aplikasi Kerja Anda',
        tool: 'Anda (Periksa & Simpan)',
        description:
          'Pastikan nama penanggung jawab, tanggal tenggat, dan poin keputusan sesuai dengan rapat/rencana sebenarnya (AI kadang keliru menangkap nama). Setelah akurat, salin dan simpan ke Notion, Google Docs, atau grup kerja Anda.',
        proTip:
          'Kirim ringkasan notulen maksimal 2 jam setelah rapat agar semua peserta sepakat saat konteks masih segar.',
      },
    ],
  },

  // 16. chatbot-telegram / chatbot-telegram-pengembangan
  'chatbot-telegram-pengembangan': {
    toolStack: [
      'Anda (Tujuan & Keamanan Token)',
      'Telegram BotFather (Daftar Bot)',
      'AI Perencana / Agent A (Gemini / Claude / GPT)',
      'AI Pelaksana / Agent B (Coding Agent)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Tentukan Tujuan Bot, Perintah Utama & Batas Data',
        tool: 'Anda (Penentu Tujuan)',
        description:
          'Catat fungsi bot Telegram Anda (mis. catat laporan, kirim pengingat, atau jawab FAQ), daftar perintah (/start, /bantuan), siapa saja yang boleh mengakses, dan data apa yang disimpan. Lalu buka Master Prompt Builder di PolaAI.',
        proTip:
          'Di panduan Multi-Role ini: Anda = penentu tujuan & pemegang token rahasia, AI Perencana (Agent A) = perancang spesifikasi, AI Pelaksana (Agent B) = penulis kode & penguji.',
      },
      {
        stepNumber: 2,
        title: 'Daftarkan Bot di Telegram BotFather & Simpan Token Secara Privat',
        tool: 'Telegram BotFather',
        description:
          'Buka @BotFather di aplikasi Telegram, kirim perintah /newbot, ikuti instruksi nama bot, lalu simpan API Token di pengelola rahasia/file .env lokal. JANGAN PERNAH menempelkan token bot ke chat AI publik atau repositori.',
        proTip:
          'Jika token terlanjur bocor atau tertempel ke chat, segera gunakan perintah /revoke di @BotFather untuk mengganti token baru.',
      },
      {
        stepNumber: 3,
        title: 'Salin Prompt Kickoff & Tempel ke AI Perencana (Agent A)',
        tool: 'AI Perencana (Agent A — Gemini / Claude / GPT)',
        description:
          'Klik "Salin Prompt" di PolaAI lalu tempel ke AI Perencana (ChatGPT/Gemini/Claude). Tunggu AI Perencana menyusun spesifikasi fitur, alur perintah, skenario error, kontrol akses, dan panduan handoff teknis untuk Agent B.',
        proTip:
          'Pastikan spesifikasi menyebut mode polling atau webhook serta batas pesan agar bot tidak terkena spam atau abuse.',
      },
      {
        stepNumber: 4,
        title: 'Approval Checkpoint Anda: Setujui Spesifikasi & Batasan Keamanan',
        tool: 'Anda (Persetujuan Wajib)',
        description:
          'Periksa dokumen rancangan dari AI Perencana: apakah semua perintah sudah sesuai kebutuhan, biaya hosting masuk akal, dan tidak ada penyimpanan data sensitif yang tidak perlu. Setujui dokumen ini sebelum diserahkan ke Agent B.',
        proTip:
          'Menyetujui ruang lingkup di tahap ini mencegah Coding Agent membuat fitur berlebih yang membuat bot rumit dirawat.',
      },
      {
        stepNumber: 5,
        title: 'Serahkan Handoff ke AI Pelaksana (Agent B), Uji & Jalankan',
        tool: 'AI Pelaksana (Agent B — Coding Agent)',
        description:
          'Tempel spesifikasi yang sudah Anda setujui ke Coding Agent (Cursor, Claude Code, atau editor coding AI), minta implementasi bertahap + uji perintah dasar, lalu masukkan token hanya lewat Environment Variables saat menjalankan bot.',
        proTip:
          'Uji coba di chat privat atau grup tes terlebih dahulu—cek respon saat pengguna mengirim teks kosong, perintah salah, atau pesan berulang.',
      },
    ],
  },

  // 17. google-apps-script-dashboard / apps-script-dan-dashboard
  'apps-script-dan-dashboard': {
    toolStack: [
      'Anda (Struktur Google Sheets)',
      'AI Perencana / Agent A (Gemini / ChatGPT)',
      'AI Pelaksana / Agent B (Coding Agent + Apps Script)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Inventaris Nama Sheet, Kolom & KPI Utama di Google Sheets',
        tool: 'Anda (Penentu Tujuan)',
        description:
          'Buka Google Sheets Anda, catat nama tab sheet persisnya, nama tiap kolom header (baris 1), format tanggal/angka, dan laporan/otomatisasi apa yang diinginkan. Jangan tempel data pribadi mentah—cukup kirim struktur kolom dan 2 contoh baris palsu.',
        proTip:
          'Di alur Multi-Role ini: Anda = pemilik spreadsheet & izin akses, AI Perencana (Agent A) = perancang skema & logika, AI Pelaksana (Agent B) = penulis kode Apps Script.',
      },
      {
        stepNumber: 2,
        title: 'Salin Prompt dari PolaAI & Tempel ke AI Perencana (Agent A)',
        tool: 'AI Perencana (Agent A — Gemini / ChatGPT)',
        description:
          'Buka Master Prompt Builder, isi struktur sheet dan target KPI Anda, klik "Salin Prompt", lalu tempel ke Gemini atau ChatGPT. Tunggu AI Perencana menyusun alur otomatisasi, trigger jadwal, serta rekomendasi dashboard (Sheets/Looker Studio/HTML Service).',
        proTip:
          'Minta AI Perencana mencantumkan batas kuota eksekusi Apps Script (6 menit/eksekusi) agar skrip tidak gagal saat baris data bertambah.',
      },
      {
        stepNumber: 3,
        title: 'Approval Checkpoint Anda: Cek Izin Sharing & Keamanan Data',
        tool: 'Anda (Persetujuan Wajib)',
        description:
          'Periksa rancangan dari AI Perencana: siapa yang boleh mengedit sheet, apakah web app perlu dibatasi login domain tertentu, dan pastikan tidak ada data rahasia terbuka ke publik. Setelah sesuai, lanjutkan ke tahap kode.',
        proTip:
          'Buat salinan (Make a copy) spreadsheet Anda sebelum menjalankan skrip baru pertama kali agar data asli tetap aman 100%.',
      },
      {
        stepNumber: 4,
        title: 'Buat Skrip bersama AI Pelaksana (Agent B), Uji & Terapkan',
        tool: 'AI Pelaksana (Agent B — Coding Agent + Apps Script)',
        description:
          'Serahkan spesifikasi yang disetujui ke Coding Agent untuk menulis kode Apps Script, lalu tempel kodenya di menu Extensions → Apps Script pada Google Sheets salinan. Jalankan uji coba fungsi, periksa hasil baris & grafik, baru terapkan ke sheet utama.',
        proTip:
          'Catat ID spreadsheet di bagian konstanta paling atas kode (atau Script Properties) agar mudah dipindahkan tanpa mengubah logika inti.',
      },
    ],
  },

  // 18. deployment-hosting / hosting-web-statis
  'hosting-web-statis': {
    toolStack: [
      'Anda (Repository & Build Lokal)',
      'AI Asisten Deploy (Gemini / ChatGPT)',
      'Vercel / Netlify (Hosting Web)',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Pastikan Proyek Terbangun Bersih & Bebas Rahasia di Repo',
        tool: 'Anda (Persiapan & Cek Repo)',
        description:
          'Pastikan kode proyek sudah tersimpan di GitHub/GitLab, jalankan build lokal (mis. npm run build) sampai tanpa error, dan pastikan file .env atau API key rahasia TIDAK ikut terunggah ke repositori.',
        proTip:
          'Buka Master Prompt Builder di PolaAI jika Anda butuh checklist pra-deploy atau solusi error build dari AI sebelum mengunggah.',
      },
      {
        stepNumber: 2,
        title: 'Hubungkan Repository & Atur Konfigurasi di Vercel / Netlify',
        tool: 'Vercel / Netlify',
        description:
          'Masuk ke dashboard Vercel atau Netlify, pilih Import Project dari repository GitHub Anda, lalu pastikan Branch utama, Build Command (mis. npm run build), dan Output Directory (mis. dist atau out) sudah sesuai framework.',
        proTip:
          'Masukkan environment variables yang diperlukan hanya melalui menu Settings → Environment Variables di dashboard hosting.',
      },
      {
        stepNumber: 3,
        title: 'Jalankan Deploy & Buka URL Publik Bawaan Platform',
        tool: 'Vercel / Netlify',
        description:
          'Klik tombol Deploy dan tunggu log proses build selesai (biasanya 1–3 menit). Setelah status Ready/Published, buka tautan subdomain bawaan platform (.vercel.app atau .netlify.app) di jendela browser baru.',
        proTip:
          'Jika build gagal, salin pesan error dari log deploy lalu tempel ke Master Prompt debugging di PolaAI agar AI membantu menemukan penyebabnya cepat.',
      },
      {
        stepNumber: 4,
        title: 'Lakukan Smoke-Test Desktop/Mobile & Catat Cara Rollback',
        tool: 'Anda (Periksa & Verifikasi)',
        description:
          'Uji halaman beranda, tombol utama, tautan dalam (deep-link), refresh halaman (F5), tampilan layar HP, dan halaman 404. Pastikan Anda tahu letak tombol Rollback/Instant Revert di dashboard bila sewaktu-waktu perlu kembali ke versi sebelumnya.',
        proTip:
          'Untuk SPA tanpa hash routing, pastikan aturan rewrite ke index.html sudah dipasang agar refresh di halaman dalam tidak menampilkan 404.',
      },
    ],
  },

  // 19. dokumen-legal-kebijakan / draft-privacy-policy
  'draft-privacy-policy': {
    toolStack: [
      'Anda (Fakta Alur Data Aplikasi)',
      'AI Penulis Draft (Gemini / ChatGPT / Claude)',
      'Peninjau Hukum / Legal Reviewer',
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Catat Praktik Pengolahan Data yang Benar-Benar Ada',
        tool: 'Anda (Inventaris Fakta Sistem)',
        description:
          'Daftar semua data yang benar-benar dikumpulkan aplikasi/website Anda (email, cookie, analitik, formulir, atau nol data bila 100% lokal), layanan pihak ketiga yang dipakai, lama penyimpanan, cara hapus data, dan email kontak resmi.',
        proTip:
          'Jangan pernah menyalin kebijakan milik situs lain mentah-mentah—kebijakan yang tidak sesuai fakta sistem justru berisiko secara hukum.',
      },
      {
        stepNumber: 2,
        title: 'Isi Variabel di Master Prompt Builder & Salin Prompt',
        tool: 'PolaAI — Master Prompt Builder',
        description:
          'Klik tombol "Buat & Salin Prompt", masukkan fakta sistem dan yurisdiksi (mis. Indonesia — UU PDP), lalu klik "Salin Prompt". Tempel ke ChatGPT, Gemini, atau Claude untuk menyusun draft Privacy Policy & Terms of Use awal.',
        proTip:
          'Prompt di PolaAI otomatis meminta AI mendaftar klaim mana yang masih perlu dibuktikan/dikonfirmasi oleh Anda.',
      },
      {
        stepNumber: 3,
        title: 'Cocokkan Draft dengan Fitur Nyata & Tinjau Regulasi',
        tool: 'Anda & Peninjau Hukum',
        description:
          'Baca setiap pasal draft dari AI dan coret janji fitur yang belum ada di aplikasi Anda (mis. fitur hapus akun otomatis jika prosesnya masih via email). Untuk aplikasi komersial atau data sensitif, wajib tinjau bersama konsultan hukum.',
        proTip:
          'Pastikan bahasa kebijakan cukup jelas dibaca pengguna biasa, bukan hanya istilah hukum rumit yang membingungkan.',
      },
      {
        stepNumber: 4,
        title: 'Terbitkan Setelah Disetujui & Cantumkan Tanggal Efektif',
        tool: 'Anda (Publikasi Final)',
        description:
          'Setelah draft disetujui pihak berwenang, pasang halaman kebijakan di footer website/aplikasi lengkap dengan nomor versi, tanggal berlaku efektif, dan saluran kontak pertanyaan privasi.',
        proTip:
          'Perbarui dokumen setiap kali Anda menambah layanan pihak ketiga baru (mis. analitik, pembayaran, atau integrasi email).',
      },
    ],
  },
};
