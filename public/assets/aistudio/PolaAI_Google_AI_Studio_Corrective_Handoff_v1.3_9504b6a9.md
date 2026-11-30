# POLAAI — GOOGLE AI STUDIO BUILD / CORRECTIVE v1.3

**ROLE:** Senior Product Engineer, Senior Frontend Engineer, Content Architect dan UX Writer untuk pengguna awam Indonesia. 
**PROJECT:** existing `JAR-FIS/PolaAI` branch `main`. Baseline terbaru commit `61dd2ad741e39341e950bd5d1d80f04c625d764a` (PolaAI v1.2).
**REFERENCE:** `PolaAI_v1.3_Targeted_Product_Content_Audit.md` dan semua source/current content existing.

## TUJUAN
Perbaiki PolaAI dari situs dengan banyak prompt tersembunyi dan contoh media ambigu menjadi panduan pemula yang menunjukkan **mau melakukan apa, prompt mana, salin ke mana, siapa menjalankan apa, bagaimana review dan apa hasilnya**. Jangan rebuild aplikasi. Jangan hilangkan 166 prompt, 54 guide atau 27 sub-kategori. Jangan buat generator AI internal.

## NON-NEGOTIABLE
- Pertahankan desain Royal Purple 3-Zone sebagai baseline; layout polish menyeluruh ditunda hingga Owner UAT akhir.
- Kerjakan terarah berdasarkan kode dan data v1.2. Jangan audit ulang area PASS yang tidak terdampak.
- Jangan klaim video sample playable sebelum benar-benar memakai video/YouTube yang valid.
- Foto dan video tidak memakai Canva/Figma/CapCut sebagai langkah wajib; alur berhenti di AI Perencana / AI Pelaksana atau satu AI bila cukup.
- Jangan paksa semua workflow memakai dua AI. Owner tetap pemegang keputusan.
- Jangan membatasi jenis pekerjaan user dengan sample atau default proyek.
- Gunakan bahasa Indonesia awam yang ringkas dan actionable. Istilah Agent A/B harus diperkenalkan sebelum dipakai.
- Pastikan bahasa Inggris dapat dipilih, bukan hanya tombol kosong.
- Jangan commit/push sampai seluruh pekerjaan yang di-scope selesai dan targeted QA PASS; lakukan satu commit dan satu push via integrasi Google AI Studio. Bila integrasi CLI tidak ada, laporkan READY FOR SYNC; Owner dapat menekan tombol integrasi GitHub.

## PHASE 1 — DATA INTEGRITY, PREVIEW MEDIA DAN CONTENT DISCOVERY

**F01 — Video preview (P0)**
- `VideoPreviewCard.tsx` saat ini TIDAK memainkan video: tombol Play hanya menaikkan storyboard frame dan zoom gambar. Perbaiki: model `SampleMedia` discriminated union `youtube | video | storyboard | none`.
- Untuk YouTube, gunakan iframe embed yang benar, dengan judul/sumber, privacy-aware host jika dapat, dan fallback `Tonton di YouTube` jika embed diblokir. Kartu tanpa file harus berlabel `Storyboard (gambar diam)` dan tidak menampilkan play button. Jangan mengarang video.
- Ganti thumbnail sepatu pada `explainer-fitur-saas`, jangan menukar dengan sample tak relevan. Jika belum tersedia media benar, tampilkan storyboard statis yang relevan dengan UI aplikasi atau `Sample video belum tersedia`. Terhadap cinematic, cek juga dua guide yang memakai thumbnail parfum sama.
- Link eksternal yang Owner beri `https://www.youtube.com/shorts/77e86hLOzbc` adalah **referensi gaya** Motion Graphic. Cek validitas dan hak embed di lingkungan build. Jangan memberi label `hasil PolaAI`, jangan menjanjikan bisa embed bila dilarang creator.
- Periksa hasil di browser desktop/mobile khusus rute video, tombol Play, fallback dan fullscreen.

**F02 — Katalog terlihat, bukan tersembunyi**
- Pertahankan semua guide IDs / prompt IDs; tingkatkan direktori sub-kategori agar pengguna dapat beralih antara **Panduan Langkah demi Langkah** dan **Koleksi Master Prompt**. Kartu prompt langsung membuka guide + prompt terpilih; tambahkan routing/deeplink yang kompatibel.
- Berikan pencarian/filter berdasarkan tujuan/hasil dan kode shortcut. Tampilkan jumlah guide dan prompt yang sesuai, bukan memberi kesan batas dua panduan.
- Jika variasi memiliki workflow/outcome berbeda, promosikan jadi guide baru. Jika hanya beda gaya/input namun outcome sama, tetap satu guide dengan beberapa prompt. Deduplikasi semantik wajib.
- Tidak ada batas 2–3 guide/category. Jangan membuat panduan fiktif demi angka.

**F03 — Cheat Point GPT**
- `Master Prompt.docx` berisi 14 shortcut. Tambah koleksi yang mudah ditemukan, tepat: `/THROUGHOBJECT`, `/WORMSVIEW`, `/FREEZEACTION`, `/CLONEEFFECT`, `/GOLDENHOUR`, `/SYMMETRICALSHOT`, `/24MMWIDE`, `/XRAY`, `/HANDWRITER`, `/BLUEPRINT`, `/360VIEW`, `/UPSCALE`, `/RESTORE`, `/COLORIZE`.
- Setiap shortcut punya nama Indonesia, fungsi, syarat foto, contoh input, prompt lengkap yang diekspansi dari katalog canonical bila tersedia, peringatan sesuai tugas, dan CTA `Gunakan Prompt`.
- Shortcut adalah **label pintasan PolaAI**, bukan command native ChatGPT. Jangan membiarkan kode slash saja sebagai output yang disalin tanpa template siap pakai.
- Aliaskan prompt yang sudah ada; tambah prompt hanya bila perlu. Pastikan `/UPSCALE` dan `/RESTORE` ditempatkan sesuai Upgrade Photo, `/COLORIZE` di restorasi; konsep kreatif di Edit Photo/Generate Gambar sesuai fungsi.

**F04 — Penempatan kategori**
- Motion Graphic harus jelas sebagai gerak grafis/teks/infografis/karakter 2D; jangan menyamakan istilah `Reels` (format/distribusi) dengan motion graphic (teknik visual). Reposisi/rename guide promosi yang tidak cocok tanpa memutus URL.
- Prioritaskan panduan Motion Graphic: `Karakter 2D & Storytelling`, `Infografis/Angka Bergerak`, `Kinetic Typography`, `Animasi Logo`, `Explainer Antarmuka Aplikasi` (hanya jika memang gerak UI/diagram).
- `Explainer Fitur Aplikasi SaaS` perlu judul lebih familiar dan sample benar, bukan sepatu.
- Review seluruh 27 sub-kategori pada audit matrix; koreksi kategori yang berkontradiksi dengan outcome. Jangan menempatkan prompt visual image generation di Edit Photo seolah-olah real photo edit.

## PHASE 2 — USER GUIDANCE, PLACEHOLDERS, DIAGRAM, PLAIN LANGUAGE

**F05 — Concrete placeholders**
- `PromptBuilderTab` saat ini fallback ke `Masukkan ...`. Pada 128 prompt canonical v1.2 ada 598 `PromptVariableDefinition` tanpa `placeholder`.
- Tambahkan contoh realistis spesifik **untuk semua variabel yang tampil di runtime**, termasuk baseline. Jangan memakai satu contoh universal untuk semua. Contoh: `Nama Bisnis → Kedai Kopi Nusantara`, `Jenis Aplikasi → Aplikasi pencatatan iuran warga berbasis web`, `Target Audiens → Pemilik UMKM usia 25–45 tahun`, `Tahun → 2027` jika sesuai, `Tujuan → Membuat grafik pemasukan dan pengeluaran bulanan otomatis`.
- Placeholder tetap HINT, bukan value dan bukan input otomatis ke prompt. Tombol `Isi Contoh` boleh mengisi nilai contoh eksplisit jika dipilih pengguna. Pertahankan `Reset` dan `Copy`.

**F06 — Alur yang operasional**
- Jangan pakai kalimat generik `Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda` untuk mayoritas langkah. Ada 52/79 deskripsi pada 19 guide baru memakai pola ini.
- Setiap langkah harus menerangkan: (a) apa yang disiapkan, (b) tombol mana di PolaAI, (c) situs/AI eksternal yang dibuka, (d) apa yang ditempel, (e) hasil apa yang ditunggu, (f) bagaimana review, (g) kapan lanjut.
- Berikan tautan tab internal `Buat & Salin Prompt` dari timeline (bukan inert). Untuk multi-role: isi → salin kickoff → tempel ke AI Perencana → review jawaban → approve → gunakan instruksi di AI Pelaksana → QA hasil. Untuk single-agent: isi → salin → tempel di AI → review/simpan; tanpa Agent B.
- Definisikan istilah pada first use: `Anda = yang menentukan tujuan`, `AI Perencana (Agent A) = menyusun rencana dan prompt eksekusi`, `AI Pelaksana (Agent B) = membuat hasil`. Pakai label utama Indonesia, bukan Agent A mentah.

**F07 — Diagram alur/topologi**
- Tampilkan diagram statis-interaktif ringan (SVG/CSS/HTML dari structured flow nodes) untuk 3 mode: single-agent, multi-tool, multi-role; override bila guide punya alur khusus. Tidak perlu menggambar manual puluhan gambar. Tidak memerlukan backend.
- Diagram responsif (mobile: vertikal), dengan node jelas, nomor, dan penjelasan teks/aria-label. Diagram tidak boleh bertentangan dengan langkah timeline. Status checkpoint Owner approve jelas.

**F08 — UX Writing Indonesia**
- Audit 54 guide untuk jargon tanpa penjelasan. Utamakan frasa `Langkah`, `Salin Prompt`, `Buka AI`, `Tempel`, `Lihat Hasil`, `Periksa`, `Lanjutkan`, `Simpan`, `Contoh Hasil`.
- Pisahkan `Sample output terverifikasi`, `Storyboard/Ilustrasi konsep`, `Video referensi eksternal` dan `Belum tersedia`. Jangan klaim hasil generatif yang tidak tersedia.

**F09 — AI-only photo/video**
- Bersihkan langkah wajib Canva/Figma/CapCut yang terkait foto/video. Gunakan AI Planner/AI Generator atau satu AI yang mendukung workflow.
- Batasan kualitas tidak boleh disembunyikan: mis. fidelitas identitas wajah/foto produk, teks/subtitle dalam video, resolusi output, rights, potensi rekonstruksi detail yang tidak autentik.

## PHASE 3 — COPY & LANGUAGE

**F10 — Produk Digital**
- Ubah `DIGITAL_PRODUCTS_CONFIG.heading` menjadi `Ribuan tutorial & template produk digital siap pakai (999++)` persis sesuai instruksi Owner. Jangan mengklaim isi folder sudah dihitung bila belum diverifikasi.

**F11 — ID / EN**
- Berikan pilihan Bahasa Indonesia / English di header dan mobile menu; simpan di localStorage, default `id`.
- Translate seluruh navigasi, judul, deskripsi, workflow, langkah, cautions, label, form placeholders, status, dialog, CTA, guide content dan Master Prompt yang ditampilkan. Terjemahan prompt harus statis/terkurasi dalam bundle; jangan panggil AI untuk translate runtime.
- Preservasi ID prompt/guide dan identitas variabel yang dipakai compiler agar perubahan bahasa tidak merusak copy/filled state. Jika ada teks belum diterjemahkan, tampilkan fallback yang **jelas** dan laporkan coverage; jangan mengklaim English full jika masih campur bahasa.
- Uji pergantian bahasa dari halaman guide/selected prompt tanpa reset state yang tidak perlu.

## PHASE 4 — TARGETED VERIFICATION

Acceptance minimum:
1. Seluruh 27 kategori, 54 panduan existing, 166 prompt existing tetap ada; tambahan disimpan tanpa mengganti ID.
2. Semua 14 cheat shortcut dapat dicari dan membuka prompt lengkap yang relevan.
3. Sample SaaS tidak menggunakan aset sneaker; `VideoPreviewCard` tidak mengklaim playback bila hanya storyboard.
4. Bila media YouTube/video valid, Play benar-benar memulai media. Jika tidak valid, fallback benar dan tidak misleading.
5. Setiap prompt yang published punya placeholder contoh spesifik; 598 variabel canonical v1.2 disertai test, dan baseline variable juga diperiksa.
6. Guide user awam punya instruksi siapa/di mana/apa/hasil/review; tidak menyebut Agent A/B sebelum penjelasan. Diagram sesuai mode.
7. Tidak ada editor manual wajib Canva/Figma/CapCut di alur foto/video.
8. Pilihan ID/EN bekerja pada desktop/mobile, state persistent, semua label utama translated, prompt compile tetap benar.
9. Deep-link guide/prompt, search, tabs, mobile drawer, before/after, TTS, Case Converter, Donasi dan Produk Digital tidak rusak.
10. `npm run lint` (tsc), `npm run build`, targeted tests dan satu targeted browser pass pada 1440px dan 360px. Jangan menjalankan baseline full audit tanpa alasan.

## REPORT & RELEASE
- Catat perubahan per area, source file penting, data migrated, count guide/prompt, content coverage ID/EN, sample video real vs storyboard, hasil targeted QA.
- Jangan menciptakan sample output fiktif atau mengubah media yang tidak terverifikasi menjadi seolah hasil nyata.
- Jangan melakukan redesign global. Owner akan UAT setelah semua konten siap, kemudian visual polish terpisah.
- Setelah semua PASS dan repo sync siap: **1 commit + 1 push** ke `main` melalui UI Google AI Studio. Jika tidak punya Git integrasi di container, jangan ulang error; laporkan `READY FOR OWNER GITHUB PUSH` dengan daftar perubahan.
- Recommended commit: `fix: improve PolaAI v1.3 content discovery and beginner workflows`.
- Pekerjaan yang membutuhkan panduan tambahan Owner dinyatakan backlog editorial, bukan blocker untuk fitur inti.
