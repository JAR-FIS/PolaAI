import type { BilingualText, CategoryId } from '../types/playbook';

export interface ContextualReferenceGuidance {
  title: BilingualText;
  body: BilingualText;
  examples: BilingualText;
  note: BilingualText;
}

/**
 * WS-04 — Contextual optional reference attachment guidance for visual, video,
 * poster, thumbnail, and UI/UX categories.
 * Always states honestly that files/screenshots are attached directly in the
 * external AI app (ChatGPT, Gemini, Claude, Google Stitch, v0, etc.) — NEVER uploaded to PolaAI.
 */
export const CONTEXTUAL_REFERENCE_GUIDANCE: Partial<
  Record<CategoryId, ContextualReferenceGuidance>
> = {
  'uiux-design-upgrade': {
    title: {
      id: 'Punya referensi tampilan?',
      en: 'Have a UI reference?',
    },
    body: {
      id: 'Jika kamu memiliki screenshot tampilan saat ini, desain yang ingin di-upgrade, atau contoh antarmuka yang kamu sukai, kamu dapat melampirkannya saat menjalankan prompt di aplikasi AI yang mendukung upload gambar atau file (seperti ChatGPT, Gemini, Claude, Google Stitch, v0, atau Lovable).',
      en: 'If you have screenshots of your current screen, a design you want to upgrade, or interface examples you like, attach them when running this prompt in an AI app that supports image or file uploads (such as ChatGPT, Gemini, Claude, Google Stitch, v0, or Lovable).',
    },
    examples: {
      id: 'Contoh lampiran: screenshot halaman lama, sketsa wireframe, brand guideline, atau referensi tampilan kompetitor.',
      en: 'Example attachments: current screen screenshots, rough wireframe sketches, brand guidelines, or competitor UI references.',
    },
    note: {
      id: 'Opsional — file tidak diunggah di PolaAI, melainkan langsung di aplikasi AI eksternal yang kamu pilih.',
      en: 'Optional — files are not uploaded inside PolaAI; attach them directly inside your chosen external AI tool.',
    },
  },
  'video-motion-graphic': {
    title: {
      id: 'Punya referensi gaya animasi atau aset visual?',
      en: 'Have an animation style reference or visual assets?',
    },
    body: {
      id: 'Kamu bisa melampirkan tangkapan layar gaya animasi, logo brand, palet warna, atau potongan frame referensi saat menjalankan prompt di aplikasi AI eksternal yang mendukung lampiran gambar/video.',
      en: 'You can attach animation style screenshots, brand logos, color palettes, or reference frames when running this prompt in an external AI app that supports image/video uploads.',
    },
    examples: {
      id: 'Contoh lampiran: 2–4 screenshot frame referensi gaya, logo PNG brand, atau ringkasan materi.',
      en: 'Example attachments: 2–4 style reference frames, brand PNG logo, or topic summary.',
    },
    note: {
      id: 'Opsional — lampirkan langsung di aplikasi AI tujuan, bukan di PolaAI.',
      en: 'Optional — attach directly in your target AI app, not in PolaAI.',
    },
  },
  'video-cinematic': {
    title: {
      id: 'Punya referensi suasana atau foto produk/karakter?',
      en: 'Have a mood reference or product/character photo?',
    },
    body: {
      id: 'Untuk menjaga konsistensi pencahayaan, warna film, atau bentuk produk/karakter, kamu dapat melampirkan foto produk atau moodboard saat menjalankan prompt di aplikasi AI yang mendukung gambar referensi.',
      en: 'To keep lighting, film color grading, or product/character appearance consistent, attach product photos or a moodboard inside your external AI tool when supported.',
    },
    examples: {
      id: 'Contoh lampiran: foto produk bersih, foto karakter referensi, atau 1–3 gambar nuansa warna sinematik.',
      en: 'Example attachments: clean product photos, character reference shots, or 1–3 cinematic color mood frames.',
    },
    note: {
      id: 'Opsional — lampiran dilakukan langsung di aplikasi AI eksternal.',
      en: 'Optional — attachments are added directly in your external AI app.',
    },
  },
  'video-affiliate': {
    title: {
      id: 'Punya foto produk atau tangkapan halaman toko?',
      en: 'Have product photos or storefront screenshots?',
    },
    body: {
      id: 'Lampirkan foto produk asli atau tangkapan layar deskripsi/ulasan produk di aplikasi AI eksternal agar naskah hook, keunggulan produk, dan arahan adegan sesuai dengan produk aslinya.',
      en: 'Attach real product photos or product listing screenshots in your external AI tool so hooks, product benefits, and scene directions accurately match the real product.',
    },
    examples: {
      id: 'Contoh lampiran: foto kemasan produk, detail spesifikasi, atau poin ulasan pembeli.',
      en: 'Example attachments: product packaging photos, spec highlights, or customer review points.',
    },
    note: {
      id: 'Opsional — file dilampirkan langsung di aplikasi AI eksternal yang kamu gunakan.',
      en: 'Optional — attach files directly inside the external AI tool you use.',
    },
  },
  'edit-photo': {
    title: {
      id: 'Siapkan foto asli & referensi hasil yang diinginkan',
      en: 'Prepare your original photo & optional style reference',
    },
    body: {
      id: 'Saat menempelkan prompt ini ke aplikasi AI edit foto (seperti ChatGPT, Gemini, atau editor gambar AI lainnya), unggah foto asli beresolusi baik langsung di aplikasi AI tersebut. Jika punya contoh tone warna/cahaya yang diinginkan, kamu juga dapat melampirkannya.',
      en: 'When pasting this prompt into an AI photo editor (such as ChatGPT, Gemini, or another AI image tool), upload your original photo directly inside that AI app. You can also attach an optional lighting or color-tone reference.',
    },
    examples: {
      id: 'Contoh lampiran: foto asli utama (wajib untuk edit foto) + 1 contoh referensi warna/suasana (opsional).',
      en: 'Example attachments: original main photo (needed for photo editing) + 1 optional tone/mood reference.',
    },
    note: {
      id: 'PolaAI tidak mengunggah atau menyimpan fotomu — unggah foto langsung di aplikasi AI tujuan.',
      en: 'PolaAI never uploads or stores your photos — upload them directly inside your target AI app.',
    },
  },
  'upgrade-photo': {
    title: {
      id: 'Siapkan foto sumber untuk ditingkatkan kualitasnya',
      en: 'Prepare the source photo you want to restore or upscale',
    },
    body: {
      id: 'Unggah foto lama, buram, atau beresolusi rendah langsung di aplikasi AI tujuan bersama prompt ini. Jika melakukan pewarnaan (colorize), kamu bisa melampirkan catatan warna asli pakaian atau latar.',
      en: 'Upload your old, blurry, or low-resolution photo directly in your target AI app alongside this prompt. For colorization, adding a note on original clothing or background colors helps accuracy.',
    },
    examples: {
      id: 'Contoh lampiran: foto scan lama, foto produk kurang tajam, atau foto potret yang ingin dipulihkan.',
      en: 'Example attachments: scanned vintage photo, soft product shot, or portrait needing restoration.',
    },
    note: {
      id: 'Foto hanya diunggah di aplikasi AI eksternal pilihanmu, bukan di PolaAI.',
      en: 'Photos are only uploaded inside your chosen external AI tool, never inside PolaAI.',
    },
  },
  'poster-selling': {
    title: {
      id: 'Punya foto produk, logo, atau referensi poster?',
      en: 'Have product photos, a logo, or poster references?',
    },
    body: {
      id: 'Kamu dapat melampirkan foto produk bersih, logo brand, dan contoh gaya poster promosi yang disukai langsung di aplikasi AI eksternal agar komposisi dan identitas brand lebih akurat.',
      en: 'Attach a clean product photo, brand logo, and any poster layout reference directly in your external AI app for sharper composition and brand alignment.',
    },
    examples: {
      id: 'Contoh lampiran: foto produk transparan/studio, logo brand, atau contoh tata letak poster.',
      en: 'Example attachments: studio product photo, brand logo, or layout inspiration poster.',
    },
    note: {
      id: 'Opsional — lampirkan langsung di aplikasi AI eksternal, bukan di PolaAI.',
      en: 'Optional — attach directly inside your external AI app, not in PolaAI.',
    },
  },
  'poster-carousel': {
    title: {
      id: 'Punya referensi gaya slide atau identitas brand?',
      en: 'Have a slide style reference or brand identity?',
    },
    body: {
      id: 'Jika kamu memiliki contoh slide carousel yang rapi atau panduan warna/tipografi brand, lampirkan di aplikasi AI eksternal agar struktur visual dari slide pertama sampai penutup tetap konsisten.',
      en: 'If you have a clean carousel example or brand color/font guide, attach it in your external AI app so every slide stays visually consistent from cover to CTA.',
    },
    examples: {
      id: 'Contoh lampiran: 1–2 contoh slide favorit, logo brand, atau dokumen materi yang ingin dipecah menjadi slide.',
      en: 'Example attachments: 1–2 favorite slide examples, brand logo, or source document to break into slides.',
    },
    note: {
      id: 'Opsional — lampirkan langsung di aplikasi AI eksternal.',
      en: 'Optional — attach directly inside your external AI app.',
    },
  },
  'thumbnail-youtube': {
    title: {
      id: 'Punya foto ekspresi wajah atau referensi thumbnail?',
      en: 'Have a portrait/reaction photo or thumbnail reference?',
    },
    body: {
      id: 'Untuk thumbnail yang kuat dan sesuai gaya channel, kamu bisa melampirkan foto wajah/ekspresi, objek utama video, atau 1–2 contoh thumbnail channel yang ingin dijadikan acuan komposisi di aplikasi AI eksternal.',
      en: 'For high-impact thumbnails aligned with your channel, attach a reaction/subject photo, key video object, or 1–2 composition reference thumbnails in your external AI tool.',
    },
    examples: {
      id: 'Contoh lampiran: foto close-up ekspresi, foto produk/objek utama, atau referensi komposisi teks besar.',
      en: 'Example attachments: close-up reaction photo, main object/product shot, or bold-text layout reference.',
    },
    note: {
      id: 'Opsional — unggah langsung di aplikasi AI eksternal, bukan di PolaAI.',
      en: 'Optional — upload directly in your external AI app, not in PolaAI.',
    },
  },
  'presentasi-umum': {
    title: {
      id: 'Punya dokumen materi atau contoh slide referensi?',
      en: 'Have source material or slide style references?',
    },
    body: {
      id: 'Jika kamu memiliki catatan rapat, laporan PDF/Word, data tabel, atau contoh gaya slide yang disukai, lampirkan langsung di aplikasi AI eksternal (seperti ChatGPT, Gemini, atau Claude) saat menempelkan instruksi ini.',
      en: 'If you have meeting notes, PDF/Word source docs, data tables, or slide style references, attach them directly inside your external AI app (ChatGPT, Gemini, or Claude) when pasting this instruction.',
    },
    examples: {
      id: 'Contoh lampiran: ringkasan materi PDF/Word, data angka aktual, logo organisasi, atau 1–2 tangkapan layar contoh slide favorit.',
      en: 'Example attachments: PDF/Word source notes, real figures, organization logo, or 1–2 favorite slide style screenshots.',
    },
    note: {
      id: 'Opsional — PolaAI tidak memiliki fitur unggah file; lampirkan file langsung di aplikasi AI tujuan.',
      en: 'Optional — PolaAI has no file upload feature; attach files directly inside your chosen AI app.',
    },
  },
  'poster-acara-undangan': {
    title: {
      id: 'Punya logo acara, foto pembicara, atau referensi poster?',
      en: 'Have event logos, speaker photos, or poster references?',
    },
    body: {
      id: 'Kamu dapat melampirkan logo penyelenggara/sponsor, foto pembicara atau lokasi, dan contoh nuansa poster/undangan yang diinginkan langsung di aplikasi AI eksternal atau saat menyusunnya di Canva/Figma.',
      en: 'You can attach organizer/sponsor logos, speaker or venue photos, and example poster/invitation styles directly inside your external AI app or when finalizing in Canva/Figma.',
    },
    examples: {
      id: 'Contoh lampiran: logo PNG transparan, foto narasumber, atau 1–2 contoh referensi gaya undangan/poster.',
      en: 'Example attachments: transparent PNG logos, speaker headshots, or 1–2 invitation/poster style references.',
    },
    note: {
      id: 'Opsional — file tidak diunggah ke PolaAI; lampirkan langsung di aplikasi AI eksternal atau alat desainmu.',
      en: 'Optional — files are never uploaded to PolaAI; attach them directly inside your external AI or design tool.',
    },
  },
};

export function getReferenceGuidanceForCategory(
  subCategoryId?: CategoryId
): ContextualReferenceGuidance | null {
  if (!subCategoryId) return null;
  return CONTEXTUAL_REFERENCE_GUIDANCE[subCategoryId] ?? null;
}
