/**
 * Central portfolio profile & launch configuration.
 */
export const PROFILE = {
  name: 'Jeel Talsaniya',
  monogram: 'JT.',
  identityLine: 'JEEL TALSANIYA · FULL-STACK, DATA & AI AUTOMATION',
  brandMessage:
    'Replacing paper workflows and scattered spreadsheets with production web apps, real-time APIs, and automated pipelines.',
  roleTags: [
    'Junior Software Developer',
    'Full-Stack (React / Node.js)',
    'AI Automation (n8n / Make.com / Python)',
    'Data & SQL (MySQL / Power BI)',
  ],
  locationChip: 'Rajkot · Open to Ahmedabad, Gujarat',
  locationShort: 'Rajkot · Open to Ahmedabad',
  graduating: '2027',
  heroLines: ['FULL-STACK WEB,', 'AI AUTOMATION', '& DATA SYSTEMS.'],
  intro:
    'Final-year BCA student (2024–2027) building React/Next.js web applications, n8n/Make.com workflow automations, and SQL/Python data tools—open to Junior Software, Data & AI roles in Ahmedabad and Rajkot.',
  resume: {
    url: '/resume.pdf',
    fileName: 'Jeel-Talsaniya-Resume.pdf',
  },
  contact: {
    // Supply verified professional email before launch (e.g. 'hello@jeeltalsaniya.dev')
    email: '',
    headline: 'OPEN TO JUNIOR SOFTWARE, DATA & AI ROLES.',
    availabilityNote:
      'Available for technical interviews and entry-level roles with engineering teams in Ahmedabad and Rajkot, Gujarat.',
  },
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: '', // Supply LinkedIn profile URL
      status: 'Coming soon',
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
      subtitle: 'Full-stack web applications',
      description:
        'Responsive UIs and multi-role applications using HTML5, CSS3, JavaScript, React, Next.js, Node.js, PHP, and relational schemas in SQL/MySQL/SQLite; core OOP in Java.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Java', 'PHP', 'SQL'],
      evidenceSlugs: ['jeel-elegant-surfaces', 'bajrang-qr-ordering', 'hydrafit-gym-os'],
    },
    {
      index: '02',
      title: 'AUTOMATE',
      subtitle: 'Workflows & AI integrations',
      description:
        'Event-driven business workflows using Make.com, n8n, REST webhooks, Server-Sent Events (SSE), and Python pipelines integrating whisper.cpp, OpenCV, and LLM APIs.',
      stack: ['Automation', 'n8n', 'Make.com', 'AI APIs', 'Webhooks & SSE', 'Python'],
      evidenceSlugs: ['bajrang-qr-ordering', 'clipforge-pipeline', 'sineva-ai'],
    },
    {
      index: '03',
      title: 'ANALYZE',
      subtitle: 'Structured data & reporting',
      description:
        'Relational schema design, automated 7-sheet Excel (.xlsx) operational exports, SQL querying, Python data processing, and Power BI reporting.',
      stack: ['SQL', 'MySQL', 'SQLite', 'Python', 'Excel (.xlsx)', 'Power BI'],
      evidenceSlugs: ['bajrang-qr-ordering', 'hydrafit-gym-os', 'clipforge-pipeline'],
    },
  ],
  techStack: [
    {
      id: 'frontend',
      index: '01',
      label: 'Frontend & UI',
      summary: 'Responsive interfaces, semantic HTML & component systems',
      items: [
        { name: 'HTML5', core: true },
        { name: 'CSS3', core: true },
        { name: 'JavaScript (ES6+)', core: true },
        { name: 'React', core: true },
        { name: 'Next.js', core: true },
        { name: 'Tailwind CSS', core: true },
        { name: 'Vite', core: true },
        { name: 'Motion', core: true },
      ],
    },
    {
      id: 'backend',
      index: '02',
      label: 'Backend & Languages',
      summary: 'Application logic, REST endpoints, auth & core programming',
      items: [
        { name: 'Node.js', core: true },
        { name: 'Python', core: true },
        { name: 'Java (Core / OOP Coursework)', core: true },
        { name: 'PHP', core: true },
        { name: 'Express', core: true },
        { name: 'REST APIs', core: true },
      ],
    },
    {
      id: 'automation',
      index: '03',
      label: 'Automation & AI',
      summary: 'Event-driven workflows, webhooks & local AI media pipelines',
      items: [
        { name: 'Workflow Automation', core: true },
        { name: 'n8n', core: true },
        { name: 'Make.com', core: true },
        { name: 'AI Tool & API Integrations', core: true },
        { name: 'Webhooks & SSE', core: true },
        { name: 'whisper.cpp / OpenCV', core: true },
      ],
    },
    {
      id: 'data',
      index: '04',
      label: 'Data, Databases & Tooling',
      summary: 'Relational schemas, BI reporting & developer workflow',
      items: [
        { name: 'SQL', core: true },
        { name: 'MySQL', core: true },
        { name: 'SQLite', core: true },
        { name: 'Power BI (BI Reporting)', core: true },
        { name: 'Excel (.xlsx)', core: true },
        { name: 'Git & GitHub', core: true },
        { name: 'VS Code', core: true },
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
        'Coursework in Java/OOP, relational databases (SQL/MySQL), web development (HTML/CSS/JS/PHP), and software engineering alongside production and prototype builds.',
      status: 'In Progress',
    },
    {
      period: '2026',
      role: 'Internship · SaaS Interface & Workflow Contributor',
      org: 'Sineva AI',
      kind: 'Industry Internship',
      summary:
        'Completed 2026 internship contributing to SaaS frontend interface modules and workflow automation tasks in a commercial codebase (proprietary product details kept confidential).',
      status: 'Completed',
    },
    {
      period: '2026 — Present',
      role: 'Founder & Builder',
      org: 'AIVA Labs',
      kind: 'Independent Initiative',
      summary:
        'Independent engineering practice used to deliver a live client website (Jeel Elegant Surfaces) and full-stack operational prototypes while actively seeking a full-time engineering or data role.',
      status: 'Active Studio',
    },
  ],
  currentlyExploring:
    'Publishing standalone project repositories with live screenshots, building a dedicated SQL + Power BI analytics case study, and preparing for engineering interviews in Ahmedabad.',
  about: {
    paragraphs: [
      'While completing my BCA in Rajkot, I focused on replacing manual registers, paper order slips, and scattered WhatsApp threads with structured web software. That practical constraint shaped how I design interfaces, databases, and automation hooks.',
      'Through AIVA Labs and independent builds, I have shipped a live flooring website with an installation cost estimator (Jeel Elegant Surfaces), built a 4-role restaurant QR ordering system with SSE sync and Make.com/n8n webhooks (Bajrang QR Ordering), and engineered a local Python + whisper.cpp video clipping pipeline (ClipForge).',
      'I am seeking an entry-level Software Developer, Data Analyst, or Junior AI Automation role in Ahmedabad or Rajkot where I can contribute to production codebases, write clean SQL and JavaScript/React, and grow through disciplined engineering code reviews.',
    ],
  },
};
