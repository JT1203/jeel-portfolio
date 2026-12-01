/**
 * Central portfolio profile & launch configuration.
 *
 * SECTION 08 — PRE-LAUNCH CONTENT CHECKLIST:
 * Supply verified values below before publishing to production.
 * Empty fields render honest, non-broken UI states rather than fabricated data.
 */
export const PROFILE = {
  name: 'Jeel Talsaniya',
  monogram: 'JT.',
  identityLine: 'JEEL TALSANIYA / FULL-STACK & AI AUTOMATION',
  brandMessage: 'I turn ideas into products people actually use.',
  locationChip: 'Gujarat, India · Open to opportunities',
  locationShort: 'Rajkot, Gujarat, India',
  graduating: '2027',
  heroLines: ['I BUILD IDEAS', 'INTO WORKING', 'PRODUCTS.'],
  intro:
    "I'm Jeel, a BCA student graduating in 2027, building useful web products, AI-powered workflows, and data-led solutions from Gujarat, India.",
  resume: {
    url: '/resume.pdf',
    fileName: 'Jeel-Talsaniya-Resume.pdf',
    isDraft: true,
    note: 'Starter résumé PDF compiled from verified portfolio facts. Replace public/resume.pdf with final signed résumé before launch.',
  },
  contact: {
    // Supply verified professional email before launch (e.g. 'hello@jeeltalsaniya.dev')
    email: '',
    headline: 'HAVE SOMETHING WORTH BUILDING?',
    availabilityNote:
      'Open to software engineering internships, entry-level full-stack/data roles, and selected client builds.',
  },
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: '', // Supply LinkedIn profile URL
      status: 'Link pending',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/JT1203',
      status: 'Active',
    },
    {
      id: 'aiva-labs',
      label: 'AIVA Labs',
      href: 'https://github.com/JT1203/Aiva-Labs',
      status: 'GitHub Repo',
    },
  ],
  expertise: [
    {
      index: '01',
      title: 'BUILD',
      subtitle: 'Full-stack web experiences',
      description:
        'Structured interfaces, multi-role web applications, database-backed CRUD flows, and responsive business websites engineered for clarity and speed.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Java', 'PHP', 'SQL'],
      evidenceSlugs: ['jeel-elegant-surfaces', 'bajrang-qr-ordering', 'internx'],
    },
    {
      index: '02',
      title: 'AUTOMATE',
      subtitle: 'Practical business & AI workflows',
      description:
        'Connecting web apps, webhooks, and AI models to remove repetitive manual work—from restaurant order event routing to local speech-to-clip pipelines.',
      stack: ['Automation', 'n8n', 'Make.com', 'AI APIs', 'Webhooks & SSE', 'Python'],
      evidenceSlugs: ['bajrang-qr-ordering', 'clipforge-pipeline', 'sineva-ai'],
    },
    {
      index: '03',
      title: 'ANALYZE',
      subtitle: 'Data-led operational visibility',
      description:
        'Turning transactional logs, membership records, and spreadsheet exports into structured schemas, Excel workbooks, and readable decision views.',
      stack: ['SQL', 'MySQL', 'Power BI', 'Python', 'Excel (.xlsx)', 'Dashboards'],
      evidenceSlugs: ['hydrafit-gym-os', 'bajrang-qr-ordering', 'clipforge-pipeline'],
    },
  ],
  techStack: [
    {
      id: 'frontend',
      index: '01',
      label: 'Frontend & UI',
      summary: 'Responsive layouts, editorial typography & component systems',
      items: [
        { name: 'HTML5', core: true },
        { name: 'CSS3', core: true },
        { name: 'JavaScript (ES6+)', core: true },
        { name: 'React', core: true },
        { name: 'Tailwind CSS', core: false },
        { name: 'Vite', core: false },
        { name: 'Motion', core: false },
      ],
    },
    {
      id: 'backend',
      index: '02',
      label: 'Backend & Languages',
      summary: 'Application logic, APIs, auth flows & core programming',
      items: [
        { name: 'Node.js', core: true },
        { name: 'Java', core: true },
        { name: 'Python', core: true },
        { name: 'PHP', core: false },
        { name: 'Express', core: false },
        { name: 'REST APIs', core: false },
      ],
    },
    {
      id: 'automation',
      index: '03',
      label: 'Automation & AI',
      summary: 'Event-driven workflows, webhooks & practical AI integration',
      items: [
        { name: 'Automation Architecture', core: true },
        { name: 'n8n', core: true },
        { name: 'Make.com', core: true },
        { name: 'AI Tool & API Integrations', core: false },
        { name: 'Webhooks & SSE', core: false },
        { name: 'whisper.cpp / OpenCV', core: false },
      ],
    },
    {
      id: 'data',
      index: '04',
      label: 'Data, Databases & Tooling',
      summary: 'Relational schemas, BI reporting & developer workflow',
      items: [
        { name: 'SQL', core: true },
        { name: 'Power BI', core: true },
        { name: 'MySQL', core: false },
        { name: 'SQLite', core: false },
        { name: 'Excel (.xlsx)', core: false },
        { name: 'Git & GitHub', core: false },
        { name: 'VS Code', core: false },
      ],
    },
  ],
  journey: [
    {
      period: '2024 — 2027',
      role: 'Bachelor of Computer Applications (BCA)',
      org: 'Sarvodaya College of Computer Science · Saurashtra University',
      kind: 'Academic Degree',
      summary:
        'Core coursework in programming, relational databases (SQL/MySQL), web technologies, and software engineering alongside independent product builds.',
      status: 'In Progress',
    },
    {
      period: '2026',
      role: 'Internship · SaaS Interface & Workflow Contributor',
      org: 'Sineva AI',
      kind: 'Industry Internship',
      summary:
        'Completed 2026 internship contributing to SaaS interface modules and workflow implementations in a private commercial codebase. Specific deliverables and exact month dates remain permission-safe pending formal sign-off.',
      status: 'Permission-based',
    },
    {
      period: '2026 — Present',
      role: 'Founder & Builder',
      org: 'AIVA Labs',
      kind: 'Entrepreneurial Activity',
      summary:
        'Founder-led digital engineering initiative started in 2026, building custom websites, business management prototypes (QR ordering, gym operations), and workflow automation for local businesses in Gujarat—distinct from formal employment.',
      status: 'Active Studio',
    },
  ],
  currentlyExploring:
    'Refining local-first AI media pipelines, event-driven Node.js / React architectures, and structured analytics workflows with Python & SQL.',
  about: {
    paragraphs: [
      'Growing up and studying in Rajkot, I saw how many local businesses still run critical operations on scattered WhatsApp messages, paper registers, and disconnected spreadsheets. That pushed me toward software that solves concrete operational problems rather than sitting as unused demo code.',
      'Across client builds like Jeel Elegant Surfaces and prototypes like Bajrang QR Ordering and HydraFit Gym OS, I focus on the intersection of clean frontend execution, practical automation, and clear data structure—where a business owner or team member can immediately understand and trust what is on screen.',
      'As I complete my BCA (2024–2027), I am looking to join engineering teams where I can ship production full-stack features, learn rigorous code review habits, and contribute across web development, AI automation, or data-focused roles.',
    ],
  },
};
