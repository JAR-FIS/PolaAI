# POLAAI v1.2 — GOOGLE AI STUDIO CONTENT INJECTION HANDOFF

## STATUS & OTORITAS
- Product Owner sudah menyetujui PRD v1.1, UI/UX baseline dan tambahan empat subkategori untuk v1.2.
- Berdasarkan laporan coding agent, engineering checkpoint v1.1 dan push GitHub telah selesai. Baseline pembanding: `46935206cc47718300cc2fcc0828d9e384ac6382` pada repository `JAR-FIS/PolaAI`, branch `main`. **Periksa HEAD remote aktual sebelum mengubah kode**, jangan reset bila ada commit setelah baseline.
- **Tujuan tahap ini: content injection sampai seluruh katalog production-ready**, bukan redesign atau pengembangan AI generation. Owner UAT dan final UI/layout polish dilakukan belakangan.
- Masukan utama: `PolaAI_Canonical_Prompt_Catalog_v1.2.json` (source of truth), `PolaAI_Source_to_Canonical_Map_v1.2.json` (traceability), `PolaAI_Master_Prompt_Catalog_v1.2_Owner_Review.md` (editorial reading).

## PERINTAH UTAMA
Kamu adalah Senior Frontend Engineer, Data Model Engineer dan Content Integration Specialist di workspace Google AI Studio Build. Baca file JSON katalog lengkap terlebih dahulu. **Jangan mengarang ulang prompt yang telah tersedia, jangan mengubah ide/tujuan aslinya, dan jangan mem-publish 155 kandidat sumber secara terpisah.** Implementasikan tepat konten kurasi di file katalog dan sesuaikan dengan arsitektur v1.1 yang sudah berjalan.

## TARGET IMPLEMENTASI
1. Pertahankan 5 pilar lama; tambah **4 sub-kategori** yang terdapat dalam `approvedTaxonomyAdditions`. Total 27 sub-kategori. Tambahkan type union `CategoryId`, ikon tersedia, pemetaan profesi, pencarian, sidebar, dan halaman direktori tanpa redesign besar.
2. Tambahkan **19 guide baru** dalam `newGuideSpecs`. Total target 54 guide (baseline 35 + 19). Setiap guide baru mempunyai satu kickoff prompt, langkah workflow, tool stack, caution, tingkat kesulitan, estimasi, dan **samples: []**. Generate `subtitle` dari `intro`; `promptTemplate` untuk compatibility harus berisi template kickoff yang dipetakan, `defaultVariables` kosong saat runtime.
3. Tambahkan **128 canonical prompt definitions** di `prompts`: 86 template baru dari 155 kandidat sumber (dua keluarga memakai ulang kickoff v1.1), 20 prompt/pola Owner dari dokumen utama, dan 22 draft asli yang disempurnakan. Gunakan ID yang sudah ada di JSON. Setiap prompt punya `subcategoryId` dan `targetGuideId` untuk integrasi. Jangan membuat prompt kedua bila satu intent sudah terwakili.
4. Untuk guide existing, **pertahankan kickoff dan ID/URL lama**, sisipkan item baru sebagai supplementary saja. Untuk guide baru, gunakan tepat satu item `kind: kickoff` dan sisanya supplementary. Jangan mengubah legacy guide IDs, hash routes, sample assets, maupun label bahasa Indonesia yang sudah disepakati.
5. Keenam subkategori yang sebelumnya Coming Soon (`thumbnail-youtube`, `video-affiliate`, `chatbot-telegram`, `google-apps-script-dashboard`, `deployment-hosting`, `dokumen-legal-kebijakan`) **boleh menjadi Published hanya jika** guide hasil injeksi sudah memiliki kickoff, workflow, cautions, search, dan navigasi berfungsi. Tidak perlu menunggu foto/video asli; 0-sample sudah didukung.
6. Satu guide tambahan `restorasi-dan-colorize-foto` di Upgrade Photo memisahkan perbaikan arsip dari contoh Upscale Interior. Pertahankan guide lama; jangan mengklaim foto yang di-restyle adalah arsip asli.
7. Dua guide existing Edit Photo yang berjudul sangat spesifik boleh diperjelas **hanya pada display title/description** tanpa mengganti ID/route atau sample; tampilkan variasi Master Prompt secara outcome-first sehingga pengguna tidak merasa hanya dapat mengedit foto kopi atau potret founder. Jangan menciptakan sample palsu.
8. Pola Vibe Coding v1.1 yang project-agnostic dan role Owner / Agent A / Agent B tetap dipertahankan. Supplementary prompt coding (`mp12-debugging`, `mp12-kontrak-api`, `mp12-sql`, dll.) hanyalah opsi, bukan definisi jenis aplikasi yang boleh dibuat pengguna.
9. Gunakan data modular yang semudah mungkin ditambah: boleh membuat `src/data/promptCatalogV12.ts` atau JSON module terpisah dan merge secara deterministik saat initial data load. Jangan menempel 128 prompt ke JSX/UI; jangan membuat backend/database/AI generation API. Data editor internal `sourceCoverage`, `sourceIds`, dan provenance **tidak harus masuk bundle produksi** jika tak digunakan di UI; untuk production build pilih kolom runtime yang diperlukan saja.
10. Parser pada v1.1 sudah mendukung `PromptDefinition`, variabel eksplisit, isolasi sample, pathway, optional samples, search. **Reuse kode existing** dan ubah hanya jika benar-benar diperlukan. Placeholder `[...]` harus dikenali berdasarkan metadata variabel, bukan menciptakan field input dari potongan kode/literal.

## STANDAR CONTENT & EXPERIENCE
- PolaAI memberikan **Pola AI, workflow dan Master Prompt**. Tidak melakukan generate foto/video/teks, coding, legal review, atau report finance di server PolaAI.
- Prioritas `Master Prompt.docx` Owner: jangan jadi yes-man, kritik asumsi lemah, tanyakan ambiguitas material, cepat dan tepat, hindari pemeriksaan berulang, dan berikan output ringkas. Terapkan terutama pada workflow berat.
- Sesuaikan pilihan mode `single-agent`, `multi-tool`, atau `multi-role` pada masing-masing guide. Pada multi-role, Owner tetap reviewer/decision maker dan Agent B mengeksekusi setelah handoff.
- Varian sebuah panduan boleh lebih dari 10; tampilkan selector/search yang bisa mengakomodasi jumlah tersebut tanpa mengacak state prompt. **Jangan redesign keseluruhan UI**; hanya perubahan konten dan penyesuaian display yang menjadi dependency material.
- Kualitas prompt: output eksplisit, placeholder dinamis tanpa nama produk bawaan, source disclosure untuk data eksternal, peringatan integritas foto, verifikasi angka keuangan, review guru, dan review profesional hukum jika relevan.
- Prompt default **tidak diisi contoh spesifik**. Fitur `Isi Contoh` bersifat opt-in; variabel dan sample preview tidak boleh mengganti konteks user diam-diam.
- Item yang membutuhkan gambar/foto/video referensi harus mengatakan bahwa pengguna perlu mengunggahnya ke AI eksternal yang dipilih, bukan ke server PolaAI.
- Untuk klaim harga/kuota platform, fitur AI/tool, ataupun regulasi, jangan hardcode kepastian yang bisa usang; instruksikan user memeriksa sumber resmi terkini.

## TAHAP IMPLEMENTASI TERARAH
A. Baca source dan JSON, pastikan file tetap menggunakan codebase React/Vite v1.1. Buat peta perubahan singkat internal (tanpa audit ulang PASS).
B. Injeksi data modular: 4 subkategori, 19 guide, 128 prompt. Pastikan satu ID unik per entitas, runtime type compile, source mapping tidak di-render ke pengguna.
C. Integrasikan ke navigasi/search/prompt builder dan pertahankan hash route lama. Coming Soon hanya dihapus dari 6 subkategori yang benar-benar published. Tidak ada sample baru yang dipalsukan.
D. Jalankan `npm run lint`, `npm run build`, existing targeted tests dan tambahkan focused dataset tests untuk 27 subcategory, 54 guides, 128 newly imported prompt IDs plus existing IDs, exactly one kickoff/guide, no duplicate, variable extraction, available routes/search, long dropdown list, no 0-sample regression.
E. Browser smoke check perubahan: pilih kategori baru, guide baru, copy prompt dengan/ tanpa variabel lengkap, switch varian 10+, search dari kategori dan nama prompt, route langsung dan back/forward, tampilan 360px dan desktop. Reuse PASS baseline v1.1 untuk area yang tidak berubah.
F. Jika gagal, perbaiki hanya area terdampak, test ulang relevan. **Jangan memperluas scope ke TTS/Case Converter/Donasi/Produk Digital atau redesign layout.**
G. **Setelah lulus, lakukan satu commit dan satu push** dari integrasi GitHub Google AI Studio ke branch tujuan yang disepakati (`main`), tanpa force push, tanpa commit sementara. Jangan menimpa perubahan remote jika ada divergence.

## ACCEPTANCE CRITERIA (HARUS)
- 27 sub-kategori = 23 baseline + 4 additions; total target 54 panduan = 35 baseline + 19 baru.
- Seluruh 128 prompt file katalog dapat ditemukan dari guide yang relevan, dengan template/metadata sumber sama secara semantik, tanpa hard-coded contoh bisnis yang menggantikan isian user.
- Setiap Published Guide tepat 1 kickoff prompt (termasuk 19 guide baru) + 0..n supplementary. Tidak ada duplicate IDs; no duplicate title/intents in same guide kecuali output benar-benar berbeda.
- Source coverage 155/155 tetap dapat dilacak dalam JSON editorial, tetapi UI tidak menampilkan 155 kartu prompt duplikat.
- Sample optional tetap berjalan, termasuk guide dengan `samples: []`; klik sample tidak mengubah variabel/prompt tanpa opt-in.
- Search, sidebar, breadcrumb, hash router, pekerjaan berat dual-role, dark/light, TTS, case converter, produk digital dan donasi tetap sesuai v1.1.
- `npm run lint`, `npm run build`, targeted unit tests dan targeted browser check PASS; tidak perlu menjalankan audit PASS yang tidak terdampak.
- Commit dan push hanya sekali setelah selesai, laporkan SHA + URL dan jumlah category/guide/prompt final aktual. Jika ada kekurangan jujur tandai PARTIAL.

## OUTPUT LAPORAN
Ringkas saja: **Status DEV DONE/PARTIAL**, perubahan penting, jumlah kategori/guide/prompt yang benar-benar Published, hasil targeted tests & build, catatan known limits, dan commit SHA/link. **Owner UAT dilakukan setelah content injection selesai; UI/layout polish adalah tahap terakhir.**
