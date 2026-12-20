/**
 * Facts here come only from the résumé (public/Aman_Kumar_Resume.pdf) and
 * src/data/portfolio.ts. Anything not verified there is marked `pending`.
 */
export type Project = {
  id: string;
  title: string;
  tagline: string;
  problem?: string;
  points?: string[];
  tech?: string[];
  badge?: string;
  github?: string;
  pending?: boolean;
  diorama: 'city' | 'map' | 'signal' | 'unknown';
  hue: string;
};

const GH = 'https://github.com/amank07-debug';

export const projects: Project[] = [
  {
    id: 'terravision',
    title: 'TerraVision',
    tagline: 'AI urban-planning platform',
    problem: 'City data like AQI, heat hotspots, EV density and green cover is scattered and hard to act on.',
    points: [
      'Built a full-stack platform with interactive map-based dashboards visualising AQI, heat hotspots, EV density and green infrastructure.',
      'Integrated the Gemini API for AI-driven policy recommendations and before/after simulations, deployed on Vercel with a Firebase backend.',
    ],
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'Firebase', 'Gemini API', 'Vercel'],
    github: GH,
    diorama: 'city',
    hue: '#ff6b35',
  },
  {
    id: 'akhada',
    title: 'Akhada',
    tagline: 'Fitness ecosystem backend · Smart India Hackathon',
    problem: 'Gym owners, trainers and members need one system for roles, memberships and finding gyms nearby.',
    points: [
      'Architecting a B2B2C backend with JWT authentication and role-based access control.',
      'Designed REST APIs and PostgreSQL/PostGIS schemas for geo-spatial gym discovery, memberships and trainer onboarding.',
      'Integrated the OpenStreetMap Overpass API for location-based search and real-time geo-filtering.',
    ],
    tech: ['FastAPI', 'PostgreSQL', 'PostGIS', 'OpenStreetMap Overpass', 'JWT'],
    badge: 'Smart India Hackathon',
    github: GH,
    diorama: 'map',
    hue: '#e23744',
  },
  {
    id: 'navdrishti',
    title: 'NavDrishti',
    tagline: 'AI smart cane for the visually impaired',
    problem: 'An edge-deployed smart cane needs a way to surface sensor and model alerts instantly.',
    points: [
      'Developed a real-time monitoring dashboard consuming sensor and AI-model data over WebSockets, with sub-second alert latency.',
      'Designed the API contract and data flow between the Raspberry Pi inference pipeline and the dashboard.',
    ],
    tech: ['React', 'FastAPI', 'WebSockets', 'Python', 'Raspberry Pi'],
    badge: 'Top 15 · Eclipse 6.0',
    github: GH,
    diorama: 'signal',
    hue: '#2f7bff',
  },
  { id: 'mindease', title: 'MindEase', tagline: 'Details pending', pending: true, diorama: 'unknown', hue: '#8a7dff' },
  { id: 'vayusense', title: 'VayuSense', tagline: 'Details pending', pending: true, diorama: 'unknown', hue: '#3fc1a5' },
  { id: 'wizardkart', title: 'WizardKart', tagline: 'Details pending', pending: true, diorama: 'unknown', hue: '#f5b700' },
];
