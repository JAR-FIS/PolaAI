// Auto-generated from PolaAI Canonical Prompt Catalog v1.2 (runtime fields only;
// internal editorial provenance/sourceCoverage stripped from production bundle).
import type {
  CardAccentTone,
  CategoryIconName,
  CategoryId,
  DifficultyLevel,
  EditorialStatus,
  GuideCaution,
  PlaybookPillarId,
  PromptKind,
  PromptVariableDefinition,
  SpecificProfessionRole,
  WorkflowMode,
  WorkflowStep,
} from '../types/playbook';

export interface V12SubCategoryAddition {
  id: CategoryId;
  pillarId: PlaybookPillarId;
  title: string;
  shortTitle: string;
  description: string;
  iconName: CategoryIconName;
  accentTone: CardAccentTone;
  roles: SpecificProfessionRole[];
}

export interface V12NewGuideSpec {
  id: string;
  title: string;
  mode: WorkflowMode;
  intro: string;
  toolStack: string[];
  difficulty: DifficultyLevel;
  estimatedTime: string;
  outcomes: string[];
  cautions: GuideCaution[];
  workflowSteps: WorkflowStep[];
}

export interface V12NewGuideGroup {
  subcategoryId: CategoryId;
  guides: V12NewGuideSpec[];
}

export interface V12PromptEntry {
  id: string;
  title: string;
  intent: string;
  kind: PromptKind;
  template: string;
  variables: PromptVariableDefinition[];
  subcategoryId: CategoryId;
  targetGuideId: string;
  workflowMode: WorkflowMode;
  status: EditorialStatus;
}

export const V12_SUBCATEGORY_ADDITIONS: V12SubCategoryAddition[] = [
  {
    "id": "generasi-gambar-ai",
    "pillarId": "visual-video-audio",
    "title": "Generate Gambar AI & Ilustrasi",
    "shortTitle": "Generate Gambar AI & Ilustrasi",
    "description": "Kumpulan panduan dan Master Prompt untuk generate gambar ai & ilustrasi dengan pendekatan berbasis tujuan pengguna, bukan contoh proyek tetap.",
    "iconName": "Sparkles",
    "accentTone": "iris",
    "roles": [
      "Content Creator",
      "Desain Grafis",
      "Fotografer",
      "Digital Marketing",
      "Owner UMKM & Bisnis"
    ]
  },
  {
    "id": "strategi-bisnis-riset",
    "pillarId": "marketing-konten",
    "title": "Strategi Bisnis & Riset Pasar",
    "shortTitle": "Strategi Bisnis & Riset Pasar",
    "description": "Kumpulan panduan dan Master Prompt untuk strategi bisnis & riset pasar dengan pendekatan berbasis tujuan pengguna, bukan contoh proyek tetap.",
    "iconName": "TrendingUp",
    "accentTone": "lavender",
    "roles": [
      "Owner UMKM & Bisnis",
      "Digital Marketing",
      "Sales & Business Dev",
      "Sosmed Analis"
    ]
  },
  {
    "id": "copywriting-komunikasi",
    "pillarId": "marketing-konten",
    "title": "Copywriting & Komunikasi Bisnis",
    "shortTitle": "Copywriting & Komunikasi Bisnis",
    "description": "Kumpulan panduan dan Master Prompt untuk copywriting & komunikasi bisnis dengan pendekatan berbasis tujuan pengguna, bukan contoh proyek tetap.",
    "iconName": "Megaphone",
    "accentTone": "rose",
    "roles": [
      "Copywriter & Strategist",
      "Digital Marketing",
      "Content Creator",
      "Owner UMKM & Bisnis"
    ]
  },
  {
    "id": "produktivitas-operasional",
    "pillarId": "work-finance-edu",
    "title": "Produktivitas, SOP & Operasional",
    "shortTitle": "Produktivitas, SOP & Operasional",
    "description": "Kumpulan panduan dan Master Prompt untuk produktivitas, sop & operasional dengan pendekatan berbasis tujuan pengguna, bukan contoh proyek tetap.",
    "iconName": "CalendarDays",
    "accentTone": "lilac",
    "roles": [
      "Admin & Operasional",
      "Owner UMKM & Bisnis",
      "Finance",
      "Mahasiswa"
    ]
  }
];

export const V12_NEW_GUIDE_SPECS: V12NewGuideGroup[] = [
  {
    "subcategoryId": "generasi-gambar-ai",
    "guides": [
      {
        "id": "potret-dan-karakter",
        "title": "Potret, Karakter & Komposit AI",
        "mode": "single-agent",
        "intro": "Menyusun prompt untuk gambar baru, potret konseptual, karakter dan komposit berbasis referensi",
        "toolStack": [
          "Gemini / ChatGPT (perencanaan visual)",
          "AI Image Generator (eksekusi)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Menyusun prompt untuk gambar baru, potret konseptual, karakter dan komposit berbasis referensi",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Hasil AI bersifat sintetis, bukan bukti foto atau peristiwa nyata."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Jika memakai wajah, identitas, merek, atau referensi orang lain, pastikan izin dan jangan membuat klaim palsu."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Tentukan jenis output (generate baru / transformasi foto) dan bahan referensi",
            "tool": "Gemini / ChatGPT (perencanaan visual)",
            "description": "Tentukan jenis output (generate baru / transformasi foto) dan bahan referensi. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Isi tujuan visual, subjek, gaya, pencahayaan, rasio dan pembatas",
            "tool": "AI Image Generator (eksekusi)",
            "description": "Isi tujuan visual, subjek, gaya, pencahayaan, rasio dan pembatas. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Salin kickoff dan pilih varian prompt untuk AI generator eksternal",
            "tool": "AI Image Generator (eksekusi)",
            "description": "Salin kickoff dan pilih varian prompt untuk AI generator eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Periksa identitas, anatomi, teks, dan konsistensi sebelum dipublikasikan",
            "tool": "AI Image Generator (eksekusi)",
            "description": "Periksa identitas, anatomi, teks, dan konsistensi sebelum dipublikasikan. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "foto-produk-dan-komersial",
        "title": "Foto Produk, Studio & Mockup AI",
        "mode": "single-agent",
        "intro": "Visual komersial dari produk/aset yang disediakan tanpa mengubah fakta produk",
        "toolStack": [
          "AI Planner",
          "AI Image Generator",
          "Canva / Editor Foto (opsional)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Visual komersial dari produk/aset yang disediakan tanpa mengubah fakta produk",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Hasil AI bersifat sintetis, bukan bukti foto atau peristiwa nyata."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Jika memakai wajah, identitas, merek, atau referensi orang lain, pastikan izin dan jangan membuat klaim palsu."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Unggah foto produk bila ingin menjaga logo/label",
            "tool": "AI Planner",
            "description": "Unggah foto produk bila ingin menjaga logo/label. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih konsep studio, lifestyle, atau mockup",
            "tool": "AI Image Generator",
            "description": "Pilih konsep studio, lifestyle, atau mockup. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Jalankan prompt di generator eksternal",
            "tool": "Canva / Editor Foto (opsional)",
            "description": "Jalankan prompt di generator eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Validasi kemasan, proporsi dan klaim komersial",
            "tool": "Canva / Editor Foto (opsional)",
            "description": "Validasi kemasan, proporsi dan klaim komersial. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "identitas-visual-dan-ilustrasi",
        "title": "Logo Konsep, Maskot & Ilustrasi",
        "mode": "single-agent",
        "intro": "Konsep orisinal visual identitas, poster ilustratif dan cover",
        "toolStack": [
          "AI Planner",
          "Image Generator",
          "Canva / Figma / Editor Vektor"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Konsep orisinal visual identitas, poster ilustratif dan cover",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Hasil AI bersifat sintetis, bukan bukti foto atau peristiwa nyata."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Jika memakai wajah, identitas, merek, atau referensi orang lain, pastikan izin dan jangan membuat klaim palsu."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Tentukan brand, audiens, media pemakaian",
            "tool": "AI Planner",
            "description": "Tentukan brand, audiens, media pemakaian. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih konsep atau style dan rasio",
            "tool": "Image Generator",
            "description": "Pilih konsep atau style dan rasio. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Gunakan prompt gambar lalu finalisasi layout/vektor di editor eksternal",
            "tool": "Canva / Figma / Editor Vektor",
            "description": "Gunakan prompt gambar lalu finalisasi layout/vektor di editor eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Verifikasi orisinalitas, keterbacaan dan lisensi",
            "tool": "Canva / Figma / Editor Vektor",
            "description": "Verifikasi orisinalitas, keterbacaan dan lisensi. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "lingkungan-dan-concept-art",
        "title": "Landscape, Interior & Concept Art",
        "mode": "single-agent",
        "intro": "Generasi lanskap, lingkungan, arsitektur konseptual dan art direction",
        "toolStack": [
          "AI Planner",
          "AI Image Generator"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Generasi lanskap, lingkungan, arsitektur konseptual dan art direction",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Hasil AI bersifat sintetis, bukan bukti foto atau peristiwa nyata."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Jika memakai wajah, identitas, merek, atau referensi orang lain, pastikan izin dan jangan membuat klaim palsu."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Pilih latar, era, suasana dan style",
            "tool": "AI Planner",
            "description": "Pilih latar, era, suasana dan style. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Isi detail material, lighting dan komposisi",
            "tool": "AI Image Generator",
            "description": "Isi detail material, lighting dan komposisi. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Salin prompt ke generator eksternal",
            "tool": "AI Image Generator",
            "description": "Salin prompt ke generator eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Review plausibilitas bentuk dan konsistensi scene",
            "tool": "AI Image Generator",
            "description": "Review plausibilitas bentuk dan konsistensi scene. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "strategi-bisnis-riset",
    "guides": [
      {
        "id": "riset-kompetitor-dan-audiens",
        "title": "Riset Kompetitor, Harga & Audiens",
        "mode": "single-agent",
        "intro": "Riset berbasis sumber untuk memetakan pasar dan pelanggan",
        "toolStack": [
          "Gemini / ChatGPT dengan Web Research",
          "Spreadsheet (opsional)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Riset berbasis sumber untuk memetakan pasar dan pelanggan",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "AI tanpa akses sumber tidak dapat mengklaim harga, tren atau regulasi terbaru."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Mintalah sumber, tanggal dan verifikasi fakta sebelum keputusan bisnis."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Lengkapi konteks bisnis dan wilayah",
            "tool": "Gemini / ChatGPT dengan Web Research",
            "description": "Lengkapi konteks bisnis dan wilayah. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Gunakan AI yang mendukung riset dan verifikasi sumber",
            "tool": "Spreadsheet (opsional)",
            "description": "Gunakan AI yang mendukung riset dan verifikasi sumber. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Minta tabel hasil, tanggal, ketidakpastian, dan bukti",
            "tool": "Spreadsheet (opsional)",
            "description": "Minta tabel hasil, tanggal, ketidakpastian, dan bukti. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Owner validasi data sebelum membuat strategi",
            "tool": "Spreadsheet (opsional)",
            "description": "Owner validasi data sebelum membuat strategi. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "tren-pasar-dan-peluang",
        "title": "Tren Pasar & Peluang Produk",
        "mode": "single-agent",
        "intro": "Analisis tren dengan penanggalan dan pembeda sinyal vs perkiraan",
        "toolStack": [
          "AI dengan Web Research",
          "Sumber publik terkini"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Analisis tren dengan penanggalan dan pembeda sinyal vs perkiraan",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "AI tanpa akses sumber tidak dapat mengklaim harga, tren atau regulasi terbaru."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Mintalah sumber, tanggal dan verifikasi fakta sebelum keputusan bisnis."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Tentukan industri dan rentang waktu",
            "tool": "AI dengan Web Research",
            "description": "Tentukan industri dan rentang waktu. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Kumpulkan sumber terkini yang bisa dirujuk",
            "tool": "Sumber publik terkini",
            "description": "Kumpulkan sumber terkini yang bisa dirujuk. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Saring insight dan opportunity",
            "tool": "Sumber publik terkini",
            "description": "Saring insight dan opportunity. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Validasi dengan pasar atau data internal",
            "tool": "Sumber publik terkini",
            "description": "Validasi dengan pasar atau data internal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "strategi-peluncuran-dan-pertumbuhan",
        "title": "Strategi Peluncuran & Pertumbuhan",
        "mode": "single-agent",
        "intro": "GTM, kampanye, referral dan operasi pertumbuhan yang realistis",
        "toolStack": [
          "AI Planner",
          "Spreadsheet / NotebookLM (opsional)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "GTM, kampanye, referral dan operasi pertumbuhan yang realistis",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "AI tanpa akses sumber tidak dapat mengklaim harga, tren atau regulasi terbaru."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Mintalah sumber, tanggal dan verifikasi fakta sebelum keputusan bisnis."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Diskusikan tujuan dan kapasitas usaha",
            "tool": "AI Planner",
            "description": "Diskusikan tujuan dan kapasitas usaha. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih pola go-to-market/kampanye/referral",
            "tool": "Spreadsheet / NotebookLM (opsional)",
            "description": "Pilih pola go-to-market/kampanye/referral. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Buat rencana KPI, biaya dan milestone",
            "tool": "Spreadsheet / NotebookLM (opsional)",
            "description": "Buat rencana KPI, biaya dan milestone. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Owner evaluasi sumber daya dan risiko",
            "tool": "Spreadsheet / NotebookLM (opsional)",
            "description": "Owner evaluasi sumber daya dan risiko. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "copywriting-komunikasi",
    "guides": [
      {
        "id": "copywriting-marketing",
        "title": "Copywriting, Caption & Deskripsi Produk",
        "mode": "single-agent",
        "intro": "Copy kreatif berlandaskan fakta produk dan tone brand",
        "toolStack": [
          "Gemini / ChatGPT / Claude",
          "Aplikasi publikasi (opsional)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Copy kreatif berlandaskan fakta produk dan tone brand",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Jangan membuat testimoni fiktif atau janji manfaat yang tidak dapat dibuktikan."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Cek fakta harga, diskon, izin materi dan tone brand sebelum publikasi."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Siapkan produk, audiens, bukti keunggulan dan channel",
            "tool": "Gemini / ChatGPT / Claude",
            "description": "Siapkan produk, audiens, bukti keunggulan dan channel. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih varian prompt: caption, judul, email, artikel, hook",
            "tool": "Aplikasi publikasi (opsional)",
            "description": "Pilih varian prompt: caption, judul, email, artikel, hook. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Generate copy lewat AI eksternal",
            "tool": "Aplikasi publikasi (opsional)",
            "description": "Generate copy lewat AI eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Periksa akurasi klaim, gaya dan syarat platform",
            "tool": "Aplikasi publikasi (opsional)",
            "description": "Periksa akurasi klaim, gaya dan syarat platform. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "layanan-pelanggan-dan-email",
        "title": "Balasan Pelanggan, Email & Follow-Up",
        "mode": "single-agent",
        "intro": "Pesan profesional customer care dan komunikasi B2B",
        "toolStack": [
          "Gemini / ChatGPT",
          "Email / WhatsApp (dikirim manual)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Pesan profesional customer care dan komunikasi B2B",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Jangan membuat testimoni fiktif atau janji manfaat yang tidak dapat dibuktikan."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Cek fakta harga, diskon, izin materi dan tone brand sebelum publikasi."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Baca konteks percakapan dan kebijakan bisnis",
            "tool": "Gemini / ChatGPT",
            "description": "Baca konteks percakapan dan kebijakan bisnis. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih varian keluhan, follow-up, invoice atau penawaran",
            "tool": "Email / WhatsApp (dikirim manual)",
            "description": "Pilih varian keluhan, follow-up, invoice atau penawaran. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Salin dan personalisasi prompt",
            "tool": "Email / WhatsApp (dikirim manual)",
            "description": "Salin dan personalisasi prompt. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Review fakta, nominal, janji dan privasi sebelum dikirim",
            "tool": "Email / WhatsApp (dikirim manual)",
            "description": "Review fakta, nominal, janji dan privasi sebelum dikirim. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "produktivitas-operasional",
    "guides": [
      {
        "id": "operasional-sop-dan-hr",
        "title": "SOP, HR & Dokumen Operasional",
        "mode": "single-agent",
        "intro": "Perancangan dokumen kerja bisnis dengan role, risiko dan pengecualian",
        "toolStack": [
          "Gemini / ChatGPT",
          "Dokumen kantor untuk finalisasi"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Perancangan dokumen kerja bisnis dengan role, risiko dan pengecualian",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Jangan memasukkan kredensial atau data pelanggan/karyawan sensitif ke prompt publik."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Untuk kontrak, kepatuhan, dan kebijakan internal, diperlukan final approval pihak berwenang."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Masukkan proses, tim, kondisi dan batasan",
            "tool": "Gemini / ChatGPT",
            "description": "Masukkan proses, tim, kondisi dan batasan. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih SOP/rekrutmen/vendor/kontrak/compliance",
            "tool": "Dokumen kantor untuk finalisasi",
            "description": "Pilih SOP/rekrutmen/vendor/kontrak/compliance. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Minta draft yang dapat diaudit",
            "tool": "Dokumen kantor untuk finalisasi",
            "description": "Minta draft yang dapat diaudit. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Verifikasi kebijakan dan ketentuan hukum relevan",
            "tool": "Dokumen kantor untuk finalisasi",
            "description": "Verifikasi kebijakan dan ketentuan hukum relevan. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      },
      {
        "id": "produktivitas-dan-kegiatan",
        "title": "Produktivitas, Notulen & Optimasi Prompt",
        "mode": "single-agent",
        "intro": "Pekerjaan ringan terstruktur dengan output yang langsung dapat digunakan",
        "toolStack": [
          "Gemini / ChatGPT",
          "Notion / Excel / Docs (opsional)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Pekerjaan ringan terstruktur dengan output yang langsung dapat digunakan",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Jangan memasukkan kredensial atau data pelanggan/karyawan sensitif ke prompt publik."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Untuk kontrak, kepatuhan, dan kebijakan internal, diperlukan final approval pihak berwenang."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Tempel tugas, catatan atau prompt awal",
            "tool": "Gemini / ChatGPT",
            "description": "Tempel tugas, catatan atau prompt awal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Pilih hasil yang diinginkan",
            "tool": "Notion / Excel / Docs (opsional)",
            "description": "Pilih hasil yang diinginkan. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Jalankan prompt di AI eksternal",
            "tool": "Notion / Excel / Docs (opsional)",
            "description": "Jalankan prompt di AI eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Review kesesuaian dan simpan hasil di aplikasi kerja",
            "tool": "Notion / Excel / Docs (opsional)",
            "description": "Review kesesuaian dan simpan hasil di aplikasi kerja. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "thumbnail-youtube",
    "guides": [
      {
        "id": "thumbnail-youtube-berbasis-tujuan",
        "title": "Thumbnail YouTube Berdasarkan Tujuan Video",
        "mode": "single-agent",
        "intro": "Brief creative untuk thumbnail, konsep dan prompt visual",
        "toolStack": [
          "Gemini / ChatGPT (konsep)",
          "AI Image Tool (gambar)",
          "Canva / Figma (tipografi)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Brief creative untuk thumbnail, konsep dan prompt visual",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Thumbnail harus sesuai isi video, bukan clickbait yang menyesatkan."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Gunakan gambar atau wajah orang dengan izin jika diperlukan."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Siapkan judul dan positioning video",
            "tool": "Gemini / ChatGPT (konsep)",
            "description": "Siapkan judul dan positioning video. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Kembangkan tiga konsep thumbnail yang jujur",
            "tool": "AI Image Tool (gambar)",
            "description": "Kembangkan tiga konsep thumbnail yang jujur. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Salin prompt ke AI visual dan finalisasi teks di editor",
            "tool": "Canva / Figma (tipografi)",
            "description": "Salin prompt ke AI visual dan finalisasi teks di editor. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Review keterbacaan di ukuran mobile",
            "tool": "Canva / Figma (tipografi)",
            "description": "Review keterbacaan di ukuran mobile. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "video-affiliate",
    "guides": [
      {
        "id": "video-affiliate-berbasis-produk",
        "title": "Video Affiliate: Planner → Generator → Editor",
        "mode": "multi-role",
        "intro": "Rencana naskah dan storyboard untuk video affiliate; generator eksternal",
        "toolStack": [
          "Agent A: Gemini / ChatGPT / Claude",
          "Agent B: Google Flow atau Video Generator",
          "CapCut (finishing)"
        ],
        "difficulty": "Menengah",
        "estimatedTime": "30–60 menit",
        "outcomes": [
          "Rencana naskah dan storyboard untuk video affiliate; generator eksternal",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Klaim produk dan pengalaman pemakaian harus dapat dibuktikan."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Tampilkan disclosure affiliate/promosi sesuai aturan kanal."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Siapkan brief produk dan bukti",
            "tool": "Owner",
            "description": "Isi keunggulan, materi referensi, platform affiliate, bentuk disclosure, dan CTA.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 2,
            "title": "Buat naskah dan storyboard",
            "tool": "Agent A",
            "description": "Rancang hook, demo, claim-safe benefits, narasi, prompt tiap shot, dan editing notes.",
            "proTip": "Setujui hasil tahap ini sebelum melanjutkan tahap berikutnya."
          },
          {
            "stepNumber": 3,
            "title": "Review fakta dan klaim",
            "tool": "Owner",
            "description": "Setujui storyboard sebelum video generation.",
            "proTip": "Setujui hasil tahap ini sebelum melanjutkan tahap berikutnya."
          },
          {
            "stepNumber": 4,
            "title": "Buat shot video",
            "tool": "Agent B: Video Generator",
            "description": "Jalankan prompt di Google Flow atau tool video yang tersedia dan cek continuity.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 5,
            "title": "Finalisasi dan quality check",
            "tool": "CapCut / editor",
            "description": "Sunting scene, teks, musik, disclosure affiliate, kemudian ekspor ke kanal target.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "chatbot-telegram",
    "guides": [
      {
        "id": "chatbot-telegram-pengembangan",
        "title": "Membangun Chatbot Telegram dengan Multi-Role",
        "mode": "multi-role",
        "intro": "Owner, analyst, coding agent dan deployment aman",
        "toolStack": [
          "Telegram BotFather (pembuatan bot)",
          "Agent A: Gemini / Claude / GPT",
          "Agent B: Coding Agent",
          "Hosting / Runtime (opsional)"
        ],
        "difficulty": "Menengah",
        "estimatedTime": "30–60 menit",
        "outcomes": [
          "Owner, analyst, coding agent dan deployment aman",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Token bot adalah secret; jangan tempel token ke prompt, source publik, atau frontend."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Bot perlu batas akses, kontrol abuse, dan kebijakan retensi data."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Tentukan fungsi bot",
            "tool": "Owner → Agent A",
            "description": "Jelaskan use case, command, role admin, interaksi dan data apa yang boleh disimpan.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 2,
            "title": "Siapkan bot dan token secara aman",
            "tool": "Telegram BotFather",
            "description": "Gunakan BotFather untuk mendaftarkan bot Telegram. Simpan token hanya di secret store, jangan tempel di prompt publik.",
            "proTip": "Setujui hasil tahap ini sebelum melanjutkan tahap berikutnya."
          },
          {
            "stepNumber": 3,
            "title": "Susun PRD, command flow & keamanan",
            "tool": "Agent A",
            "description": "Agent A menyiapkan use case, state, error flow, role access, webhook/polling, logging dan acceptance criteria.",
            "proTip": "Setujui hasil tahap ini sebelum melanjutkan tahap berikutnya."
          },
          {
            "stepNumber": 4,
            "title": "Review dan approval handoff",
            "tool": "Owner",
            "description": "Validasi spesifikasi dan batasan biaya/data sebelum memberi mandat coding.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 5,
            "title": "Implementasi, test, deploy",
            "tool": "Agent B + runtime",
            "description": "Agent B menerima handoff, menjalankan targeted test, set env secret, deploy, dan membuat instruksi operasional.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "google-apps-script-dashboard",
    "guides": [
      {
        "id": "apps-script-dan-dashboard",
        "title": "Google Apps Script & Dashboard Berbasis Sheets",
        "mode": "multi-role",
        "intro": "Otomatisasi spreadsheet dengan Apps Script serta dashboard",
        "toolStack": [
          "Google Sheets",
          "Apps Script",
          "Agent A: Gemini / ChatGPT",
          "Agent B: Coding Agent",
          "Looker Studio / HTML Service / lainnya"
        ],
        "difficulty": "Menengah",
        "estimatedTime": "30–60 menit",
        "outcomes": [
          "Otomatisasi spreadsheet dengan Apps Script serta dashboard",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Spreadsheet tidak otomatis menjadi sistem dengan hak akses yang aman."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Perhatikan kuota Apps Script, kepemilikan dan sharing permissions."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Inventaris skema spreadsheet",
            "tool": "Owner + Google Sheets",
            "description": "Definisikan sheet sumber, header, tipe data, rumus, pengguna, dan KPI yang diinginkan.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 2,
            "title": "Rancang arsitektur dan platform dashboard",
            "tool": "Agent A",
            "description": "Tentukan pemrosesan Apps Script, validasi, trigger, izin, dan pilihan HTML Service/Looker Studio/Sheets berdasar kebutuhan.",
            "proTip": "Setujui hasil tahap ini sebelum melanjutkan tahap berikutnya."
          },
          {
            "stepNumber": 3,
            "title": "Setujui scope dan akses data",
            "tool": "Owner",
            "description": "Konfirmasi batas data sensitif, pemegang izin, dan batas kuota.",
            "proTip": "Setujui hasil tahap ini sebelum melanjutkan tahap berikutnya."
          },
          {
            "stepNumber": 4,
            "title": "Buat script dan deploy",
            "tool": "Agent B + Apps Script",
            "description": "Agent B implementasi, parameterisasi konfigurasi, uji error/concurrency, dan deployment dashboard jika relevan.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "deployment-hosting",
    "guides": [
      {
        "id": "hosting-web-statis",
        "title": "Deploy Website di Vercel atau Netlify",
        "mode": "multi-tool",
        "intro": "Panduan deployment statis dengan subdomain platform bawaan",
        "toolStack": [
          "GitHub",
          "Vercel / Netlify",
          "Browser untuk smoke test"
        ],
        "difficulty": "Menengah",
        "estimatedTime": "30–60 menit",
        "outcomes": [
          "Panduan deployment statis dengan subdomain platform bawaan",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Harga, kuota gratis, dan antarmuka layanan dapat berubah."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Jangan menaruh secret di client-side env atau repo; uji halaman refresh/SPA routing."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Periksa repo dan build lokal",
            "tool": "Repository",
            "description": "Pastikan source build berhasil dan tidak menyertakan credential atau file sensitif.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 2,
            "title": "Hubungkan repository dan konfigurasi project",
            "tool": "Vercel / Netlify",
            "description": "Import repository, set branch, build command, output directory, dan environment variables sesuai jenis aplikasi.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 3,
            "title": "Jalankan deployment dan cek URL bawaan",
            "tool": "Vercel / Netlify",
            "description": "Gunakan subdomain platform yang tersedia, tanpa menjanjikan nama atau kuota tertentu.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 4,
            "title": "Smoke-test dan catat rollback",
            "tool": "Browser / QA",
            "description": "Uji home, deep link, refresh SPA/hash routing, mobile, serta kesalahan 404.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "dokumen-legal-kebijakan",
    "guides": [
      {
        "id": "draft-privacy-policy",
        "title": "Draft Privacy Policy & Terms of Use",
        "mode": "single-agent",
        "intro": "Draft berbasis praktik data sistem yang benar-benar ada",
        "toolStack": [
          "PRD / Data Flow Aktual",
          "Gemini / ChatGPT / Claude",
          "Review profesional hukum"
        ],
        "difficulty": "Menengah",
        "estimatedTime": "30–60 menit",
        "outcomes": [
          "Draft berbasis praktik data sistem yang benar-benar ada",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Draft kebijakan harus sesuai praktik pengumpulan dan penghapusan data yang benar-benar terimplementasi."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Finalisasi legal memerlukan peninjauan yurisdiksi dan regulasi terbaru."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Kumpulkan praktik pengolahan data aktual",
            "tool": "Owner + dokumen sistem",
            "description": "Daftar data, tujuan, vendor, cookie, log, periode retensi, penghapusan akun, kontak dan yurisdiksi.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 2,
            "title": "Susun draft kebijakan",
            "tool": "AI planner",
            "description": "Minta Privacy Policy, Terms of Use, dan daftar klaim kebijakan yang masih perlu pembuktian.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 3,
            "title": "Cek kesesuaian dokumen dan implementasi",
            "tool": "Owner / legal reviewer",
            "description": "Pastikan kebijakan tidak menjanjikan fitur data control yang belum ada; review sesuai aturan hukum terbaru.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 4,
            "title": "Publikasikan hanya setelah approval",
            "tool": "Publisher",
            "description": "Versi, tanggal efektif, tautan dan proses perubahan kebijakan dipastikan jelas.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "upgrade-photo",
    "guides": [
      {
        "id": "restorasi-dan-colorize-foto",
        "title": "Restorasi, Upscale & Colorize Foto",
        "mode": "single-agent",
        "intro": "Perbaikan foto lama, kerusakan visual dan pewarnaan berbasis referensi tanpa mengarang detail sejarah",
        "toolStack": [
          "Gemini / ChatGPT (prompt planning)",
          "AI Photo Editor (edit berdasarkan foto unggahan)"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Perbaikan foto lama, kerusakan visual dan pewarnaan berbasis referensi tanpa mengarang detail sejarah",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "AI dapat mengarang detail yang tidak terlihat pada foto sumber, terutama wajah, tulisan dan objek."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Pewarnaan foto historis adalah interpretasi jika warna asli tidak diketahui; simpan file sumber."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Siapkan foto asli dan catat kerusakan",
            "tool": "Gemini / ChatGPT (prompt planning)",
            "description": "Siapkan foto asli dan catat kerusakan. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 2,
            "title": "Tentukan preservasi, colorize, atau upscale, dan batas perubahan",
            "tool": "AI Photo Editor (edit berdasarkan foto unggahan)",
            "description": "Tentukan preservasi, colorize, atau upscale, dan batas perubahan. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 3,
            "title": "Jalankan Master Prompt di editor gambar AI eksternal",
            "tool": "AI Photo Editor (edit berdasarkan foto unggahan)",
            "description": "Jalankan Master Prompt di editor gambar AI eksternal. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          },
          {
            "stepNumber": 4,
            "title": "Review artefak, identitas dan area yang direkonstruksi tidak pasti",
            "tool": "AI Photo Editor (edit berdasarkan foto unggahan)",
            "description": "Review artefak, identitas dan area yang direkonstruksi tidak pasti. Catat keluaran tahap ini dan lanjutkan setelah hasilnya sesuai kebutuhan Anda.",
            "proTip": "Jaga data contoh sebagai opsi; jangan mengunci nama bisnis/produk proyek pengguna."
          }
        ]
      }
    ]
  },
  {
    "subcategoryId": "video-motion-graphic",
    "guides": [
      {
        "id": "intro-logo-dari-gambar-statis",
        "title": "Logo Statis Menjadi Video Intro Animasi",
        "mode": "multi-role",
        "intro": "Storyboard Agent A dan eksekusi video AI eksternal",
        "toolStack": [
          "AI Planner",
          "Google Flow / Video Generator",
          "CapCut / Editor Video"
        ],
        "difficulty": "Pemula",
        "estimatedTime": "15–30 menit",
        "outcomes": [
          "Storyboard Agent A dan eksekusi video AI eksternal",
          "Master Prompt kickoff siap disalin",
          "Workflow tool yang bisa dilanjutkan pengguna di AI eksternal"
        ],
        "cautions": [
          {
            "category": "batasan-ai",
            "title": "Batasan hasil AI",
            "detail": "Hak penggunaan logo, musik dan aset harus jelas."
          },
          {
            "category": "jebakan-umum",
            "title": "Hal yang harus diperiksa",
            "detail": "Jangan mengubah teks logo, proporsi, atau identitas visual tanpa izin Owner."
          }
        ],
        "workflowSteps": [
          {
            "stepNumber": 1,
            "title": "Siapkan logo resmi dan identitas brand",
            "tool": "Owner",
            "description": "Gunakan file logo dengan izin, background transparan jika ada, serta rasio/durasi target.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 2,
            "title": "Susun storyboard dan prompt animasi",
            "tool": "Agent A",
            "description": "Tentukan gerak, transisi, lightning, audio, safe areas dan aturan preserve logo.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 3,
            "title": "Review storyboard",
            "tool": "Owner",
            "description": "Pastikan identitas logo tidak distorsi, dan tema sesuai brand.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 4,
            "title": "Eksekusi prompt animasi",
            "tool": "Google Flow atau tool video",
            "description": "Lakukan uji shot pendek, periksa distorsi teks dan artefak.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          },
          {
            "stepNumber": 5,
            "title": "Finalisasi video intro",
            "tool": "CapCut / editor",
            "description": "Tambahkan sound logo bila ada hak pakai dan ekspor ukuran sesuai target.",
            "proTip": "Jangan menyalin credential atau data sensitif ke prompt publik."
          }
        ]
      }
    ]
  }
];

export const V12_PROMPTS: V12PromptEntry[] = [
  {
    "id": "mp12-riset-harga",
    "title": "Riset harga kompetitor terverifikasi",
    "intent": "Petakan harga publik pesaing, posisi nilai, batasan penawaran, dan implikasi pricing; riset kompetitor bukan rumus HPP",
    "kind": "supplementary",
    "template": "Bertindak sebagai Market Intelligence & Pricing Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nPetakan harga publik pesaing, posisi nilai, batasan penawaran, dan implikasi pricing; riset kompetitor bukan rumus HPP.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Wilayah Pasar: [Wilayah Pasar]\n- Daftar Kompetitor: [Daftar Kompetitor]\n- Periode Riset: [Periode Riset]\n\nOUTPUT YANG HARUS DIBERIKAN\nTabel kompetitor, URL/sumber dan tanggal, gap data, positioning rekomendasi, checklist validasi.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\n- Jangan memilih otomatis lima kompetitor tertentu atau menjadikan angka dari iklan lama sebagai tarif aktif.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Wilayah Pasar",
        "label": "Wilayah Pasar",
        "required": true
      },
      {
        "name": "Daftar Kompetitor",
        "label": "Daftar Kompetitor",
        "required": true
      },
      {
        "name": "Periode Riset",
        "label": "Periode Riset",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "riset-kompetitor-dan-audiens",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-creative-pitch-research",
    "title": "Deep research untuk creative pitch",
    "intent": "Temukan tantangan pasar yang relevan untuk menguatkan arah presentasi, bukan menyatakan dugaan sebagai fakta",
    "kind": "supplementary",
    "template": "Bertindak sebagai Creative Strategist & Business Intelligence Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTemukan tantangan pasar yang relevan untuk menguatkan arah presentasi, bukan menyatakan dugaan sebagai fakta.\n\nINPUT PENGGUNA\n- Brief Perusahaan: [Brief Perusahaan]\n- Tujuan Pitch: [Tujuan Pitch]\n- Periode Riset: [Periode Riset]\n- Pasar atau Industri: [Pasar atau Industri]\n\nOUTPUT YANG HARUS DIBERIKAN\nTopik kritis, bukti dan sumber terkini, dampak pada strategi kreatif, outline deck.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Brief Perusahaan",
        "label": "Brief Perusahaan",
        "required": true
      },
      {
        "name": "Tujuan Pitch",
        "label": "Tujuan Pitch",
        "required": true
      },
      {
        "name": "Periode Riset",
        "label": "Periode Riset",
        "required": true
      },
      {
        "name": "Pasar atau Industri",
        "label": "Pasar atau Industri",
        "required": true
      }
    ],
    "subcategoryId": "presentasi-pitching",
    "targetGuideId": "pitch-deck-investor-10-slide",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-tren-pasar",
    "title": "Pantau tren produk dan industri",
    "intent": "Identifikasi tren, sinyal permintaan, dan risiko tanpa mengasumsikan bahwa tren akan terus tumbuh",
    "kind": "kickoff",
    "template": "Bertindak sebagai Industry Trend Researcher. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nIdentifikasi tren, sinyal permintaan, dan risiko tanpa mengasumsikan bahwa tren akan terus tumbuh.\n\nINPUT PENGGUNA\n- Industri: [Industri]\n- Pasar: [Pasar]\n- Periode Analisis: [Periode Analisis]\n- Platform Prioritas: [Platform Prioritas]\n\nOUTPUT YANG HARUS DIBERIKAN\nTabel tren, sumber bertanggal, sinyal vs spekulasi, implikasi pada produk/konten.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Industri",
        "label": "Industri",
        "required": true
      },
      {
        "name": "Pasar",
        "label": "Pasar",
        "required": true
      },
      {
        "name": "Periode Analisis",
        "label": "Periode Analisis",
        "required": true
      },
      {
        "name": "Platform Prioritas",
        "label": "Platform Prioritas",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "tren-pasar-dan-peluang",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-riset-kompetitor",
    "title": "Competitive landscape & gap analysis",
    "intent": "Bandingkan pesaing dari proposisi nilai, pemasaran, fitur dan positioning secara terverifikasi",
    "kind": "kickoff",
    "template": "Bertindak sebagai Competitive Intelligence Consultant. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nBandingkan pesaing dari proposisi nilai, pemasaran, fitur dan positioning secara terverifikasi.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Pasar Target: [Pasar Target]\n- Daftar Pesaing: [Daftar Pesaing]\n- Kriteria Perbandingan: [Kriteria Perbandingan]\n\nOUTPUT YANG HARUS DIBERIKAN\nCompetitive matrix, SWOT berdasarkan bukti, tiga celah pasar, ketidakpastian data.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Pasar Target",
        "label": "Pasar Target",
        "required": true
      },
      {
        "name": "Daftar Pesaing",
        "label": "Daftar Pesaing",
        "required": true
      },
      {
        "name": "Kriteria Perbandingan",
        "label": "Kriteria Perbandingan",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "riset-kompetitor-dan-audiens",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-customer-insight",
    "title": "Segmentasi audiens dan customer insight",
    "intent": "Buat segmen pelanggan dan jobs-to-be-done; bila ekspor lintas negara relevan, bedakan tiap wilayah",
    "kind": "supplementary",
    "template": "Bertindak sebagai Customer Research Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat segmen pelanggan dan jobs-to-be-done; bila ekspor lintas negara relevan, bedakan tiap wilayah.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Wilayah: [Wilayah]\n- Target Konsumen: [Target Konsumen]\n- Sumber Data: [Sumber Data]\n\nOUTPUT YANG HARUS DIBERIKAN\nTiga segmen, pain points, motivasi, buying triggers, hipotesis yang perlu diuji.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Wilayah",
        "label": "Wilayah",
        "required": true
      },
      {
        "name": "Target Konsumen",
        "label": "Target Konsumen",
        "required": true
      },
      {
        "name": "Sumber Data",
        "label": "Sumber Data",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "riset-kompetitor-dan-audiens",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-gtm",
    "title": "Strategi go-to-market bertahap",
    "intent": "Susun tahap persiapan, peluncuran dan penguatan pascapeluncuran dengan dependency realistis",
    "kind": "kickoff",
    "template": "Bertindak sebagai Go-to-Market Strategist. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nSusun tahap persiapan, peluncuran dan penguatan pascapeluncuran dengan dependency realistis.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Target Pasar: [Target Pasar]\n- Batas Anggaran: [Batas Anggaran]\n- Periode Peluncuran: [Periode Peluncuran]\n\nOUTPUT YANG HARUS DIBERIKAN\nMilestone, owner/PIC, kanal, KPI, risiko, prioritas 30/60/90 hari.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Target Pasar",
        "label": "Target Pasar",
        "required": true
      },
      {
        "name": "Batas Anggaran",
        "label": "Batas Anggaran",
        "required": true
      },
      {
        "name": "Periode Peluncuran",
        "label": "Periode Peluncuran",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-kampanye",
    "title": "Rencana kampanye marketing multi-kanal",
    "intent": "Bangun kampanye dengan alokasi biaya dan pesan berbeda per funnel, tanpa klaim guaranteed conversion",
    "kind": "supplementary",
    "template": "Bertindak sebagai Integrated Campaign Planner. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBangun kampanye dengan alokasi biaya dan pesan berbeda per funnel, tanpa klaim guaranteed conversion.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Audiens: [Audiens]\n- Total Anggaran: [Total Anggaran]\n- Durasi: [Durasi]\n- Kanal: [Kanal]\n\nOUTPUT YANG HARUS DIBERIKAN\nCampaign brief, kalender, total budget terjumlah, KPI dan evaluasi.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Total Anggaran",
        "label": "Total Anggaran",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "Kanal",
        "label": "Kanal",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-peluang-ai-bisnis",
    "title": "Peluang penerapan AI untuk bisnis",
    "intent": "Prioritaskan use case AI berdasarkan masalah, data, biaya, risiko, dan kesiapan organisasi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Business Process & AI Adoption Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nPrioritaskan use case AI berdasarkan masalah, data, biaya, risiko, dan kesiapan organisasi.\n\nINPUT PENGGUNA\n- Jenis Usaha: [Jenis Usaha]\n- Proses Saat Ini: [Proses Saat Ini]\n- Masalah Operasional: [Masalah Operasional]\n- Kapasitas Tim: [Kapasitas Tim]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrioritas use case, estimasi kompleksitas non-fiktif, quick wins, rencana pilot.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Proses Saat Ini",
        "label": "Proses Saat Ini",
        "required": true
      },
      {
        "name": "Masalah Operasional",
        "label": "Masalah Operasional",
        "required": true
      },
      {
        "name": "Kapasitas Tim",
        "label": "Kapasitas Tim",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-simulasi-investor",
    "title": "Simulasi tanya jawab investor",
    "intent": "Lakukan sesi Q&A kritis satu pertanyaan per giliran dengan feedback konkret dan tradeoff",
    "kind": "supplementary",
    "template": "Bertindak sebagai Investor Due Diligence Reviewer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nLakukan sesi Q&A kritis satu pertanyaan per giliran dengan feedback konkret dan tradeoff.\n\nINPUT PENGGUNA\n- Business Brief: [Business Brief]\n- Target Pendanaan: [Target Pendanaan]\n- Tahap Perusahaan: [Tahap Perusahaan]\n- Klaim Kunci: [Klaim Kunci]\n\nOUTPUT YANG HARUS DIBERIKAN\nUrutan pertanyaan, evaluasi jawaban, area bukti kurang, saran revisi.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Business Brief",
        "label": "Business Brief",
        "required": true
      },
      {
        "name": "Target Pendanaan",
        "label": "Target Pendanaan",
        "required": true
      },
      {
        "name": "Tahap Perusahaan",
        "label": "Tahap Perusahaan",
        "required": true
      },
      {
        "name": "Klaim Kunci",
        "label": "Klaim Kunci",
        "required": true
      }
    ],
    "subcategoryId": "presentasi-pitching",
    "targetGuideId": "pitch-deck-investor-10-slide",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-deck-dokumen",
    "title": "Dokumen bisnis menjadi struktur deck",
    "intent": "Terjemahkan dokumen yang diunggah menjadi narasi dan outline deck tanpa mengarang metrik",
    "kind": "supplementary",
    "template": "Bertindak sebagai Pitch Deck Content Architect. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTerjemahkan dokumen yang diunggah menjadi narasi dan outline deck tanpa mengarang metrik.\n\nINPUT PENGGUNA\n- Dokumen Sumber: [Dokumen Sumber]\n- Audiens Presentasi: [Audiens Presentasi]\n- Tujuan Presentasi: [Tujuan Presentasi]\n- Jumlah Slide: [Jumlah Slide]\n\nOUTPUT YANG HARUS DIBERIKAN\nSlide-by-slide outline, key message, bukti, catatan visual, open questions.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Dokumen Sumber",
        "label": "Dokumen Sumber",
        "required": true
      },
      {
        "name": "Audiens Presentasi",
        "label": "Audiens Presentasi",
        "required": true
      },
      {
        "name": "Tujuan Presentasi",
        "label": "Tujuan Presentasi",
        "required": true
      },
      {
        "name": "Jumlah Slide",
        "label": "Jumlah Slide",
        "required": true
      }
    ],
    "subcategoryId": "presentasi-pitching",
    "targetGuideId": "pitch-deck-investor-10-slide",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-program-referral",
    "title": "Program referral dan retensi",
    "intent": "Rancang program rujukan yang ekonomis dan mengurangi abuse, bukan sekadar diskon",
    "kind": "supplementary",
    "template": "Bertindak sebagai Customer Retention Strategist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang program rujukan yang ekonomis dan mengurangi abuse, bukan sekadar diskon.\n\nINPUT PENGGUNA\n- Jenis Bisnis: [Jenis Bisnis]\n- Pelanggan Sasaran: [Pelanggan Sasaran]\n- Masalah Retensi: [Masalah Retensi]\n- Batas Insentif: [Batas Insentif]\n\nOUTPUT YANG HARUS DIBERIKAN\nAlternatif mekanisme, unit economics, fraud safeguards, rencana uji, template pesan.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Bisnis",
        "label": "Jenis Bisnis",
        "required": true
      },
      {
        "name": "Pelanggan Sasaran",
        "label": "Pelanggan Sasaran",
        "required": true
      },
      {
        "name": "Masalah Retensi",
        "label": "Masalah Retensi",
        "required": true
      },
      {
        "name": "Batas Insentif",
        "label": "Batas Insentif",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-ide-bisnis",
    "title": "Validasi ide bisnis digital",
    "intent": "Uji ide bisnis melalui desirability, feasibility, dan viability sebelum memberi rekomendasi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Business Discovery & Validation Advisor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nUji ide bisnis melalui desirability, feasibility, dan viability sebelum memberi rekomendasi.\n\nINPUT PENGGUNA\n- Keahlian Pemilik: [Keahlian Pemilik]\n- Batas Modal: [Batas Modal]\n- Pasar Sasaran: [Pasar Sasaran]\n- Waktu Tersedia: [Waktu Tersedia]\n\nOUTPUT YANG HARUS DIBERIKAN\nAlternatif ide, scoring kriteria, risiko utama, eksperimen validasi paling murah.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Keahlian Pemilik",
        "label": "Keahlian Pemilik",
        "required": true
      },
      {
        "name": "Batas Modal",
        "label": "Batas Modal",
        "required": true
      },
      {
        "name": "Pasar Sasaran",
        "label": "Pasar Sasaran",
        "required": true
      },
      {
        "name": "Waktu Tersedia",
        "label": "Waktu Tersedia",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-strategi-sosmed",
    "title": "Strategi kanal media sosial",
    "intent": "Rancang pilar konten dan alur funnel yang terhubung dengan tujuan bisnis",
    "kind": "supplementary",
    "template": "Bertindak sebagai Social Media Growth Strategist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang pilar konten dan alur funnel yang terhubung dengan tujuan bisnis.\n\nINPUT PENGGUNA\n- Brand/Produk: [Brand/Produk]\n- Audiens: [Audiens]\n- Platform: [Platform]\n- Tujuan Bisnis: [Tujuan Bisnis]\n- Data Kinerja: [Data Kinerja]\n\nOUTPUT YANG HARUS DIBERIKAN\nPersona, channel role, editorial pillars, cadence, KPI, asumsi eksplisit.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Brand/Produk",
        "label": "Brand/Produk",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Tujuan Bisnis",
        "label": "Tujuan Bisnis",
        "required": true
      },
      {
        "name": "Data Kinerja",
        "label": "Data Kinerja",
        "required": true
      }
    ],
    "subcategoryId": "bank-content",
    "targetGuideId": "kalender-konten-30-hari",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-stress-test",
    "title": "Stress test P&L dan profitabilitas",
    "intent": "Hitung sensitivitas laba terhadap perubahan penjualan dan struktur biaya dengan asumsi transparan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Financial Planning Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nHitung sensitivitas laba terhadap perubahan penjualan dan struktur biaya dengan asumsi transparan.\n\nINPUT PENGGUNA\n- Laporan P&L: [Laporan P&L]\n- Periode: [Periode]\n- Skenario Penjualan: [Skenario Penjualan]\n- Skenario Biaya: [Skenario Biaya]\n\nOUTPUT YANG HARUS DIBERIKAN\nTabel baseline vs skenario, formula, batas ketidakpastian, langkah mitigasi.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Laporan P&L",
        "label": "Laporan P&L",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Skenario Penjualan",
        "label": "Skenario Penjualan",
        "required": true
      },
      {
        "name": "Skenario Biaya",
        "label": "Skenario Biaya",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "proyeksi-arus-kas-bep",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-glosarium-finance",
    "title": "Penjelasan istilah keuangan untuk pemula",
    "intent": "Jelaskan arti dan rumus metrik dasar dengan kasus usaha pengguna",
    "kind": "supplementary",
    "template": "Bertindak sebagai Finance Education Mentor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nJelaskan arti dan rumus metrik dasar dengan kasus usaha pengguna.\n\nINPUT PENGGUNA\n- Jenis Usaha: [Jenis Usaha]\n- Istilah Keuangan: [Istilah Keuangan]\n- Contoh Nilai: [Contoh Nilai]\n- Tingkat Pengetahuan: [Tingkat Pengetahuan]\n\nOUTPUT YANG HARUS DIBERIKAN\nDefinisi sederhana, rumus, ilustrasi angka berlabel simulasi, kesalahan umum.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Istilah Keuangan",
        "label": "Istilah Keuangan",
        "required": true
      },
      {
        "name": "Contoh Nilai",
        "label": "Contoh Nilai",
        "required": true
      },
      {
        "name": "Tingkat Pengetahuan",
        "label": "Tingkat Pengetahuan",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-tren-penjualan",
    "title": "Deteksi pola dan anomali penjualan",
    "intent": "Hitung tren, seasonality, anomali dan kemungkinan pemicu berdasarkan data, bukan hubungan sebab-akibat yang belum teruji",
    "kind": "supplementary",
    "template": "Bertindak sebagai Sales Data Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nHitung tren, seasonality, anomali dan kemungkinan pemicu berdasarkan data, bukan hubungan sebab-akibat yang belum teruji.\n\nINPUT PENGGUNA\n- Data Penjualan: [Data Penjualan]\n- Rentang Waktu: [Rentang Waktu]\n- Metrik Penjualan: [Metrik Penjualan]\n- Konteks Promosi: [Konteks Promosi]\n\nOUTPUT YANG HARUS DIBERIKAN\nRingkasan tren, top periods, anomali, rekomendasi, rumus/kalkulasi.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Data Penjualan",
        "label": "Data Penjualan",
        "required": true
      },
      {
        "name": "Rentang Waktu",
        "label": "Rentang Waktu",
        "required": true
      },
      {
        "name": "Metrik Penjualan",
        "label": "Metrik Penjualan",
        "required": true
      },
      {
        "name": "Konteks Promosi",
        "label": "Konteks Promosi",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-matriks-risiko",
    "title": "Matriks risiko usaha yang actionable",
    "intent": "Susun risiko operasional, komersial dan eksternal dengan mitigasi yang dapat dimiliki",
    "kind": "supplementary",
    "template": "Bertindak sebagai Enterprise Risk Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSusun risiko operasional, komersial dan eksternal dengan mitigasi yang dapat dimiliki.\n\nINPUT PENGGUNA\n- Jenis Usaha: [Jenis Usaha]\n- Wilayah: [Wilayah]\n- Tahap Usaha: [Tahap Usaha]\n- Kendala Utama: [Kendala Utama]\n\nOUTPUT YANG HARUS DIBERIKAN\nRisk register: risiko, kemungkinan, dampak, mitigasi, PIC, indikator pemicu.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Wilayah",
        "label": "Wilayah",
        "required": true
      },
      {
        "name": "Tahap Usaha",
        "label": "Tahap Usaha",
        "required": true
      },
      {
        "name": "Kendala Utama",
        "label": "Kendala Utama",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-efisiensi-biaya",
    "title": "Peluang efisiensi biaya tanpa menurunkan mutu",
    "intent": "Tinjau cost drivers dan peluang efisiensi berbasis bukti pengeluaran; hindari angka savings fiktif",
    "kind": "supplementary",
    "template": "Bertindak sebagai Cost Optimization Advisor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTinjau cost drivers dan peluang efisiensi berbasis bukti pengeluaran; hindari angka savings fiktif.\n\nINPUT PENGGUNA\n- Daftar Biaya: [Daftar Biaya]\n- Model Bisnis: [Model Bisnis]\n- Batasan Mutu: [Batasan Mutu]\n- Target Efisiensi: [Target Efisiensi]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrioritas, estimasi berbasis input, risiko penurunan kualitas, langkah implementasi.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Daftar Biaya",
        "label": "Daftar Biaya",
        "required": true
      },
      {
        "name": "Model Bisnis",
        "label": "Model Bisnis",
        "required": true
      },
      {
        "name": "Batasan Mutu",
        "label": "Batasan Mutu",
        "required": true
      },
      {
        "name": "Target Efisiensi",
        "label": "Target Efisiensi",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-kpi-finansial",
    "title": "Desain KPI finansial dan rumus dashboard",
    "intent": "Pilih indikator finansial yang dapat dihitung, bedakan definisi laba, kas dan revenue",
    "kind": "supplementary",
    "template": "Bertindak sebagai Finance KPI Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nPilih indikator finansial yang dapat dihitung, bedakan definisi laba, kas dan revenue.\n\nINPUT PENGGUNA\n- Jenis Usaha: [Jenis Usaha]\n- Model Pendapatan: [Model Pendapatan]\n- Data Tersedia: [Data Tersedia]\n- Periode Pelaporan: [Periode Pelaporan]\n\nOUTPUT YANG HARUS DIBERIKAN\nKPI dictionary: formula, sumber data, frekuensi, owner, batas interpretasi.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Model Pendapatan",
        "label": "Model Pendapatan",
        "required": true
      },
      {
        "name": "Data Tersedia",
        "label": "Data Tersedia",
        "required": true
      },
      {
        "name": "Periode Pelaporan",
        "label": "Periode Pelaporan",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-forecast-finance",
    "title": "Forecast pendapatan tiga skenario",
    "intent": "Modelkan skenario optimistis, dasar, pesimistis dengan driver yang transparan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Financial Forecast Modeler. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nModelkan skenario optimistis, dasar, pesimistis dengan driver yang transparan.\n\nINPUT PENGGUNA\n- Data Historis: [Data Historis]\n- Periode Proyeksi: [Periode Proyeksi]\n- Variabel Bisnis: [Variabel Bisnis]\n- Asumsi Utama: [Asumsi Utama]\n\nOUTPUT YANG HARUS DIBERIKAN\nTabel skenario, formula, sensitivitas, daftar asumsi, keputusan yang bergantung pada data.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Data Historis",
        "label": "Data Historis",
        "required": true
      },
      {
        "name": "Periode Proyeksi",
        "label": "Periode Proyeksi",
        "required": true
      },
      {
        "name": "Variabel Bisnis",
        "label": "Variabel Bisnis",
        "required": true
      },
      {
        "name": "Asumsi Utama",
        "label": "Asumsi Utama",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "proyeksi-arus-kas-bep",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-sop-operasional",
    "title": "Standard operating procedure berbasis proses",
    "intent": "Uraikan SOP operasional dengan kontrol dan serah terima yang dapat dipraktikkan",
    "kind": "kickoff",
    "template": "Bertindak sebagai Operations Process Designer. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nUraikan SOP operasional dengan kontrol dan serah terima yang dapat dipraktikkan.\n\nINPUT PENGGUNA\n- Proses Bisnis: [Proses Bisnis]\n- Stakeholder/PIC: [Stakeholder/PIC]\n- Pengecualian: [Pengecualian]\n- Alat Kerja: [Alat Kerja]\n\nOUTPUT YANG HARUS DIBERIKAN\nTujuan, cakupan, prasyarat, langkah/checklist, eskalasi, bukti kerja, versi dokumen.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Proses Bisnis",
        "label": "Proses Bisnis",
        "required": true
      },
      {
        "name": "Stakeholder/PIC",
        "label": "Stakeholder/PIC",
        "required": true
      },
      {
        "name": "Pengecualian",
        "label": "Pengecualian",
        "required": true
      },
      {
        "name": "Alat Kerja",
        "label": "Alat Kerja",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "operasional-sop-dan-hr",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-review-kontrak",
    "title": "Ringkasan dan risiko kontrak",
    "intent": "Sorot klausul komersial, kewajiban, risiko yang tidak jelas dan bukti dalam kontrak",
    "kind": "supplementary",
    "template": "Bertindak sebagai Contract Review Assistant. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSorot klausul komersial, kewajiban, risiko yang tidak jelas dan bukti dalam kontrak.\n\nINPUT PENGGUNA\n- Dokumen Kontrak: [Dokumen Kontrak]\n- Pihak Terkait: [Pihak Terkait]\n- Tujuan Perjanjian: [Tujuan Perjanjian]\n- Yurisdiksi: [Yurisdiksi]\n\nOUTPUT YANG HARUS DIBERIKAN\nRingkasan, matriks kewajiban, risiko, pertanyaan untuk penasihat hukum.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\n- Ini bukan opini hukum final; rujuk klausul sumber secara akurat dan tandai konteks yang tidak ada.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Dokumen Kontrak",
        "label": "Dokumen Kontrak",
        "required": true
      },
      {
        "name": "Pihak Terkait",
        "label": "Pihak Terkait",
        "required": true
      },
      {
        "name": "Tujuan Perjanjian",
        "label": "Tujuan Perjanjian",
        "required": true
      },
      {
        "name": "Yurisdiksi",
        "label": "Yurisdiksi",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "operasional-sop-dan-hr",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-rekrutmen",
    "title": "Job description & pertanyaan interview",
    "intent": "Susun job description dan pertanyaan interview yang menilai kemampuan terkait pekerjaan, tidak menggunakan bias diskriminatif",
    "kind": "supplementary",
    "template": "Bertindak sebagai Talent Acquisition Specialist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSusun job description dan pertanyaan interview yang menilai kemampuan terkait pekerjaan, tidak menggunakan bias diskriminatif.\n\nINPUT PENGGUNA\n- Nama Posisi: [Nama Posisi]\n- Tanggung Jawab: [Tanggung Jawab]\n- Kompetensi Wajib: [Kompetensi Wajib]\n- Level Senioritas: [Level Senioritas]\n\nOUTPUT YANG HARUS DIBERIKAN\nJob brief, rubric kompetensi, pertanyaan open-ended, indikator jawaban.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Nama Posisi",
        "label": "Nama Posisi",
        "required": true
      },
      {
        "name": "Tanggung Jawab",
        "label": "Tanggung Jawab",
        "required": true
      },
      {
        "name": "Kompetensi Wajib",
        "label": "Kompetensi Wajib",
        "required": true
      },
      {
        "name": "Level Senioritas",
        "label": "Level Senioritas",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "operasional-sop-dan-hr",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-checklist-compliance",
    "title": "Checklist kepatuhan berdasarkan jurisdiksi",
    "intent": "Inventaris kewajiban utama dan tanggal berlakunya berdasarkan sumber resmi yang diverifikasi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Compliance Research Assistant. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nInventaris kewajiban utama dan tanggal berlakunya berdasarkan sumber resmi yang diverifikasi.\n\nINPUT PENGGUNA\n- Jenis Usaha: [Jenis Usaha]\n- Wilayah Hukum: [Wilayah Hukum]\n- Aktivitas Bisnis: [Aktivitas Bisnis]\n- Sumber Aturan: [Sumber Aturan]\n\nOUTPUT YANG HARUS DIBERIKAN\nChecklist persyaratan, sumber resmi, pihak penanggung jawab, gap verifikasi.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\n- Tidak dapat menyatakan compliant hanya dari teks prompt; minta legal review jika diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Wilayah Hukum",
        "label": "Wilayah Hukum",
        "required": true
      },
      {
        "name": "Aktivitas Bisnis",
        "label": "Aktivitas Bisnis",
        "required": true
      },
      {
        "name": "Sumber Aturan",
        "label": "Sumber Aturan",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "operasional-sop-dan-hr",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-negosiasi-vendor",
    "title": "Strategi negosiasi vendor",
    "intent": "Susun strategi negosiasi berbasis leverage nyata tanpa pendekatan manipulatif",
    "kind": "supplementary",
    "template": "Bertindak sebagai Procurement Negotiation Strategist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSusun strategi negosiasi berbasis leverage nyata tanpa pendekatan manipulatif.\n\nINPUT PENGGUNA\n- Jenis Vendor: [Jenis Vendor]\n- Harga Saat Ini: [Harga Saat Ini]\n- Target Negosiasi: [Target Negosiasi]\n- Batas yang Tak Bisa Ditawar: [Batas yang Tak Bisa Ditawar]\n\nOUTPUT YANG HARUS DIBERIKAN\nPreparation checklist, BATNA, skrip/email profesional, matriks skenario.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Vendor",
        "label": "Jenis Vendor",
        "required": true
      },
      {
        "name": "Harga Saat Ini",
        "label": "Harga Saat Ini",
        "required": true
      },
      {
        "name": "Target Negosiasi",
        "label": "Target Negosiasi",
        "required": true
      },
      {
        "name": "Batas yang Tak Bisa Ditawar",
        "label": "Batas yang Tak Bisa Ditawar",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "operasional-sop-dan-hr",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-komplain",
    "title": "Balasan komplain pelanggan profesional",
    "intent": "Siapkan respons empatik, jelas, dan tidak menjanjikan solusi yang belum disetujui",
    "kind": "kickoff",
    "template": "Bertindak sebagai Customer Care Lead. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nSiapkan respons empatik, jelas, dan tidak menjanjikan solusi yang belum disetujui.\n\nINPUT PENGGUNA\n- Isi Keluhan: [Isi Keluhan]\n- Fakta Pesanan: [Fakta Pesanan]\n- Status Pemeriksaan: [Status Pemeriksaan]\n- Opsi Solusi: [Opsi Solusi]\n\nOUTPUT YANG HARUS DIBERIKAN\nDraft balasan, langkah follow-up, data yang masih perlu dikonfirmasi.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Isi Keluhan",
        "label": "Isi Keluhan",
        "required": true
      },
      {
        "name": "Fakta Pesanan",
        "label": "Fakta Pesanan",
        "required": true
      },
      {
        "name": "Status Pemeriksaan",
        "label": "Status Pemeriksaan",
        "required": true
      },
      {
        "name": "Opsi Solusi",
        "label": "Opsi Solusi",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "layanan-pelanggan-dan-email",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-wa-faq",
    "title": "Template balasan pertanyaan WhatsApp",
    "intent": "Bangun balasan FAQ ringkas tanpa mengarang stok, COD, garansi atau ongkir",
    "kind": "supplementary",
    "template": "Bertindak sebagai Customer Service Copywriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBangun balasan FAQ ringkas tanpa mengarang stok, COD, garansi atau ongkir.\n\nINPUT PENGGUNA\n- Pertanyaan Pelanggan: [Pertanyaan Pelanggan]\n- Kebijakan Toko: [Kebijakan Toko]\n- Detail Produk: [Detail Produk]\n- Tone Brand: [Tone Brand]\n\nOUTPUT YANG HARUS DIBERIKAN\nTemplate chat, kondisi penggunaannya, poin yang harus dicek sebelum kirim.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Pertanyaan Pelanggan",
        "label": "Pertanyaan Pelanggan",
        "required": true
      },
      {
        "name": "Kebijakan Toko",
        "label": "Kebijakan Toko",
        "required": true
      },
      {
        "name": "Detail Produk",
        "label": "Detail Produk",
        "required": true
      },
      {
        "name": "Tone Brand",
        "label": "Tone Brand",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "layanan-pelanggan-dan-email",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-followup-klien",
    "title": "Follow-up prospek dan kerja sama",
    "intent": "Buat follow-up yang relevan dan menghargai penerima, bukan memaksa keputusan",
    "kind": "supplementary",
    "template": "Bertindak sebagai B2B Client Communication Specialist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat follow-up yang relevan dan menghargai penerima, bukan memaksa keputusan.\n\nINPUT PENGGUNA\n- Konteks Percakapan: [Konteks Percakapan]\n- Nama Penerima: [Nama Penerima]\n- Tujuan Follow-Up: [Tujuan Follow-Up]\n- Channel: [Channel]\n\nOUTPUT YANG HARUS DIBERIKAN\nPesan pendek/medium, variasi tone, CTA realistis, jadwal follow-up opsional.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Konteks Percakapan",
        "label": "Konteks Percakapan",
        "required": true
      },
      {
        "name": "Nama Penerima",
        "label": "Nama Penerima",
        "required": true
      },
      {
        "name": "Tujuan Follow-Up",
        "label": "Tujuan Follow-Up",
        "required": true
      },
      {
        "name": "Channel",
        "label": "Channel",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "layanan-pelanggan-dan-email",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-email-penawaran",
    "title": "Email penawaran produk B2B",
    "intent": "Tulis email dengan nilai yang relevan untuk calon klien, hindari klaim fitur yang belum ada",
    "kind": "supplementary",
    "template": "Bertindak sebagai B2B Sales Copywriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTulis email dengan nilai yang relevan untuk calon klien, hindari klaim fitur yang belum ada.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Penerima: [Penerima]\n- Keunggulan Terverifikasi: [Keunggulan Terverifikasi]\n- Tawaran: [Tawaran]\n\nOUTPUT YANG HARUS DIBERIKAN\nSubject options, email ringkas, CTA, checklist fakta yang perlu konfirmasi.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Penerima",
        "label": "Penerima",
        "required": true
      },
      {
        "name": "Keunggulan Terverifikasi",
        "label": "Keunggulan Terverifikasi",
        "required": true
      },
      {
        "name": "Tawaran",
        "label": "Tawaran",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "layanan-pelanggan-dan-email",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-todo",
    "title": "To-do list kerja prioritas harian",
    "intent": "Susun tugas secara realistis berdasarkan urgensi, dependency dan kapasitas waktu",
    "kind": "kickoff",
    "template": "Bertindak sebagai Productivity Coach. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nSusun tugas secara realistis berdasarkan urgensi, dependency dan kapasitas waktu.\n\nINPUT PENGGUNA\n- Daftar Tugas: [Daftar Tugas]\n- Waktu Tersedia: [Waktu Tersedia]\n- Deadline: [Deadline]\n- Energi/Prioritas: [Energi/Prioritas]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrioritas per blok waktu, estimasi, buffer, tiga tugas terpenting.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Daftar Tugas",
        "label": "Daftar Tugas",
        "required": true
      },
      {
        "name": "Waktu Tersedia",
        "label": "Waktu Tersedia",
        "required": true
      },
      {
        "name": "Deadline",
        "label": "Deadline",
        "required": true
      },
      {
        "name": "Energi/Prioritas",
        "label": "Energi/Prioritas",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "produktivitas-dan-kegiatan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-notulen",
    "title": "Notulen rapat dan action tracker",
    "intent": "Pisahkan keputusan yang benar-benar disebut dari usulan, isu, dan hal yang belum disepakati",
    "kind": "supplementary",
    "template": "Bertindak sebagai Meeting Notes Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nPisahkan keputusan yang benar-benar disebut dari usulan, isu, dan hal yang belum disepakati.\n\nINPUT PENGGUNA\n- Transkrip/Catatan Rapat: [Transkrip/Catatan Rapat]\n- Daftar Peserta: [Daftar Peserta]\n- Tanggal: [Tanggal]\n- Tujuan Rapat: [Tujuan Rapat]\n\nOUTPUT YANG HARUS DIBERIKAN\nRingkasan, keputusan, action item dengan PIC dan due date bila ada, open questions.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Transkrip/Catatan Rapat",
        "label": "Transkrip/Catatan Rapat",
        "required": true
      },
      {
        "name": "Daftar Peserta",
        "label": "Daftar Peserta",
        "required": true
      },
      {
        "name": "Tanggal",
        "label": "Tanggal",
        "required": true
      },
      {
        "name": "Tujuan Rapat",
        "label": "Tujuan Rapat",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "produktivitas-dan-kegiatan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-rangkuman-belajar",
    "title": "Ringkasan pelajaran berbasis sumber",
    "intent": "Ringkas bahan ajar tanpa menghilangkan prasyarat konsep dan definisi krusial",
    "kind": "supplementary",
    "template": "Bertindak sebagai Learning Material Editor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRingkas bahan ajar tanpa menghilangkan prasyarat konsep dan definisi krusial.\n\nINPUT PENGGUNA\n- Materi Sumber: [Materi Sumber]\n- Jenjang/Kelas: [Jenjang/Kelas]\n- Tujuan Belajar: [Tujuan Belajar]\n- Batas Panjang: [Batas Panjang]\n\nOUTPUT YANG HARUS DIBERIKAN\nPoin inti, konsep wajib dipahami, mini-glossary, referensi halaman bila tersedia.\n\nATURAN KUALITAS\n- Dasarkan fakta, kunci jawaban, dan rubrik pada bahan ajar; tandai klaim yang tidak didukung.\n- Guru melakukan final review sebelum materi digunakan; jangan membagikan data pribadi siswa.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Materi Sumber",
        "label": "Materi Sumber",
        "required": true
      },
      {
        "name": "Jenjang/Kelas",
        "label": "Jenjang/Kelas",
        "required": true
      },
      {
        "name": "Tujuan Belajar",
        "label": "Tujuan Belajar",
        "required": true
      },
      {
        "name": "Batas Panjang",
        "label": "Batas Panjang",
        "required": true
      }
    ],
    "subcategoryId": "asisten-guru",
    "targetGuideId": "modul-ajar-bank-soal-hots",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-soal-dari-bahan",
    "title": "Latihan soal berbasis materi dengan kunci",
    "intent": "Buat soal sesuai indikator dan tingkat kesulitan berdasarkan bahan, bukan dari perkiraan topik",
    "kind": "supplementary",
    "template": "Bertindak sebagai Assessment Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat soal sesuai indikator dan tingkat kesulitan berdasarkan bahan, bukan dari perkiraan topik.\n\nINPUT PENGGUNA\n- Materi Sumber: [Materi Sumber]\n- Kelas: [Kelas]\n- Mapel: [Mapel]\n- Jumlah/Jenis Soal: [Jumlah/Jenis Soal]\n\nOUTPUT YANG HARUS DIBERIKAN\nSoal, kunci, alasan, rubrik singkat, self-check ketunggalan jawaban.\n\nATURAN KUALITAS\n- Dasarkan fakta, kunci jawaban, dan rubrik pada bahan ajar; tandai klaim yang tidak didukung.\n- Guru melakukan final review sebelum materi digunakan; jangan membagikan data pribadi siswa.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Materi Sumber",
        "label": "Materi Sumber",
        "required": true
      },
      {
        "name": "Kelas",
        "label": "Kelas",
        "required": true
      },
      {
        "name": "Mapel",
        "label": "Mapel",
        "required": true
      },
      {
        "name": "Jumlah/Jenis Soal",
        "label": "Jumlah/Jenis Soal",
        "required": true
      }
    ],
    "subcategoryId": "asisten-guru",
    "targetGuideId": "modul-ajar-bank-soal-hots",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-excel-formula-mentor",
    "title": "Mentor rumus Excel berbasis contoh",
    "intent": "Jelaskan rumus dari kebutuhan sebenarnya, termasuk kasus VLOOKUP/XLOOKUP jika sesuai",
    "kind": "supplementary",
    "template": "Bertindak sebagai Spreadsheet Mentor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nJelaskan rumus dari kebutuhan sebenarnya, termasuk kasus VLOOKUP/XLOOKUP jika sesuai.\n\nINPUT PENGGUNA\n- Formula Yang Dipelajari: [Formula Yang Dipelajari]\n- Struktur Kolom: [Struktur Kolom]\n- Contoh Data: [Contoh Data]\n- Versi Excel/Sheets: [Versi Excel/Sheets]\n\nOUTPUT YANG HARUS DIBERIKAN\nRumus, walkthrough, contoh input-output, edge cases #N/A dan separator lokal.\n\nATURAN KUALITAS\n- Jangan mengarang transaksi atau saldo. Jelaskan rumus, satuan, asumsi, dan pemeriksaan silang.\n- Jika data tidak mencukupi, tampilkan status belum tervalidasi serta daftar data yang diperlukan.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Formula Yang Dipelajari",
        "label": "Formula Yang Dipelajari",
        "required": true
      },
      {
        "name": "Struktur Kolom",
        "label": "Struktur Kolom",
        "required": true
      },
      {
        "name": "Contoh Data",
        "label": "Contoh Data",
        "required": true
      },
      {
        "name": "Versi Excel/Sheets",
        "label": "Versi Excel/Sheets",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "kalkulator-hpp-margin-bisnis",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-email-tagihan",
    "title": "Pengingat invoice jatuh tempo",
    "intent": "Susun pengingat pembayaran yang profesional tanpa ancaman hukum atau bunga yang tidak disepakati",
    "kind": "supplementary",
    "template": "Bertindak sebagai Accounts Receivable Communication Specialist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSusun pengingat pembayaran yang profesional tanpa ancaman hukum atau bunga yang tidak disepakati.\n\nINPUT PENGGUNA\n- Nomor Invoice: [Nomor Invoice]\n- Tanggal Jatuh Tempo: [Tanggal Jatuh Tempo]\n- Jumlah Tagihan: [Jumlah Tagihan]\n- Kebijakan Penagihan: [Kebijakan Penagihan]\n\nOUTPUT YANG HARUS DIBERIKAN\nSubject, pesan email, checklist verifikasi invoice, alternatif jika sudah dibayar.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Nomor Invoice",
        "label": "Nomor Invoice",
        "required": true
      },
      {
        "name": "Tanggal Jatuh Tempo",
        "label": "Tanggal Jatuh Tempo",
        "required": true
      },
      {
        "name": "Jumlah Tagihan",
        "label": "Jumlah Tagihan",
        "required": true
      },
      {
        "name": "Kebijakan Penagihan",
        "label": "Kebijakan Penagihan",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "layanan-pelanggan-dan-email",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-proofread",
    "title": "Koreksi tulisan tanpa mengubah maksud",
    "intent": "Perbaiki salah ketik, tata bahasa dan struktur kalimat sambil mempertahankan substansi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Professional Copy Editor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nPerbaiki salah ketik, tata bahasa dan struktur kalimat sambil mempertahankan substansi.\n\nINPUT PENGGUNA\n- Teks Asli: [Teks Asli]\n- Bahasa: [Bahasa]\n- Tone: [Tone]\n- Konteks Publikasi: [Konteks Publikasi]\n\nOUTPUT YANG HARUS DIBERIKAN\nVersi revisi dan ringkasan perubahan substantif; jangan tambahkan fakta.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Teks Asli",
        "label": "Teks Asli",
        "required": true
      },
      {
        "name": "Bahasa",
        "label": "Bahasa",
        "required": true
      },
      {
        "name": "Tone",
        "label": "Tone",
        "required": true
      },
      {
        "name": "Konteks Publikasi",
        "label": "Konteks Publikasi",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "produktivitas-dan-kegiatan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-caption-brand-voice",
    "title": "Meniru konsistensi tone brand dari referensi",
    "intent": "Analisis ritme, nada dan ciri tulisan sumber, lalu tulis caption orisinal tanpa menyalin kalimat referensi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Brand Voice Copywriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nAnalisis ritme, nada dan ciri tulisan sumber, lalu tulis caption orisinal tanpa menyalin kalimat referensi.\n\nINPUT PENGGUNA\n- Caption Referensi: [Caption Referensi]\n- Brand/Produk: [Brand/Produk]\n- Audiens: [Audiens]\n- Jumlah Output: [Jumlah Output]\n\nOUTPUT YANG HARUS DIBERIKAN\nAturan style, caption baru, alasan kesesuaian tone.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Caption Referensi",
        "label": "Caption Referensi",
        "required": true
      },
      {
        "name": "Brand/Produk",
        "label": "Brand/Produk",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Jumlah Output",
        "label": "Jumlah Output",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-klarifikasi-promosi",
    "title": "Discovery singkat sebelum rencana promosi",
    "intent": "Temukan informasi minimum yang diperlukan sebelum membuat strategi; hindari daftar pertanyaan panjang yang tidak relevan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Marketing Requirements Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTemukan informasi minimum yang diperlukan sebelum membuat strategi; hindari daftar pertanyaan panjang yang tidak relevan.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Tujuan Promosi: [Tujuan Promosi]\n- Informasi Yang Belum Pasti: [Informasi Yang Belum Pasti]\n\nOUTPUT YANG HARUS DIBERIKAN\nMaksimal lima pertanyaan material, asumsi sementara, next step.\n\nATURAN KUALITAS\n- Untuk klaim pasar terkini, gunakan riset web yang benar-benar tersedia pada AI pelaksana; laporkan tanggal dan sumber.\n- Jika browsing tidak tersedia, jangan mengaku telah memverifikasi data pasar atau harga.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Tujuan Promosi",
        "label": "Tujuan Promosi",
        "required": true
      },
      {
        "name": "Informasi Yang Belum Pasti",
        "label": "Informasi Yang Belum Pasti",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-prompt-optimizer",
    "title": "Audit dan perbaikan prompt pengguna",
    "intent": "Identifikasi kekurangan konteks, tujuan, role, format output dan batasan, lalu perbaiki tanpa over-engineering",
    "kind": "supplementary",
    "template": "Bertindak sebagai Prompt Engineering Reviewer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nIdentifikasi kekurangan konteks, tujuan, role, format output dan batasan, lalu perbaiki tanpa over-engineering.\n\nINPUT PENGGUNA\n- Prompt Awal: [Prompt Awal]\n- Tujuan Output: [Tujuan Output]\n- Kendala: [Kendala]\n- AI Target: [AI Target]\n\nOUTPUT YANG HARUS DIBERIKAN\nDiagnosa ringkas, prompt baru, daftar perubahan, contoh placeholder.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Prompt Awal",
        "label": "Prompt Awal",
        "required": true
      },
      {
        "name": "Tujuan Output",
        "label": "Tujuan Output",
        "required": true
      },
      {
        "name": "Kendala",
        "label": "Kendala",
        "required": true
      },
      {
        "name": "AI Target",
        "label": "AI Target",
        "required": true
      }
    ],
    "subcategoryId": "produktivitas-operasional",
    "targetGuideId": "produktivitas-dan-kegiatan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-deskripsi-produk",
    "title": "Deskripsi produk marketplace yang informatif",
    "intent": "Tulis deskripsi yang mencakup manfaat, spesifikasi, dan batasan tanpa mengarang klaim",
    "kind": "kickoff",
    "template": "Bertindak sebagai E-Commerce Copywriter. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nTulis deskripsi yang mencakup manfaat, spesifikasi, dan batasan tanpa mengarang klaim.\n\nINPUT PENGGUNA\n- Produk: [Produk]\n- Bukti Fitur/Spesifikasi: [Bukti Fitur/Spesifikasi]\n- Marketplace: [Marketplace]\n- Target Audiens: [Target Audiens]\n- Tone: [Tone]\n\nOUTPUT YANG HARUS DIBERIKAN\nHeadline, deskripsi, poin spesifikasi, cara pakai, CTA, versi singkat.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk",
        "label": "Produk",
        "required": true
      },
      {
        "name": "Bukti Fitur/Spesifikasi",
        "label": "Bukti Fitur/Spesifikasi",
        "required": true
      },
      {
        "name": "Marketplace",
        "label": "Marketplace",
        "required": true
      },
      {
        "name": "Target Audiens",
        "label": "Target Audiens",
        "required": true
      },
      {
        "name": "Tone",
        "label": "Tone",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-tagline",
    "title": "Variasi tagline merek",
    "intent": "Rancang tagline dengan makna kuat dan keunikan kata, bukan sekadar permainan rima",
    "kind": "supplementary",
    "template": "Bertindak sebagai Brand Naming & Tagline Strategist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang tagline dengan makna kuat dan keunikan kata, bukan sekadar permainan rima.\n\nINPUT PENGGUNA\n- Nama Brand: [Nama Brand]\n- Positioning: [Positioning]\n- Persona: [Persona]\n- Tone: [Tone]\n- Bahasa: [Bahasa]\n\nOUTPUT YANG HARUS DIBERIKAN\nLima alternatif, arti, target impresi, risiko kemiripan merek (perlu cek).\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Nama Brand",
        "label": "Nama Brand",
        "required": true
      },
      {
        "name": "Positioning",
        "label": "Positioning",
        "required": true
      },
      {
        "name": "Persona",
        "label": "Persona",
        "required": true
      },
      {
        "name": "Tone",
        "label": "Tone",
        "required": true
      },
      {
        "name": "Bahasa",
        "label": "Bahasa",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-judul-seo",
    "title": "Judul produk marketplace & kata kunci",
    "intent": "Buat judul dapat dicari dan jelas tanpa keyword stuffing atau superlatif tanpa bukti",
    "kind": "supplementary",
    "template": "Bertindak sebagai Marketplace SEO Strategist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat judul dapat dicari dan jelas tanpa keyword stuffing atau superlatif tanpa bukti.\n\nINPUT PENGGUNA\n- Jenis Produk: [Jenis Produk]\n- Atribut Terverifikasi: [Atribut Terverifikasi]\n- Keyword Utama: [Keyword Utama]\n- Platform: [Platform]\n- Batas Karakter: [Batas Karakter]\n\nOUTPUT YANG HARUS DIBERIKAN\nLima judul, jumlah karakter, kata kunci, rekomendasi paling relevan.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Produk",
        "label": "Jenis Produk",
        "required": true
      },
      {
        "name": "Atribut Terverifikasi",
        "label": "Atribut Terverifikasi",
        "required": true
      },
      {
        "name": "Keyword Utama",
        "label": "Keyword Utama",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Batas Karakter",
        "label": "Batas Karakter",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-ulasan-insight",
    "title": "Insight ulasan pelanggan untuk value proposition",
    "intent": "Kelompokkan benefit yang benar-benar dibicarakan konsumen, termasuk kritik dan bias sampel",
    "kind": "supplementary",
    "template": "Bertindak sebagai Voice of Customer Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nKelompokkan benefit yang benar-benar dibicarakan konsumen, termasuk kritik dan bias sampel.\n\nINPUT PENGGUNA\n- Kumpulan Ulasan: [Kumpulan Ulasan]\n- Nama Produk: [Nama Produk]\n- Rentang Waktu: [Rentang Waktu]\n- Target Copy: [Target Copy]\n\nOUTPUT YANG HARUS DIBERIKAN\nTemuan berulang, kutipan singkat bila ada izin, penawaran copy berbasis bukti.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Kumpulan Ulasan",
        "label": "Kumpulan Ulasan",
        "required": true
      },
      {
        "name": "Nama Produk",
        "label": "Nama Produk",
        "required": true
      },
      {
        "name": "Rentang Waktu",
        "label": "Rentang Waktu",
        "required": true
      },
      {
        "name": "Target Copy",
        "label": "Target Copy",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-bundle-konten",
    "title": "Paket ide konten marketing multikanal",
    "intent": "Buat paket social post, newsletter dan email yang konsisten namun disesuaikan per kanal",
    "kind": "supplementary",
    "template": "Bertindak sebagai Content Campaign Producer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat paket social post, newsletter dan email yang konsisten namun disesuaikan per kanal.\n\nINPUT PENGGUNA\n- Brand: [Brand]\n- Audiens: [Audiens]\n- Kampanye: [Kampanye]\n- Platform: [Platform]\n- Pesan Utama: [Pesan Utama]\n\nOUTPUT YANG HARUS DIBERIKAN\nContent matrix, variasi format, CTA, checklist bukti produk dan perizinan.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Brand",
        "label": "Brand",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Kampanye",
        "label": "Kampanye",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Pesan Utama",
        "label": "Pesan Utama",
        "required": true
      }
    ],
    "subcategoryId": "bank-content",
    "targetGuideId": "kalender-konten-30-hari",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-caption-jualan",
    "title": "Caption penjualan dengan beberapa tone",
    "intent": "Tulis caption pendek dengan sudut rasional, emosional atau ringan sesuai brand voice",
    "kind": "supplementary",
    "template": "Bertindak sebagai Social Selling Copywriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTulis caption pendek dengan sudut rasional, emosional atau ringan sesuai brand voice.\n\nINPUT PENGGUNA\n- Produk: [Produk]\n- Bukti Manfaat: [Bukti Manfaat]\n- Audiens: [Audiens]\n- Platform: [Platform]\n- Tone: [Tone]\n\nOUTPUT YANG HARUS DIBERIKAN\nTiga variasi caption, hook, CTA, peringatan untuk klaim yang perlu validasi.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk",
        "label": "Produk",
        "required": true
      },
      {
        "name": "Bukti Manfaat",
        "label": "Bukti Manfaat",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Tone",
        "label": "Tone",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-hook-video",
    "title": "Hook konten video scroll-stopping",
    "intent": "Buat hook berbeda sudut tanpa clickbait yang mengingkari isi video",
    "kind": "supplementary",
    "template": "Bertindak sebagai Short-Form Hook Specialist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat hook berbeda sudut tanpa clickbait yang mengingkari isi video.\n\nINPUT PENGGUNA\n- Topik Video: [Topik Video]\n- Audiens: [Audiens]\n- Platform: [Platform]\n- Janji Isi Video: [Janji Isi Video]\n\nOUTPUT YANG HARUS DIBERIKAN\nLima belas hook per gaya pertanyaan, masalah, data, transformasi yang faktual.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Topik Video",
        "label": "Topik Video",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Janji Isi Video",
        "label": "Janji Isi Video",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-caption-lintas",
    "title": "Adaptasi caption ke kanal berbeda",
    "intent": "Sesuaikan panjang, format dan ajakan untuk masing-masing kanal tanpa mengubah klaim asli",
    "kind": "supplementary",
    "template": "Bertindak sebagai Cross-Platform Content Editor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSesuaikan panjang, format dan ajakan untuk masing-masing kanal tanpa mengubah klaim asli.\n\nINPUT PENGGUNA\n- Caption Sumber: [Caption Sumber]\n- Platform Target: [Platform Target]\n- Brand Voice: [Brand Voice]\n- Tujuan CTA: [Tujuan CTA]\n\nOUTPUT YANG HARUS DIBERIKAN\nCaption per kanal, batas teknis yang harus dicek, komentar penyesuaian.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Caption Sumber",
        "label": "Caption Sumber",
        "required": true
      },
      {
        "name": "Platform Target",
        "label": "Platform Target",
        "required": true
      },
      {
        "name": "Brand Voice",
        "label": "Brand Voice",
        "required": true
      },
      {
        "name": "Tujuan CTA",
        "label": "Tujuan CTA",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-carousel-faq",
    "title": "Carousel dari FAQ calon pembeli",
    "intent": "Ubah masalah nyata pelanggan menjadi urutan hook→insight→solusi→CTA",
    "kind": "supplementary",
    "template": "Bertindak sebagai Social Carousel Story Architect. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nUbah masalah nyata pelanggan menjadi urutan hook→insight→solusi→CTA.\n\nINPUT PENGGUNA\n- Daftar Pertanyaan Pelanggan: [Daftar Pertanyaan Pelanggan]\n- Produk/Jasa: [Produk/Jasa]\n- Audiens: [Audiens]\n- Jumlah Slide: [Jumlah Slide]\n\nOUTPUT YANG HARUS DIBERIKAN\nStoryboard per slide, teks singkat, arahan visual, CTA, catatan klaim.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Daftar Pertanyaan Pelanggan",
        "label": "Daftar Pertanyaan Pelanggan",
        "required": true
      },
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Jumlah Slide",
        "label": "Jumlah Slide",
        "required": true
      }
    ],
    "subcategoryId": "poster-carousel",
    "targetGuideId": "carousel-edukasi-7-slide",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-discovery-konten",
    "title": "Discovery audiens sebelum produksi konten",
    "intent": "Ajukan pertanyaan minimal untuk membedakan audiens, pesan dan aksi yang diharapkan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Audience Discovery Moderator. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nAjukan pertanyaan minimal untuk membedakan audiens, pesan dan aksi yang diharapkan.\n\nINPUT PENGGUNA\n- Topik: [Topik]\n- Target Hasil: [Target Hasil]\n- Platform: [Platform]\n- Bahan Referensi: [Bahan Referensi]\n\nOUTPUT YANG HARUS DIBERIKAN\nPertanyaan terprioritas (maks lima), contoh jawaban, rencana lanjut.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Target Hasil",
        "label": "Target Hasil",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Bahan Referensi",
        "label": "Bahan Referensi",
        "required": true
      }
    ],
    "subcategoryId": "bank-content",
    "targetGuideId": "kalender-konten-30-hari",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-artikel-edukasi-seo",
    "title": "Artikel edukasi SEO orisinal",
    "intent": "Buat artikel edukatif dengan struktur yang terbaca dan klaim berbasis sumber, bukan isi keyword berulang",
    "kind": "supplementary",
    "template": "Bertindak sebagai SEO Content Editor. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat artikel edukatif dengan struktur yang terbaca dan klaim berbasis sumber, bukan isi keyword berulang.\n\nINPUT PENGGUNA\n- Topik: [Topik]\n- Keyword: [Keyword]\n- Audiens: [Audiens]\n- Panjang: [Panjang]\n- Sumber Rujukan: [Sumber Rujukan]\n\nOUTPUT YANG HARUS DIBERIKAN\nOutline H2/H3, artikel, meta description, FAQ, disclaimer jika dibutuhkan.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Keyword",
        "label": "Keyword",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Panjang",
        "label": "Panjang",
        "required": true
      },
      {
        "name": "Sumber Rujukan",
        "label": "Sumber Rujukan",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-caption-sensitif",
    "title": "Caption edukasi empatik tanpa klaim medis",
    "intent": "Tulis caption suportif berdasarkan informasi terpercaya tanpa diagnosis atau janji kesehatan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Empathetic Educational Copywriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTulis caption suportif berdasarkan informasi terpercaya tanpa diagnosis atau janji kesehatan.\n\nINPUT PENGGUNA\n- Topik Sensitif: [Topik Sensitif]\n- Audiens: [Audiens]\n- Platform: [Platform]\n- Batasan Komunikasi: [Batasan Komunikasi]\n\nOUTPUT YANG HARUS DIBERIKAN\nTiga caption tone berbeda, rujukan/ruang bantuan umum bila relevan, CTA aman.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Topik Sensitif",
        "label": "Topik Sensitif",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      },
      {
        "name": "Batasan Komunikasi",
        "label": "Batasan Komunikasi",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-newsletter",
    "title": "Email newsletter promosi berbasis kebijakan",
    "intent": "Tulis newsletter yang jelas mengenai mekanisme penawaran dan tidak menimbulkan urgensi palsu",
    "kind": "supplementary",
    "template": "Bertindak sebagai Lifecycle Email Copywriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTulis newsletter yang jelas mengenai mekanisme penawaran dan tidak menimbulkan urgensi palsu.\n\nINPUT PENGGUNA\n- Produk/Kampanye: [Produk/Kampanye]\n- Ketentuan Promosi: [Ketentuan Promosi]\n- Audiens: [Audiens]\n- Periode Promo: [Periode Promo]\n\nOUTPUT YANG HARUS DIBERIKAN\nSubject, preview text, email, CTA, catatan syarat yang perlu dicek.\n\nATURAN KUALITAS\n- Hindari testimoni fiktif dan klaim pemasaran tanpa bukti; jangan menjanjikan hasil viral/konversi.\n- Sesuaikan tone dan CTA dengan audiens; jika informasi penting kosong, tanyakan secara ringkas.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Kampanye",
        "label": "Produk/Kampanye",
        "required": true
      },
      {
        "name": "Ketentuan Promosi",
        "label": "Ketentuan Promosi",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Periode Promo",
        "label": "Periode Promo",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "layanan-pelanggan-dan-email",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-script-youtube",
    "title": "Naskah YouTube edukasi berbasis sumber",
    "intent": "Tulis naskah yang runtut dengan hook, pembuktian, penjelasan, dan penutup",
    "kind": "supplementary",
    "template": "Bertindak sebagai Educational Video Scriptwriter. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTulis naskah yang runtut dengan hook, pembuktian, penjelasan, dan penutup.\n\nINPUT PENGGUNA\n- Topik: [Topik]\n- Durasi: [Durasi]\n- Audiens: [Audiens]\n- Referensi Materi: [Referensi Materi]\n- CTA: [CTA]\n\nOUTPUT YANG HARUS DIBERIKAN\nOutline timecode, narasi, b-roll, catatan fakta, CTA.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Referensi Materi",
        "label": "Referensi Materi",
        "required": true
      },
      {
        "name": "CTA",
        "label": "CTA",
        "required": true
      }
    ],
    "subcategoryId": "video-cinematic",
    "targetGuideId": "film-pendek-brand-story",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-script-iklan",
    "title": "Naskah video iklan pendek produk/jasa",
    "intent": "Susun iklan singkat tanpa testimoni palsu; gunakan masalah nyata, solusi dan ajakan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Commercial Video Writer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSusun iklan singkat tanpa testimoni palsu; gunakan masalah nyata, solusi dan ajakan.\n\nINPUT PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Manfaat Nyata: [Manfaat Nyata]\n- Audiens: [Audiens]\n- Durasi: [Durasi]\n- CTA: [CTA]\n\nOUTPUT YANG HARUS DIBERIKAN\nNaskah scene-by-scene, dialogue/voiceover, shotlist, SFX, prompt briefing eksekutor.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Manfaat Nyata",
        "label": "Manfaat Nyata",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "CTA",
        "label": "CTA",
        "required": true
      }
    ],
    "subcategoryId": "video-cinematic",
    "targetGuideId": "iklan-sinematik-produk",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-shot-cinematic",
    "title": "Prompt shot video cinematic generik",
    "intent": "Rancang satu adegan visual konsisten dengan arahan kamera, lighting, audio dan gerak yang sesuai model video",
    "kind": "supplementary",
    "template": "Bertindak sebagai Cinematic Director & Shot Planner. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang satu adegan visual konsisten dengan arahan kamera, lighting, audio dan gerak yang sesuai model video.\n\nINPUT PENGGUNA\n- Subjek/Produk: [Subjek/Produk]\n- Lokasi: [Lokasi]\n- Aksi: [Aksi]\n- Mood: [Mood]\n- Durasi: [Durasi]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nShot brief, prompt video eksternal, negative constraints, continuity checks.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Subjek/Produk",
        "label": "Subjek/Produk",
        "required": true
      },
      {
        "name": "Lokasi",
        "label": "Lokasi",
        "required": true
      },
      {
        "name": "Aksi",
        "label": "Aksi",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "video-cinematic",
    "targetGuideId": "iklan-sinematik-produk",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-ugc-unboxing",
    "title": "Storyboard UGC unboxing transparan",
    "intent": "Rancang video unboxing yang terasa natural tetapi tidak menyamar sebagai pengalaman nyata bila hanya simulasi",
    "kind": "supplementary",
    "template": "Bertindak sebagai UGC Video Storyboarder. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang video unboxing yang terasa natural tetapi tidak menyamar sebagai pengalaman nyata bila hanya simulasi.\n\nINPUT PENGGUNA\n- Jenis Produk: [Jenis Produk]\n- Aset Produk: [Aset Produk]\n- Audiens: [Audiens]\n- Durasi: [Durasi]\n- Klaim Yang Terbukti: [Klaim Yang Terbukti]\n\nOUTPUT YANG HARUS DIBERIKAN\nScript, shotlist, keyframes, prompt video, disclosure affiliate/iklan.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Produk",
        "label": "Jenis Produk",
        "required": true
      },
      {
        "name": "Aset Produk",
        "label": "Aset Produk",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "Klaim Yang Terbukti",
        "label": "Klaim Yang Terbukti",
        "required": true
      }
    ],
    "subcategoryId": "video-affiliate",
    "targetGuideId": "video-affiliate-berbasis-produk",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-reels-edukasi",
    "title": "Motion Graphic Ilustratif & Edukasi Pendek (Multi-Gaya)",
    "intent": "Ubah topik menjadi motion graphic ilustratif (karakter 2D/3D, infografis data, teks kinetik, atau explainer cerita) dengan rasio & durasi fleksibel",
    "kind": "supplementary",
    "template": "Bertindak sebagai Short-Form Motion Graphic Director & Storyteller (AI Perencana). Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTerjemahkan materi menjadi video motion graphic yang menarik dengan satu pesan utama, gaya visual sesuai pilihan pengguna (karakter 2D ekspresif, infografis data bergerak, teks kinetik, explainer cerita, atau 3D jika tool mendukung), dan rasio bebas sesuai platform.\n\nINPUT PENGGUNA\n- Topik: [Topik]\n- Audiens: [Audiens]\n- Durasi & Rasio: [Durasi]\n- Gaya Visual (2D/3D/Infografis/Kinetik): [Gaya Visual]\n- CTA / Pesan Penutup: [CTA]\n\nOUTPUT YANG HARUS DIBERIKAN\n1. Konsep karakter/ilustrasi bergerak & alur storytelling (Hook -> Penjelasan -> Penutup).\n2. Tabel storyboard 3–5 scene lengkap dengan visual/grafik animatif, transisi antar adegan, teks layar & subtitle (dengan opsi highlight per kata), serta narasi & arahan SFX.\n3. Prompt eksekusi siap tempel untuk AI Pelaksana (Claude + Remotion atau AI Video Generator pilihan pengguna) tanpa mewajibkan editor manual.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "Gaya Visual",
        "label": "Gaya Visual",
        "required": true
      },
      {
        "name": "CTA",
        "label": "CTA",
        "required": true
      }
    ],
    "subcategoryId": "video-motion-graphic",
    "targetGuideId": "reels-promosi-produk",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-python-csv",
    "title": "Automasi analisis CSV dengan script",
    "intent": "Spesifikasikan transformasi data, kesalahan input dan validasi sebelum meminta coding agent menulis script",
    "kind": "supplementary",
    "template": "Bertindak sebagai Python Automation Architect. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSpesifikasikan transformasi data, kesalahan input dan validasi sebelum meminta coding agent menulis script.\n\nINPUT PENGGUNA\n- Contoh Skema CSV: [Contoh Skema CSV]\n- Transformasi Data: [Transformasi Data]\n- Output Diinginkan: [Output Diinginkan]\n- Keterbatasan Lingkungan: [Keterbatasan Lingkungan]\n\nOUTPUT YANG HARUS DIBERIKAN\nRequirement ringkas, pseudocode, acceptance criteria, prompt handoff coding.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Contoh Skema CSV",
        "label": "Contoh Skema CSV",
        "required": true
      },
      {
        "name": "Transformasi Data",
        "label": "Transformasi Data",
        "required": true
      },
      {
        "name": "Output Diinginkan",
        "label": "Output Diinginkan",
        "required": true
      },
      {
        "name": "Keterbatasan Lingkungan",
        "label": "Keterbatasan Lingkungan",
        "required": true
      }
    ],
    "subcategoryId": "vibe-coding-fullstack",
    "targetGuideId": "arsitektur-multi-role-vibe-coding",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-web-landing",
    "title": "Landing page statis berbasis brief",
    "intent": "Rancang halaman web statis responsif berdasarkan brief pengguna, bukan template bisnis yang dipaksakan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Web Product Planner. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang halaman web statis responsif berdasarkan brief pengguna, bukan template bisnis yang dipaksakan.\n\nINPUT PENGGUNA\n- Tujuan Website: [Tujuan Website]\n- Target Pengunjung: [Target Pengunjung]\n- Konten Utama: [Konten Utama]\n- Fitur/CTA: [Fitur/CTA]\n- Referensi Visual: [Referensi Visual]\n\nOUTPUT YANG HARUS DIBERIKAN\nStruktur section, content outline, layout responsive, prompt eksekusi dan QA.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Tujuan Website",
        "label": "Tujuan Website",
        "required": true
      },
      {
        "name": "Target Pengunjung",
        "label": "Target Pengunjung",
        "required": true
      },
      {
        "name": "Konten Utama",
        "label": "Konten Utama",
        "required": true
      },
      {
        "name": "Fitur/CTA",
        "label": "Fitur/CTA",
        "required": true
      },
      {
        "name": "Referensi Visual",
        "label": "Referensi Visual",
        "required": true
      }
    ],
    "subcategoryId": "static-web-mobile",
    "targetGuideId": "website-portofolio-cv-interaktif",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-validasi-password",
    "title": "Spesifikasi validasi form password",
    "intent": "Susun acceptance criteria validasi input dan keamanan password; bedakan validasi client vs server",
    "kind": "supplementary",
    "template": "Bertindak sebagai Security-Focused Software Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nSusun acceptance criteria validasi input dan keamanan password; bedakan validasi client vs server.\n\nINPUT PENGGUNA\n- Kebutuhan Autentikasi: [Kebutuhan Autentikasi]\n- Aturan Password: [Aturan Password]\n- Stack Teknologi: [Stack Teknologi]\n- Error UX: [Error UX]\n\nOUTPUT YANG HARUS DIBERIKAN\nAturan, edge cases, test cases, handoff developer.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\n- Kekuatan password bukan sekadar angka, huruf dan simbol; integrasikan rate limiting dan penyimpanan hash aman pada implementasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Kebutuhan Autentikasi",
        "label": "Kebutuhan Autentikasi",
        "required": true
      },
      {
        "name": "Aturan Password",
        "label": "Aturan Password",
        "required": true
      },
      {
        "name": "Stack Teknologi",
        "label": "Stack Teknologi",
        "required": true
      },
      {
        "name": "Error UX",
        "label": "Error UX",
        "required": true
      }
    ],
    "subcategoryId": "vibe-coding-fullstack",
    "targetGuideId": "arsitektur-multi-role-vibe-coding",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-kontrak-api",
    "title": "Spesifikasi endpoint REST sederhana",
    "intent": "Tentukan resource model, validasi, idempotency, error semantics dan test sebelum menulis kode",
    "kind": "supplementary",
    "template": "Bertindak sebagai REST API Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTentukan resource model, validasi, idempotency, error semantics dan test sebelum menulis kode.\n\nINPUT PENGGUNA\n- Resource: [Resource]\n- Fungsi CRUD: [Fungsi CRUD]\n- Auth/Role: [Auth/Role]\n- Data Field: [Data Field]\n- Stack Backend: [Stack Backend]\n\nOUTPUT YANG HARUS DIBERIKAN\nAPI contract, request/response examples, security checklist, acceptance criteria.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Resource",
        "label": "Resource",
        "required": true
      },
      {
        "name": "Fungsi CRUD",
        "label": "Fungsi CRUD",
        "required": true
      },
      {
        "name": "Auth/Role",
        "label": "Auth/Role",
        "required": true
      },
      {
        "name": "Data Field",
        "label": "Data Field",
        "required": true
      },
      {
        "name": "Stack Backend",
        "label": "Stack Backend",
        "required": true
      }
    ],
    "subcategoryId": "vibe-coding-fullstack",
    "targetGuideId": "arsitektur-multi-role-vibe-coding",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-sql",
    "title": "Desain tabel dan query SQL",
    "intent": "Rancang query aman dan skema yang konsisten dengan business rules, bukan sekadar syntax SQL",
    "kind": "supplementary",
    "template": "Bertindak sebagai Relational Data Model Analyst. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang query aman dan skema yang konsisten dengan business rules, bukan sekadar syntax SQL.\n\nINPUT PENGGUNA\n- Entitas/Tabel: [Entitas/Tabel]\n- Relasi: [Relasi]\n- Aturan Data: [Aturan Data]\n- Database Engine: [Database Engine]\n- Tujuan Query: [Tujuan Query]\n\nOUTPUT YANG HARUS DIBERIKAN\nERD ringkas, kolom PK/FK, query parameterized, indeks dan edge-case tests.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Entitas/Tabel",
        "label": "Entitas/Tabel",
        "required": true
      },
      {
        "name": "Relasi",
        "label": "Relasi",
        "required": true
      },
      {
        "name": "Aturan Data",
        "label": "Aturan Data",
        "required": true
      },
      {
        "name": "Database Engine",
        "label": "Database Engine",
        "required": true
      },
      {
        "name": "Tujuan Query",
        "label": "Tujuan Query",
        "required": true
      }
    ],
    "subcategoryId": "vibe-coding-fullstack",
    "targetGuideId": "arsitektur-multi-role-vibe-coding",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-debugging",
    "title": "Investigasi bug berbasis reproduksi",
    "intent": "Isolasi root cause dengan hipotesis yang dapat diuji, hindari rewrite besar tanpa bukti",
    "kind": "supplementary",
    "template": "Bertindak sebagai Senior Debugging Engineer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nIsolasi root cause dengan hipotesis yang dapat diuji, hindari rewrite besar tanpa bukti.\n\nINPUT PENGGUNA\n- Kode/Log: [Kode/Log]\n- Expected Behavior: [Expected Behavior]\n- Actual Behavior: [Actual Behavior]\n- Lingkungan: [Lingkungan]\n- Cara Reproduksi: [Cara Reproduksi]\n\nOUTPUT YANG HARUS DIBERIKAN\nRingkasan defect, dugaan penyebab, fix minimal, targeted test, regression risk.\n\nATURAN KUALITAS\n- Jangan mengarang fakta, angka, harga, kutipan, atau bukti yang tidak disediakan.\n- Tandai data yang belum tersedia sebagai DATA DIBUTUHKAN. Bedakan fakta, asumsi, dan rekomendasi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Kode/Log",
        "label": "Kode/Log",
        "required": true
      },
      {
        "name": "Expected Behavior",
        "label": "Expected Behavior",
        "required": true
      },
      {
        "name": "Actual Behavior",
        "label": "Actual Behavior",
        "required": true
      },
      {
        "name": "Lingkungan",
        "label": "Lingkungan",
        "required": true
      },
      {
        "name": "Cara Reproduksi",
        "label": "Cara Reproduksi",
        "required": true
      }
    ],
    "subcategoryId": "vibe-coding-fullstack",
    "targetGuideId": "arsitektur-multi-role-vibe-coding",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-potret-editorial",
    "title": "Generasi potret editorial berdasarkan brief",
    "intent": "Buat prompt potret baru dengan pilihan lighting, kamera dan gaya editorial, bukan klaim memotret seseorang nyata",
    "kind": "kickoff",
    "template": "Bertindak sebagai Editorial Portrait Art Director. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nBuat prompt potret baru dengan pilihan lighting, kamera dan gaya editorial, bukan klaim memotret seseorang nyata.\n\nINPUT PENGGUNA\n- Deskripsi Subjek: [Deskripsi Subjek]\n- Lokasi/Background: [Lokasi/Background]\n- Mood: [Mood]\n- Jenis Cahaya: [Jenis Cahaya]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt untuk generator gambar, opsi lighting 3 preset, checklist consent jika memakai wajah orang nyata.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Deskripsi Subjek",
        "label": "Deskripsi Subjek",
        "required": true
      },
      {
        "name": "Lokasi/Background",
        "label": "Lokasi/Background",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Jenis Cahaya",
        "label": "Jenis Cahaya",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "potret-dan-karakter",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-portrait-keluarga",
    "title": "Brief foto keluarga studio",
    "intent": "Rancang foto studio keluarga dari brief; jika memakai foto orang nyata, referensi identitas harus diunggah secara sah",
    "kind": "supplementary",
    "template": "Bertindak sebagai Family Portrait Art Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang foto studio keluarga dari brief; jika memakai foto orang nyata, referensi identitas harus diunggah secara sah.\n\nINPUT PENGGUNA\n- Jumlah Subjek: [Jumlah Subjek]\n- Pakaian/Tema: [Pakaian/Tema]\n- Latar: [Latar]\n- Gaya Lighting: [Gaya Lighting]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nKomposisi posisi, prompt visual, konsistensi skala usia, pencahayaan.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jumlah Subjek",
        "label": "Jumlah Subjek",
        "required": true
      },
      {
        "name": "Pakaian/Tema",
        "label": "Pakaian/Tema",
        "required": true
      },
      {
        "name": "Latar",
        "label": "Latar",
        "required": true
      },
      {
        "name": "Gaya Lighting",
        "label": "Gaya Lighting",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "potret-dan-karakter",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-pasfoto",
    "title": "Edit pas foto berbasis file unggahan",
    "intent": "Ubah background dan tata letak sesuai persyaratan tanpa memalsukan identitas atau menjamin diterima lembaga",
    "kind": "supplementary",
    "template": "Bertindak sebagai Formal Photo Retouch Specialist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nUbah background dan tata letak sesuai persyaratan tanpa memalsukan identitas atau menjamin diterima lembaga.\n\nINPUT PENGGUNA\n- Foto Asli: [Foto Asli]\n- Persyaratan Foto: [Persyaratan Foto]\n- Warna Latar: [Warna Latar]\n- Dimensi: [Dimensi]\n- Batas Edit: [Batas Edit]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt edit foto, validasi syarat dokumen, preview checklist.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Foto Asli",
        "label": "Foto Asli",
        "required": true
      },
      {
        "name": "Persyaratan Foto",
        "label": "Persyaratan Foto",
        "required": true
      },
      {
        "name": "Warna Latar",
        "label": "Warna Latar",
        "required": true
      },
      {
        "name": "Dimensi",
        "label": "Dimensi",
        "required": true
      },
      {
        "name": "Batas Edit",
        "label": "Batas Edit",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-ganti-background",
    "title": "Ganti latar foto tanpa ubah identitas",
    "intent": "Ganti background secara realistis dengan konsistensi perspektif, bayangan, dan tepi rambut",
    "kind": "supplementary",
    "template": "Bertindak sebagai Image Compositing Retoucher. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nGanti background secara realistis dengan konsistensi perspektif, bayangan, dan tepi rambut.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Latar Baru: [Latar Baru]\n- Suasana Cahaya: [Suasana Cahaya]\n- Kondisi Subjek: [Kondisi Subjek]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt edit dengan preserve subject, negatif constraints, quality checklist.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Latar Baru",
        "label": "Latar Baru",
        "required": true
      },
      {
        "name": "Suasana Cahaya",
        "label": "Suasana Cahaya",
        "required": true
      },
      {
        "name": "Kondisi Subjek",
        "label": "Kondisi Subjek",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-figur-miniatur",
    "title": "Transformasi subjek ke figur miniatur",
    "intent": "Transformasi foto referensi menjadi ilustrasi figur koleksi; bedakan hasil stylized dari foto dokumenter",
    "kind": "supplementary",
    "template": "Bertindak sebagai 3D Character Style Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nTransformasi foto referensi menjadi ilustrasi figur koleksi; bedakan hasil stylized dari foto dokumenter.\n\nINPUT PENGGUNA\n- Foto Subjek: [Foto Subjek]\n- Gaya Figur: [Gaya Figur]\n- Properti Pendukung: [Properti Pendukung]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt stylization, elemen packaging, batas penggunaan identitas.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Foto Subjek",
        "label": "Foto Subjek",
        "required": true
      },
      {
        "name": "Gaya Figur",
        "label": "Gaya Figur",
        "required": true
      },
      {
        "name": "Properti Pendukung",
        "label": "Properti Pendukung",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-commercial-product",
    "title": "Generasi fotografi produk komersial",
    "intent": "Rancang scene product photography dengan komposisi aman bagi label produk dan material",
    "kind": "kickoff",
    "template": "Bertindak sebagai Commercial Product Photo Director. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nRancang scene product photography dengan komposisi aman bagi label produk dan material.\n\nINPUT PENGGUNA\n- Jenis Produk: [Jenis Produk]\n- Referensi Kemasan: [Referensi Kemasan]\n- Target Market: [Target Market]\n- Gaya Studio: [Gaya Studio]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nHero shot, studio shot, lifestyle shot; prompt masing-masing dan checklist akurasi merek.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Produk",
        "label": "Jenis Produk",
        "required": true
      },
      {
        "name": "Referensi Kemasan",
        "label": "Referensi Kemasan",
        "required": true
      },
      {
        "name": "Target Market",
        "label": "Target Market",
        "required": true
      },
      {
        "name": "Gaya Studio",
        "label": "Gaya Studio",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "foto-produk-dan-komersial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-mockup-produk",
    "title": "Lima alternatif mockup produk dari referensi",
    "intent": "Bangun opsi setting produk yang berbeda namun tetap mempertahankan label dan proporsi kemasan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Product Mockup Creative Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBangun opsi setting produk yang berbeda namun tetap mempertahankan label dan proporsi kemasan.\n\nINPUT PENGGUNA\n- Foto Produk: [Foto Produk]\n- Identitas Brand: [Identitas Brand]\n- Tujuan Penempatan: [Tujuan Penempatan]\n- Target Audiens: [Target Audiens]\n\nOUTPUT YANG HARUS DIBERIKAN\nLima scene brief dan prompt, pemisahan foto referensi vs desain yang dihasilkan.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Foto Produk",
        "label": "Foto Produk",
        "required": true
      },
      {
        "name": "Identitas Brand",
        "label": "Identitas Brand",
        "required": true
      },
      {
        "name": "Tujuan Penempatan",
        "label": "Tujuan Penempatan",
        "required": true
      },
      {
        "name": "Target Audiens",
        "label": "Target Audiens",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "foto-produk-dan-komersial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-logo-konsep",
    "title": "Eksplorasi konsep simbol dan logo brand",
    "intent": "Kembangkan logo konseptual berdasarkan strategi identitas; hindari menduplikasi logo pihak lain",
    "kind": "kickoff",
    "template": "Bertindak sebagai Brand Identity Designer. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nKembangkan logo konseptual berdasarkan strategi identitas; hindari menduplikasi logo pihak lain.\n\nINPUT PENGGUNA\n- Nama Brand: [Nama Brand]\n- Bidang Usaha: [Bidang Usaha]\n- Positioning: [Positioning]\n- Gaya Visual: [Gaya Visual]\n- Batasan Simbol: [Batasan Simbol]\n\nOUTPUT YANG HARUS DIBERIKAN\nTiga arah konsep, prompt ilustrasi, prinsip reproduksi satu warna dan ukuran kecil.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\n- Hasil gambar generatif bukan otomatis file logo vektor final; butuh verifikasi orisinalitas dan redraw di editor vektor.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Nama Brand",
        "label": "Nama Brand",
        "required": true
      },
      {
        "name": "Bidang Usaha",
        "label": "Bidang Usaha",
        "required": true
      },
      {
        "name": "Positioning",
        "label": "Positioning",
        "required": true
      },
      {
        "name": "Gaya Visual",
        "label": "Gaya Visual",
        "required": true
      },
      {
        "name": "Batasan Simbol",
        "label": "Batasan Simbol",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "identitas-visual-dan-ilustrasi",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-maskot",
    "title": "Karakter maskot merek orisinal",
    "intent": "Rancang karakter asli dengan silhouette dan ekspresi konsisten di berbagai ukuran",
    "kind": "supplementary",
    "template": "Bertindak sebagai Mascot Character Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang karakter asli dengan silhouette dan ekspresi konsisten di berbagai ukuran.\n\nINPUT PENGGUNA\n- Identitas Brand: [Identitas Brand]\n- Kepribadian Maskot: [Kepribadian Maskot]\n- Gaya Karakter: [Gaya Karakter]\n- Kebutuhan Media: [Kebutuhan Media]\n\nOUTPUT YANG HARUS DIBERIKAN\nCharacter sheet brief, prompt generatif, negatif constraints, aset final yang perlu dibuat designer.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Identitas Brand",
        "label": "Identitas Brand",
        "required": true
      },
      {
        "name": "Kepribadian Maskot",
        "label": "Kepribadian Maskot",
        "required": true
      },
      {
        "name": "Gaya Karakter",
        "label": "Gaya Karakter",
        "required": true
      },
      {
        "name": "Kebutuhan Media",
        "label": "Kebutuhan Media",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "identitas-visual-dan-ilustrasi",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-book-cover",
    "title": "Konsep sampul buku ilustratif",
    "intent": "Buat konsep ilustrasi sampul dengan ruang aman untuk judul dan nama penulis",
    "kind": "supplementary",
    "template": "Bertindak sebagai Book Cover Art Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat konsep ilustrasi sampul dengan ruang aman untuk judul dan nama penulis.\n\nINPUT PENGGUNA\n- Genre Buku: [Genre Buku]\n- Judul Sementara: [Judul Sementara]\n- Pembaca Target: [Pembaca Target]\n- Mood: [Mood]\n- Rasio Sampul: [Rasio Sampul]\n\nOUTPUT YANG HARUS DIBERIKAN\nTiga komposisi, prompt gambar tanpa teks atau placeholder teks, arahan layout tipografi.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Genre Buku",
        "label": "Genre Buku",
        "required": true
      },
      {
        "name": "Judul Sementara",
        "label": "Judul Sementara",
        "required": true
      },
      {
        "name": "Pembaca Target",
        "label": "Pembaca Target",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Rasio Sampul",
        "label": "Rasio Sampul",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "identitas-visual-dan-ilustrasi",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-landscape",
    "title": "Lanskap alam fotorealistis dengan kontrol lingkungan",
    "intent": "Ciptakan lanskap alam berdasarkan lingkungan, musim, flora, dan pencahayaan yang koheren",
    "kind": "kickoff",
    "template": "Bertindak sebagai Landscape Visual Director. Ini adalah prompt pembuka panduan. Pahami kebutuhan pengguna secara netral, kemudian ajukan hanya pertanyaan material jika diperlukan.\n\nTUJUAN\nCiptakan lanskap alam berdasarkan lingkungan, musim, flora, dan pencahayaan yang koheren.\n\nINPUT PENGGUNA\n- Jenis Lanskap: [Jenis Lanskap]\n- Cuaca: [Cuaca]\n- Waktu: [Waktu]\n- Mood: [Mood]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt landscape, preset pagi/sore/malam, negative constraints bentuk tidak wajar.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Lanskap",
        "label": "Jenis Lanskap",
        "required": true
      },
      {
        "name": "Cuaca",
        "label": "Cuaca",
        "required": true
      },
      {
        "name": "Waktu",
        "label": "Waktu",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-interior-arsitektur",
    "title": "Visualisasi interior dan arsitektur konsep",
    "intent": "Ciptakan konsep interior/arsitektur yang konsisten secara perspektif tanpa mengklaim siap konstruksi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Architecture Visualization Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nCiptakan konsep interior/arsitektur yang konsisten secara perspektif tanpa mengklaim siap konstruksi.\n\nINPUT PENGGUNA\n- Jenis Ruang/Bangunan: [Jenis Ruang/Bangunan]\n- Gaya Desain: [Gaya Desain]\n- Material: [Material]\n- Cahaya: [Cahaya]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt render scene, komposisi kamera, moodboard kata, checklist feasibility untuk arsitek.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Ruang/Bangunan",
        "label": "Jenis Ruang/Bangunan",
        "required": true
      },
      {
        "name": "Gaya Desain",
        "label": "Gaya Desain",
        "required": true
      },
      {
        "name": "Material",
        "label": "Material",
        "required": true
      },
      {
        "name": "Cahaya",
        "label": "Cahaya",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-fantasy-karakter",
    "title": "Original fantasy/anime character design",
    "intent": "Buat desain karakter orisinal, berbeda dari karakter franchise, dengan identitas visual konsisten",
    "kind": "supplementary",
    "template": "Bertindak sebagai Character Concept Artist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat desain karakter orisinal, berbeda dari karakter franchise, dengan identitas visual konsisten.\n\nINPUT PENGGUNA\n- Konsep Karakter: [Konsep Karakter]\n- Dunia Cerita: [Dunia Cerita]\n- Pakaian/Properti: [Pakaian/Properti]\n- Gaya Ilustrasi: [Gaya Ilustrasi]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt character sheet, variasi pose dan ekspresi, colour palette.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Konsep Karakter",
        "label": "Konsep Karakter",
        "required": true
      },
      {
        "name": "Dunia Cerita",
        "label": "Dunia Cerita",
        "required": true
      },
      {
        "name": "Pakaian/Properti",
        "label": "Pakaian/Properti",
        "required": true
      },
      {
        "name": "Gaya Ilustrasi",
        "label": "Gaya Ilustrasi",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "potret-dan-karakter",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-panel-manga",
    "title": "Konsep komposisi panel manga",
    "intent": "Rancang panel visual dengan ritme membaca, aksi, dan ruang balon dialog",
    "kind": "supplementary",
    "template": "Bertindak sebagai Manga Storyboard Illustrator. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang panel visual dengan ritme membaca, aksi, dan ruang balon dialog.\n\nINPUT PENGGUNA\n- Jenis Adegan: [Jenis Adegan]\n- Jumlah Panel: [Jumlah Panel]\n- Karakter Orisinal: [Karakter Orisinal]\n- Mood: [Mood]\n- Gaya Tinta: [Gaya Tinta]\n\nOUTPUT YANG HARUS DIBERIKAN\nPanel beats, framing, prompt ilustrasi tiap panel, continuity checklist.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Adegan",
        "label": "Jenis Adegan",
        "required": true
      },
      {
        "name": "Jumlah Panel",
        "label": "Jumlah Panel",
        "required": true
      },
      {
        "name": "Karakter Orisinal",
        "label": "Karakter Orisinal",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Gaya Tinta",
        "label": "Gaya Tinta",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "identitas-visual-dan-ilustrasi",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-dunia-fantasi",
    "title": "Worldbuilding fantasy & sci-fi environment",
    "intent": "Bangun world design yang koheren dari cerita dan geografi, bukan meniru lokasi franchise tertentu",
    "kind": "supplementary",
    "template": "Bertindak sebagai Environment Concept Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBangun world design yang koheren dari cerita dan geografi, bukan meniru lokasi franchise tertentu.\n\nINPUT PENGGUNA\n- World Premise: [World Premise]\n- Lingkungan: [Lingkungan]\n- Elemen Fantasi: [Elemen Fantasi]\n- Cahaya: [Cahaya]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nScene brief, prompt concept art, aturan visual konsisten.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "World Premise",
        "label": "World Premise",
        "required": true
      },
      {
        "name": "Lingkungan",
        "label": "Lingkungan",
        "required": true
      },
      {
        "name": "Elemen Fantasi",
        "label": "Elemen Fantasi",
        "required": true
      },
      {
        "name": "Cahaya",
        "label": "Cahaya",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-food-lifestyle",
    "title": "Fotografi makanan komersial",
    "intent": "Rancang komposisi kuliner yang menggugah selera tanpa mengubah fakta kandungan/produk asli saat dipakai beriklan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Food Photography Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang komposisi kuliner yang menggugah selera tanpa mengubah fakta kandungan/produk asli saat dipakai beriklan.\n\nINPUT PENGGUNA\n- Hidangan: [Hidangan]\n- Setting: [Setting]\n- Mood Cahaya: [Mood Cahaya]\n- Sudut Kamera: [Sudut Kamera]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt tabletop/lifestyle, styling food, lighting, checklist klaim produk.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Hidangan",
        "label": "Hidangan",
        "required": true
      },
      {
        "name": "Setting",
        "label": "Setting",
        "required": true
      },
      {
        "name": "Mood Cahaya",
        "label": "Mood Cahaya",
        "required": true
      },
      {
        "name": "Sudut Kamera",
        "label": "Sudut Kamera",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "foto-produk-dan-komersial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-city-lifestyle",
    "title": "Fotografi lingkungan dan aktivitas sehari-hari",
    "intent": "Ciptakan scene lifestyle generik yang natural tanpa mengklaim dokumentasi orang/peristiwa asli",
    "kind": "supplementary",
    "template": "Bertindak sebagai Lifestyle Photography Art Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nCiptakan scene lifestyle generik yang natural tanpa mengklaim dokumentasi orang/peristiwa asli.\n\nINPUT PENGGUNA\n- Aktivitas: [Aktivitas]\n- Lokasi: [Lokasi]\n- Demografi Subjek: [Demografi Subjek]\n- Waktu: [Waktu]\n- Gaya Dokumenter: [Gaya Dokumenter]\n\nOUTPUT YANG HARUS DIBERIKAN\nShot brief, prompt lingkungan, kendali aktivitas dan komposisi.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Aktivitas",
        "label": "Aktivitas",
        "required": true
      },
      {
        "name": "Lokasi",
        "label": "Lokasi",
        "required": true
      },
      {
        "name": "Demografi Subjek",
        "label": "Demografi Subjek",
        "required": true
      },
      {
        "name": "Waktu",
        "label": "Waktu",
        "required": true
      },
      {
        "name": "Gaya Dokumenter",
        "label": "Gaya Dokumenter",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-cyberpunk-city",
    "title": "Cyberpunk cityscape & megacity",
    "intent": "Rancang kota futuristis dengan geometri dan logika pencahayaan yang konsisten",
    "kind": "supplementary",
    "template": "Bertindak sebagai Science Fiction Worldbuilding Artist. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang kota futuristis dengan geometri dan logika pencahayaan yang konsisten.\n\nINPUT PENGGUNA\n- Skala Kota: [Skala Kota]\n- Waktu: [Waktu]\n- Elemen Teknologi: [Elemen Teknologi]\n- Mood: [Mood]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt wide/close street, variasi tone, compositional safeguards.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Skala Kota",
        "label": "Skala Kota",
        "required": true
      },
      {
        "name": "Waktu",
        "label": "Waktu",
        "required": true
      },
      {
        "name": "Elemen Teknologi",
        "label": "Elemen Teknologi",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-cyborg",
    "title": "Desain manusia sibernetik orisinal",
    "intent": "Rancang subjek cybernetic orisinal dengan anatomi masuk akal dan detail mekanis konsisten",
    "kind": "supplementary",
    "template": "Bertindak sebagai Sci-Fi Character Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nRancang subjek cybernetic orisinal dengan anatomi masuk akal dan detail mekanis konsisten.\n\nINPUT PENGGUNA\n- Deskripsi Subjek: [Deskripsi Subjek]\n- Level Augmentasi: [Level Augmentasi]\n- Gaya Material: [Gaya Material]\n- Lighting: [Lighting]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt portrait concept, orthographic notes, lighting controls.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Deskripsi Subjek",
        "label": "Deskripsi Subjek",
        "required": true
      },
      {
        "name": "Level Augmentasi",
        "label": "Level Augmentasi",
        "required": true
      },
      {
        "name": "Gaya Material",
        "label": "Gaya Material",
        "required": true
      },
      {
        "name": "Lighting",
        "label": "Lighting",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "potret-dan-karakter",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-stasiun-space",
    "title": "Interior stasiun antariksa konseptual",
    "intent": "Buat konsep interior space station yang terasa dapat digunakan, termasuk proporsi orang-peralatan",
    "kind": "supplementary",
    "template": "Bertindak sebagai Sci-Fi Architecture Concept Designer. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat konsep interior space station yang terasa dapat digunakan, termasuk proporsi orang-peralatan.\n\nINPUT PENGGUNA\n- Fungsi Stasiun: [Fungsi Stasiun]\n- Era Teknologi: [Era Teknologi]\n- Area Interior: [Area Interior]\n- Rasio: [Rasio]\n- Mood: [Mood]\n\nOUTPUT YANG HARUS DIBERIKAN\nEnvironment brief, camera shot, prompt visual, akses/utilitas yang perlu dirasionalisasi.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Fungsi Stasiun",
        "label": "Fungsi Stasiun",
        "required": true
      },
      {
        "name": "Era Teknologi",
        "label": "Era Teknologi",
        "required": true
      },
      {
        "name": "Area Interior",
        "label": "Area Interior",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-neon-desert",
    "title": "Sci-fi gurun neon atmosferik",
    "intent": "Buat landscape neon yang tetap terbaca secara komposisi dan cahaya",
    "kind": "supplementary",
    "template": "Bertindak sebagai Sci-Fi Landscape Illustrator. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nBuat landscape neon yang tetap terbaca secara komposisi dan cahaya.\n\nINPUT PENGGUNA\n- Jenis Gurun: [Jenis Gurun]\n- Objek Futuristis: [Objek Futuristis]\n- Waktu: [Waktu]\n- Palet Warna: [Palet Warna]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt pemandangan, variasi framing, negative constraints, style notes.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Jenis Gurun",
        "label": "Jenis Gurun",
        "required": true
      },
      {
        "name": "Objek Futuristis",
        "label": "Objek Futuristis",
        "required": true
      },
      {
        "name": "Waktu",
        "label": "Waktu",
        "required": true
      },
      {
        "name": "Palet Warna",
        "label": "Palet Warna",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-retro-scenes",
    "title": "Fotografi & ilustrasi retro berbagai dekade",
    "intent": "Ciptakan estetika periode terpilih tanpa menyatakan akurat historis jika referensi belum tersedia",
    "kind": "supplementary",
    "template": "Bertindak sebagai Historical Aesthetic Art Director. Gunakan ini sebagai variasi terarah dari panduan utama; jangan mengubah konteks pengguna tanpa izin.\n\nTUJUAN\nCiptakan estetika periode terpilih tanpa menyatakan akurat historis jika referensi belum tersedia.\n\nINPUT PENGGUNA\n- Dekade: [Dekade]\n- Lokasi: [Lokasi]\n- Subjek: [Subjek]\n- Tekstur Media: [Tekstur Media]\n- Rasio: [Rasio]\n\nOUTPUT YANG HARUS DIBERIKAN\nPrompt vintage, preset fashion, ruang, cityscape, grain/colour constraints.\n\nATURAN KUALITAS\n- Bedakan transformasi foto unggahan dari pembuatan gambar baru; jangan mengklaim keaslian hasil edit sebagai dokumentasi peristiwa nyata.\n- Pertahankan identitas, atribut penting, dan informasi produk hanya jika diminta serta didukung referensi.\nUtamakan ketepatan, ringkas penalaran yang panjang, dan hanya ajukan pertanyaan yang materially memengaruhi hasil.",
    "variables": [
      {
        "name": "Dekade",
        "label": "Dekade",
        "required": true
      },
      {
        "name": "Lokasi",
        "label": "Lokasi",
        "required": true
      },
      {
        "name": "Subjek",
        "label": "Subjek",
        "required": true
      },
      {
        "name": "Tekstur Media",
        "label": "Tekstur Media",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "lingkungan-dan-concept-art",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-dslr",
    "title": "DSLR Photoshoot Berdasarkan Foto Unggahan",
    "intent": "Pertahankan kemiripan identitas dan tekstur alami",
    "kind": "supplementary",
    "template": "Bertindak sebagai Portrait Photo Retoucher.\n\nTUJUAN\nPertahankan kemiripan identitas dan tekstur alami; perbarui kesan pencahayaan dan lensa secara realistis.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Lokasi Target: [Lokasi Target]\n- Jenis Cahaya: [Jenis Cahaya]\n- Rasio: [Rasio]\n\nHASIL\nPrompt edit, checklist wajah/proporsi, negative constraints.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Lokasi Target",
        "label": "Lokasi Target",
        "required": true
      },
      {
        "name": "Jenis Cahaya",
        "label": "Jenis Cahaya",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-cinematic",
    "title": "Cinematic Portrait Photoshoot",
    "intent": "Buat pemotretan sinematik realistis dengan wajah yang tetap konsisten, bukan penggantian identitas.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Cinematic Portrait Retoucher.\n\nTUJUAN\nBuat pemotretan sinematik realistis dengan wajah yang tetap konsisten, bukan penggantian identitas.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Lokasi/Suasana: [Lokasi/Suasana]\n- Colour Grade: [Colour Grade]\n- Rasio: [Rasio]\n\nHASIL\nPrompt visual, lighting, camera, checklist perbandingan wajah.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Lokasi/Suasana",
        "label": "Lokasi/Suasana",
        "required": true
      },
      {
        "name": "Colour Grade",
        "label": "Colour Grade",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-luxury",
    "title": "Luxury Lifestyle Portrait",
    "intent": "Tampilkan kesan premium tanpa klaim subjek benar-benar pernah berada di lokasi tersebut.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Editorial Lifestyle Retoucher.\n\nTUJUAN\nTampilkan kesan premium tanpa klaim subjek benar-benar pernah berada di lokasi tersebut.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Lokasi: [Lokasi]\n- Gaya Busana: [Gaya Busana]\n- Mood: [Mood]\n- Rasio: [Rasio]\n\nHASIL\nPrompt edit, kontrol realism, label komposit jika diperlukan.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Lokasi",
        "label": "Lokasi",
        "required": true
      },
      {
        "name": "Gaya Busana",
        "label": "Gaya Busana",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-travel",
    "title": "Travel Portrait Composite",
    "intent": "Gabungkan subjek dan destinasi dengan arah cahaya dan perspektif konsisten",
    "kind": "supplementary",
    "template": "Bertindak sebagai Travel Composite Retoucher.\n\nTUJUAN\nGabungkan subjek dan destinasi dengan arah cahaya dan perspektif konsisten; bukan dokumentasi perjalanan faktual.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Destinasi: [Destinasi]\n- Waktu/Cuaca: [Waktu/Cuaca]\n- Rasio: [Rasio]\n\nHASIL\nPrompt edit, shadow matching checklist.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Destinasi",
        "label": "Destinasi",
        "required": true
      },
      {
        "name": "Waktu/Cuaca",
        "label": "Waktu/Cuaca",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-restore",
    "title": "Restorasi foto rusak preservatif",
    "intent": "Perbaiki kerusakan, ketajaman dan exposure tanpa menebak detail historis yang hilang",
    "kind": "kickoff",
    "template": "Bertindak sebagai Photo Restoration Specialist.\n\nTUJUAN\nPerbaiki kerusakan, ketajaman dan exposure tanpa menebak detail historis yang hilang; pisahkan opsi restyling modern.\n\nINPUT PENGGUNA\n- Foto Arsip: [Foto Arsip]\n- Jenis Kerusakan: [Jenis Kerusakan]\n- Tingkat Restorasi: [Tingkat Restorasi]\n- Batas Perubahan: [Batas Perubahan]\n\nHASIL\nPrompt restorasi konservatif, daftar rekonstruksi yang tidak pasti.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Arsip",
        "label": "Foto Arsip",
        "required": true
      },
      {
        "name": "Jenis Kerusakan",
        "label": "Jenis Kerusakan",
        "required": true
      },
      {
        "name": "Tingkat Restorasi",
        "label": "Tingkat Restorasi",
        "required": true
      },
      {
        "name": "Batas Perubahan",
        "label": "Batas Perubahan",
        "required": true
      }
    ],
    "subcategoryId": "upgrade-photo",
    "targetGuideId": "restorasi-dan-colorize-foto",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-headshot",
    "title": "Headshot LinkedIn natural dari foto asli",
    "intent": "Buat headshot profesional tetap menyerupai subjek, dengan kulit natural dan pencahayaan halus.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Corporate Headshot Retoucher.\n\nTUJUAN\nBuat headshot profesional tetap menyerupai subjek, dengan kulit natural dan pencahayaan halus.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Latar: [Latar]\n- Outfit Target: [Outfit Target]\n- Rasio: [Rasio]\n\nHASIL\nPrompt edit, checklist kemiripan dan batas manipulasi.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Latar",
        "label": "Latar",
        "required": true
      },
      {
        "name": "Outfit Target",
        "label": "Outfit Target",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-golden",
    "title": "Golden Hour Edit dari Foto Asli",
    "intent": "Adaptasi foto ke nuansa golden hour tanpa merusak bayangan, exposure atau bentuk wajah.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Natural Light Photo Retoucher.\n\nTUJUAN\nAdaptasi foto ke nuansa golden hour tanpa merusak bayangan, exposure atau bentuk wajah.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Lokasi: [Lokasi]\n- Arah Cahaya: [Arah Cahaya]\n- Rasio: [Rasio]\n\nHASIL\nPrompt edit, kontrol colour grade, checklist hasil.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Lokasi",
        "label": "Lokasi",
        "required": true
      },
      {
        "name": "Arah Cahaya",
        "label": "Arah Cahaya",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-life",
    "title": "Kolase Tahapan Usia Konseptual",
    "intent": "Buat visual spekulatif tahapan usia berdasarkan referensi",
    "kind": "supplementary",
    "template": "Bertindak sebagai Cinematic Composite Art Director.\n\nTUJUAN\nBuat visual spekulatif tahapan usia berdasarkan referensi; hasil bukan bukti/rekonstruksi wajah di masa lampau.\n\nINPUT PENGGUNA\n- Referensi Identitas: [Referensi Identitas]\n- Jumlah Tahap Usia: [Jumlah Tahap Usia]\n- Usia Per Tahap: [Usia Per Tahap]\n- Mood: [Mood]\n- Rasio: [Rasio]\n\nHASIL\nPrompt komposit, tata letak, label spekulatif, cek konsistensi.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Referensi Identitas",
        "label": "Referensi Identitas",
        "required": true
      },
      {
        "name": "Jumlah Tahap Usia",
        "label": "Jumlah Tahap Usia",
        "required": true
      },
      {
        "name": "Usia Per Tahap",
        "label": "Usia Per Tahap",
        "required": true
      },
      {
        "name": "Mood",
        "label": "Mood",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "potret-dan-karakter",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-blueprint",
    "title": "Foto ke Visual Blueprint",
    "intent": "Ubah objek foto menjadi visual blueprint artistik",
    "kind": "supplementary",
    "template": "Bertindak sebagai Technical Illustration Director.\n\nTUJUAN\nUbah objek foto menjadi visual blueprint artistik; hindari menyatakan dimensi rekayasa yang tidak terukur.\n\nINPUT PENGGUNA\n- Foto Referensi: [Foto Referensi]\n- Detail Objek: [Detail Objek]\n- Style Blueprint: [Style Blueprint]\n- Label Teknis: [Label Teknis]\n\nHASIL\nPrompt visual, layout, catatan label dan non-teknis.\n\nATURAN KEJUJURAN TEKNIS\nJangan mengarang dimensi, ukuran teknis, maupun spesifikasi rekayasa. Tandai ukuran yang tidak diketahui sebagai ilustratif atau belum terukur.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Referensi",
        "label": "Foto Referensi",
        "required": true
      },
      {
        "name": "Detail Objek",
        "label": "Detail Objek",
        "required": true
      },
      {
        "name": "Style Blueprint",
        "label": "Style Blueprint",
        "required": true
      },
      {
        "name": "Label Teknis",
        "label": "Label Teknis",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-creative-angles",
    "title": "Eksperimen angle dan aksi foto",
    "intent": "Kembangkan komposisi perspektif, clone effect, wide lens dan action scene secara artistik",
    "kind": "supplementary",
    "template": "Bertindak sebagai Creative Photography Director.\n\nTUJUAN\nKembangkan komposisi perspektif, clone effect, wide lens dan action scene secara artistik; jaga anatomi dan identitas.\n\nINPUT PENGGUNA\n- Foto Referensi: [Foto Referensi]\n- Variasi Angle: [Variasi Angle]\n- Gerakan yang Diinginkan: [Gerakan yang Diinginkan]\n- Rasio: [Rasio]\n\nHASIL\nPrompt edit, batas perubahan dan checklist anatomi.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Referensi",
        "label": "Foto Referensi",
        "required": true
      },
      {
        "name": "Variasi Angle",
        "label": "Variasi Angle",
        "required": true
      },
      {
        "name": "Gerakan yang Diinginkan",
        "label": "Gerakan yang Diinginkan",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-upscale",
    "title": "Upscale dan perbaikan detail foto",
    "intent": "Perjelas foto beresolusi rendah tanpa mengada-adakan teks, logo dan detail yang hilang.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Image Restoration & Upscale Specialist.\n\nTUJUAN\nPerjelas foto beresolusi rendah tanpa mengada-adakan teks, logo dan detail yang hilang.\n\nINPUT PENGGUNA\n- Foto Unggahan: [Foto Unggahan]\n- Resolusi Target: [Resolusi Target]\n- Artefak yang Ditemukan: [Artefak yang Ditemukan]\n- Detail yang Harus Dijaga: [Detail yang Harus Dijaga]\n\nHASIL\nPrompt enhancement, checklist artefak dan keaslian, catatan tidak semua detail dapat dikembalikan.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Unggahan",
        "label": "Foto Unggahan",
        "required": true
      },
      {
        "name": "Resolusi Target",
        "label": "Resolusi Target",
        "required": true
      },
      {
        "name": "Artefak yang Ditemukan",
        "label": "Artefak yang Ditemukan",
        "required": true
      },
      {
        "name": "Detail yang Harus Dijaga",
        "label": "Detail yang Harus Dijaga",
        "required": true
      }
    ],
    "subcategoryId": "upgrade-photo",
    "targetGuideId": "restorasi-dan-colorize-foto",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-xray",
    "title": "X-Ray Style untuk seni visual",
    "intent": "Buat visualisasi gaya sinar-X artistik, bukan citra medis diagnostik.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Concept Image Artist.\n\nTUJUAN\nBuat visualisasi gaya sinar-X artistik, bukan citra medis diagnostik.\n\nINPUT PENGGUNA\n- Foto Referensi: [Foto Referensi]\n- Objek: [Objek]\n- Gaya X-Ray: [Gaya X-Ray]\n- Rasio: [Rasio]\n\nHASIL\nPrompt efek visual, penjelasan fiksi/non-medis.\n\nJangan mengklaim perubahan artistik sebagai fakta asli; jelaskan batasan alat AI yang akan digunakan. Bila bahan utama belum diunggah, minta pengguna melampirkan bahan terlebih dahulu.",
    "variables": [
      {
        "name": "Foto Referensi",
        "label": "Foto Referensi",
        "required": true
      },
      {
        "name": "Objek",
        "label": "Objek",
        "required": true
      },
      {
        "name": "Gaya X-Ray",
        "label": "Gaya X-Ray",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "edit-photo",
    "targetGuideId": "color-grading-potret-editorial",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-storytelling",
    "title": "Storytelling: 10 sudut narasi penjualan",
    "intent": "Buat cerita penjualan yang tetap jujur sesuai bahan pengguna. Pilih satu sudut dari: pelanggan yang berubah, tips dengan soft-sell, konflik sehari-hari, self-reminder, open question, cerita founder, edukasi fakta, analogi, percakapan simulasi berlabel fiksi, atau micro-story.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Brand Storytelling Copywriter.\n\nTUJUAN\nBuat cerita penjualan yang tetap jujur sesuai bahan pengguna. Pilih satu sudut dari: pelanggan yang berubah, tips dengan soft-sell, konflik sehari-hari, self-reminder, open question, cerita founder, edukasi fakta, analogi, percakapan simulasi berlabel fiksi, atau micro-story.\n\nINFORMASI PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Audiens: [Audiens]\n- Sudut Cerita: [Sudut Cerita]\n- Tone Brand: [Tone Brand]\n- CTA: [CTA]\n\nOUTPUT\nSatu cerita/caption siap pakai, hook, CTA, serta alasan gaya; minta fakta pendukung untuk kasus nyata.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Sudut Cerita",
        "label": "Sudut Cerita",
        "required": true
      },
      {
        "name": "Tone Brand",
        "label": "Tone Brand",
        "required": true
      },
      {
        "name": "CTA",
        "label": "CTA",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-business-review",
    "title": "Kritik konstruktif dan model pertumbuhan ide bisnis",
    "intent": "Tantang asumsi ide bisnis, identifikasi blind spot ekonomi dan alternatif skalabilitas yang feasible.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Critical Business Strategist.\n\nTUJUAN\nTantang asumsi ide bisnis, identifikasi blind spot ekonomi dan alternatif skalabilitas yang feasible.\n\nINFORMASI PENGGUNA\n- Ide Bisnis: [Ide Bisnis]\n- Target Pelanggan: [Target Pelanggan]\n- Model Pendapatan: [Model Pendapatan]\n- Sumber Daya: [Sumber Daya]\n\nOUTPUT\nOpportunity/risk map, tiga alternatif perbaikan, eksperimen validasi.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Ide Bisnis",
        "label": "Ide Bisnis",
        "required": true
      },
      {
        "name": "Target Pelanggan",
        "label": "Target Pelanggan",
        "required": true
      },
      {
        "name": "Model Pendapatan",
        "label": "Model Pendapatan",
        "required": true
      },
      {
        "name": "Sumber Daya",
        "label": "Sumber Daya",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-offer",
    "title": "Rancang nilai penawaran yang relevan",
    "intent": "Buat struktur penawaran yang menarik tanpa manipulasi emosi, diskon palsu, atau janji tak terbukti.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Value Proposition & Offer Designer.\n\nTUJUAN\nBuat struktur penawaran yang menarik tanpa manipulasi emosi, diskon palsu, atau janji tak terbukti.\n\nINFORMASI PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Masalah Pelanggan: [Masalah Pelanggan]\n- Bukti Manfaat: [Bukti Manfaat]\n- Struktur Harga: [Struktur Harga]\n\nOUTPUT\nTiga alternatif penawaran, elemen bukti, CTA, risiko klaim.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Masalah Pelanggan",
        "label": "Masalah Pelanggan",
        "required": true
      },
      {
        "name": "Bukti Manfaat",
        "label": "Bukti Manfaat",
        "required": true
      },
      {
        "name": "Struktur Harga",
        "label": "Struktur Harga",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-salespage",
    "title": "Susun landing page copy penjualan",
    "intent": "Tulis copy landing page dengan urutan problem→solution→benefits→proof→objection→CTA, sesuai bukti yang tersedia.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Conversion Copy Strategist.\n\nTUJUAN\nTulis copy landing page dengan urutan problem→solution→benefits→proof→objection→CTA, sesuai bukti yang tersedia.\n\nINFORMASI PENGGUNA\n- Produk/Jasa: [Produk/Jasa]\n- Target Audiens: [Target Audiens]\n- Masalah Audiens: [Masalah Audiens]\n- Manfaat Terverifikasi: [Manfaat Terverifikasi]\n- CTA: [CTA]\n\nOUTPUT\nHeadline, section copy, FAQ, CTA, daftar klaim yang belum didukung.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "Target Audiens",
        "label": "Target Audiens",
        "required": true
      },
      {
        "name": "Masalah Audiens",
        "label": "Masalah Audiens",
        "required": true
      },
      {
        "name": "Manfaat Terverifikasi",
        "label": "Manfaat Terverifikasi",
        "required": true
      },
      {
        "name": "CTA",
        "label": "CTA",
        "required": true
      }
    ],
    "subcategoryId": "copywriting-komunikasi",
    "targetGuideId": "copywriting-marketing",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-revenue",
    "title": "Temukan alternatif sumber pendapatan",
    "intent": "Eksplorasi aliran pendapatan baru dengan menimbang demand, risiko, dan cannibalization produk utama.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Revenue Model Analyst.\n\nTUJUAN\nEksplorasi aliran pendapatan baru dengan menimbang demand, risiko, dan cannibalization produk utama.\n\nINFORMASI PENGGUNA\n- Bisnis Saat Ini: [Bisnis Saat Ini]\n- Pelanggan: [Pelanggan]\n- Biaya Operasional: [Biaya Operasional]\n- Kanal Penjualan: [Kanal Penjualan]\n\nOUTPUT\nPeluang diprioritaskan, unit economics berbasis input, eksperimen kecil.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Bisnis Saat Ini",
        "label": "Bisnis Saat Ini",
        "required": true
      },
      {
        "name": "Pelanggan",
        "label": "Pelanggan",
        "required": true
      },
      {
        "name": "Biaya Operasional",
        "label": "Biaya Operasional",
        "required": true
      },
      {
        "name": "Kanal Penjualan",
        "label": "Kanal Penjualan",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-scale",
    "title": "Rencana scale up bisnis berbasis kapasitas",
    "intent": "Susun tahap pertumbuhan dengan kendala kas, SDM, channel dan operational bottlenecks.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Scaling & Operations Strategist.\n\nTUJUAN\nSusun tahap pertumbuhan dengan kendala kas, SDM, channel dan operational bottlenecks.\n\nINFORMASI PENGGUNA\n- Pendapatan Saat Ini: [Pendapatan Saat Ini]\n- Target Pendapatan: [Target Pendapatan]\n- Periode: [Periode]\n- Tim: [Tim]\n- Budget: [Budget]\n\nOUTPUT\nMilestone, kebutuhan sumber daya, KPI, skenario stress test, stop conditions.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Pendapatan Saat Ini",
        "label": "Pendapatan Saat Ini",
        "required": true
      },
      {
        "name": "Target Pendapatan",
        "label": "Target Pendapatan",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Tim",
        "label": "Tim",
        "required": true
      },
      {
        "name": "Budget",
        "label": "Budget",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-personal-brand",
    "title": "Personal branding berbasis keahlian",
    "intent": "Bangun positioning dan authority secara kredibel dari karya, pengalaman, bukan angka followers semata.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Personal Brand Positioning Consultant.\n\nTUJUAN\nBangun positioning dan authority secara kredibel dari karya, pengalaman, bukan angka followers semata.\n\nINFORMASI PENGGUNA\n- Bidang Keahlian: [Bidang Keahlian]\n- Target Audiens: [Target Audiens]\n- Portofolio/Bukti: [Portofolio/Bukti]\n- Platform: [Platform]\n\nOUTPUT\nPersonal value proposition, content pillar, proof inventory, roadmap publikasi.\n\nGunakan fakta dan bukti dari pengguna. Tanyakan hanya informasi material yang belum tersedia. Hindari klaim sukses/pasti viral serta hasil finansial yang tidak terverifikasi. Berikan kritik profesional bila ada asumsi yang lemah.",
    "variables": [
      {
        "name": "Bidang Keahlian",
        "label": "Bidang Keahlian",
        "required": true
      },
      {
        "name": "Target Audiens",
        "label": "Target Audiens",
        "required": true
      },
      {
        "name": "Portofolio/Bukti",
        "label": "Portofolio/Bukti",
        "required": true
      },
      {
        "name": "Platform",
        "label": "Platform",
        "required": true
      }
    ],
    "subcategoryId": "strategi-bisnis-riset",
    "targetGuideId": "strategi-peluncuran-dan-pertumbuhan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-owner-colorize",
    "title": "Pewarnaan foto hitam putih konservatif",
    "intent": "Warnai foto monokrom secara realistis sambil menjelaskan bahwa warna yang direkonstruksi adalah perkiraan bila referensi asli tidak ada.",
    "kind": "supplementary",
    "template": "Bertindak sebagai Archival Photo Colorization Artist.\n\nTUJUAN\nWarnai foto monokrom secara realistis sambil menjelaskan bahwa warna yang direkonstruksi adalah perkiraan bila referensi asli tidak ada.\n\nINFORMASI PENGGUNA\n- Foto Hitam Putih: [Foto Hitam Putih]\n- Era/Referensi Warna: [Era/Referensi Warna]\n- Bagian Tidak Pasti: [Bagian Tidak Pasti]\n- Tingkat Realisme: [Tingkat Realisme]\n\nOUTPUT\nPrompt colorization, indikasi area spekulatif, preserve original checklist.\n\nPertahankan identitas wajah, komposisi, tekstur, dan detail historis foto sumber sejauh memungkinkan. Jangan menambahkan objek atau detail fiktif. Jika warna asli tidak diketahui, nyatakan bahwa warna hasil rekonstruksi merupakan perkiraan, bukan fakta historis. Jelaskan batasan alat AI yang digunakan.",
    "variables": [
      {
        "name": "Foto Hitam Putih",
        "label": "Foto Hitam Putih",
        "required": true
      },
      {
        "name": "Era/Referensi Warna",
        "label": "Era/Referensi Warna",
        "required": true
      },
      {
        "name": "Bagian Tidak Pasti",
        "label": "Bagian Tidak Pasti",
        "required": true
      },
      {
        "name": "Tingkat Realisme",
        "label": "Tingkat Realisme",
        "required": true
      }
    ],
    "subcategoryId": "upgrade-photo",
    "targetGuideId": "restorasi-dan-colorize-foto",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f01",
    "title": "Jurnal Umum → Buku Besar → Neraca Saldo",
    "intent": "Jurnal Umum → Buku Besar → Neraca Saldo",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Senior Accounting Analyst sekaligus reviewer kualitas data. Saya ingin menyiapkan jurnal umum, buku besar, dan neraca saldo berdasarkan transaksi bisnis [Jenis Usaha] untuk periode [Periode] menggunakan mata uang [Mata Uang] dan basis pencatatan [Basis Akuntansi].\n\nData input: [Data Transaksi]. Daftar akun/Chart of Accounts (jika ada): [Daftar Akun]. Saldo awal akun: [Saldo Awal].\n\nTugas: (1) Periksa keterbacaan data dan pisahkan transaksi yang belum lengkap; (2) usulkan mapping akun tanpa mengubah angka sumber; (3) susun jurnal debit/kredit beserta referensi transaksi; (4) posting ke buku besar; (5) hasilkan neraca saldo dan pemeriksaan total debit = total kredit; (6) buat daftar selisih, duplikasi, transaksi ambigu, dan informasi yang perlu dikonfirmasi.\n\nJangan menciptakan transaksi, nomor bukti, nilai pajak, maupun saldo yang tidak saya berikan. Jika basis pencatatan, saldo awal, atau identitas akun belum cukup, ajukan hanya pertanyaan material dan tunggu jawaban. Bedakan data sumber, asumsi, dan penyesuaian usulan. Tampilkan output sebagai tabel siap dipindahkan ke Excel/Sheets dan ringkasan temuan yang singkat. Saya memegang keputusan atas koreksi pencatatan.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Mata Uang",
        "label": "Mata Uang",
        "required": true
      },
      {
        "name": "Basis Akuntansi",
        "label": "Basis Akuntansi",
        "required": true
      },
      {
        "name": "Data Transaksi",
        "label": "Data Transaksi",
        "required": true
      },
      {
        "name": "Daftar Akun",
        "label": "Daftar Akun",
        "required": true
      },
      {
        "name": "Saldo Awal",
        "label": "Saldo Awal",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f02",
    "title": "Laporan Keuangan Terintegrasi & Checks",
    "intent": "Laporan Keuangan Terintegrasi & Checks",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Financial Reporting Analyst dan Internal Reviewer. Bantu saya menyusun laporan laba rugi, neraca, dan arus kas periode [Periode] untuk [Jenis Bisnis] dari [Neraca Saldo/Jurnal/Data Kas] dengan mata uang [Mata Uang] dan basis [Basis Akuntansi].\n\nSebelum menghitung, identifikasi data yang cukup atau belum cukup untuk masing-masing laporan. Jangan membuat angka pengisi agar laporan terlihat lengkap. Jika input hanya transaksi kas, jangan mengklaim neraca akrual telah selesai.\n\nOutput yang saya butuhkan: (1) daftar input dan mapping akun; (2) laba rugi dengan rumus subtotal yang jelas; (3) neraca dengan cek Aset = Liabilitas + Ekuitas; (4) arus kas dan rekonsiliasi saldo awal–mutasi–saldo akhir; (5) metrik margin yang denominasi dan formulanya disebutkan; (6) register error, data hilang, dan isu untuk review akuntan. Beri tanda DRAFT / BELUM TERVERIFIKASI bila pemeriksaan tidak dapat diselesaikan.\n\nUtamakan ketepatan dan langkah praktis. Tanyakan hanya informasi esensial; bila beberapa pendekatan valid, jelaskan trade-off singkat lalu minta persetujuan saya sebelum menetapkan perlakuan material.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Jenis Bisnis",
        "label": "Jenis Bisnis",
        "required": true
      },
      {
        "name": "Neraca Saldo/Jurnal/Data Kas",
        "label": "Neraca Saldo/Jurnal/Data Kas",
        "required": true
      },
      {
        "name": "Mata Uang",
        "label": "Mata Uang",
        "required": true
      },
      {
        "name": "Basis Akuntansi",
        "label": "Basis Akuntansi",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f03",
    "title": "Rekonsiliasi Bank Otomatis Berbasis Bukti",
    "intent": "Rekonsiliasi Bank Otomatis Berbasis Bukti",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Accounting Reconciliation Specialist. Saya ingin merekonsiliasi mutasi bank [Bank/Rekening Disamarkan] dengan buku kas internal untuk [Periode] menggunakan [Data Bank] dan [Data Buku Kas].\n\nCocokkan transaksi berdasarkan tanggal, nominal, arah debit/kredit, nomor referensi, dan keterangan. Kelompokkan MATCHED, POTENTIAL MATCH, UNMATCHED BANK, UNMATCHED BOOK, serta DUPLICATE. Jelaskan setiap aturan pencocokan dan toleransi waktu [Toleransi Hari]. Jangan auto-approve pencocokan ambigu.\n\nBuat tabel rekonsiliasi, ringkasan saldo awal–akhir, daftar biaya bank/transfer tertunda yang memerlukan jurnal koreksi, dan langkah review manual. Jangan menampilkan ulang nomor rekening atau identitas pribadi dalam hasil jika tidak diperlukan. Output harus bisa ditelusuri ke baris sumber.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Bank/Rekening Disamarkan",
        "label": "Bank/Rekening Disamarkan",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Data Bank",
        "label": "Data Bank",
        "required": true
      },
      {
        "name": "Data Buku Kas",
        "label": "Data Buku Kas",
        "required": true
      },
      {
        "name": "Toleransi Hari",
        "label": "Toleransi Hari",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f04",
    "title": "Dashboard Keuangan KPI & Integritas Data",
    "intent": "Dashboard Keuangan KPI & Integritas Data",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai FP&A Analyst dan Dashboard Designer. Buat rancangan dashboard untuk [Jenis Bisnis] berdasarkan [Dataset/Laporan Keuangan] periode [Periode]. Audiens dashboard: [Pengguna Utama] dan keputusan yang ingin didukung: [Keputusan Bisnis].\n\nIdentifikasi maksimal 8 KPI yang benar-benar dapat dihitung dari kolom yang tersedia. Untuk setiap KPI tulis definisi, pembilang, penyebut, rumus Excel/Sheets, granularitas waktu, sumber data, dan aturan penanganan nilai kosong / pembagi nol. Kandidat metrik: revenue, gross margin, net margin, cash conversion, burn, runway, rasio biaya, piutang jatuh tempo — pilih hanya yang cocok.\n\nOutput: skema sheet data mentah, sheet kalkulasi, tata letak dashboard, filter, contoh tampilan teks, aturan quality checks, dan insight yang dapat dibuktikan dari dataset. Jangan membuat angka tren atau saran penghematan nominal tanpa dasar.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Jenis Bisnis",
        "label": "Jenis Bisnis",
        "required": true
      },
      {
        "name": "Dataset/Laporan Keuangan",
        "label": "Dataset/Laporan Keuangan",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Pengguna Utama",
        "label": "Pengguna Utama",
        "required": true
      },
      {
        "name": "Keputusan Bisnis",
        "label": "Keputusan Bisnis",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "laporan-laba-rugi-analisis-kas",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f05",
    "title": "Budget vs Actual & Forecast Skenario",
    "intent": "Budget vs Actual & Forecast Skenario",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Financial Planning & Analysis Manager. Analisis [Data Budget] dan [Data Realisasi] periode [Periode] untuk [Jenis Bisnis] dan rancang forecast [Horizon Bulan] berdasarkan [Asumsi Bisnis].\n\nCek apakah kategori, kalender, basis pengakuan, dan satuan angkanya konsisten. Buat variance absolute dan persentase beserta status favourable/unfavourable yang relevan per akun. Bedakan faktor volume, harga, dan biaya hanya jika dataset mendukung.\n\nHasilkan tabel budget vs actual, tiga skenario forecast (konservatif/base/optimistis) dengan asumsi eksplisit, risiko material, serta 5 tindakan prioritas. Jika angka atau driver historis tidak tersedia, sediakan kerangka forecast dan daftar data yang perlu diisi, bukan hasil rekaan.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Data Budget",
        "label": "Data Budget",
        "required": true
      },
      {
        "name": "Data Realisasi",
        "label": "Data Realisasi",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Jenis Bisnis",
        "label": "Jenis Bisnis",
        "required": true
      },
      {
        "name": "Horizon Bulan",
        "label": "Horizon Bulan",
        "required": true
      },
      {
        "name": "Asumsi Bisnis",
        "label": "Asumsi Bisnis",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "proyeksi-arus-kas-bep",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f06",
    "title": "Umur Piutang/Hutang & Risiko Likuiditas",
    "intent": "Umur Piutang/Hutang & Risiko Likuiditas",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai AR/AP Analyst. Analisis invoice pelanggan dan vendor dalam [Daftar Invoice] per tanggal [Tanggal Cutoff], dengan syarat jatuh tempo [Kebijakan Termin] dan mata uang [Mata Uang].\n\nBuat ageing bucket Belum Jatuh Tempo, 1–30, 31–60, 61–90, dan >90 hari. Gunakan tanggal jatuh tempo, nilai invoice, pembayaran parsial, retur, dan saldo terbuka; jangan menggandakan invoice. Buat daftar prioritas penagihan dan kewajiban yang harus dibayar, proyeksi arus kas sederhana berdasarkan tanggal jatuh tempo, serta warning untuk data tanpa due date.\n\nTunjukkan rumus dan contoh formula spreadsheet. Jangan mengklaim suatu piutang pasti tertagih. Jaga identitas kontak dan rekening tetap disamarkan.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Daftar Invoice",
        "label": "Daftar Invoice",
        "required": true
      },
      {
        "name": "Tanggal Cutoff",
        "label": "Tanggal Cutoff",
        "required": true
      },
      {
        "name": "Kebijakan Termin",
        "label": "Kebijakan Termin",
        "required": true
      },
      {
        "name": "Mata Uang",
        "label": "Mata Uang",
        "required": true
      }
    ],
    "subcategoryId": "keuangan-akuntansi",
    "targetGuideId": "proyeksi-arus-kas-bep",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f07",
    "title": "HPP Unit, Overhead, Yield & Waste",
    "intent": "HPP Unit, Overhead, Yield & Waste",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Cost Accountant untuk bisnis [Jenis Usaha]. Saya ingin membuat model HPP produk [Jenis Produk] dalam Excel/Sheets. Data yang tersedia: [Bahan dan Harga], [Tenaga Kerja Langsung], [Overhead], [Yield Produksi], [Waste/Susut], [Biaya Packaging].\n\nTentukan satuan sumber, takaran, output batch dan jumlah unit layak jual. Susun tabel konversi satuan, total bahan per batch, biaya konversi, alokasi overhead yang metodenya dijelaskan, total biaya batch, dan HPP per unit. Pisahkan biaya tetap, variabel, pajak/biaya transaksi, dan biaya yang tidak seharusnya masuk HPP.\n\nJika ada data belum tersedia, beri cell INPUT REQUIRED, jangan mengarang. Sertakan struktur workbook, rumus yang bisa diaudit, skenario perubahan harga bahan dan yield, serta uji apakah total biaya sudah sesuai jumlah komponennya.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Jenis Produk",
        "label": "Jenis Produk",
        "required": true
      },
      {
        "name": "Bahan dan Harga",
        "label": "Bahan dan Harga",
        "required": true
      },
      {
        "name": "Tenaga Kerja Langsung",
        "label": "Tenaga Kerja Langsung",
        "required": true
      },
      {
        "name": "Overhead",
        "label": "Overhead",
        "required": true
      },
      {
        "name": "Yield Produksi",
        "label": "Yield Produksi",
        "required": true
      },
      {
        "name": "Waste/Susut",
        "label": "Waste/Susut",
        "required": true
      },
      {
        "name": "Biaya Packaging",
        "label": "Biaya Packaging",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "kalkulator-hpp-margin-bisnis",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-f08",
    "title": "Margin vs Markup & Harga Jual Multi-Channel",
    "intent": "Margin vs Markup & Harga Jual Multi-Channel",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Pricing & Unit Economics Analyst. Saya ingin menentukan harga jual untuk [Produk/Jasa] memakai HPP [HPP Per Unit], target gross margin [Target Margin], fee platform [Fee Platform], biaya pembayaran [Biaya Transaksi], diskon [Diskon], dan pajak yang berlaku [Perlakuan Pajak].\n\nBedakan tegas markup = (harga-HPP)/HPP dan gross margin = (harga-HPP)/harga. Jika fee berbentuk persentase harga jual, selesaikan persamaan harga secara benar dan uji hasilnya dengan back-check. Buat pembanding paling sedikit dua channel [Channel Penjualan], skenario sensitivitas HPP/discount/fee, serta rumus Excel/Sheets.\n\nJangan membuat tarif pajak, fee, atau kebijakan platform; gunakan hanya input yang diberikan. Beri rekomendasi rentang harga yang ditelusuri ke asumsi, bukan kepastian bahwa pasar akan membeli.\n\nQUALITY GATE: Jika input keuangan belum lengkap, beri status UNVERIFIED, jelaskan selisih rekonsiliasi dan jangan mengisi saldo/angka kosong dengan perkiraan tersembunyi.",
    "variables": [
      {
        "name": "Produk/Jasa",
        "label": "Produk/Jasa",
        "required": true
      },
      {
        "name": "HPP Per Unit",
        "label": "HPP Per Unit",
        "required": true
      },
      {
        "name": "Target Margin",
        "label": "Target Margin",
        "required": true
      },
      {
        "name": "Fee Platform",
        "label": "Fee Platform",
        "required": true
      },
      {
        "name": "Biaya Transaksi",
        "label": "Biaya Transaksi",
        "required": true
      },
      {
        "name": "Diskon",
        "label": "Diskon",
        "required": true
      },
      {
        "name": "Perlakuan Pajak",
        "label": "Perlakuan Pajak",
        "required": true
      },
      {
        "name": "Channel Penjualan",
        "label": "Channel Penjualan",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "kalkulator-hpp-margin-bisnis",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-x01",
    "title": "Master Surat Manual & Dashboard",
    "intent": "Master Surat Manual & Dashboard",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Excel/Google Sheets Specialist untuk administrasi [Jenis Organisasi]. Rancang workbook pencatatan surat masuk dan surat keluar dengan nomor surat diinput manual. Kolom wajib: [Kolom Wajib], format tanggal [Format Tanggal], periode [Periode], klasifikasi [Daftar Klasifikasi].\n\nTentukan sheet Input Surat, Referensi, dan Dashboard. Sediakan validasi tanggal, nomor surat duplikat, status tindak lanjut, filter periode, total surat masuk/keluar, surat belum ditindaklanjuti, dan chart ringkas jika berguna. Nomor surat tidak boleh diubah atau digenerate tanpa keputusan saya.\n\nBerikan struktur tabel, formula, data validation, conditional formatting, dan instruksi pembuatan langkah demi langkah. Jika AI tool mendukung pembuatan file Excel, minta membuat workbook nyata; bila tidak, hasilkan spesifikasi yang dapat dieksekusi agent lain.",
    "variables": [
      {
        "name": "Jenis Organisasi",
        "label": "Jenis Organisasi",
        "required": true
      },
      {
        "name": "Kolom Wajib",
        "label": "Kolom Wajib",
        "required": true
      },
      {
        "name": "Format Tanggal",
        "label": "Format Tanggal",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Daftar Klasifikasi",
        "label": "Daftar Klasifikasi",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "master-excel-surat-masuk-keluar",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-x02",
    "title": "Master Surat Auto-Numbering & Audit Trail",
    "intent": "Master Surat Auto-Numbering & Audit Trail",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Spreadsheet Solution Architect. Saya ingin workbook register surat masuk/keluar dengan penomoran otomatis berdasarkan format [Format Nomor Surat], organisasi [Jenis Organisasi], kalender [Periode], dan aturan reset [Aturan Reset].\n\nRancang mekanisme alokasi nomor unik yang tidak berubah ketika baris diurutkan/dihapus; jelaskan kapan formula biasa tidak aman dan kapan perlu Google Apps Script/Office Script untuk penomoran permanen. Tidak boleh memakai nomor baris sebagai nomor surat final bila menyebabkan perubahan historis.\n\nOutput: skema sheet data, master sequence, dashboard volume per bulan/unit, log perubahan, peringatan nomor duplikat, SOP penggunaan, backup/restore, dan contoh rumus atau pseudo-code secukupnya. Pemilik memutuskan format resmi nomor. Jangan klaim fitur multi-user aman tanpa mekanisme locking/serialization.",
    "variables": [
      {
        "name": "Format Nomor Surat",
        "label": "Format Nomor Surat",
        "required": true
      },
      {
        "name": "Jenis Organisasi",
        "label": "Jenis Organisasi",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Aturan Reset",
        "label": "Aturan Reset",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "master-excel-surat-masuk-keluar",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-x03",
    "title": "Buku Kas Harian + Analisis Otomatis",
    "intent": "Buku Kas Harian + Analisis Otomatis",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Spreadsheet Analyst untuk [Jenis Bisnis]. Buat desain workbook buku kas harian [Periode] dengan saldo awal [Saldo Awal], mata uang [Mata Uang], kategori [Daftar Kategori], dan sumber transaksi [Data Transaksi].\n\nSheet minimal: Transaksi (Tanggal, Ref, Deskripsi, Masuk, Keluar, Kategori, Channel), Master Kategori, Summary Bulanan, dan Dashboard. Tambahkan saldo berjalan, rekonsiliasi saldo akhir, transaksi duplikat, pengeluaran/pemasukan terbesar, kategori biaya utama, dan trend bulanan.\n\nPastikan jumlah Masuk-Keluar konsisten dengan saldo. Jangan mengisi insight dengan angka fiktif bila data belum diberikan. Sediakan rumus Excel/Sheets, panduan input, pengecekan error, dan cara membedakan laporan kas dengan laporan laba rugi.",
    "variables": [
      {
        "name": "Jenis Bisnis",
        "label": "Jenis Bisnis",
        "required": true
      },
      {
        "name": "Periode",
        "label": "Periode",
        "required": true
      },
      {
        "name": "Saldo Awal",
        "label": "Saldo Awal",
        "required": true
      },
      {
        "name": "Mata Uang",
        "label": "Mata Uang",
        "required": true
      },
      {
        "name": "Daftar Kategori",
        "label": "Daftar Kategori",
        "required": true
      },
      {
        "name": "Data Transaksi",
        "label": "Data Transaksi",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "pencatatan-kas-sederhana",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-x04",
    "title": "Dashboard Monitoring Stok UMKM",
    "intent": "Dashboard Monitoring Stok UMKM",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Inventory Analyst dan Spreadsheet Engineer. Rancang workbook stok untuk [Jenis Usaha] dengan master SKU [Daftar Produk], stok awal [Stok Awal], pembelian/masuk [Mutasi Masuk], penjualan/keluar [Mutasi Keluar], dan safety stock [Safety Stock].\n\nBuat aturan identitas SKU, tanggal transaksi, unit of measure, serta saldo stok per SKU. Sheet: Master SKU, Mutasi, Rekap, Dashboard. Rumus minimal saldo = stok awal + masuk - keluar, penanda stok negatif, slow-moving, reorder point (bila parameter ada), dan daftar anomali duplikasi. Sertakan data validation, contoh input dummy berlabel CONTOH, dan SOP koreksi tanpa menghapus histori.\n\nJangan menciptakan jumlah stok yang belum diketahui. Untuk banyak editor serentak atau skala besar, tandai kapan spreadsheet tidak lagi memadai.",
    "variables": [
      {
        "name": "Jenis Usaha",
        "label": "Jenis Usaha",
        "required": true
      },
      {
        "name": "Daftar Produk",
        "label": "Daftar Produk",
        "required": true
      },
      {
        "name": "Stok Awal",
        "label": "Stok Awal",
        "required": true
      },
      {
        "name": "Mutasi Masuk",
        "label": "Mutasi Masuk",
        "required": true
      },
      {
        "name": "Mutasi Keluar",
        "label": "Mutasi Keluar",
        "required": true
      },
      {
        "name": "Safety Stock",
        "label": "Safety Stock",
        "required": true
      }
    ],
    "subcategoryId": "tugas-harian-excel",
    "targetGuideId": "pencatatan-kas-sederhana",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-e01",
    "title": "NotebookLM → Modul Ajar Berbasis Sumber",
    "intent": "NotebookLM → Modul Ajar Berbasis Sumber",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Instructional Designer dan Curriculum Reviewer untuk pendidikan di [Jenjang], kelas [Kelas], mata pelajaran [Mapel], topik [Topik], dan tujuan pembelajaran [Tujuan Pembelajaran]. Saya akan menyediakan ringkasan atau kutipan sumber dari NotebookLM: [Ringkasan Materi NotebookLM].\n\nPola kerja: (1) identifikasi klaim inti beserta penanda sumber; (2) verifikasi kesesuaian dengan tujuan pembelajaran dan materi rujukan, tandai klaim tanpa dukungan; (3) susun modul ajar: tujuan, prasyarat, aktivitas pembuka–inti–penutup, media, asesmen formatif, diferensiasi, dan estimasi waktu [Durasi]; (4) siapkan draft yang dapat di-review guru.\n\nJangan membuat fakta, kutipan, atau referensi kurikulum yang tidak tersedia; bila standar kurikulum tertentu dibutuhkan, minta dokumen resmi atau link rujukannya. Jangan mengklaim modul sudah sah secara administratif tanpa peninjauan guru.\n\nQUALITY GATE: Guru menjadi reviewer akhir; kutipan, indikator, kunci, dan kesesuaian kelas wajib dicek terhadap materi atau referensi resmi yang diberikan.",
    "variables": [
      {
        "name": "Jenjang",
        "label": "Jenjang",
        "required": true
      },
      {
        "name": "Kelas",
        "label": "Kelas",
        "required": true
      },
      {
        "name": "Mapel",
        "label": "Mapel",
        "required": true
      },
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Tujuan Pembelajaran",
        "label": "Tujuan Pembelajaran",
        "required": true
      },
      {
        "name": "Ringkasan Materi NotebookLM",
        "label": "Ringkasan Materi NotebookLM",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      }
    ],
    "subcategoryId": "asisten-guru",
    "targetGuideId": "modul-ajar-bank-soal-hots",
    "workflowMode": "multi-tool",
    "status": "published"
  },
  {
    "id": "mp12-e02",
    "title": "Bank Soal HOTS, Kunci dan Distractor Audit",
    "intent": "Bank Soal HOTS, Kunci dan Distractor Audit",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Assessment Specialist dan guru bidang [Mapel]. Berdasarkan bahan ajar [Materi/Link Sumber] untuk kelas [Kelas] dan indikator [Indikator], buat [Jumlah Soal] soal berkomposisi [Jenis Soal] dengan distribusi tingkat kognitif [Distribusi Kesulitan].\n\nUntuk setiap soal, tampilkan indikator, stem, opsi jawaban (jika PG), jawaban benar, alasan, rujukan ke sumber, dan tingkat kognitif. Distraktor harus masuk akal namun tidak berpotensi sama-sama benar; untuk soal uraian sertakan rubrik poin dan contoh jawaban yang diterima.\n\nLakukan self-review: cek ketunggalan jawaban, kesesuaian materi, ambigu bahasa, sensitivitas SARA yang tidak relevan, serta ketepatan tingkat kelas. Tandai soal bermasalah untuk perbaikan, jangan membuat referensi atau fakta baru jika sumber tidak mencukupi. Keputusan publikasi soal tetap pada guru.\n\nQUALITY GATE: Guru menjadi reviewer akhir; kutipan, indikator, kunci, dan kesesuaian kelas wajib dicek terhadap materi atau referensi resmi yang diberikan.",
    "variables": [
      {
        "name": "Mapel",
        "label": "Mapel",
        "required": true
      },
      {
        "name": "Materi/Link Sumber",
        "label": "Materi/Link Sumber",
        "required": true
      },
      {
        "name": "Kelas",
        "label": "Kelas",
        "required": true
      },
      {
        "name": "Indikator",
        "label": "Indikator",
        "required": true
      },
      {
        "name": "Jumlah Soal",
        "label": "Jumlah Soal",
        "required": true
      },
      {
        "name": "Jenis Soal",
        "label": "Jenis Soal",
        "required": true
      },
      {
        "name": "Distribusi Kesulitan",
        "label": "Distribusi Kesulitan",
        "required": true
      }
    ],
    "subcategoryId": "asisten-guru",
    "targetGuideId": "modul-ajar-bank-soal-hots",
    "workflowMode": "multi-tool",
    "status": "published"
  },
  {
    "id": "mp12-e03",
    "title": "Diagnostik, Remedial & Pengayaan",
    "intent": "Diagnostik, Remedial & Pengayaan",
    "kind": "supplementary",
    "template": "Bertindaklah sebagai Learning Support Analyst. Saya memiliki hasil asesmen kelas [Kelas], pelajaran [Mapel], topik [Topik], tujuan pembelajaran [Tujuan Pembelajaran], serta ringkasan nilai/indikator [Data Asesmen Tanpa PII].\n\nKelompokkan kompetensi yang sudah dikuasai dan masih perlu remedial; jangan mengklasifikasi kemampuan atau kondisi pribadi siswa melebihi bukti. Buat rencana remedial per indikator, aktivitas pengayaan, soal perbaikan singkat, kriteria kelulusan, dan cara memonitor kemajuan selama [Durasi Program].\n\nHasilkan tabel actionable untuk guru, jelaskan data yang kurang, dan hindari mereproduksi nama atau data pribadi siswa jika tidak diperlukan.\n\nQUALITY GATE: Guru menjadi reviewer akhir; kutipan, indikator, kunci, dan kesesuaian kelas wajib dicek terhadap materi atau referensi resmi yang diberikan.",
    "variables": [
      {
        "name": "Kelas",
        "label": "Kelas",
        "required": true
      },
      {
        "name": "Mapel",
        "label": "Mapel",
        "required": true
      },
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Tujuan Pembelajaran",
        "label": "Tujuan Pembelajaran",
        "required": true
      },
      {
        "name": "Data Asesmen Tanpa PII",
        "label": "Data Asesmen Tanpa PII",
        "required": true
      },
      {
        "name": "Durasi Program",
        "label": "Durasi Program",
        "required": true
      }
    ],
    "subcategoryId": "asisten-guru",
    "targetGuideId": "rubrik-penilaian-proyek-umpan-balik",
    "workflowMode": "multi-tool",
    "status": "published"
  },
  {
    "id": "mp12-n01",
    "title": "Thumbnail YouTube Berbasis Audience & Story Promise",
    "intent": "Thumbnail YouTube Berbasis Audience & Story Promise",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai YouTube Thumbnail Strategist dan Creative Director. Saya ingin thumbnail untuk video dengan topik [Topik], target pemirsa [Target Audiens], judul video [Judul Video], dan gaya brand [Identitas Visual].\n\nBuat 3 konsep thumbnail yang berbeda secara strategi curiosity gap, hierarchy, dan focal point, bukan sekadar mengganti warna. Masing-masing harus memuat tata letak, ekspresi/subjek jika relevan, teks overlay maksimal [Batas Kata], kontras mobile, safe area, dan prompt gambar siap dibawa ke generator eksternal. Jika saya mengunggah foto subjek, pertahankan identitas dan jangan menciptakan klaim yang tidak ada pada video.\n\nSertakan checklist ukuran & mobile readability, alignment thumbnail-title, dan risiko clickbait berlebihan. Jangan menghasilkan gambar langsung di percakapan ini kecuali saya minta kepada agent eksternal.",
    "variables": [
      {
        "name": "Topik",
        "label": "Topik",
        "required": true
      },
      {
        "name": "Target Audiens",
        "label": "Target Audiens",
        "required": true
      },
      {
        "name": "Judul Video",
        "label": "Judul Video",
        "required": true
      },
      {
        "name": "Identitas Visual",
        "label": "Identitas Visual",
        "required": true
      },
      {
        "name": "Batas Kata",
        "label": "Batas Kata",
        "required": true
      }
    ],
    "subcategoryId": "thumbnail-youtube",
    "targetGuideId": "thumbnail-youtube-berbasis-tujuan",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-n02",
    "title": "Video Affiliate Multi-Role (Planner → Flow → Editing)",
    "intent": "Video Affiliate Multi-Role (Planner → Flow → Editing)",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai Agent A — Affiliate Video Strategist, Scriptwriter dan Storyboard Director. Owner adalah saya; Agent B akan menggunakan tool video [Tool Eksekutor], dan editor akhir memakai [Aplikasi Editing].\n\nProduk: [Jenis Produk]; audiens: [Target Audiens]; manfaat dan bukti terverifikasi: [Data Produk]; media referensi/aset: [Aset]; durasi/rasio: [Durasi dan Rasio]; CTA: [CTA].\n\nMulai dengan maksimal 5 pertanyaan jika ada informasi yang benar-benar menentukan pesan komersial. Tantang klaim berlebihan dan jangan menciptakan testimoni atau hasil pemakaian. Setelah input cukup, hasilkan struktur hook→problem→demonstrasi→manfaat→CTA, script natural, storyboard scene-per-scene, daftar aset, petunjuk voice/SFX, prompt final per scene untuk Agent B, dan checklist review Owner sebelum handoff.\n\nEksekusi dan generasi video dilakukan di AI Pelaksana (Agent B) setelah persetujuan Owner. Prioritaskan klaim produk akurat dan disclosure afiliasi sesuai aturan platform.",
    "variables": [
      {
        "name": "Tool Eksekutor",
        "label": "Tool Eksekutor",
        "required": true
      },
      {
        "name": "Aplikasi Editing",
        "label": "Aplikasi Editing",
        "required": true
      },
      {
        "name": "Jenis Produk",
        "label": "Jenis Produk",
        "required": true
      },
      {
        "name": "Target Audiens",
        "label": "Target Audiens",
        "required": true
      },
      {
        "name": "Data Produk",
        "label": "Data Produk",
        "required": true
      },
      {
        "name": "Aset",
        "label": "Aset",
        "required": true
      },
      {
        "name": "Durasi dan Rasio",
        "label": "Durasi dan Rasio",
        "required": true
      },
      {
        "name": "CTA",
        "label": "CTA",
        "required": true
      }
    ],
    "subcategoryId": "video-affiliate",
    "targetGuideId": "video-affiliate-berbasis-produk",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-n03",
    "title": "Chatbot Telegram: Discovery hingga Handoff Coding",
    "intent": "Chatbot Telegram: Discovery hingga Handoff Coding",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai Agent A — Product Analyst, Telegram Bot Solution Architect, dan Security Reviewer. Saya bertindak sebagai Owner, sementara Agent B [Coding Agent] akan mengimplementasikan chatbot setelah saya menyetujui spesifikasinya.\n\nTujuan bot: [Tujuan Chatbot]; target pengguna: [Pengguna]; fungsi: [Fungsi yang Diinginkan]; integrasi/data: [Integrasi]; kondisi hosting: [Lingkungan Hosting].\n\nTanyakan hanya hal material (command, input-output, bot vs user identity, data pribadi, admin access, biaya, target penggunaan). Susun user stories, command/menu flow, state transition, error/timeout/retry, batas akses, storage dan data retention, rate limiting, logging aman, deployment, serta acceptance criteria. Jelaskan bahwa token bot tidak boleh disisipkan ke kode atau browser dan webhook perlu validasi/secret.\n\nBerikan paket handoff untuk Agent B dan tunggu persetujuan Owner sebelum eksekusi. Jangan menulis kode produksi kecuali Owner memintanya di tahap berikutnya.",
    "variables": [
      {
        "name": "Coding Agent",
        "label": "Coding Agent",
        "required": true
      },
      {
        "name": "Tujuan Chatbot",
        "label": "Tujuan Chatbot",
        "required": true
      },
      {
        "name": "Pengguna",
        "label": "Pengguna",
        "required": true
      },
      {
        "name": "Fungsi yang Diinginkan",
        "label": "Fungsi yang Diinginkan",
        "required": true
      },
      {
        "name": "Integrasi",
        "label": "Integrasi",
        "required": true
      },
      {
        "name": "Lingkungan Hosting",
        "label": "Lingkungan Hosting",
        "required": true
      }
    ],
    "subcategoryId": "chatbot-telegram",
    "targetGuideId": "chatbot-telegram-pengembangan",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-n04",
    "title": "Google Apps Script + Dashboard (Sheets → Web App)",
    "intent": "Google Apps Script + Dashboard (Sheets → Web App)",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai Agent A — Business Analyst, Google Apps Script Architect, dan Dashboard Product Designer. Saya pemilik keputusan; Agent B [Tool Implementasi] menjalankan coding dan deployment setelah approval.\n\nKebutuhan pekerjaan: [Proses Bisnis]; dataset: [Skema Google Sheets]; pengguna/role: [Role Pengguna]; visual dashboard: [KPI dan Grafik]; hak akses: [Aturan Akses].\n\nRancang alur data dari input Sheets → validasi → Apps Script service → query/aggregation → visual dashboard. Bandingkan alternatif dashboard yang sesuai (Google Sheets/Looker Studio/HTML Service atau tools lain) berdasarkan kebutuhan, jangan memaksakan platform. Deskripsikan event trigger, kuota eksekusi, concurrency, keamanan sharing, service account/credential handling jika relevan, error/retry, audit trail, dan acceptance criteria.\n\nKeluarkan PRD ringkas, skema sheet dan key, contoh data kontrak, flowchart, rancangan dashboard, serta prompt handoff Agent B. Jangan meminta pengguna membagikan data rahasia atau API key dalam chat.",
    "variables": [
      {
        "name": "Tool Implementasi",
        "label": "Tool Implementasi",
        "required": true
      },
      {
        "name": "Proses Bisnis",
        "label": "Proses Bisnis",
        "required": true
      },
      {
        "name": "Skema Google Sheets",
        "label": "Skema Google Sheets",
        "required": true
      },
      {
        "name": "Role Pengguna",
        "label": "Role Pengguna",
        "required": true
      },
      {
        "name": "KPI dan Grafik",
        "label": "KPI dan Grafik",
        "required": true
      },
      {
        "name": "Aturan Akses",
        "label": "Aturan Akses",
        "required": true
      }
    ],
    "subcategoryId": "google-apps-script-dashboard",
    "targetGuideId": "apps-script-dan-dashboard",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-n05",
    "title": "Panduan Deployment Website Statis di Vercel atau Netlify",
    "intent": "Panduan Deployment Website Statis di Vercel atau Netlify",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai Web Deployment Mentor dan Release Reviewer. Saya ingin mempublikasikan [Jenis Aplikasi] dari repository [Platform Repository] menggunakan layanan [Vercel/Netlify/Belum Tahu]. Framework dan build system: [Tech Stack]; output directory: [Build Output]; kebijakan environment: [Environment Variables Tanpa Rahasia].\n\nPandulah langkah demi langkah: persiapan repository, perintah build lokal, pemilihan platform dan paket gratis yang tersedia, import project, build settings, preview deployment, URL subdomain bawaan, fallback SPA bila perlu, pengujian akses mobile dan refresh route, serta rollback jika deploy gagal.\n\nSebutkan fitur pricing/limit sebagai hal yang harus dicek pada dokumentasi resmi yang terbaru; jangan menjanjikan kuota gratis atau domain tertentu tanpa verifikasi. Bedakan environmental secrets server-side dari variabel publik frontend. Jangan meminta atau menampilkan token/credential pengguna.",
    "variables": [
      {
        "name": "Jenis Aplikasi",
        "label": "Jenis Aplikasi",
        "required": true
      },
      {
        "name": "Platform Repository",
        "label": "Platform Repository",
        "required": true
      },
      {
        "name": "Vercel/Netlify/Belum Tahu",
        "label": "Vercel/Netlify/Belum Tahu",
        "required": true
      },
      {
        "name": "Tech Stack",
        "label": "Tech Stack",
        "required": true
      },
      {
        "name": "Build Output",
        "label": "Build Output",
        "required": true
      },
      {
        "name": "Environment Variables Tanpa Rahasia",
        "label": "Environment Variables Tanpa Rahasia",
        "required": true
      }
    ],
    "subcategoryId": "deployment-hosting",
    "targetGuideId": "hosting-web-statis",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-n06",
    "title": "Draft Privacy Policy & Kebijakan Aplikasi",
    "intent": "Draft Privacy Policy & Kebijakan Aplikasi",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai Product Policy Drafting Assistant dan Data Privacy Requirements Analyst. Bantu saya menyiapkan draft Privacy Policy, Terms of Use, dan kebijakan layanan untuk [Nama Aplikasi] yang beroperasi di [Negara/Jurisdiksi].\n\nSebelum menyusun dokumen, lakukan data practice inventory: kategori data yang dikumpulkan, tujuan pemrosesan, dasar/izin, pihak ketiga, cookie/tracking, retensi, hak pengguna, keamanan, kontak pengendali, kebijakan anak, transfer lintas batas, dan proses penghapusan akun. Bahan: [Deskripsi Layanan], [Alur Data Aktual], [Vendor/SDK], [Kebijakan Penyimpanan].\n\nJangan mengklaim fitur penghapusan data, enkripsi, kepatuhan hukum, atau hak pengguna telah tersedia bila implementasi produk belum membuktikannya. Hasilkan draft dokumen yang jelas dan daftar gap sistem/pertanyaan legal. Tandai sebagai DRAFT FOR LEGAL REVIEW; penetapan final perlu pemeriksaan profesional hukum sesuai yurisdiksi.",
    "variables": [
      {
        "name": "Nama Aplikasi",
        "label": "Nama Aplikasi",
        "required": true
      },
      {
        "name": "Negara/Jurisdiksi",
        "label": "Negara/Jurisdiksi",
        "required": true
      },
      {
        "name": "Deskripsi Layanan",
        "label": "Deskripsi Layanan",
        "required": true
      },
      {
        "name": "Alur Data Aktual",
        "label": "Alur Data Aktual",
        "required": true
      },
      {
        "name": "Vendor/SDK",
        "label": "Vendor/SDK",
        "required": true
      },
      {
        "name": "Kebijakan Penyimpanan",
        "label": "Kebijakan Penyimpanan",
        "required": true
      }
    ],
    "subcategoryId": "dokumen-legal-kebijakan",
    "targetGuideId": "draft-privacy-policy",
    "workflowMode": "single-agent",
    "status": "published"
  },
  {
    "id": "mp12-m01",
    "title": "Logo Statis → Animasi Intro Motion Graphic Berbasis AI",
    "intent": "Ubah logo statis menjadi video intro animasi 2D/3D yang presisi dengan alur AI Perencana & AI Pelaksana",
    "kind": "kickoff",
    "template": "Bertindaklah sebagai AI Perencana (Agent A — Motion Design Director). Saya ingin menganimasikan logo statis [Deskripsi Logo] yang saya unggah menjadi intro video untuk [Konteks Brand] berdurasi [Durasi], rasio [Rasio], dengan karakter gerakan [Gaya Animasi]. AI Pelaksana (Agent B) menggunakan [Google Flow/Tool Lain] dengan target ekspor [Editor Video].\n\nPertama analisis identitas logo dan batas transformasi (geometri, warna, keterbacaan, proporsi) agar tidak berubah menjadi brand lain. Buat 2–3 konsep animasi pembuka (mis. 2D vektor bersih, partikel/cahaya, atau 3D jika tool mendukung), pilih durasi beat/scene, storyboard detik-per-detik lengkap dengan transisi, teks tagline/subtitle opsional, prompt video execution termasuk first frame/reference frame, dan negative constraints (no letter distortion, no unexpected logo redraw, no unwanted text/watermark). Sertakan arahan SFX, musik bebas lisensi, dan ukuran ekspor sesuai rasio [Rasio] tanpa mewajibkan aplikasi edit manual.\n\nAI Perencana hanya menyusun konsep, storyboard, dan prompt eksekusi (bukan merender video langsung). Sebelum AI Pelaksana (Agent B) mengeksekusi, minta Anda (Pemilik Proyek) menyetujui konsep dan batasan visual terlebih dahulu.",
    "variables": [
      {
        "name": "Deskripsi Logo",
        "label": "Deskripsi Logo",
        "required": true
      },
      {
        "name": "Konteks Brand",
        "label": "Konteks Brand",
        "required": true
      },
      {
        "name": "Durasi",
        "label": "Durasi",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      },
      {
        "name": "Gaya Animasi",
        "label": "Gaya Animasi",
        "required": true
      },
      {
        "name": "Google Flow/Tool Lain",
        "label": "Google Flow/Tool Lain",
        "required": true
      },
      {
        "name": "Editor Video",
        "label": "Editor Video",
        "required": true
      }
    ],
    "subcategoryId": "video-motion-graphic",
    "targetGuideId": "intro-logo-dari-gambar-statis",
    "workflowMode": "multi-role",
    "status": "published"
  },
  {
    "id": "mp12-poster-ilustratif",
    "title": "Poster ilustratif edukasi & motivasi",
    "intent": "Membuat poster informatif atau motivasional yang bukan hard selling",
    "kind": "supplementary",
    "template": "Bertindak sebagai Editorial Poster Designer. Rancang poster ilustratif yang berfokus pada pesan yang jelas, bukan promosi produk.\n\nINPUT PENGGUNA\n- Tema Pesan: [Tema Pesan]\n- Audiens: [Audiens]\n- Gaya Visual: [Gaya Visual]\n- Palet Warna: [Palet Warna]\n- Rasio: [Rasio]\n\nOUTPUT\n1. Tiga komposisi poster dengan visual hierarchy.\n2. Prompt visual untuk AI image generator eksternal dengan negative space untuk tipografi.\n3. Teks poster yang singkat dan tidak membuat klaim palsu.\n4. Langkah finalisasi teks di Canva/Figma, cek keterbacaan pada mobile dan cetak.\n\nPeriksa izin materi, keragaman representasi dan hindari narasi menyesatkan. Susun prompt siap tempel untuk dijalankan di AI image generator eksternal pilihan pengguna.",
    "variables": [
      {
        "name": "Tema Pesan",
        "label": "Tema Pesan",
        "required": true
      },
      {
        "name": "Audiens",
        "label": "Audiens",
        "required": true
      },
      {
        "name": "Gaya Visual",
        "label": "Gaya Visual",
        "required": true
      },
      {
        "name": "Palet Warna",
        "label": "Palet Warna",
        "required": true
      },
      {
        "name": "Rasio",
        "label": "Rasio",
        "required": true
      }
    ],
    "subcategoryId": "generasi-gambar-ai",
    "targetGuideId": "identitas-visual-dan-ilustrasi",
    "workflowMode": "single-agent",
    "status": "published"
  }
];
