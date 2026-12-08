import type {
  AppLanguage,
  CategoryId,
  GuideCaution,
  PillarDefinition,
  PillarId,
  PlaybookCategory,
  PlaybookGuide,
  ProfessionRole,
  PromptDefinition,
  WorkflowStep,
} from '../types/playbook';

/**
 * Curated static English translations for PolaAI pillars, sub-categories,
 * professions, guides, workflow steps, cautions, and Master Prompt framing.
 *
 * CRITICAL INVARIANT:
 * Canonical guide IDs, prompt IDs, and bracketed `[Variable Name]` keys are
 * NEVER altered when rendering English, so user-entered variable values persist
 * cleanly across ID <-> EN toggles and compilePrompt() works identically.
 */

export const PILLAR_EN: Record<
  PillarId,
  { title: string; description?: string }
> = {
  'visual-video-audio': {
    title: 'Visual, Video & Audio',
    description:
      'Produce motion graphics, AI video, jingles, photo retouching, restoration, and consistent AI visuals.',
  },
  'marketing-konten': {
    title: 'Marketing & Content',
    description:
      'Build promo posters, swipe-worthy carousels, 30-day content calendars, YouTube thumbnails, affiliate videos, and funnel copy.',
  },
  'presentasi-deck': {
    title: 'Presentations & Decks',
    description:
      'Craft investor pitch decks, product launch slides, and classroom visual presentations.',
  },
  'dev-uiux': {
    title: 'Web, Apps & UI/UX',
    description:
      'Ship fullstack Vibe Coding web apps, UI/UX redesigns, Telegram bots, Apps Script dashboards, deployment, and QA.',
  },
  'work-finance-edu': {
    title: 'Work, Finance & Education',
    description:
      'Automate Excel templates, P&L & cashflow analysis, teaching modules, rubrics, and legal/policy drafts.',
  },
  'quick-utilities': {
    title: 'Quick Utilities',
    description: '100% browser-local utilities for voiceover checks and text formatting.',
  },
};

export const PROFESSION_EN: Record<ProfessionRole, string> = {
  'Semua Profesi': 'All Roles',
  'Digital Marketing': 'Digital Marketing',
  'Content Creator': 'Content Creator',
  'Owner UMKM & Bisnis': 'SMB & Business Owner',
  'Desain Grafis': 'Graphic Designer',
  'Motion Grafis': 'Motion Designer',
  'Video Editor': 'Video Editor',
  'Sosmed Analis': 'Social Media Analyst',
  'Copywriter & Strategist': 'Copywriter & Strategist',
  'UI/UX Designer': 'UI/UX Designer',
  'IT Software Dev': 'Software Developer',
  Guru: 'Teacher',
  'Dosen & Trainer': 'Lecturer & Trainer',
  Akuntan: 'Accountant',
  Finance: 'Finance',
  'Sales & Business Dev': 'Sales & Business Dev',
  'Admin & Operasional': 'Admin & Operations',
  Fotografer: 'Photographer',
  'IT Support': 'IT Support',
  'IT Broadcast': 'Broadcast Tech',
  Mahasiswa: 'Student',
};

export const SUBCATEGORY_EN: Record<
  CategoryId,
  { title: string; shortTitle: string; description: string }
> = {
  'video-motion-graphic': {
    title: 'Motion Graphic & Animated Explainer',
    shortTitle: 'Motion Graphic',
    description:
      'Create kinetic typography animations, animated infographics, and 2D/Motion UI explainers for vertical (9:16) or landscape (16:9) videos.',
  },
  'video-cinematic': {
    title: 'Cinematic Video',
    shortTitle: 'Cinematic Video',
    description:
      'Direct cinematic product commercials and brand short films with consistent camera movement and lighting via AI.',
  },
  'jingle-musik': {
    title: 'Jingles, Audio & BGM',
    shortTitle: 'Jingles & Audio',
    description:
      'Generate original brand jingles, podcast background music, and narration soundscapes using AI audio tools.',
  },
  'edit-photo': {
    title: 'Photo Editing & Styling',
    shortTitle: 'Photo Editing',
    description:
      'Retouch product photos, apply editorial color grading, and run Cheat Point GPT visual styles directly in AI image editors.',
  },
  'upgrade-photo': {
    title: 'Photo Upgrade & Restoration',
    shortTitle: 'Photo Upgrade',
    description:
      'Upscale low-res images, restore damaged vintage photos, and colorize black-and-white photos accurately with AI.',
  },
  'generasi-gambar-ai': {
    title: 'AI Image Generation & Consistency',
    shortTitle: 'AI Image Gen',
    description:
      'Generate studio photography, consistent characters, isometric infographics, and brand assets with structured AI prompts.',
  },
  'poster-selling': {
    title: 'Selling & Promo Posters',
    shortTitle: 'Selling Posters',
    description:
      'Design high-converting hard-selling promo posters and educational soft-selling visuals.',
  },
  'poster-acara-undangan': {
    title: 'Event Posters & Invitations',
    shortTitle: 'Event Posters',
    description:
      'Design event posters, flyers, and digital or print invitations for seminars, webinars, community talks, weddings, and gatherings.',
  },
  'poster-carousel': {
    title: 'Carousel Posters',
    shortTitle: 'Carousels',
    description:
      'Plan 5–8 slide Instagram & LinkedIn carousels with strong opening hooks and swipe-through flow.',
  },
  'bank-content': {
    title: 'Content Bank & Calendar',
    shortTitle: 'Content Bank',
    description:
      'Build a structured 30-day content calendar, viral hook library, and multi-pillar distribution plan.',
  },
  'thumbnail-youtube': {
    title: 'YouTube Thumbnails',
    shortTitle: 'YT Thumbnails',
    description:
      'Craft high-CTR YouTube thumbnail concepts with bold facial expressions, contrast, and 3-word hooks.',
  },
  'video-affiliate': {
    title: 'Affiliate Video Scripts & Scenes',
    shortTitle: 'Affiliate Video',
    description:
      'Produce fast-paced TikTok/Shopee affiliate review scripts and AI visual scene prompts.',
  },
  'strategi-bisnis-riset': {
    title: 'Business Strategy, Market & SEO',
    shortTitle: 'Strategy & SEO',
    description:
      'Analyze customer pain points, competitor positioning, keyword clusters, and SEO article blueprints.',
  },
  'copywriting-komunikasi': {
    title: 'Copywriting, Ads & Communication',
    shortTitle: 'Copywriting',
    description:
      'Write high-converting landing page copy, Meta/TikTok ad angles, email sequences, and WhatsApp closing scripts.',
  },
  'presentasi-umum': {
    title: 'General Presentations & PowerPoint',
    shortTitle: 'Presentations & PPT',
    description:
      'Create clear presentations, slide outlines, and PowerPoint materials for meetings, seminars, reports, studies, and free-topic decks.',
  },
  'presentasi-pitching': {
    title: 'Pitching Presentations',
    shortTitle: 'Pitch Decks',
    description:
      'Structure investor-ready pitch decks with clear traction metrics, business models, and speaker notes.',
  },
  'presentasi-produk': {
    title: 'Product Presentations',
    shortTitle: 'Product Decks',
    description:
      'Present product launches, feature value propositions, and live demo flows clearly.',
  },
  'presentasi-bahan-ajar': {
    title: 'Teaching Presentations',
    shortTitle: 'Teaching Decks',
    description:
      'Build projector-friendly classroom slide decks with guiding questions and mini-quizzes.',
  },
  'vibe-coding-fullstack': {
    title: 'Vibe Coding — Web & Apps',
    shortTitle: 'Vibe Coding',
    description:
      'Build fullstack web applications with clean Multi-Role planning (Agent A + Agent B) or fast Single-Agent prototyping.',
  },
  'static-web-mobile': {
    title: 'Static Web & Mobile Catalog',
    shortTitle: 'Static & Mobile',
    description:
      'Create personal portfolio sites and mobile-first WhatsApp catalog web apps rapidly with AI.',
  },
  'uiux-design-upgrade': {
    title: 'UI/UX Design Upgrade',
    shortTitle: 'UI/UX Upgrade',
    description:
      'Audit and redesign dashboards, checkout flows, and component layouts for clarity and conversion.',
  },
  'chatbot-telegram': {
    title: 'Telegram Bot & Automation',
    shortTitle: 'Telegram Bots',
    description:
      'Build automated Telegram bots connected to spreadsheets and webhooks for customer service or internal ops.',
  },
  'google-apps-script-dashboard': {
    title: 'Google Apps Script & Dashboards',
    shortTitle: 'Apps Script',
    description:
      'Turn Google Sheets into automated web dashboards, PDF generators, and notification workflows.',
  },
  'deployment-hosting': {
    title: 'Deployment & Hosting',
    shortTitle: 'Deployment',
    description:
      'Configure environment variables, build checks, custom domains, and zero-downtime static or fullstack deploys.',
  },
  'dokumen-legal-kebijakan': {
    title: 'Legal, Policy & Business Docs',
    shortTitle: 'Legal & Docs',
    description:
      'Draft structured privacy policies, terms of service, NDAs, and SOP outlines ready for legal review.',
  },
  'tugas-harian-excel': {
    title: 'Daily Office Tasks & Excel',
    shortTitle: 'Office & Excel',
    description:
      'Generate dynamic Excel formulas, correspondence logs, COGS/margin calculators, and petty cash sheets.',
  },
  'keuangan-akuntansi': {
    title: 'Finance & Accounting',
    shortTitle: 'Finance',
    description:
      'Structure monthly P&L statements, bank reconciliations, cashflow forecasts, and break-even point (BEP) models.',
  },
  'asisten-guru': {
    title: 'Teaching Assistant & Education',
    shortTitle: 'Teaching Aid',
    description:
      'Prepare curriculum-aligned teaching modules, HOTS question banks, and objective project grading rubrics.',
  },
  'produktivitas-operasional': {
    title: 'Operational Productivity & SOP',
    shortTitle: 'Operations',
    description:
      'Automate meeting minutes, SOP documentation, weekly status reports, and team handoff checklists.',
  },
};

export const GUIDE_TITLE_EN: Record<
  string,
  { title: string; subtitle?: string; description?: string }
> = {
  // Pillar 1: Visual, Video & Audio
  'reels-promosi-produk': {
    title: 'Illustrative Motion Graphics, Infographics & Kinetic Text',
    subtitle:
      'Expressive 2D characters, animated data charts, kinetic text, story explainers & 3D (flexible ratio)',
    description:
      'Plan complete AI-driven motion graphics across 6 visual styles—2D character animation, animated infographics, kinetic typography, story explainers, 3D (if supported), or reference/NotebookLM adaptations—at any aspect ratio and duration you choose.',
  },
  'explainer-fitur-saas': {
    title: 'App Feature & Product Flow Animation (Motion UI)',
    subtitle: 'AI-driven interface animation, flow diagrams & feature highlights (flexible ratio)',
    description:
      'Turn app or SaaS feature lists into crisp Motion UI explainers following Problem → UI Animation → Measurable Impact without mandatory manual video editors.',
  },
  'intro-logo-dari-gambar-statis': {
    title: 'Static Logo to Animated Intro Video',
    subtitle: 'Multi-Role storyboard planning (AI Planner) & AI video execution (AI Executor)',
    description:
      'Animate an existing brand logo into a clean 2D or 3D intro video with strict logo-preservation guardrails and Owner approval before rendering.',
  },
  'iklan-sinematik-produk': {
    title: 'Realistic Cinematic Product Commercial',
    subtitle: 'Macro lighting, smooth camera push-in, and studio mood',
    description:
      'Plan shot-by-shot cinematic product visuals with consistent lighting, lens depth, and slow-motion highlights using AI video tools.',
  },
  'film-pendek-brand-story': {
    title: 'Brand Story Short Film',
    subtitle: '3-act emotional storytelling with consistent visual tone',
    description:
      'Transform your brand origin story into a cohesive 3-act cinematic storyboard and AI video scene prompt pack.',
  },
  'short-movie-cinematic': {
    title: 'Cinematic Short Film',
    subtitle:
      'Plan a cinema-grade short film for fiction, drama, epic, or fantasy stories—independent of any brand or ad',
    description:
      'End-to-end guide to planning a story-driven cinematic short film with a 14-point AI Planner blueprint, character & environment anchors, human approval gate, and staged multi-scene execution in Google Flow / Veo or compatible AI video tools.',
  },
  'jingle-brand-iklan': {
    title: '15–30s Brand Ad Jingle',
    subtitle: 'Catchy hook melody, clear vocal slogan, and broadcast loudness',
    description:
      'Write lyric hooks, tempo cues, and AI music generator prompts for memorable short commercial jingles.',
  },
  'bgm-podcast-broadcast': {
    title: 'Podcast & Broadcast Background Music',
    subtitle: 'Voice-safe ambient beds without mid-frequency clash',
    description:
      'Generate seamless instrumental beds for podcasts, YouTube explainers, and narration videos.',
  },
  'retouch-katalog-kopi': {
    title: 'Studio Product Retouch & Commercial Catalog',
    subtitle: 'Clean studio backdrop, controlled reflections, and sharp labels',
    description:
      'Turn casual phone product shots into clean studio-grade e-commerce catalog visuals using AI photo editing only.',
  },
  'color-grading-potret-editorial': {
    title: 'Portrait Retouch, Backdrop & Cheat Point Visual Styles',
    subtitle: 'Natural skin tones + 14 Cheat Point GPT camera & style prompts',
    description:
      'Apply consistent editorial portrait grading and jump directly into /GOLDENHOUR, /BLUEPRINT, /XRAY, /360VIEW, and other AI visual styles.',
  },
  'upscale-properti-interior': {
    title: '4K Interior & Property Photo Upscale',
    subtitle: 'Recover sharp architectural lines and natural textures',
    description:
      'Upgrade compressed property or interior shots into crisp 4K marketing visuals without distorting room geometry.',
  },
  'upgrade-foto-kuliner-umkm': {
    title: 'Culinary & SMB Menu Photo Restoration & Upgrade',
    subtitle: 'Appetizing texture enhancement for delivery apps & menus',
    description:
      'Enhance dim phone food photos into bright, appetizing menu visuals while keeping real portion honesty.',
  },
  'restorasi-dan-colorize-foto': {
    title: 'AI Photo Restoration, Upscale & Colorization',
    subtitle: 'Fix scratches/blur (/RESTORE), upscale (/UPSCALE), & colorize (/COLORIZE)',
    description:
      'Restore damaged vintage photos, sharpen low-res shots, and add realistic historical color using AI-only workflows.',
  },
  'potret-dan-karakter': {
    title: 'AI Portraits, Characters & Composites',
    subtitle: 'Structure prompts for original portraits, consistent characters, and reference composites',
    description:
      'Build repeatable prompts for original imagery, conceptual portraits, brand characters, and reference-based composites.',
  },
  'foto-produk-dan-komersial': {
    title: 'AI Product Photography, Studio & Mockups',
    subtitle: 'Commercial product staging and mockups without altering real product facts',
    description:
      'Create studio lighting, lifestyle scenes, and realistic mockups from your product references while keeping labels and geometry faithful.',
  },
  'identitas-visual-dan-ilustrasi': {
    title: 'Logo Concepts, Mascots & Illustrations',
    subtitle: 'Explore visual identity concepts, mascots, and editorial illustrations',
    description:
      'Direct clean logo concepts, brand mascots, and bespoke illustration styles with explicit composition and color constraints.',
  },
  'lingkungan-dan-concept-art': {
    title: 'Landscapes, Interiors & Concept Art',
    subtitle: 'Architectural scenes, environments, and world-building visuals',
    description:
      'Generate atmospheric landscapes, interior design explorations, and environmental concept art with coherent lighting.',
  },

  // Pillar 2: Marketing & Content
  'poster-hard-selling-promo': {
    title: 'Hard-Selling Flash Sale & Promo Poster',
    subtitle: 'Clear visual hierarchy: Headline → Offer → Urgency CTA',
    description:
      'Build high-converting promotional posters with clear price callouts, clean negative space, and mobile-readable typography.',
  },
  'poster-soft-selling-edukasi': {
    title: 'Educational & Storytelling Soft-Selling Poster',
    subtitle: 'Audience-first insight poster that builds trust before pitching',
    description:
      'Design saveable educational and storytelling posters that connect with audience pain points before introducing your offer.',
  },
  'carousel-edukasi-7-slide': {
    title: '7-Slide Educational Carousel (Hook → Action)',
    subtitle: 'Curiosity bridge on every slide edge to boost swipe-through rate',
    description:
      'Turn complex ideas or articles into 7 structured Instagram/LinkedIn carousel slides from bold opening hook to saveable CTA.',
  },
  'carousel-studi-kasus-klien': {
    title: 'Client Case Study & Transformation Carousel',
    subtitle: 'Data-backed STAR narrative: Before → Process → Real Result',
    description:
      'Present client results and project breakdowns transparently as a compelling swipeable portfolio carousel.',
  },
  'kalender-konten-30-hari': {
    title: '30-Day Editorial Calendar & Idea Bank',
    subtitle: 'Balanced 4-pillar content matrix across Reels, Carousels & Stories',
    description:
      'Generate a structured 30-day content schedule with hooks, angles, formats, and CTAs tailored to your target audience.',
  },
  'repurposing-1-jadi-10': {
    title: 'Content Repurposing System: 1 Asset to 10 Posts',
    subtitle: 'Multiply one webinar, article, or podcast into multi-platform formats',
    description:
      'Systematically break down one long-form source into short videos, carousels, threads, email notes, and quote cards.',
  },
  'thumbnail-youtube-berbasis-tujuan': {
    title: 'Goal-Driven YouTube Thumbnails',
    subtitle: 'High-CTR composition, clear focal subject & 3-word curiosity text',
    description:
      'Design click-worthy yet honest YouTube thumbnail concepts aligned to your video’s topic, emotion, and mobile readability.',
  },
  'video-affiliate-berbasis-produk': {
    title: 'Affiliate Video: Planner → Generator → Final Review',
    subtitle: 'Multi-Role product review script, scene storyboard & AI execution prompts',
    description:
      'Plan honest, high-retention affiliate review videos separating product facts, scene planning (AI Planner), and AI video execution (AI Executor).',
  },
  'riset-kompetitor-dan-audiens': {
    title: 'Competitor, Pricing & Audience Research',
    subtitle: 'Map audience pain points, public pricing tiers & positioning gaps',
    description:
      'Structure evidence-based competitor and audience research without fabricated market figures.',
  },
  'tren-pasar-dan-peluang': {
    title: 'Market Trends & Product Opportunities',
    subtitle: 'Evaluate demand signals, seasonal patterns & underserved niches',
    description:
      'Analyze market opportunities and test hypotheses systematically using clearly separated facts and assumptions.',
  },
  'strategi-peluncuran-dan-pertumbuhan': {
    title: 'Launch & Growth Strategy',
    subtitle: 'Go-to-market roadmap, channel mix & conversion milestones',
    description:
      'Build a practical product launch plan with staged pre-launch, launch-week, and retention actions.',
  },
  'copywriting-marketing': {
    title: 'Marketing Copywriting, Captions & Product Descriptions',
    subtitle: 'Clear value propositions, ad angles & persuasive copy frameworks',
    description:
      'Draft landing page sections, social captions, ad variations, and honest product descriptions matched to your brand tone.',
  },
  'layanan-pelanggan-dan-email': {
    title: 'Customer Replies, Emails & Follow-Ups',
    subtitle: 'Polite, fast response templates for WhatsApp, email & sales follow-ups',
    description:
      'Create empathetic customer support scripts, objection handling replies, and structured follow-up sequences.',
  },

  // Pillar 3: Presentations & Decks
  'pitch-deck-investor-10-slide': {
    title: '10-Slide Investor & Client Pitch Deck',
    subtitle: 'Problem, Solution, Traction, Business Model & Ask with speaker notes',
    description:
      'Structure a persuasive 10-slide pitch deck with concise slide headlines, visual cues, and timed speaker notes.',
  },
  'proposal-tender-klien-b2b': {
    title: 'B2B Client Proposal & Tender Deck',
    subtitle: 'Client challenges, 3-month roadmap, KPIs & tiered pricing options',
    description:
      'Prepare polished B2B project proposals covering scope, deliverables, timeline, and transparent investment tiers.',
  },
  'deck-peluncuran-produk-baru': {
    title: 'New Product Launch & Demo Deck',
    subtitle: 'Hero feature highlights, value comparison & live demo flow',
    description:
      'Craft an engaging launch presentation that leads smoothly into a live demo and clear pre-order/adoption CTA.',
  },
  'company-profile-sales-deck': {
    title: 'Modern Company Profile & Service Catalog Deck',
    subtitle: 'Capabilities, portfolio proof, workflow & core service packages',
    description:
      'Present your company story, credentials, and services clearly for corporate prospects and partners.',
  },
  'slide-mengajar-interaktif-kurmer': {
    title: 'Interactive Teaching Slides (Kurikulum Merdeka)',
    subtitle: 'Projector-friendly lessons with sparking questions & reflection quizzes',
    description:
      'Create engaging classroom slide decks structured with warm-up hooks, visual concept breakdowns, and mini-assessments.',
  },
  'deck-pelatihan-workshop-sop': {
    title: 'Internal Training & SOP Workshop Deck',
    subtitle: 'Escalation flows, role-play scenarios & quality checklists',
    description:
      'Turn operational SOPs into interactive onboarding and staff workshop decks with practical exercises.',
  },

  // Pillar 4: Web, Apps & UI/UX
  'arsitektur-multi-role-vibe-coding': {
    title: 'Multi-Role Vibe Coding Architecture (AI Planner + AI Executor)',
    subtitle: 'Project-agnostic discovery, PRD, Owner approval gate & scoped build handoff',
    description:
      'Build reliable fullstack web apps by separating discovery and planning (AI Planner / Agent A), your approval gate, and scoped code execution (AI Executor / Agent B).',
  },
  'vibe-coding-prototipe-cepat': {
    title: 'Single-Agent Vibe Coding for Fast Prototypes & Utilities',
    subtitle: 'Rapid MVP iteration in one AI coding tool without heavy handoffs',
    description:
      'Go from idea to working interactive web prototype or personal utility rapidly using a single focused AI coding tool.',
  },
  'website-portofolio-cv-interaktif': {
    title: 'Interactive Portfolio & CV Website',
    subtitle: 'Bold hero, case study gallery, experience timeline & contact section',
    description:
      'Design and ship a clean personal portfolio or interactive resume ready for static hosting.',
  },
  'katalog-mobile-whatsapp': {
    title: 'Mobile-First Product Catalog & WhatsApp Order Web App',
    subtitle: 'Category filters, local cart & auto-formatted WhatsApp order checkout',
    description:
      'Build a lightweight mobile catalog tailored for Instagram/TikTok bio traffic with direct WhatsApp order summaries.',
  },
  'uiux-universal-website-aplikasi': {
    title: 'Universal UI/UX Design & Upgrade for Websites & Apps',
    subtitle: 'Create new designs, upgrade existing UIs, or run UI/UX audits with AI Planner → Google Stitch / v0 / Lovable',
    description:
      'Universal workflow for landing pages, company profiles, dashboards, e-commerce, mobile apps, and internal web apps. Choose New Design, Upgrade Existing, or UI/UX Audit, approve the UX plan first, then optionally execute in Google Stitch, v0, or Lovable.',
  },
  'redesign-dashboard-saas': {
    title: 'Modern SaaS Dashboard Redesign',
    subtitle: 'Case study: cleaner KPI hierarchy, reduced visual clutter & clear primary actions',
    description:
      'Audit and upgrade dense B2B or SaaS dashboards into scannable, well-structured layouts.',
  },
  'audit-upgrade-checkout': {
    title: 'E-Commerce Checkout Audit & UX Upgrade',
    subtitle: 'Case study: frictionless mobile checkout flow reducing cart abandonment',
    description:
      'Identify UX friction in checkout forms and redesign a faster, clearer payment and shipping flow.',
  },
  'chatbot-telegram-pengembangan': {
    title: 'Building a Telegram Bot with Multi-Role Workflow',
    subtitle: 'Command design, webhook/sheet architecture & safe credential handoff',
    description:
      'Plan bot commands, state flows, and error handling with AI Planner before implementing code with AI Executor.',
  },
  'apps-script-dan-dashboard': {
    title: 'Google Apps Script & Sheets-Based Dashboard',
    subtitle: 'Turn Google Sheets into automated web dashboards, PDFs & alerts',
    description:
      'Architect Apps Script triggers, data validation, and browser dashboards with clear Multi-Role planning and execution.',
  },
  'hosting-web-statis': {
    title: 'Deploy Static Web Apps on Vercel or Netlify',
    subtitle: 'Build verification, environment checks & custom domain checklist',
    description:
      'Prepare clean production builds, routing fallbacks, and deployment verification steps without downtime.',
  },
  'draft-privacy-policy': {
    title: 'Privacy Policy & Terms of Use Draft',
    subtitle: 'Structured legal policy outline ready for compliance review',
    description:
      'Draft clear, plain-language Privacy Policy and Terms of Use frameworks tailored to your app’s actual data handling.',
  },

  // Pillar 5: Work, Finance & Education
  'master-excel-surat-masuk-keluar': {
    title: 'Master Excel Incoming & Outgoing Correspondence Log',
    subtitle: 'Automated document numbering, disposition tracking & dynamic formulas',
    description:
      'Build a structured office correspondence register with automatic numbering formulas, dropdown validations, and status filters.',
  },
  'kalkulator-hpp-margin-bisnis': {
    title: 'COGS (HPP) & Business Margin Calculator',
    subtitle: 'Unit cost breakdown, marketplace fee simulation & target pricing',
    description:
      'Calculate accurate product unit costs, platform commissions, and net profit margins using transparent spreadsheet formulas.',
  },
  'pencatatan-kas-sederhana': {
    title: 'Simple Daily Cash Book',
    subtitle: 'Track cash/QRIS sales, daily expenses & end-of-shift drawer checks',
    description:
      'Set up an easy daily cashflow sheet for shops, cafes, and small teams with running balance verification.',
  },
  'laporan-laba-rugi-analisis-kas': {
    title: 'Profit & Loss Statement & Cash Analysis Dashboard',
    subtitle: 'Structured chart of accounts, expense ratios & cash runway visibility',
    description:
      'Organize monthly income statements and cash diagnostics while keeping all financial numbers auditable.',
  },
  'proyeksi-arus-kas-bep': {
    title: '12-Month Cashflow Forecast & Break-Even (BEP)',
    subtitle: 'Conservative vs optimistic scenarios with cash buffer thresholds',
    description:
      'Model 12-month revenue projections, fixed/variable costs, and break-even timelines before expanding.',
  },
  'modul-ajar-bank-soal-hots': {
    title: 'Teaching Module & HOTS Question Bank',
    subtitle: 'Curriculum-aligned lesson plans & C4–C6 assessment blueprints',
    description:
      'Draft structured teaching modules, learning activities, and higher-order thinking (HOTS) questions grounded in official references.',
  },
  'rubrik-penilaian-proyek-umpan-balik': {
    title: 'Project Grading Rubric & Student Feedback',
    subtitle: '4-level scoring matrix, weighted criteria & constructive feedback notes',
    description:
      'Create transparent project assessment rubrics and personalized, growth-oriented student feedback comments.',
  },
  'operasional-sop-dan-hr': {
    title: 'SOPs, HR & Operational Documentation',
    subtitle: 'Clear standard operating procedures, onboarding & role checklists',
    description:
      'Document repeatable team SOPs, hiring scorecards, and daily operational checklists ready for real teams.',
  },
  'produktivitas-dan-kegiatan': {
    title: 'Productivity, Meeting Minutes & Prompt Optimization',
    subtitle: 'Actionable meeting summaries, task breakdowns & workflow clarity',
    description:
      'Convert messy meeting notes into crisp action items, weekly updates, and well-structured work plans.',
  },
  'presentasi-slide-powerpoint': {
    title: 'Create Presentations, Slides & PowerPoint',
    subtitle:
      'Structure slide-by-slide outlines, concise copy, visual suggestions, design direction, and speaker notes for any topic',
    description:
      'Build presentations, slide decks, and PowerPoint drafts for any topic—business meetings, seminars, activity reports, school/college assignments, talks, or proposals—without forcing a 10-slide investor pitch format.',
  },
  'desain-poster-acara-undangan': {
    title: 'Event Poster & Invitation Design',
    subtitle:
      'Visual concept, event info hierarchy, poster/invitation copy, Canva/Figma layout guide, and optional background artwork prompt',
    description:
      'Design event posters, flyers, or digital and print invitations for seminars, webinars, workshops, community talks, weddings, birthdays, festivals, and gatherings with clear visual hierarchy.',
  },
};

const DIFFICULTY_EN: Record<string, string> = {
  Pemula: 'Beginner',
  Menengah: 'Intermediate',
  Lanjutan: 'Advanced',
};

const TIME_REPLACEMENTS: Array<[RegExp, string]> = [
  [/menit/gi, 'min'],
  [/jam/gi, 'hr'],
];

import {
  translateIndonesianProseToEn,
  translateMasterPromptToEn,
  translatePromptMeta,
} from './promptTranslationsEn';
import {
  CAUTION_TITLE_EN,
  translateBeforeAfterLabel,
  translateOutcome,
  translatePathway,
  translateSample,
  translateToolLabel,
} from './catalogEntitiesEn';

export {
  translateBeforeAfterLabel,
  translateOutcome,
  translatePathway,
  translatePromptMeta,
  translateSample,
  translateToolLabel,
};

export function translateDifficulty(
  difficulty: PlaybookGuide['difficulty'],
  lang: AppLanguage
): string {
  if (lang === 'id') return difficulty;
  return DIFFICULTY_EN[difficulty] ?? difficulty;
}

export function translateEstimatedTime(
  estimatedTime: string,
  lang: AppLanguage
): string {
  if (lang === 'id') return estimatedTime;
  let result = estimatedTime;
  for (const [pattern, replacement] of TIME_REPLACEMENTS) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

export function translateProfession(
  role: ProfessionRole,
  lang: AppLanguage
): string {
  if (lang === 'id') return role;
  return PROFESSION_EN[role] ?? role;
}

export function translatePillar(
  pillar: PillarDefinition,
  lang: AppLanguage
): PillarDefinition {
  if (lang === 'id') return pillar;
  const tr = PILLAR_EN[pillar.id];
  if (!tr) return pillar;
  return {
    ...pillar,
    title: tr.title,
    description: tr.description ?? pillar.description,
  };
}

export function translateSubCategory(
  sub: PlaybookCategory,
  lang: AppLanguage
): PlaybookCategory {
  if (lang === 'id') return sub;
  const tr = SUBCATEGORY_EN[sub.id];
  if (!tr) return sub;
  return {
    ...sub,
    title: tr.title,
    shortTitle: tr.shortTitle,
    description: tr.description,
  };
}

export function translateGuideSummary(
  guide: PlaybookGuide,
  lang: AppLanguage
): { title: string; subtitle: string; description: string } {
  if (lang === 'id') {
    return {
      title: guide.title,
      subtitle: guide.subtitle,
      description: guide.description,
    };
  }
  const explicit = GUIDE_TITLE_EN[guide.id];
  if (explicit) {
    return {
      title: explicit.title,
      subtitle: explicit.subtitle ?? translateIndonesianProseToEn(guide.subtitle),
      description:
        explicit.description ?? translateIndonesianProseToEn(guide.description),
    };
  }
  return {
    title: translateIndonesianProseToEn(guide.title),
    subtitle: translateIndonesianProseToEn(guide.subtitle),
    description: translateIndonesianProseToEn(guide.description),
  };
}

export function translateWorkflowStep(
  step: WorkflowStep,
  lang: AppLanguage
): WorkflowStep {
  if (lang === 'id') return step;
  return {
    ...step,
    title: translateIndonesianProseToEn(step.title),
    tool: translateToolLabel(step.tool, lang),
    description: translateIndonesianProseToEn(step.description),
    proTip: step.proTip ? translateIndonesianProseToEn(step.proTip) : '',
  };
}

export function translateCaution(
  caution: GuideCaution,
  lang: AppLanguage
): GuideCaution {
  if (lang === 'id') return caution;
  return {
    ...caution,
    title:
      CAUTION_TITLE_EN[caution.title.trim()] ??
      translateIndonesianProseToEn(caution.title),
    detail: translateIndonesianProseToEn(caution.detail),
  };
}

/**
 * Provides genuine static English Master Prompt text while strictly preserving
 * every canonical `[Variable Name]` token verbatim so user values never reset
 * when toggling ID <-> EN.
 */
export function localizePromptTemplate(
  prompt: PromptDefinition,
  lang: AppLanguage
): string {
  if (lang === 'id') return prompt.template;
  return translateMasterPromptToEn(prompt.template);
}
