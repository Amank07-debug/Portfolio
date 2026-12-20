/**
 * Content for the /portfolio route only (Amanverse reads src/data/portfolio.ts,
 * which is left untouched). Facts come from public/Aman_Kumar_Resume.pdf,
 * src/data/portfolio.ts, and details Aman supplied directly (marked below).
 */
import { education, profile } from './portfolio';

export { education, profile };

export const hero = {
  name: ['AMAN', 'KUMAR'],
  kicker: 'Developer. Builder. Curious mind.',
  statement: 'I build digital experiences, intelligent systems and products that solve real problems.',
  disciplines: ['AI', 'Full Stack', 'Creative Technology'],
  availability: 'Open to SWE, backend & AI/ML internships',
};

export type Work = {
  id: string;
  index: string;
  title: string;
  category: string;
  oneLiner: string;
  description: string;
  contribution: string[];
  stack: string[];
  badge?: string;
  github: string;
  live?: string;
  figure: { caption: string };
};

const GH = profile.socials.github;

export const work: Work[] = [
  {
    id: 'terravision',
    index: '01',
    title: 'TerraVision',
    category: 'AI · Urban planning · Full stack',
    oneLiner: 'Reading a city through its air, heat and greenery.',
    description:
      'A full-stack platform that puts AQI, heat hotspots, EV density and green infrastructure on interactive maps, then uses Gemini to suggest policies and simulate the before and after.',
    contribution: [
      'Developed the full-stack platform and its interactive dashboards end to end.',
      'Integrated the Gemini API for policy recommendations and before/after simulations.',
      'Deployed on Vercel with a Firebase backend.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'FastAPI', 'Firebase', 'Gemini API', 'Vercel'],
    // Repo verified on GitHub (Amank07-debug/Terra_Vision); its README lists TypeScript and Leaflet.
    github: 'https://github.com/Amank07-debug/Terra_Vision',
    figure: { caption: 'Fig. 1: Heat and AQI grid with a before/after split. Drag across it.' },
  },
  {
    id: 'akhada',
    index: '02',
    title: 'Akhada',
    category: 'Backend · Geo-spatial · Smart India Hackathon',
    oneLiner: 'One backend for gym owners, trainers and members.',
    description:
      'A B2B2C fitness backend that handles roles, memberships and trainer onboarding, and finds gyms near you with geo-spatial queries.',
    contribution: [
      'Architected the backend and designed its RESTful APIs, with JWT auth and role-based access control.',
      'Designed the geo-spatial PostgreSQL/PostGIS schemas behind gym discovery and memberships.',
      'Integrated the OpenStreetMap Overpass API for location-based gym discovery and filtering.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'PostGIS', 'OpenStreetMap Overpass', 'JWT'],
    badge: 'Smart India Hackathon',
    github: 'https://github.com/Amank07-debug/akhada',
    figure: { caption: 'Fig. 2: Contours, pins and a search radius, the shape of a nearby-gyms query.' },
  },
  {
    id: 'navdrishti',
    index: '03',
    title: 'NavDrishti',
    category: 'Real-time · Edge AI · Assistive tech',
    oneLiner: 'A smart cane that speaks up in under a second.',
    description:
      'A monitoring dashboard for an AI smart cane for visually impaired people. It streams sensor and model signals from a Raspberry Pi so alerts land in real time.',
    contribution: [
      'Built the real-time monitoring dashboard, consuming sensor and AI-model data from the edge-deployed cane.',
      'Implemented WebSocket communication for real-time monitoring with sub-second alert latency.',
    ],
    stack: ['React', 'FastAPI', 'WebSockets', 'Python', 'Raspberry Pi'],
    badge: 'Top 15 · Eclipse 6.0',
    github: GH,
    figure: { caption: 'Fig. 3: Sensor, model and alert channels, as the dashboard sees them.' },
  },
];

/** Named by Aman; no verified write-up exists yet, so nothing is described. */
export const bench = ['MindEase', 'VayuSense', 'WizardKart'];

/** In-progress work with a public repo (description taken from the repo README). */
export const inProgress = [
  {
    title: 'VOLTERRA',
    note: 'EV mobility intelligence platform: analytics for operations, routes, fleet and energy.',
    stack: ['PostgreSQL', 'Python', 'FastAPI', 'React', 'Docker'],
    href: 'https://github.com/Amank07-debug/volterra-ev-mobility-intelligence',
  },
];

export type Role = { org: string; role: string; period?: string; points: string[]; tags: string[] };

export const roles: Role[] = [
  {
    org: 'GreenCell Mobility, IT – Data Department',
    role: 'Data Science Intern',
    period: 'Jul 2026 – Oct 2026',
    points: [
      'Developed and optimised Python data-processing and reporting workflows using Pandas and SQL/MySQL.',
      'Extracted, validated and analysed operational datasets to generate automated CSV and Excel reports for the business.',
      'Ran database validation and data-quality checks: record counts, date-wise verification and output reconciliation.',
      'Investigated ETL and reporting discrepancies by tracing data across source datasets, database tables and reporting layers.',
    ],
    tags: ['Python', 'Pandas', 'SQL / MySQL', 'ETL', 'Data quality', 'Reporting'],
  },
  {
    org: 'AICTE Idea Lab, GGSIPU',
    role: 'AI/ML Intern',
    period: 'Jun 2026 – Jul 2026',
    points: ['Contributed to AI/ML projects under faculty guidance, developing and testing model pipelines for real-world applications.'],
    tags: ['Python', 'ML pipelines'],
  },
  {
    org: 'USICT Training & Placement Cell / IPU Placement Cell',
    role: 'Training & Placement Coordinator, Core Team',
    period: 'Sep 2024 to now',
    points: [
      'Coordinate placement-drive operations: recruiter communication, scheduling and hiring logistics.',
      'Supported placement activities for companies including Nagarro, TCS and Infosys.',
    ],
    tags: ['Operations', 'Coordination'],
  },
];


export const honours = [
  { name: 'AlgoVerse Hackathon 2025', note: 'Top 70 of 3,300+ teams' },
  { name: 'Eclipse 6.0', note: 'Top 15, with NavDrishti' },
  { name: 'Trivizardathon 1.0', note: 'Finale, MLSA GLA University' },
];

/** Only tools backed by the résumé, the projects, or Aman's own internship notes. */
export const stack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
  { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Leaflet'] },
  { group: 'Backend', items: ['FastAPI', 'Flask', 'WebSockets', 'JWT', 'OpenStreetMap Overpass'] },
  { group: 'AI / ML', items: ['Gemini API', 'ML pipelines', 'Pandas'] },
  { group: 'Databases', items: ['PostgreSQL', 'PostGIS', 'MySQL', 'Firebase'] },
  { group: 'Tools / Infra', items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Raspberry Pi'] },
  { group: 'Coursework', items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Engineering'] },
];

/** Where each tool was actually used, for the hover reveal in the Stack section. */
export function usedIn(tool: string): string[] {
  const hits = work.filter((w) => w.stack.some((s) => s === tool || s.startsWith(tool))).map((w) => w.title);
  roles.forEach((r) => r.tags.some((t) => t === tool || t.includes(tool)) && hits.push(r.org.split(',')[0]));
  return [...new Set(hits)];
}

export const sections = [
  { id: 'top', label: 'Intro', file: 'intro.tsx' },
  { id: 'about', label: 'About me', file: 'about.tsx' },
  { id: 'work', label: 'Selected work', file: 'projects.tsx' },
  { id: 'experience', label: 'Experience', file: 'experience.tsx' },
  { id: 'stack', label: 'Tech stack', file: 'skills.ts' },
  { id: 'contact', label: 'Contact', file: 'contact.tsx' },
];
