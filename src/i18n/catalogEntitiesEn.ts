import type {
  AppLanguage,
  GuideSample,
  WorkflowPathway,
} from '../types/playbook';

/**
 * Curated, natural English translations for catalog pathways, outcomes,
 * sample inspector metadata, caution headings, and tool-stack labels.
 *
 * 100% static & client-side — preserves all canonical IDs and variable keys.
 */

export const PATHWAY_EN: Record<string, { label: string; summary: string }> = {
  'claude-code-remotion': {
    label: 'Claude Code + Remotion',
    summary:
      'Best for pixel-accurate kinetic typography, animated data charts, Motion UI, and synced captions rendered cleanly to MP4 without text typos.',
  },
  'google-gemini-neon': {
    label: 'Google Gemini Neon',
    summary:
      'Owner-validated workflow for creating high-quality 2D or 3D motion graphics directly inside the Google Gemini Neon ecosystem without local coding setup.',
  },
  'ai-video-generator': {
    label: 'AI Video Generator',
    summary:
      'Ideal for atmospheric motion visuals and short 5–10 second animated clips generated scene by scene in external AI video tools.',
  },
  'opsi-ilustratif-storytelling': {
    label: 'Option 1: Illustrative Motion Graphics, Characters & Infographics',
    summary:
      'Primary pathway for creating expressive 2D character animations, animated data infographics, kinetic text, story explainers, or 3D styles (where supported) at any aspect ratio and duration.',
  },
  'opsi-referensi-style': {
    label: 'Option 2: From a Reference Video Style',
    summary:
      'Ideal when you already have an animated graphic or typography reference (such as the YouTube style reference on the right panel) whose motion pacing and visual rhythm you want to adapt.',
  },
  'opsi-youtube-notebooklm': {
    label: 'Option 3: From YouTube Video + NotebookLM',
    summary:
      'Ideal for turning long-form YouTube talks or podcasts into a cohesive series of educational motion graphics or animated infographics.',
  },
};

export const OUTCOME_EN: Record<string, string> = {
  'Storyboard Agent A dan eksekusi video AI eksternal':
    'AI Planner storyboard and external AI video execution prompts',
  'Konsep cerita, tabel storyboard per adegan, naskah narasi/teks layar, dan prompt eksekusi siap tempel sesuai AI Pelaksana pilihanmu untuk menghasilkan video motion graphic.':
    'Story concept, scene-by-scene storyboard table, narration/on-screen text script, and ready-to-paste execution prompts tailored to your chosen AI Executor to produce a motion graphic video.',
  'Kontrol penuh atas gaya animasi (2D, infografis, teks kinetik, 3D, atau promosi), rasio layar, dan durasi melalui tahap review sebelum produksi.':
    'Full control over animation style (2D, infographics, kinetic text, 3D, or product promotion), aspect ratio, and duration via a review checkpoint before production.',
  'Master Prompt kickoff siap disalin':
    'Copy-ready initial Master Prompt',
  'Workflow tool yang bisa dilanjutkan pengguna di AI eksternal':
    'Step-by-step workflow ready to run in external AI tools',
  'Perbaikan foto lama, kerusakan visual dan pewarnaan berbasis referensi tanpa mengarang detail sejarah':
    'Vintage photo repair, visual cleanup, and reference-based colorization without fabricating historical details',
  'Menyusun prompt untuk gambar baru, potret konseptual, karakter dan komposit berbasis referensi':
    'Structured prompts for original imagery, conceptual portraits, consistent characters, and reference composites',
  'Visual komersial dari produk/aset yang disediakan tanpa mengubah fakta produk':
    'Commercial visuals built from your supplied product assets without distorting real product facts',
  'Konsep orisinal visual identitas, poster ilustratif dan cover':
    'Original visual identity concepts, editorial posters, and cover art',
  'Generasi lanskap, lingkungan, arsitektur konseptual dan art direction':
    'Atmospheric landscapes, environments, conceptual architecture, and cohesive art direction',
  'Brief creative untuk thumbnail, konsep dan prompt visual':
    'Creative thumbnail brief, composition concepts, and visual generation prompts',
  'Rencana naskah dan storyboard untuk video affiliate; generator eksternal':
    'Affiliate review script, scene storyboard, and external AI video generator prompts',
  'Riset berbasis sumber untuk memetakan pasar dan pelanggan':
    'Source-backed market and customer research framework',
  'Analisis tren dengan penanggalan dan pembeda sinyal vs perkiraan':
    'Date-stamped trend analysis separating verified signals from projections',
  'GTM, kampanye, referral dan operasi pertumbuhan yang realistis':
    'Realistic go-to-market, campaign, referral, and growth operations plan',
  'Copy kreatif berlandaskan fakta produk dan tone brand':
    'Creative copywriting grounded in verified product facts and your brand tone',
  'Pesan profesional customer care dan komunikasi B2B':
    'Polite, clear customer support replies and B2B communication scripts',
  'PRD, aturan bisnis, dan user flow terkunci sebelum baris kode pertama ditulis':
    'Locked PRD, business rules, and user flows before writing the first line of code',
  'Model data, arsitektur, dan kriteria penerimaan (acceptance criteria) siap disetujui Owner':
    'Data model, architecture, and acceptance criteria ready for Owner approval',
  'Paket Developer Handoff terstruktur yang siap dieksekusi oleh Agent B':
    'Structured Developer Handoff package ready for Agent B execution',
  'Prototipe atau micro-app berjalan cepat dengan cakupan fitur yang disiplin':
    'Fast-moving interactive prototype or micro-app with disciplined feature scope',
  'Tidak terjebak over-engineering pada kebutuhan sederhana':
    'Avoids over-engineering for lightweight, straightforward needs',
  'Owner, analyst, coding agent dan deployment aman':
    'Clear Owner, planner, coding agent, and secure deployment separation',
  'Otomatisasi spreadsheet dengan Apps Script serta dashboard':
    'Google Sheets automation with Apps Script triggers and web dashboards',
  'Panduan deployment statis dengan subdomain platform bawaan':
    'Static deployment workflow with default hosting subdomain verification',
  'Draft berbasis praktik data sistem yang benar-benar ada':
    'Policy draft grounded in the actual data practices of your application',
  'Perancangan dokumen kerja bisnis dengan role, risiko dan pengecualian':
    'Operational business documents with explicit roles, risks, and edge-case rules',
  'Pekerjaan ringan terstruktur dengan output yang langsung dapat digunakan':
    'Structured everyday tasks producing immediately usable office outputs',
  'Arsitektur informasi, tata letak layar, dan prioritas perbaikan UI/UX siap disetujui':
    'Information architecture, screen layout, and prioritized UI/UX improvements ready for approval',
  'Sistem gaya visual ringkas (warna, tipografi, spasi, tombol utama & responsif HP/desktop)':
    'Concise visual design system (colors, typography, spacing, primary actions & mobile/desktop responsiveness)',
  'Prompt eksekusi siap tempel untuk Google Stitch, v0, atau Lovable (opsional pada mode Audit)':
    'Copy-ready execution prompt for Google Stitch, v0, or Lovable (optional in Audit mode)',
  'Outline alur cerita presentasi, teks ringkas siap pindah per slide, saran visual pendukung, arahan desain, dan catatan pembicara (opsional).':
    'Presentation narrative outline, concise slide-by-slide copy, visual suggestions, design direction, and optional speaker notes.',
  'Panduan jujur untuk memindahkan ke PowerPoint, Google Slides, Canva, atau ekspor PPTX apabila aplikasi AI yang digunakan mendukung.':
    'Honest guidance to move your draft into PowerPoint, Google Slides, Canva, or export PPTX when supported by your external AI app.',
  'Konsep visual acara, susunan teks poster/undangan sesuai hierarki informasi, dan panduan layout zona atas-tengah-bawah.':
    'Event visual concept, poster/invitation copy structured by information hierarchy, and top-middle-bottom layout guidance.',
  'Spesifikasi desain siap terapkan di Canva/Figma, prompt ilustrasi latar (opsional), dan checklist pengecekan sebelum publikasi atau cetak.':
    'Design specs ready for Canva or Figma, optional background illustration prompt, and pre-publish/print QA checklist.',
};

export const SAMPLE_EN: Record<
  string,
  { title: string; subtitle: string; contextNote?: string }
> = {
  'reels-sneaker-urban': {
    title: 'Storytelling Motion Graphic Style Reference — Milyty (YouTube Shorts)',
    subtitle:
      'External style reference by Milyty on YouTube for studying animation pacing, kinetic text, and transitions',
    contextNote:
      'External style reference (not a PolaAI Master Prompt output — final results depend on your AI tool and revisions)',
  },
  'reels-skincare-serum': {
    title: 'Concept & Input Example: Skincare Serum Promotion Motion Graphic (9:16)',
    subtitle:
      'Product-promotion use-case variation — form input example & storyboard notes (not a finished video)',
    contextNote:
      'Product-promotion concept/storyboard variation (separate from the Milyty storytelling reference video)',
  },
  'explainer-kasir-cloud': {
    title: 'Motion UI Storyboard: POS & Inventory App',
    subtitle:
      '16:9 animated UI concept storyboard (Problem → UI Demo → Impact)',
    contextNote: 'Motion UI storyboard concept for digital products & business apps',
  },
  'explainer-hris-absensi': {
    title: '16:9 HRIS & Payroll App Explainer',
    subtitle:
      'Animated flow for GPS attendance, leave requests, and 1-click payslips',
    contextNote: 'HR tech product demo for HR teams & business owners',
  },
  'tvc-kopi-artisan': {
    title: 'Cinematic Artisan Coffee Commercial',
    subtitle: 'Warm golden hour lighting with macro espresso steam shots',
    contextNote: 'Anamorphic-style F&B commercial visual concept',
  },
  'tvc-parfum-eksklusif': {
    title: 'Cinematic Glass-Bottle Perfume Commercial',
    subtitle: 'Moody high-contrast lighting with slow-motion mist droplets',
    contextNote: 'Premium fragrance & lifestyle brand visual',
  },
  'story-pengrajin-tenun': {
    title: 'Local Woven-Craft Artisan Story',
    subtitle:
      '3-act emotional narrative from heritage workshop to modern showcase',
    contextNote: 'Cultural & artisanal craft brand storytelling',
  },
  'story-keluarga-roti': {
    title: 'Three-Generation Bakery Short Film',
    subtitle:
      'Warm family recipe story from dawn kitchen prep to city breakfast tables',
    contextNote: 'Heritage culinary & local bakery brand film',
  },
  'jingle-kopi-pagi': {
    title: '20-Second Morning Coffee Shop Jingle',
    subtitle: 'Upbeat 124 BPM acoustic pop with a memorable vocal hook',
    contextNote: 'Ideal for local radio ads, Reels, and in-store audio',
  },
  'jingle-laundry-ekspres': {
    title: '15-Second Express Laundry Jingle',
    subtitle: 'Cheerful upbeat pop rhythm with fast fresh pickup/delivery slogan',
    contextNote: 'Local service ads, regional radio, and WhatsApp Status',
  },
  'bgm-podcast-bisnis': {
    title: 'Business & Career Podcast Lo-Fi BGM',
    subtitle: 'Warm 88 BPM instrumental engineered to stay clear of vocal frequencies',
    contextNote: 'Safe for long 30–60 minute talkshow episodes',
  },
  'bgm-dokumenter-edukasi': {
    title: 'Documentary & Educational YouTube Ambient BGM',
    subtitle: 'Soft piano textures & atmospheric pads that preserve focus',
    contextNote: 'YouTube video essays, online lessons, and documentary narration',
  },
  'retouch-kopi-studio': {
    title: 'Stone-Table Coffee Packaging Catalog',
    subtitle: 'Natural stone tabletop swap & clean studio softbox lighting',
    contextNote: 'Marketplace catalog & website hero banner photography',
  },
  'retouch-katalog-skincare': {
    title: 'Pastel Serum Bottle Catalog Retouch',
    subtitle: 'Minimalist podium backdrop with soft specular highlights & natural shadow',
    contextNote: 'Beauty e-commerce catalog & glass-bottle products',
  },
  'grading-potret-founder': {
    title: 'Warm Editorial Founder Portrait',
    subtitle: 'Cleaned cafe backdrop & magazine-grade natural skin tones',
    contextNote: 'LinkedIn profiles, press releases, and About Us pages',
  },
  'grading-potret-tim-kantor': {
    title: 'Corporate & Team Profile Grading',
    subtitle: 'Consistent skin tones, tidy office background, and clean modern finish',
    contextNote: 'Company team pages, annual reports, and speaker bios',
  },
  'upscale-ruang-tamu': {
    title: '4K Minimalist Living Room Upscale',
    subtitle: 'Restored wood grain textures & straightened architectural verticals',
    contextNote: 'Print-ready property brochures & real-estate listings',
  },
  'upscale-fasad-villa': {
    title: '4K Villa Facade & Exterior Upscale',
    subtitle: 'Recovered roof details, garden foliage, and bright sky for print brochures',
    contextNote: 'Property agents, housing developers, and villa operators',
  },
  'upgrade-menu-ayam-bakar': {
    title: 'Grilled Chicken Menu Photo Restoration',
    subtitle: 'Enhanced spice glaze texture & appetizing warm tones for delivery apps',
    contextNote: 'Smartphone snapshot taken in a dimly lit kitchen',
  },
  'upgrade-menu-kue-bakery': {
    title: 'Homemade Dessert & Cake Photo Upgrade',
    subtitle: 'Sharpened cream & chocolate textures for appetizing online menus',
    contextNote: 'Home bakeries, catering services, and food delivery menus',
  },
  'poster-flash-sale-skincare': {
    title: '50% Skincare Flash Sale Poster',
    subtitle: 'Clear hierarchy: Headline → Strikethrough Price → High-urgency CTA',
    contextNote: 'Payday/double-date campaigns & Meta Ads creatives',
  },
  'poster-promo-paket-kafe': {
    title: 'Coffee & Breakfast Bundle Promo Poster',
    subtitle: 'Morning value deal with bold price badge & clear time window',
    contextNote: 'Countertop standing banners & local Instagram Stories',
  },
  'poster-edukasi-nutrisi': {
    title: 'Sleep & Nutrition Educational Poster',
    subtitle: 'Empathy-first audience insight before introducing your product',
    contextNote: 'Trust-building & saveable educational content',
  },
  'poster-tips-keuangan-keluarga': {
    title: 'Family Emergency Fund Educational Poster',
    subtitle: 'Compact 3-step financial safety infographic with a subtle consultation CTA',
    contextNote: 'Financial planners, investment tools, and educational services',
  },
  'carousel-ai-marketing': {
    title: '7-Slide AI Content Strategy Carousel',
    subtitle: 'Contrasting Hook → 5 practical steps → Save-post CTA slide',
    contextNote: 'Quick educational swipe deck for Instagram & LinkedIn',
  },
  'carousel-tips-excel-kerja': {
    title: '7-Slide Time-Saving Excel Formulas Carousel',
    subtitle: 'Overtime pain-point hook → 5 office favorite formulas → Save cheat-sheet CTA',
    contextNote: 'Career productivity content for LinkedIn & Instagram',
  },
  'carousel-transformasi-roas': {
    title: 'Client ROAS Growth Case Study',
    subtitle: 'Data-backed STAR story: Before → Process → 90-Day Result',
    contextNote: 'Agency & digital consultant portfolio deck',
  },
  'carousel-kasus-redesign-web': {
    title: 'Landing Page Conversion Upgrade Case Study',
    subtitle: 'Real metric narrative: lifting CTR from 1.4% to 4.1% in 30 days',
    contextNote: 'Case study for web designers, CRO specialists, and freelancers',
  },
  'kalender-brand-fashion': {
    title: '30-Day Local Fashion Brand Calendar',
    subtitle: '4-pillar matrix: Education, Social Proof, Behind the Scenes, Promo',
    contextNote: 'Consistent 5 posts/week schedule across Instagram & TikTok',
  },
  'kalender-klinik-gigi': {
    title: '30-Day Clinic & Healthcare Content Calendar',
    subtitle: 'Patient education, myth vs fact, and checkup promo schedule',
    contextNote: 'High-trust local service & clinic businesses',
  },
  'repurpose-webinar-bisnis': {
    title: '1 45-Min Webinar → 10 Content Assets',
    subtitle: 'Break long-form material into Reels, Carousels, Threads & Newsletters',
    contextNote: 'Production leverage for lean content teams',
  },
  'repurpose-artikel-blog': {
    title: '1 Long Blog Article → 10 Social Posts',
    subtitle: 'Convert a 1,500-word SEO article into video scripts, carousels & emails',
    contextNote: 'Content strategists & B2B/SMB marketing teams',
  },
  'pitch-startup-agritech': {
    title: 'Agritech Seed Round Pitch Deck',
    subtitle: '10 investor-ready slides: Problem, Traction, Business Model, Ask',
    contextNote: '7-minute presentation for angel investors or VCs',
  },
  'pitch-edutech-b2b': {
    title: 'Vocational Training Platform Pitch Deck',
    subtitle: 'Skills-gap narrative, corporate partner traction, and expansion roadmap',
    contextNote: 'Pre-Seed / Seed fundraising presentation',
  },
  'proposal-agensi-digital': {
    title: 'B2B Digital Marketing Retainer Proposal',
    subtitle: 'Client challenges, 3-month roadmap, KPIs, and 3 pricing tiers',
    contextNote: 'Corporate & mid-market agency tenders',
  },
  'proposal-pengembangan-sistem': {
    title: 'Custom B2B App Development Proposal',
    subtitle: 'Technical scope, 12-week sprint timeline, SLA, and package options',
    contextNote: 'IT vendor, software house, and systems consulting tenders',
  },
  'launch-smartwatch-lokal': {
    title: 'Wearable Product Launch Deck',
    subtitle: '3 hero feature spotlights, value comparison, and pre-order tiers',
    contextNote: 'Press launch events & distributor partner briefings',
  },
  'launch-aplikasi-keuangan': {
    title: 'SaaS v2.0 New Feature Launch Deck',
    subtitle: 'Release 2.0 walkthrough for customer webinars & account executives',
    contextNote: 'Software product marketing & sales enablement',
  },
  'compro-software-house': {
    title: 'Software House Company Profile',
    subtitle: 'Project portfolio, client testimonials, delivery workflow & core services',
    contextNote: 'Fast introductory deck for corporate prospects',
  },
  'compro-eo-produksi': {
    title: 'Event Organizer & Production Company Profile',
    subtitle: 'Corporate event portfolio, team capacity, and client testimonials',
    contextNote: 'Creative services & event production credential deck',
  },
  'slide-ipa-ekosistem': {
    title: 'Middle School Science Slides: Ecosystems & Energy',
    subtitle: 'Includes sparking questions, concept visuals, and reflection quiz',
    contextNote: '2×40 minute classroom session (Kurikulum Merdeka)',
  },
  'slide-ekonomi-sma-inflasi': {
    title: 'High School Economics Slides: Inflation & Purchasing Power',
    subtitle: 'Uses everyday staple-price examples, trend charts, and group discussion',
    contextNote: 'Grade 11 Economics classroom deck (Phase F)',
  },
  'deck-sop-customer-service': {
    title: 'Customer Service SOP Workshop Deck',
    subtitle: 'Complaint escalation flow, role-play scenarios, and QA checklist',
    contextNote: 'New-hire onboarding & operations training',
  },
  'deck-sop-gudang-qc': {
    title: 'Warehouse Receiving & QC SOP Workshop',
    subtitle: 'Visual guide for incoming inspection, batch labeling, and stock logs',
    contextNote: 'Training for retail, logistics, and light-manufacturing ops teams',
  },
  'blueprint-multi-role-vibe-coding': {
    title: 'Multi-Role Workflow Diagram (Owner → Agent A → Agent B)',
    subtitle: 'Visualizes discovery, PRD, approval checkpoint, and scoped handoff',
    contextNote: 'Illustrative process diagram — not a hardcoded project template',
  },
  'web-portofolio-designer': {
    title: 'Interactive UI/UX Designer Portfolio',
    subtitle: 'Bold hero, case study gallery, experience timeline, and contact CTA',
    contextNote: 'Ready for static deployment on Vercel or Netlify',
  },
  'web-portofolio-developer': {
    title: 'Frontend & Full-Stack Developer Portfolio',
    subtitle: 'Live project showcase, tech stack, work history, and CV download',
    contextNote: 'CS graduates, software engineers, and independent developers',
  },
  'katalog-kuliner-wa': {
    title: 'Mobile Frozen Food Catalog & WhatsApp Checkout',
    subtitle: 'Menu category filters, local cart, and auto-formatted WhatsApp order chat',
    contextNote: 'Optimized for Instagram & TikTok bio-link mobile traffic',
  },
  'katalog-hampers-bouquet': {
    title: 'Mobile Hampers & Florist WhatsApp Catalog',
    subtitle: 'Package size selector, custom greeting card note, and formatted WA checkout',
    contextNote: 'Gift shops, seasonal hampers, and local florists',
  },
  'redesign-dashboard-analitik': {
    title: 'Sales Analytics Dashboard Redesign',
    subtitle: 'Cleaner KPI hierarchy, reduced visual noise, and focused quick actions',
    contextNote: 'Modernizing legacy B2B web applications',
  },
  'redesign-dashboard-hr': {
    title: 'HR Attendance & Leave Dashboard Redesign',
    subtitle: 'Today’s attendance summary, urgent approvals queue, and monthly trends',
    contextNote: 'Internal HRIS apps and team manager portals',
  },
  'checkout-upgrade-umkm': {
    title: 'Mobile Fashion Store Checkout Upgrade',
    subtitle: 'Streamlined 1-page flow with courier selector & instant QRIS/VA payment',
    contextNote: 'Designed to reduce mobile cart abandonment',
  },
  'checkout-upgrade-kelas-online': {
    title: 'Online Course Registration Checkout Upgrade',
    subtitle: 'Trimmed to 3 essential fields, instant voucher apply, and QRIS payment',
    contextNote: 'Course platforms, webinar tickets, and digital products',
  },
  'surat-perusahaan-swasta': {
    title: 'Private Company Correspondence Register',
    subtitle: 'Format 001/ADM/SKM/XI/2026 complete with executive disposition tracking',
    contextNote: 'Multi-department businesses (ADM, HRD, FIN, OPS)',
  },
  'surat-sekolah-yayasan': {
    title: 'School & Education Foundation Mail Log',
    subtitle: 'Official administrative numbering (Decrees, Parent Notices, Duty Letters)',
    contextNote: 'K-12 school offices, universities, and educational foundations',
  },
  'surat-dinas-instansi': {
    title: 'Organization & Regional Agency Mail Log',
    subtitle: 'Archival classification codes, leadership disposition sheet & reply deadlines',
    contextNote: 'Secretariats, cooperatives, NGOs, and institutional offices',
  },
  'hpp-kuliner-minuman': {
    title: 'Bottled Coffee & Culinary COGS Calculator',
    subtitle: 'Simulates GoFood/GrabFood (20%) & Shopee/Tokopedia (8.5%) fees',
    contextNote: 'F&B businesses managing daily raw ingredients & packaging',
  },
  'hpp-skincare-marketplace': {
    title: 'Fashion & Skincare Marketplace COGS Sheet',
    subtitle: 'Models manufacturing/tailoring, packaging, marketplace fees & shipping promos',
    contextNote: 'Multi-SKU online retail brands running voucher campaigns',
  },
  'kas-harian-toko-kedai': {
    title: 'Daily Retail & Cafe Cash Book',
    subtitle: 'Logs cash/QRIS sales, supply runs, and end-of-shift drawer reconciliation',
    contextNote: 'Built for retail outlets, coffee shops, and modern kiosks',
  },
  'kas-kecil-operasional-kantor': {
    title: 'Office Petty Cash Log (Imprest System)',
    subtitle: 'Fixed-fund tracking for stationery, meeting snacks, couriers & top-up claims',
    contextNote: 'Office admins, general affairs (GA), and internal finance teams',
  },
  'pnl-agensi-kreatif': {
    title: 'Monthly Creative Agency & Services P&L',
    subtitle: 'SAK EMKM chart of accounts, payroll-to-revenue ratio, and cash runway',
    contextNote: 'Service firms handling client invoices & team payroll',
  },
  'pnl-toko-ritel-umkm': {
    title: 'Monthly Retail & Wholesale Store P&L',
    subtitle: 'Separates merchandise COGS, sales discounts, and store overhead ratios',
    contextNote: 'Retail stores, distributors, and trading businesses',
  },
  'bep-cabang-kedai-kopi': {
    title: 'New Branch Expansion BEP Forecast',
    subtitle: '12-month Conservative vs Optimistic simulation with cash buffer floor',
    contextNote: 'Feasibility study before opening a second outlet',
  },
  'bep-studio-produksi': {
    title: 'Production Equipment Investment Cashflow Forecast',
    subtitle: 'Payback period calculation & 12-month installment cashflow model',
    contextNote: 'Photo/video studios, digital print shops, and equipment-based services',
  },
  'modul-ipa-smp-energi': {
    title: 'Grade 8 Science Teaching Module & HOTS Questions',
    subtitle: 'Climate Change & Renewable Energy with C4–C6 assessment blueprint',
    contextNote: 'Kurikulum Merdeka Phase D grounded in official NotebookLM PDFs',
  },
  'modul-matematika-sma-statistika': {
    title: 'High School Math Module & HOTS Question Bank',
    subtitle: 'Grouped Data Statistics with chart stimuli & scoring rubric',
    contextNote: 'Kurikulum Merdeka Phase E/F grounded in official textbooks via NotebookLM',
  },
  'rubrik-p5-poster-sma': {
    title: 'High School P5 Infographic Poster Rubric',
    subtitle: '4-level mastery matrix summing to 100% with personalized feedback prompts',
    contextNote: 'Collaborative Phase E student project assessment',
  },
  'rubrik-presentasi-eksperimen': {
    title: 'Middle School Lab Report & Presentation Rubric',
    subtitle: 'Objective scoring for scientific method, data analysis & group teamwork',
    contextNote: 'Formative & summative science/social-studies lab assessments',
  },
  'short-movie-cinematic-referensi': {
    title: 'Short Movie Cinematic (External Video Reference)',
    subtitle: 'External cinematic short film reference hosted on Google Drive',
    contextNote: 'External video reference — study framing, pacing, and mood (not generated by PolaAI)',
  },
};

export const CAUTION_TITLE_EN: Record<string, string> = {
  'Teks kinetik AI rawan meleset jika terlalu panjang':
    'AI kinetic typography easily garbles overly long text',
  'Kebutuhan lingkungan render & aset referensi':
    'Render environment & reference asset requirements',
  'Perhatikan zona aman (safe area) UI Reels & TikTok':
    'Respect Reels & TikTok UI safe areas',
  'Batasan hasil AI': 'AI Output Limitations',
  'Hal yang harus diperiksa': 'What to Double-Check',
  'Risiko Distorsi Teks Logo & Resolusi Video AI':
    'Logo Text Distortion & AI Video Resolution Risk',
  'Konsistensi wajah, logo & tangan antar klip terbatas':
    'Limited face, logo & hand consistency across clips',
  'Kuota kredit render & lisensi audio komersial':
    'Render credit quotas & commercial audio licensing',
  'Prompt kamera terlalu padat membuat gerakan tidak natural':
    'Overcrowded camera prompts cause unnatural motion',
  'Pelafalan vokal Bahasa Indonesia perlu beberapa kali iterasi':
    'Non-English vocal pronunciation often takes several iterations',
  'Cek ketentuan penggunaan komersial pada paket akun':
    'Verify commercial usage rights on your tool plan',
  'Frekuensi instrumen bertabrakan dengan suara narator':
    'Instrument frequencies clashing with narrator vocals',
  'Label kemasan & teks kecil pada produk bisa berubah':
    'Packaging labels & fine print can distort',
  'Gunakan foto sumber beresolusi memadai dan pencahayaan rata':
    'Start with a clear, evenly lit source photo',
  'Arah bayangan tidak selaras dengan latar belakang baru':
    'Shadow direction mismatching the new background',
  'Upscaler AI bisa menciptakan tekstur fiktif (over-hallucination)':
    'AI upscalers can invent fake textures (over-hallucination)',
  'Perhatikan ukuran file & profil warna sebelum cetak':
    'Check file dimensions & color profile before printing',
  'Warna makanan tampak terlalu jenuh atau artifisial':
    'Food colors looking oversaturated or artificial',
  'Risiko Rekonstruksi Detail Tidak Autentik':
    'Risk of Inauthentic Detail Reconstruction',
  'Gambar hasil AI bersifat sintetis — bukan dokumentasi nyata':
    'AI images are synthetic — never real photographic evidence',
  'Unggah foto referensi langsung ke AI Image Generator eksternal':
    'Upload reference photos directly into your external AI Image Generator',
  'Pastikan izin wajah, merek, dan hak cipta referensi':
    'Verify portrait consent, brand permission, and reference copyright',
  'Jangan menyerahkan seluruh teks poster ke generator gambar':
    'Avoid relying on image generators for dense poster text',
  'Siapkan aset logo PNG transparan & panduan font brand':
    'Prepare a transparent PNG logo & brand font guide',
  'Terlalu banyak elemen membuat mata bingung membaca':
    'Visual clutter breaks scanning hierarchy',
  'Klaim angka dan studi kasus wajib diverifikasi manusia':
    'All metrics and case study claims require human verification',
  'Gunakan master grid di Canva / Figma untuk konsistensi slide':
    'Use a master grid in Canva or Figma for slide consistency',
  'Paragraf terlalu padat di layar ponsel':
    'Dense paragraphs hurt mobile readability',
  'Ide konten AI cenderung generik bila konteks brand minim':
    'AI content ideas turn generic without specific brand context',
  'Tentukan satu pusat manajemen konten (Notion / Google Sheets)':
    'Maintain one source of truth (Notion or Google Sheets)',
  'Repurposing sekadar salin-tempel tanpa adaptasi platform':
    'Copy-pasting across platforms without format adaptation',
  'Akurasi Teks & Identitas Wajah pada Thumbnail AI':
    'Text Accuracy & Facial Identity on AI Thumbnails',
  'Teks terlalu panjang di thumbnail sulit terbaca di layar ponsel':
    'Long thumbnail text becomes unreadable on mobile screens',
  'Pastikan hak penggunaan foto wajah, font, dan elemen grafis':
    'Verify rights for portraits, fonts, and graphic assets',
  'Clickbait berlebihan yang tidak sesuai isi video':
    'Misleading clickbait that contradicts the video content',
  'Batas Fidelity Produk, Subtitle & Resolusi AI Video':
    'Product Fidelity, Subtitle & Resolution Limits in AI Video',
  'Wajib patuhi aturan hak cipta & disclosure (pengungkapan afiliasi)':
    'Follow copyright rules & transparent affiliate disclosure',
  'Hindari klaim manfaat produk yang berlebihan atau melanggar aturan':
    'Avoid exaggerated or non-compliant product claims',
  'Skrip terlalu kaku seperti brosur membuat penonton langsung swipe':
    'Stiff brochure-style scripts cause immediate viewer drop-off',
  'Klaim pasar & harga kompetitor wajib diverifikasi sumber terkini':
    'Verify competitor prices & market figures against current sources',
  'Gunakan fitur Web Search / Deep Research di AI eksternal':
    'Enable live Web Search / Deep Research in external AI tools',
  'Jangan jadikan asumsi AI sebagai keputusan final tanpa validasi lapangan':
    'Never treat AI assumptions as final decisions without field validation',
  'Hindari klaim berlebihan yang melanggar aturan iklan atau regulasi':
    'Avoid exaggerated claims that violate ad policies or regulations',
  'Sesuaikan nada suara dengan identitas brand & kanal pengiriman':
    'Match tone of voice to your brand identity & delivery channel',
  'Selalu cek ulang tautan, promo, dan data pelanggan sebelum kirim':
    'Double-check links, promo terms, and customer details before sending',
  'Angka ukuran pasar (TAM/SAM/SOM) dari AI perlu dicek ulang':
    'Always verify AI-estimated market sizes (TAM/SAM/SOM)',
  'Ekspor ke PDF & uji tampil di proyektor sebelum presentasi':
    'Export to PDF & test on the projector before presenting',
  'Slide berubah menjadi dokumen penuh teks kecil':
    'Slides turning into walls of tiny text',
  'Perbandingan kompetitor harus objektif dan berbasis fakta':
    'Keep competitor comparisons factual and verifiable',
  'Siapkan tangkapan layar produk asli beresolusi tinggi':
    'Prepare crisp, real high-resolution product screenshots',
  'Terlalu fokus spesifikasi teknis, lupa manfaat bagi pembeli':
    'Over-focusing on technical specs while hiding buyer value',
  'Verifikasi akurasi konsep ilmiah & istilah kurikulum':
    'Verify scientific accuracy & official curriculum terminology',
  'Pastikan akses dokumen sumber PDF & perangkat proyektor kelas':
    'Confirm source PDF access & classroom projector readiness',
  'Slide ajar tanpa interaksi membuat peserta cepat pasif':
    'Non-interactive teaching slides quickly lose student engagement',
  'Jangan pernah menaruh API key rahasia atau logika izin di sisi klien':
    'Never expose secret API keys or authorization logic on the client',
  'Pahami peran Agent A vs Agent B (VS Code adalah editor, bukan agent mandiri)':
    'Understand Agent A vs Agent B (VS Code is an editor, not an autonomous agent)',
  'Melewati tahap approval Owner & meminta seluruh aplikasi dalam satu prompt':
    'Skipping Owner approval and requesting the entire app in one mega-prompt',
  'Tautan gambar eksternal & nomor kontak dari AI sering berupa dummy':
    'AI-generated image links & phone numbers are often placeholders',
  'Siapkan layanan hosting statis & uji performa di perangkat ponsel':
    'Prepare static hosting & test responsiveness on real mobile devices',
  'Mengabaikan lebar layar kecil (360–390px) dan area sentuh jari':
    'Ignoring narrow screens (360–390px) and finger tap targets',
  'Desain dari generator UI belum tentu memenuhi kontras aksesibilitas':
    'AI-generated UI layouts do not guarantee accessible color contrast',
  'Siapkan tangkapan layar UI lama & daftar keluhan pengguna nyata':
    'Gather current UI screenshots & real user pain-point notes',
  'Mengubah seluruh pola navigasi tanpa mempertimbangkan kebiasaan user':
    'Overhauling every navigation pattern without considering user habits',
  'Lindungi Bot Token Telegram — jangan pernah commit ke repositori publik':
    'Protect your Telegram Bot Token — never commit it to public repos',
  'Pahami perbedaan mode Webhook vs Long Polling serta batas rate limit':
    'Understand Webhook vs Long Polling modes and Telegram rate limits',
  'Tidak membatasi akses perintah admin berdasarkan Chat ID / User ID':
    'Forgetting to restrict admin commands by Chat ID / User ID',
  'Perhatikan kuota harian, batas waktu eksekusi, dan otorisasi Google':
    'Mind Google Apps Script daily quotas, execution timeouts, and auth scopes',
  'Tinjau cakupan izin (scopes) dan siapa yang boleh mengakses Web App':
    'Audit OAuth scopes and who is allowed to access the deployed Web App',
  'Membaca/menulis sel satu per satu di dalam loop membuat skrip lambat':
    'Reading or writing cells one-by-one inside loops severely slows scripts',
  'Pisahkan variabel publik (VITE_*) dari rahasia server saat konfigurasi hosting':
    'Separate public client vars (VITE_*) from server secrets in hosting config',
  'Verifikasi build lokal (`npm run build`) dan aturan routing SPA':
    'Verify local production build (`npm run build`) & SPA routing rules',
  'Langsung deploy ke domain produksi tanpa preview deployment':
    'Deploying straight to production without testing a preview build first',
  'Draf AI BUKAN nasihat hukum — wajib ditinjau ulang secara legal':
    'AI drafts are NOT legal advice — always have a qualified professional review them',
  'Sesuaikan dengan data aktual yang benar-benar dikumpulkan aplikasi':
    'Match policy wording strictly to data your app genuinely collects',
  'Mencantumkan kontak fiktif atau tanggal berlaku yang kedaluwarsa':
    'Leaving placeholder contact details or outdated effective dates',
  'Perbedaan pemisah argumen rumus Excel (koma `,` vs titik koma `;`)':
    'Excel argument separator differences (comma `,` vs semicolon `;`)',
  'Kompatibilitas fungsi modern (`XLOOKUP`, `FILTER`, `LET`)':
    'Modern spreadsheet function compatibility (`XLOOKUP`, `FILTER`, `LET`)',
  'Rumus terhapus tidak sengaja oleh staf & lupa kunci referensi sel':
    'Unprotected formula cells accidentally overwritten or missing absolute `$` locks',
  'AI bukan pengganti akuntan berlisensi atau konsultan pajak resmi':
    'AI is not a substitute for a licensed accountant or tax advisor',
  'Anonimkan data rahasia perusahaan sebelum diunggah ke AI publik':
    'Anonymize confidential company data before pasting into public AI tools',
  'Mencampur arus kas pribadi pemilik dengan kas usaha':
    'Mixing personal owner expenses with business cash flow',
  'Selalu kurasi kunci jawaban soal HOTS & perhitungan eksakta':
    'Always verify HOTS answer keys and exact math calculations manually',
  'Unggah PDF buku paket / CP resmi ke NotebookLM sebagai sumber tunggal':
    'Upload official textbook PDFs / curriculum standards to NotebookLM as a single source',
  'Soal berlabel "HOTS" ternyata masih sekadar hafalan (C1–C2)':
    'Questions labeled "HOTS" that only test rote recall (C1–C2)',
  'SOP, kebijakan HR, dan jadwal AI adalah draf awal':
    'AI-generated SOPs, HR policies, and schedules are initial drafts',
  'Jangan menempel data pribadi sensitif karyawan ke AI publik':
    'Never paste sensitive employee personal data into public AI tools',
  'SOP terlalu panjang tanpa PIC & SLA sulit dijalankan di lapangan':
    'Overly long SOPs without clear owners (PIC) & SLAs fail in daily operations',
  'PolaAI tidak menghasilkan file PPTX secara langsung':
    'PolaAI does not generate PPTX files directly',
  'Verifikasi seluruh angka, fakta, dan sumber referensi':
    'Verify all figures, facts, and cited references',
  'Hindari slide yang terlalu padat teks (wall of text)':
    'Avoid overcrowded walls of text on slides',
  'Lampiran dokumen dilakukan di aplikasi AI eksternal':
    'Upload source documents inside your external AI app',
  'AI gambar sering salah merender teks detail, nomor, dan QR code':
    'AI image tools often misspell fine text, numbers, and QR codes',
  'Jangan biarkan AI mengarang detail acara yang belum pasti':
    'Never let AI invent unconfirmed event details',
  'Cek kecocokan hari, tanggal, dan keterbacaan di layar HP':
    'Verify weekday/date accuracy and mobile readability',
  'PolaAI tidak menghasilkan file poster PNG/PDF secara langsung':
    'PolaAI does not generate PNG/PDF poster files directly',
};

const TOOL_REPLACEMENTS_EN: Array<[RegExp, string]> = [
  [/\(perencanaan visual\)/gi, '(visual planning)'],
  [/\(perencanaan\)/gi, '(planning)'],
  [/\(eksekusi\)/gi, '(execution)'],
  [/\(Eksekusi Scene\)/gi, '(Scene Execution)'],
  [/\(Konsep Visual\)/gi, '(Visual Concept)'],
  [/\(Visual Thumbnail 16:9\)/gi, '(16:9 Thumbnail Visual)'],
  [/\(Kebutuhan & Approval\)/gi, '(Requirements & Approval)'],
  [/\(Brief Ringkas\)/gi, '(Short Brief)'],
  [/\(Brief Ruang & Suasana\)/gi, '(Space & Mood Brief)'],
  [/\(Judul & Janji Video\)/gi, '(Video Title & Hook)'],
  [/\(Pemegang Keputusan & Brief\)/gi, '(Decision Maker & Brief)'],
  [/\(Review Akhir & Publikasi\)/gi, '(Final Review & Publish)'],
  [/\(Konteks Bisnis\)/gi, '(Business Context)'],
  [/\(Simpan Hasil\)/gi, '(Save Output)'],
  [/\(Industri & Rentang Waktu\)/gi, '(Industry & Timeframe)'],
  [/\(Tujuan & Kapasitas Tim\)/gi, '(Goals & Team Capacity)'],
  [/\(Fakta Produk & Gaya Brand\)/gi, '(Product Facts & Brand Tone)'],
  [/\(Periksa & Publikasi\)/gi, '(Review & Publish)'],
  [/\(Konteks Pesan & Kebijakan\)/gi, '(Message Context & Policy)'],
  [/\(Kirim Manual\)/gi, '(Send Manually)'],
  [/\(Periksa & Kirim Manual\)/gi, '(Review & Send Manually)'],
  [/\(Tujuan & Keamanan Token\)/gi, '(Goal & Token Security)'],
  [/\(Daftar Bot\)/gi, '(Register Bot)'],
  [/\(Struktur Google Sheets\)/gi, '(Google Sheets Structure)'],
  [/\(Repository & Build Lokal\)/gi, '(Repository & Local Build)'],
  [/\(Hosting Web\)/gi, '(Web Hosting)'],
  [/\(Persiapan & Cek Repo\)/gi, '(Prep & Repo Check)'],
  [/\(Periksa & Verifikasi\)/gi, '(Inspect & Verify)'],
  [/\(Fakta Alur Data Aplikasi\)/gi, '(Actual App Data Flow)'],
  [/\(Inventaris Fakta Sistem\)/gi, '(System Facts Inventory)'],
  [/\(Publikasi Final\)/gi, '(Final Publish)'],
  [/\(Alur Kerja & Aturan Internal\)/gi, '(Workflow & Internal Rules)'],
  [/\(Review & Finalisasi\)/gi, '(Review & Finalize)'],
  [/\(Catatan \/ Tugas Mentah\)/gi, '(Raw Notes / Tasks)'],
  [/\(Eksekusi Gambar\)/gi, '(Image Execution)'],
  [/\(Visual Komersial\)/gi, '(Commercial Visuals)'],
  [/\(Pecah Part & Storyboard\)/gi, '(Part Breakdown & Storyboard)'],
  [/\(Storyboard Kinetik\)/gi, '(Kinetic Storyboard)'],
  [/\(Storyboard, Narasi & SFX\)/gi, '(Storyboard, Narration & SFX)'],
  [/\(Eksekusi Foto\)/gi, '(Photo Execution)'],
  [/\(Brief Brand & Gaya\)/gi, '(Brand Brief & Style)'],
  [/\(Daftar Fitur & Tangkapan UI\)/gi, '(Feature List & UI Captures)'],
  [/\(Foto Asli & Batas Edit\)/gi, '(Original Photo & Edit Limits)'],
  [/\(Foto Asli & Daftar Material\)/gi, '(Original Photo & Material List)'],
  [/\(Foto Menu HP\)/gi, '(Phone Menu Photo)'],
  [/\(Foto Produk & Brief\)/gi, '(Product Photo & Brief)'],
  [/\(Foto Produk Asli\)/gi, '(Original Product Photo)'],
  [/\(Foto Produk Mentah\)/gi, '(Raw Product Photo)'],
  [/\(Foto Unggahan Asli\)/gi, '(Original Uploaded Photo)'],
  [/\(Konsep & Storyboard\)/gi, '(Concept & Storyboard)'],
  [/\(Logo Resmi & Persetujuan\)/gi, '(Official Logo & Approval)'],
  [/\(Nilai Brand & Cerita\)/gi, '(Brand Values & Story)'],
  [/\(Referensi Gaya\)/gi, '(Style Reference)'],
  [/\(Tujuan & Referensi\)/gi, '(Goal & References)'],
  [/\(Tujuan, Rasio & Gaya\)/gi, '(Goal, Ratio & Style)'],
  [/\(Ringkasan\)/gi, '(Summary)'],
  [/Preview & Unduh MP4 \(jika tersedia\)/gi, 'Preview & Download MP4 (if available)'],
  [/Review & Gabung Klip/gi, 'Review & Combine Clips'],
  [/Review & Simpan/gi, 'Review & Save'],
  [/Persetujuan Kamu/gi, 'Your Approval'],
  [/Kamu \(Persetujuan\)/gi, 'You (Approval)'],
  [/Kamu \(Review & Ekspor\)/gi, 'You (Review & Export)'],
  [/Kamu \(Review\)/gi, 'You (Review)'],
  [/AI Perencana \/ Agent A/gi, 'AI Planner'],
  [/AI Pelaksana \/ Agent B/gi, 'AI Executor'],
  [/AI Perencana/gi, 'AI Planner'],
  [/AI Pelaksana/gi, 'AI Executor'],
  [/AI Riset Web/gi, 'AI Web Research'],
  [/AI Penulis Draft/gi, 'AI Draft Writer'],
  [/AI Penulis/gi, 'AI Writer'],
  [/AI Asisten Deploy/gi, 'AI Deploy Assistant'],
  [/AI Asisten/gi, 'AI Assistant'],
  [/Peninjau Hukum \/ Legal Reviewer/gi, 'Legal Reviewer'],
  [/Anda & Peninjau Hukum/gi, 'You & Legal Reviewer'],
  [/Dokumen \/ Spreadsheet/gi, 'Document / Spreadsheet'],
  [/Catatan Strategi/gi, 'Strategy Notes'],
  [/Dokumen Rencana Aksi/gi, 'Action Plan Document'],
  [/Aplikasi Publikasi Anda/gi, 'Your Publishing Channel'],
  [/Email \/ WhatsApp Anda/gi, 'Your Email / WhatsApp'],
  [/Browser Uji Responsif/gi, 'Responsive Test Browser'],
  [/Dokumen Kantor/gi, 'Office Document'],
  [/Catatan Kerja Anda/gi, 'Your Work Notes'],
  [/\bAnda\b/g, 'You'],
  [/\bKamu\b/g, 'You'],
];

export function translateToolLabel(tool: string, lang: AppLanguage): string {
  if (lang === 'id') return tool;
  let out = tool;
  for (const [pattern, replacement] of TOOL_REPLACEMENTS_EN) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function translatePathway(
  pathway: WorkflowPathway,
  lang: AppLanguage
): WorkflowPathway {
  if (lang === 'id') return pathway;
  const tr = PATHWAY_EN[pathway.id];
  return {
    ...pathway,
    label: tr?.label ?? pathway.label,
    summary: tr?.summary ?? pathway.summary,
    toolStack: pathway.toolStack?.map((t) => translateToolLabel(t, lang)),
  };
}

export function translateOutcome(outcome: string, lang: AppLanguage): string {
  if (lang === 'id') return outcome;
  return OUTCOME_EN[outcome.trim()] ?? outcome;
}

export function translateSample(
  sample: GuideSample,
  lang: AppLanguage
): GuideSample {
  if (lang === 'id') return sample;
  const tr = SAMPLE_EN[sample.id];
  if (!tr) return sample;
  return {
    ...sample,
    title: tr.title,
    subtitle: tr.subtitle,
    contextNote: tr.contextNote ?? sample.contextNote,
  };
}

export function translateBeforeAfterLabel(
  label: string,
  lang: AppLanguage
): string {
  if (lang === 'id') return label;
  return label
    .replace(/\bSebelum\b/gi, 'Before')
    .replace(/\bSesudah\b/gi, 'After')
    .replace(/\bAsli\b/gi, 'Original')
    .replace(/\bHasil AI\b/gi, 'AI Result')
    .replace(/\bFoto Mentah\b/gi, 'Raw Photo')
    .replace(/\bFoto HP\b/gi, 'Phone Photo')
    .replace(/\bSetelah Retouch\b/gi, 'After Retouch')
    .replace(/\bSetelah Upgrade\b/gi, 'After Upgrade')
    .replace(/\bSetelah Grading\b/gi, 'After Grading')
    .replace(/\bUpscale 4K\b/gi, '4K Upscaled');
}
