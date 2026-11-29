# POLAAI — GOOGLE AI STUDIO IMPLEMENTATION HANDOFF v1.1

## PERAN DAN OBJECTIVE

Bertindak sebagai Senior Frontend Engineer, Solution Architect, Product Engineer, dan QA Engineer untuk **PolaAI**, web app yang sudah berjalan. Tugasmu adalah **menyempurnakan kode yang ada**, bukan membuat project baru atau mengganti desain dari nol.

Repository utama: https://github.com/JAR-FIS/PolaAI (branch `main`). Baseline: **PRD PolaAI v1.1 APPROVED**, termasuk keputusan Owner yang ditulis di prompt ini. Bila dokumen PRD dilampirkan ke sesi Google AI Studio, gunakan sebagai rujukan pendukung. Jika tidak, instruksi di bawah harus tetap cukup untuk dikerjakan. Periksa source terbaru sebelum mengubah file; jangan berasumsi keadaan repository tidak berubah.

**Prioritas kerja: ketepatan, kecepatan, minimal rework.** Gunakan pemeriksaan terarah pada area yang berubah. Jangan membuat siklus audit berulang, dan jangan mengubah komponen yang tidak terdampak. **Hanya satu commit dan satu push, setelah seluruh perubahan dan pengujian relevan selesai.** Jangan commit/push selama pengerjaan. Jangan force-push atau menghapus pekerjaan lain. Jika environment tidak memberi akses Git, jangan mengaku sudah push; laporkan kondisinya.

## PRODUCT BOUNDARY — WAJIB DIPERTAHANKAN

PolaAI adalah **AI Workflow Playbook & Interactive Master Prompt Workbench**: mengajarkan pola kerja, pilihan role, cara menggunakan AI tools eksternal, dan menyediakan prompt pembuka/variasi yang disalin pengguna. PolaAI **BUKAN** generator gambar/video/musik/kode, chatbot AI internal, autonomous orchestrator, atau layanan generate dokumen. Output inti di website adalah *panduan, tutorial, dan prompt*, bukan eksekusi AI.

Pertahankan aplikasi **100% static client-side SPA**: React + TypeScript + Tailwind + Vite; tanpa auth, database, server endpoint, payment gateway, integrasi LLM runtime, ataupun API key. TTS menggunakan native browser Web Speech API dan Case Converter pure JS; jangan menambah server atau integrasi generatif. Jika paket seperti `@google/genai`, `express`, atau `dotenv` ternyata tidak digunakan dalam runtime, boleh dibersihkan secara aman berdasarkan pemeriksaan dependensi; jangan melakukan refactor dependency yang tidak perlu. Jangan menyimpan secret di repo.

Pertahankan UI yang sudah disetujui: **3-Zone Royal Purple**, fixed top header, left sidebar dan mini-rail, center workspace, right inspector, light/dark, font Nunito dan JetBrains Mono, Lucide, hash routing, serta responsive behavior. Fokus pada perubahan fungsional dan usability, bukan redesign global.

## BASELINE KODE — AREA YANG PERLU DIPERIKSA

Struktur yang sudah ada mencakup:
- `src/types/playbook.ts` — `PlaybookGuide`, `GuideSample`, `WorkflowPathway`, `AppRoute`.
- `src/data/playbooks.ts` — sumber katalog yang cukup besar; jangan menulis ulang seluruh isinya secara membabi buta.
- `src/utils/hashRouter.ts` — parser/builder URL.
- `src/utils/promptParser.ts` — resolver prompt/pathway/sample, pencarian dan parser variabel.
- `src/components/PromptBuilderTab.tsx`, `WorkflowTab.tsx`, `SampleInspector.tsx`, `TopBar.tsx`, `Sidebar.tsx`.
- `src/App.tsx` — state, routing, panel, interaksi.
- Tests tersedia untuk parser prompt, routing, data, dan utilities; pertahankan serta perluas targeted tests.

Masalah desain kode yang wajib ditangani: `AppRoute` masih mensyaratkan `sampleId`; resolver masih menggabungkan defaults dari sample ke prompt; `PlaybookGuide` belum memiliki katalog banyak prompt sebagai entitas mandiri. Lakukan perubahan **backward-compatible** untuk data, deep-link, serta preferensi/progres lokal yang masih valid.

## SCOPE IMPLEMENTASI — KERJAKAN BERURUTAN DALAM SATU SIKLUS

### A. DATA MODEL & PROMPT CATALOG — PRIORITAS KRITIS

1. Tambahkan model `PromptDefinition` per guide: `id`, `title`, `intent`, `kind: kickoff | supplementary`, `template`, variable definitions (jika diperlukan), `pathwayId?`, status/editorial metadata yang relevan. Setiap guide **published** wajib punya **tepat satu kickoff utama** dan dapat mempunyai **0..n supplementary prompts**, tanpa limit artifisial. Guide yang masih coming soon dapat belum punya konten lengkap.
2. Migrasikan `promptTemplate` lama ke kickoff secara **non-destructive**; jangan menghilangkan prompt, pathway, sample, atau URL lama. Boleh pakai adapter sementara agar tidak perlu rewrite massif `playbooks.ts`.
3. Sediakan katalog prompt di workspace guide: judul dan tujuan varian, pemilih prompt, indikator `Kickoff Utama`, tombol `Isi Contoh`, `Reset Variabel`, dan `Salin Prompt`. Default selalu **kickoff utama**, bukan prompt sample.
4. Semua input user untuk prompt generik **kosong/netral secara default**. Contoh projek hanya terisi ketika `Isi Contoh` dipilih, bukan otomatis. Ketika reset, kosongkan kembali. Variabel `[Nama Produk]`, dll harus disubstitusi konsisten untuk semua occurrence, tampilkan placeholder yang belum terisi, serta warning saat menyalin prompt yang belum lengkap.
5. Prefer explicit variable definitions agar teks bracket literal di dalam kode/instruksi tidak keliru terdeteksi. Tetap dukung template lama dengan fallback parser yang aman.
6. Pemilihan **sample** tidak boleh diam-diam mengganti kickoff template atau memasukkan contoh proyek. Jika ingin memakai prompt contoh dari sample, tampilkan aksi eksplisit `Gunakan Prompt Contoh`. Pisahkan state antar guide/prompt/pathway agar input tidak bocor ke varian lain.
7. Search mencakup judul, intent dan kata kunci prompt, outcome, profesi, tool, guide, dan subkategori; bukan hanya nama aplikasi contoh.

### B. VIBE CODING — PROJECT-AGNOSTIC, MULTI-ROLE

Ubah judul/konten yang menyesatkan pada kategori Vibe Coding. **JANGAN** membuat seolah PolaAI hanya melayani sistem manajemen full-stack, kanban, atau inventaris/multi-gudang. Bukan pula meminta user memilih dua proyek contoh tersebut. Form generik menerima apa pun yang ingin dibuat user dan kriteria hasilnya, misalnya: tujuan proyek, target pengguna, masalah, platform, fitur/ruang lingkup, constraint, dan hasil yang diinginkan. Tidak ada default nama sistem, domain, database, framework, atau jenis proyek yang dipaksakan.

Pola utama untuk proyek kompleks:
- **Owner/User**: pemegang kebutuhan, keputusan, approval.
- **Agent A — Analyst/Planner**: Gemini/ChatGPT/Claude, bertindak sebagai Senior System Analyst, Solution Architect, dan Product Planner. Agent A melakukan requirement discovery, PRD, business rules, user flow, NFR, data model, architecture, API contract bila dibutuhkan, testing/acceptance, dan developer handoff; bertanya hanya jika ada gap material dan meminta approval sebelum eksekusi.
- **Agent B — Executor**: coding agent melalui Antigravity, Codex, VS Code + coding extension/agent, atau alternatif relevan; menerima handoff Agent A dan mengerjakan implementasi serta targeted tests. **VS Code adalah editor, bukan agent mandiri**.
- Tugas PolaAI selesai setelah memberikan pola, tutorial, dan **Kickoff Master Prompt untuk Agent A**; tidak perlu menyediakan prompt khusus Agent B sebagai kewajiban ataupun menjalankan agent lain dari situs.

Sediakan kickoff Agent A yang bermakna tetapi netral dan siap diisi user. Role dan stage harus jelas: objective, context, discovery, specification/PRD, flow, architecture, acceptance, checkpoint Owner, dan handoff Agent B. Sediakan contoh hanya pada kontrol demonstrasi eksplisit, tidak sebagai default.

Tidak semua guide harus multi-role: dukung `single-agent`, `multi-tool`, dan `multi-role`, berdasarkan kebutuhan.

### C. GUIDE TANPA SAMPLE & ROUTING — KRITIS

1. `samples` dapat kosong (`0..n`). Workspace guide harus tetap lengkap (workflow, prompt, caution) ketika tidak ada media. Right Inspector menampilkan bantuan konteks/tool overview, bukan kartu sampel palsu, panel kosong, counter `0/0`, atau crash.
2. Tambahkan URL canonical `#/panduan/{subCategoryId}/{guideId}` yang **tidak memerlukan sampleId**. Tetap dukung URL lama `#/panduan/{subId}/{guideId}/{sampleId}` dan legacy `#/playbook/...`. Jika sample ID tidak ditemukan, jangan mengganti guide secara diam-diam. Fallback ke guide valid tanpa sample (atau parent valid), dengan informasi yang wajar.
3. Browser Back/Forward, copy link, breadcrumbs, filter profesi, featured recommendations, comingSoon, dan local progress harus tetap bekerja. Jangan melakukan perubahan route secara breaking.
4. UI sampel tetap interaktif bila ada media: Before/After, video storyboard, lightbox dan switcher; target 1–2 sampel berkualitas per panduan bila tersedia, **bukan syarat setiap guide**.

### D. NAVIGASI & KONTEN BARU

Pertahankan **5 pilar**, dan dukung **23 subkategori** sesuai PRD v1.1:

**Visual, Video & Audio (5):** Video Motion Graphic (termasuk logo statis menjadi intro animasi), Video Cinematic, Jingle & Musik, Edit Photo, Upgrade Photo.

**Marketing & Konten (5):** Poster Soft & Hard Selling (termasuk poster produk), Poster Carousel, Bank Content, Thumbnail YouTube (baru), Video Affiliate (baru).

**Presentasi & Deck (3):** Presentasi Pitching, Presentasi Produk, Presentasi Bahan Ajar.

**Dev & UI/UX Lab (7):** Vibe Coding — Web & Aplikasi (nama generik), Static Web & Mobile App, UI/UX Design & Upgrade, Chatbot Telegram (baru), Google Apps Script & Dashboard (baru), Deployment & Hosting (Vercel/Netlify, baru), Dokumen Legal & Kebijakan (privacy policy, terms, kebijakan aplikasi; baru).

**Work, Finance & Edu (3):** Tugas Harian & Excel, Keuangan & Akuntansi, Asisten Guru.

Pastikan jumlah, IDs, filter profesi, search, ikon dan comingSoon sinkron. Correct label `Lainnya (+10)` bila 10 dari 20 profesi tersembunyi (opsi `Semua Profesi` bukan profesi ke-21).

**Kualitas konten di atas kuantitas.** Pengguna akan memasok batch Master Prompt secara terpisah. Jangan mengarang contoh hasil produksi, menambahkan tautan tool yang tidak diverifikasi, ataupun menerbitkan template kosong sebagai panduan selesai. Untuk topik baru tanpa materi matang, tampilkan `Segera Hadir` yang rapi, bukan workspace kosong. Engine harus mampu menerima 10+ varian prompt dalam satu guide. Gunakan data fixture/tes 10+ prompt Edit Photo untuk membuktikan skalabilitas, tetapi **jangan mencap fixture sebagai konten produksi**. Jika konten contoh yang berguna dan valid sudah ada, boleh dipertahankan.

Variasi pekerjaan ringan nantinya mencakup: Edit Photo (retouch, background, objek, e-commerce, exposure, color, dll), Master Surat Excel (nomor manual vs otomatis + dashboard), kas masuk/keluar dan analisa, HPP, margin/markup, soal/rubrik/modul guru. Jangan memaksa semua varian masuk ke panduan berbeda atau mensyaratkan sampel untuk setiap prompt.

Panduan profesional harus memiliki caution yang sesuai: ketelitian finansial, review hukum privacy policy, human review soal/materi, perlindungan token Telegram, kuota/otorisasi Apps Script, hak cipta dan disclosure video affiliate.

### E. PRODUK DIGITAL — CONFIG OWNER TERSEDIA

Tambahkan atau aktifkan route `#/produk-digital` sebagai **halaman pengantar singkat** (bukan membuat daftar produk fiktif):

- Heading/copy yang harus digunakan persis: **“Ribuan tutorial & template produk digital siap pakai”**.
- CTA eksternal membuka folder: `https://drive.google.com/drive/folders/1_oGdb6nd3FuMoo8Ivl2mYkOrz8xLkj1A?usp=sharing`.
- Produk ditawarkan **gratis**. Jangan mengklaim lisensi, jumlah item terverifikasi, versi, atau daftar produk individual yang belum disuplai Owner.
- Akses: tombol ringkas `Produk Digital` di header desktop jika tidak mengganggu Global Search/TTS/Case Converter; tampil jelas di mobile drawer. Gunakan safe external link `target="_blank" rel="noopener noreferrer"`, serta tampilkan informasi bahwa pengunjung berpindah ke Google Drive.
- Arsitektur konten harus mudah diperluas menjadi katalog item di fase mendatang, tanpa mengharuskan katalog penuh sekarang.

### F. DONASI — STATIS, TANPA TRANSAKSI INTERNAL

Tambahkan route `#/donasi`, dipanggil dari `Dukung PolaAI` di sidebar/footer atau tempat yang konsisten tanpa mendominasi header. Render informasi yang **persis** diberikan Owner:

- Bank: **Bank Syariah Indonesia (BSI)**
- Nomor rekening: **7307380506**
- Atas nama: **`F**** **K*R**`** (tetap disamarkan; jangan menebak nama asli)
- Tujuan: dukungan/biaya ngopi developer dan pengembangan PolaAI
- Tombol salin nomor rekening dan feedback yang aksesibel.

Jangan buat payment gateway, checkout, form nominal, konfirmasi pembayaran, QR palsu, upload bukti transfer, API bank, atau pencatatan donasi. Jangan mengklaim donasi telah diterima. Data rekening ditampilkan publik sebagai informasi dari Owner; jangan tambahkan informasi pribadi lain.

### G. QA TARGETED & RELEASE GATE

Setelah implementasi lakukan **sekali** targeted tests + relevant regression pada komponen terdampak. Minimal buktikan:

1. Vibe Coding membuka kickoff generik; tanpa isi contoh, hasil copy tidak memuat default kanban/inventaris/gudang atau nama sistem tertentu.
2. Satu guide memiliki 1 kickoff utama + ≥10 varian dalam **test fixture**; pemilihan, reset, copy dan state isolation benar.
3. Guide dengan nol sample dapat dibuka melalui canonical URL; inspector fallback benar, tidak crash.
4. Sample tidak otomatis mengganti template / mengisi variabel; tombol `Gunakan Prompt Contoh` jika disediakan benar-benar eksplisit.
5. Routing lama dan baru, browser back/forward, search, comingSoon, invalid IDs dan share link tetap bekerja.
6. Mobile 360px, tablet 768px, desktop 1280/1440px: navigasi, drawer, input, prompt CTA, TTS/Case Converter usable, tanpa overflow horizontal yang tidak disengaja. Jika browser simulator tidak tersedia, sebutkan apa yang belum terverifikasi; jangan klaim PASS.
7. Link Google Drive terbuka dengan aman; halaman donasi menampilkan rekening dan masked account name yang tepat, copy bekerja, tanpa payment gateway.
8. Tetap 5 pilar dan 23 subkategori; konten belum tersedia jelas `Segera Hadir`.
9. TTS berhenti saat ganti route; Case Converter tetap benar; dark/light dan checklist lokal tidak regresi.
10. Tidak ada API generatif internal, server dependency runtime baru, secret, ataupun backend baru.

Jalankan `npm run lint` dan `npm run build`; jalankan targeted test menggunakan runner yang memang tersedia (periksa scripts/test yang ada). Jangan menambah framework testing besar jika existing test sudah cukup. Jika ada kegagalan, perbaiki yang berkaitan dengan scope dan laporkan blocker nyata.

## GIT & HANDOFF — TIDAK BOLEH DILANGGAR

Kerjakan seluruh scope dalam workspace existing dan **jangan commit maupun push selama iterasi**. Sebelum commit terakhir, verifikasi file berubah, pastikan tidak ada secret, hasil build/test relevan, dan tidak ada perubahan unrelated. Setelah gate lulus, lakukan **satu commit dan satu push saja** (gunakan branch yang sesuai dengan integrasi Google AI Studio; jangan force-push dan jangan mengganti basis branch diam-diam). Bila git tidak tersedia, jangan memaksakan maupun mengklaim commit/push sukses.

Pesan commit yang disarankan: `feat: align PolaAI v1.1 workflows, prompt catalog and static pages`

Berikan laporan akhir singkat dengan format: `DEV STATUS` (DONE/PARTIAL/BLOCKED), apa yang diubah, file utama yang terdampak, hasil lint/build/targeted tests (PASS/FAIL/NOT RUN beserta alasan), regression coverage, commit SHA & branch & status push (jika benar-benar dilakukan), serta daftar item `COMING SOON`/materi Owner yang belum tersedia.

**Jangan berhenti pada analisis. Implementasikan sekarang**, selama masih sesuai scope dan tidak ada blocker material. Jangan meminta approval berkali-kali atas detail minor; keputusan PRD v1.1 dan konfigurasi Owner di prompt ini sudah final. Jangan mengubah copy/desain baseline tanpa alasan requirement atau UX yang konkret.
