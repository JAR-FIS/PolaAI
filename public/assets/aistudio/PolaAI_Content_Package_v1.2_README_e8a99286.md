# PolaAI — Content Production Package v1.2

Tanggal: 29 November 2026  |  Status: **Content Curated / Engineering Pending**

Paket untuk satu fase **content injection** di Google AI Studio Build, bukan pengembangan AI generation. 

## Daftar berkas
- `PolaAI_Canonical_Prompt_Catalog_v1.2.json`: data utama berisi 128 Master Prompt, 4 taksonomi, 19 new guide specs, metadata sumber, dan aturan kualitas.
- `PolaAI_Google_AI_Studio_Content_Injection_v1.2.md`: instruksi implementasi agar tetap di codebase GitHub v1.1 dan commit/push satu kali di akhir.
- `PolaAI_Master_Prompt_Catalog_v1.2_Owner_Review.md`: versi lengkap yang dapat dibaca Owner, termasuk seluruh template prompt.
- `PolaAI_Source_to_Canonical_Map_v1.2.json` dan `.md`: pelacakan 155 sumber → 88 keluarga outcome (86 template baru, 2 reuse existing).
- `PolaAI_Content_QA_v1.2.json`: hasil validasi statis pada paket data.

## Langkah
1. Pertahankan aplikasi di Google AI Studio Build.
2. Lampirkan minimal JSON katalog + MD implementation handoff (atau ekstrak berkas dari ZIP), jangan hanya link GitHub.
3. Paste instruksi handoff dan jalankan content injection ke kode existing; tidak perlu redesign.
4. Tunggu DEV DONE+push satu kali setelah targeted QA lulus; kirim SHA ke GPT untuk verifikasi ringan.
5. Owner UAT setelah seluruh konten selesai. Terakhir baru polish layout/komponen.

## Perhatian
- JSON katalog memuat prompt dan metadata kurasi; bukan dataset sample output.
- Contoh eksternal dalam sumber ditulis ulang; tidak ada 155 salinan mentah dari koleksi publik.
- Mencantumkan 128 prompt editorial tidak berarti 128 prompt sudah masuk website sampai coding agent mengonfirmasi commit.
