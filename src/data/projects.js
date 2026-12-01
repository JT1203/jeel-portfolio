export const PROJECT_CATEGORIES = ['All', 'Web Apps', 'Automation', 'Data', 'Business'];

export const STATUS_STYLES = {
  Live: {
    label: 'Live',
    dotClass: 'bg-[#C4F56D]',
    badgeClass: 'border-[#C4F56D]/40 bg-[#C4F56D]/10 text-[#C4F56D]',
  },
  Prototype: {
    label: 'Prototype',
    dotClass: 'bg-[#777CFF]',
    badgeClass: 'border-[#777CFF]/40 bg-[#777CFF]/12 text-[#AEB2FF]',
  },
  Academic: {
    label: 'Academic',
    dotClass: 'bg-[#F5F6F0]/70',
    badgeClass: 'border-[#F5F6F0]/20 bg-[#F5F6F0]/5 text-[#F5F6F0]',
  },
  Private: {
    label: 'Private',
    dotClass: 'bg-[#9CA4AD]',
    badgeClass: 'border-[#9CA4AD]/30 bg-[#9CA4AD]/10 text-[#9CA4AD]',
  },
};

export const PROJECTS = [
  {
    id: 'PRJ-01',
    slug: 'jeel-elegant-surfaces',
    name: 'Jeel Elegant Surfaces',
    subtitle: 'Flooring & Interior Surface Showcase + Cost Estimator',
    oneLiner:
      'Built and deployed a responsive flooring catalogue, 8-category surface visualizer, and sq. ft. installation labour estimator with pre-filled WhatsApp enquiry routing.',
    categories: ['Web Apps', 'Business'],
    status: 'Live',
    year: '2026',
    role: 'Design, Frontend Engineering & Deployment',
    context: 'Live Client Build via AIVA Labs · Rajkot, Gujarat',
    bentoSpan: 'lg:col-span-7',
    featured: true,
    mainFeatured: true,
    hasRealScreenshots: true,
    thumbnail: '/projects/jeel-desktop.webp',
    thumbnailWidth: 1440,
    thumbnailHeight: 900,
    thumbnailAlt:
      'Desktop hero view of Jeel Elegant Surfaces website showing wooden, SPC, and gym rubber flooring categories',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Next.js 15 (v2)', 'JSON-LD'],
    liveUrl: 'https://skyblue-newt-507375.hostingersite.com/index.html',
    repoUrl: '', // Update when jeel-elegant-surfaces repo is pushed
    screens: [
      {
        src: '/projects/jeel-desktop.webp',
        width: 1440,
        height: 900,
        label: '01 / Desktop Homepage & Surface Categories',
        caption:
          'High-contrast editorial hero introducing flooring services with direct category chips and clear consultation CTAs.',
      },
      {
        src: '/projects/jeel-estimator.webp',
        width: 1440,
        height: 900,
        label: '02 / Installation Cost Estimator & Consultation',
        caption:
          'Interactive sq. ft. labour estimator paired with a structured consultation request form.',
      },
      {
        src: '/projects/jeel-mobile.webp',
        width: 780,
        height: 1688,
        label: '03 / Responsive Mobile Navigation & Flow',
        caption:
          'Mobile-first layout tuned for quick thumb navigation and instant WhatsApp enquiry handoff.',
        fit: 'contain',
      },
    ],
    caseStudy: {
      problem:
        'Jeel Elegant Surfaces offers 8+ flooring and surface installation categories across Rajkot and Gujarat, but lacked a structured online presence where homeowners, interior designers, and gym owners could inspect surface categories and estimate labour budgets before calling.',
      roleSummary:
        'Designed and built the complete multi-page production static website (v1 live on Hostinger), including dedicated service pages, interactive surface visualizer, labour cost estimator, and Schema.org metadata—followed by a v2 Next.js 15 + TypeScript refactor.',
      whatWorks: [
        'Dedicated service pages covering Wooden Flooring, SPC Flooring, Gym Rubber Tiles, Artificial Grass, Carpets, PVC Planks, and Deck Flooring.',
        'Interactive Surface Visualizer allowing visitors to switch between flooring textures and inspect specifications directly in the browser.',
        'Installation Cost Estimator calculating rough labour budget ranges from surface type and project square footage.',
        'Mobile-optimized layout with lightbox gallery and pre-filled WhatsApp enquiry routing.',
      ],
      architecture: [
        'Production v1: Semantic HTML5, CSS3, and modular Vanilla JavaScript deployed on Hostinger static hosting for fast initial paint.',
        'LocalBusiness JSON-LD structured data for local search visibility.',
        'v2 Refactor (Next.js 15, React 19, TypeScript, Tailwind CSS): Componentized into SurfaceVisualizer, CostEstimator, RoomFinder, and ConsultationForm.',
      ],
      challenges: [
        'Keeping installation-labour-only estimates transparent so prospects understand materials are priced separately before requesting a site visit.',
        'Maintaining crisp visual legibility over full-bleed architectural photography across both desktop and narrow mobile screens.',
      ],
    },
  },
  {
    id: 'PRJ-02',
    slug: 'bajrang-qr-ordering',
    name: 'Bajrang QR Ordering',
    subtitle: '4-Role Restaurant Operations & Webhook Platform',
    oneLiner:
      'Engineered a 4-role restaurant system (Multilingual QR Menu, Waiter, Kitchen Display, Admin) with SSE live sync, 7-sheet .xlsx export, and Make/n8n webhooks.',
    categories: ['Web Apps', 'Automation', 'Business', 'Data'],
    status: 'Prototype',
    year: '2026',
    role: 'Full-Stack Architecture & Automation Design',
    context: 'Local Prototype · Built for Rajkot hospitality workflow',
    bentoSpan: 'lg:col-span-5',
    featured: true,
    mainFeatured: true,
    hasRealScreenshots: false,
    visualKey: 'bajrang',
    thumbnailAlt:
      'Architectural UI schematic of Bajrang QR Ordering syncing table menu, waiter queue, kitchen display, and webhooks',
    tech: ['Next.js', 'React', 'SQLite', 'SSE', 'Make / n8n'],
    liveUrl: '',
    repoUrl: '', // Update when bajrang-qr-ordering repo is pushed
    screens: [
      {
        visualKey: 'bajrang',
        label: '01 / Synced 4-Role Real-Time Architecture',
        caption:
          'Architectural UI schematic mapped directly to the implemented /table/[code], /waiter, /kitchen, and /admin routes.',
      },
    ],
    caseStudy: {
      problem:
        'Small and mid-sized restaurants often lose order accuracy during rush hours when table orders, kitchen preparation, waiter calls, and billing live on disconnected slips of paper.',
      roleSummary:
        'Architected and built the local full-stack prototype covering four role-authenticated interfaces, real-time Server-Sent Events (SSE) synchronization, multi-language menu data, PDF invoicing, and automation webhooks.',
      whatWorks: [
        'Mobile-first customer table menu (/table/[code]) supporting English, Gujarati, and Hindi with live order status tracking, waiter call, and PDF bill download.',
        'Real-time Kitchen Display System (/kitchen) and Waiter Service Panel (/waiter) updated over SSE without manual page reloads.',
        'Admin Command Centre (/admin) with QR PNG/PDF generation, secret rotation, JWT role-based access control (jose), and multilingual catalogue editing.',
        '7-sheet Excel (.xlsx) export and real-time webhook triggers (Make.com & n8n blueprints) for order.placed, payment.settled, and feedback.submitted events.',
      ],
      architecture: [
        'Next.js App Router + React + TypeScript frontend paired with Node.js SQLite (node:sqlite) persistence.',
        'Server-Sent Events (SSE) broadcast stream keeping kitchen, waiter, and table clients synchronized.',
        'Outbound webhook dispatcher with importable Make.com blueprint and n8n workflow JSON templates.',
        'QR generation (qrcode) and downloadable customer invoices (pdfkit).',
      ],
      challenges: [
        'Designing table QR secret rotation so stale links cannot place unauthorized orders after a session closes.',
        'Structuring the 7-sheet Excel workbook cleanly (Orders, Line Items, Bills, CRM, Menu, Staff, Summary) for non-technical restaurant owners.',
      ],
    },
  },
  {
    id: 'PRJ-03',
    slug: 'clipforge-pipeline',
    name: 'ClipForge',
    subtitle: 'Local Privacy-First AI Video Clipping Tool',
    oneLiner:
      'Built a privacy-first short-form video clipper pairing React + Vite with a Python backend for whisper.cpp transcription, viral scoring, and 9:16 OpenCV reframing.',
    categories: ['Automation', 'Data'],
    status: 'Prototype',
    year: '2026',
    role: 'Pipeline & Full-Stack Builder',
    context: 'Personal Prototype · Local AI Workflow',
    bentoSpan: 'lg:col-span-5',
    featured: true,
    mainFeatured: true,
    hasRealScreenshots: false,
    visualKey: 'clipforge',
    thumbnailAlt:
      'Pipeline schematic for ClipForge showing ingestion, whisper.cpp transcription, scoring, and 9:16 video export',
    tech: ['React', 'Vite', 'Python', 'whisper.cpp', 'OpenCV'],
    liveUrl: '',
    repoUrl: '', // Update when clipforge repo is pushed
    screens: [
      {
        visualKey: 'clipforge',
        label: '01 / Local AI Transcription & Reframing Pipeline',
        caption:
          'Modular processing pipeline built to run 100% locally with optional free-tier LLM scoring.',
      },
    ],
    caseStudy: {
      problem:
        'Cloud AI clipping SaaS tools lock creators behind recurring subscriptions and upload long raw videos to third-party servers just to extract short-form vertical clips.',
      roleSummary:
        'Built a local-first tool pairing a React + Vite frontend with a Python backend that orchestrates yt-dlp, whisper.cpp, OpenCV face-tracking, and FFmpeg ASS caption rendering.',
      whatWorks: [
        'Video/audio ingestion from local files or YouTube URLs alongside SQLite checkpoint resume.',
        'Word-level transcription using local whisper.cpp GGML models (supporting English, Hindi, Gujarati, and Hinglish) plus optional Groq free API.',
        'Hybrid segment scoring combining audio energy spikes, hook heuristics, and optional Ollama/Gemini/Groq scoring.',
        '9:16 vertical reframing with OpenCV face-tracking and styled ASS/SRT/VTT caption export.',
      ],
      architecture: [
        'React + Vite + TypeScript frontend communicating with a Python FastAPI backend.',
        'Local media toolchain: yt-dlp, whisper-cli.exe, deep-translator, OpenCV, and FFmpeg.',
        'SQLite project library preserving checkpoints so long runs can resume safely.',
      ],
      challenges: [
        'Synchronizing word-level timestamps cleanly into readable safe-zone ASS subtitle presets for 1080x1920 vertical exports.',
        'Handling bilingual Hinglish/Gujarati transcripts while keeping translation optional.',
      ],
    },
  },
  {
    id: 'PRJ-04',
    slug: 'hydrafit-gym-os',
    name: 'HydraFit Gym OS',
    subtitle: 'Memberships, QR Check-In & Renewal Management',
    oneLiner:
      'Developed a role-scoped gym management app covering member plans, /checkin QR attendance, trainer rosters, and renewal/payment tracking.',
    categories: ['Web Apps', 'Data', 'Business'],
    status: 'Prototype',
    year: '2026',
    role: 'Full-Stack Prototype Engineering',
    context: 'Local Prototype · Business Operations System',
    bentoSpan: 'lg:col-span-7',
    featured: true,
    mainFeatured: true,
    hasRealScreenshots: false,
    visualKey: 'hydrafit',
    thumbnailAlt:
      'Architectural UI schematic of HydraFit Gym OS showing member management, QR attendance, and renewal queues',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'QR Code'],
    liveUrl: '',
    repoUrl: '', // Update when hydrafit-gym-os repo is pushed
    screens: [
      {
        visualKey: 'hydrafit',
        label: '01 / Role-Based Gym Operations Overview',
        caption:
          'System schematic reflecting the implemented Owner, Reception, Trainer, and Member operational views.',
      },
    ],
    caseStudy: {
      problem:
        'Independent gyms commonly track active memberships, trainer assignments, daily check-ins, and upcoming fee renewals in separate spreadsheets—leading to missed renewals and reception bottlenecks.',
      roleSummary:
        'Built the end-to-end local prototype with role-scoped navigation (owner, reception, trainer, member), dedicated API endpoints, QR check-in flow, and printable payment receipts.',
      whatWorks: [
        'Role-aware dashboard restricting sensitive payment and settings modules to authorized owner/reception accounts.',
        'Member directory, membership plan configuration, trainer assignment, and enquiry tracking.',
        'Dedicated QR attendance check-in route (/checkin) and daily attendance logs.',
        'Payment ledger with receipt modal and renewal request tracking.',
      ],
      architecture: [
        'Next.js + React + TypeScript client views backed by RESTful route handlers (/api/members, /api/attendance, /api/renewals, /api/payments).',
        '23-table MySQL 8+ reference schema (database/schema.sql) modeling branches, RBAC roles/permissions, trainers, memberships, attendance, and payments alongside local JSON prototype state.',
        'Lucide React iconography and Tailwind CSS responsive layout.',
      ],
      challenges: [
        'Enforcing clean separation of permissions across four distinct user roles without duplicating UI navigation trees.',
        'Modeling renewal status transitions alongside partial/completed payment records.',
      ],
    },
  },
  {
    id: 'PRJ-05',
    slug: 'internx',
    name: 'InternX',
    subtitle: 'PHP & MySQL Recruitment & Internship Portal',
    oneLiner:
      'Academic web platform structured around separate Student, Company, and Admin workflows for campus internship matching.',
    categories: ['Web Apps', 'Data'],
    status: 'Academic',
    year: '2025',
    role: 'Full-Stack Student Developer',
    context: 'Academic Project · BCA Coursework',
    bentoSpan: 'lg:col-span-6',
    featured: false,
    mainFeatured: false,
    hasRealScreenshots: false,
    visualKey: 'internx',
    thumbnailAlt: 'Entity relationship and role flow schematic for InternX PHP and MySQL portal',
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    liveUrl: '',
    repoUrl: '',
    screens: [
      {
        visualKey: 'internx',
        label: '01 / Three-Role Portal & Relational Schema',
        caption:
          'System view illustrating Student applications, Company listings, and Admin moderation flows.',
      },
    ],
    caseStudy: {
      problem:
        'Campus internship coordination often relies on unstructured PDFs and messaging groups, making it hard for students to track applications and for administrators to verify listings.',
      roleSummary:
        'Designed the relational MySQL schema and implemented server-rendered PHP flows for student registration, company job posting, application tracking, and admin oversight.',
      whatWorks: [
        'Student portal for browsing verified openings and tracking application status.',
        'Company portal for publishing internship listings and reviewing candidate submissions.',
        'Admin panel for approving accounts, moderating listings, and viewing platform records.',
      ],
      architecture: [
        'Server-side PHP session authentication and parameterized MySQL queries.',
        'Normalized relational tables linking users, company profiles, internship postings, and applications.',
        'Responsive HTML5/CSS3 templates with vanilla JavaScript form validation.',
      ],
      challenges: [
        'Preventing duplicate applications and enforcing strict role isolation between student, company, and admin sessions.',
      ],
    },
  },
  {
    id: 'PRJ-06',
    slug: 'sineva-ai',
    name: 'Sineva AI',
    subtitle: 'SaaS Interface & Workflow Contributions',
    oneLiner:
      '2026 commercial SaaS internship contributing to frontend interface components and workflow integrations (proprietary details confidential).',
    categories: ['Web Apps', 'Automation'],
    status: 'Private',
    year: '2026',
    role: 'Intern Contributor',
    context: 'Commercial Internship (2026) · Confidentiality-protected',
    bentoSpan: 'lg:col-span-6',
    featured: false,
    mainFeatured: false,
    hasRealScreenshots: false,
    visualKey: 'sineva',
    thumbnailAlt: 'Minimal permission-safe architecture card for Sineva AI SaaS internship work',
    tech: ['SaaS UI', 'Workflow Automation', 'Frontend'],
    liveUrl: '',
    repoUrl: '',
    screens: [
      {
        visualKey: 'sineva',
        label: '01 / Confidentiality-Protected Summary',
        caption:
          'Visual placeholder respecting proprietary code boundaries.',
      },
    ],
    caseStudy: {
      problem:
        'NDA and commercial confidentiality restrict publishing proprietary client screenshots, internal metrics, or source code.',
      roleSummary:
        'Completed 2026 internship contributing to SaaS frontend interface components and automated workflow tasks in a team codebase.',
      whatWorks: [
        'Frontend UI updates and workflow integration support delivered within team review cycles.',
        'Permission-safe portfolio entry respecting proprietary product boundaries.',
      ],
      architecture: [
        'Commercial SaaS frontend and workflow integration stack (proprietary architecture details omitted).',
      ],
      challenges: [
        'Collaborating cleanly within an active production codebase while maintaining strict confidentiality.',
      ],
    },
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
