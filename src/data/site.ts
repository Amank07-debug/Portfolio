/**
 * Content for the /portfolio route only (Amanverse reads src/data/portfolio.ts,
 * which is left untouched). Facts come from public/Aman_Kumar_Resume.pdf,
 * src/data/portfolio.ts, and details Aman supplied directly (marked below).
 */
import { profile } from './portfolio';

export { profile };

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
      'Built the map-based dashboards and the full-stack flow end to end.',
      'Integrated the Gemini API for policy recommendations and before/after simulations.',
      'Deployed on Vercel with a Firebase backend.',
    ],
    stack: ['React', 'Tailwind CSS', 'FastAPI', 'Firebase', 'Gemini API', 'Vercel'],
    github: GH,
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
      'Architecting the API surface with JWT auth and role-based access control.',
      'Designed the PostgreSQL/PostGIS schemas behind gym discovery and memberships.',
      'Wired in the OpenStreetMap Overpass API for real-time location filtering.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'PostGIS', 'OpenStreetMap Overpass', 'JWT'],
    badge: 'Smart India Hackathon',
    github: GH,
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
      'Built the real-time dashboard on WebSockets, with sub-second alert latency.',
      'Designed the API contract and data flow between the Pi inference pipeline and the UI.',
    ],
    stack: ['React', 'FastAPI', 'WebSockets', 'Python', 'Raspberry Pi'],
    badge: 'Top 15 · Eclipse 6.0',
    github: GH,
    figure: { caption: 'Fig. 3: Sensor, model and alert channels, as the dashboard sees them.' },
  },
];

/** Named by Aman; no verified write-up exists yet, so nothing is described. */
export const bench = ['MindEase', 'VayuSense', 'WizardKart'];

export type Role = { org: string; role: string; period?: string; points: string[]; tags: string[] };

export const roles: Role[] = [
  {
    org: 'AICTE Idea Lab, GGSIPU',
    role: 'AI/ML Intern',
    period: 'Jun 2026 to now',
    points: [
      'Building and testing model pipelines for real-world AI/ML projects under faculty guidance.',
      'Iterating on machine-learning solutions with a technical team, using proper engineering practice.',
    ],
    tags: ['Python', 'ML pipelines'],
  },
  {
    org: 'GreenCell Mobility',
    role: 'Data IT Intern',
    // Supplied by Aman directly; dates not provided yet.
    points: [
      'Wrote Python and Pandas scripts for data validation, ETL and reporting.',
      'Worked with SQL/MySQL data and optimised existing scripts.',
    ],
    tags: ['Python', 'Pandas', 'SQL / MySQL', 'ETL', 'Reporting'],
  },
  {
    org: 'USICT Training & Placement Cell / IPU Placement Cell',
    role: 'Training & Placement Coordinator, Core Team',
    period: '2024 to now',
    points: [
      'Built and maintained internal tools and processes for running placement drives: recruiter communication, scheduling and hiring logistics.',
      'Coordinated drives for companies including Nagarro, TCS and Infosys.',
    ],
    tags: ['Operations', 'Internal tools'],
  },
];

export const honours = [
  { name: 'AlgoVerse Hackathon 2025', note: 'Top 70 of 3,300+ teams' },
  { name: 'Eclipse 6.0', note: 'Top 15, with NavDrishti' },
  { name: 'Trivizardathon 1.0', note: 'Finale, MLSA GLA University' },
];

/** Only tools backed by the résumé, the projects, or Aman's own internship notes. */
export const stack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'C++', 'C', 'HTML', 'CSS'] },
  { group: 'Frontend', items: ['React', 'Tailwind CSS'] },
  { group: 'Backend', items: ['FastAPI', 'Flask', 'WebSockets', 'JWT'] },
  { group: 'Data', items: ['PostgreSQL', 'PostGIS', 'MySQL', 'MongoDB', 'Firebase', 'Pandas'] },
  { group: 'AI & APIs', items: ['Gemini API', 'ML pipelines', 'OpenStreetMap Overpass'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Vercel', 'Raspberry Pi'] },
];

/** Where each tool was actually used, for the hover reveal in the Stack section. */
export function usedIn(tool: string): string[] {
  const hits = work.filter((w) => w.stack.some((s) => s === tool || s.startsWith(tool))).map((w) => w.title);
  roles.forEach((r) => r.tags.some((t) => t === tool || t.includes(tool)) && hits.push(r.org.split(',')[0]));
  return [...new Set(hits)];
}

export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Selected Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];
